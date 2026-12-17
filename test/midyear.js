// Midyear: sight passages, case / mood labels, history notes.
import { USES, PASSAGES, MARKS, LINES, usesQ, isVerbUse, TAKES, VERB_TAKES, takesQ } from '../src/midyear.js';
import { HISTORY } from '../src/history.js';
import { SHEET_WORDS } from '../src/vocabmiss.js';
import { SETS } from '../src/model.js';
import { LESSONS } from '../src/steplessons.js';
let bad = 0; const fail = (...m) => { bad++; console.log('FAIL', ...m); };
MARKS.forEach((m) => {
  if (!USES[m.code]) fail('unknown use code', m.code, m.la);
  if (!m.sentence.includes('[' + m.word + ']') || /[{}]/.test(m.sentence) || !m.la.includes(m.word)) fail('bad marked sentence', m.sentence);
});
Object.keys(USES).forEach((c) => { if (!MARKS.some((m) => m.code === c)) fail('no example sentence for', c); });
LINES.forEach((l) => { if (!l.en || /[{}]/.test(l.la)) fail('bad line', l.la); });
if (PASSAGES.length < 6) fail('too few passages');
for (let i = 0; i < 300; i++) {
  const m = MARKS[i % MARKS.length], q = usesQ(null, m), ids = q.choices.map((c) => c.id);
  if (ids.length !== 4 || new Set(ids).size !== 4 || !ids.includes(q.answer)) fail('bad choices', q.id, ids);
  if (ids.some((c) => isVerbUse(c) !== isVerbUse(m.code))) fail('noun and verb labels mixed', q.id, ids);
}
['caseuse', 'mooduse'].forEach((t) => { for (let i = 0; i < 50; i++) if (usesQ(t).topic !== t) fail('wrong topic from usesQ', t); });
if (HISTORY.essays.length !== 5 || HISTORY.essays.some((e) => !e.q || !e.thesis || !e.model || e.points.length < 4)) fail('history essays');
const heads = new Set(SETS.filter((s) => +s.short.slice(1) <= 49).flatMap((s) => s.cards.map((c) => c.forms[0])));
SHEET_WORDS.forEach((w) => { if (!heads.has(w)) fail('sheet word not in lessons 1-49', w); });
VERB_TAKES.forEach((v) => {
  if (!heads.has(v.verb)) fail('take verb not in lessons 1-49', v.verb);
  if (v.codes.some((c) => !TAKES[c]) || !/\[[^\]]+\]/.test(v.la)) fail('bad take entry', v.verb);
  for (let i = 0; i < 20; i++) { const q = takesQ(v), ids = q.choices.map((c) => c.id); if (ids.length !== 4 || new Set(ids).size !== 4 || ids.filter((c) => v.codes.includes(c)).length !== 1) fail('bad take choices', v.verb, ids); }
});
// Step lessons: every check has a real answer, every table row matches its columns, history steps have facts.
Object.entries(LESSONS).forEach(([id, L]) => L.steps.forEach((st) => {
  if (st.check && !(st.check.choices[st.check.answer] && st.check.why)) fail('bad lesson check', id, st.h);
  if (st.table && st.table.rows.some((r) => r.length !== st.table.cols.length)) fail('bad lesson table', id, st.h);
  if (st.facts && st.facts.some((f) => !f.trim())) fail('empty fact', id, st.h);
}));
if (!bad) console.log('midyear ok');
process.exitCode = bad ? 1 : 0;
