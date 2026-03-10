"use client";
import { useRef, useState, ReactNode } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";

export default function MagneticButton({
  children,
  onClick,
  style = {},
}: {
  children: ReactNode;
  onClick?: () => void;
  style?: React.CSSProperties;
}) {
  const { theme, t } = useTheme();
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.3;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.3;
    setOffset({ x, y });
  };

  return (
    <button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      className="cursor-pointer"
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px)`,
        transition: "transform 0.2s ease-out",
        padding: "14px 36px",
        fontSize: 16,
        fontWeight: 700,
        borderRadius: theme === "playful" ? 50 : 6,
        border: `2px solid ${t.buttonBorder}`,
        background: t.buttonBg,
        color: t.buttonText,
        fontFamily: t.bodyFont,
        letterSpacing: theme === "neon" ? 2 : 0,
        ...style,
      }}
    >
      {children}
    </button>
  );
}
