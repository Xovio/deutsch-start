import { useEffect, useMemo, useRef, useState } from 'react';
import type { CanDo, Item, Lang, Mission } from '../content/types';
import { isProductive, quiz, randomKind, type Exercise, type QuizKind } from '../exercises';
import { t } from '../i18n';
import { speak, speechAvailable } from '../speech';
import type { Grade } from '../srs';
import { De, ProgressBar, SpeakButton } from '../components';
import { MissionBox } from '../components/MissionBox';
import { BuildExercise } from './BuildExercise';
import { DialogExercise } from './DialogExercise';
import { SpeakExercise } from './SpeakExercise';
import { Icon } from '../icons';

/** First-try outcome per item, used to update spaced repetition. */
export interface ItemResult {
  grade: Grade;
  /** True if the item was produced (spoken/built), not just recognised. */
  productive: boolean;
}

export interface SessionResult {
  firstTry: Record<string, ItemResult>;
}

interface Props {
  lang: Lang;
  slow: boolean;
  initialQueue: Exercise[];
  pool: Item[];
  finishText: string;
  /** Lessons only: the "Ich kann …" milestone shown on the finish screen. */
  canDo?: CanDo;
  /** Lessons only: optional real-life mini-mission. */
  mission?: Mission;
  /** Called once, as soon as the last exercise is done – saves progress even if the learner then closes the app. */
  onFinish: (result: SessionResult) => void;
  /** The button on the finish screen: only navigates. */
  onClose: () => void;
  onQuit: () => void;
}

