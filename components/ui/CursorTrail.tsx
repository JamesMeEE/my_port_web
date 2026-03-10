"use client";
import { useState, useEffect, useRef } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";

export default function CursorTrail() {
  const { theme, t } = useTheme();
  const [dots, setDots] = useState<{ id: number; x: number; y: number }[]>([]);
  const idRef = useRef(0);

  useEffect(() => {
    if (theme === "clean") return;
    const handler = (e: MouseEvent) => {
      idRef.current++;
      setDots((p) => [
        ...p.slice(-12),
        { id: idRef.current, x: e.clientX, y: e.clientY },
      ]);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [theme]);

  useEffect(() => {
    if (dots.length === 0) return;
    const timer = setTimeout(() => setDots((p) => p.slice(1)), 100);
    return () => clearTimeout(timer);
  }, [dots]);

  if (theme === "clean") return null;
  const color = theme === "neon" ? "#00ff88" : "#ff6b6b";

  return (
    <div className="fixed top-0 left-0 pointer-events-none z-[9999]">
      {dots.map((d, i) => (
        <div
          key={d.id}
          className="fixed rounded-full transition-opacity duration-100"
          style={{
            left: d.x - 4,
            top: d.y - 4,
            width: 8,
            height: 8,
            background: color,
            opacity: ((i + 1) / dots.length) * 0.7,
            boxShadow: `0 0 ${6 + i}px ${color}`,
          }}
        />
      ))}
    </div>
  );
}
