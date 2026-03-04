"use client";

import { useEffect } from "react";
import { ThemeVariant } from "./ThemeContext";

interface PageWrapperProps {
    theme: ThemeVariant;
    bodyClass?: string;
    children: React.ReactNode;
}

export default function PageWrapper({ theme, bodyClass = "bg-black", children }: PageWrapperProps) {
    useEffect(() => {
        // Set data-theme on the HTML element
        document.documentElement.setAttribute("data-theme", theme);
        // Set body class
        document.body.className = bodyClass;

        return () => {
            document.documentElement.removeAttribute("data-theme");
        };
    }, [theme, bodyClass]);

    return <>{children}</>;
}
