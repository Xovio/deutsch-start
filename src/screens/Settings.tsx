import { useEffect, useRef, useState } from 'react';
import type { Lang } from '../content/types';
import { t } from '../i18n';
import { defaultState, exportState, parseState, type AppState } from '../storage';
import { Header } from '../components';
import { OfflineStatus } from '../components/EnvNotice';
import { APP_URL, shareApp } from '../env';
import { loadAudioManifest, type Speaker } from '../speech';
import { LANGUAGES } from '../languages';
import { Icon } from '../icons';

interface Props {
  state: AppState;
  lang: Lang;
  update: (s: AppState) => void;
  go: (path: string) => void;
}

export function Settings({ state, lang, update, go }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [shareMsg, setShareMsg] = useState<'copied' | 'failed' | null>(null);
  const [speakers, setSpeakers] = useState<Speaker[]>([]);
  useEffect(() => {
    void loadAudioManifest().then((m) => setSpeakers(Object.values(m.speakers)));
  }, []);

  const onImport = async (file: File) => {
    try {
      const parsed = parseState(JSON.parse(await file.text()));
      if (!parsed) throw new Error('invalid');
      update(parsed);
      setMsg(t(parsed.lang ?? lang, 'importOk'));
    } catch {
      setMsg(t(lang, 'importFail'));
    }
  };

  return (
    <div className="screen">
      <Header title={t(lang, 'settings')} lang={lang} onBack={() => go('/')} />
      <main className="content">
        <section className="card">
          <h2>{t(lang, 'language')}</h2>
          <div className="segmented">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                lang={l.code}
                dir={l.dir}
                className={state.lang === l.code ? 'active' : ''}
                onClick={() => update({ ...state, lang: l.code })}
              >
                {l.name}
              </button>
            ))}
          </div>
        </section>

        <section className="card">
          <h2>{t(lang, 'theme')}</h2>
          <div className="segmented">
            {(
              [
                ['system', 'smartphone', 'themeSystem'],
                ['light', 'sun', 'themeLight'],
                ['dark', 'moon', 'themeDark'],
              ] as const
            ).map(([value, icon, key]) => (
              <button key={value} className={state.theme === value ? 'active' : ''} onClick={() => update({ ...state, theme: value })}>
                <Icon name={icon} size={18} /> {t(lang, key)}
              </button>
            ))}
          </div>
        </section>

        <section className="card">
          <h2>{t(lang, 'speechRate')}</h2>
          <div className="segmented">
            <button className={!state.slowSpeech ? 'active' : ''} onClick={() => update({ ...state, slowSpeech: false })}>
              {t(lang, 'normal')}
            </button>
            <button className={state.slowSpeech ? 'active' : ''} onClick={() => update({ ...state, slowSpeech: true })}>
              <Icon name="snail" size={18} /> {t(lang, 'slow')}
            </button>
          </div>
        </section>

        <section className="card">
          <h2 className="with-icon"><Icon name="calendar" /> {t(lang, 'planTitle')}</h2>
          <p className="muted">{t(lang, 'planIntro')}</p>
          <button className="btn" onClick={() => go('/plan')}>
            {t(lang, state.plan ? 'planTitle' : 'planPromptBtn')}
          </button>
        </section>

        <section className="card">
          <h2>{t(lang, 'backup')}</h2>
          <p className="muted">{t(lang, 'backupHint')}</p>
          <div className="row">
            <button className="btn" onClick={() => exportState(state)}>
              ⬇️ {t(lang, 'exportBtn')}
            </button>
            <button className="btn" onClick={() => fileRef.current?.click()}>
              ⬆️ {t(lang, 'importBtn')}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              hidden
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) onImport(f);
                e.target.value = '';
              }}
            />
          </div>
          {msg && <p className="small">{msg}</p>}
        </section>

        <section className="card">
          <h2>{t(lang, 'shareApp')}</h2>
          <p className="muted">{t(lang, 'shareAppHint')}</p>
          <button
            className="btn"
            onClick={async () => {
              const r = await shareApp(t(lang, 'appName'), t(lang, 'shareAppText'));
              setShareMsg(r === 'shared' ? null : r);
            }}
          >
            <Icon name="share-2" size={20} /> {t(lang, 'shareApp')}
          </button>
          {shareMsg === 'copied' && <p className="small">✓ {t(lang, 'linkCopied')}</p>}
          {shareMsg === 'failed' && (
            <p className="small">
              {t(lang, 'shareFailed')} <span className="select-all">{APP_URL}</span>
            </p>
          )}
        </section>

        <section className="card">
          <h2 className="with-icon"><Icon name="message-circle" /> {t(lang, 'fbTitle')}</h2>
          <p className="muted">{t(lang, 'fbSettingsHint')}</p>
          <button className="btn" onClick={() => go('/feedback')}>
            {t(lang, 'fbOpen')}
          </button>
        </section>

        {speakers.length > 0 && (
          <section className="card">
            <h2 className="with-icon"><Icon name="mic" /> {t(lang, 'audioCredits')}</h2>
            <p className="muted">{t(lang, 'audioCreditsHint')}</p>
            <ul className="credits">
              {speakers.map((sp) => (
                <li key={sp.name}>
                  <strong>{sp.name}</strong>
                  {sp.synthetic && <> ({t(lang, 'audioSynthetic')})</>} – {sp.by}, {sp.license}
                  {sp.source && (
                    <>
                      {' · '}
                      <a href={sp.source} target="_blank" rel="noopener noreferrer">
                        {t(lang, 'audioSource')}
                      </a>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="card">
          <button
            className="btn danger"
            onClick={() => {
              if (confirm(t(lang, 'resetConfirm'))) update({ ...defaultState(), lang: state.lang });
            }}
          >
            {t(lang, 'reset')}
          </button>
        </section>

        <p className="trust">
          <Icon name="lock" size={20} />
          <span>{t(lang, 'privacy')}</span>
        </p>
        <p className="muted small center">{t(lang, 'about')}</p>
        <OfflineStatus lang={lang} />
      </main>
    </div>
  );
}
