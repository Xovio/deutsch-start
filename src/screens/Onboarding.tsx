import type { Lang } from '../content/types';
import { t } from '../i18n';

const options: { lang: Lang; label: string }[] = [
  { lang: 'uk', label: 'Українська' },
  { lang: 'en', label: 'English' },
];

export function Onboarding({ onChoose }: { onChoose: (lang: Lang) => void }) {
  return (
    <div className="screen onboarding">
      <img src="./icon.svg" alt="" className="logo" />
      <h1>Deutsch Start</h1>
      <p className="muted">
        {t('uk', 'tagline')}
        <br />
        {t('en', 'tagline')}
      </p>
      <h2>
        {t('uk', 'chooseLanguage')} / {t('en', 'chooseLanguage')}
      </h2>
      <div className="lang-choice">
        {options.map((o) => (
          <button key={o.lang} className="btn big-choice" onClick={() => onChoose(o.lang)}>
            {o.label}
          </button>
        ))}
      </div>
      <p className="trust">
        <span aria-hidden>🔒</span>
        <span>
          {t('uk', 'privacy')}
          <br />
          {t('en', 'privacy')}
        </span>
      </p>
    </div>
  );
}
