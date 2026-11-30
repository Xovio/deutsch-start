import { useEffect, useMemo, useState } from 'react';
import type { Item, Lang } from '../content/types';
import { quiz, randomKind, type Exercise } from '../exercises';
import { t } from '../i18n';
import { speak, speechAvailable } from '../speech';
import { ProgressBar, SpeakButton } from '../components';

export interface SessionResult {
  /** item id → answered correctly on the first try */
  firstTry: Record<string, boolean>;
}

interface Props {
  lang: Lang;
  slow: boolean;
  initialQueue: Exercise[];
  pool: Item[];
  finishText: string;
  onFinish: (result: SessionResult) => void;
  onQuit: () => void;
}

export function Session({ lang, slow, initialQueue, pool, finishText, onFinish, onQuit }: Props) {
  const [queue, setQueue] = useState(initialQueue);
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [firstTry, setFirstTry] = useState<Record<string, boolean>>({});
  const [done, setDone] = useState(false);
  const canListen = useMemo(() => speechAvailable(), []);

  const ex = queue[pos];

  // Auto-play German audio where the German text is the prompt.
  useEffect(() => {
    if (!ex || done) return;
    if (ex.kind === 'intro' || ex.kind === 'mc-de' || ex.kind === 'listen') speak(ex.item.de, slow);
  }, [pos, done]); // eslint-disable-line react-hooks/exhaustive-deps

  if (done) {
    const total = Object.keys(firstTry).length;
    const correct = Object.values(firstTry).filter(Boolean).length;
    return (
      <div className="screen session">
        <div className="finish">
          <div className="finish-emoji">🎉</div>
          <h2>{t(lang, 'finishedTitle')}</h2>
          {total > 0 && (
            <p className="finish-score">
              {t(lang, 'score')}: <strong>{correct} / {total}</strong>
            </p>
          )}
          <p>{finishText}</p>
          <button className="btn primary" onClick={() => onFinish({ firstTry })}>
            {t(lang, 'toOverview')}
          </button>
        </div>
      </div>
    );
  }

  const next = () => {
    setPicked(null);
    if (pos + 1 >= queue.length) setDone(true);
    else setPos(pos + 1);
  };

  const choose = (option: Item) => {
    if (picked || ex.kind === 'intro') return;
    setPicked(option.id);
    const ok = option.id === ex.item.id;
    if (!(ex.item.id in firstTry)) setFirstTry({ ...firstTry, [ex.item.id]: ok });
    if (ex.kind !== 'listen' && ex.kind !== 'mc-de') speak(ex.item.de, slow);
    if (!ok) {
      // Ask again later in a different way.
      setQueue([...queue, quiz(ex.item, pool, lang, randomKind(canListen, ex.kind))]);
    }
  };

  const answered = picked !== null;
  const wasCorrect = answered && picked === ex.item.id;

  return (
    <div className="screen session">
      <div className="session-top">
        <button className="icon-btn" onClick={onQuit} aria-label={t(lang, 'quit')}>
          ✕
        </button>
        <ProgressBar value={pos / queue.length} />
      </div>

      <div className="session-body">
        {ex.kind === 'intro' && (
          <div className="card intro-card">
            <span className="badge">{t(lang, 'newWord')}</span>
            <div className="de big">{ex.item.de}</div>
            <SpeakButton text={ex.item.de} lang={lang} large />
            <div className="tr">{ex.item.tr[lang]}</div>
            {ex.item.note && <p className="note">💡 {ex.item.note[lang]}</p>}
          </div>
        )}

        {ex.kind !== 'intro' && (
          <>
            <p className="prompt-label">
              {ex.kind === 'mc-de' && t(lang, 'whatMeans')}
              {ex.kind === 'mc-tr' && t(lang, 'howSay')}
              {ex.kind === 'listen' && t(lang, 'listenChoose')}
            </p>
            <div className="card prompt-card">
              {ex.kind === 'mc-de' && (
                <>
                  <div className="de big">{ex.item.de}</div>
                  <SpeakButton text={ex.item.de} lang={lang} />
                </>
              )}
              {ex.kind === 'mc-tr' && <div className="tr big">{ex.item.tr[lang]}</div>}
              {ex.kind === 'listen' && <SpeakButton text={ex.item.de} lang={lang} large />}
            </div>
            <div className="options">
              {ex.options.map((o) => {
                let cls = 'option';
                if (answered && o.id === ex.item.id) cls += ' correct';
                else if (answered && o.id === picked) cls += ' wrong';
                return (
                  <button key={o.id} className={cls} onClick={() => choose(o)} disabled={answered}>
                    {ex.kind === 'mc-de' ? o.tr[lang] : o.de}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      {(ex.kind === 'intro' || answered) && (
        <div className={`feedback ${ex.kind === 'intro' ? '' : wasCorrect ? 'ok' : 'bad'}`}>
          {ex.kind !== 'intro' && (
            <div className="feedback-text">
              <strong>{wasCorrect ? t(lang, 'correct') : t(lang, 'wrong')}</strong>
              {!wasCorrect && (
                <div>
                  {ex.item.de} — {ex.item.tr[lang]}
                </div>
              )}
              {ex.item.note && <div className="note">💡 {ex.item.note[lang]}</div>}
            </div>
          )}
          <button className="btn primary" onClick={next} autoFocus>
            {t(lang, 'next')}
          </button>
        </div>
      )}
    </div>
  );
}
