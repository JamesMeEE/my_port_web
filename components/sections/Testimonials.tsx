"use client";
import { useState, useEffect } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useInView } from "@/hooks";

export default function Testimonials() {
  const { theme, t } = useTheme();
  const { tx } = useLanguage();
  const [ref, inView] = useInView();
  const [scrollIdx, setScrollIdx] = useState(0);

  const items = tx.testimonials.items;

  useEffect(() => {
    const interval = setInterval(() => {
      setScrollIdx((p) => (p + 1) % items.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [items.length]);

  return (
    <section
      id="testimonials"
      ref={ref}
      className="py-24 px-6 relative z-[1] overflow-hidden"
    >
      <div
        className="transition-all duration-800"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(40px)",
        }}
      >
        <h2
          className="text-4xl font-black text-center mb-12"
          style={{ fontFamily: t.headingFont, color: t.text }}
        >
          {theme === "neon" && (
            <span style={{ color: t.primary }}>{"/* "}</span>
          )}
          {tx.testimonials.title}
          {theme === "neon" && (
            <span style={{ color: t.primary }}>{" */"}</span>
          )}
        </h2>

        <div className="max-w-[1100px] mx-auto overflow-hidden py-2">
          <div
            className="flex gap-6 transition-transform duration-800 ease-in-out"
            style={{
              transform: `translateX(-${scrollIdx * 384}px)`,
            }}
          >
            {[...items, ...items].map((item, i) => (
              <div
                key={i}
                className="flex-shrink-0"
                style={{
                  minWidth: 300,
                  maxWidth: 360,
                  padding: 28,
                  background:
                    typeof t.cardBg === "string" && t.cardBg.startsWith("linear")
                      ? t.cardBg
                      : t.bgCard,
                  borderRadius: theme === "playful" ? 24 : 12,
                  border: `1px solid ${t.border}`,
                  boxShadow: t.glow,
                }}
              >
                <div
                  className="text-4xl leading-none mb-3"
                  style={{ color: t.primary, fontFamily: "serif" }}
                >
                  &ldquo;
                </div>
                <p
                  className="text-sm leading-relaxed mb-4 min-h-[60px]"
                  style={{ color: t.text, fontFamily: t.bodyFont }}
                >
                  {item.message}
                </p>
                <div className="flex gap-0.5 mb-3">
                  {[...Array(item.rating)].map((_, j) => (
                    <span key={j} className="text-base" style={{ color: "#fbbf24" }}>
                      ★
                    </span>
                  ))}
                </div>
                <div
                  className="font-bold text-sm"
                  style={{ fontFamily: t.headingFont, color: t.text }}
                >
                  {item.name}
                </div>
                <div
                  className="text-xs"
                  style={{ color: t.textSecondary, fontFamily: t.bodyFont }}
                >
                  {item.company}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-2 justify-center mt-6">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setScrollIdx(i)}
              className="rounded border-none cursor-pointer transition-all duration-300"
              style={{
                width: scrollIdx === i ? 24 : 8,
                height: 8,
                background:
                  scrollIdx === i ? t.primary : `${t.primary}33`,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
