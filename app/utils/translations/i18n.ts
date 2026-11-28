import { getLocales } from "expo-localization";
import { I18n } from "i18n-js";

import {
  en,
  de,
  fr,
  sv,
  ru,
  pl,
  pt,
  da,
  zh,
  ms,
  es,
  it,
  ar,
  cs,
  TranslationKeys,
} from "./resources";

// Configure
export const i18n = new I18n({ en, de, fr, sv, ru, pl, pt, da, zh, ms, es, it, ar, cs });
i18n.enableFallback = true;

// Test locales quickly by overriding this value
i18n.locale = getLocales()[0].languageTag;

/*
 * Pass a translation key and receive a translated string, optionally passing a template value.
 * eg.
 * t('act') // Act
 * t('monthlyEmissionNumber', { co2: '100kg' }) // Your emissions this month 100kg
 **/
export function t(key: keyof TranslationKeys, values?: { [id: string]: string }): string {
  return values ? i18n.t(key, values) : i18n.t(key);
}
