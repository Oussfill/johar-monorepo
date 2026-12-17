/**
 * Shared locale metadata for the unified JOHAR experience.
 * Arabic is the default locale (RTL); French and English are LTR.
 */
export const SUPPORTED_LOCALES = ["ar", "fr", "en"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];
export type Direction = "rtl" | "ltr";

export interface LocaleFontStack {
  /** Latin typeface used by the public expo site and the console. */
  latin: string;
  /** Arabic typeface used when the active locale is Arabic. */
  arabic: string;
  /** Monospace typeface used for IDs, tickets and technical data. */
  mono: string;
}

export interface LocaleDefinition {
  code: Locale;
  /** Native display name (used in language switchers). */
  label: string;
  englishLabel: string;
  dir: Direction;
  fonts: LocaleFontStack;
}

export const DEFAULT_LOCALE: Locale = "ar";

/** New unified storage key. */
export const LOCALE_STORAGE_KEY = "johar_locale";

/** Keys used by the legacy expo site and the legacy admin console. */
export const LEGACY_LOCALE_STORAGE_KEYS = ["jawhar_locale", "johar_lang"] as const;

export const LOCALE_DEFINITIONS: Record<Locale, LocaleDefinition> = {
  ar: {
    code: "ar",
    label: "العربية",
    englishLabel: "Arabic",
    dir: "rtl",
    fonts: { latin: "Poppins", arabic: "Cairo", mono: "JetBrains Mono" },
  },
  fr: {
    code: "fr",
    label: "Français",
    englishLabel: "French",
    dir: "ltr",
    fonts: { latin: "Poppins", arabic: "Cairo", mono: "JetBrains Mono" },
  },
  en: {
    code: "en",
    label: "English",
    englishLabel: "English",
    dir: "ltr",
    fonts: { latin: "Poppins", arabic: "Cairo", mono: "JetBrains Mono" },
  },
};

export interface LocaleStorageReader {
  getItem(key: string): string | null | undefined;
}

export interface LocaleDocumentTarget {
  documentElement: {
    lang: string;
    dir: string;
    dataset?: { locale?: string };
  };
  title: string;
}

export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === "string" &&
    (SUPPORTED_LOCALES as readonly string[]).includes(value)
  );
}

/** Accepts values such as "ar", "ar-SA", "fr_FR" and normalises them. */
export function normalizeLocale(value: string | null | undefined): Locale | null {
  if (!value) return null;
  const candidate = value.trim().toLowerCase().split(/[-_]/)[0];
  return isLocale(candidate) ? candidate : null;
}

export function resolveLocale(value?: string | null): Locale {
  return normalizeLocale(value) ?? DEFAULT_LOCALE;
}

export function getLocaleDefinition(locale: Locale): LocaleDefinition {
  return LOCALE_DEFINITIONS[locale] ?? LOCALE_DEFINITIONS[DEFAULT_LOCALE];
}

export function getLocaleDirection(locale: Locale): Direction {
  return getLocaleDefinition(locale).dir;
}

/**
 * Reads the active locale from storage, falling back to the legacy keys so
 * existing users keep their selected language after the merge.
 */
export function readStoredLocale(storage?: LocaleStorageReader | null): Locale {
  if (!storage) return DEFAULT_LOCALE;
  for (const key of [LOCALE_STORAGE_KEY, ...LEGACY_LOCALE_STORAGE_KEYS]) {
    const locale = normalizeLocale(storage.getItem(key));
    if (locale) return locale;
  }
  return DEFAULT_LOCALE;
}

/**
 * Applies `lang`, `dir`, `data-locale` (and optionally the document title) to
 * the document. Fonts switch automatically through the CSS in globals.css:
 * `html[lang="ar"]` uses Cairo first, other locales use Poppins first.
 */
export function applyLocaleToDocument(
  locale: Locale,
  target?: LocaleDocumentTarget | null,
  title?: string
): void {
  if (!target) return;
  const { code, dir } = getLocaleDefinition(locale);
  target.documentElement.lang = code;
  target.documentElement.dir = dir;
  if (target.documentElement.dataset) {
    target.documentElement.dataset.locale = code;
  }
  if (title) target.title = title;
}
