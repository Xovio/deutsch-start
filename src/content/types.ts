/** Explanation languages. Must match src/content/languages.json (checked by npm run check-content). */
export type Lang = 'uk' | 'en';

/** Text in every supported explanation language. */
export type Tr = Record<Lang, string>;

/** One learnable word or phrase. `id` is stable forever – progress is keyed on it. */
export interface Item {
  id: string;
  de: string;
  tr: Tr;
  /** Optional short hint shown after answering (grammar, usage, culture). */
  note?: Tr;
  /** Minimal-pair partner (id in the same lesson), always offered as an option, e.g. Staat ↔ Stadt. */
  pair?: string;
  /**
   * Chunk with slot variation: the part of `de` that changes, e.g. "einen Termin" in
   * "Ich brauche einen Termin." Items of the same lesson with the same frame
   * (`de` with the slot cut out) form a group and are drilled together ("slot" exercise).
   */
  slot?: string;
}

/**
 * One line of a role-play dialog. The learner plays speaker "b":
 * for those lines, `wrong` holds plausible but wrong German alternatives to choose from.
 */
export interface DialogLine {
  who: 'a' | 'b';
  de: string;
  tr: Tr;
  wrong?: string[];
}

export interface Dialog {
  /** Short scene description, e.g. "At the citizens' office". */
  scene: Tr;
  /** Who speaker "a" is, e.g. "Mitarbeiterin" (German) – shown above their bubbles. */
  partner: string;
  lines: DialogLine[];
}

/**
 * "Ich kann …" milestone reached by finishing a lesson (Council of Europe can-do style).
 * `id` is stable forever – "used in real life" marks are keyed on it.
 */
export interface CanDo {
  id: string;
  de: string;
  tr: Tr;
}

/**
 * Mini-mission: a small, optional suggestion to use the lesson in real life.
 * `de` is the German phrase to try (spoken aloud with the speaker button).
 * Its "done" mark is the can-do's "used in real life" toggle – no separate score.
 */
export interface Mission {
  id: string;
  de: string;
  tr: Tr;
}

export interface Lesson {
  id: string;
  title: string; // German title
  titleTr: Tr;
  canDo: CanDo;
  mission: Mission;
  items: Item[];
  /** Optional role-play played at the end of the lesson. */
  dialog?: Dialog;
}

/** Rough CEFR level of a module (Common European Framework), shown in the module list. */
export type Level = 'A1' | 'A2' | 'B1';
/** Course modules are A1/A2; B1 is used for exam-oriented tasks (e.g. writing). */
export const LEVELS: Level[] = ['A1', 'A2', 'B1'];

export interface Module {
  id: string;
  icon: string;
  /** CEFR level the module roughly corresponds to – orientation for learners and course teachers. */
  level: Level;
  /** Month the module's changeable facts (tickets, offices) were last checked, e.g. "2026-12". */
  asOf?: string;
  /** Optional module (e.g. alphabet & sounds): not suggested as "next lesson", marked in the list. */
  optional?: boolean;
  title: string; // German title
  titleTr: Tr;
  /** "Gut zu wissen": background info in the learner's language. */
  info: { title: Tr; paragraphs: Tr[] };
  lessons: Lesson[];
}

export interface HelpPhrase {
  id: string;
  de: string;
  tr: Tr;
}

export interface HelpSection {
  id: string;
  icon: string;
  title: Tr;
  phrases: HelpPhrase[];
}

export interface EmergencyNumber {
  number: string;
  label: Tr;
}

export interface HelpContent {
  numbers: EmergencyNumber[];
  sections: HelpSection[];
}

export interface KnowledgeSource {
  label: string;
  url: string;
}

/** A short "Understanding Germany" article in the learner's language. */
export interface KnowledgeArticle {
  id: string;
  icon: string;
  category: string;
  title: Tr;
  summary: Tr;
  paragraphs: Tr[];
  /** Practical checklist ("What to do"). */
  tips?: Tr[];
  /** Ids of course items to show as key vocabulary. */
  words?: string[];
  sources?: KnowledgeSource[];
}

export interface KnowledgeContent {
  /** Month the information was last checked, e.g. "2026-11". */
  asOf: string;
  categories: { id: string; title: Tr }[];
  articles: KnowledgeArticle[];
}

/** A German word or sentence with its translation (key words, useful phrases). */
export interface Phrase {
  de: string;
  tr: Tr;
}

/** One annotated part of a sample letter ("Brief verstehen"). */
export interface LetterPart {
  id: string;
  label: Tr;
  /** German text of this part as it appears in the letter (may contain line breaks). */
  de: string;
  explain: Tr;
  words: Phrase[];
}

export interface Letter {
  id: string;
  icon: string;
  title: Tr;
  summary: Tr;
  parts: LetterPart[];
  todo: Tr[];
  phrases: Phrase[];
}

export interface LetterContent {
  /** Month the sample letters were last checked, e.g. "2026-12". */
  asOf: string;
  letters: Letter[];
}

/** One option in a writing step; exactly one per step is `ok`. `why` explains both right and wrong choices. */
export interface WritingOption {
  de: string;
  ok: boolean;
  why: Tr;
}

export interface WritingTask {
  id: string;
  icon: string;
  level: Level;
  title: Tr;
  situation: Tr;
  /** German subject line of the email. */
  subject: string;
  steps: { id: string; label: Tr; options: WritingOption[] }[];
}

export type Article = 'der' | 'die' | 'das';

/**
 * A rule of thumb for guessing a noun's article from its ending.
 * The rule with an empty `article` and no `endings` is the special compound-word rule.
 */
export interface ArticleRule {
  id: string;
  article: Article | '';
  /** Lower-case endings, e.g. ["ung", "heit"]. */
  endings: string[];
  /** "always": no known exceptions (checked against the course); "mostly": has exceptions. */
  strength: 'always' | 'mostly';
  text: Tr;
}

export interface ArticleContent {
  /** Course items that are plurals (always "die") – left out of the article drill. */
  plural: string[];
  intro: Tr;
  tips: { id: string; text: Tr }[];
  rules: ArticleRule[];
}

/** One question of the official catalogue for „Leben in Deutschland“ / the naturalisation test. German text only. */
export interface LidQuestion {
  /** Stable id: lid-001 … lid-300 (general), lid-<state>-01 … -10 (state questions). */
  id: string;
  /** State code (e.g. "by") for state questions, null for the 300 general ones. */
  land: string | null;
  /** Number in the catalogue. */
  n: number;
  q: string;
  /** Exactly 4 answer options. */
  o: string[];
  /** Index (0–3) of the right option; null if the question can only be answered with its picture. */
  answer: number | null;
  /** The question refers to a picture that is not included (rights unclear) – left out of practice. */
  image?: boolean;
  /** Time-dependent question corrected by hand; explains the change. */
  updated?: Tr;
}

export interface LidContent {
  asOf: string;
  source: string;
  lands: { id: string; name: string }[];
  questions: LidQuestion[];
}

/** Translation of the catalogue into one explanation language, keyed by question id. Loaded on demand. */
export type LidTranslation = Record<string, { q: string; o: string[] }>;

/** DTZ exam overview, speaking phrases and links to full A1–B1 courses (rec. 16). */
export interface DtzContent {
  asOf: string;
  intro: Tr;
  note: Tr;
  parts: { id: string; icon: string; title: Tr; text: Tr; /** In-app route to practise this part. */ practice?: string }[];
  phraseGroups: { id: string; icon: string; title: Tr; phrases: HelpPhrase[] }[];
  links: { id: string; name: string; url: string; text: Tr }[];
}
