export type Lang = 'uk' | 'en';
export const LANGS: Lang[] = ['uk', 'en'];

/** Text in every supported explanation language. */
export type Tr = Record<Lang, string>;

/** One learnable word or phrase. `id` is stable forever – progress is keyed on it. */
export interface Item {
  id: string;
  de: string;
  tr: Tr;
  /** Optional short hint shown after answering (grammar, usage, culture). */
  note?: Tr;
}

export interface Lesson {
  id: string;
  title: string; // German title
  titleTr: Tr;
  items: Item[];
}

export interface Module {
  id: string;
  icon: string;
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
