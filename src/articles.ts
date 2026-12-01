/**
 * Article trainer (der/die/das). Nouns come straight from the course items; rules of thumb
 * live in src/content/articles.json. Progress uses its own SRS cards keyed "<itemId>#art",
 * so knowing a word and knowing its article are tracked separately.
 * See docs/features/artikel.
 */
import { articleContent, modules } from './content';
import type { Article, ArticleRule, Item } from './content/types';
import { shuffle } from './exercises';
import { isDue, LEARNED_BOX, type CardState } from './srs';

export const ARTICLES: Article[] = ['der', 'die', 'das'];

export interface Noun {
  item: Item;
  article: Article;
  /** The German text without the article, e.g. "Gelbe Sack". */
  word: string;
  /** SRS key of the article card. */
  key: string;
}

export const articleKey = (itemId: string) => `${itemId}#art`;

const NOUN = /^(der|die|das) (.+)$/;
const plural = new Set(articleContent.plural);

/** All singular nouns of the course, in course order. */
export const nouns: Noun[] = modules.flatMap((m) =>
  m.lessons.flatMap((l) =>
    l.items.flatMap((item) => {
      const match = item.de.match(NOUN);
      if (!match || plural.has(item.id)) return [];
      return [{ item, article: match[1] as Article, word: match[2], key: articleKey(item.id) }];
    }),
  ),
);

const compoundRule = articleContent.rules.find((r) => r.endings.length === 0)!;

export interface Explanation {
  rule: ArticleRule;
  /** For compounds: the known noun that forms the last part (die Miete → die Kaltmiete). */
  base?: Noun;
  /** True if the noun does not follow the rule (e.g. der Käse despite -e). */
  exception: boolean;
}

/** Finds the most helpful rule of thumb for a noun: a known last word first, then the longest ending. */
export function explain(noun: Noun): Explanation | null {
  const word = noun.word.split(' ').pop()!.toLowerCase();
  const base = nouns
    .filter((n) => n !== noun && !n.word.includes(' ') && n.word.length >= 3 && word.length > n.word.length)
    .filter((n) => word.endsWith(n.word.toLowerCase()))
    .sort((a, b) => b.word.length - a.word.length)[0];
  if (base) return { rule: compoundRule, base, exception: base.article !== noun.article };

  let best: { rule: ArticleRule; len: number } | null = null;
  for (const rule of articleContent.rules)
    for (const e of rule.endings)
      if (word.endsWith(e) && (!best || e.length > best.len)) best = { rule, len: e.length };
  return best ? { rule: best.rule, exception: best.rule.article !== noun.article } : null;
}

export const SESSION_SIZE = 10;

/**
 * Picks nouns for one drill: due cards first, then never-practised nouns (words the
 * learner already met come first). If that is very little, top up with other practised nouns.
 */
export function pickArticleSession(cards: Record<string, CardState>, now = Date.now()): Noun[] {
  const due = nouns
    .filter((n) => cards[n.key] && isDue(cards[n.key], now))
    .sort((a, b) => cards[a.key].due - cards[b.key].due);
  const fresh = nouns.filter((n) => !cards[n.key]);
  const met = fresh.filter((n) => cards[n.item.id]);
  const unmet = fresh.filter((n) => !cards[n.item.id]);
  let picked = [...due, ...met, ...unmet].slice(0, SESSION_SIZE);
  if (picked.length < 5) {
    const extra = shuffle(nouns.filter((n) => !picked.includes(n)));
    picked = [...picked, ...extra].slice(0, SESSION_SIZE);
  }
  return shuffle(picked);
}

export function articleStats(cards: Record<string, CardState>, now = Date.now()) {
  return {
    total: nouns.length,
    due: nouns.filter((n) => cards[n.key] && isDue(cards[n.key], now)).length,
    learned: nouns.filter((n) => (cards[n.key]?.box ?? 0) >= LEARNED_BOX).length,
  };
}
