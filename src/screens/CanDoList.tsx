import { canDos } from '../content';
import type { Lang } from '../content/types';
import { t } from '../i18n';
import type { AppState } from '../storage';
import { De, Header, SpeakButton, Chevron } from '../components';
import { MissionBox } from '../components/MissionBox';
import { ShareButton } from '../components/ShareButton';
import { canDoShareText } from '../share';
import { Icon } from '../icons';

interface Props {
  state: AppState;
  lang: Lang;
  update: (s: AppState) => void;
  go: (path: string) => void;
}

/**
 * "Was ich schon kann": can-do milestones of finished lessons, plus the never-resetting day counter.
 * Deliberately no points, levels or comparisons – just what the learner can now do in real life.
 */
export function CanDoList({ state, lang, update, go }: Props) {
  const reached = canDos.filter((c) => state.completedLessons.includes(c.lesson.id));
  const upcoming = canDos.filter((c) => !c.module.optional && !state.completedLessons.includes(c.lesson.id)).slice(0, 3);

  const toggleUsed = (id: string) => {
    const used = state.usedInLife.includes(id) ? state.usedInLife.filter((x) => x !== id) : [...state.usedInLife, id];
    update({ ...state, usedInLife: used });
  };

  return (
    <div className="screen">
      <Header title={t(lang, 'canDoTitle')} lang={lang} onBack={() => go('/')} />
      <main className="content">
        <section className="card days-card">
          <span className="days-num" aria-hidden>
            <Icon name="sprout" size={28} /> {state.daysWithGerman}
          </span>
          <span>
            <strong>{t(lang, 'daysWithGerman')}</strong>
            <small className="muted">{t(lang, 'daysHint')}</small>
          </span>
        </section>

        <p className="muted">{t(lang, 'canDoSub')}</p>

        {reached.length === 0 ? (
          <p className="card">{t(lang, 'canDoNone')}</p>
        ) : (
          <>
            <p className="muted small">{t(lang, 'usedInLifeHint')}</p>
            <ul className="cando-list">
              {reached.map(({ canDo, lesson, module }) => {
                const used = state.usedInLife.includes(canDo.id);
                return (
                  <li key={canDo.id} className="cando-item">
                    <span className="cando-check" aria-hidden>
                      ✓
                    </span>
                    <span className="cando-text">
                      <De text={canDo.de} articles={false} className="cando-de" />
                      <small className="muted">
                        {canDo.tr[lang]}
                      </small>
                      {!used && <MissionBox mission={lesson.mission} lang={lang} slow={state.slowSpeech} compact />}
                      <button className={`chip${used ? ' on' : ''}`} aria-pressed={used} onClick={() => toggleUsed(canDo.id)}>
                        <Icon name="star" size={18} style={used ? { fill: 'currentColor' } : undefined} /> {t(lang, 'usedInLife')}
                      </button>
                    </span>
                    <SpeakButton text={canDo.de} lang={lang} slow={state.slowSpeech} />
                  </li>
                );
              })}
            </ul>
            <section className="card">
              <p className="muted">{t(lang, 'shareListHint')}</p>
              <ShareButton lang={lang} title={t(lang, 'canDoTitle')} getText={() => canDoShareText(state.completedLessons, lang)}>
                {t(lang, 'shareList')}
              </ShareButton>
            </section>
          </>
        )}

        {upcoming.length > 0 && (
          <>
            <h2 className="section-title">{t(lang, 'canDoUpcoming')}</h2>
            <ul className="cando-list">
              {upcoming.map(({ canDo, lesson, module }) => (
                <li key={canDo.id}>
                  <button className="cando-item upcoming" onClick={() => go(`/lesson/${lesson.id}`)}>
                    <span className="cando-check" aria-hidden>
                      <Icon name="target" size={18} />
                    </span>
                    <span className="cando-text">
                      <De text={canDo.de} articles={false} className="cando-de" />
                      <small className="muted">
                        {canDo.tr[lang]}
                      </small>
                    </span>
                    <Chevron />
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </main>
    </div>
  );
}
