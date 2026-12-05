export const LANGUAGES = ['en', 'nl'] as const;
export type Language = (typeof LANGUAGES)[number];
export const DEFAULT_LANGUAGE: Language = 'en';

export function isLanguage(value: string): value is Language {
  return (LANGUAGES as readonly string[]).includes(value);
}

/** Site path in a language: English at the root, Dutch under /nl/. */
export function localizedPath(path: string, language: Language): string {
  const normalised = path.startsWith('/') ? path : `/${path}`;
  return language === DEFAULT_LANGUAGE ? normalised : `/${language}${normalised}`;
}

/**
 * The language a site path (without base path) is in, and the same path without
 * its language prefix: "/nl/work/" -> { language: "nl", path: "/work/" }.
 */
export function parseLocalizedPath(path: string): { language: Language; path: string } {
  const match = /^\/([a-z]{2})(\/.*|$)/.exec(path);
  if (match?.[1] && isLanguage(match[1]) && match[1] !== DEFAULT_LANGUAGE) {
    return { language: match[1], path: match[2] || '/' };
  }
  return { language: DEFAULT_LANGUAGE, path };
}
