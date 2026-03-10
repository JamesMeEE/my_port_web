export type ThemeKey = "neon" | "clean" | "playful";

export interface ThemeConfig {
  key: ThemeKey;
  label: string;
  labelTh: string;
  bg: string;
  bgSecondary: string;
  bgCard: string;
  text: string;
  textSecondary: string;
  primary: string;
  secondary: string;
  accent: string;
  border: string;
  glow: string;
  headingFont: string;
  bodyFont: string;
  cardBg: string;
  buttonBg: string;
  buttonBorder: string;
  buttonText: string;
  buttonHover: string;
  navBg: string;
  inputBg: string;
  inputBorder: string;
}

export type Lang = "th" | "en";

export interface Project {
  id: number;
  title: string;
  cat: string;
  desc: string;
  tech: string[];
  color: string;
}

export interface Testimonial {
  name: string;
  company: string;
  message: string;
  rating: number;
}

export interface ServiceItem {
  icon: string;
  title: string;
  desc: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}
