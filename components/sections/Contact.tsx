"use client";
import { useState } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useInView } from "@/hooks";
import MagneticButton from "@/components/ui/MagneticButton";
import { socialLinks } from "@/lib/constants";

export default function Contact() {
  const { theme, t } = useTheme();
  const { tx } = useLanguage();
  const [ref, inView] = useInView();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } catch (e) {}
    setTimeout(() => setStatus("sent"), 800);
    setTimeout(() => {
      setStatus("idle");
      setForm({ name: "", email: "", phone: "", service: "", message: "" });
    }, 3000);
  };

  const inputStyle: React.CSSProperties = {
    padding: "14px 18px",
    borderRadius: theme === "playful" ? 16 : 8,
    border: `1px solid ${t.inputBorder}`,
    background: t.inputBg,
    color: t.text,
    fontFamily: t.bodyFont,
    fontSize: 14,
    transition: "all 0.3s",
    outline: "none",
    width: "100%",
  };

  return (
    <section
      id="contact"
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
          className="text-4xl font-black text-center mb-2"
          style={{ fontFamily: t.headingFont, color: t.text }}
        >
          {theme === "neon" && (
            <span style={{ color: t.primary }}>{"$ "}</span>
          )}
          {tx.contact.title}
        </h2>
        <p
          className="text-center mb-12"
          style={{ color: t.textSecondary, fontFamily: t.bodyFont, fontSize: 16 }}
        >
          {tx.contact.subtitle}
        </p>

        <div className="flex gap-12 flex-wrap">
          <div className="flex-1 min-w-[320px]">
            <div className="flex flex-col gap-4">
              <input
                type="text"
                placeholder={tx.contact.name}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                style={inputStyle}
              />
              <input
                type="email"
                placeholder={tx.contact.email}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                style={inputStyle}
              />
              <input
                type="tel"
                placeholder={tx.contact.phone}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                style={inputStyle}
              />
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                style={{
                  ...inputStyle,
                  color: form.service ? t.text : t.textSecondary,
                }}
              >
                <option value="">{tx.contact.service}</option>
                {tx.contact.serviceOpts.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
              <textarea
                placeholder={tx.contact.message}
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                style={{ ...inputStyle, resize: "vertical" }}
              />
              <MagneticButton
                onClick={handleSubmit}
                style={{
                  width: "100%",
                  textAlign: "center" as const,
                  opacity: status === "sending" ? 0.7 : 1,
                  background:
                    status === "sent"
                      ? theme === "neon"
                        ? "#00ff88"
                        : "#22c55e"
                      : t.buttonBg,
                  color: status === "sent" ? "#fff" : t.buttonText,
                  borderColor:
                    status === "sent" ? "transparent" : t.buttonBorder,
                }}
              >
                {status === "idle"
                  ? tx.contact.send
                  : status === "sending"
                  ? tx.contact.sending
                  : tx.contact.sent}
              </MagneticButton>
            </div>
          </div>

          <div className="flex-1 min-w-[220px]">
            <h3
              className="text-lg font-bold mb-6"
              style={{ fontFamily: t.headingFont, color: t.text }}
            >
              {tx.contact.channels}
            </h3>
            {socialLinks.map((ch, i) => (
              <a
                key={i}
                href={ch.href}
                className="flex items-center gap-3.5 py-3.5 no-underline transition-all duration-300"
                style={{
                  borderBottom: `1px solid ${t.border}`,
                  color: t.text,
                  fontFamily: t.bodyFont,
                  fontSize: 15,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = t.primary;
                  (e.currentTarget as HTMLElement).style.paddingLeft = "8px";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = t.text;
                  (e.currentTarget as HTMLElement).style.paddingLeft = "0";
                }}
              >
                <span className="text-xl">{ch.icon}</span>
                <span>{ch.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
