import { langInfo } from './languages';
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
  // Bottom navigation (uk: please proofread)
  tabLearn: { uk: 'Навчання', en: 'Learn' },
  tabPractice: { uk: 'Вправи', en: 'Practice' },
  tabHelp: { uk: 'Допомога', en: 'Help' },
  tabKnowledge: { uk: 'Довідник', en: 'Guide' },
  mainNav: { uk: 'Головне меню', en: 'Main menu' },
  practiceTrain: { uk: 'Тренування', en: 'Training' },
  practiceExams: { uk: 'Іспити', en: 'Exams' },
  review: { uk: 'Повторення', en: 'Review' },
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
  speakPrompt: { uk: 'Скажіть це німецькою — вголос', en: 'Say it in German — out loud' },
  speakHint: {
    uk: 'Спробуйте сказати, перш ніж дивитися відповідь. Помилятися — нормально.',
    en: 'Try saying it before you look. Mistakes are fine.',
  },
  reveal: { uk: 'Показати відповідь', en: 'Show answer' },
  howDidItGo: { uk: 'Як вийшло?', en: 'How did it go?' },
  selfRight: { uk: 'Вийшло', en: 'Got it' },
  selfAlmost: { uk: 'Майже', en: 'Almost' },
  selfNotYet: { uk: 'Ще ні', en: 'Not yet' },
  buildSentence: { uk: 'Складіть речення німецькою', en: 'Build the sentence in German' },
  tapWords: { uk: 'Натискайте на слова в правильному порядку', en: 'Tap the words in the right order' },
  dialog: { uk: 'Діалог', en: 'Dialogue' },
  dialogHint: {
    uk: 'Ви — учасник розмови. Оберіть відповідь і скажіть її вголос.',
    en: 'You are part of the conversation. Choose your reply and say it out loud.',
  },
  yourTurn: { uk: 'Ваша черга:', en: 'Your turn:' },
  you: { uk: 'Ви', en: 'You' },
  dialogDone: { uk: 'Розмову завершено!', en: 'Conversation complete!' },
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
  toOverview: { uk: 'Продовжити', en: 'Continue' }, // uk geändert 2026-12-03: NOCH NICHT GEGENGELESEN
  showBig: { uk: 'Показати великим', en: 'Show large' },
  tapToClose: { uk: 'Натисніть, щоб закрити', en: 'Tap to close' },
  emergencyNumbers: { uk: 'Екстрені номери', en: 'Emergency numbers' },
  call: { uk: 'Подзвонити', en: 'Call' },
  language: { uk: 'Мова пояснень', en: 'Explanation language' },
  theme: { uk: 'Оформлення', en: 'Appearance' },
  themeSystem: { uk: 'Як у системі', en: 'System' },
  themeLight: { uk: 'Світле', en: 'Light' },
  themeDark: { uk: 'Темне', en: 'Dark' },
  greeting: { uk: 'Привіт!', en: 'Hello!' },
  continueLabel: { uk: 'Продовжити навчання', en: 'Continue learning' },
  startLabel: { uk: 'Почніть тут', en: 'Start here' },
  continueBtn: { uk: 'Почати урок', en: 'Start lesson' },
  allDone: {
    uk: 'Усі уроки пройдено! Регулярно повторюйте слова.',
    en: 'All lessons done! Keep reviewing your words.',
  },
  withDialog: { uk: 'з діалогом', en: 'with dialogue' },
  knowledge: { uk: 'Розуміти Німеччину', en: 'Understanding Germany' },
  knowledgeSub: {
    uk: 'Що тут працює інакше: установи, пошта, здоров’я, гроші',
    en: 'What works differently here: offices, post, health, money',
  },
  whatToDo: { uk: 'Що робити', en: 'What to do' },
  keyWords: { uk: 'Важливі слова', en: 'Key words' },
  sources: { uk: 'Офіційна інформація', en: 'Official information' },
  asOf: { uk: 'Станом на', en: 'As of' },
  read: { uk: 'прочитано', en: 'read' },
  articles: { uk: 'статей', en: 'articles' },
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
    uk: 'Безкоштовний волонтерський проєкт без реклами. Ми не державна установа.',
    en: 'A free volunteer project without ads. We are not a government agency.',
  },
  privacy: {
    uk: 'Без акаунта. Ваші дані не залишають телефон. Ми не державна установа і нічого не передаємо.',
    en: 'No account. Your data never leaves your phone. We are not an authority and share nothing.',
  },
  welcomeBack: { uk: 'З поверненням!', en: 'Welcome back!' },
  welcomeBackSub: {
    uk: 'Добре, що Ви тут. Почніть спокійно — кілька слів уже допоможуть.',
    en: 'Good to see you. Start gently — a few words already help.',
  },
  articlesTitle: { uk: 'Артиклі: der, die, das', en: 'Articles: der, die, das' },
  articlesSub: {
    uk: 'Тренування артиклів з підказками для запам’ятовування',
    en: 'Practise articles with memory tricks',
  },
  articlesDue: { uk: 'чекають на повторення', en: 'ready for review' },
  articlesPractice: { uk: 'Тренувати', en: 'Practise' },
  articlesTips: { uk: 'Як запам’ятати', en: 'How to remember' },
  articlesRules: { uk: 'Підказки за закінченням', en: 'Clues from the ending' },
  ruleAlways: { uk: 'майже завжди', en: 'almost always' },
  ruleMostly: { uk: 'часто', en: 'often' },
  whichArticle: { uk: 'Який артикль?', en: 'Which article?' },
  exception: { uk: 'Виняток', en: 'Exception' },
  finishedArticles: {
    uk: 'Артиклі, які ще не вийшли, повернуться сюди для повторення.',
    en: 'Articles you missed will come back here for review.',
  },
  disclaimer: {
    uk: 'Інформація для орієнтації, не юридична консультація.',
    en: 'Information for orientation, not legal advice.',
  },

  // --- Paket 1 (2026-12-01): Messenger, Offline, Teilen. uk: NOCH NICHT GEGENGELESEN ---
  inAppTitle: { uk: 'Відкрийте у браузері', en: 'Open in your browser' },
  inAppText: {
    uk: 'Ви відкрили додаток у месенджері. Тут прогрес може загубитися, а встановити додаток не можна. Натисніть меню (⋮ або …) і виберіть «Відкрити в браузері» — або скопіюйте посилання.',
    en: 'You opened the app inside a messenger. Progress may get lost here and the app cannot be installed. Tap the menu (⋮ or …) and choose “Open in browser” — or copy the link.',
  },
  copyLink: { uk: 'Скопіювати посилання', en: 'Copy link' },
  linkCopied: { uk: 'Посилання скопійовано.', en: 'Link copied.' },
  gotIt: { uk: 'Зрозуміло', en: 'Got it' },
  noStorage: {
    uk: 'У цьому браузері прогрес не зберігається. Спробуйте відкрити додаток у Chrome або Safari.',
    en: 'This browser does not save your progress. Try opening the app in Chrome or Safari.',
  },
  offlineReady: { uk: 'Готово до роботи офлайн — працює і без інтернету.', en: 'Ready offline — works without internet too.' },
  shareApp: { uk: 'Порадити додаток', en: 'Recommend the app' },
  shareAppHint: {
    uk: 'Надішліть посилання друзям — наприклад, у Telegram, Viber чи WhatsApp.',
    en: 'Send the link to friends — for example via Telegram, Viber or WhatsApp.',
  },
  shareAppText: {
    uk: 'Безкоштовний додаток для німецької в повсякденному житті — без реєстрації, працює офлайн.',
    en: 'A free app for everyday German — no account, works offline.',
  },
  shareFailed: { uk: 'Не вдалося. Посилання:', en: 'That did not work. Link:' },

  // --- Paket 2 (2026-12-01): „Ich kann …“ & Tage mit Deutsch. uk: NOCH NICHT GEGENGELESEN ---
  daysWithGerman: { uk: 'Днів з німецькою', en: 'Days with German' },
  daysHint: {
    uk: 'Рахується кожен день, коли ви пройшли урок або повторення. Цей лічильник ніколи не обнуляється — перерви нормальні.',
    en: 'Every day with a finished lesson or review counts. This counter never resets — breaks are fine.',
  },
  canDoTitle: { uk: 'Що я вже вмію', en: 'What I can do' },
  canDoSub: { uk: 'Після кожного уроку ви вмієте щось нове для життя в Німеччині.', en: 'Each lesson gives you something new you can do in Germany.' },
  canDoNow: { uk: 'Тепер ви вмієте:', en: 'Now you can:' },
  canDoUpcoming: { uk: 'Попереду', en: 'Coming up' },
  canDoNone: {
    uk: 'Пройдіть перший урок — і тут з’явиться ваше перше «Ich kann …».',
    en: 'Finish your first lesson and your first “Ich kann …” will appear here.',
  },
  usedInLife: { uk: 'Застосовано в житті', en: 'Used in real life' },
  usedInLifeHint: {
    uk: 'Спробували це в житті? Позначте — лише для себе. Це не обов’язково.',
    en: 'Tried it in real life? Mark it — just for you. Completely optional.',
  },

  // --- Paket 3 (2026-12-01): Mini-Missionen & Teilen. uk: NOCH NICHT GEGENGELESEN ---
  missionLabel: { uk: 'Міні-місія для життя', en: 'Mini mission for real life' },
  missionHint: {
    uk: 'Без поспіху і без оцінок — лише ідея, як спробувати це поза додатком.',
    en: 'No rush, no score — just an idea for trying it outside the app.',
  },
  shareList: { uk: 'Поділитися списком', en: 'Share the list' },
  shareListHint: {
    uk: 'Покажіть, що ви вже вмієте, — наприклад, викладачу, тандем-партнеру чи родині.',
    en: 'Show what you can already do — e.g. to your teacher, tandem partner or family.',
  },
  shareListHeader: {
    uk: 'Das kann ich schon auf Deutsch / Що я вже вмію німецькою:',
    en: 'Das kann ich schon auf Deutsch / What I can already do in German:',
  },
  cheatSheet: { uk: 'Поділитися шпаргалкою', en: 'Share cheat sheet' },
  cheatSheetHint: {
    uk: 'Усі фрази модуля з перекладом і діалоги за ролями — щоб надіслати собі, взяти на прийом або потренуватися з кимось.',
    en: 'All phrases of this module with translations and the dialogues by role — to send to yourself, take to an appointment or practise with someone.',
  },
  textCopied: { uk: 'Скопійовано — можна вставити в месенджер.', en: 'Copied — you can paste it into a messenger.' },
  shareFailedText: {
    uk: 'Поділитися не вдалося. Виділіть текст нижче і скопіюйте його.',
    en: 'Sharing didn’t work. Select and copy the text below.',
  },

  // --- Paket 4 (2026-12-01): Wenn-dann-Plan & Kalender. uk: NOCH NICHT GEGENGELESEN ---
  planTitle: { uk: 'Мій план', en: 'My plan' },
  planQuestion: { uk: 'Коли німецька вписується у ваш день?', en: 'When does German fit into your day?' },
  planIntro: {
    uk: 'Маленький план «коли — тоді» допомагає не забувати. Це не обов’язково, і ви можете змінити його будь-коли.',
    en: 'A small “when — then” plan helps you remember. It’s optional and you can change it any time.',
  },
  planWhen: { uk: 'Коли…', en: 'When…' },
  planCustom: { uk: 'Свій варіант', en: 'My own idea' },
  planCustomPlaceholder: { uk: 'Наприклад: коли я чекаю дітей біля школи', en: 'For example: when I wait for the kids at school' },
  planDays: { uk: 'У які дні?', en: 'On which days?' },
  planTime: { uk: 'О котрій? Лише для нагадування в календарі, необов’язково.', en: 'What time? Only for a calendar reminder, optional.' },
  planSave: { uk: 'Зберегти план', en: 'Save plan' },
  planSaved: { uk: 'План збережено — лише на цьому пристрої.', en: 'Plan saved — only on this device.' },
  planDelete: { uk: 'Видалити план', en: 'Delete plan' },
  planCalendar: { uk: 'Нагадування в календар', en: 'Reminder in my calendar' },
  planCalendarHint: {
    uk: 'Файл для вашого календаря: нагадування приходить з вашого телефона — без сервера і без реєстрації.',
    en: 'A file for your calendar: the reminder comes from your own phone — no server, no account.',
  },
  planNeedTime: {
    uk: 'Щоб отримати нагадування, виберіть час і хоча б один день, а потім збережіть план.',
    en: 'For a reminder, choose a time and at least one day, then save the plan.',
  },
  planPromptBtn: { uk: 'Скласти план', en: 'Make a plan' },
  notNow: { uk: 'Не зараз', en: 'Not now' },
  planHome: { uk: 'Ваш план', en: 'Your plan' },

  // --- Paket 6 (2026-12-01): Brief verstehen & E-Mail schreiben. uk: NOCH NICHT GEGENGELESEN ---
  lettersTitle: { uk: 'Розуміти листи', en: 'Understanding letters' },
  lettersSub: { uk: 'Офіційні листи крок за кроком', en: 'Official letters step by step' },
  lettersIntro: {
    uk: 'Листи від установ мають схожу будову. Розберіть зразок крок за кроком — потім буде легше читати власні листи.',
    en: 'Letters from offices have a similar structure. Go through a sample step by step — then your own letters get easier.',
  },
  letterSample: {
    uk: 'Зразок листа з вигаданими даними. Ваш справжній лист може виглядати інакше. Натисніть на частину листа, щоб перейти до неї.',
    en: 'A sample letter with made-up details. Your real letter may look different. Tap a part of the letter to jump to it.',
  },
  letterStep: { uk: 'Крок', en: 'Step' },
  letterPhrases: { uk: 'Корисні фрази', en: 'Useful phrases' },
  letterRestart: { uk: 'Спочатку', en: 'Start over' },
  lettersHelp: {
    uk: 'Не впевнені? Покажіть лист у міграційній консультації (Migrationsberatung) — це безкоштовно. Не чекайте до кінця строку.',
    en: 'Not sure? Show the letter at a migration counselling service (Migrationsberatung) — it’s free. Don’t wait until the deadline.',
  },
  writingTitle: { uk: 'Писати e-mail', en: 'Writing emails' },
  writingSub: { uk: 'Коротко і ввічливо — як на іспиті DTZ', en: 'Short and polite — like in the DTZ exam' },
  writingIntro: {
    uk: 'На іспиті «Deutsch-Test für Zuwanderer» (DTZ) треба написати короткий лист. У житті теж: скасувати запис, попросити про щось. Складіть e-mail крок за кроком.',
    en: 'In the “Deutsch-Test für Zuwanderer” (DTZ) exam you write a short letter. In real life too: cancel an appointment, ask for something. Build the email step by step.',
  },
  writingSituation: { uk: 'Ситуація', en: 'Situation' },
  writingSubject: { uk: 'Тема', en: 'Subject' },
  writingChoose: { uk: 'Оберіть найкращий варіант:', en: 'Choose the best option:' },
  tryOther: { uk: 'Нічого страшного — спробуйте інший варіант.', en: 'No problem — try another option.' },
  writingDone: { uk: 'Ваш e-mail готовий', en: 'Your email is ready' },
  writingDoneHint: {
    uk: 'Можна скопіювати його і змінити під свою ситуацію: дату, ім’я, причину.',
    en: 'You can copy it and adapt it to your situation: date, name, reason.',
  },
  writingCopy: { uk: 'Скопіювати або поділитися', en: 'Copy or share' },

  // --- Paket 8 (2026-12-01): Buchstaben & Laute. uk: NOCH NICHT GEGENGELESEN ---
  optionalModule: { uk: 'За бажанням', en: 'Optional' },
  alphabetHint: {
    uk: 'Ще не впевнено читаєте латиницю? Почніть із літер і звуків.',
    en: 'Not confident with the Latin alphabet yet? Start with letters and sounds.',
  },

  // --- Paket 9 (2026-12-01): A1/A2-Kennzeichnung, Satzbausteine. uk: NOCH NICHT GEGENGELESEN ---
  slotChoose: { uk: 'Що підходить у пропуск?', en: 'What fits in the gap?' },
  levelLabel: { uk: 'Рівень', en: 'Level' },
  levelHint: {
    uk: 'A1 — перші прості фрази, A2 — коротка розмова на знайомі теми (рівні, як в інтеграційному курсі). Лише орієнтир.',
    en: 'A1: first simple phrases. A2: short conversations on familiar topics (levels as in the integration course). Just a guide.',
  },

  // --- Paket 10 (2026-12-01): Rückmeldung (Ko-Design). uk: NOCH NICHT GEGENGELESEN ---
  fbTitle: { uk: 'Відгук', en: 'Feedback' },
  fbOpen: { uk: 'Поділитися відгуком', en: 'Give feedback' },
  fbSettingsHint: {
    uk: 'Що допомагає, що складно, чого бракує? Ваша думка робить застосунок кращим.',
    en: 'What helps, what is hard, what is missing? Your opinion makes the app better.',
  },
  fbIntro: {
    uk: 'Усі питання необов’язкові. Нічого не надсилається автоматично: ви бачите весь текст і самі вирішуєте, кому його надіслати — наприклад, людині, яка порадила вам застосунок.',
    en: 'All questions are optional. Nothing is sent automatically: you see the whole text and decide yourself whom to send it to — for example, the person who recommended the app to you.',
  },
  fbEaseQ: { uk: 'Наскільки легко вам користуватися застосунком?', en: 'How easy is the app for you?' },
  fbEaseEasy: { uk: 'Легко', en: 'Easy' },
  fbEaseOk: { uk: 'Нормально', en: 'Okay' },
  fbEaseHard: { uk: 'Складно', en: 'Hard' },
  fbHelpQ: { uk: 'Що вам допомагає найбільше?', en: 'What helps you most?' },
  fbHelpLessons: { uk: 'Уроки', en: 'Lessons' },
  fbHelpSpeak: { uk: 'Говоріння вголос', en: 'Speaking aloud' },
  fbHelpReview: { uk: 'Повторення', en: 'Review' },
  fbHelpHelp: { uk: 'Швидка допомога', en: 'Quick help' },
  fbHelpKnowledge: { uk: 'Статті про Німеччину', en: 'Articles about Germany' },
  fbHelpLetters: { uk: 'Листи й e-mail', en: 'Letters & email' },
  fbHelpArticles: { uk: 'der/die/das', en: 'der/die/das' },
  fbTextQ: { uk: 'Що було складно або чого бракує?', en: 'What was difficult or what is missing?' },
  fbTextHint: {
    uk: 'Можна писати будь-якою мовою. Будь ласка, не пишіть особистих даних (ім’я, адресу, номер документа).',
    en: 'You can write in any language. Please don’t include personal data (name, address, document number).',
  },
  fbWithInfo: {
    uk: 'Додати коротку інформацію: мову, кількість пройдених уроків і днів з німецькою',
    en: 'Add short info: language, number of finished lessons and days with German',
  },
  fbPreview: { uk: 'Цей текст буде надіслано:', en: 'This text will be sent:' },
  fbEmpty: { uk: 'Оберіть відповідь або напишіть кілька слів.', en: 'Choose an answer or write a few words.' },
  fbSend: { uk: 'Надіслати або скопіювати', en: 'Send or copy' },
  fbPrivacy: {
    uk: 'Відгук ніде не зберігається і не надсилається без вас.',
    en: 'Feedback is not stored anywhere and never sent without you.',
  },

  // --- Paket 11 (2026-12-02): Test „Leben in Deutschland“. uk: NOCH NICHT GEGENGELESEN ---
  lidTitle: { uk: 'Тест «Життя в Німеччині»', en: '“Life in Germany” test' },
  lidHomeSub: { uk: 'Офіційні питання — для тесту LiD і натуралізації', en: 'Official questions — for the LiD and naturalisation test' },
  lidIntro: {
    uk: 'Тест «Leben in Deutschland» складають наприкінці інтеграційного курсу, а для громадянства — тест на натуралізацію. Обидва використовують той самий офіційний каталог: 300 загальних питань і 10 питань про вашу федеральну землю. У тесті 33 питання. Тут можна потренуватися без поспіху.',
    en: 'The “Leben in Deutschland” test comes at the end of the integration course; for citizenship there is the naturalisation test. Both use the same official catalogue: 300 general questions and 10 about your federal state. The test has 33 questions. Practise here at your own pace.',
  },
  lidLand: { uk: 'Ваша федеральна земля', en: 'Your federal state' },
  lidLandHint: { uk: '10 питань у каталозі стосуються федеральної землі, де ви живете.', en: '10 questions in the catalogue are about the state you live in.' },
  lidLandChoose: { uk: 'Оберіть землю', en: 'Choose a state' },
  lidSureHint: {
    uk: 'Питання вважається вивченим, коли ви двічі поспіль відповіли правильно. Помилки повертаються раніше — без жодних штрафів.',
    en: 'A question counts as learned after two right answers in a row. Mistakes come back sooner — no penalty.',
  },
  lidPractice: { uk: 'Тренуватися (10 питань)', en: 'Practise (10 questions)' },
  lidMock: { uk: 'Пробний тест', en: 'Mock test' },
  lidMockHint: {
    uk: 'Як справжній тест: 30 загальних питань і 3 про вашу землю. Результат — у кінці. Без таймера.',
    en: 'Like the real test: 30 general questions and 3 about your state. Results at the end. No timer.',
  },
  lidMockStart: { uk: 'Почати пробний тест', en: 'Start mock test' },
  lidTranslationHint: {
    uk: 'На іспиті питання лише німецькою. Переклад допомагає зрозуміти — пізніше можна його вимкнути.',
    en: 'In the exam the questions are only in German. The translation helps you understand — you can switch it off later.',
  },
  lidShowTr: { uk: 'Показувати переклад', en: 'Show translation' },
  lidSource: { uk: 'Джерело:', en: 'Source:' },
  lidImages: {
    uk: 'Питання з картинками (герби, прапори) поки пропущено.',
    en: 'Questions with pictures (coats of arms, flags) are left out for now.',
  },
  lidStateQuestion: { uk: 'питання про землю', en: 'state question' },
  lidPassBoth: {
    uk: 'Цього вистачило б для обох тестів. Чудова робота!',
    en: 'That would be enough for both tests. Great work!',
  },
  lidPassLid: {
    uk: 'Цього вистачило б для тесту «Leben in Deutschland». Для натуралізації потрібно трохи більше.',
    en: 'That would be enough for the “Leben in Deutschland” test. Naturalisation needs a little more.',
  },
  lidNotYet: { uk: 'Ще не зовсім — але кожне тренування допомагає.', en: 'Not quite yet — but every practice round helps.' },
  lidPassRule: {
    uk: 'Тест «Leben in Deutschland»: щонайменше 15 правильних відповідей з 33. Тест на натуралізацію: щонайменше 17.',
    en: '“Leben in Deutschland” test: at least 15 of 33 right. Naturalisation test: at least 17.',
  },
  lidReviewWrong: { uk: 'Подивіться ще раз', en: 'Have another look' },
  lidLoading: { uk: 'Завантаження питань…', en: 'Loading questions…' },
  lidLoadFailed: {
    uk: 'Питання не вдалося завантажити. Перевірте інтернет і спробуйте ще раз — після першого завантаження вони працюють і офлайн.',
    en: 'The questions could not be loaded. Check your internet and try again — after the first load they also work offline.',
  },

  // --- Paket 12 (2026-12-02): DTZ & B1. uk: NOCH NICHT GEGENGELESEN ---
  dtzTitle: { uk: 'Іспит DTZ і рівень B1', en: 'DTZ exam and level B1' },
  dtzHomeSub: { uk: 'Як виглядає іспит, фрази для усної частини, курси до B1', en: 'What the exam looks like, phrases for the oral part, courses up to B1' },
  dtzParts: { uk: 'Частини іспиту', en: 'Parts of the exam' },
  dtzPractice: { uk: 'Тренуватися в застосунку', en: 'Practise in the app' },
  dtzPhrases: { uk: 'Фрази для усної частини', en: 'Phrases for the oral part' },
  dtzPhrasesHint: {
    uk: 'Торкніться фрази, щоб почути її й показати великим шрифтом. Промовляйте вголос — так фрази запам’ятовуються найкраще.',
    en: 'Tap a phrase to hear it and show it in large print. Say them out loud — that’s how phrases stick best.',
  },
  dtzLinks: { uk: 'Повний курс до B1 — безкоштовно', en: 'Full course up to B1 — free' },
  dtzLinksHint: {
    uk: 'Deutsch Start зосереджується на повсякденних ситуаціях. Для повного курсу граматики й лексики від A1 до B1 рекомендуємо ці безкоштовні пропозиції. Вони відкриваються в браузері, потребують інтернету й не належать до Deutsch Start.',
    en: 'Deutsch Start focuses on everyday situations. For a complete grammar and vocabulary course from A1 to B1 we recommend these free offers. They open in the browser, need internet and are not part of Deutsch Start.',
  },
  // --- Paket 13 (2026-12-02): Aufnahmen & Stimmen. uk: NOCH NICHT GEGENGELESEN ---
  audioCredits: { uk: 'Голоси та записи', en: 'Voices and recordings' },
  audioCreditsHint: {
    uk: 'Частина вимови — це аудіофайли з вільною ліцензією. Якщо файлу немає, читає голос вашого телефона.',
    en: 'Some pronunciations are audio files under a free licence. Where there is none, your phone’s voice reads aloud.',
  },
  audioSynthetic: { uk: 'комп’ютерний голос', en: 'computer voice' },
  audioSource: { uk: 'Джерело', en: 'Source' },
  // --- 2026-12-03: calmer result line ("5 of 11 right first time" instead of a score). uk: NOCH NICHT GEGENGELESEN ---
  firstTry: { uk: 'З першого разу', en: 'Right first time' },
  of: { uk: 'із', en: 'of' },
} satisfies Record<string, Record<Lang, string>>;

