// Validates course content: unique ids, every text in every language, dialog structure.
// Run: npm run check-content (also part of npm run build).
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const LEVELS = ['A1', 'A2', 'B1']; // keep in sync with Level in src/content/types.ts
const dir = join(import.meta.dirname, '..', 'src', 'content');
const errors = [];
const ids = new Map();

const err = (where, msg) => errors.push(`${where}: ${msg}`);

// Explanation languages (rec. 18): src/content/languages.json is the list; the Lang union in types.ts must match.
const languages = JSON.parse(readFileSync(join(dir, 'languages.json'), 'utf8'));
const LANGS = languages.map((l) => l.code);
for (const l of languages) {
  const w = `languages.json ${l.code}`;
  if (!/^[a-z]{2,3}$/.test(l.code ?? '')) err(w, 'code must be an ISO 639 code like "uk"');
  if (!l.name?.trim()) err(w, 'missing name (in the language itself, no flag)');
  if (!['ltr', 'rtl'].includes(l.dir)) err(w, 'dir must be "ltr" or "rtl"');
  try {
    if (Intl.DateTimeFormat.supportedLocalesOf([l.locale]).length === 0) err(w, `locale "${l.locale}" not supported`);
  } catch {
    err(w, `invalid locale "${l.locale}"`);
  }
}
if (new Set(LANGS).size !== LANGS.length) err('languages.json', 'duplicate code');
const langUnion = readFileSync(join(dir, 'types.ts'), 'utf8').match(/export type Lang = ([^;]+);/)?.[1] ?? '';
const unionCodes = [...langUnion.matchAll(/'([a-z]+)'/g)].map((m) => m[1]);
if (unionCodes.sort().join() !== [...LANGS].sort().join())
  err('src/content/types.ts', `Lang union (${unionCodes.join(', ')}) must match languages.json (${LANGS.join(', ')})`);
// Review dates: information that can change (laws, prices, offices) carries an "asOf" month.
// Older than REVIEW_MONTHS → a warning (not an error), so someone re-checks it against official sources.
const REVIEW_MONTHS = 6;
const warnings = [];
const checkAsOf = (where, asOf) => {
  if (!/^\d{4}-\d{2}$/.test(asOf ?? '')) return err(where, 'asOf must look like "2026-12"');
  const [y, m] = asOf.split('-').map(Number);
  const now = new Date();
  const age = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m);
  if (age > REVIEW_MONTHS) warnings.push(`${where}: asOf ${asOf} is ${age} months old – please re-check against official sources and update asOf`);
};
const checkTr = (where, tr) => {
  if (!tr || typeof tr !== 'object') return err(where, 'missing translations');
  for (const l of LANGS) if (typeof tr[l] !== 'string' || !tr[l].trim()) err(where, `missing "${l}" text`);
};
const checkId = (where, id) => {
  if (typeof id !== 'string' || !id) return err(where, 'missing id');
  if (ids.has(id)) err(where, `duplicate id "${id}" (also in ${ids.get(id)})`);
  ids.set(id, where);
};

