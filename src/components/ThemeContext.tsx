"use client";

import { createContext, useContext } from "react";

export type ThemeVariant = "home-3" | "home-4" | "home-6";

const ThemeContext = createContext<ThemeVariant>("home-3");

export function useTheme() {
    return useContext(ThemeContext);
}

export function ThemeProvider({
    theme,
    children,
}: {
    theme: ThemeVariant;
    children: React.ReactNode;
}) {
    return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}
