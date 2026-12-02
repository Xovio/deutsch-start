import type { ReactNode } from 'react';
import type { Lang } from './content/types';
import { t, type StringKey } from './i18n';
import { speak } from './speech';
import { Icon } from './icons';

export function Header({ title, onBack, lang, right }: { title: string; onBack?: () => void; lang: Lang; right?: ReactNode }) {
  return (
    <header className="topbar">
      {onBack ? (
        <button className="icon-btn" onClick={onBack} aria-label={t(lang, 'back')}>
          <Icon name="arrow-left" className="flip" />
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
        <Icon name="volume-2" size={large ? 30 : 22} />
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
          <Icon name="snail" size={28} />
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

const ARTICLE = /^(der|die|das)\s/;

/**
 * German text, marked with lang="de" (screen readers, hyphenation) and with a leading
 * article colour-coded (der/die/das) so learners notice grammatical gender.
 */
export function De({ text, className, articles = true }: { text: string; className?: string; articles?: boolean }) {
  const m = articles ? text.match(ARTICLE) : null;
  return (
    <span lang="de" className={className}>
      {m ? (
        <>
          <span className={`art art-${m[1]}`}>{m[1]}</span>
          {text.slice(m[1].length)}
        </>
      ) : (
        text
      )}
    </span>
  );
}

export type Tab = 'learn' | 'practice' | 'help' | 'knowledge';

const TABS: { id: Tab; path: string; icon: string; label: StringKey }[] = [
  { id: 'learn', path: '/', icon: 'book-open', label: 'tabLearn' },
  { id: 'practice', path: '/ueben', icon: 'notebook-pen', label: 'tabPractice' },
  { id: 'help', path: '/help', icon: 'life-buoy', label: 'tabHelp' },
  { id: 'knowledge', path: '/wissen', icon: 'compass', label: 'tabKnowledge' },
];

/** Bottom navigation for the four top-level screens. Help is always one tap away. */
export function TabBar({ active, lang, go, badge }: { active: Tab; lang: Lang; go: (path: string) => void; badge?: Partial<Record<Tab, number>> }) {
  return (
    <nav className="tabbar" aria-label={t(lang, 'mainNav')}>
      <div className="tabbar-inner">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`tab${tab.id === active ? ' active' : ''}`}
            aria-current={tab.id === active ? 'page' : undefined}
            onClick={() => go(tab.path)}
          >
            <span className="tab-pill">
              <Icon name={tab.icon} size={22} />
            </span>
            {t(lang, tab.label)}
            {!!badge?.[tab.id] && <span className="dot">{badge[tab.id]}</span>}
          </button>
        ))}
      </div>
    </nav>
  );
}

/** One row that leads to another screen: icon tile, title, subtitle, optional count, chevron. */
export function NavRow({
  icon,
  title,
  sub,
  meta,
  count,
  onClick,
  disabled,
  titleLang,
}: {
  icon: string;
  title: ReactNode;
  sub?: ReactNode;
  meta?: ReactNode;
  count?: number;
  onClick: () => void;
  disabled?: boolean;
  titleLang?: string;
}) {
  return (
    <button className="nav-row" onClick={onClick} disabled={disabled}>
      <span className="module-icon">
        <Icon name={icon} />
      </span>
      <span className="module-text">
        <strong lang={titleLang}>{title}</strong>
        {sub && <small>{sub}</small>}
        {meta && <small>{meta}</small>}
      </span>
      {!!count && <span className="count">{count}</span>}
      {!disabled && <Chevron />}
    </button>
  );
}

export function Chevron() {
  return (
    <span className="chev">
      <Icon name="chevron-right" size={20} className="flip" />
    </span>
  );
}
