import fs from "fs";
import path from "path";

/**
 * Extracts a section of HTML from a body-content.html file
 * using HTML comment markers like <!-- Hero --> and <!-- Hero End -->
 */
export function extractSection(
    pageName: string,
    sectionStart: string,
    sectionEnd: string,
    occurrence: number = 1
): string {
    const htmlPath = path.join(
        process.cwd(),
        "src",
        "app",
        pageName,
        "body-content.html"
    );
    const rawHtml = fs.readFileSync(htmlPath, "utf-8");

    // Find section boundaries
    let startIdx = -1;
    const startComment = `<!-- ${sectionStart} -->`;
    for (let i = 0; i < occurrence; i++) {
        startIdx = rawHtml.indexOf(startComment, startIdx + 1);
        if (startIdx === -1) break;
    }

    const endIdx = rawHtml.indexOf(`<!-- ${sectionEnd} -->`, startIdx);

    if (startIdx === -1 || endIdx === -1) {
        console.warn(
            `Section not found: ${sectionStart} -> ${sectionEnd} in ${pageName}`
        );
        return "";
    }

    // Extract from after the start comment to include the end comment
    const endOfEndComment = endIdx + `<!-- ${sectionEnd} -->`.length;
    let section = rawHtml.slice(startIdx, endOfEndComment);

    // Fix asset paths (relative -> absolute)
    section = section.replace(/(["'(])assets\//g, "$1/assets/");

    return section;
}

/**
 * Extracts a custom range of HTML from a body-content.html file
 * using two arbitrary markers (any text to search for)
 */
export function extractRange(
    pageName: string,
    startMarker: string,
    endMarker: string,
    includeStart: boolean = true,
    includeEnd: boolean = true
): string {
    const htmlPath = path.join(
        process.cwd(),
        "src",
        "app",
        pageName,
        "body-content.html"
    );
    const rawHtml = fs.readFileSync(htmlPath, "utf-8");

    const startIdx = rawHtml.indexOf(startMarker);
    const endIdx = rawHtml.indexOf(endMarker);

    if (startIdx === -1 || endIdx === -1) {
        console.warn(`Range not found in ${pageName}`);
        return "";
    }

    const from = includeStart ? startIdx : startIdx + startMarker.length;
    const to = includeEnd ? endIdx + endMarker.length : endIdx;

    let section = rawHtml.slice(from, to);
    section = section.replace(/(["'(])assets\//g, "$1/assets/");

    return section;
}
