import { useState } from 'react';
import type { Lang } from '../content/types';
import { t } from '../i18n';
import type { AppState, StudyPlan } from '../storage';
import { Header } from '../components';
import { exportIcs, planContent, planSentence, weekdayName, weekdayOrder } from '../plan';
import { Icon } from '../icons';

interface Props {
  state: AppState;
  lang: Lang;
  update: (s: AppState) => void;
  go: (path: string) => void;
}

const EMPTY: StudyPlan = { anchor: '', custom: '', days: [1, 2, 3, 4, 5], time: '' };

/**
 * Optional if-then plan ("When I …, I do 5 minutes of German"), stored only on the device.
 * The reminder is a calendar file for the learner's own calendar – no push, no server.
 */
export function Plan({ state, lang, update, go }: Props) {
  const [draft, setDraft] = useState<StudyPlan>(state.plan ?? EMPTY);
  const [saved, setSaved] = useState(false);
  const set = (p: Partial<StudyPlan>) => {
    setDraft({ ...draft, ...p });
    setSaved(false);
  };
  const valid = draft.anchor !== '' && (draft.anchor !== 'custom' || draft.custom.trim() !== '');
  const current = state.plan;
  // The calendar file is built from the saved plan, not from unsaved edits.
  const canRemind = !!current && current.time !== '' && current.days.length > 0;

  return (
    <div className="screen">
      <Header title={t(lang, 'planTitle')} lang={lang} onBack={() => go('/')} />
      <main className="content">
        <h2>{t(lang, 'planQuestion')}</h2>
        <p className="muted">{t(lang, 'planIntro')}</p>

        <fieldset className="card plan-field">
          <legend>{t(lang, 'planWhen')}</legend>
          <div className="plan-anchors">
            {planContent.anchors.map((a) => (
              <button
                key={a.id}
                className={`plan-anchor${draft.anchor === a.id ? ' on' : ''}`}
                aria-pressed={draft.anchor === a.id}
                onClick={() => set({ anchor: a.id })}
              >
                <Icon name={a.icon} style={{ color: 'var(--primary)' }} /> {a.text[lang]}
              </button>
            ))}
            <button
              className={`plan-anchor${draft.anchor === 'custom' ? ' on' : ''}`}
              aria-pressed={draft.anchor === 'custom'}
              onClick={() => set({ anchor: 'custom' })}
            >
              <Icon name="pencil" style={{ color: 'var(--primary)' }} /> {t(lang, 'planCustom')}
            </button>
          </div>
          {draft.anchor === 'custom' && (
            <input
              className="plan-input"
              type="text"
              maxLength={120}
              value={draft.custom}
              placeholder={t(lang, 'planCustomPlaceholder')}
              aria-label={t(lang, 'planCustom')}
              onChange={(e) => set({ custom: e.target.value })}
            />
          )}
          <p className="plan-then">{planContent.action[lang]}</p>
        </fieldset>

        <fieldset className="card plan-field">
          <legend>{t(lang, 'planDays')}</legend>
          <div className="plan-days">
            {weekdayOrder().map((d) => {
              const on = draft.days.includes(d);
              return (
                <button
                  key={d}
                  className={`chip${on ? ' on' : ''}`}
                  aria-pressed={on}
                  aria-label={weekdayName(d, lang, 'long')}
                  onClick={() => set({ days: on ? draft.days.filter((x) => x !== d) : [...draft.days, d].sort() })}
                >
                  {weekdayName(d, lang)}
                </button>
              );
            })}
          </div>
          <label className="plan-time">
            <span>{t(lang, 'planTime')}</span>
            <input className="plan-input" type="time" aria-label={t(lang, 'planTime')} value={draft.time} onChange={(e) => set({ time: e.target.value })} />
          </label>
        </fieldset>

        <button
          className="btn primary"
          disabled={!valid}
          onClick={() => {
            update({ ...state, plan: draft, planPromptDismissed: true });
            setSaved(true);
          }}
        >
          {t(lang, 'planSave')}
        </button>
        {saved && current && (
          <p className="plan-summary" role="status">
            ✓ {t(lang, 'planSaved')}
            <br />
            <strong>{planSentence(current, lang)}</strong>
          </p>
        )}

        {current && (
          <section className="card">
            <h2 className="with-icon"><Icon name="calendar" /> {t(lang, 'planCalendar')}</h2>
            <p className="muted">{t(lang, 'planCalendarHint')}</p>
            {canRemind ? (
              <button className="btn" onClick={() => exportIcs(current, lang)}>
                <Icon name="calendar" size={20} /> {t(lang, 'planCalendar')}
              </button>
            ) : (
              <p className="small">{t(lang, 'planNeedTime')}</p>
            )}
          </section>
        )}

        {current && (
          <button
            className="btn danger"
            onClick={() => {
              update({ ...state, plan: null });
              setDraft(EMPTY);
              setSaved(false);
            }}
          >
            {t(lang, 'planDelete')}
          </button>
        )}
      </main>
    </div>
  );
}
