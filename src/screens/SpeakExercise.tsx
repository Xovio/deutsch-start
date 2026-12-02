import { useState } from 'react';
import type { Item, Lang } from '../content/types';
import { t } from '../i18n';
import { speak } from '../speech';
import type { Grade } from '../srs';
import { De, SpeakButton } from '../components';
import { Icon } from '../icons';

interface Props {
  item: Item;
  lang: Lang;
  slow: boolean;
  onGrade: (grade: Grade) => void;
}

/**
 * Productive recall without speech recognition (works offline, nothing leaves the device):
 * see the meaning → say it aloud → reveal + listen → rate yourself honestly.
 */
export function SpeakExercise({ item, lang, slow, onGrade }: Props) {
  const [revealed, setRevealed] = useState(false);

  return (
    <>
      <p className="prompt-label">{t(lang, 'speakPrompt')}</p>
      <div className="card prompt-card">
        <div className="tr big">{item.tr[lang]}</div>
        {!revealed && <p className="muted small">{t(lang, 'speakHint')}</p>}
        {revealed && (
          <>
            <De text={item.de} className="de big reveal" />
            <SpeakButton text={item.de} lang={lang} large />
          </>
        )}
      </div>

      {!revealed ? (
        <button
          className="btn primary"
          onClick={() => {
            setRevealed(true);
            speak(item.de, slow);
          }}
        >
          {t(lang, 'reveal')}
        </button>
      ) : (
        <>
          <p className="prompt-label">{t(lang, 'howDidItGo')}</p>
          <div className="self-grade">
            <button className="self right" onClick={() => onGrade('right')}>
              <Icon name="check" /> {t(lang, 'selfRight')}
            </button>
            <button className="self almost" onClick={() => onGrade('almost')}>
              <Icon name="circle-check" /> {t(lang, 'selfAlmost')}
            </button>
            <button className="self wrong" onClick={() => onGrade('wrong')}>
              <Icon name="rotate-ccw" /> {t(lang, 'selfNotYet')}
            </button>
          </div>
        </>
      )}
    </>
  );
}
