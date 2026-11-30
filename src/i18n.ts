import type { Lang } from './content/types';

const strings = {
  appName: { uk: 'Deutsch Start', en: 'Deutsch Start' },
  tagline: {
    uk: 'Німецька для щоденного життя — безкоштовно і без реєстрації',
    en: 'German for everyday life — free, no account needed',
  },
  chooseLanguage: { uk: 'Оберіть мову пояснень', en: 'Choose your explanation language' },
  start: { uk: 'Почати', en: 'Start' },
  modules: { uk: 'Курс', en: 'Course' },
  review: { uk: 'Повторення', en: 'Review' },
  reviewDue: { uk: 'слів чекають на повторення', en: 'words are ready for review' },
  reviewNone: { uk: 'Зараз нічого повторювати. Чудово!', en: 'Nothing to review right now. Great!' },
  startReview: { uk: 'Повторити', en: 'Review now' },
  help: { uk: 'Швидка допомога', en: 'Quick help' },
  helpSub: {
    uk: 'Важливі фрази й номери — показати або прослухати',
    en: 'Key phrases & numbers — show or play them',
  },
  settings: { uk: 'Налаштування', en: 'Settings' },
  back: { uk: 'Назад', en: 'Back' },
  goodToKnow: { uk: 'Корисно знати', en: 'Good to know' },
  lessons: { uk: 'Уроки', en: 'Lessons' },
  words: { uk: 'слів', en: 'words' },
  done: { uk: 'Пройдено', en: 'Done' },
  learned: { uk: 'вивчено', en: 'learned' },
  newWord: { uk: 'Нове', en: 'New' },
  next: { uk: 'Далі', en: 'Next' },
  check: { uk: 'Перевірити', en: 'Check' },
  correct: { uk: 'Правильно!', en: 'Correct!' },
  wrong: { uk: 'Не зовсім. Правильно:', en: 'Not quite. Correct answer:' },
  whatMeans: { uk: 'Що це означає?', en: 'What does this mean?' },
  howSay: { uk: 'Як це сказати німецькою?', en: 'How do you say this in German?' },
  listenChoose: { uk: 'Послухайте і оберіть, що ви почули', en: 'Listen and choose what you heard' },
  play: { uk: 'Прослухати', en: 'Play' },
  playSlow: { uk: 'Повільно', en: 'Slowly' },
  noVoice: {
    uk: 'На цьому пристрої немає німецького голосу. Аудіо недоступне.',
    en: 'No German voice on this device. Audio is unavailable.',
  },
  quit: { uk: 'Вийти', en: 'Quit' },
  finishedTitle: { uk: 'Готово!', en: 'Well done!' },
  finishedLesson: {
    uk: 'Нові слова додано до повторення. Повторюйте їх щодня — так вони запам’ятаються надовго.',
    en: 'The new words were added to your reviews. Review daily so they stick for good.',
  },
  finishedReview: { uk: 'Повторення завершено.', en: 'Review finished.' },
  score: { uk: 'Правильних відповідей', en: 'Correct answers' },
  toOverview: { uk: 'До огляду', en: 'Back to overview' },
  showBig: { uk: 'Показати великим', en: 'Show large' },
  tapToClose: { uk: 'Натисніть, щоб закрити', en: 'Tap to close' },
  emergencyNumbers: { uk: 'Екстрені номери', en: 'Emergency numbers' },
  call: { uk: 'Подзвонити', en: 'Call' },
  language: { uk: 'Мова пояснень', en: 'Explanation language' },
  speechRate: { uk: 'Швидкість мовлення', en: 'Speech speed' },
  normal: { uk: 'Звичайна', en: 'Normal' },
  slow: { uk: 'Повільна', en: 'Slow' },
  backup: { uk: 'Резервна копія прогресу', en: 'Progress backup' },
  backupHint: {
    uk: 'Прогрес зберігається лише на цьому пристрої. Збережіть файл, щоб перенести його на інший пристрій.',
    en: 'Progress is stored only on this device. Save a file to move it to another device.',
  },
  exportBtn: { uk: 'Зберегти файл', en: 'Save file' },
  importBtn: { uk: 'Завантажити файл', en: 'Load file' },
  importOk: { uk: 'Прогрес відновлено.', en: 'Progress restored.' },
  importFail: { uk: 'Не вдалося прочитати файл.', en: 'Could not read the file.' },
  reset: { uk: 'Скинути весь прогрес', en: 'Reset all progress' },
  resetConfirm: {
    uk: 'Справді видалити весь прогрес? Це неможливо скасувати.',
    en: 'Really delete all progress? This cannot be undone.',
  },
  about: {
    uk: 'Безкоштовний проєкт без реклами. Дані не надсилаються нікуди.',
    en: 'A free project without ads. No data is sent anywhere.',
  },
  disclaimer: {
    uk: 'Інформація для орієнтації, не юридична консультація.',
    en: 'Information for orientation, not legal advice.',
  },
} satisfies Record<string, Record<Lang, string>>;

export type StringKey = keyof typeof strings;

export function t(lang: Lang, key: StringKey): string {
  return strings[key][lang];
}
