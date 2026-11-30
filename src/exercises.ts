import type { Item, Lang } from './content/types';

export type QuizKind = 'mc-de' | 'mc-tr' | 'listen';

export type Exercise =
  | { kind: 'intro'; item: Item }
  | { kind: QuizKind; item: Item; options: Item[] };

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Picks the correct item plus up to 3 distractors with distinct German and translated text. */
function buildOptions(item: Item, pool: Item[], lang: Lang): Item[] {
  const seenDe = new Set([item.de]);
  const seenTr = new Set([item.tr[lang]]);
  const distractors: Item[] = [];
  for (const cand of shuffle(pool)) {
    if (distractors.length === 3) break;
    if (seenDe.has(cand.de) || seenTr.has(cand.tr[lang])) continue;
    seenDe.add(cand.de);
    seenTr.add(cand.tr[lang]);
    distractors.push(cand);
  }
  return shuffle([item, ...distractors]);
}

export function quiz(item: Item, pool: Item[], lang: Lang, kind: QuizKind): Exercise {
  return { kind, item, options: buildOptions(item, pool, lang) };
}

export function randomKind(canListen: boolean, exclude?: QuizKind): QuizKind {
  const kinds: QuizKind[] = (canListen ? ['mc-de', 'mc-tr', 'listen'] : ['mc-de', 'mc-tr']).filter(
    (k) => k !== exclude,
  ) as QuizKind[];
  return kinds[Math.floor(Math.random() * kinds.length)];
}

/**
 * A new lesson: introduce items in small groups, quiz each group right away,
 * then finish with one mixed round over everything.
 */
export function buildLessonQueue(items: Item[], pool: Item[], lang: Lang, canListen: boolean): Exercise[] {
  const queue: Exercise[] = [];
  const GROUP = 3;
  for (let i = 0; i < items.length; i += GROUP) {
    const group = items.slice(i, i + GROUP);
    for (const item of group) queue.push({ kind: 'intro', item });
    // First check is always "what does this mean?" – recognition before production.
    for (const item of shuffle(group)) queue.push(quiz(item, pool, lang, 'mc-de'));
  }
  for (const item of shuffle(items)) queue.push(quiz(item, pool, lang, randomKind(canListen, 'mc-de')));
  return queue;
}

export function buildReviewQueue(items: Item[], pool: Item[], lang: Lang, canListen: boolean): Exercise[] {
  return shuffle(items).map((item) => quiz(item, pool, lang, randomKind(canListen)));
}
