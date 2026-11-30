import { useState } from 'react';
import type { Lang } from '../content/types';
import { t } from '../i18n';

interface Props {
  prompt: string;
  tiles: string[];
  answer: string[];
  end: string;
  lang: Lang;
  /** Set once checked; locks the exercise. */
  checked: boolean;
  onCheck: (correct: boolean) => void;
}

/** Tap word tiles in the right order to build the German sentence. */
export function BuildExercise({ prompt, tiles, answer, end, lang, checked, onCheck }: Props) {
  // Indices into `tiles` in the order the learner placed them (duplicates-safe).
  const [placed, setPlaced] = useState<number[]>([]);
  const built = placed.map((i) => tiles[i]);
  const correct = built.join(' ') === answer.join(' ');

  return (
    <>
      <p className="prompt-label">{t(lang, 'buildSentence')}</p>
      <div className="card prompt-card">
        <div className="tr big">{prompt}</div>
      </div>

      <div lang="de" className={`build-line${checked ? (correct ? ' ok' : ' bad') : ''}`} aria-live="polite">
        {placed.map((ti, pos) => (
          <button
            key={`${ti}-${pos}`}
            className="tile placed"
            disabled={checked}
            onClick={() => setPlaced((prev) => prev.filter((_, p) => p !== pos))}
          >
            {tiles[ti]}
          </button>
        ))}
        {placed.length > 0 && <span className="build-end">{end}</span>}
        {placed.length === 0 && <span className="muted small">{t(lang, 'tapWords')}</span>}
      </div>

      <div className="tile-bank" lang="de">
        {tiles.map((w, i) => (
          <button
            key={i}
            className="tile"
            disabled={checked || placed.includes(i)}
            onClick={() => setPlaced((prev) => (prev.includes(i) ? prev : [...prev, i]))}
          >
            {w}
          </button>
        ))}
      </div>

      {!checked && (
        <button className="btn primary" disabled={placed.length !== tiles.length} onClick={() => onCheck(correct)}>
          {t(lang, 'check')}
        </button>
      )}
    </>
  );
}
