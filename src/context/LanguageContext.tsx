import React, { createContext, useContext, useEffect, useState } from "react";
import type { Language } from "@/types";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (te: string, en: string) => string;
  fontScale: "normal" | "large" | "xlarge";
  setFontScale: (scale: "normal" | "large" | "xlarge") => void;
  highContrast: boolean;
  setHighContrast: (v: boolean) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANG_STORAGE_KEY = "gram_suraksha_lang";
const FONT_STORAGE_KEY = "gram_suraksha_font_scale";

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Default language is Telugu ("te") as required
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "te" || saved === "en") return saved;
    } catch {
      // ignore storage access issues
    }
    return "te";
  });

  const [fontScale, setFontScaleState] = useState<"normal" | "large" | "xlarge">(() => {
    try {
      const saved = localStorage.getItem(FONT_STORAGE_KEY);
      if (saved === "normal" || saved === "large" || saved === "xlarge") return saved;
    } catch {
      // ignore
    }
    return "normal";
  });

  const [highContrast, setHighContrast] = useState(false);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, newLang);
    } catch {
      // ignore
    }
  };

  const toggleLang = () => setLang(lang === "te" ? "en" : "te");

  const setFontScale = (scale: "normal" | "large" | "xlarge") => {
    setFontScaleState(scale);
    try {
      localStorage.setItem(FONT_STORAGE_KEY, scale);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.remove("text-scale-large", "text-scale-xlarge");
    if (fontScale === "large") html.classList.add("text-scale-large");
    if (fontScale === "xlarge") html.classList.add("text-scale-xlarge");
  }, [fontScale]);

  useEffect(() => {
    const html = document.documentElement;
    if (highContrast) html.classList.add("high-contrast");
    else html.classList.remove("high-contrast");
  }, [highContrast]);

  const t = (te: string, en: string) => (lang === "te" ? te : en);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t,
        fontScale,
        setFontScale,
        highContrast,
        setHighContrast,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};
