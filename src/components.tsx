import type { ReactNode } from 'react';
import type { Lang } from './content/types';
import { t } from './i18n';
import { speak } from './speech';

export function Header({ title, onBack, lang, right }: { title: string; onBack?: () => void; lang: Lang; right?: ReactNode }) {
  return (
    <header className="topbar">
      {onBack ? (
        <button className="icon-btn" onClick={onBack} aria-label={t(lang, 'back')}>
          ←
        </button>
      ) : (
        <span className="icon-spacer" />
      )}
      <h1 className="topbar-title">{title}</h1>
      {right ?? <span className="icon-spacer" />}
    </header>
  );
}

export function SpeakButton({ text, lang, slow, large }: { text: string; lang: Lang; slow?: boolean; large?: boolean }) {
  return (
    <span className="speak-group">
      <button
        className={`speak-btn${large ? ' large' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          speak(text, slow);
        }}
        aria-label={t(lang, 'play')}
        title={t(lang, 'play')}
      >
        🔊
      </button>
      {large && (
        <button
          className="speak-btn slow"
          onClick={(e) => {
            e.stopPropagation();
            speak(text, true);
          }}
          aria-label={t(lang, 'playSlow')}
          title={t(lang, 'playSlow')}
        >
          🐢
        </button>
      )}
    </span>
  );
}

export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value * 100)}>
      <div className="progress-fill" style={{ width: `${Math.min(100, value * 100)}%` }} />
    </div>
  );
}