export type StringKey = keyof typeof strings;

export function t(lang: Lang, key: StringKey): string {
  return strings[key][lang];
}

// --- Plural forms (2026-12-03). uk: NOCH NICHT GEGENGELESEN ---
// Ukrainian needs one/few/many ("1 слово", "3 слова", "5 слів"); categories come from Intl.PluralRules.
// "other" is the fallback (fractions, and every count in English except 1).
type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };
const plurals = {
  words: { uk: { one: 'слово', few: 'слова', many: 'слів', other: 'слова' }, en: { one: 'word', other: 'words' } },
  // "0/3 …" is read as "0 з 3 …" → genitive: з 1 уроку, з 3/5 уроків.
  lessonsOf: { uk: { one: 'уроку', few: 'уроків', many: 'уроків', other: 'уроків' }, en: { one: 'lesson', other: 'lessons' } },
  reviewDue: {
    uk: { one: 'слово чекає на повторення', few: 'слова чекають на повторення', many: 'слів чекають на повторення', other: 'слова чекають на повторення' },
    en: { one: 'word is ready for review', other: 'words are ready for review' },
  },
  lidSureOf: {
    uk: { one: 'питання ви вже знаєте впевнено', few: 'питань ви вже знаєте впевнено', many: 'питань ви вже знаєте впевнено', other: 'питань ви вже знаєте впевнено' },
    en: { one: 'question you already know well', other: 'questions you already know well' },
  },
} satisfies Record<string, Record<Lang, PluralForms>>;

const pluralRules = new Map<Lang, Intl.PluralRules>();

/** The word form that fits the number n, e.g. plural('uk', 'words', 3) → "слова". */
export function plural(lang: Lang, key: keyof typeof plurals, n: number): string {
  let rules = pluralRules.get(lang);
  if (!rules) pluralRules.set(lang, (rules = new Intl.PluralRules(langInfo(lang).locale)));
  const forms: PluralForms = plurals[key][lang];
  return forms[rules.select(n)] ?? forms.other;
}
