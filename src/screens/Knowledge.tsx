import { useEffect } from 'react';
import { findItem, knowledge } from '../content';
import type { KnowledgeArticle, Lang } from '../content/types';
import { t } from '../i18n';
import type { AppState } from '../storage';
import { Chevron, De, Header, SpeakButton, TabBar } from '../components';
import { langInfo } from '../languages';
import { Icon } from '../icons';

function formatAsOf(asOf: string, lang: Lang): string {
  const [y, m] = asOf.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString(langInfo(lang).locale, { month: 'long', year: 'numeric' });
}

export function KnowledgeList({ state, lang, go, dueCount }: { state: AppState; lang: Lang; go: (p: string) => void; dueCount: number }) {
  const total = knowledge.articles.length;
  const read = knowledge.articles.filter((a) => state.readArticles.includes(a.id)).length;
  return (
    <div className="screen has-tabbar">
      <Header title={t(lang, 'knowledge')} lang={lang} />
      <main className="content">
        <p className="module-sub">
          {t(lang, 'knowledgeSub')}
          <br />
          <small>
            {read}/{total} {t(lang, 'read')}
          </small>
        </p>
        {knowledge.categories.map((c) => (
          <section key={c.id} className="kb-section">
            <h2 className="section-title">{c.title[lang]}</h2>
            <div className="lesson-list">
              {knowledge.articles
                .filter((a) => a.category === c.id)
                .map((a) => {
                  const isRead = state.readArticles.includes(a.id);
                  return (
                    <button key={a.id} className={`lesson-card${isRead ? ' done' : ''}`} onClick={() => go(`/wissen/${a.id}`)}>
                      <span className="module-icon"><Icon name={a.icon} /></span>
                      <span className="module-text">
                        <strong>
                          {a.title[lang]} {isRead && <span className="read-mark"><Icon name="circle-check" size={18} /></span>}
                        </strong>
                        <small>{a.summary[lang]}</small>
                      </span>
                      <Chevron />
                    </button>
                  );
                })}
            </div>
          </section>
        ))}
        <p className="muted small center">
          {t(lang, 'asOf')} {formatAsOf(knowledge.asOf, lang)} · {t(lang, 'disclaimer')}
        </p>
      </main>
      <TabBar active="knowledge" lang={lang} go={go} badge={{ practice: dueCount }} />
    </div>
  );
}

export function KnowledgeArticleView({
  article,
  lang,
  slow,
  go,
  onRead,
}: {
  article: KnowledgeArticle;
  lang: Lang;
  slow: boolean;
  go: (p: string) => void;
  onRead: () => void;
}) {
  useEffect(onRead, [article.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const words = (article.words ?? []).flatMap((id) => findItem(id)?.item ?? []);
  return (
    <div className="screen">
      <Header title={t(lang, 'knowledge')} lang={lang} onBack={() => go('/wissen')} />
      <main className="content article">
        <div className="article-head">
          <span className="module-icon article-icon"><Icon name={article.icon} size={30} /></span>
          <h1>{article.title[lang]}</h1>
          <p className="article-summary">{article.summary[lang]}</p>
          <span className="asof-badge">
            {t(lang, 'asOf')} {formatAsOf(knowledge.asOf, lang)}
          </span>
        </div>

        {article.paragraphs.map((p, i) => (
          <p key={i} className="article-p">
            {p[lang]}
          </p>
        ))}

        {article.tips && article.tips.length > 0 && (
          <section className="card tips-card">
            <h2 className="with-icon"><Icon name="clipboard-check" /> {t(lang, 'whatToDo')}</h2>
            <ul className="tips">
              {article.tips.map((tip, i) => (
                <li key={i}>{tip[lang]}</li>
              ))}
            </ul>
          </section>
        )}

        {words.length > 0 && (
          <section>
            <h2 className="section-title">{t(lang, 'keyWords')}</h2>
            <div className="phrase-list">
              {words.map((w) => (
                <div key={w.id} className="phrase">
                  <span className="phrase-main">
                    <De text={w.de} className="de" />
                    <small className="muted">{w.tr[lang]}</small>
                  </span>
                  <SpeakButton text={w.de} lang={lang} slow={slow} />
                </div>
              ))}
            </div>
          </section>
        )}

        {article.sources && article.sources.length > 0 && (
          <section>
            <h2 className="section-title">{t(lang, 'sources')}</h2>
            <ul className="sources">
              {article.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.label} <Icon name="external-link" size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="muted small">
          {t(lang, 'asOf')} {formatAsOf(knowledge.asOf, lang)} · {t(lang, 'disclaimer')}
        </p>
      </main>
    </div>
  );
}
