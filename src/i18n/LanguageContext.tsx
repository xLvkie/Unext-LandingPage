"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import { en } from "./en";
import { es } from "./es";
import type { Language, Translations } from "./types";

const LOCALE_STORAGE_KEY = "unext_locale";
const LOCALE_CHANGE_EVENT = "unext-locale-change";

const dictionaries: Record<Language, Translations> = {
  es,
  en,
};

function normalizeLanguage(value: string | null | undefined): Language | null {
  if (value === "en" || value === "en-US") {
    return "en";
  }
  if (value === "es" || value === "es-419") {
    return "es";
  }
  return null;
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LOCALE_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LOCALE_CHANGE_EVENT, callback);
  };
}

function getSnapshot(): Language {
  try {
    const saved = normalizeLanguage(
      window.localStorage.getItem(LOCALE_STORAGE_KEY)
    );
    if (saved) {
      return saved;
    }

    const browserLang = window.navigator?.language?.toLowerCase() ?? "";
    return browserLang.startsWith("en") ? "en" : "es";
  } catch {
    return "es";
  }
}

function getServerSnapshot(): Language {
  return "es";
}

interface LanguageContextValue {
  language: Language;
  setLanguage: (next: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const language = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const setLanguage = useCallback((next: Language) => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors in restricted browsing contexts
    }
    window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === "es" ? "en" : "es");
  }, [language, setLanguage]);

  const t = dictionaries[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.meta.title;
  }, [language, t.meta.title]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t,
    }),
    [language, setLanguage, toggleLanguage, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
