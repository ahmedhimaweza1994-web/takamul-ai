export interface Testimonial {
    quote: string;
    name: string;
    title: string;
    avatar: string;
}

export const home3Testimonials: Testimonial[] = [
    {
        quote: "Personalized, natural language recommendations are now at the fingertips of all our developers at Figma. Our engineers are coding faster, collaborating more effectively, and building better outcomes.",
        name: "Peter Parker",
        title: "Co-Founder Company",
        avatar: "assets/img/avatar-4.png",
    },
    {
        quote: "Natural language recommendations are now at the fingertips of all our developers at Figma. Our engineers are coding faster, collaborating more effectively, and building better outcomes.",
        name: "Peter Parker",
        title: "Co-Founder Company",
        avatar: "assets/img/avatar-5.png",
    },
    {
        quote: "Personalized, natural language recommendations are now at the fingertips of all our developers at Figma. Our engineers are coding faster, collaborating more effectively, and building better outcomes.",
        name: "Peter Parker",
        title: "Co-Founder Company",
        avatar: "assets/img/avatar-3.png",
    },
    {
        quote: "Personalized, natural language recommendations are now at the fingertips of all our developers at Figma. Our engineers are coding faster, collaborating more effectively, and building better outcomes.",
        name: "Peter Parker",
        title: "Co-Founder Company",
        avatar: "assets/img/avatar-2.png",
    },
];

export interface FaqItem {
    question: string;
    answer: string;
}

export const home3Faq: FaqItem[] = [
    {
        question: "Does BTCPayServer cost extra?",
        answer: "Yes. After you deploy your Lightning Node, you can click the BTCPayServer icon on the node dashboard to easily start your BTCPayServer which connects to your node automatically.",
    },
    {
        question: "Does my Voltage Lightning Node connect to BTC Server automatically?",
        answer: "Yes. After you deploy your Lightning Node, you can click the BTCPayServer icon on the node dashboard to easily start your BTCPayServer which connects to your node automatically.",
    },
    {
        question: "Can I accept payments on chain?",
        answer: "Yes. After you deploy your Lightning Node, you can click the BTCPayServer icon on the node dashboard to easily start your BTCPayServer which connects to your node automatically.",
    },
];
