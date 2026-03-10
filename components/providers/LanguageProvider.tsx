"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import { Lang } from "@/types";
import { translations } from "@/lib/translations";

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  tx: (typeof translations)["en"];
}

const LangContext = createContext<LangContextType>({
  lang: "th",
  setLang: () => {},
  tx: translations.th,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("th");
  return (
    <LangContext.Provider value={{ lang, setLang, tx: translations[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LangContext);
}
