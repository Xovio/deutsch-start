import { useEffect, useState } from 'react';
import type { Lang, LidContent, LidQuestion, LidTranslation } from '../content/types';
import { plural, t } from '../i18n';
import {
  applyResults,
  lidStats,
  loadLid,
  loadLidTranslation,
  pickPractice,
  pickTest,
  PASS_LID,
  PASS_NATURALISATION,
  TEST_GENERAL,
  TEST_STATE,
} from '../lid';
import { markActive, type AppState } from '../storage';
import { De, Header, ProgressBar, SpeakButton } from '../components';
import { Icon } from '../icons';

interface Props {
  state: AppState;
  lang: Lang;
  /** "ueben" (practice), "probe" (mock test) or undefined (overview). */
  mode?: string;
  update: (s: AppState) => void;
  go: (path: string) => void;
}

/** Loads the catalogue and the translation on demand, then shows the overview or a round. */
export function LidScreen({ state, lang, mode, update, go }: Props) {
  const [data, setData] = useState<{ c: LidContent; tr: LidTranslation } | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    Promise.all([loadLid(), loadLidTranslation(lang)])
      .then(([c, tr]) => alive && setData({ c, tr }))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [lang]);

  if (!data)
    return (
      <div className="screen">
        <Header title={t(lang, 'lidTitle')} lang={lang} onBack={() => go('/ueben')} />
        <main className="content">
          <p className="muted center">{t(lang, failed ? 'lidLoadFailed' : 'lidLoading')}</p>
        </main>
      </div>
    );

  if ((mode === 'ueben' || mode === 'probe') && state.lid.land) {
    const exam = mode === 'probe';
    return (
      <LidRound
        key={mode}
        pick={() => (exam ? pickTest(data.c, state.lid.land) : pickPractice(data.c, state.lid))}
        tr={data.tr}
        exam={exam}
        state={state}
        lang={lang}
        onQuit={() => go('/test')}
        onFinish={(results) => {
          update({ ...state, lid: applyResults(state.lid, results), ...markActive(state) });
        }}
        onDone={() => go('/test')}
      />
    );
  }
  return <LidHome c={data.c} state={state} lang={lang} update={update} go={go} />;
}

function LidHome({ c, state, lang, update, go }: { c: LidContent; state: AppState; lang: Lang; update: Props['update']; go: Props['go'] }) {
  const stats = lidStats(c, state.lid);
  const land = state.lid.land;
  const skipped = c.questions.filter((q) => q.image && (q.land === null || q.land === land)).length;
  return (
    <div className="screen">
      <Header title={t(lang, 'lidTitle')} lang={lang} onBack={() => go('/ueben')} />
      <main className="content">
        <p className="muted">{t(lang, 'lidIntro')}</p>

        <section className="card">
          <label htmlFor="lid-land">
            <h2>{t(lang, 'lidLand')}</h2>
          </label>
          <p className="muted small">{t(lang, 'lidLandHint')}</p>
          <select
            id="lid-land"
            className="lid-select"
            value={land ?? ''}
            onChange={(e) => update({ ...state, lid: { ...state.lid, land: e.target.value || null } })}
          >
            <option value="">{t(lang, 'lidLandChoose')}</option>
            {c.lands.map((l) => (
              <option key={l.id} value={l.id} lang="de">
                {l.name}
              </option>
            ))}
          </select>
        </section>

        {land && (
          <>
            <section className="card">
              <p className="lid-stat">
                <strong>{stats.sure}</strong> / {stats.total} {plural(lang, 'lidSureOf', stats.total)}
              </p>
              <span className="mini-progress" aria-hidden>
                <div style={{ width: `${(stats.sure / stats.total) * 100}%` }} />
              </span>
              <p className="muted small">{t(lang, 'lidSureHint')}</p>
              <button className="btn primary" onClick={() => go('/test/ueben')}>
                {t(lang, 'lidPractice')}
              </button>
            </section>

            <section className="card">
              <h2>{t(lang, 'lidMock')}</h2>
              <p className="muted">{t(lang, 'lidMockHint')}</p>
              <button className="btn" onClick={() => go('/test/probe')}>
                {t(lang, 'lidMockStart')} ({TEST_GENERAL + TEST_STATE})
              </button>
            </section>
          </>
        )}

        <section className="card">
          <p className="muted small">{t(lang, 'lidTranslationHint')}</p>
          <label className="fb-check">
            <input
              type="checkbox"
              checked={state.lid.showTr}
              onChange={(e) => update({ ...state, lid: { ...state.lid, showTr: e.target.checked } })}
            />
            <span>{t(lang, 'lidShowTr')}</span>
          </label>
        </section>

        <p className="muted small">
          {t(lang, 'lidSource')} {c.source}. {t(lang, 'asOf')} {c.asOf}. {skipped > 0 && `${t(lang, 'lidImages')} (${skipped})`}
        </p>
        <p className="muted small">{t(lang, 'disclaimer')}</p>
      </main>
    </div>
  );
}

