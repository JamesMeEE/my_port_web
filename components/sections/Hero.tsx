"use client";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useInView } from "@/hooks";
import TypingEffect from "@/components/ui/TypingEffect";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Hero() {
  const { theme, t } = useTheme();
  const { tx } = useLanguage();
  const [ref, inView] = useInView(0.1);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      ref={ref}
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-[120px] pb-20 relative z-[1]"
    >
      <div
        className="transition-all duration-800"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(40px)",
        }}
      >
        <div className="flex gap-5 justify-center mb-8">
          {["⚛️", "📊", "📈"].map((icon, i) => (
            <span
              key={i}
              className="text-4xl inline-block animate-float"
              style={{ animationDelay: `${i * 0.4}s` }}
            >
              {icon}
            </span>
          ))}
        </div>

        {theme === "neon" && (
          <div
            className="text-sm mb-4 opacity-70"
            style={{
              fontFamily: t.headingFont,
              color: t.primary,
              letterSpacing: 3,
            }}
          >
            ~/portfolio $&nbsp;
          </div>
        )}

        <h1
          style={{ fontFamily: t.headingFont }}
          className="text-[clamp(32px,6vw,64px)] font-black mb-4 leading-tight"
        >
          <span style={{ color: t.text }}>{tx.hero.greeting} </span>
          <span
            style={{
              color: t.primary,
              textShadow:
                theme === "neon" ? `0 0 30px ${t.primary}` : "none",
              ...(theme === "playful"
                ? {
                    background: `linear-gradient(135deg, ${t.primary}, ${t.secondary})`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }
                : {}),
            }}
          >
            {tx.hero.name}
          </span>
        </h1>

        <div
          className="text-[clamp(18px,3vw,28px)] min-h-[40px] mb-9"
          style={{ fontFamily: t.headingFont }}
        >
          <TypingEffect texts={tx.hero.roles} />
        </div>

        <div className="flex gap-4 justify-center flex-wrap">
          <MagneticButton onClick={() => scrollTo("projects")}>
            {tx.hero.cta1}
          </MagneticButton>
          <MagneticButton
            onClick={() => scrollTo("contact")}
            style={{
              background: "transparent",
              color: t.primary,
              border: `2px solid ${t.primary}`,
            }}
          >
            {tx.hero.cta2}
          </MagneticButton>
        </div>
      </div>

      <div
        className="absolute bottom-8 animate-scrollBounce cursor-pointer text-2xl"
        style={{ color: t.textSecondary }}
        onClick={() => scrollTo("about")}
      >
        ↓
      </div>
    </section>
  );
}
