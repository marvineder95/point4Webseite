import { ui, defaultLang, type Lang, type UIKey } from './ui';

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Home path for a locale (default locale lives at root). */
export function homeHref(lang: Lang): string {
  return lang === defaultLang ? '/' : `/${lang}/`;
}
