import { modules } from '../content';
import type { Lang } from '../content/types';
import { plural, t } from '../i18n';
import { LEARNED_BOX } from '../srs';
import { daysSince, type AppState } from '../storage';
import { Chevron, Header, NavRow, TabBar } from '../components';
import { EnvNotice, OfflineStatus } from '../components/EnvNotice';
import { Icon } from '../icons';
import { planSentence } from '../plan';

interface Props {
  state: AppState;
  lang: Lang;
  dueCount: number;
  go: (path: string) => void;
  update: (s: AppState) => void;
}

/** The first lesson (in course order) that hasn't been completed yet. */
function nextLesson(state: AppState) {
  for (const module of modules) {
    if (module.optional) continue; // optional modules (alphabet) are offered, never pushed
    const lesson = module.lessons.find((l) => !state.completedLessons.includes(l.id));
    if (lesson) return { module, lesson };
  }
  return null;
}

/** "Learn" tab: one obvious next step, then the course. Everything else lives in the other tabs. */
export function Home({ state, lang, dueCount, go, update }: Props) {
  const next = nextLesson(state);
  const fresh = state.completedLessons.length === 0;
  // After a break: a warm welcome instead of guilt or a counter that was "lost".
  const away = daysSince(state.lastActiveDay);
  const welcomeBack = away !== null && away >= 3;
  const canDoCount = modules.flatMap((m) => m.lessons).filter((l) => state.completedLessons.includes(l.id)).length;

  return (
    <div className="screen has-tabbar">
      <Header
        title={t(lang, 'appName')}
        lang={lang}
        right={
          <button className="icon-btn" onClick={() => go('/settings')} aria-label={t(lang, 'settings')}>
            <Icon name="settings" />
          </button>
        }
      />
      <main className="content">
        <p className="greeting">{t(lang, welcomeBack ? 'welcomeBack' : 'greeting')}</p>
        {welcomeBack && <p className="muted welcome-sub">{t(lang, 'welcomeBackSub')}</p>}

        <EnvNotice lang={lang} />

        {/* One obvious next step: reduces decisions, keeps the path linear. */}
        {next ? (
          <section className="continue-card">
            <span className="continue-label">
              {t(lang, fresh ? 'startLabel' : 'continueLabel')} · <span lang="de">{next.module.title}</span>
            </span>
            <span className="continue-title" lang="de">
              {next.lesson.title}
            </span>
            <span className="continue-sub">
              {next.lesson.titleTr[lang]} · {next.lesson.items.length} {plural(lang, 'words', next.lesson.items.length)}
              {next.lesson.dialog && ` · ${t(lang, 'withDialog')}`}
            </span>
            <button className="btn large" onClick={() => go(`/lesson/${next.lesson.id}`)}>
              {t(lang, 'continueBtn')} <Icon name="arrow-right" className="flip" size={20} />
            </button>
          </section>
        ) : (
          <section className="card">
            <p className="with-icon">
              <Icon name="party-popper" /> {t(lang, 'allDone')}
            </p>
          </section>
        )}
        {fresh && modules[0]?.optional && (
          <button className="link-hint" onClick={() => go(`/module/${modules[0].id}`)}>
            {t(lang, 'alphabetHint')}
          </button>
        )}

        {dueCount > 0 && (
          <NavRow
            icon="repeat"
            title={t(lang, 'review')}
            sub={plural(lang, 'reviewDue', dueCount)}
            count={dueCount}
            onClick={() => go('/review')}
          />
        )}

        {(state.daysWithGerman > 0 || state.completedLessons.length > 0) && (
          <button className="progress-strip" onClick={() => go('/koennen')}>
            <span className="module-icon">
              <Icon name="sprout" />
            </span>
            <span className="module-text">
              <span>
                {t(lang, 'daysWithGerman')}: <strong>{state.daysWithGerman}</strong>
              </span>
              <span>
                {t(lang, 'canDoTitle')}: <strong>{canDoCount}</strong>
              </span>
            </span>
            <Chevron />
          </button>
        )}

        {state.plan ? (
          <NavRow icon="calendar" title={planSentence(state.plan, lang)} sub={t(lang, 'planHome')} onClick={() => go('/plan')} />
        ) : (
          !state.planPromptDismissed &&
          state.completedLessons.length > 0 && (
            <section className="card plan-prompt">
              <p className="with-icon">
                <Icon name="calendar" style={{ color: 'var(--primary)' }} /> <strong>{t(lang, 'planQuestion')}</strong>
              </p>
              <div className="row">
                <button className="btn primary" onClick={() => go('/plan')}>
                  {t(lang, 'planPromptBtn')}
                </button>
                <button className="btn" onClick={() => update({ ...state, planPromptDismissed: true })}>
                  {t(lang, 'notNow')}
                </button>
              </div>
            </section>
          )
        )}

        <h2 className="section-title">{t(lang, 'modules')}</h2>
        <div className="module-list">
          {modules.map((m) => {
            const num = modules.filter((x) => !x.optional).indexOf(m) + 1;
            const items = m.lessons.flatMap((l) => l.items);
            const learned = items.filter((it) => (state.cards[it.id]?.box ?? 0) >= LEARNED_BOX).length;
            const lessonsDone = m.lessons.filter((l) => state.completedLessons.includes(l.id)).length;
            const complete = lessonsDone === m.lessons.length;
            return (
              <button key={m.id} className={`module-card${complete ? ' complete' : ''}`} onClick={() => go(`/module/${m.id}`)}>
                <span className="module-icon">
                  <Icon name={complete ? 'check' : m.icon} />
                </span>
                <span className="module-text">
                  <small>
                    <span className="level-tag" title={`${t(lang, 'levelLabel')} ${m.level}`}>
                      {m.level}
                    </span>{' '}
                    {m.optional ? <span className="optional-tag">{t(lang, 'optionalModule')}</span> : `${num}.`} {m.titleTr[lang]}
                  </small>
                  <strong lang="de">{m.title}</strong>
                  <small>
                    {lessonsDone}/{m.lessons.length} {plural(lang, 'lessonsOf', m.lessons.length)} · {learned}/{items.length}{' '}
                    {t(lang, 'learned')}
                  </small>
                  <span className="mini-progress" aria-hidden>
                    <div style={{ width: `${(lessonsDone / m.lessons.length) * 100}%` }} />
                  </span>
                </span>
                <Chevron />
              </button>
            );
          })}
        </div>

        <button className="link-hint center" onClick={() => go('/feedback')}>
          {t(lang, 'fbOpen')}
        </button>

        <OfflineStatus lang={lang} />
      </main>
      <TabBar active="learn" lang={lang} go={go} badge={{ practice: dueCount }} />
    </div>
  );
}
