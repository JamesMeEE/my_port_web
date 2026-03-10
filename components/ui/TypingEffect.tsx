"use client";
import { useState, useEffect } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";

export default function TypingEffect({ texts }: { texts: string[] }) {
  const { t } = useTheme();
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIndex];
    if (!deleting && charIndex === current.length) {
      const timer = setTimeout(() => setDeleting(true), 1800);
      return () => clearTimeout(timer);
    }
    if (deleting && charIndex === 0) {
      setDeleting(false);
      setTextIndex((p) => (p + 1) % texts.length);
      return;
    }
    const timeout = deleting ? 40 : 80;
    const timer = setTimeout(() => {
      setCharIndex((p) => p + (deleting ? -1 : 1));
    }, timeout);
    return () => clearTimeout(timer);
  }, [charIndex, deleting, textIndex, texts]);

  return (
    <span style={{ color: t.primary, fontFamily: t.headingFont }}>
      {texts[textIndex].substring(0, charIndex)}
      <span
        className="animate-blink"
        style={{ borderRight: `3px solid ${t.primary}`, marginLeft: 2 }}
      />
    </span>
  );
}
