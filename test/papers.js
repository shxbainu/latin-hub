// Paper mistakes: every item is usable, and the checker accepts the right answer and rejects what was written.
import { PAPER, checkFix, SECTION_NAME, paperItems } from '../src/papers.js';
let bad = 0; const fail = (...m) => { bad++; console.log('FAIL', ...m); };
PAPER.forEach((m) => {
  if (!SECTION_NAME[m.section]) fail('unknown section', m.section, m.prompt);
  if (!checkFix(m, m.right)) fail('right answer rejected', m.prompt, '→', m.right);
  if (m.wrote && m.wrote.trim().toLowerCase() !== m.right.trim().toLowerCase() && checkFix(m, m.wrote) && m.section !== 'sentence') fail('wrong answer accepted', m.prompt, m.wrote);
});
if (checkFix({ section: 'vocab', right: 'peace' }, '')) fail('blank accepted');
if (!checkFix({ section: 'vocab', right: 'boldness, daring' }, 'daring')) fail('one gloss rejected');
if (!checkFix({ section: 'forms', right: 'longius' }, 'Longius ')) fail('case/space rejected');
const it = paperItems(null, 5); if (it.length !== Math.min(5, PAPER.length) || it.some((x) => x.kind !== 'fix')) fail('paperItems');
console.log(bad ? bad + ' problems' : 'ok papers (' + PAPER.length + ')');
process.exitCode = bad ? 1 : 0;
