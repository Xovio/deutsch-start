import { canDos } from './content';
import type { Lang, Module } from './content/types';
import { t } from './i18n';
import { APP_URL } from './env';

/** "Zeig, was du kannst": reached can-dos in German (for teacher/tandem) plus the learner's language. */
export function canDoShareText(completedLessons: string[], lang: Lang): string {
  const lines = canDos
    .filter((c) => completedLessons.includes(c.lesson.id))
    .map(({ canDo }) => `✓ ${canDo.de}\n   ${canDo.tr[lang]}`);
  return `${t(lang, 'shareListHeader')}\n\n${lines.join('\n')}\n\n${t(lang, 'appName')}: ${APP_URL}`;
}

/**
 * Cheat sheet for one module: every phrase with its translation, and each dialog as a script
 * with roles – to take to an appointment or to play the role-play with a real person.
 */
export function cheatSheetText(module: Module, lang: Lang): string {
  const parts: string[] = [`${module.icon} ${module.title} – ${module.titleTr[lang]}`];
  for (const lesson of module.lessons) {
    parts.push(`\n■ ${lesson.title} (${lesson.titleTr[lang]})`);
    for (const it of lesson.items) parts.push(`• ${it.de} – ${it.tr[lang]}`);
    if (lesson.dialog) {
      parts.push(`\n🎭 ${t(lang, 'dialog')}: ${lesson.dialog.scene[lang]}`);
      for (const line of lesson.dialog.lines) {
        const who = line.who === 'a' ? lesson.dialog.partner : t(lang, 'you');
        parts.push(`${who}: ${line.de}\n   (${line.tr[lang]})`);
      }
    }
  }
  parts.push(`\n${t(lang, 'appName')}: ${APP_URL}`);
  return parts.join('\n');
}
