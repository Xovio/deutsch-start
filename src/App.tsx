import { useEffect, useMemo, useRef, useState } from 'react';
import { findItem, findLesson, findModule, knowledge, letterContent, writingTasks } from './content';
import type { Item } from './content/types';
import { buildLessonQueue, buildReviewQueue } from './exercises';
import { t } from './i18n';
import { answer, isDue, newCard } from './srs';
import { speechAvailable } from './speech';
import { langInfo } from './languages';
import { loadState, markActive, saveState, type AppState } from './storage';
import { useTheme } from './theme';
import { Onboarding } from './screens/Onboarding';
import { Home } from './screens/Home';
import { ModuleView } from './screens/ModuleView';
import { Session, type SessionResult } from './screens/Session';
import { Help } from './screens/Help';
import { Practice } from './screens/Practice';
import { Settings } from './screens/Settings';
import { Feedback } from './screens/Feedback';
import { LidScreen } from './screens/Lid';
import { Dtz } from './screens/Dtz';
import { KnowledgeArticleView, KnowledgeList } from './screens/Knowledge';
import { ArticleDrill, ArticlesHome } from './screens/Articles';
import { CanDoList } from './screens/CanDoList';
import { ModuleIntro } from './screens/ModuleIntro';
import { Plan } from './screens/Plan';
import { LetterView, LettersList } from './screens/Letters';
import { WritingList, WritingTaskView } from './screens/Writing';
import { pickArticleSession } from './articles';

const REVIEW_LIMIT = 20;

