import type { LocaleCode } from './locales';
import type { TranslationDict } from './types';
import { en } from './translations/en';
import { es } from './translations/es';
import { fr } from './translations/fr';
import { de } from './translations/de';
import { pt } from './translations/pt';
import { ru } from './translations/ru';
import { ja } from './translations/ja';
import { ko } from './translations/ko';
import { zh } from './translations/zh';
import { it } from './translations/it';

const DICTS: Record<LocaleCode, TranslationDict> = {
  en,
  es,
  fr,
  de,
  pt,
  ru,
  ja,
  ko,
  zh,
  it,
};

export function getTranslations(locale: LocaleCode): TranslationDict {
  return DICTS[locale] ?? en;
}

export * from './locales';
export * from './types';
