import { useEffect, useRef, useState } from 'react';
import { ARTICLES, articleStats, explain, type Noun } from '../articles';
import { articleContent } from '../content';
import type { Lang } from '../content/types';
import { t } from '../i18n';
import { speak } from '../speech';
import type { Grade } from '../srs';
import type { AppState } from '../storage';
import { De, Header, ProgressBar } from '../components';
import { Icon } from '../icons';

/** Overview: what articles are, memory tricks, ending rules, start button. */
export function ArticlesHome({ state, lang, go }: { state: AppState; lang: Lang; go: (path: string) => void }) {
  const stats = articleStats(state.cards);
  return (
    <div className="screen">
      <Header title={t(lang, 'articlesTitle')} lang={lang} onBack={() => go('/ueben')} />
      <main className="content">
        <p className="article-intro">{articleContent.intro[lang]}</p>

        <section className="card articles-start">
          <span className="articles-trio" lang="de" aria-hidden>
            <span className="art art-der">der</span> · <span className="art art-die">die</span> ·{' '}
            <span className="art art-das">das</span>
          </span>
          <small className="muted">
            {stats.learned}/{stats.total} {t(lang, 'learned')}
            {stats.due > 0 && ` · ${stats.due} ${t(lang, 'articlesDue')}`}
          </small>
          <button className="btn primary" onClick={() => go('/artikel/ueben')}>
            {t(lang, 'articlesPractice')} <Icon name="arrow-right" className="flip" size={20} />
          </button>
        </section>

        <h2 className="section-title">{t(lang, 'articlesTips')}</h2>
        <section className="card tips-card">
          <ul className="tips">
            {articleContent.tips.map((tip) => (
              <li key={tip.id}>{tip.text[lang]}</li>
            ))}
          </ul>
        </section>

        <h2 className="section-title">{t(lang, 'articlesRules')}</h2>
        <div className="rule-list">
          {articleContent.rules.map((r) => (
            <section key={r.id} className="card rule-card">
              {r.article && (
                <div className="rule-head">
                  <span lang="de" className={`art art-${r.article}`}>
                    {r.article}
                  </span>
                  <span lang="de" className="rule-endings">
                    {r.endings.map((e) => `-${e}`).join(' · ')}
                  </span>
                  <small className="muted">{t(lang, r.strength === 'always' ? 'ruleAlways' : 'ruleMostly')}</small>
                </div>
              )}
              <p>{r.text[lang]}</p>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}

interface DrillProps {
  lang: Lang;
  slow: boolean;
  nouns: Noun[];
  /** Called once when the drill is over (saves progress); the finish button only navigates via onClose. */
  onFinish: (firstTry: Record<string, Grade>) => void;
  onClose: () => void;
  onQuit: () => void;
}

/** The drill: see a noun without article, pick der/die/das, get the matching rule of thumb. */
export function ArticleDrill({ lang, slow, nouns, onFinish, onClose, onQuit }: DrillProps) {
  const [queue, setQueue] = useState(nouns);
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [firstTry, setFirstTry] = useState<Record<string, Grade>>({});
  const [done, setDone] = useState(false);
  const noun = queue[pos];
  const over = done || !noun;
  const saved = useRef(false);
  useEffect(() => {
    if (over && !saved.current) {
      saved.current = true;
      onFinish(firstTry);
    }
  }, [over]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (picked) speak(noun.item.de, slow);
  }, [picked]); // eslint-disable-line react-hooks/exhaustive-deps

  if (done || !noun) {
    const all = Object.values(firstTry);
    return (
      <div className="screen session">
        <div className="finish">
          <div className="finish-icon"><Icon name="party-popper" size={44} /></div>
          <h2>{t(lang, 'finishedTitle')}</h2>
          {all.length > 0 && (
            <p className="finish-score">
              {t(lang, 'firstTry')}: <strong>{all.filter((g) => g === 'right').length} {t(lang, 'of')} {all.length}</strong>
            </p>
          )}
          <p>{t(lang, 'finishedArticles')}</p>
          <button className="btn primary" onClick={onClose}>
            {t(lang, 'toOverview')}
          </button>
        </div>
      </div>
    );
  }

  const right = picked === noun.article;
  const choose = (a: string) => {
    if (picked) return;
    setPicked(a);
    const ok = a === noun.article;
    if (!(noun.key in firstTry)) setFirstTry({ ...firstTry, [noun.key]: ok ? 'right' : 'wrong' });
    // A missed noun comes back once more at the end of the drill – only once, no endless loop.
    if (!ok && queue.filter((n) => n === noun).length < 2) setQueue([...queue, noun]);
  };
  const next = () => {
    setPicked(null);
    if (pos + 1 >= queue.length) setDone(true);
    else setPos(pos + 1);
  };
  const exp = picked ? explain(noun) : null;

  return (
    <div className="screen session">
      <div className="session-top">
        <button className="icon-btn" onClick={onQuit} aria-label={t(lang, 'quit')}>
          <Icon name="x" />
        </button>
        <ProgressBar value={pos / queue.length} />
      </div>

      <div className="session-body">
        <p className="prompt-label">{t(lang, 'whichArticle')}</p>
        <div className="card prompt-card">
          <div className="de big">
            {picked ? (
              <De text={noun.item.de} />
            ) : (
              <span lang="de">
                <span className="art-gap" aria-hidden>
                  ?
                </span>{' '}
                {noun.word}
              </span>
            )}
          </div>
          <div className="tr">{noun.item.tr[lang]}</div>
        </div>
        <div className="article-options">
          {ARTICLES.map((a) => {
            let cls = 'option article-option';
            if (picked && a === noun.article) cls += ' correct';
            else if (picked === a) cls += ' wrong';
            return (
              <button key={a} className={cls} onClick={() => choose(a)} disabled={picked !== null} lang="de">
                <span className={`art art-${a}`}>{a}</span>
              </button>
            );
          })}
        </div>
      </div>

      {picked && (
        <div className={`feedback ${right ? 'ok' : 'bad'}`}>
          <div className="feedback-text">
            <strong>{right ? `✓ ${t(lang, 'correct')}` : `✗ ${t(lang, 'wrong')}`}</strong>
            {!right && (
              <div>
                <De text={noun.item.de} />
              </div>
            )}
            {exp && (
              <div className="note">
                {exp.exception ? <Icon name="triangle-alert" size={18} /> : <Icon name="lightbulb" size={18} />}
                <span>{exp.exception && `${t(lang, 'exception')}. `}
                {exp.base && (
                  <>
                    <De text={exp.base.item.de} /> <span className="flip" aria-hidden>→</span> <De text={noun.item.de} />.{' '}
                  </>
                )}
                {exp.rule.text[lang]}
                </span>
              </div>
            )}
          </div>
          <button className="btn primary" onClick={next} autoFocus>
            {t(lang, 'next')}
          </button>
        </div>
      )}
    </div>
  );
}
