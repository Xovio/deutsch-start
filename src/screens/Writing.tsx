import { useEffect, useMemo, useState } from 'react';
import { writingTasks } from '../content';
import type { Lang, WritingOption, WritingTask } from '../content/types';
import { t } from '../i18n';
import { Header, SpeakButton, Chevron } from '../components';
import { ShareButton } from '../components/ShareButton';
import { Icon } from '../icons';

export function WritingList({ lang, go }: { lang: Lang; go: (p: string) => void }) {
  return (
    <div className="screen">
      <Header title={t(lang, 'writingTitle')} lang={lang} onBack={() => go('/ueben')} />
      <main className="content">
        <p className="module-sub">{t(lang, 'writingIntro')}</p>
        <div className="lesson-list">
          {writingTasks.map((task) => (
            <button key={task.id} className="lesson-card" onClick={() => go(`/schreiben/${task.id}`)}>
              <span className="module-icon"><Icon name={task.icon} /></span>
              <span className="module-text">
                <span>
                  <span className="level-tag" title={`${t(lang, 'levelLabel')} ${task.level}`}>
                    {task.level}
                  </span>
                </span>
                <strong>{task.title[lang]}</strong>
              </span>
              <Chevron />
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}

function shuffled<T>(xs: T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Text of the finished email: subject line, then the chosen parts. */
function emailText(task: WritingTask): string {
  const parts = task.steps.map((s) => s.options.find((o) => o.ok)!.de);
  return `Betreff: ${task.subject}\n\n${parts.join('\n\n')}`;
}

/**
 * DTZ-style short email, built step by step (greeting, reason, request, closing).
 * Wrong choices are explained and can simply be changed – no score, no penalty.
 */
export function WritingTaskView({ task, lang, slow, go, onDone }: { task: WritingTask; lang: Lang; slow: boolean; go: (p: string) => void; onDone: () => void }) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<WritingOption | null>(null);
  const options = useMemo(() => task.steps.map((s) => shuffled(s.options)), [task]);
  const done = step >= task.steps.length;
  const chosenSoFar = task.steps.slice(0, step).map((s) => s.options.find((o) => o.ok)!.de);

  // Finishing a task counts as a day with German (once per task run).
  useEffect(() => {
    if (done) onDone();
  }, [done]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="screen">
      <Header title={task.title[lang]} lang={lang} onBack={() => go('/schreiben')} />
      <main className="content">
        <section className="card">
          <span className="muted small">{t(lang, 'writingSituation')}</span>
          <p>{task.situation[lang]}</p>
        </section>

        <div className="email-draft" lang="de">
          <div className="email-subject">
            <span className="muted small" lang={lang}>{t(lang, 'writingSubject')}:</span> {task.subject}
          </div>
          {chosenSoFar.map((text, i) => (
            <p key={i} className="email-line">
              {text}
            </p>
          ))}
          {!done && <p className="email-line placeholder">…</p>}
        </div>

        {!done ? (
          <section className="card">
            <span className="muted small">
              {t(lang, 'letterStep')} {step + 1}/{task.steps.length}: {task.steps[step].label[lang]}
            </span>
            <p>
              <strong>{t(lang, 'writingChoose')}</strong>
            </p>
            <div className="options">
              {options[step].map((o) => {
                const state = picked === o ? (o.ok ? ' correct' : ' wrong') : '';
                return (
                  <button
                    key={o.de}
                    lang="de"
                    className={`option writing-option${state}`}
                    onClick={() => setPicked(o)}
                    aria-pressed={picked === o}
                  >
                    {o.de}
                  </button>
                );
              })}
            </div>
            {picked && (
              <div className={`feedback ${picked.ok ? 'ok' : 'bad'}`} role="status">
                <p>
                  {picked.ok ? '✓ ' : ''}
                  {picked.why[lang]}
                </p>
                {picked.ok ? (
                  <button
                    className="btn primary"
                    onClick={() => {
                      setPicked(null);
                      setStep(step + 1);
                    }}
                  >
                    {t(lang, 'next')} <Icon name="arrow-right" className="flip" size={20} />
                  </button>
                ) : (
                  <p className="small">{t(lang, 'tryOther')}</p>
                )}
              </div>
            )}
          </section>
        ) : (
          <section className="card">
            <h2 className="with-icon"><Icon name="mail" /> {t(lang, 'writingDone')}</h2>
            <p className="muted">{t(lang, 'writingDoneHint')}</p>
            <div className="row">
              <SpeakButton text={chosenSoFar.join(' ')} lang={lang} slow={slow} />
            </div>
            <ShareButton lang={lang} title={task.subject} getText={() => emailText(task)}>
              {t(lang, 'writingCopy')}
            </ShareButton>
            <div className="row">
              <button className="btn primary" onClick={() => go('/schreiben')}>
                {t(lang, 'toOverview')}
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
