"use client";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useInView } from "@/hooks";
import SkillBar from "@/components/ui/SkillBar";

export default function About() {
  const { theme, t } = useTheme();
  const { tx } = useLanguage();
  const [ref, inView] = useInView();

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 px-6 max-w-[1000px] mx-auto relative z-[1]"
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
            <span style={{ color: t.primary }}>{"// "}</span>
          )}
          {tx.about.title}
          {theme === "neon" && <span style={{ color: t.primary }}>{" _"}</span>}
        </h2>

        <div className="flex gap-12 flex-wrap items-start">
          <div className="flex-1 min-w-[280px]">
            <div
              className="w-44 h-44 mx-auto mb-6 flex items-center justify-center text-6xl"
              style={{
                borderRadius: theme === "playful" ? "50%" : 16,
                background: `linear-gradient(135deg, ${t.primary}33, ${t.secondary}33)`,
                border: `3px solid ${t.primary}44`,
                boxShadow:
                  theme === "neon" ? `0 0 30px ${t.primary}22` : t.glow,
              }}
            >
              👨‍💻
            </div>
            <p
              className="text-sm leading-relaxed text-center px-3"
              style={{ color: t.textSecondary, fontFamily: t.bodyFont }}
            >
              {tx.about.bio}
            </p>
          </div>

          <div className="flex-1 min-w-[300px]">
            <h3
              className="text-lg font-bold mb-5"
              style={{ fontFamily: t.headingFont, color: t.text }}
            >
              {tx.about.skillsTitle}
            </h3>
            {tx.skills.map((s, i) => (
              <SkillBar
                key={s.name}
                name={s.name}
                level={s.level}
                inView={inView}
                delay={i * 0.15}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
