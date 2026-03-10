"use client";

import { ThemeProvider, useTheme } from "@/components/providers/ThemeProvider";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CursorTrail from "@/components/ui/CursorTrail";
import ParticleBackground from "@/components/ui/ParticleBackground";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Stats from "@/components/sections/Stats";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

function PageContent() {
  const { theme, t } = useTheme();

  return (
    <div
      style={{
        background:
          theme === "playful"
            ? "linear-gradient(135deg, #fef7ff 0%, #f0f7ff 40%, #fef7ff 70%, #fff5f5 100%)"
            : t.bg,
        color: t.text,
        fontFamily: t.bodyFont,
        minHeight: "100vh",
        position: "relative",
        overflowX: "hidden",
      }}
    >
      <ParticleBackground />
      <CursorTrail />
      <Navbar />
      <Hero />
      <About />
      <Stats />
      <Services />
      <Projects />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

export default function Home() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <PageContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}
