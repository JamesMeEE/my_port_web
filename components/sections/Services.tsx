"use client";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useInView } from "@/hooks";
import TiltCard from "@/components/ui/TiltCard";

export default function Services() {
  const { theme, t } = useTheme();
  const { tx } = useLanguage();
  const [ref, inView] = useInView();

  return (
    <section
      id="services"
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
          className="text-4xl font-black text-center mb-12"
          style={{ fontFamily: t.headingFont, color: t.text }}
        >
          {theme === "neon" && (
            <span style={{ color: t.primary }}>{"{ "}</span>
          )}
          {tx.services.title}
          {theme === "neon" && (
            <span style={{ color: t.primary }}>{" }"}</span>
          )}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tx.services.items.map((svc, i) => (
            <TiltCard key={i}>
              <div
                className="p-8 h-full"
                style={{
                  borderRadius: theme === "playful" ? 24 : 12,
                  background:
                    typeof t.cardBg === "string" && t.cardBg.startsWith("linear")
                      ? t.cardBg
                      : t.bgCard,
                  border: `1px solid ${t.border}`,
                  boxShadow: t.glow,
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateY(0)" : "translateY(30px)",
                  transition: `opacity 0.6s ease-out ${i * 0.15}s, transform 0.6s ease-out ${i * 0.15}s`,
                }}
              >
                <div className="text-5xl mb-4">{svc.icon}</div>
                <h3
                  className="text-xl font-bold mb-3"
                  style={{ fontFamily: t.headingFont, color: t.text }}
                >
                  {svc.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: t.textSecondary, fontFamily: t.bodyFont }}
                >
                  {svc.desc}
                </p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
