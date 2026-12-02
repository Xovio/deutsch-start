import { useState } from 'react';
import { letterContent } from '../content';
import type { Lang, Letter } from '../content/types';
import { t } from '../i18n';
import { De, Header, SpeakButton, Chevron } from '../components';
import { langInfo } from '../languages';
import { Icon } from '../icons';

function asOfLabel(asOf: string, lang: Lang): string {
  const [y, m] = asOf.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString(langInfo(lang).locale, { month: 'long', year: 'numeric' });
}

export function LettersList({ lang, go }: { lang: Lang; go: (p: string) => void }) {
  return (
    <div className="screen">
      <Header title={t(lang, 'lettersTitle')} lang={lang} onBack={() => go('/ueben')} />
      <main className="content">
        <p className="module-sub">{t(lang, 'lettersIntro')}</p>
        <div className="lesson-list">
          {letterContent.letters.map((l) => (
            <button key={l.id} className="lesson-card" onClick={() => go(`/briefe/${l.id}`)}>
              <span className="module-icon"><Icon name={l.icon} /></span>
              <span className="module-text">
                <strong>{l.title[lang]}</strong>
                <small className="muted">{l.summary[lang]}</small>
              </span>
              <Chevron />
            </button>
          ))}
        </div>
        <p className="muted small">
          {t(lang, 'disclaimer')} {t(lang, 'asOf')} {asOfLabel(letterContent.asOf, lang)}.
        </p>
      </main>
    </div>
  );
}

/**
 * One sample letter, explained part by part. The whole letter stays visible with the current
 * part highlighted, so the learner can map the explanation onto a real letter of their own.
 */
export function LetterView({ letter, lang, slow, go }: { letter: Letter; lang: Lang; slow: boolean; go: (p: string) => void }) {
  const [step, setStep] = useState(0);
  const total = letter.parts.length;
  const done = step >= total;
  const part = letter.parts[step];

  return (
    <div className="screen">
      <Header title={letter.title[lang]} lang={lang} onBack={() => go('/briefe')} />
      <main className="content">
        <p className="muted small">{t(lang, 'letterSample')}</p>

        <div className="letter-paper" lang="de">
          {letter.parts.map((p, i) => (
            <button
              key={p.id}
              className={`letter-part${i === step ? ' current' : ''}${i < step ? ' seen' : ''}`}
              onClick={() => setStep(i)}
              aria-current={i === step ? 'step' : undefined}
            >
              <span className="letter-num" aria-hidden>
                {i + 1}
              </span>
              <span className="letter-text">{p.de}</span>
            </button>
          ))}
        </div>

        {!done ? (
          <section className="card letter-explain" aria-live="polite">
            <span className="muted small">
              {t(lang, 'letterStep')} {step + 1}/{total}
            </span>
            <h2>{part.label[lang]}</h2>
            <p>{part.explain[lang]}</p>
            {part.words.length > 0 && (
              <ul className="letter-words">
                {part.words.map((w) => (
                  <li key={w.de}>
                    <De text={w.de} className="cando-de" /> <span className="muted">— {w.tr[lang]}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="row">
              {step > 0 && (
                <button className="btn" onClick={() => setStep(step - 1)}>
                  <Icon name="arrow-left" className="flip" size={20} /> {t(lang, 'back')}
                </button>
              )}
              <button className="btn primary" onClick={() => setStep(step + 1)}>
                {t(lang, 'next')} <Icon name="arrow-right" className="flip" size={20} />
              </button>
            </div>
          </section>
        ) : (
          <>
            <section className="card">
              <h2 className="with-icon"><Icon name="clipboard-check" /> {t(lang, 'whatToDo')}</h2>
              <ol className="letter-todo">
                {letter.todo.map((x, i) => (
                  <li key={i}>{x[lang]}</li>
                ))}
              </ol>
            </section>
            <section className="card">
              <h2 className="with-icon"><Icon name="message-circle" /> {t(lang, 'letterPhrases')}</h2>
              <ul className="cando-list">
                {letter.phrases.map((p) => (
                  <li key={p.de} className="cando-item">
                    <span className="cando-text">
                      <De text={p.de} className="cando-de" />
                      <small className="muted">{p.tr[lang]}</small>
                    </span>
                    <SpeakButton text={p.de} lang={lang} slow={slow} />
                  </li>
                ))}
              </ul>
            </section>
            <p className="trust">
              <Icon name="handshake" />
              <span>{t(lang, 'lettersHelp')}</span>
            </p>
            <div className="row">
              <button className="btn" onClick={() => setStep(0)}>
                <Icon name="rotate-ccw" size={18} /> {t(lang, 'letterRestart')}
              </button>
              <button className="btn primary" onClick={() => go('/briefe')}>
                {t(lang, 'toOverview')}
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
