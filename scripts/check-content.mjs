// Validates course content: unique ids, every text in every language, dialog structure.
// Run: npm run check-content (also part of npm run build).
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const LANGS = ['uk', 'en'];
const dir = join(import.meta.dirname, '..', 'src', 'content');
const errors = [];
const ids = new Map();

const err = (where, msg) => errors.push(`${where}: ${msg}`);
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
  checkTr(`${file} title`, m.titleTr);
  checkTr(`${file} info.title`, m.info?.title);
  (m.info?.paragraphs ?? []).forEach((p, i) => checkTr(`${file} info.paragraphs[${i}]`, p));
  for (const l of m.lessons ?? []) {
    const lw = `${file} ${l.id}`;
    checkId(lw, l.id);
    checkTr(`${lw} title`, l.titleTr);
    if (!Array.isArray(l.items) || l.items.length < 4) err(lw, 'needs at least 4 items');
    for (const it of l.items ?? []) {
      checkId(`${lw} item`, it.id);
      if (!it.de?.trim()) err(`${lw} ${it.id}`, 'missing German text');
      checkTr(`${lw} ${it.id}`, it.tr);
      if (it.note) checkTr(`${lw} ${it.id} note`, it.note);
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
if (!/^\d{4}-\d{2}$/.test(kb.asOf ?? '')) err('knowledge', 'asOf must look like "2026-11"');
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

if (errors.length) {
  console.error(`Content check failed (${errors.length}):\n- ` + errors.join('\n- '));
  process.exit(1);
}
const items = [...ids.keys()].filter((id) => /^m\d+l\d+-/.test(id)).length;
console.log(`Content OK: ${files.length} modules, ${items} items.`);