const files = readdirSync(dir).filter((f) => /^m\d+\.json$/.test(f)).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)));
for (const file of files) {
  const m = JSON.parse(readFileSync(join(dir, file), 'utf8'));
  checkId(file, m.id);
  if (m.asOf !== undefined) checkAsOf(`${file} asOf`, m.asOf);
  if (!LEVELS.includes(m.level)) err(file, `level must be one of ${LEVELS.join('/')} (CEFR), got "${m.level}"`);
  checkTr(`${file} title`, m.titleTr);
  checkTr(`${file} info.title`, m.info?.title);
  (m.info?.paragraphs ?? []).forEach((p, i) => checkTr(`${file} info.paragraphs[${i}]`, p));
  for (const l of m.lessons ?? []) {
    const lw = `${file} ${l.id}`;
    checkId(lw, l.id);
    checkTr(`${lw} title`, l.titleTr);
    if (!l.canDo) err(lw, 'missing canDo ("Ich kann …" milestone)');
    else {
      checkId(`${lw} canDo`, l.canDo.id);
      if (!/^cando-/.test(l.canDo.id ?? '')) err(lw, 'canDo id must start with "cando-"');
      if (!/^Ich kann /.test(l.canDo.de ?? '')) err(lw, 'canDo German text must start with "Ich kann "');
      checkTr(`${lw} canDo`, l.canDo.tr);
    }
    if (!l.mission) err(lw, 'missing mission (real-life mini-mission)');
    else {
      checkId(`${lw} mission`, l.mission.id);
      if (l.mission.id !== `mission-${l.id}`) err(lw, `mission id must be "mission-${l.id}"`);
      if (!l.mission.de?.trim()) err(lw, 'mission needs a German phrase ("de")');
      checkTr(`${lw} mission`, l.mission.tr);
    }
    if (!Array.isArray(l.items) || l.items.length < 4) err(lw, 'needs at least 4 items');
    for (const it of l.items ?? []) {
      checkId(`${lw} item`, it.id);
      if (!it.de?.trim()) err(`${lw} ${it.id}`, 'missing German text');
      checkTr(`${lw} ${it.id}`, it.tr);
      if (it.note) checkTr(`${lw} ${it.id} note`, it.note);
      if (it.pair) {
        const partner = l.items.find((x) => x.id === it.pair);
        if (!partner) err(`${lw} ${it.id}`, `pair "${it.pair}" must be an item of the same lesson`);
        else if (partner.pair !== it.id) err(`${lw} ${it.id}`, `pair must be mutual ("${it.pair}" should point back)`);
      }
    }
    // Chunks with slot variation: same frame, at least 3 variations, each clearly different.
    const frames = new Map();
    for (const it of l.items ?? []) {
      if (it.slot === undefined) continue;
      const w = `${lw} ${it.id}`;
      if (!it.slot?.trim()) { err(w, 'slot must not be empty'); continue; }
      if (it.de.split(it.slot).length !== 2) { err(w, `slot "${it.slot}" must occur exactly once in "${it.de}"`); continue; }
      const frame = it.de.replace(it.slot, '___');
      if (!frames.has(frame)) frames.set(frame, []);
      frames.get(frame).push(it);
    }
    for (const [frame, group] of frames) {
      const w = `${lw} slot "${frame}"`;
      if (group.length < 3) err(w, `needs at least 3 variations in the same lesson, has ${group.length}`);
      if (new Set(group.map((x) => x.slot)).size !== group.length) err(w, 'slot fillers must differ');
      for (const lang of LANGS)
        if (new Set(group.map((x) => x.tr[lang])).size !== group.length) err(w, `"${lang}" translations must differ`);
    }
    if (l.dialog) {
      const d = l.dialog;
      checkTr(`${lw} dialog.scene`, d.scene);
      if (!d.partner) err(`${lw} dialog`, 'missing partner');
      d.lines.forEach((line, i) => {
        const w = `${lw} dialog line ${i + 1}`;
        if (line.who !== 'a' && line.who !== 'b') err(w, 'who must be "a" or "b"');
        checkTr(w, line.tr);
        if (line.who === 'b' && (!Array.isArray(line.wrong) || line.wrong.length < 1)) err(w, 'learner line needs "wrong" options');
        if (line.wrong?.includes(line.de)) err(w, 'a wrong option equals the correct line');
      });
    }
  }
}

const help = JSON.parse(readFileSync(join(dir, 'help.json'), 'utf8'));
help.numbers.forEach((n) => checkTr(`help number ${n.number}`, n.label));
for (const s of help.sections) {
  checkId('help section', s.id);
  checkTr(`help ${s.id}`, s.title);
  for (const p of s.phrases) {
    checkId(`help ${s.id}`, p.id);
    checkTr(`help ${p.id}`, p.tr);
  }
}

