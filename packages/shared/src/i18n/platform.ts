import arPlatform from "./locales/platform/ar.json";
import frPlatform from "./locales/platform/fr.json";
import enPlatform from "./locales/platform/en.json";
import { CONSOLE_TRANSLATIONS } from "./console";
import { DEFAULT_LOCALE, type Locale } from "./locales";

/**
 * Platform (console) messages are a mix of flat keys (`audit`, `kpi`) and
 * nested sections (`landing.navServices`, `login.title`). The translator
 * supports both shapes, which keeps the API compatible with the legacy
 * i18next calls used by the admin console.
 */
export type PlatformMessage = string | { [key: string]: PlatformMessage };

export interface PlatformDictionary {
  [key: string]: PlatformMessage;
}

export type PlatformInterpolationValues = Record<string, string | number>;

export const PLATFORM_TRANSLATIONS: Record<Locale, PlatformDictionary> = {
  ar: { ...(arPlatform as PlatformDictionary), ...CONSOLE_TRANSLATIONS.ar, console: CONSOLE_TRANSLATIONS.ar },
  fr: { ...(frPlatform as PlatformDictionary), ...CONSOLE_TRANSLATIONS.fr, console: CONSOLE_TRANSLATIONS.fr },
  en: { ...(enPlatform as PlatformDictionary), ...CONSOLE_TRANSLATIONS.en, console: CONSOLE_TRANSLATIONS.en },
};

export function getPlatformDictionary(locale: Locale): PlatformDictionary {
  return PLATFORM_TRANSLATIONS[locale] ?? PLATFORM_TRANSLATIONS[DEFAULT_LOCALE];
}

function interpolate(
  template: string,
  values?: PlatformInterpolationValues
): string {
  if (!values) return template;
  return template.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (match, key: string) => {
    const value = values[key];
    return value === undefined ? match : String(value);
  });
}

function lookup(
  dictionary: PlatformDictionary,
  key: string
): string | undefined {
  // Flat keys can contain dots; check the direct key first.
  const direct = dictionary[key];
  if (typeof direct === "string") return direct;

  const keys = key.split(".");
  let current: PlatformMessage | undefined = dictionary;
  for (const segment of keys) {
    if (typeof current !== "object" || current === null) return undefined;
    current = current[segment];
  }
  return typeof current === "string" ? current : undefined;
}

export function translatePlatformKey(
  locale: Locale,
  key: string,
  fallback?: string,
  values?: PlatformInterpolationValues
): string {
  const activeDictionary = getPlatformDictionary(locale);
  const message =
    lookup(activeDictionary, key) ??
    lookup(PLATFORM_TRANSLATIONS[DEFAULT_LOCALE], key) ??
    fallback;
  if (message === undefined) return key;
  return interpolate(message, values);
}