export function Session({ lang, slow, initialQueue, pool, finishText, canDo, mission, onFinish, onClose, onQuit }: Props) {
  const [queue, setQueue] = useState(initialQueue);
  const [pos, setPos] = useState(0);
  /** Multiple-choice: id of the picked option. */
  const [picked, setPicked] = useState<string | null>(null);
  /** null = not answered yet. For dialogs: 'right' once finished. */
  const [result, setResult] = useState<Grade | null>(null);
  const [firstTry, setFirstTry] = useState<Record<string, ItemResult>>({});
  const [done, setDone] = useState(false);
  const canListen = useMemo(() => speechAvailable(), []);

  // Save the moment the session is over, not on the button: the phone's back button,
  // closing the app or the OS killing it would otherwise lose the lesson.
  const saved = useRef(false);
  useEffect(() => {
    if (done && !saved.current) {
      saved.current = true;
      onFinish({ firstTry });
    }
  }, [done]); // eslint-disable-line react-hooks/exhaustive-deps

  const ex = queue[pos];

  // Auto-play German audio where the German text is the prompt.
  useEffect(() => {
    if (!ex || done) return;
    if (ex.kind === 'intro' || ex.kind === 'mc-de' || ex.kind === 'listen') speak(ex.item.de, slow);
  }, [pos, done]); // eslint-disable-line react-hooks/exhaustive-deps

  if (done) {
    const all = Object.values(firstTry);
    const right = all.filter((r) => r.grade === 'right').length;
    return (
      <div className="screen session">
        <div className="finish">
          <div className="finish-icon"><Icon name="party-popper" size={44} /></div>
          <h2>{t(lang, 'finishedTitle')}</h2>
          {all.length > 0 && (
            <p className="finish-score">
              {t(lang, 'firstTry')}: <strong>{right} {t(lang, 'of')} {all.length}</strong>
            </p>
          )}
          {canDo && (
            <div className="finish-cando">
              <span className="muted small">{t(lang, 'canDoNow')}</span>
              <span className="finish-cando-row">
                <De text={canDo.de} articles={false} className="cando-de" />
                <SpeakButton text={canDo.de} lang={lang} slow={slow} />
              </span>
              <span>{canDo.tr[lang]}</span>
            </div>
          )}
          {mission && <MissionBox mission={mission} lang={lang} slow={slow} />}
          <p>{finishText}</p>
          <button className="btn primary" onClick={onClose}>
            {t(lang, 'toOverview')}
          </button>
        </div>
      </div>
    );
  }

  const advance = (q: Exercise[]) => {
    setPicked(null);
    setResult(null);
    if (pos + 1 >= q.length) setDone(true);
    else setPos(pos + 1);
  };

  /**
   * Records a graded answer. Anything not fully right is asked again later in a
   * different form – but before a closing dialog, which should stay last.
   * Returns the (possibly extended) queue.
   */
  const grade = (g: Grade): Exercise[] => {
    if (!('item' in ex) || ex.kind === 'intro') return queue;
    const item = ex.item;
    const kind = ex.kind as QuizKind;
    setResult(g);
    if (!(item.id in firstTry)) setFirstTry({ ...firstTry, [item.id]: { grade: g, productive: isProductive(kind) } });
    if (kind === 'mc-tr' || kind === 'build' || kind === 'slot') speak(item.de, slow);
    if (g === 'right') return queue;
    const retry = quiz(item, pool, lang, randomKind(item, canListen, kind));
    const last = queue[queue.length - 1];
    const q =
      last?.kind === 'dialog' && pos < queue.length - 1 ? [...queue.slice(0, -1), retry, last] : [...queue, retry];
    setQueue(q);
    return q;
  };

  const choose = (option: Item) => {
    if (result !== null || !('item' in ex)) return;
    setPicked(option.id);
    grade(option.id === ex.item.id ? 'right' : 'wrong');
  };

  const neutral = ex.kind === 'intro' || ex.kind === 'dialog';
  // Self-graded speaking advances immediately – no "wrong" banner for an honest self-assessment.
  const showFooter = ex.kind === 'intro' || (result !== null && ex.kind !== 'speak');

  return (
    <div className="screen session">
      <div className="session-top">
        <button className="icon-btn" onClick={onQuit} aria-label={t(lang, 'quit')}>
          <Icon name="x" />
        </button>
        <ProgressBar value={pos / queue.length} />
      </div>

      <div className="session-body">
        {ex.kind === 'intro' && (
          <div className="card intro-card">
            <span className="badge">{t(lang, 'newWord')}</span>
            <De text={ex.item.de} className="de big" />
            <SpeakButton text={ex.item.de} lang={lang} large />
            <div className="tr">{ex.item.tr[lang]}</div>
            {ex.item.note && <p className="note"><Icon name="lightbulb" size={18} /> <span>{ex.item.note[lang]}</span></p>}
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
            onCheck={(ok) => grade(ok ? 'right' : 'wrong')}
          />
        )}

        {ex.kind === 'speak' && (
          <SpeakExercise key={pos} item={ex.item} lang={lang} slow={slow} onGrade={(g) => advance(grade(g))} />
        )}

        {ex.kind === 'dialog' && (
          <DialogExercise key={pos} dialog={ex.dialog} lang={lang} slow={slow} onDone={() => setResult('right')} />
        )}

        {(ex.kind === 'mc-de' || ex.kind === 'mc-tr' || ex.kind === 'listen' || ex.kind === 'slot') && (
          <>
            <p className="prompt-label">
              {ex.kind === 'mc-de' && t(lang, 'whatMeans')}
              {ex.kind === 'mc-tr' && t(lang, 'howSay')}
              {ex.kind === 'listen' && t(lang, 'listenChoose')}
              {ex.kind === 'slot' && t(lang, 'slotChoose')}
            </p>
            <div className="card prompt-card">
              {ex.kind === 'mc-de' && (
                <>
                  <De text={ex.item.de} className="de big" />
                  <SpeakButton text={ex.item.de} lang={lang} />
                </>
              )}
              {ex.kind === 'mc-tr' && <div className="tr big">{ex.item.tr[lang]}</div>}
              {ex.kind === 'listen' && <SpeakButton text={ex.item.de} lang={lang} large />}
              {ex.kind === 'slot' && (
                <>
                  <div className="tr big">{ex.item.tr[lang]}</div>
                  <div lang="de" className="slot-frame">
                    {ex.before}
                    <span className={`slot-gap${result !== null ? ' filled' : ''}`}>
                      {result !== null ? ex.item.slot : '   '}
                    </span>
                    {ex.after}
                  </div>
                </>
              )}
            </div>
            <div className="options">
              {ex.options.map((o) => {
                let cls = 'option';
                if (result !== null && o.id === ex.item.id) cls += ' correct';
                else if (result !== null && o.id === picked) cls += ' wrong';
                return (
                  <button key={o.id} className={cls} onClick={() => choose(o)} disabled={result !== null}>
                    {/* No article colours in options: they would compete with the right/wrong colours. */}
                    {ex.kind === 'mc-de' ? o.tr[lang] : <De text={ex.kind === 'slot' ? (o.slot ?? o.de) : o.de} articles={false} />}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      {showFooter && (
        <div className={`feedback ${neutral ? '' : result === 'right' ? 'ok' : 'bad'}`}>
          {!neutral && 'item' in ex && (
            <div className="feedback-text">
              <strong>{result === 'right' ? `✓ ${t(lang, 'correct')}` : `✗ ${t(lang, 'wrong')}`}</strong>
              {result !== 'right' && (
                <div>
                  <De text={ex.item.de} /> — {ex.item.tr[lang]}
                </div>
              )}
              {ex.item.note && <div className="note"><Icon name="lightbulb" size={18} /> <span>{ex.item.note[lang]}</span></div>}
            </div>
          )}
          {ex.kind === 'dialog' && <strong className="with-icon"><Icon name="circle-check" /> {t(lang, 'dialogDone')}</strong>}
          <button className="btn primary" onClick={() => advance(queue)} autoFocus>
            {t(lang, 'next')}
          </button>
        </div>
      )}
    </div>
  );
}
