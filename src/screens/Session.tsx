import { useEffect, useMemo, useState } from 'react';
import type { Item, Lang } from '../content/types';
import { quiz, randomKind, type Exercise } from '../exercises';
import { t } from '../i18n';
import { speak, speechAvailable } from '../speech';
import { ProgressBar, SpeakButton } from '../components';
import { BuildExercise } from './BuildExercise';
import { DialogExercise } from './DialogExercise';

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
  /** Multiple-choice: id of the picked option. */
  const [picked, setPicked] = useState<string | null>(null);
  /** null = not answered yet; for intro/dialog true once the "next" button may show. */
  const [result, setResult] = useState<boolean | null>(null);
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
    setResult(null);
    if (pos + 1 >= queue.length) setDone(true);
    else setPos(pos + 1);
  };

  /** Records a graded answer and re-queues the item in a different form if it was wrong. */
  const grade = (ok: boolean) => {
    if (ex.kind === 'intro' || !('item' in ex)) return;
    const { item, kind } = ex;
    setResult(ok);
    if (!(item.id in firstTry)) setFirstTry({ ...firstTry, [item.id]: ok });
    if (kind !== 'listen' && kind !== 'mc-de') speak(item.de, slow);
    if (!ok) {
      // Ask again later in a different form – but before a closing dialog, which should stay last.
      const retry = quiz(item, pool, lang, randomKind(item, canListen, kind));
      const last = queue[queue.length - 1];
      setQueue(
        last?.kind === 'dialog' && pos < queue.length - 1
          ? [...queue.slice(0, -1), retry, last]
          : [...queue, retry],
      );
    }
  };

  const choose = (option: Item) => {
    if (result !== null || !('item' in ex)) return;
    setPicked(option.id);
    grade(option.id === ex.item.id);
  };

  const neutral = ex.kind === 'intro' || ex.kind === 'dialog';
  const showFooter = ex.kind === 'intro' || result !== null;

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

        {ex.kind === 'build' && (
          <BuildExercise
            key={pos}
            prompt={ex.item.tr[lang]}
            tiles={ex.tiles}
            answer={ex.answer}
            end={ex.end}
            lang={lang}
            checked={result !== null}
            onCheck={grade}
          />
        )}

        {ex.kind === 'dialog' && (
          <DialogExercise key={pos} dialog={ex.dialog} lang={lang} slow={slow} onDone={() => setResult(true)} />
        )}

        {(ex.kind === 'mc-de' || ex.kind === 'mc-tr' || ex.kind === 'listen') && (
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
                if (result !== null && o.id === ex.item.id) cls += ' correct';
                else if (result !== null && o.id === picked) cls += ' wrong';
                return (
                  <button key={o.id} className={cls} onClick={() => choose(o)} disabled={result !== null}>
                    {ex.kind === 'mc-de' ? o.tr[lang] : o.de}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      {showFooter && (
        <div className={`feedback ${neutral ? '' : result ? 'ok' : 'bad'}`}>
          {!neutral && (
            <div className="feedback-text">
              <strong>{result ? `✓ ${t(lang, 'correct')}` : `✗ ${t(lang, 'wrong')}`}</strong>
              {!result && (
                <div>
                  {ex.item.de} — {ex.item.tr[lang]}
                </div>
              )}
              {ex.item.note && <div className="note">💡 {ex.item.note[lang]}</div>}
            </div>
          )}
          {ex.kind === 'dialog' && <strong className="feedback-text">✅ {t(lang, 'dialogDone')}</strong>}
          <button className="btn primary" onClick={next} autoFocus>
            {t(lang, 'next')}
          </button>
        </div>
      )}
    </div>
  );
}
