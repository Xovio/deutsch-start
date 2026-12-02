import { useState } from 'react';
import type { Lang, Module } from '../content/types';
import { plural, t } from '../i18n';
import type { AppState } from '../storage';
import { Header } from '../components';
import { ShareButton } from '../components/ShareButton';
import { cheatSheetText } from '../share';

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
          {module.icon} {module.titleTr[lang]}
        </p>
        <p className="level-line">
          <span className="level-tag">{module.level}</span> <span className="muted small">{t(lang, 'levelHint')}</span>
        </p>

        <section className="card info-card">
          <button className="info-toggle" onClick={() => setInfoOpen(!infoOpen)} aria-expanded={infoOpen}>
            <span>
              💡 <strong>{t(lang, 'goodToKnow')}:</strong> {module.info.title[lang]}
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
                  {l.dialog && <span className="dialog-tag">🎭 {t(lang, 'withDialog')}</span>}
                  <small className={`lesson-goal${done ? ' reached' : ''}`}>
                    <span aria-hidden>{done ? '✓' : '🎯'}</span> {l.canDo.tr[lang]}
                  </small>
                </span>
                <span className="chev">›</span>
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
