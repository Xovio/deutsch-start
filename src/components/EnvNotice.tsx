import { useState } from 'react';
import type { Lang } from '../content/types';
import { t } from '../i18n';
import { APP_URL, copyText, isInAppBrowser, storageWorks, useOfflineReady } from '../env';
import { Icon } from '../icons';

const DISMISS_KEY = 'deutsch-start-inapp-dismissed';

function wasDismissed(): boolean {
  try {
    return sessionStorage.getItem(DISMISS_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * Gentle hint when the app runs in a messenger's built-in browser or cannot save progress.
 * Calm wording, dismissible, never blocks learning.
 */
export function EnvNotice({ lang }: { lang: Lang }) {
  const [inApp] = useState(isInAppBrowser);
  const [canStore] = useState(storageWorks);
  const [hidden, setHidden] = useState(wasDismissed);
  const [copied, setCopied] = useState<boolean | null>(null);

  if (!canStore) {
    return (
      <p className="notice" role="status">
        <Icon name="hard-drive" size={20} />
        <span>{t(lang, 'noStorage')}</span>
      </p>
    );
  }
  if (!inApp || hidden) return null;

  return (
    <section className="notice notice-block" role="status">
      <strong className="with-icon">
        <Icon name="globe" size={20} /> {t(lang, 'inAppTitle')}
      </strong>
      <span>{t(lang, 'inAppText')}</span>
      <div className="row">
        <button className="btn primary" onClick={async () => setCopied(await copyText(APP_URL))}>
          <Icon name="link" size={18} /> {t(lang, 'copyLink')}
        </button>
        <button
          className="btn"
          onClick={() => {
            setHidden(true);
            try {
              sessionStorage.setItem(DISMISS_KEY, '1');
            } catch {
              // ignore
            }
          }}
        >
          {t(lang, 'gotIt')}
        </button>
      </div>
      {copied === true && <span className="small">✓ {t(lang, 'linkCopied')}</span>}
      {copied === false && (
        <span className="small">
          {t(lang, 'shareFailed')} <span className="select-all">{APP_URL}</span>
        </span>
      )}
    </section>
  );
}

/** Small confirmation that all files are cached – shown only once it is true. */
export function OfflineStatus({ lang }: { lang: Lang }) {
  const ready = useOfflineReady();
  if (!ready) return null;
  return (
    <p className="muted small center offline-ready">
      ✓ {t(lang, 'offlineReady')}
    </p>
  );
}
