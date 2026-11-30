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
  /** Local day (YYYY-MM-DD) of the last finished lesson/review – only used for a friendly greeting. */
  lastActiveDay: string | null;
}

export function defaultState(): AppState {
  return { version: VERSION, lang: null, slowSpeech: false, theme: 'system', cards: {}, completedLessons: [], readArticles: [], lastActiveDay: null };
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
    lastActiveDay: typeof r.lastActiveDay === 'string' ? r.lastActiveDay : base.lastActiveDay,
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

/** Today as YYYY-MM-DD in local time. */
export function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Whole days between a YYYY-MM-DD day and today (null if unknown). */
export function daysSince(day: string | null): number | null {
  if (!day) return null;
  const [y, m, d] = day.split('-').map(Number);
  const then = new Date(y, m - 1, d).getTime();
  const [ty, tm, td] = today().split('-').map(Number);
  return Math.round((new Date(ty, tm - 1, td).getTime() - then) / 86400000);
}
