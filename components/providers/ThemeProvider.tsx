"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import { ThemeKey, ThemeConfig } from "@/types";
import { themes } from "@/lib/constants";

interface ThemeContextType {
  theme: ThemeKey;
  setTheme: (t: ThemeKey) => void;
  t: ThemeConfig;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "clean",
  setTheme: () => {},
  t: themes.clean,
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeKey>("clean");
  return (
    <ThemeContext.Provider value={{ theme, setTheme, t: themes[theme] }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
