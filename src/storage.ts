import { isLang } from './languages';
import type { Lang } from './content/types';
import type { CardState } from './srs';

const KEY = 'deutsch-start';
const VERSION = 3;

export type Theme = 'system' | 'light' | 'dark';

/** Optional if-then plan ("When I …, I do 5 minutes of German"). Only stored locally. */
export interface StudyPlan {
  /** Id of an anchor from src/content/plan.json, or "custom". */
  anchor: string;
  /** Own wording when anchor === "custom". */
  custom: string;
  /** Weekdays 0 = Sunday … 6 = Saturday. */
  days: number[];
  /** "HH:MM" for a calendar reminder, or "" for none. */
  time: string;
}

/** v3: Practice for the "Leben in Deutschland" / naturalisation test. Only stored locally. */
export interface LidProgress {
  /** Federal state for the 10 state questions (id from src/content/lid/questions.json), null = not chosen yet. */
  land: string | null;
  /** Correct answers in a row per question id (0 after a mistake). From 2 on a question counts as "sure". */
  streak: Record<string, number>;
  /** Show the translation of questions and options below the German text. */
  showTr: boolean;
}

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
  /** Local day (YYYY-MM-DD) of the last finished lesson/review – for the greeting and the day counter. */
  lastActiveDay: string | null;
  /** v2: Number of distinct days with a finished lesson/review/drill. Only ever grows – never reset by a break. */
  daysWithGerman: number;
  /** v2: Ids of can-do statements the learner has marked "used in real life". */
  usedInLife: string[];
  /** Optional if-then plan; null = none (default, never pushed on the learner). */
  plan: StudyPlan | null;
  /** The learner closed the "When does German fit into your day?" suggestion. */
  planPromptDismissed: boolean;
  /** v3: Test „Leben in Deutschland“. */
  lid: LidProgress;
}

export function defaultState(): AppState {
  return { version: VERSION, lang: null, slowSpeech: false, theme: 'system', cards: {}, completedLessons: [], readArticles: [], lastActiveDay: null, daysWithGerman: 0, usedInLife: [], plan: null, planPromptDismissed: false, lid: { land: null, streak: {}, showTr: true } };
}

/** Validates and migrates an unknown value into AppState. Returns null if unusable. */
export function parseState(raw: unknown): AppState | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Partial<AppState>;
  if (typeof r.version !== 'number' || r.version > VERSION) return null;
  const base = defaultState();
  // v1 → v2: the day counter is new. We only know there was at least one active day if
  // lastActiveDay is set, so start at 1 then – never pretend more history than we have.
  const daysWithGerman =
    r.version < 2
      ? typeof r.lastActiveDay === 'string' ? 1 : 0
      : typeof r.daysWithGerman === 'number' && r.daysWithGerman >= 0 ? Math.floor(r.daysWithGerman) : base.daysWithGerman;
  return {
    version: VERSION,
    lang: isLang(r.lang) ? r.lang : base.lang,
    slowSpeech: typeof r.slowSpeech === 'boolean' ? r.slowSpeech : base.slowSpeech,
    theme: r.theme === 'light' || r.theme === 'dark' || r.theme === 'system' ? r.theme : base.theme,
    cards: r.cards && typeof r.cards === 'object' ? r.cards : base.cards,
    completedLessons: Array.isArray(r.completedLessons) ? r.completedLessons : base.completedLessons,
    readArticles: Array.isArray(r.readArticles) ? r.readArticles : base.readArticles,
    lastActiveDay: typeof r.lastActiveDay === 'string' ? r.lastActiveDay : base.lastActiveDay,
    daysWithGerman,
    usedInLife: Array.isArray(r.usedInLife) ? r.usedInLife.filter((x) => typeof x === 'string') : base.usedInLife,
    plan: parsePlan(r.plan),
    planPromptDismissed: r.planPromptDismissed === true,
    // v2 → v3: the test practice is new, so older states simply start without progress.
    lid: parseLid(r.lid, base.lid),
  };
}

function parseLid(raw: unknown, base: LidProgress): LidProgress {
  if (!raw || typeof raw !== 'object') return base;
  const l = raw as Partial<LidProgress>;
  const streak: Record<string, number> = {};
  if (l.streak && typeof l.streak === 'object')
    for (const [id, n] of Object.entries(l.streak)) if (typeof n === 'number' && n >= 0) streak[id] = Math.min(9, Math.floor(n));
  return {
    land: typeof l.land === 'string' && /^[a-z]{2}$/.test(l.land) ? l.land : null,
    streak,
    showTr: typeof l.showTr === 'boolean' ? l.showTr : base.showTr,
  };
}

function parsePlan(raw: unknown): StudyPlan | null {
  if (!raw || typeof raw !== 'object') return null;
  const p = raw as Partial<StudyPlan>;
  if (typeof p.anchor !== 'string' || !p.anchor) return null;
  return {
    anchor: p.anchor,
    custom: typeof p.custom === 'string' ? p.custom.slice(0, 120) : '',
    days: Array.isArray(p.days) ? [...new Set(p.days.filter((d) => Number.isInteger(d) && d >= 0 && d <= 6))].sort() : [],
    time: typeof p.time === 'string' && /^\d{2}:\d{2}$/.test(p.time) ? p.time : '',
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

/**
 * Fields to merge into the state after a finished lesson, review or drill:
 * remembers today and counts it once as a "day with German".
 */
export function markActive(state: AppState): Pick<AppState, 'lastActiveDay' | 'daysWithGerman'> {
  const day = today();
  return {
    lastActiveDay: day,
    daysWithGerman: state.lastActiveDay === day ? state.daysWithGerman : state.daysWithGerman + 1,
  };
}
