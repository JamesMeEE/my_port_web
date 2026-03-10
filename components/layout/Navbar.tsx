"use client";
import { useState } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { themes } from "@/lib/constants";
import { ThemeKey } from "@/types";

export default function Navbar() {
  const { theme, setTheme, t } = useTheme();
  const { lang, setLang, tx } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const navItems = Object.entries(tx.nav) as [string, string][];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[1000] animate-slideDown"
      style={{
        background: t.navBg,
        backdropFilter: "blur(20px)",
        borderBottom: `1px solid ${t.border}`,
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-16">
        <div
          className="cursor-pointer font-extrabold text-xl"
          style={{
            fontFamily: t.headingFont,
            color: t.primary,
            textShadow: theme === "neon" ? `0 0 10px ${t.primary}` : "none",
          }}
          onClick={() => scrollTo("hero")}
        >
          {theme === "neon" ? "> " : ""}{"<Dev/>"}
          {theme === "neon" ? "_" : ""}
        </div>

        <div className="hidden md:flex gap-7 items-center">
          {navItems.map(([key, label]) => (
            <span
              key={key}
              onClick={() => scrollTo(key)}
              className="cursor-pointer text-sm font-semibold transition-colors duration-300 hover:opacity-100"
              style={{ color: t.textSecondary, fontFamily: t.bodyFont }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = t.primary)
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = t.textSecondary)
              }
            >
              {label}
            </span>
          ))}
        </div>

        <div className="flex gap-2 items-center">
          {(Object.keys(themes) as ThemeKey[]).map((tk) => (
            <button
              key={tk}
              onClick={() => setTheme(tk)}
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
              style={{
                border:
                  theme === tk
                    ? `2px solid ${themes[tk].primary}`
                    : `1px solid ${themes[tk].border}`,
                background: themes[tk].bg,
                boxShadow:
                  theme === tk
                    ? `0 0 12px ${themes[tk].primary}44`
                    : "none",
              }}
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{ background: themes[tk].primary }}
              />
            </button>
          ))}
          <button
            onClick={() => setLang(lang === "th" ? "en" : "th")}
            className="ml-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer"
            style={{
              border: `1px solid ${t.border}`,
              background: "transparent",
              color: t.text,
              fontFamily: t.bodyFont,
            }}
          >
            {lang === "th" ? "EN" : "TH"}
          </button>

          <button
            className="md:hidden ml-2 text-2xl cursor-pointer"
            style={{ color: t.text, background: "none", border: "none" }}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="md:hidden px-6 pb-4 flex flex-col gap-3"
          style={{ background: t.navBg }}
        >
          {navItems.map(([key, label]) => (
            <span
              key={key}
              onClick={() => scrollTo(key)}
              className="cursor-pointer text-base font-semibold py-2"
              style={{ color: t.text, fontFamily: t.bodyFont }}
            >
              {label}
            </span>
          ))}
        </div>
      )}
    </nav>
  );
}
