import { useState } from 'react';
import type { Lang } from '../content/types';
import { t, type StringKey } from '../i18n';
import type { AppState } from '../storage';
import { Header } from '../components';
import { ShareButton } from '../components/ShareButton';
import { Icon } from '../icons';

interface Props {
  state: AppState;
  lang: Lang;
  go: (path: string) => void;
}

const EASE: StringKey[] = ['fbEaseEasy', 'fbEaseOk', 'fbEaseHard'];
const HELPS: StringKey[] = ['fbHelpLessons', 'fbHelpSpeak', 'fbHelpReview', 'fbHelpHelp', 'fbHelpKnowledge', 'fbHelpLetters', 'fbHelpArticles'];

/** Chosen options in the learner's language, with English in brackets for the developer. */
const both = (lang: Lang, key: StringKey) => (lang === 'en' ? t('en', key) : `${t(lang, key)} (${t('en', key)})`);

/**
 * Co-design feedback without a server: a few optional questions, turned into a text
 * the learner sees in full and sends themselves (share sheet / copy). Nothing is stored.
 */
export function Feedback({ state, lang, go }: Props) {
  const [ease, setEase] = useState<StringKey | null>(null);
  const [helps, setHelps] = useState<StringKey[]>([]);
  const [text, setText] = useState('');
  const [withInfo, setWithInfo] = useState(false);

  const toggle = (k: StringKey) => setHelps(helps.includes(k) ? helps.filter((x) => x !== k) : [...helps, k]);

  const message = () => {
    const lines = [`Deutsch Start – ${t(lang, 'fbTitle')}`];
    if (ease) lines.push(`\n${t(lang, 'fbEaseQ')}\n→ ${both(lang, ease)}`);
    if (helps.length) lines.push(`\n${t(lang, 'fbHelpQ')}\n${helps.map((k) => `→ ${both(lang, k)}`).join('\n')}`);
    if (text.trim()) lines.push(`\n${t(lang, 'fbTextQ')}\n${text.trim()}`);
    if (withInfo) lines.push(`\n[${lang} · ${t('en', 'lessons').toLowerCase()}: ${state.completedLessons.length} · days: ${state.daysWithGerman}]`);
    return lines.join('\n');
  };
  const empty = !ease && helps.length === 0 && !text.trim();

  return (
    <div className="screen">
      <Header title={t(lang, 'fbTitle')} lang={lang} onBack={() => (history.length > 1 ? history.back() : go('/'))} />
      <main className="content">
        <p className="muted">{t(lang, 'fbIntro')}</p>

        <section className="card">
          <h2>{t(lang, 'fbEaseQ')}</h2>
          <div className="chip-row">
            {EASE.map((k) => (
              <button key={k} className={`chip${ease === k ? ' on' : ''}`} aria-pressed={ease === k} onClick={() => setEase(ease === k ? null : k)}>
                {t(lang, k)}
              </button>
            ))}
          </div>
        </section>

        <section className="card">
          <h2>{t(lang, 'fbHelpQ')}</h2>
          <div className="chip-row">
            {HELPS.map((k) => (
              <button key={k} className={`chip${helps.includes(k) ? ' on' : ''}`} aria-pressed={helps.includes(k)} onClick={() => toggle(k)}>
                {t(lang, k)}
              </button>
            ))}
          </div>
        </section>

        <section className="card">
          <label htmlFor="fb-text">
            <h2>{t(lang, 'fbTextQ')}</h2>
          </label>
          <p className="muted small">{t(lang, 'fbTextHint')}</p>
          <textarea id="fb-text" className="fb-text" rows={5} value={text} onChange={(e) => setText(e.target.value)} />
        </section>

        <section className="card">
          <label className="fb-check">
            <input type="checkbox" checked={withInfo} onChange={(e) => setWithInfo(e.target.checked)} />
            <span>{t(lang, 'fbWithInfo')}</span>
          </label>
          {!empty && (
            <>
              <p className="muted small">{t(lang, 'fbPreview')}</p>
              <pre className="fb-preview">{message()}</pre>
            </>
          )}
          {empty ? (
            <p className="muted small">{t(lang, 'fbEmpty')}</p>
          ) : (
            <ShareButton lang={lang} title={`Deutsch Start – ${t(lang, 'fbTitle')}`} getText={message}>
              {t(lang, 'fbSend')}
            </ShareButton>
          )}
        </section>

        <p className="trust">
          <Icon name="lock" size={20} />
          <span>{t(lang, 'fbPrivacy')}</span>
        </p>
      </main>
    </div>
  );
}
