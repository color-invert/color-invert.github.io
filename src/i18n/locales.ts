export const SITE_URL = 'https://colorinvert.online';

export const LOCALES = [
  { code: 'en', name: 'English', nativeName: 'English', ogLocale: 'en_US' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', ogLocale: 'es_ES' },
  { code: 'fr', name: 'French', nativeName: 'Français', ogLocale: 'fr_FR' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', ogLocale: 'de_DE' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', ogLocale: 'pt_BR' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', ogLocale: 'ru_RU' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', ogLocale: 'ja_JP' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', ogLocale: 'ko_KR' },
  { code: 'zh', name: 'Chinese', nativeName: '简体中文', ogLocale: 'zh_CN' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', ogLocale: 'it_IT' },
] as const;

export type LocaleCode = (typeof LOCALES)[number]['code'];

export const DEFAULT_LOCALE: LocaleCode = 'en';

export const SECONDARY_LOCALES: LocaleCode[] = LOCALES.filter(
  (l) => l.code !== DEFAULT_LOCALE
).map((l) => l.code);

export function getLocaleInfo(code: LocaleCode) {
  return LOCALES.find((l) => l.code === code) ?? LOCALES[0];
}

/**
 * Builds a consistent trailing-slash path for a given locale and relative route.
 * Example: localizedPath('en', '') -> '/'
 * Example: localizedPath('es', '') -> '/es/'
 * Example: localizedPath('en', 'batch-invert') -> '/batch-invert/'
 * Example: localizedPath('ru', 'batch-invert') -> '/ru/batch-invert/'
 */
export function localizedPath(locale: LocaleCode, route = ''): string {
  const clean = route.replace(/^\/+|\/+$/g, '');
  if (locale === DEFAULT_LOCALE) {
    return clean ? `/${clean}/` : '/';
  }
  return clean ? `/${locale}/${clean}/` : `/${locale}/`;
}

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export interface HreflangEntry {
  hreflang: string;
  href: string;
}

/**
 * Generates a complete, self-referencing, reciprocal hreflang cluster + x-default.
 */
export function buildHreflangCluster(route: string): HreflangEntry[] {
  const entries: HreflangEntry[] = LOCALES.map((l) => ({
    hreflang: l.code,
    href: absoluteUrl(localizedPath(l.code, route)),
  }));
  entries.push({
    hreflang: 'x-default',
    href: absoluteUrl(localizedPath(DEFAULT_LOCALE, route)),
  });
  return entries;
}
