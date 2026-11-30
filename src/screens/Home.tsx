import { modules } from '../content';
import type { Lang } from '../content/types';
import { t } from '../i18n';
import { LEARNED_BOX } from '../srs';
import type { AppState } from '../storage';
import { Header } from '../components';

interface Props {
  state: AppState;
  lang: Lang;
  dueCount: number;
  go: (path: string) => void;
}

export function Home({ state, lang, dueCount, go }: Props) {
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
        <button className="help-banner" onClick={() => go('/help')}>
          <span className="help-icon">🆘</span>
          <span>
            <strong>{t(lang, 'help')}</strong>
            <small>{t(lang, 'helpSub')}</small>
          </span>
        </button>

        <section className="card review-card">
          <h2>🔁 {t(lang, 'review')}</h2>
          {dueCount > 0 ? (
            <>
              <p>
                <strong>{dueCount}</strong> {t(lang, 'reviewDue')}
              </p>
              <button className="btn primary" onClick={() => go('/review')}>
                {t(lang, 'startReview')}
              </button>
            </>
          ) : (
            <p className="muted">{t(lang, 'reviewNone')}</p>
          )}
        </section>

        <h2 className="section-title">{t(lang, 'modules')}</h2>
        <div className="module-list">
          {modules.map((m, i) => {
            const items = m.lessons.flatMap((l) => l.items);
            const learned = items.filter((it) => (state.cards[it.id]?.box ?? 0) >= LEARNED_BOX).length;
            const lessonsDone = m.lessons.filter((l) => state.completedLessons.includes(l.id)).length;
            return (
              <button key={m.id} className="module-card" onClick={() => go(`/module/${m.id}`)}>
                <span className="module-icon">{m.icon}</span>
                <span className="module-text">
                  <small className="muted">
                    {i + 1}. {m.titleTr[lang]}
                  </small>
                  <strong>{m.title}</strong>
                  <small className="muted">
                    {lessonsDone}/{m.lessons.length} {t(lang, 'lessons').toLowerCase()} · {learned}/{items.length}{' '}
                    {t(lang, 'learned')}
                  </small>
                </span>
                <span className="chev">›</span>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
