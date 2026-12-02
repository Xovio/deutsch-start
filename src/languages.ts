// Explanation languages: the list lives in src/content/languages.json (name in the language itself, no flags).
// Adding a language = a line there + the Lang union in content/types.ts + translations (see docs/features/mehrsprachigkeit).
import data from './content/languages.json';
import type { Lang } from './content/types';

export interface LanguageInfo {
  code: Lang;
  /** Endonym, e.g. "Українська" – shown as is, in every UI language. */
  name: string;
  /** Writing direction of the explanation language. German text is always LTR (see [lang="de"] in styles.css). */
  dir: 'ltr' | 'rtl';
  /** For dates and numbers (Intl). */
  locale: string;
}

export const LANGUAGES = data as LanguageInfo[];
export const LANGS: Lang[] = LANGUAGES.map((l) => l.code);

export function isLang(x: unknown): x is Lang {
  return typeof x === 'string' && (LANGS as string[]).includes(x);
}

export function langInfo(lang: Lang): LanguageInfo {
  return LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];
}
