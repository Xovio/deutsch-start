import type { Lang, Mission } from '../content/types';
import { t } from '../i18n';
import { De, SpeakButton } from '../components';
import { Icon } from '../icons';

interface Props {
  mission: Mission;
  lang: Lang;
  slow: boolean;
  /** Smaller variant inside the can-do list (no hint line). */
  compact?: boolean;
}

/** A real-life mini-mission: a suggestion, never a task with a deadline or score. */
export function MissionBox({ mission, lang, slow, compact }: Props) {
  return (
    <div className={`mission${compact ? ' compact' : ''}`}>
      <span className="mission-label with-icon">
        <Icon name="compass" size={18} /> {t(lang, 'missionLabel')}
      </span>
      <span>{mission.tr[lang]}</span>
      <span className="mission-de">
        <De text={mission.de} />
        <SpeakButton text={mission.de} lang={lang} slow={slow} />
      </span>
      {!compact && <small className="muted">{t(lang, 'missionHint')}</small>}
    </div>
  );
}