const kb = JSON.parse(readFileSync(join(dir, 'knowledge.json'), 'utf8'));
checkAsOf('knowledge', kb.asOf);
const cats = new Set(kb.categories.map((c) => c.id));
kb.categories.forEach((c) => checkTr(`knowledge category ${c.id}`, c.title));
for (const a of kb.articles) {
  const w = `knowledge ${a.id}`;
  checkId(w, a.id);
  if (!cats.has(a.category)) err(w, `unknown category "${a.category}"`);
  checkTr(`${w} title`, a.title);
  checkTr(`${w} summary`, a.summary);
  a.paragraphs.forEach((p, i) => checkTr(`${w} paragraphs[${i}]`, p));
  (a.tips ?? []).forEach((p, i) => checkTr(`${w} tips[${i}]`, p));
  for (const id of a.words ?? []) if (!ids.has(id) || !/^m\d+l\d+-/.test(id)) err(w, `unknown course item "${id}"`);
  for (const s of a.sources ?? []) if (!/^https:\/\//.test(s.url)) err(w, `source must be https: ${s.url}`);
}

// "Brief verstehen": sample letters.
const letters = JSON.parse(readFileSync(join(dir, 'letters.json'), 'utf8'));
checkAsOf('letters', letters.asOf);
const checkPhrase = (where, p) => {
  if (!p.de?.trim()) err(where, 'missing German text');
  checkTr(where, p.tr);
};
for (const l of letters.letters) {
  const w = `letter ${l.id}`;
  checkId(w, l.id);
  checkTr(`${w} title`, l.title);
  checkTr(`${w} summary`, l.summary);
  if (!l.parts?.length) err(w, 'needs parts');
  const partIds = new Set();
  for (const p of l.parts ?? []) {
    if (partIds.has(p.id)) err(w, `duplicate part id "${p.id}"`);
    partIds.add(p.id);
    if (!p.de?.trim()) err(`${w} ${p.id}`, 'missing German text');
    checkTr(`${w} ${p.id} label`, p.label);
    checkTr(`${w} ${p.id} explain`, p.explain);
    (p.words ?? []).forEach((x, i) => checkPhrase(`${w} ${p.id} words[${i}]`, x));
  }
  (l.todo ?? []).forEach((x, i) => checkTr(`${w} todo[${i}]`, x));
  (l.phrases ?? []).forEach((x, i) => checkPhrase(`${w} phrases[${i}]`, x));
}

// "E-Mail schreiben": exactly one right option per step, every option explained.
const writing = JSON.parse(readFileSync(join(dir, 'writing.json'), 'utf8'));
for (const task of writing.tasks) {
  const w = `writing ${task.id}`;
  checkId(w, task.id);
  checkTr(`${w} title`, task.title);
  checkTr(`${w} situation`, task.situation);
  if (!LEVELS.includes(task.level)) err(w, `level must be one of ${LEVELS.join('/')}`);
  if (!task.subject?.trim()) err(w, 'missing German subject');
  if ((task.steps ?? []).length < 3) err(w, 'needs at least 3 steps');
  for (const s of task.steps ?? []) {
    checkTr(`${w} ${s.id} label`, s.label);
    if (s.options.filter((o) => o.ok).length !== 1) err(`${w} ${s.id}`, 'needs exactly one ok option');
    if (s.options.length < 2) err(`${w} ${s.id}`, 'needs at least 2 options');
    s.options.forEach((o, i) => {
      if (!o.de?.trim()) err(`${w} ${s.id} option ${i}`, 'missing German text');
      checkTr(`${w} ${s.id} option ${i} why`, o.why);
    });
  }
}

// DTZ overview (rec. 16).
const dtz = JSON.parse(readFileSync(join(dir, 'dtz.json'), 'utf8'));
checkAsOf('dtz', dtz.asOf);
checkTr('dtz intro', dtz.intro);
checkTr('dtz note', dtz.note);
for (const p of dtz.parts) {
  checkTr(`dtz part ${p.id} title`, p.title);
  checkTr(`dtz part ${p.id} text`, p.text);
  if (p.practice && !/^\/[a-z]+(\/[\w-]+)?$/.test(p.practice)) err(`dtz part ${p.id}`, 'practice must be an app route like /schreiben');
  if (p.practice?.startsWith('/lesson/') && !ids.has(p.practice.slice(8))) err(`dtz part ${p.id}`, `unknown lesson ${p.practice}`);
}
for (const g of dtz.phraseGroups) {
  checkTr(`dtz ${g.id} title`, g.title);
  for (const ph of g.phrases) {
    checkId(`dtz ${g.id}`, ph.id);
    if (!ph.de?.trim()) err(`dtz ${ph.id}`, 'missing German text');
    checkTr(`dtz ${ph.id}`, ph.tr);
  }
}
for (const l of dtz.links) {
  checkTr(`dtz link ${l.id}`, l.text);
  if (!/^https:\/\//.test(l.url)) err(`dtz link ${l.id}`, 'url must start with https://');
}

// If-then plan suggestions.
const plan = JSON.parse(readFileSync(join(dir, 'plan.json'), 'utf8'));
checkTr('plan action', plan.action);
checkTr('plan reminderTitle', plan.reminderTitle);
for (const a of plan.anchors) {
  if (!a.id || a.id === 'custom') err('plan anchor', `invalid id "${a.id}"`);
  checkId('plan anchor', `plan-${a.id}`);
  checkTr(`plan anchor ${a.id}`, a.text);
}

// Article trainer: rules of thumb must hold for the course's own nouns.
const art = JSON.parse(readFileSync(join(dir, 'articles.json'), 'utf8'));
checkTr('articles intro', art.intro);
art.tips.forEach((tip) => {
  checkId('articles tip', tip.id);
  checkTr(`articles ${tip.id}`, tip.text);
});
const nouns = [];
for (const file of files)
  for (const l of JSON.parse(readFileSync(join(dir, file), 'utf8')).lessons)
    for (const it of l.items) {
      const m = it.de.match(/^(der|die|das) (.+)$/);
      if (m) nouns.push({ id: it.id, article: m[1], word: m[2] });
    }
for (const id of art.plural) if (!nouns.some((n) => n.id === id)) err('articles plural', `"${id}" is not a course noun`);
if (art.rules.filter((r) => r.endings.length === 0).length !== 1) err('articles', 'need exactly one compound rule (no endings)');
for (const r of art.rules) {
  checkId('articles rule', r.id);
  checkTr(`articles ${r.id}`, r.text);
  if (!['always', 'mostly'].includes(r.strength)) err(r.id, 'strength must be "always" or "mostly"');
  if (r.endings.length && !['der', 'die', 'das'].includes(r.article)) err(r.id, 'article must be der/die/das');
  if (r.endings.some((e) => e !== e.toLowerCase())) err(r.id, 'endings must be lower case');
}
// Same matching as src/articles.ts: known last word first, otherwise the longest ending.
const singular = nouns.filter((n) => !art.plural.includes(n.id));
const matches = {};
for (const n of singular) {
  const w = n.word.split(' ').pop().toLowerCase();
  const base = singular
    .filter((b) => b !== n && !b.word.includes(' ') && b.word.length >= 3 && w.length > b.word.length && w.endsWith(b.word.toLowerCase()))
    .sort((a, b) => b.word.length - a.word.length)[0];
  if (base) {
    if (base.article !== n.article) err(`articles ${n.id}`, `"${n.article} ${n.word}" looks like a compound of "${base.article} ${base.word}" – article differs`);
    (matches.compound ??= []).push(`${n.word}←${base.word}`);
    continue;
  }
  let best = null;
  for (const r of art.rules) for (const e of r.endings) if (w.endsWith(e) && (!best || e.length > best.e.length)) best = { r, e };
  if (!best) continue;
  if (best.r.strength === 'always' && best.r.article !== n.article)
    err(`articles ${n.id}`, `"${n.article} ${n.word}" breaks rule ${best.r.id} (-${best.e}); mark the rule "mostly"`);
  (matches[best.r.id] ??= []).push(best.r.article === n.article ? n.word : `${n.word}(!${n.article})`);
}
if (process.argv.includes('--articles')) console.log(matches);

// Test „Leben in Deutschland“: catalogue + one translation file per language.
const lid = JSON.parse(readFileSync(join(dir, 'lid', 'questions.json'), 'utf8'));
checkAsOf('lid', lid.asOf);
const lands = new Set(lid.lands.map((l) => l.id));
const lidTr = Object.fromEntries(
  LANGS.map((l) => {
    const f = join(dir, 'lid', `${l}.json`);
    if (!existsSync(f)) err(`lid/${l}.json`, 'missing translation file for this language');
    return [l, existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {}];
  }),
);
for (const q of lid.questions) {
  checkId('lid', q.id);
  if (q.land !== null && !lands.has(q.land)) err(`lid ${q.id}`, `unknown land ${q.land}`);
  if (!q.q || q.o.length !== 4 || q.o.some((o) => !o)) err(`lid ${q.id}`, 'needs a question and 4 options');
  if (q.answer === null ? !q.image : !(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4))
    err(`lid ${q.id}`, 'answer must be 0–3 (or null for picture questions)');
  if (q.updated) checkTr(`lid ${q.id} updated`, q.updated);
  if (q.image) continue;
  for (const l of LANGS) {
    const t = lidTr[l][q.id];
    if (!t?.q || t.o?.length !== 4 || t.o.some((o) => !o)) err(`lid ${q.id}`, `translation ${l} missing or incomplete`);
  }
}
for (const l of LANGS)
  for (const id of Object.keys(lidTr[l])) if (!lid.questions.some((q) => q.id === id)) err(`lid/${l}.json`, `unknown id ${id}`);


// Recordings / pre-generated audio (rec. 17): src/content/audio.json, files in public/audio/.
// Every speaker needs a licence and credit; every file must exist; every text should still occur in the content.
const audio = JSON.parse(readFileSync(join(dir, 'audio.json'), 'utf8'));
const audioDir = join(import.meta.dirname, '..', 'public', 'audio');
const cleanDe = (t) => t.replace(/…/g, '').replace(/\s+/g, ' ').trim(); // same as clean() in src/speech.ts
const texts = new Set();
const collect = (v) => {
  if (typeof v === 'string') texts.add(cleanDe(v));
  else if (Array.isArray(v)) v.forEach(collect);
  else if (v && typeof v === 'object') Object.values(v).forEach(collect);
};
const walk = (d) =>
  readdirSync(d, { withFileTypes: true }).forEach((e) => {
    if (e.isDirectory()) walk(join(d, e.name));
    else if (e.name.endsWith('.json') && e.name !== 'audio.json') collect(JSON.parse(readFileSync(join(d, e.name), 'utf8')));
  });
walk(dir);
for (const [id, sp] of Object.entries(audio.speakers ?? {})) {
  const w = `audio speaker ${id}`;
  if (!sp.name?.trim()) err(w, 'missing name');
  if (!sp.license?.trim()) err(w, 'missing license (e.g. "CC0-1.0", "CC-BY-4.0")');
  if (!sp.by?.trim()) err(w, 'missing "by" (who to credit)');
  if (sp.source !== undefined && !/^https:\/\//.test(sp.source)) err(w, 'source must start with https://');
}
const AUDIO_EXT = /^[\w.-]+\.(opus|ogg|webm|mp3|m4a)$/;
const usedFiles = new Set();
let clipCount = 0;
for (const [text, clips] of Object.entries(audio.clips ?? {})) {
  const w = `audio "${text}"`;
  if (text !== cleanDe(text)) err(w, 'key must be the cleaned German text (no "…", single spaces)');
  else if (!texts.has(text)) warnings.push(`${w}: text no longer occurs in the content – remove or re-record`);
  if (!Array.isArray(clips) || !clips.length) err(w, 'needs at least one clip');
  for (const c of clips ?? []) {
    clipCount++;
    if (!audio.speakers?.[c.speaker]) err(w, `unknown speaker "${c.speaker}"`);
    if (!AUDIO_EXT.test(c.file ?? '')) err(w, `file name "${c.file}" must be a plain name with .opus/.ogg/.webm/.mp3/.m4a`);
    else if (!existsSync(join(audioDir, c.file))) err(w, `file public/audio/${c.file} is missing`);
    else if (statSync(join(audioDir, c.file)).size > 200_000) err(w, `public/audio/${c.file} is larger than 200 KB`);
    if (usedFiles.has(c.file)) err(w, `file ${c.file} is used twice`);
    usedFiles.add(c.file);
  }
}
if (existsSync(audioDir))
  for (const f of readdirSync(audioDir)) if (!usedFiles.has(f)) warnings.push(`public/audio/${f} is not listed in audio.json`);

// Every "icon" in the content must be a name from src/icons.tsx (one consistent line-icon set, no emoji).
const iconNames = new Set(
  [...readFileSync(join(dir, '..', 'icons.tsx'), 'utf8').matchAll(/^ {2}'([a-z0-9-]+)': '/gm)].map((m) => m[1]),
);
const checkIcons = (file, node) => {
  if (Array.isArray(node)) node.forEach((n) => checkIcons(file, n));
  else if (node && typeof node === 'object')
    for (const [k, v] of Object.entries(node)) {
      if (k === 'icon' && typeof v === 'string' && !iconNames.has(v))
        err(`${file}${node.id ? ` ${node.id}` : ''}`, `icon "${v}" is not in src/icons.tsx`);
      else checkIcons(file, v);
    }
};
for (const f of readdirSync(dir).filter((f) => f.endsWith('.json')))
  checkIcons(f, JSON.parse(readFileSync(join(dir, f), 'utf8')));

if (warnings.length) console.warn(`Review due (${warnings.length}):\n- ` + warnings.join('\n- '));
if (errors.length) {
  console.error(`Content check failed (${errors.length}):\n- ` + errors.join('\n- '));
  process.exit(1);
}
const items = [...ids.keys()].filter((id) => /^m\d+l\d+-/.test(id)).length;
console.log(`Content OK: ${files.length} modules, ${items} items, ${lid.questions.length} test questions, ${clipCount} audio clips.`);
