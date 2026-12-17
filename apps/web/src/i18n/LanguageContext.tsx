"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  applyLocaleToDocument,
  createJoharI18n,
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  readStoredLocale,
  type Direction,
  type Locale,
  type PlatformTranslate,
  type SiteDictionary,
} from "@johar/shared";

interface LanguageContextValue {
  locale: Locale;
  dir: Direction;
  /** Typed dictionary for the public expo site. */
  t: SiteDictionary;
  /** Flat/dotted translator for the JOHAR platform console. */
  tp: PlatformTranslate;
  setLocale: (next: Locale) => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    const stored = readStoredLocale(window.localStorage);
    if (stored !== DEFAULT_LOCALE) {
      // Sync saved locale asynchronously via microtask to avoid synchronous setState-in-effect
      Promise.resolve().then(() => setLocaleState(stored));
    }
    try {
      // Migrates legacy keys (jawhar_locale / johar_lang) to the unified key.
      window.localStorage.setItem(LOCALE_STORAGE_KEY, stored);
    } catch {
      // Storage can be unavailable in private browsing; keep in-memory locale.
    }
  }, []);

  useEffect(() => {
    const i18n = createJoharI18n(locale);
    applyLocaleToDocument(locale, document, i18n.expo.brand.siteTitle);
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage write failures.
    }
  }, []);

  const value = useMemo<LanguageContextValue>(() => {
    const i18n = createJoharI18n(locale);
    return {
      locale,
      dir: i18n.dir,
      t: i18n.expo,
      tp: i18n.tp,
      setLocale,
    };
  }, [locale, setLocale]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
