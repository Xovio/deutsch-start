import { useState, type ReactNode } from 'react';
import type { Lang } from '../content/types';
import { t } from '../i18n';
import { shareText, type ShareResult } from '../env';
import { Icon } from '../icons';

interface Props {
  lang: Lang;
  title: string;
  /** Built on click, so it always reflects the current progress. */
  getText: () => string;
  children: ReactNode;
}

/** Share button with copy fallback; if even copying fails, shows the text for manual selection. */
export function ShareButton({ lang, title, getText, children }: Props) {
  const [result, setResult] = useState<Exclude<ShareResult, 'shared'> | null>(null);
  const [text, setText] = useState('');
  return (
    <div className="share-block">
      <button
        className="btn"
        onClick={async () => {
          const value = getText();
          setText(value);
          const r = await shareText(title, value);
          setResult(r === 'shared' ? null : r);
        }}
      >
        <Icon name="share-2" size={20} /> {children}
      </button>
      {result === 'copied' && <p className="small">✓ {t(lang, 'textCopied')}</p>}
      {result === 'failed' && (
        <>
          <p className="small">{t(lang, 'shareFailedText')}</p>
          <textarea className="share-fallback" readOnly value={text} rows={8} onFocus={(e) => e.currentTarget.select()} />
        </>
      )}
    </div>
  );
}
