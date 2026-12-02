import type { Lang, Module } from '../content/types';
import { t } from '../i18n';
import { Header } from '../components';

/**
 * "Good to know" before the first lesson of a module (e.g. Sie/du in module 1).
 * On the module page it is folded away; learners who start from the home screen would never see it.
 */
export function ModuleIntro({ module, lang, onStart, onBack }: { module: Module; lang: Lang; onStart: () => void; onBack: () => void }) {
  return (
    <div className="screen">
      <Header title={module.title} lang={lang} onBack={onBack} />
      <main className="content">
        <section className="card info-card module-intro">
          <h2>
            💡 {t(lang, 'goodToKnow')}: {module.info.title[lang]}
          </h2>
          <div className="info-body">
            {module.info.paragraphs.map((p, i) => (
              <p key={i}>{p[lang]}</p>
            ))}
          </div>
        </section>
        <button className="btn primary block" onClick={onStart} autoFocus>
          {t(lang, 'continueBtn')} <span className="flip" aria-hidden>→</span>
        </button>
      </main>
    </div>
  );
}
