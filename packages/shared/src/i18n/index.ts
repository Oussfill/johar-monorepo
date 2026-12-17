import {
  DEFAULT_LOCALE,
  getLocaleDirection,
  type Direction,
  type Locale,
} from "./locales";
import { TRANSLATIONS, type SiteDictionary } from "./expo";
import {
  PLATFORM_TRANSLATIONS,
  translatePlatformKey,
  type PlatformDictionary,
  type PlatformInterpolationValues,
} from "./platform";

export * from "./locales";
export * from "./expo";
export * from "./platform";

export type PlatformTranslate = (
  key: string,
  fallback?: string,
  values?: PlatformInterpolationValues
) => string;

/**
 * Unified, framework-agnostic i18n façade for both the public expo site
 * (`expo`) and the platform console (`platform`).
 *
 * Usage:
 *   const i18n = createJoharI18n("ar");
 *   i18n.expo.hero.headlinePrefix;   // typed expo dictionary
 *   i18n.tp("landing.heroTitle1");   // console dictionary with fallbacks
 */
export interface JoharI18n {
  locale: Locale;
  dir: Direction;
  expo: SiteDictionary;
  platform: PlatformDictionary;
  tp: PlatformTranslate;
}

export function getExpoDictionary(locale: Locale): SiteDictionary {
  return TRANSLATIONS[locale] ?? TRANSLATIONS[DEFAULT_LOCALE];
}

export function createJoharI18n(locale: Locale = DEFAULT_LOCALE): JoharI18n {
  return {
    locale,
    dir: getLocaleDirection(locale),
    expo: getExpoDictionary(locale),
    platform: PLATFORM_TRANSLATIONS[locale] ?? PLATFORM_TRANSLATIONS[DEFAULT_LOCALE],
    tp: (key, fallback, values) =>
      translatePlatformKey(locale, key, fallback, values),
  };
}
