import type { Lang } from '../content/types';
import { t } from '../i18n';
import { LANGUAGES } from '../languages';
import { Icon } from '../icons';

/** Before a language is chosen, every text is shown in all explanation languages, each with its own lang/dir. */
function AllLangs({ k }: { k: Parameters<typeof t>[1] }) {
  return (
    <>
      {LANGUAGES.map((l) => (
        <span key={l.code} lang={l.code} dir={l.dir} className="all-langs">
          {t(l.code, k)}
        </span>
      ))}
    </>
  );
}

export function Onboarding({ onChoose }: { onChoose: (lang: Lang) => void }) {
  return (
    <div className="screen onboarding">
      <img src="./icon.svg" alt="" className="logo" />
      <h1>Deutsch Start</h1>
      <p className="muted">
        <AllLangs k="tagline" />
      </p>
      <h2>
        <AllLangs k="chooseLanguage" />
      </h2>
      <div className="lang-choice">
        {LANGUAGES.map((l) => (
          <button key={l.code} lang={l.code} dir={l.dir} className="btn big-choice" onClick={() => onChoose(l.code)}>
            {l.name}
          </button>
        ))}
      </div>
      <p className="trust">
        <Icon name="lock" size={20} />
        <span>
          <AllLangs k="privacy" />
        </span>
      </p>
    </div>
  );
}
