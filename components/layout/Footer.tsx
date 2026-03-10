"use client";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";

const icons = ["📧", "🐙", "📘", "🔗"];

export default function Footer() {
  const { theme, t } = useTheme();
  const { tx } = useLanguage();

  return (
    <footer
      className="relative z-[1] py-10 px-6 text-center"
      style={{
        borderTop: `1px solid ${t.border}`,
        background:
          theme === "neon"
            ? "rgba(0,0,0,0.3)"
            : theme === "playful"
            ? "rgba(255,107,107,0.03)"
            : "rgba(30,58,95,0.03)",
      }}
    >
      <div className="flex gap-6 justify-center mb-5">
        {icons.map((icon, i) => (
          <span
            key={i}
            className="text-xl cursor-pointer transition-transform duration-300 hover:scale-130"
          >
            {icon}
          </span>
        ))}
      </div>
      <p
        className="text-sm"
        style={{ color: t.textSecondary, fontFamily: t.bodyFont }}
      >
        {tx.footer.made} ❤️ {tx.footer.by} [Your Name] • Next.js + Supabase +
        Vercel
      </p>
      <p
        className="text-xs mt-1.5 opacity-60"
        style={{ color: t.textSecondary, fontFamily: t.bodyFont }}
      >
        © 2025 {tx.footer.rights}
      </p>
    </footer>
  );
}
