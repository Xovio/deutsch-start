import { articleStats } from '../articles';
import type { Lang } from '../content/types';
import { plural, t } from '../i18n';
import type { AppState } from '../storage';
import { Header, NavRow, TabBar } from '../components';

interface Props {
  state: AppState;
  lang: Lang;
  dueCount: number;
  go: (path: string) => void;
}

/** "Practice" tab: everything besides the course, as one calm list. */
export function Practice({ state, lang, dueCount, go }: Props) {
  const art = articleStats(state.cards);
  return (
    <div className="screen has-tabbar">
      <Header title={t(lang, 'tabPractice')} lang={lang} />
      <main className="content">
        <h2 className="section-title">{t(lang, 'practiceTrain')}</h2>
        <div className="nav-list">
          <NavRow
            icon="repeat"
            title={t(lang, 'review')}
            sub={dueCount > 0 ? plural(lang, 'reviewDue', dueCount) : t(lang, 'reviewNone')}
            count={dueCount}
            disabled={dueCount === 0}
            onClick={() => go('/review')}
          />
          <NavRow
            icon="case-sensitive"
            title={t(lang, 'articlesTitle')}
            sub={t(lang, 'articlesSub')}
            meta={`${art.learned}/${art.total} ${t(lang, 'learned')}`}
            count={art.due}
            onClick={() => go('/artikel')}
          />
          <NavRow icon="mail" title={t(lang, 'lettersTitle')} sub={t(lang, 'lettersSub')} onClick={() => go('/briefe')} />
          <NavRow icon="pen-line" title={t(lang, 'writingTitle')} sub={t(lang, 'writingSub')} onClick={() => go('/schreiben')} />
        </div>

        <h2 className="section-title">{t(lang, 'practiceExams')}</h2>
        <div className="nav-list">
          <NavRow icon="file-text" title={t(lang, 'lidTitle')} sub={t(lang, 'lidHomeSub')} onClick={() => go('/test')} />
          <NavRow icon="target" title={t(lang, 'dtzTitle')} sub={t(lang, 'dtzHomeSub')} onClick={() => go('/dtz')} />
        </div>
      </main>
      <TabBar active="practice" lang={lang} go={go} badge={{ practice: dueCount }} />
    </div>
  );
}
