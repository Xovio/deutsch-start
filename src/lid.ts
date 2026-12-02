import type { Lang, LidContent, LidQuestion, LidTranslation } from './content/types';
import type { LidProgress } from './storage';
import { shuffle } from './exercises';

/** From this many correct answers in a row a question counts as "sure". */
export const SURE = 2;
/** The real test: 30 general + 3 state questions; 15 right = „Leben in Deutschland“, 17 right = naturalisation. */
export const TEST_GENERAL = 30;
export const TEST_STATE = 3;
export const PASS_LID = 15;
export const PASS_NATURALISATION = 17;
export const PRACTICE_SIZE = 10;

let content: Promise<LidContent> | null = null;
const translations = new Map<Lang, Promise<LidTranslation>>();

/**
 * The catalogue is big (460 questions × 3 languages), so it is not part of the main bundle:
 * it is loaded on first use (and precached by the service worker for offline use).
 */
export function loadLid(): Promise<LidContent> {
  content ??= import('./content/lid/questions.json').then((m) => m.default as LidContent);
  return content;
}

export function loadLidTranslation(lang: Lang): Promise<LidTranslation> {
  let p = translations.get(lang);
  if (!p) {
    p = import(`./content/lid/${lang}.json`).then((m) => m.default as LidTranslation);
    translations.set(lang, p);
  }
  return p;
}

/** Questions that can be practised: general ones plus the chosen state's, without picture-only questions. */
export function pool(c: LidContent, land: string | null): LidQuestion[] {
  return c.questions.filter((q) => q.answer !== null && (q.land === null || q.land === land));
}

export function lidStats(c: LidContent, p: LidProgress) {
  const all = pool(c, p.land);
  const sure = all.filter((q) => (p.streak[q.id] ?? 0) >= SURE).length;
  const seen = all.filter((q) => q.id in p.streak).length;
  return { total: all.length, sure, seen };
}

/**
 * Practice round: questions answered wrongly last time first, then new ones, then not-yet-sure ones.
 * A few "sure" questions are mixed in so they stay fresh.
 */
export function pickPractice(c: LidContent, p: LidProgress, size = PRACTICE_SIZE): LidQuestion[] {
  const all = shuffle(pool(c, p.land));
  const s = (q: LidQuestion) => p.streak[q.id];
  const wrong = all.filter((q) => s(q) === 0);
  const fresh = all.filter((q) => s(q) === undefined);
  const learning = all.filter((q) => s(q) !== undefined && s(q)! > 0 && s(q)! < SURE);
  const sure = all.filter((q) => (s(q) ?? 0) >= SURE);
  const review = Math.min(2, sure.length);
  const picked = [...wrong, ...fresh, ...learning].slice(0, size - review);
  return shuffle([...picked, ...sure.slice(0, size - picked.length)]);
}

/** A mock test like the real one: 30 general + 3 state questions, in random order. */
export function pickTest(c: LidContent, land: string | null): LidQuestion[] {
  const all = pool(c, land);
  const general = shuffle(all.filter((q) => q.land === null)).slice(0, TEST_GENERAL);
  const state = shuffle(all.filter((q) => q.land !== null)).slice(0, TEST_STATE);
  return shuffle([...general, ...state]);
}

/** New streaks after a round: right → +1, wrong → 0. */
export function applyResults(p: LidProgress, results: Record<string, boolean>): LidProgress {
  const streak = { ...p.streak };
  for (const [id, ok] of Object.entries(results)) streak[id] = ok ? Math.min(9, (streak[id] ?? 0) + 1) : 0;
  return { ...p, streak };
}
