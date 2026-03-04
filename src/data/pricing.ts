export interface PricingTier {
    name: string;
    price: number;
    period: string;
    description: string;
    features: string[];
    isPopular?: boolean;
    buttonText: string;
    buttonHref: string;
}

export const home3Pricing: PricingTier[] = [
    {
        name: "Basic",
        price: 0,
        period: "/ mo",
        description: "For organizations ready to improve engineering velocity, code quality, and developer experience.",
        features: ["Api Access", "User Analytics", "100 Captured Contacts", "2 Languages Support", "Multi-Currency Support"],
        buttonText: "Buy Now",
        buttonHref: "#",
    },
    {
        name: "Takamul AI Pro",
        price: 49,
        period: "/ mo",
        description: "For organizations ready to improve engineering velocity, code quality, and developer experience.",
        features: ["Api Access", "User Analytics", "100 Captured Contacts", "2 Languages Support", "Multi-Currency Support", "1 CMS collection"],
        isPopular: true,
        buttonText: "Buy Now",
        buttonHref: "#",
    },
    {
        name: "Enterprise",
        price: 99,
        period: "/ mo",
        description: "For organizations ready to improve engineering velocity, code quality, and developer experience.",
        features: ["Api Access", "User Analytics", "100 Captured Contacts", "2 Languages Support", "Multi-Currency Support"],
        buttonText: "Buy Now",
        buttonHref: "#",
    },
];

export const home4Pricing: PricingTier[] = [
    {
        name: "Basic Plan",
        price: 0,
        period: "/ mo",
        description: "For organizations ready to improve engineering velocity, code quality.",
        features: ["Api Access", "User Analytics", "100 Captured Contacts", "2 Languages Support"],
        buttonText: "Start Free Trial",
        buttonHref: "#",
    },
    {
        name: "Standard Plan",
        price: 19,
        period: "/ mo",
        description: "For organizations ready to improve engineering velocity, code quality.",
        features: ["Api Access", "User Analytics", "100 Captured Contacts", "2 Languages Support", "Multi-Currency Support"],
        isPopular: true,
        buttonText: "Get Started",
        buttonHref: "#",
    },
    {
        name: "Premium Plan",
        price: 24,
        period: "/ mo",
        description: "For organizations ready to improve engineering velocity, code quality.",
        features: ["Api Access", "User Analytics", "100 Captured Contacts", "2 Languages Support", "Multi-Currency Support", "Priority Support"],
        buttonText: "Get Started",
        buttonHref: "#",
    },
    {
        name: "Enterprise",
        price: 39,
        period: "/ mo",
        description: "For organizations ready to improve engineering velocity, code quality.",
        features: ["Api Access", "User Analytics", "Unlimited Contacts", "All Languages", "Multi-Currency Support", "Dedicated Support"],
        buttonText: "Contact Sales",
        buttonHref: "#",
    },
];

export const home6Pricing: PricingTier[] = [
    {
        name: "Basic",
        price: 0,
        period: "/ mo",
        description: "For organizations ready to improve engineering velocity, code quality, and developer experience.",
        features: ["Api Access", "User Analytics", "100 Captured Contacts", "2 Languages Support", "Multi-Currency Support"],
        buttonText: "Buy Now",
        buttonHref: "#",
    },
    {
        name: "Takamul AI Pro",
        price: 49,
        period: "/ mo",
        description: "For organizations ready to improve engineering velocity, code quality, and developer experience.",
        features: ["Api Access", "User Analytics", "100 Captured Contacts", "2 Languages Support", "Multi-Currency Support", "1 CMS collection"],
        isPopular: true,
        buttonText: "Buy Now",
        buttonHref: "#",
    },
    {
        name: "Enterprise",
        price: 99,
        period: "/ mo",
        description: "For organizations ready to improve engineering velocity, code quality, and developer experience.",
        features: ["Api Access", "User Analytics", "100 Captured Contacts", "2 Languages Support", "Multi-Currency Support"],
        buttonText: "Buy Now",
        buttonHref: "#",
    },
];
