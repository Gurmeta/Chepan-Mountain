import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { bgContent } from "../content/bg";
import { enContent } from "../content/en";
import { heContent } from "../content/he";
import { ukContent } from "../content/uk";
import type { Locale, SiteContent } from "../content/types";

const CONTENT_BY_LOCALE: Record<Locale, SiteContent> = {
  bg: bgContent,
  uk: ukContent,
  en: enContent,
  he: heContent,
};

const STORAGE_KEY = "chepan-lang";

interface I18nContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  setLocale: (next: Locale) => void;
  content: SiteContent;
}

const I18nContext = createContext<I18nContextValue>({
  locale: "bg",
  dir: "ltr",
  setLocale: () => {},
  content: bgContent,
});

function readInitialLocale(): Locale {
  try {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (param === "bg" || param === "uk" || param === "en" || param === "he") {
      return param;
    }
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "bg" || saved === "uk" || saved === "en" || saved === "he") {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return "bg";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale);

  const dir: "ltr" | "rtl" = locale === "he" ? "rtl" : "ltr";
  const content = CONTENT_BY_LOCALE[locale];

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.title = content.ui.pageTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute("content", content.ui.pageDescription);
    }
  }, [locale, dir, content.ui.pageTitle, content.ui.pageDescription]);

  return (
    <I18nContext.Provider value={{ locale, dir, setLocale, content }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
