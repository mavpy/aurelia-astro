import uk from '../i18n/uk.json';
import tr from '../i18n/tr.json';

export const locales = ['en', 'uk', 'tr'] as const;
export type Locale = (typeof locales)[number];

// Keyed by the English text, so pages stay readable and English needs no dictionary.
const strings: Record<string, Record<string, string>> = { uk, tr };

/** getStaticPaths entries for a page under src/pages/[...lang]/: `/x`, `/uk/x`, `/tr/x` */
export const langPaths = () => locales.map((l) => ({ params: { lang: l === 'en' ? undefined : l } }));

/** Pathname without the locale prefix and trailing slash: `/uk/about/` -> `/about` */
export const basePath = (pathname: string) =>
  pathname.replace(/^\/(uk|tr)(?=\/|$)/, '').replace(/\/$/, '') || '/';

/** Only the legal/utility pages and the 404 page are English-only. */
export const isLocalized = (path: string) => !/^\/(utility-pages\/|404)/.test(basePath(path));

export function localePath(locale: string, path: string) {
  if (locale === 'en' || !isLocalized(path)) return path;
  return `/${locale}${path === '/' ? '' : path}`;
}

/** `t` translates English text, `l` localizes an internal link. Pass Astro.currentLocale. */
export function i18n(locale = 'en') {
  return {
    t(text: string) {
      if (locale === 'en') return text;
      const key = text.replace(/\s+/g, ' ').trim();
      const found = strings[locale][key];
      if (!found) console.warn(`[i18n] missing ${locale}: "${key}"`);
      return found ?? text;
    },
    l: (path: string) => localePath(locale, path),
  };
}
