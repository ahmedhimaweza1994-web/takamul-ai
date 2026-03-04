// Pricing data for Home-4
export interface PricingPlan4 {
    name: string;
    price: string;
    period: string;
    features: string[];
    popular?: boolean;
    delay: string;
}

export const home4PricingMonthly: PricingPlan4[] = [
    {
        name: "Free Plan", price: "$0", period: "/mo",
        features: ["25 Free Messages", "1 Chatbot", "Basic Models", "100 Captured Contacts", "Basic Support"],
        delay: "0.25",
    },
    {
        name: "Starter", price: "$19", period: "/mo",
        features: ["Api Access", "Multi-Currency Support", "Comprehensive API", "Advanced Protection", "3,000 Words/Month"],
        delay: "0.5",
    },
    {
        name: "Pro", price: "$24", period: "/mo", popular: true,
        features: ["25 Free Messages", "1 Chatbot", "Basic Models", "100 Captured Contacts", "Basic Support"],
        delay: "0.75",
    },
    {
        name: "Enterprise", price: "$39", period: "/mo",
        features: ["25 Free Messages", "1 Chatbot", "Basic Models", "100 Captured Contacts", "Basic Support"],
        delay: "1",
    },
];

export const home4PricingYearly: PricingPlan4[] = [
    {
        name: "Free Plan", price: "$0", period: "/year",
        features: ["25 Free Messages", "1 Chatbot", "Basic Models", "100 Captured Contacts", "Basic Support"],
        delay: "1",
    },
    {
        name: "Starter", price: "$228", period: "/year",
        features: ["Api Access", "Multi-Currency Support", "Comprehensive API", "Advanced Protection", "3,000 Words/Month"],
        delay: "1",
    },
    {
        name: "Pro", price: "$288", period: "/year", popular: true,
        features: ["25 Free Messages", "1 Chatbot", "Basic Models", "100 Captured Contacts", "Basic Support"],
        delay: "1",
    },
    {
        name: "Enterprise", price: "$468", period: "/year",
        features: ["25 Free Messages", "1 Chatbot", "Basic Models", "100 Captured Contacts", "Basic Support"],
        delay: "1",
    },
];

// Testimonial data for Home-4
export interface Testimonial4 {
    name: string;
    role: string;
    avatar: string;
    text: string;
    rating: number;
}

export const home4Testimonials: Testimonial4[] = [
    {
        name: "Leslie Alexander",
        role: "Marketing Coordinator",
        avatar: "/assets/img/avatar-img-1.png",
        text: "\"Their AI image generator exceeded our expectations. The quality and creativity of the outputs are remarkable. It's become an indispensable tool for our design workflow.\"",
        rating: 5,
    },
    {
        name: "Jenny Wilson",
        role: "UX Designer",
        avatar: "/assets/img/avatar-img-2.png",
        text: "\"The intuitive interface makes it so easy to generate stunning visuals. We've cut our design time in half since we started using this platform.\"",
        rating: 5,
    },
    {
        name: "Robert Fox",
        role: "Product Manager",
        avatar: "/assets/img/avatar-img-3.png",
        text: "\"Absolutely transformative for our team. The AI understands context and delivers visuals that align perfectly with our brand identity.\"",
        rating: 5,
    },
    {
        name: "Jacob Jones",
        role: "Art Director",
        avatar: "/assets/img/avatar-img-4.png",
        text: "\"I was skeptical at first, but the results speak for themselves. This tool has revolutionized how we approach creative projects.\"",
        rating: 5,
    },
    {
        name: "Cameron Williamson",
        role: "Creative Director",
        avatar: "/assets/img/avatar-img-5.png",
        text: "\"The best AI image tool I've used. The variety of styles and the precision of outputs make it perfect for professional use.\"",
        rating: 5,
    },
];
