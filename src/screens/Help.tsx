import { useState } from 'react';
import { help } from '../content';
import type { HelpPhrase, Lang } from '../content/types';
import { t } from '../i18n';
import { speak } from '../speech';
import { Header, SpeakButton, TabBar } from '../components';
import { Icon } from '../icons';

export function Help({ lang, slow, go, dueCount }: { lang: Lang; slow: boolean; go: (path: string) => void; dueCount: number }) {
  const [shown, setShown] = useState<HelpPhrase | null>(null);

  return (
    <div className="screen has-tabbar">
      <Header title={t(lang, 'help')} lang={lang} />
      <main className="content">
        <section className="card">
          <h2 className="with-icon"><Icon name="phone" /> {t(lang, 'emergencyNumbers')}</h2>
          <div className="numbers">
            {help.numbers.map((n) => (
              <a key={n.number} className="number" href={`tel:${n.number.replace(/\s/g, '')}`} aria-label={`${t(lang, 'call')} ${n.number}`}>
                <strong>{n.number}</strong>
                <small>{n.label[lang]}</small>
              </a>
            ))}
          </div>
        </section>

        {help.sections.map((s) => (
          <section key={s.id}>
            <h2 className="section-title with-icon">
              <Icon name={s.icon} size={18} /> {s.title[lang]}
            </h2>
            <div className="phrase-list">
              {s.phrases.map((p) => (
                <div key={p.id} className="phrase">
                  <button
                    className="phrase-main"
                    onClick={() => {
                      setShown(p);
                      speak(p.de, slow);
                    }}
                    title={t(lang, 'showBig')}
                  >
                    <span className="de" lang="de">{p.de}</span>
                    <small className="muted">{p.tr[lang]}</small>
                  </button>
                  <SpeakButton text={p.de} lang={lang} slow={slow} />
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>
      <TabBar active="help" lang={lang} go={go} badge={{ practice: dueCount }} />

      {shown && (
        <div className="fullscreen" onClick={() => setShown(null)} role="dialog" aria-modal="true">
          <div className="fullscreen-de" lang="de">{shown.de}</div>
          <div className="fullscreen-tr">{shown.tr[lang]}</div>
          <SpeakButton text={shown.de} lang={lang} large />
          <small className="muted">{t(lang, 'tapToClose')}</small>
        </div>
      )}
    </div>
  );
}
