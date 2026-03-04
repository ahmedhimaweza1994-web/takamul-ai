// Home-6 Data: AI Video Generator

export const home6Hero = {
    badge: "New",
    badgeText: "Introducing the SAAS Video",
    title: "Turn text to video,",
    titleHighlight: "in minutes.",
    heroImage: "/assets/img/hero-7-img.png",
    heroElements: [
        { src: "/assets/img/hero-7-img-3.png", className: "hero-7__img-elements hero-7__img-elements-3" },
        { src: "/assets/img/hero-7-img-4.png", className: "hero-7__img-elements hero-7__img-elements-4" },
        { src: "/assets/img/hero-7-img-5.png", className: "hero-7__img-elements hero-7__img-elements-5" },
        { src: "/assets/img/hero-7-img-6.png", className: "hero-7__img-elements hero-7__img-elements-6" },
    ],
    bgElements: [
        { src: "/assets/img/hero-7-img-1.png", className: "hero-7__img-elements hero-7__img-elements-1" },
        { src: "/assets/img/hero-7-img-2.png", className: "hero-7__img-elements hero-7__img-elements-2" },
    ],
    bgVideo: "/assets/img/hero-7-bg.mp4",
};

export interface VideoFeature {
    title: string;
    image: string;
    link: string;
    delay: string;
    wide?: boolean;
    glowColor?: string;
}

export const home6VideoFeatures: VideoFeature[] = [
    {
        title: "Human-sounding voiceovers to bring your",
        image: "/assets/img/feature-img-46.png",
        link: "feature.html",
        delay: "0.15",
    },
    {
        title: "Online AI video generator",
        image: "/assets/img/feature-img-47.png",
        link: "feature.html",
        delay: "0.3",
    },
    {
        title: "16 million+ stock photos and videos available",
        image: "/assets/img/feature-img-48.png",
        link: "feature.html",
        delay: "0.45",
        wide: true,
    },
    {
        title: "Collaborate in real-time with multiplayer editing",
        image: "/assets/img/feature-img-49.png",
        link: "feature.html",
        delay: "0.6",
        wide: true,
    },
    {
        title: "Publish your video just 1 Min length",
        image: "/assets/img/feature-img-50.png",
        link: "feature.html",
        delay: "0.75",
    },
    {
        title: "Collaborated in project real-time",
        image: "/assets/img/feature-img-51.png",
        link: "feature.html",
        delay: "0.9",
    },
];

export interface IconFeature6 {
    icon: string;
    title: string;
    description: string;
    delay: string;
}

export const home6IconFeatures: IconFeature6[] = [
    {
        icon: "el:cogs",
        title: "Advance Dashboard",
        description: "Create AI images that visualize a product or idea, draft a creative concept, or push the limits.",
        delay: "0.25",
    },
    {
        icon: "mdi:paint-outline",
        title: "Customizable",
        description: "Create AI images that visualize a product or idea, draft a creative concept, or push the limits.",
        delay: "0.5",
    },
    {
        icon: "solar:scale-line-duotone",
        title: "Scalable",
        description: "Create AI images that visualize a product or idea, draft a creative concept, or push the limits.",
        delay: "0.75",
    },
    {
        icon: "mdi:magic",
        title: "Magic Edit",
        description: "Create AI images that visualize a product or idea, draft a creative concept, or push the limits.",
        delay: "1",
    },
];

export interface StackCard {
    title: string;
    description: string;
    image: string;
    buttonText: string;
    buttonLink: string;
}

export const home6StackCards: StackCard[] = [
    {
        title: "Prompt to Generate AI Text With Video",
        description: "Convert text to video fast! Scratch any topic from blogs, PDFs, URLs, etc., and refine it with special instructions. Vidnoz text to video AI free generator will accurately create any type of video from text, within minutes.",
        image: "/assets/img/stack-img-1.png",
        buttonText: "Generate Video",
        buttonLink: "sign-in-1.html",
    },
    {
        title: "Edit videos with a text prompt",
        description: "Convert text to video fast! Scratch any topic from blogs, PDFs, URLs, etc., and refine it with special instructions. Vidnoz text to video AI free generator will accurately create any type of video from text, within minutes.",
        image: "/assets/img/stack-img-2.png",
        buttonText: "Generate Video",
        buttonLink: "sign-in-1.html",
    },
    {
        title: "HD Text-to-Video Export",
        description: "Convert text to video fast! Scratch any topic from blogs, PDFs, URLs, etc., and refine it with special instructions. Vidnoz text to video AI free generator will accurately create any type of video from text, within minutes.",
        image: "/assets/img/stack-img-3.png",
        buttonText: "Generate Video",
        buttonLink: "sign-in-1.html",
    },
];

export const ctaIcons = [
    { icon: "logos:google-icon", className: "cta-7__btn-1" },
    { icon: "hugeicons:new-twitter", className: "cta-7__btn-2" },
    { icon: "logos:google-gmail", className: "cta-7__btn-3", small: true },
    { icon: "simple-icons:notion", className: "cta-7__btn-4" },
    { icon: "logos:facebook", className: "cta-7__btn-5", small: true },
    { icon: "ri:github-fill", className: "cta-7__btn-6" },
    { icon: "ic:baseline-tiktok", className: "cta-7__btn-7", small: true },
    { icon: "solar:figma-outline", className: "cta-7__btn-8" },
];
