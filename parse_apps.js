const fs = require('fs');
const cheerio = require('cheerio');

const html = fs.readFileSync('higgsfield_apps.html', 'utf8');
const $ = cheerio.load(html);

const appsByCategory = {};
let currentCategory = "Uncategorized";

// The layout seems to be linear or grouped. Let's find all h2s (categories) and a tags (apps)
// We can iterate over all elements that are either H2 or A in the document order.
// To do this, we can select them all, and then iterate.

const elements = $('h2, a[href^="/app/"]');

elements.each((i, el) => {
    if (el.name.toLowerCase() === 'h2') {
        currentCategory = $(el).text().trim();
        if (currentCategory === 'Welcome to Higgsfield apps') return; // skip header
        if (!appsByCategory[currentCategory]) {
            appsByCategory[currentCategory] = [];
        }
    } else if (el.name.toLowerCase() === 'a') {
        const title = $(el).find('h3').text().trim();
        if (!title) return; // not an app card

        const href = $(el).attr('href');
        const desc = $(el).find('p.text-font-tertiary').text().trim() || $(el).find('p').last().text().trim();

        const videoEl = $(el).find('video');
        let posterUrl = videoEl.attr('poster') || null;
        let videoUrl = videoEl.find('source').attr('src') || videoEl.attr('src') || null;

        // Some videos might use data-src for lazy loading
        if (!videoUrl) videoUrl = videoEl.find('source').attr('data-src') || videoEl.attr('data-src') || null;

        const imgEl = $(el).find('img');
        const imageUrl = imgEl.attr('src') || null;

        // Skip duplicates in the same category
        if (appsByCategory[currentCategory] && appsByCategory[currentCategory].find(a => a.title === title)) {
            return;
        }

        const appData = {
            title,
            href,
            description: desc,
            videoUrl,
            posterUrl,
            imageUrl
        };

        if (currentCategory !== 'Welcome to Higgsfield apps') {
            if (!appsByCategory[currentCategory]) appsByCategory[currentCategory] = [];
            appsByCategory[currentCategory].push(appData);
        }
    }
});

console.log("Categories found:", Object.keys(appsByCategory));

let totalApps = 0;
for (const cat in appsByCategory) {
    totalApps += appsByCategory[cat].length;
}
console.log(`Total categorized apps: ${totalApps}`);

// Double check the video URLs to see if they end in .mp4
const sampleCat = Object.keys(appsByCategory)[0];
if (sampleCat && appsByCategory[sampleCat].length > 0) {
    console.log("Sample App Video URL:", appsByCategory[sampleCat][0].videoUrl);
}

const fileContent = `export interface HiggsfieldApp {
  href: string;
  title: string;
  description: string;
  videoUrl: string | null;
  posterUrl: string | null;
  imageUrl: string | null;
}

export interface AppCategory {
  category: string;
  apps: HiggsfieldApp[];
}

export const appsDataByCategory: AppCategory[] = ${JSON.stringify(
    Object.keys(appsByCategory)
        .filter(cat => appsByCategory[cat].length > 0)
        .map(cat => ({ category: cat, apps: appsByCategory[cat] })),
    null, 4
)};
`;

fs.writeFileSync('src/data/apps.ts', fileContent);
console.log("Successfully wrote categorized apps data to src/data/apps.ts");