interface RoundProps {
  /** Chooses the round's questions once; later state updates must not reshuffle them. */
  pick: () => LidQuestion[];
  tr: LidTranslation;
  exam: boolean;
  state: AppState;
  lang: Lang;
  onQuit: () => void;
  onFinish: (results: Record<string, boolean>) => void;
  onDone: () => void;
}

/** One round. Practice: feedback after every question. Mock test: like the real test, results at the end. */
function LidRound({ pick, tr, exam, state, lang, onQuit, onFinish, onDone }: RoundProps) {
  const [questions] = useState(pick);
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [done, setDone] = useState(false);
  const showTr = state.lid.showTr;

  if (done) {
    const right = questions.filter((q) => answers[q.id] === q.answer).length;
    const wrong = questions.filter((q) => answers[q.id] !== q.answer);
    return (
      <div className="screen">
        <Header title={t(lang, exam ? 'lidMock' : 'lidTitle')} lang={lang} onBack={onDone} />
        <main className="content">
          <section className="card center">
            <p className="finish-score">
              {t(lang, 'score')}: <strong>{right} / {questions.length}</strong>
            </p>
            {exam && (
              <p>
                {right >= PASS_NATURALISATION
                  ? t(lang, 'lidPassBoth')
                  : right >= PASS_LID
                    ? t(lang, 'lidPassLid')
                    : t(lang, 'lidNotYet')}
              </p>
            )}
            {exam && <p className="muted small">{t(lang, 'lidPassRule')}</p>}
          </section>
          {wrong.length > 0 && (
            <>
              <h2 className="section-title">{t(lang, 'lidReviewWrong')}</h2>
              {wrong.map((q) => (
                <section key={q.id} className="card lid-review">
                  <De text={q.q} articles={false} className="lid-q" />
                  {showTr && tr[q.id] && <span className="muted small">{tr[q.id].q}</span>}
                  <span className="lid-right">
                    ✓ <De text={q.o[q.answer!]} articles={false} />
                  </span>
                  {showTr && tr[q.id] && <span className="muted small">{tr[q.id].o[q.answer!]}</span>}
                </section>
              ))}
            </>
          )}
          <button className="btn primary" onClick={onDone}>
            {t(lang, 'toOverview')}
          </button>
        </main>
      </div>
    );
  }

  const q = questions[pos];
  const qt = tr[q.id];
  const answered = picked !== null && !exam;
  const next = () => {
    const nextAnswers = { ...answers, [q.id]: picked! };
    setAnswers(nextAnswers);
    setPicked(null);
    if (pos + 1 < questions.length) setPos(pos + 1);
    else {
      onFinish(Object.fromEntries(questions.map((x) => [x.id, nextAnswers[x.id] === x.answer])));
      setDone(true);
    }
  };

  return (
    <div className="screen session">
      <div className="session-top">
        <button className="icon-btn" onClick={onQuit} aria-label={t(lang, 'quit')}>
          <Icon name="x" />
        </button>
        <ProgressBar value={pos / questions.length} />
      </div>
      <div className="session-body">
        <p className="prompt-label">
          {pos + 1} / {questions.length}
          {q.land && ` · ${t(lang, 'lidStateQuestion')}`}
        </p>
        <div className="card lid-question">
          <De text={q.q} articles={false} className="lid-q" />
          <SpeakButton text={q.q} lang={lang} />
          {showTr && qt && <span className="muted">{qt.q}</span>}
        </div>
        <div className="options">
          {q.o.map((o, i) => {
            let cls = 'option lid-option';
            if (exam && picked === i) cls += ' chosen';
            if (answered && i === q.answer) cls += ' correct';
            else if (answered && i === picked) cls += ' wrong';
            return (
              <button key={i} className={cls} onClick={() => (exam || picked === null) && setPicked(i)} disabled={answered} aria-pressed={exam ? picked === i : undefined}>
                <span>
                  <De text={o} articles={false} />
                  {showTr && qt && <small className="lid-option-tr">{qt.o[i]}</small>}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      {(answered || (exam && picked !== null)) && (
        <div className={`feedback ${exam ? '' : picked === q.answer ? 'ok' : 'bad'}`}>
          {!exam && (
            <div className="feedback-text">
              <strong>{picked === q.answer ? `✓ ${t(lang, 'correct')}` : `✗ ${t(lang, 'wrong')}`}</strong>
              {picked !== q.answer && (
                <div>
                  <De text={q.o[q.answer!]} articles={false} />
                </div>
              )}
              {q.updated && <div className="note"><Icon name="lightbulb" size={18} /> <span>{q.updated[lang]}</span></div>}
            </div>
          )}
          <button className="btn primary" onClick={next} autoFocus>
            {t(lang, 'next')}
          </button>
        </div>
      )}
    </div>
  );
}
