import { useState } from 'react';
import { dtz } from '../content';
import type { HelpPhrase, Lang } from '../content/types';
import { t } from '../i18n';
import { speak } from '../speech';
import { Header, SpeakButton } from '../components';
import { Icon } from '../icons';

/**
 * DTZ exam (A2–B1): what the exam looks like, where to practise each part in the app,
 * phrases for the oral exam and links to full free A1–B1 courses (we link, we don't duplicate).
 */
export function Dtz({ lang, slow, go }: { lang: Lang; slow: boolean; go: (path: string) => void }) {
  const [shown, setShown] = useState<HelpPhrase | null>(null);

  return (
    <div className="screen">
      <Header title={t(lang, 'dtzTitle')} lang={lang} onBack={() => go('/ueben')} />
      <main className="content">
        <p className="module-sub">{dtz.intro[lang]}</p>

        <h2 className="section-title">{t(lang, 'dtzParts')}</h2>
        {dtz.parts.map((p) => (
          <section key={p.id} className="card dtz-part">
            <h3 className="with-icon">
              <Icon name={p.icon} style={{ color: 'var(--primary)' }} /> {p.title[lang]}
            </h3>
            <p>{p.text[lang]}</p>
            {p.practice && (
              <button className="btn" onClick={() => go(p.practice!)}>
                {t(lang, 'dtzPractice')}
              </button>
            )}
          </section>
        ))}

        <h2 className="section-title">{t(lang, 'dtzPhrases')}</h2>
        <p className="muted small">{t(lang, 'dtzPhrasesHint')}</p>
        {dtz.phraseGroups.map((g) => (
          <section key={g.id}>
            <h3 className="dtz-group with-icon">
              <Icon name={g.icon} style={{ color: 'var(--primary)' }} /> {g.title[lang]}
            </h3>
            <div className="phrase-list">
              {g.phrases.map((p) => (
                <div key={p.id} className="phrase">
                  <button
                    className="phrase-main"
                    onClick={() => {
                      setShown(p);
                      speak(p.de, slow);
                    }}
                    title={t(lang, 'showBig')}
                  >
                    <span className="de" lang="de">
                      {p.de}
                    </span>
                    <small className="muted">{p.tr[lang]}</small>
                  </button>
                  <SpeakButton text={p.de} lang={lang} slow={slow} />
                </div>
              ))}
            </div>
          </section>
        ))}

        <h2 className="section-title">{t(lang, 'dtzLinks')}</h2>
        <p className="muted small">{t(lang, 'dtzLinksHint')}</p>
        {dtz.links.map((l) => (
          <a key={l.id} className="card dtz-link" href={l.url} target="_blank" rel="noopener noreferrer">
            <strong className="with-icon">{l.name} <Icon name="external-link" size={16} /></strong>
            <span className="muted small">{l.text[lang]}</span>
          </a>
        ))}

        <p className="muted small">
          {dtz.note[lang]} {t(lang, 'asOf')} {dtz.asOf}.
        </p>
      </main>

      {shown && (
        <div className="fullscreen" onClick={() => setShown(null)} role="dialog" aria-modal="true">
          <div className="fullscreen-de" lang="de">
            {shown.de}
          </div>
          <div className="fullscreen-tr">{shown.tr[lang]}</div>
          <SpeakButton text={shown.de} lang={lang} large />
          <small className="muted">{t(lang, 'tapToClose')}</small>
        </div>
      )}
    </div>
  );
}
