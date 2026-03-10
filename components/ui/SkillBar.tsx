"use client";
import { useTheme } from "@/components/providers/ThemeProvider";

export default function SkillBar({
  name,
  level,
  inView,
  delay,
}: {
  name: string;
  level: number;
  inView: boolean;
  delay: number;
}) {
  const { theme, t } = useTheme();

  const gradients: Record<string, string> = {
    neon: `linear-gradient(90deg, ${t.primary}, ${t.secondary})`,
    playful: `linear-gradient(90deg, ${t.primary}, ${t.secondary}, ${t.accent})`,
    clean: `linear-gradient(90deg, ${t.primary}, ${t.secondary})`,
  };

  return (
    <div className="mb-4">
      <div
        className="flex justify-between mb-1.5"
        style={{ fontFamily: t.bodyFont, fontSize: 14, color: t.text }}
      >
        <span>{name}</span>
        <span style={{ color: t.primary, fontWeight: 700 }}>{level}%</span>
      </div>
      <div
        className="h-2 rounded overflow-hidden"
        style={{
          background:
            theme === "neon" ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
        }}
      >
        <div
          className="h-full rounded"
          style={{
            width: inView ? `${level}%` : "0%",
            background: gradients[theme],
            transition: `width 1.2s ease-out ${delay}s`,
            boxShadow: theme === "neon" ? `0 0 10px ${t.primary}` : "none",
          }}
        />
      </div>
    </div>
  );
}