function useHashPath(): [string, (p: string) => void] {
  const read = () => window.location.hash.replace(/^#/, '') || '/';
  const [path, setPath] = useState(read);
  useEffect(() => {
    const onChange = () => {
      setPath(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return [path, (p) => (window.location.hash = p)];
}

export function App() {
  const [state, setState] = useState<AppState>(loadState);
  const [path, go] = useHashPath();
  /** Due cards of the running review (see route 'review'). */
  const reviewIds = useRef<string[] | null>(null);
  /** Lesson id whose module intro ("good to know") was just confirmed. */
  const [introSeen, setIntroSeen] = useState<string | null>(null);

  const update = (s: AppState) => {
    setState(s);
    saveState(s);
  };

  useTheme(state.theme);
  useEffect(() => {
    document.documentElement.lang = state.lang ?? 'de';
    // Dev only: http://localhost:5173/?rtl#/ shows the layout right-to-left (English text) to test RTL without a translation.
    const devRtl = import.meta.env.DEV && new URLSearchParams(location.search).has('rtl');
    document.documentElement.dir = devRtl ? 'rtl' : state.lang ? langInfo(state.lang).dir : 'ltr';
  }, [state.lang]);

  const dueIds = useMemo(
    () => Object.entries(state.cards).filter(([id, c]) => findItem(id) && isDue(c)).map(([id]) => id),
    // Recompute when cards change or the route changes (time passes between screens).
    [state.cards, path],
  );

  if (!state.lang) return <Onboarding onChoose={(lang) => update({ ...state, lang })} />;
  const lang = state.lang;
  const [, route, param] = path.split('/');
  if (route !== 'review') reviewIds.current = null;

  if (route === 'module' && param) {
    const module = findModule(param);
    if (module) return <ModuleView module={module} state={state} lang={lang} go={go} />;
  }

  if (route === 'lesson' && param) {
    const found = findLesson(param);
    if (found) {
      const { lesson, module } = found;
      const pool = module.lessons.flatMap((l) => l.items);
      const lessonPool = lesson.items.length >= 4 ? lesson.items : pool;
      // Before the first lesson of a module: show its "good to know" once (until a lesson there is done).
      const moduleStarted = module.lessons.some((l) => state.completedLessons.includes(l.id));
      if (!moduleStarted && introSeen !== lesson.id)
        return <ModuleIntro module={module} lang={lang} onStart={() => setIntroSeen(lesson.id)} onBack={() => go(`/module/${module.id}`)} />;
      return (
        <Session
          key={lesson.id}
          lang={lang}
          slow={state.slowSpeech}
          initialQueue={buildLessonQueue(lesson.items, lessonPool, lang, speechAvailable(), lesson.dialog)}
          pool={lessonPool}
          finishText={t(lang, 'finishedLesson')}
          canDo={lesson.canDo}
          mission={lesson.mission}
          onQuit={() => go(`/module/${module.id}`)}
          onFinish={() => {
            const cards = { ...state.cards };
            for (const it of lesson.items) cards[it.id] ??= newCard();
            const completedLessons = state.completedLessons.includes(lesson.id)
              ? state.completedLessons
              : [...state.completedLessons, lesson.id];
            update({ ...state, cards, completedLessons, ...markActive(state) });
          }}
          onClose={() => go(`/module/${module.id}`)}
        />
      );
    }
  }

  if (route === 'review') {
    // Fixed when the review starts: saving at the end makes these cards no longer due,
    // and the finish screen must not disappear because of that.
    reviewIds.current ??= [...dueIds].sort((a, b) => state.cards[a].due - state.cards[b].due).slice(0, REVIEW_LIMIT);
    const items = reviewIds.current.flatMap((id) => findItem(id)?.item ?? []);
    if (items.length > 0) {
      // Distractors only come from words the learner has already met; fall back to the
      // items' own lessons if that is too few to build four options.
      let pool: Item[] = Object.keys(state.cards).flatMap((id) => findItem(id)?.item ?? []);
      if (pool.length < 4) {
        pool = [...new Set(items.map((it) => findItem(it.id)!.lesson))].flatMap((l) => l.items);
      }
      return (
        <Session
          key="review"
          lang={lang}
          slow={state.slowSpeech}
          initialQueue={buildReviewQueue(items, pool, lang, speechAvailable(), (id) => state.cards[id]?.box ?? 0)}
          pool={pool}
          finishText={t(lang, 'finishedReview')}
          onQuit={() => go('/')}
          onFinish={(r: SessionResult) => {
            const cards = { ...state.cards };
            for (const [id, res] of Object.entries(r.firstTry))
              if (cards[id]) cards[id] = answer(cards[id], res.grade, res.productive);
            update({ ...state, cards, ...markActive(state) });
          }}
          onClose={() => go('/')}
        />
      );
    }
  }

  if (route === 'wissen') {
    const article = param && knowledge.articles.find((a) => a.id === param);
    if (article)
      return (
        <KnowledgeArticleView
          article={article}
          lang={lang}
          slow={state.slowSpeech}
          go={go}
          onRead={() => {
            if (!state.readArticles.includes(article.id))
              update({ ...state, readArticles: [...state.readArticles, article.id] });
          }}
        />
      );
    return <KnowledgeList state={state} lang={lang} go={go} dueCount={dueIds.length} />;
  }

  if (route === 'artikel') {
    if (param === 'ueben')
      return (
        <ArticleDrill
          key="artikel"
          lang={lang}
          slow={state.slowSpeech}
          nouns={pickArticleSession(state.cards)}
          onQuit={() => go('/artikel')}
          onFinish={(firstTry) => {
            const cards = { ...state.cards };
            // Choosing the article *is* recalling it, so it counts as productive.
            for (const [key, grade] of Object.entries(firstTry)) cards[key] = answer(cards[key] ?? newCard(), grade, true);
            update({ ...state, cards, ...markActive(state) });
          }}
          onClose={() => go('/artikel')}
        />
      );
    return <ArticlesHome state={state} lang={lang} go={go} />;
  }

  if (route === 'briefe') {
    const letter = param && letterContent.letters.find((l) => l.id === param);
    if (letter) return <LetterView key={letter.id} letter={letter} lang={lang} slow={state.slowSpeech} go={go} />;
    return <LettersList lang={lang} go={go} />;
  }
  if (route === 'schreiben') {
    const task = param && writingTasks.find((w) => w.id === param);
    if (task)
      return (
        <WritingTaskView
          key={task.id}
          task={task}
          lang={lang}
          slow={state.slowSpeech}
          go={go}
          onDone={() => update({ ...state, ...markActive(state) })}
        />
      );
    return <WritingList lang={lang} go={go} />;
  }
  if (route === 'plan') return <Plan state={state} lang={lang} update={update} go={go} />;
  if (route === 'koennen') return <CanDoList state={state} lang={lang} update={update} go={go} />;
  if (route === 'help') return <Help lang={lang} slow={state.slowSpeech} go={go} dueCount={dueIds.length} />;
  if (route === 'ueben') return <Practice state={state} lang={lang} dueCount={dueIds.length} go={go} />;
  if (route === 'settings') return <Settings state={state} lang={lang} update={update} go={go} />;
  if (route === 'feedback') return <Feedback state={state} lang={lang} go={go} />;
  if (route === 'dtz') return <Dtz lang={lang} slow={state.slowSpeech} go={go} />;
  if (route === 'test') return <LidScreen state={state} lang={lang} mode={param} update={update} go={go} />;

  return <Home state={state} lang={lang} dueCount={dueIds.length} go={go} update={update} />;
}
