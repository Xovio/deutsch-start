import { useEffect, useMemo, useRef, useState } from 'react';
import type { Dialog, Lang } from '../content/types';
import { shuffle } from '../exercises';
import { t } from '../i18n';
import { speak } from '../speech';
import { SpeakButton } from '../components';

interface Props {
  dialog: Dialog;
  lang: Lang;
  slow: boolean;
  onDone: () => void;
}

/** Role-play: partner lines play automatically, the learner picks their own replies. */
export function DialogExercise({ dialog, lang, slow, onDone }: Props) {
  // Number of lines already shown.
  const [shown, setShown] = useState(0);
  const [wrongPicks, setWrongPicks] = useState<string[]>([]);
  const endRef = useRef<HTMLDivElement>(null);

  const current = dialog.lines[shown];
  const finished = shown >= dialog.lines.length;

  // Partner lines appear (and are spoken) one after another until it's the learner's turn.
  useEffect(() => {
    if (finished) {
      onDone();
      return;
    }
    if (current.who === 'a') {
      speak(current.de, slow);
      const timer = setTimeout(() => setShown((s) => s + 1), shown === 0 ? 600 : 1400);
      return () => clearTimeout(timer);
    }
  }, [shown]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [shown, wrongPicks.length]);

  const options = useMemo(
    () => (current && current.who === 'b' ? shuffle([current.de, ...(current.wrong ?? [])]) : []),
    [shown], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const pick = (o: string) => {
    if (o === current.de) {
      speak(o, slow);
      setWrongPicks([]);
      setShown(shown + 1);
    } else if (!wrongPicks.includes(o)) {
      setWrongPicks([...wrongPicks, o]);
    }
  };

  return (
    <div className="dialog">
      <p className="prompt-label">
        🎭 {t(lang, 'dialog')}: {dialog.scene[lang]}
      </p>
      <p className="muted small">{t(lang, 'dialogHint')}</p>

      <div className="chat">
        {dialog.lines.slice(0, shown).map((l, i) => (
          <div key={i} className={`bubble ${l.who === 'a' ? 'them' : 'me'}`}>
            <small className="bubble-who">{l.who === 'a' ? dialog.partner : t(lang, 'you')}</small>
            <div className="bubble-de" lang="de">
              {l.de} <SpeakButton text={l.de} lang={lang} slow={slow} />
            </div>
            <small className="bubble-tr">{l.tr[lang]}</small>
          </div>
        ))}
        {!finished && current.who === 'a' && <div className="bubble them typing">…</div>}
      </div>

      {!finished && current.who === 'b' && (
        <div className="dialog-choices">
          <p className="prompt-label">
            {t(lang, 'yourTurn')} <span className="muted">({current.tr[lang]})</span>
          </p>
          <div className="options" lang="de">
            {options.map((o) => (
              <button
                key={o}
                className={`option${wrongPicks.includes(o) ? ' wrong' : ''}`}
                disabled={wrongPicks.includes(o)}
                onClick={() => pick(o)}
              >
                {o}
              </button>
            ))}
          </div>
        </div>
      )}
      <div ref={endRef} />
    </div>
  );
}
