$b = "https://nextai.pixellyo.com/assets/img"
$o = "c:\Users\Mega Store\testlastawy\nextai-site\public\assets\img"
$ErrorActionPreference = 'SilentlyContinue'

$imgs = @(
    "blog-post-img-10.png","blog-post-img-11.png","blog-post-img-12.png","blog-post-img-13.png",
    "blog-post-img-14.png","blog-post-img-15.png","blog-post-img-16.png","blog-post-img-17.png",
    "blog-post-img-18.png","blog-post-img-2.png","blog-post-img-4.png","blog-post-img-5.png",
    "blog-post-img-6.png","blog-post-img-7.png","blog-post-img-8.png","blog-post-img-9.png",
    "brand-img-1.png","brand-img-2.png","brand-img-4.png","brand-img-5.png","brand-img-6.png",
    "certificate-img-1.png","certificate-img-2.png",
    "cta-2-img-1.png","cta-2-img-2.png","cta-2-img-3.png","cta-2-img-4.png",
    "cta-2-img-5.png","cta-2-img-6.png","cta-2-img-7.png","cta-2-img-8.png",
    "favicon-2.png","feature-img-13.png","feature-img-16.png","feature-img-42.png",
    "feature-page-img-1.png","feature-page-img-2.png",
    "feature-tab-img-1.png","feature-tab-img-2.png","feature-tab-img-3.png",
    "feature-tab-img-4.png","feature-tab-img-5.png",
    "footer-block-1.png","footer-block-2.png","footer-block-3.png","footer-block-4.png",
    "hero-2-img.png","hero-2-img-1.png","hero-2-img-2.png","hero-2-img-3.png",
    "hero-2-img-4.png","hero-2-img-5.png","hero-2-img-6.png","hero-2-img-7.png","hero-2-img-8.png",
    "hero-3-img-1.png","hero-3-img-2.png","hero-3-img-3.png","hero-3-img-4.png",
    "hero-3-img-5.png","hero-3-img-6.png",
    "hero-6-img.png","hero-block-1.png","hero-block-2.png","hero-block-3.png",
    "hero-block-4.png","hero-block-5.png","hero-block-6.png",
    "logo-dark.png",
    "mission-img-1.png","mission-img-2.png","mission-img-3.png","mission-img-4.png",
    "portfolio-img-1.png","portfolio-img-2.png","portfolio-img-3.png","portfolio-img-4.png",
    "portfolio-img-5.png","portfolio-img-6.png","portfolio-img-7.png","portfolio-img-8.png",
    "team-member-1.png","team-member-2.png","team-member-3.png","team-member-4.png",
    "testimonial-block-2.png",
    "ticker-img-1.png","ticker-img-2.png","ticker-img-3.png",
    "ticker-img-4.png","ticker-img-5.png","ticker-img-6.png",
    "timeline-img.png","values-img.png"
)

$shapes = @(
    "cta-img-1.png","footer-2-grid.png","globe-shape.png","section-dotted.png"
)

$videos = @("hero-6-bg.mp4")

$count = 0
foreach ($i in $imgs) {
    Invoke-WebRequest "$b/$i" -OutFile "$o\$i" -UseBasicParsing
    $count++
    if ($count % 10 -eq 0) { Write-Host "Downloaded $count images..." }
}

foreach ($s in $shapes) {
    Invoke-WebRequest "$b/shapes/$s" -OutFile "$o\shapes\$s" -UseBasicParsing
}

foreach ($v in $videos) {
    Invoke-WebRequest "$b/$v" -OutFile "$o\$v" -UseBasicParsing
}

Write-Host "ALL DONE! Downloaded $($imgs.Count + $shapes.Count + $videos.Count) files"
