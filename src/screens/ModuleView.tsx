import { useState } from 'react';
import type { Lang, Module } from '../content/types';
import { plural, t } from '../i18n';
import type { AppState } from '../storage';
import { Header, Chevron } from '../components';
import { ShareButton } from '../components/ShareButton';
import { cheatSheetText } from '../share';
import { Icon } from '../icons';

interface Props {
  module: Module;
  state: AppState;
  lang: Lang;
  go: (path: string) => void;
}

export function ModuleView({ module, state, lang, go }: Props) {
  const [infoOpen, setInfoOpen] = useState(false);
  return (
    <div className="screen">
      <Header title={module.title} lang={lang} onBack={() => go('/')} />
      <main className="content">
        <p className="module-sub">
          {module.titleTr[lang]}
        </p>
        <p className="level-line">
          <span className="level-tag">{module.level}</span> <span className="muted small">{t(lang, 'levelHint')}</span>
        </p>

        <section className="card info-card">
          <button className="info-toggle" onClick={() => setInfoOpen(!infoOpen)} aria-expanded={infoOpen}>
            <span className="with-icon">
              <Icon name="lightbulb" /> <span><strong>{t(lang, 'goodToKnow')}:</strong> {module.info.title[lang]}</span>
            </span>
            <span className="chev">{infoOpen ? '▾' : '▸'}</span>
          </button>
          {infoOpen && (
            <div className="info-body">
              {module.info.paragraphs.map((p, i) => (
                <p key={i}>{p[lang]}</p>
              ))}
              <p className="muted small">{t(lang, 'disclaimer')}</p>
            </div>
          )}
        </section>

        <h2 className="section-title">{t(lang, 'lessons')}</h2>
        <div className="lesson-list">
          {module.lessons.map((l, i) => {
            const done = state.completedLessons.includes(l.id);
            return (
              <button key={l.id} className={`lesson-card${done ? ' done' : ''}`} onClick={() => go(`/lesson/${l.id}`)}>
                <span className="lesson-num">{done ? '✓' : i + 1}</span>
                <span className="module-text">
                  <strong lang="de">{l.title}</strong>
                  <small className="muted">
                    {l.titleTr[lang]} · {l.items.length} {plural(lang, 'words', l.items.length)}
                  </small>
                  {l.dialog && <span className="dialog-tag with-icon"><Icon name="messages-square" size={16} /> {t(lang, 'withDialog')}</span>}
                  <small className={`lesson-goal${done ? ' reached' : ''}`}>
                    <Icon name={done ? 'check' : 'target'} size={16} /> {l.canDo.tr[lang]}
                  </small>
                </span>
                <Chevron />
              </button>
            );
          })}
        </div>

        <section className="card">
          <p className="muted">{t(lang, 'cheatSheetHint')}</p>
          <ShareButton lang={lang} title={`${module.title} – ${module.titleTr[lang]}`} getText={() => cheatSheetText(module, lang)}>
            {t(lang, 'cheatSheet')}
          </ShareButton>
        </section>
      </main>
    </div>
  );
}
