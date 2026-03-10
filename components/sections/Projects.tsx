"use client";
import { useState } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useInView } from "@/hooks";
import TiltCard from "@/components/ui/TiltCard";

const catColors: Record<string, string> = {
  web: "#00ff88",
  sheets: "#a855f7",
  excel: "#06b6d4",
};

const filterMap: Record<string, string> = {
  All: "All",
  Web: "web",
  Sheets: "sheets",
  Excel: "excel",
  "ทั้งหมด": "All",
  "เว็บ": "web",
};

export default function Projects() {
  const { theme, t } = useTheme();
  const { lang, tx } = useLanguage();
  const [ref, inView] = useInView();
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<(typeof tx.projects.items)[0] | null>(null);

  const resetFilter = () => {
    setFilter(tx.projects.filters[0]);
  };

  const filtered = tx.projects.items.filter((p) => {
    const f = filterMap[filter] || "All";
    return f === "All" || p.cat === f;
  });

  return (
    <section
      id="projects"
      ref={ref}
      className="py-24 px-6 max-w-[1100px] mx-auto relative z-[1]"
    >
      <div
        className="transition-all duration-800"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(40px)",
        }}
      >
        <h2
          className="text-4xl font-black text-center mb-3"
          style={{ fontFamily: t.headingFont, color: t.text }}
        >
          {theme === "neon" && (
            <span style={{ color: t.primary }}>{"< "}</span>
          )}
          {tx.projects.title}
          {theme === "neon" && (
            <span style={{ color: t.primary }}>{" />"}</span>
          )}
        </h2>

        <div className="flex gap-3 justify-center mb-10 flex-wrap">
          {tx.projects.filters.map((f) => {
            const isActive = filter === f;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="px-5 py-2 rounded-full text-sm font-bold cursor-pointer transition-all duration-300"
                style={{
                  fontFamily: t.bodyFont,
                  background: isActive ? t.primary : "transparent",
                  color: isActive
                    ? theme === "neon"
                      ? "#0a0a0f"
                      : "#ffffff"
                    : t.textSecondary,
                  border: `1px solid ${isActive ? t.primary : t.border}`,
                }}
              >
                {f}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, i) => (
            <div
              key={p.id}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(30px)",
                transition: `opacity 0.6s ease-out ${i * 0.15}s, transform 0.6s ease-out ${i * 0.15}s`,
              }}
            >
              <TiltCard
                style={{
                  background:
                    typeof t.cardBg === "string" && t.cardBg.startsWith("linear")
                      ? t.cardBg
                      : t.bgCard,
                  borderRadius: theme === "playful" ? 20 : 12,
                  overflow: "hidden",
                  border: `1px solid ${t.border}`,
                  cursor: "pointer",
                  boxShadow: t.glow,
                }}
              >
                <div onClick={() => setSelected(p)}>
                  <div
                    className="h-44 flex items-center justify-center relative"
                    style={{
                      background: `linear-gradient(135deg, ${p.color}22, ${p.color}44)`,
                    }}
                  >
                    <span className="text-5xl opacity-60">
                      {p.cat === "web"
                        ? "🌐"
                        : p.cat === "sheets"
                        ? "📊"
                        : "📈"}
                    </span>
                    <div
                      className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold uppercase"
                      style={{
                        background: catColors[p.cat] + "22",
                        color: catColors[p.cat],
                        border: `1px solid ${catColors[p.cat]}44`,
                        fontFamily: t.bodyFont,
                      }}
                    >
                      {p.cat}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3
                      className="text-lg font-bold mb-2"
                      style={{ fontFamily: t.headingFont, color: t.text }}
                    >
                      {p.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed mb-3"
                      style={{ color: t.textSecondary, fontFamily: t.bodyFont }}
                    >
                      {p.desc}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tech.map((tc) => (
                        <span
                          key={tc}
                          className="px-2.5 py-0.5 rounded-full text-xs"
                          style={{
                            fontFamily: t.bodyFont,
                            background:
                              theme === "neon"
                                ? "rgba(0,255,136,0.1)"
                                : theme === "playful"
                                ? "rgba(255,107,107,0.1)"
                                : "rgba(30,58,95,0.08)",
                            color: t.primary,
                            border: `1px solid ${t.border}`,
                          }}
                        >
                          {tc}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[2000] flex items-center justify-center p-6"
          style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)" }}
          onClick={() => setSelected(null)}
        >
          <div
            className="max-w-[560px] w-full relative animate-bounceIn"
            style={{
              borderRadius: theme === "playful" ? 24 : 16,
              background: theme === "neon" ? "#0f0f1a" : "#ffffff",
              border: `1px solid ${t.border}`,
              padding: 32,
              boxShadow: "0 24px 80px rgba(0,0,0,0.3)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-2xl cursor-pointer bg-transparent border-none"
              style={{ color: t.textSecondary }}
              onClick={() => setSelected(null)}
            >
              ✕
            </button>
            <div
              className="h-48 rounded-xl mb-5 flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${selected.color}33, ${selected.color}55)`,
              }}
            >
              <span className="text-7xl">
                {selected.cat === "web"
                  ? "🌐"
                  : selected.cat === "sheets"
                  ? "📊"
                  : "📈"}
              </span>
            </div>
            <h3
              className="text-2xl font-extrabold mb-2"
              style={{ fontFamily: t.headingFont, color: t.text }}
            >
              {selected.title}
            </h3>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ color: t.textSecondary, fontFamily: t.bodyFont }}
            >
              {selected.desc}
            </p>
            <div className="flex flex-wrap gap-2 mb-5">
              {selected.tech.map((tc) => (
                <span
                  key={tc}
                  className="px-3.5 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: `${t.primary}15`,
                    color: t.primary,
                    fontFamily: t.bodyFont,
                  }}
                >
                  {tc}
                </span>
              ))}
            </div>
            <div
              className="text-xs italic"
              style={{ color: t.textSecondary, fontFamily: t.bodyFont }}
            >
              {lang === "th"
                ? "🖼️ รูปภาพและวิดีโอจะโหลดจาก Supabase Storage"
                : "🖼️ Images & videos will load from Supabase Storage"}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
