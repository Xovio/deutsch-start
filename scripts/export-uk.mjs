// Exports every Ukrainian text (content + UI) as a CSV table for proofreading by a native speaker.
// Columns: where, German, English, Ukrainian, correction, comment – opens in Excel, LibreOffice, Google Sheets.
// Run: npm run export-uk                 → review/uk-review.csv (all texts)
//      npm run export-uk -- m6 m7 ui     → only these areas (file names without .json, "ui" = src/i18n.ts,
//                                           "lid" = test questions in src/content/lid/)
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = join(import.meta.dirname, '..');
const dir = join(root, 'src', 'content');
const only = process.argv.slice(2);
const want = (area) => only.length === 0 || only.includes(area);
const rows = [];

/** Walks a JSON tree; every { uk, en } object becomes a row, with the nearest German text as context. */
// `owner` is the nearest id-path above: course ids (m3l2-pass) are globally unique and stand alone,
// other ids (letter parts, writing steps) are only unique below their parent, e.g. letters:jobcenter/betreff.
function walk(node, path, area, de, owner = area) {
  if (Array.isArray(node)) return node.forEach((x, i) => walk(x, `${path}[${i}]`, area, de, owner));
  if (!node || typeof node !== 'object') return;
  if (typeof node.uk === 'string' && typeof node.en === 'string') {
    rows.push({ area, where: path, de: de ?? '', en: node.en, uk: node.uk });
    return;
  }
  let here = path;
  if (typeof node.id === 'string') here = node.id.startsWith(area) ? node.id : `${owner}${owner === area ? ':' : '/'}${node.id}`;
  for (const [key, value] of Object.entries(node)) {
    const context = typeof node.de === 'string' ? node.de : key === 'titleTr' ? node.title : key === 'label' && node.number ? node.number : de;
    walk(value, `${here}.${key}`, area, context, typeof node.id === 'string' ? here : owner);
  }
}

const files = readdirSync(dir).filter((f) => f.endsWith('.json'));
const order = (f) => (/^m\d+\.json$/.test(f) ? parseInt(f.slice(1)) : 100);
for (const file of files.sort((a, b) => order(a) - order(b) || a.localeCompare(b))) {
  const area = file.replace(/\.json$/, '');
  if (want(area)) walk(JSON.parse(readFileSync(join(dir, file), 'utf8')), area, area, undefined);
}

if (want('lid')) {
  // Test „Leben in Deutschland“: translations live in their own files, keyed by question id.
  const lid = JSON.parse(readFileSync(join(dir, 'lid', 'questions.json'), 'utf8'));
  const [uk, en] = ['uk', 'en'].map((l) => JSON.parse(readFileSync(join(dir, 'lid', `${l}.json`), 'utf8')));
  for (const q of lid.questions) {
    if (q.updated) rows.push({ area: 'lid', where: `lid:${q.id}.updated`, de: q.q, en: q.updated.en, uk: q.updated.uk });
    if (!uk[q.id]) continue;
    rows.push({ area: 'lid', where: `lid:${q.id}.q`, de: q.q, en: en[q.id].q, uk: uk[q.id].q });
    q.o.forEach((o, i) => rows.push({ area: 'lid', where: `lid:${q.id}.o${i + 1}`, de: o, en: en[q.id].o[i], uk: uk[q.id].o[i] }));
  }
}

if (want('ui')) {
  // Node strips the TypeScript types; i18n.ts only imports types.
  const src = readFileSync(join(root, 'src', 'i18n.ts'), 'utf8');
  const { t } = await import(pathToFileURL(join(root, 'src', 'i18n.ts')).href);
  for (const [, key] of src.matchAll(/^ {2}(\w+): \{/gm)) rows.push({ area: 'ui', where: `ui:${key}`, de: '', en: t('en', key), uk: t('uk', key) });
}

const cell = (s) => `"${String(s).replace(/"/g, '""')}"`;
const header = ['Wo / Де', 'Deutsch', 'English', 'Українська (зараз)', 'Виправлення', 'Коментар'];
const csv = [header, ...rows.map((r) => [r.where, r.de, r.en, r.uk, '', ''])].map((r) => r.map(cell).join(',')).join('\r\n');
mkdirSync(join(root, 'review'), { recursive: true });
const out = join(root, 'review', 'uk-review.csv');
writeFileSync(out, '﻿' + csv + '\r\n', 'utf8'); // BOM so Excel detects UTF-8
console.log(`${rows.length} Ukrainian texts → ${out}`);
