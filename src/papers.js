// The user's own mistakes from their graded papers (read from photos), turned into retests.
import { autoGrade } from './sentences.js';
import { PAPER_RAW } from './papersdata.js';

export const SECTION_NAME = { vocab: 'Vocab', forms: 'Forms', sentence: 'Translation', subjunctive: 'Subjunctive use', caseuse: 'Case use', mooduse: 'Verb use', history: 'History', other: 'Other' };
export const PAPER = PAPER_RAW.map((m, i) => ({ ...m, key: 'fix|' + i }));

const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
// Right if it matches the answer, any “ / ” alternative, or (for meanings) any comma-separated gloss. Sentences use the word-matching grader.
export function checkFix(m, typed) {
  if (!norm(typed)) return false;
  const alts = [m.right, ...m.right.split(/\s+\/\s+|\s+or\s+/i)];
  if (m.section === 'sentence') return alts.some((en) => autoGrade({ dir: 'la', la: m.prompt, en, key: [] }, typed).verdict === 'right');
  const glosses = m.section === 'vocab' ? alts.flatMap((a) => a.split(/[,;]/)) : [];
  return alts.concat(glosses).some((a) => norm(a) && norm(a) === norm(typed));
}
// Unfixed mistakes first (fixed = right twice in a row), then the rest; at most n.
export function paperItems(store, n = 20) {
  const ok = (store && store.get('hub').paperOk) || {};
  const shuf = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
  const todo = shuf(PAPER.filter((m) => (ok[m.key] || 0) < 2)), done = shuf(PAPER.filter((m) => (ok[m.key] || 0) >= 2));
  return todo.concat(done).slice(0, n).map((m) => ({ kind: 'fix', m, key: m.key, topic: null }));
}
export const paperLeft = (store) => { const ok = store.get('hub').paperOk || {}; return PAPER.filter((m) => (ok[m.key] || 0) < 2).length; };
