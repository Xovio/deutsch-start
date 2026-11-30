/**
 * Simple Leitner-style spaced repetition.
 * Box 1 = due tomorrow, each correct answer moves the card up one box,
 * a wrong answer sends it back to box 1, "almost" keeps the box.
 * Above LEARNED_BOX a card only rises after *productive* recall (speaking,
 * building the sentence) – recognising it among options is not enough.
 * See docs/features/wiederholung.
 */
export type Grade = 'right' | 'almost' | 'wrong';

export interface CardState {
  box: number;
  /** Epoch ms when the card is due again. */
  due: number;
}

const DAY = 24 * 60 * 60 * 1000;
const INTERVAL_DAYS = [0, 1, 2, 4, 8, 16, 32, 64];
export const MAX_BOX = INTERVAL_DAYS.length - 1;
/** Box from which a card counts as "learned". */
export const LEARNED_BOX = 3;

function startOfDay(ms: number): number {
  const d = new Date(ms);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

/** Due at the start of the day N days from now, so reviews are available all day. */
function dueIn(days: number, now: number): number {
  return startOfDay(now) + days * DAY;
}

export function newCard(now = Date.now()): CardState {
  return { box: 1, due: dueIn(INTERVAL_DAYS[1], now) };
}

export function answer(card: CardState, grade: Grade, productive: boolean, now = Date.now()): CardState {
  let box: number;
  if (grade === 'wrong') box = 1;
  else if (grade === 'almost') box = Math.max(1, card.box);
  else {
    box = Math.min(card.box + 1, MAX_BOX);
    if (!productive) box = Math.min(box, Math.max(card.box, LEARNED_BOX));
  }
  return { box, due: dueIn(INTERVAL_DAYS[box], now) };
}

export function isDue(card: CardState, now = Date.now()): boolean {
  return card.due <= now;
}
