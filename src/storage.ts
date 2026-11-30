import type { Lang } from './content/types';
import type { CardState } from './srs';

const KEY = 'deutsch-start';
const VERSION = 1;

export type Theme = 'system' | 'light' | 'dark';

export interface AppState {
  version: number;
  lang: Lang | null;
  slowSpeech: boolean;
  theme: Theme;
  /** Spaced-repetition state per item id. */
  cards: Record<string, CardState>;
  /** Ids of completed lessons. */
  completedLessons: string[];
  /** Ids of knowledge articles the learner has opened. */
  readArticles: string[];
}

export function defaultState(): AppState {
  return { version: VERSION, lang: null, slowSpeech: false, theme: 'system', cards: {}, completedLessons: [], readArticles: [] };
}

/** Validates and migrates an unknown value into AppState. Returns null if unusable. */
export function parseState(raw: unknown): AppState | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Partial<AppState>;
  if (typeof r.version !== 'number' || r.version > VERSION) return null;
  // Future migrations go here: if (r.version === 1) { ...; r.version = 2 }
  const base = defaultState();
  return {
    version: VERSION,
    lang: r.lang === 'uk' || r.lang === 'en' ? r.lang : base.lang,
    slowSpeech: typeof r.slowSpeech === 'boolean' ? r.slowSpeech : base.slowSpeech,
    theme: r.theme === 'light' || r.theme === 'dark' || r.theme === 'system' ? r.theme : base.theme,
    cards: r.cards && typeof r.cards === 'object' ? r.cards : base.cards,
    completedLessons: Array.isArray(r.completedLessons) ? r.completedLessons : base.completedLessons,
    readArticles: Array.isArray(r.readArticles) ? r.readArticles : base.readArticles,
  };
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return parseState(JSON.parse(raw)) ?? defaultState();
  } catch {
    // Corrupt or inaccessible storage: start fresh but don't overwrite until next save.
  }
  return defaultState();
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage full or disabled (private mode) – app keeps working in memory.
  }
}

export function exportState(state: AppState): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `deutsch-start-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
