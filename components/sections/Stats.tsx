"use client";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useInView, useCountUp } from "@/hooks";

function StatCard({
  value,
  suffix,
  label,
  inView,
}: {
  value: number;
  suffix: string;
  label: string;
  inView: boolean;
}) {
  const { theme, t } = useTheme();
  const count = useCountUp(value, inView);

  return (
    <div className="text-center flex-1 px-3">
      <div
        className="text-[42px] font-black"
        style={{
          fontFamily: t.headingFont,
          color: t.primary,
          textShadow: theme === "neon" ? `0 0 20px ${t.primary}` : "none",
        }}
      >
        {count}
        {suffix}
      </div>
      <div
        className="text-sm mt-1"
        style={{ color: t.textSecondary, fontFamily: t.bodyFont }}
      >
        {label}
      </div>
    </div>
  );
}

export default function Stats() {
  const { theme, t } = useTheme();
  const { tx } = useLanguage();
  const [ref, inView] = useInView();

  return (
    <section
      ref={ref}
      className="py-16 px-6 relative z-[1]"
      style={{
        background:
          theme === "neon"
            ? "rgba(0,255,136,0.03)"
            : theme === "playful"
            ? "rgba(255,107,107,0.04)"
            : "rgba(30,58,95,0.03)",
      }}
    >
      <div
        className="max-w-[900px] mx-auto flex flex-wrap gap-6 justify-center transition-all duration-800"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(40px)",
        }}
      >
        {tx.about.stats.map((s, i) => (
          <StatCard key={i} {...s} inView={inView} />
        ))}
      </div>
    </section>
  );
}
