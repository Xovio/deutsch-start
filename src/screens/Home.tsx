import { articleStats } from '../articles';
import { knowledge, modules } from '../content';
import type { Lang } from '../content/types';
import { plural, t } from '../i18n';
import { LEARNED_BOX } from '../srs';
import { daysSince, type AppState } from '../storage';
import { Header } from '../components';
import { EnvNotice, OfflineStatus } from '../components/EnvNotice';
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

export function Home({ state, lang, dueCount, go, update }: Props) {
  const next = nextLesson(state);
  const fresh = state.completedLessons.length === 0;
  // After a break: a warm welcome instead of guilt or a counter that was "lost".
  const away = daysSince(state.lastActiveDay);
  const welcomeBack = away !== null && away >= 3;
  const canDoCount = modules.flatMap((m) => m.lessons).filter((l) => state.completedLessons.includes(l.id)).length;
  const artStats = articleStats(state.cards);

  return (
    <div className="screen">
      <Header
        title={t(lang, 'appName')}
        lang={lang}
        right={
          <button className="icon-btn" onClick={() => go('/settings')} aria-label={t(lang, 'settings')}>
            ⚙️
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
            <span className="continue-label">{t(lang, fresh ? 'startLabel' : 'continueLabel')}</span>
            <span className="continue-title">
              <span aria-hidden>{next.module.icon}</span> <span lang="de">{next.lesson.title}</span>
            </span>
            <span className="continue-sub">
              {next.lesson.titleTr[lang]} · {next.lesson.items.length} {plural(lang, 'words', next.lesson.items.length)}
              {next.lesson.dialog && ` · 🎭 ${t(lang, 'withDialog')}`}
            </span>
            <button className="btn" onClick={() => go(`/lesson/${next.lesson.id}`)}>
              {t(lang, 'continueBtn')} <span className="flip" aria-hidden>→</span>
            </button>
          </section>
        ) : (
          <section className="card">
            <p>🎉 {t(lang, 'allDone')}</p>
          </section>
        )}
        {fresh && modules[0]?.optional && (
          <button className="link-hint" onClick={() => go(`/module/${modules[0].id}`)}>
            <span aria-hidden>{modules[0].icon}</span> {t(lang, 'alphabetHint')} ›
          </button>
        )}

        {(state.daysWithGerman > 0 || state.completedLessons.length > 0) && (
          <button className="progress-strip" onClick={() => go('/koennen')}>
            <span>
              <span aria-hidden>🌱</span> {t(lang, 'daysWithGerman')}: <strong>{state.daysWithGerman}</strong>
            </span>
            <span>
              <span aria-hidden>✓</span> {t(lang, 'canDoTitle')}: <strong>{canDoCount}</strong>
            </span>
            <span className="chev">›</span>
          </button>
        )}

        {state.plan ? (
          <button className="plan-strip" onClick={() => go('/plan')}>
            <span aria-hidden>📅</span>
            <span>
              <small className="muted">{t(lang, 'planHome')}</small>
              <span>{planSentence(state.plan, lang)}</span>
            </span>
            <span className="chev">›</span>
          </button>
        ) : (
          !state.planPromptDismissed &&
          state.completedLessons.length > 0 && (
            <section className="card plan-prompt">
              <p>
                <span aria-hidden>📅</span> <strong>{t(lang, 'planQuestion')}</strong>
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

        <div className="quick-row">
          <button className="quick" onClick={() => go('/review')} disabled={dueCount === 0}>
            <span className="quick-icon">🔁</span>
            <strong>
              {t(lang, 'review')}
              {dueCount > 0 && <span className="count">{dueCount}</span>}
            </strong>
            <small>{dueCount > 0 ? plural(lang, 'reviewDue', dueCount) : t(lang, 'reviewNone')}</small>
          </button>
          <button className="quick sos" onClick={() => go('/help')}>
            <span className="quick-icon">🆘</span>
            <strong>{t(lang, 'help')}</strong>
            <small>{t(lang, 'helpSub')}</small>
          </button>
        </div>

        <button className="kb-banner" onClick={() => go('/wissen')}>
          <span className="module-icon" aria-hidden>
            🧭
          </span>
          <span className="module-text">
            <strong>{t(lang, 'knowledge')}</strong>
            <small className="muted">{t(lang, 'knowledgeSub')}</small>
            <small className="muted">
              {knowledge.articles.filter((a) => state.readArticles.includes(a.id)).length}/{knowledge.articles.length}{' '}
              {t(lang, 'read')}
            </small>
          </span>
          <span className="chev">›</span>
        </button>

        <button className="kb-banner" onClick={() => go('/artikel')}>
          <span className="module-icon" aria-hidden>
            🔤
          </span>
          <span className="module-text">
            <strong>{t(lang, 'articlesTitle')}</strong>
            <small className="muted">{t(lang, 'articlesSub')}</small>
            <small className="muted">
              {artStats.learned}/{artStats.total} {t(lang, 'learned')}
            </small>
          </span>
          {artStats.due > 0 && <span className="count">{artStats.due}</span>}
          <span className="chev">›</span>
        </button>

        <div className="quick-row">
          <button className="quick" onClick={() => go('/briefe')}>
            <span className="quick-icon">✉️</span>
            <strong>{t(lang, 'lettersTitle')}</strong>
            <small>{t(lang, 'lettersSub')}</small>
          </button>
          <button className="quick" onClick={() => go('/schreiben')}>
            <span className="quick-icon">✍️</span>
            <strong>{t(lang, 'writingTitle')}</strong>
            <small>{t(lang, 'writingSub')}</small>
          </button>
        </div>

        <button className="kb-banner" onClick={() => go('/test')}>
          <span className="module-icon" aria-hidden>
            📝
          </span>
          <span className="module-text">
            <strong>{t(lang, 'lidTitle')}</strong>
            <small className="muted">{t(lang, 'lidHomeSub')}</small>
          </span>
          <span className="chev">›</span>
        </button>

        <button className="kb-banner" onClick={() => go('/dtz')}>
          <span className="module-icon" aria-hidden>
            🎯
          </span>
          <span className="module-text">
            <strong>{t(lang, 'dtzTitle')}</strong>
            <small className="muted">{t(lang, 'dtzHomeSub')}</small>
          </span>
          <span className="chev">›</span>
        </button>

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
                <span className="module-icon" aria-hidden>
                  {m.icon}
                </span>
                <span className="module-text">
                  <small className="muted">
                    <span className="level-tag" title={`${t(lang, 'levelLabel')} ${m.level}`}>
                      {m.level}
                    </span>{' '}
                    {m.optional ? <span className="optional-tag">{t(lang, 'optionalModule')}</span> : `${num}.`} {m.titleTr[lang]}
                  </small>
                  <strong lang="de">{m.title}</strong>
                  <small className="muted">
                    {lessonsDone}/{m.lessons.length} {plural(lang, 'lessonsOf', m.lessons.length)} · {learned}/{items.length}{' '}
                    {t(lang, 'learned')}
                  </small>
                  <span className="mini-progress" aria-hidden>
                    <div style={{ width: `${(lessonsDone / m.lessons.length) * 100}%` }} />
                  </span>
                </span>
                <span className="chev">›</span>
              </button>
            );
          })}
        </div>

        <button className="link-hint center" onClick={() => go('/feedback')}>
          <span aria-hidden>💬</span> {t(lang, 'fbOpen')}
        </button>

        <OfflineStatus lang={lang} />
      </main>
    </div>
  );
}
