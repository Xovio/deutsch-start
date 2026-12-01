import planJson from './content/plan.json';
import type { Lang, Tr } from './content/types';
import { APP_URL } from './env';
import type { StudyPlan } from './storage';

export interface PlanAnchor {
  id: string;
  icon: string;
  text: Tr;
}

export const planContent = planJson as { action: Tr; reminderTitle: Tr; anchors: PlanAnchor[] };

/** The "when" part of the plan in the learner's language. */
export function planWhen(plan: StudyPlan, lang: Lang): string {
  if (plan.anchor === 'custom') return plan.custom.trim();
  return planContent.anchors.find((a) => a.id === plan.anchor)?.text[lang] ?? '';
}

/** Full if-then sentence, e.g. "After my morning coffee …I do 5 minutes of German." */
export function planSentence(plan: StudyPlan, lang: Lang): string {
  return `${planWhen(plan, lang)} ${planContent.action[lang]}`;
}

/** Weekday names from the browser (no hard-coded text). 0 = Sunday. Monday first for display. */
export function weekdayOrder(): number[] {
  return [1, 2, 3, 4, 5, 6, 0];
}
export function weekdayName(day: number, lang: Lang, style: 'short' | 'long' = 'short'): string {
  // 2023-01-01 was a Sunday.
  return new Intl.DateTimeFormat(lang, { weekday: style }).format(new Date(2023, 0, 1 + day));
}

const ICS_DAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];

function icsEscape(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}

/** RFC 5545 line folding at 75 octets (Cyrillic needs 2 bytes per letter). */
function fold(line: string): string {
  const enc = new TextEncoder();
  const out: string[] = [];
  let cur = '';
  for (const ch of line) {
    if (enc.encode(cur + ch).length > (out.length ? 74 : 75)) {
      out.push(cur);
      cur = ch;
    } else cur += ch;
  }
  out.push(cur);
  return out.join('\r\n ');
}

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Calendar file with a weekly repeating 10-minute event and an alarm at its start.
 * The reminder then comes from the learner's own calendar – no server, no push.
 * Requires plan.time and at least one day.
 */
export function buildIcs(plan: StudyPlan, lang: Lang, now = new Date()): string {
  const [h, m] = plan.time.split(':').map(Number);
  // First matching day from today on (today only if the time is still ahead).
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m);
  for (let i = 0; i < 8; i++) {
    if (plan.days.includes(start.getDay()) && start > now) break;
    start.setDate(start.getDate() + 1);
  }
  const local = `${start.getFullYear()}${pad(start.getMonth() + 1)}${pad(start.getDate())}T${pad(h)}${pad(m)}00`;
  const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const title = planContent.reminderTitle[lang];
  const text = `${planSentence(plan, lang)}\n${APP_URL}`;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Deutsch Start//Plan//DE',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:deutsch-start-plan-${stamp}@xovio.github.io`,
    `DTSTAMP:${stamp}`,
    // Floating local time: the reminder follows the phone's time zone.
    `DTSTART:${local}`,
    'DURATION:PT10M',
    `RRULE:FREQ=WEEKLY;BYDAY=${plan.days.map((d) => ICS_DAYS[d]).join(',')}`,
    `SUMMARY:${icsEscape(title)}`,
    `DESCRIPTION:${icsEscape(text)}`,
    `URL:${APP_URL}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'TRIGGER:PT0M',
    `DESCRIPTION:${icsEscape(title)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.map(fold).join('\r\n') + '\r\n';
}

/** Offers the .ics file: share sheet with the file where supported, otherwise a download. */
export async function exportIcs(plan: StudyPlan, lang: Lang): Promise<void> {
  const file = new File([buildIcs(plan, lang)], 'deutsch-start-plan.ics', { type: 'text/calendar' });
  const data = { files: [file], title: planContent.reminderTitle[lang] };
  if (navigator.canShare?.(data)) {
    try {
      await navigator.share(data);
      return;
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') return;
    }
  }
  const url = URL.createObjectURL(file);
  const a = document.createElement('a');
  a.href = url;
  a.download = file.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
