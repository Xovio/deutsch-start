import { findItem } from './content';
import type { Dialog, Item, Lang } from './content/types';
import { LEARNED_BOX } from './srs';
import { hasRecording } from './speech';

export type QuizKind = 'mc-de' | 'mc-tr' | 'listen' | 'build' | 'speak' | 'slot';

/** Exercise kinds where the learner produces German themselves (counts for higher SRS boxes). */
export function isProductive(kind: QuizKind): boolean {
  return kind === 'build' || kind === 'speak';
}

export type Exercise =
  | { kind: 'intro'; item: Item }
  | { kind: 'mc-de' | 'mc-tr' | 'listen'; item: Item; options: Item[] }
  | { kind: 'build'; item: Item; tiles: string[]; answer: string[]; end: string }
  | { kind: 'speak'; item: Item }
  /** Chunk with a gap: the meaning is given, pick the filler that fits ("Ich brauche ___."). */
  | { kind: 'slot'; item: Item; before: string; after: string; options: Item[] }
  | { kind: 'dialog'; dialog: Dialog };

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Splits a sentence into word tiles; the final punctuation mark stays fixed. */
function tokenize(de: string): { words: string[]; end: string } {
  const m = de.trim().match(/^(.*?)([.!?]*)$/)!;
  return { words: m[1].split(/\s+/).filter(Boolean), end: m[2] };
}

/** Sentences with 3+ words and no "…" placeholder can be built from tiles. */
export function canBuild(item: Item): boolean {
  return !item.de.includes('…') && tokenize(item.de).words.length >= 3;
}

/** The fixed frame of a slot chunk: `de` with the slot replaced by "___". */
export function slotFrame(item: Item): string | undefined {
  return item.slot ? item.de.replace(item.slot, '___') : undefined;
}

/** Other items of the same lesson that share the slot frame (the chunk's variations). */
function slotSiblings(item: Item): Item[] {
  const frame = slotFrame(item);
  if (!frame) return [];
  const lesson = findItem(item.id)?.lesson;
  return (lesson?.items ?? []).filter((x) => x.id !== item.id && slotFrame(x) === frame);
}

/** Slot drill needs at least two variations besides the item itself. */
export function canSlot(item: Item): boolean {
  return slotSiblings(item).length >= 2;
}

/** Picks the correct item plus up to 3 distractors with distinct German and translated text. */
function buildOptions(item: Item, pool: Item[], lang: Lang): Item[] {
  const seenDe = new Set([item.de]);
  const seenTr = new Set([item.tr[lang]]);
  const distractors: Item[] = [];
  // Minimal pairs (Staat/Stadt): the partner is always one of the options – that's the point.
  const partner = item.pair ? pool.find((p) => p.id === item.pair) : undefined;
  if (partner) {
    seenDe.add(partner.de);
    seenTr.add(partner.tr[lang]);
    distractors.push(partner);
  }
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
  if (kind === 'speak') return { kind, item };
  if (kind === 'slot') {
    if (!item.slot || !canSlot(item)) return quiz(item, pool, lang, 'mc-tr');
    const at = item.de.indexOf(item.slot);
    const options = shuffle([item, ...shuffle(slotSiblings(item)).slice(0, 3)]);
    return { kind, item, before: item.de.slice(0, at), after: item.de.slice(at + item.slot.length), options };
  }
  if (kind === 'build') {
    const { words, end } = tokenize(item.de);
    let tiles = shuffle(words);
    // Avoid handing out the solution already in order.
    for (let i = 0; i < 5 && tiles.join(' ') === words.join(' '); i++) tiles = shuffle(words);
    return { kind, item, tiles, answer: words, end };
  }
  return { kind, item, options: buildOptions(item, pool, lang) };
}

export function randomKind(item: Item, canListen: boolean, exclude?: QuizKind): QuizKind {
  const kinds: QuizKind[] = ['mc-de', 'mc-tr', 'speak'];
  // Listening works with a German voice or with a recording of this item.
  const listen = canListen || hasRecording(item.de);
  if (listen) kinds.push('listen');
  if (listen && item.pair) kinds.push('listen', 'listen'); // minimal pairs are a listening drill
  if (canBuild(item)) kinds.push('build', 'build'); // weighted: production practice is valuable
  if (canSlot(item)) kinds.push('slot', 'slot'); // chunks: same frame, different filler
  const allowed = kinds.filter((k) => k !== exclude);
  return allowed[Math.floor(Math.random() * allowed.length)];
}

/**
 * A new lesson: introduce items in small groups, quiz each group right away,
 * then one mixed round over everything, then the role-play dialog if there is one.
 */
export function buildLessonQueue(
  items: Item[],
  pool: Item[],
  lang: Lang,
  canListen: boolean,
  dialog?: Dialog,
): Exercise[] {
  const queue: Exercise[] = [];
  const GROUP = 3;
  for (let i = 0; i < items.length; i += GROUP) {
    const group = items.slice(i, i + GROUP);
    for (const item of group) queue.push({ kind: 'intro', item });
    // First check is always "what does this mean?" – recognition before production.
    for (const item of shuffle(group)) queue.push(quiz(item, pool, lang, 'mc-de'));
  }
  // Every chunk group gets at least one slot drill in the mixed round – that's where the variation sinks in.
  const slotFrames = new Set<string>();
  for (const item of shuffle(items)) {
    const frame = canSlot(item) ? slotFrame(item) : undefined;
    const kind = frame && !slotFrames.has(frame) ? 'slot' : randomKind(item, canListen, 'mc-de');
    if (frame) slotFrames.add(frame);
    queue.push(quiz(item, pool, lang, kind));
  }
  if (dialog) queue.push({ kind: 'dialog', dialog });
  return queue;
}

/**
 * Review: every due item once. Items already at/above LEARNED_BOX get a productive
 * exercise (build or speak), since only those can move them further up.
 */
export function buildReviewQueue(
  items: Item[],
  pool: Item[],
  lang: Lang,
  canListen: boolean,
  boxOf: (id: string) => number,
): Exercise[] {
  return shuffle(items).map((item) => {
    if (boxOf(item.id) >= LEARNED_BOX) {
      return quiz(item, pool, lang, canBuild(item) && Math.random() < 0.5 ? 'build' : 'speak');
    }
    return quiz(item, pool, lang, randomKind(item, canListen));
  });
}
