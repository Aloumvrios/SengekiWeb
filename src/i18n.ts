// Languages supported by the site. English lives at the root (/gallery),
// Greek under /el (/el/gallery).
export const languages = {
  en: 'English',
  el: 'Ελληνικά',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

/** Turn a language-neutral path like "/gallery" into the URL for `lang`. */
export function localizePath(path: string, lang: Lang): string {
  if (lang === defaultLang) return path;
  return path === '/' ? `/${lang}/` : `/${lang}${path}`;
}

/** Strip the language prefix and trailing slash: "/el/gallery/" -> "/gallery". */
export function neutralPath(pathname: string): string {
  const withoutLang = pathname.replace(/^\/el(?=\/|$)/, '');
  return withoutLang.replace(/\/+$/, '') || '/';
}
