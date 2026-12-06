import { SENTENCES, TR_TYPES, hasKey } from '../src/sentences.js';
let bad = 0; const fail = (m) => { bad++; console.log('FAIL', m); };
const types = new Set(TR_TYPES.map(([k]) => k));
const ids = new Set();
SENTENCES.forEach((s) => {
  if (ids.has(s.id)) fail('dup id ' + s.id); ids.add(s.id);
  if (!types.has(s.type) || s.type === 'all') fail('type ' + s.id);
  if (!['la', 'en'].includes(s.dir)) fail('dir ' + s.id);
  if (!s.la || !s.en || !s.tip || !s.key.length) fail('empty ' + s.id);
  if (!hasKey({ key: [s.key[0]] }, s.la) || (s.dir === 'la' && !s.key.every((k) => hasKey({ key: [k] }, s.la)))) fail('key not in Latin ' + s.id + ' ' + s.key.join('/'));
  if (s.lesson < 44 || s.lesson > 49) fail('lesson ' + s.id);
});
if (hasKey({ key: ['caperent'] }, 'ut pontem caperet')) fail('key match too loose');
if (!hasKey({ key: ['interfectus esset'] }, 'Timuit ne INTERFECTUS  esset!')) fail('key match normalizing');
TR_TYPES.slice(1).forEach(([t]) => { if (!SENTENCES.some((s) => s.type === t && s.dir === 'la') || !SENTENCES.some((s) => s.type === t && s.dir === 'en')) fail('both ways for ' + t); });

// Auto-grader: the model answer is right, someone else's sentence is never right, and real mistakes are caught.
import { autoGrade } from '../src/sentences.js';
const ans = (x) => (x.dir === 'la' ? x.en : x.la);
const find = (start) => SENTENCES.find((x) => ans(x) !== undefined && (x.dir === 'la' ? x.la : x.en).startsWith(start));
const v = (start, typed) => autoGrade(find(start), typed).verdict;
SENTENCES.forEach((x) => { if (autoGrade(x, ans(x)).verdict !== 'right') fail('model answer not right ' + x.id); });
SENTENCES.forEach((a) => SENTENCES.forEach((b) => { if (a !== b && a.dir === b.dir && autoGrade(a, ans(b)).verdict === 'right') fail('other sentence graded right ' + a.id + ' ' + b.id); }));
SENTENCES.filter((x) => x.dir === 'la').forEach((x) => { if (autoGrade(x, x.la).verdict !== 'wrong') fail('copying the Latin not wrong ' + x.id); });
const cases = [
  ['Cum multum', 'Although we do not have much grain, nevertheless we will give a large parge to them', 'right'],
  ['Mercatores', 'The merchants came to our city so that they might make money.', 'right'],
  ['Virtus peditum', 'The bravery of our foot soldiers was so great that they were not able to be conquered.', 'right'],
  ['Mercatores', 'The merchants come to our city to make money.', 'close'],
  ['Celerrime', 'He ran very quickly so that he would be caught by his father.', 'wrong'],
  ['Virtus peditum', 'The courage of our infantry was so great that they could be conquered.', 'wrong'],
  ['Cum multum', 'When we have much grain we will give them a large part.', 'wrong'],
  ['I sent a messenger', 'nuntium misi ut hoc nuntiaret', 'right'],
  ['I sent a messenger', 'Nuntium misi ut hoc nuntiet.', 'close'],
  ['She feared that he had', 'Timuit ne interfectus sit.', 'close'],
  ['We fear that they are not', 'Timemus ne fugiant.', 'wrong'],
  ['Cum multum', '', 'wrong'],
];
cases.forEach(([st, t, want]) => { const got = v(st, t); if (got !== want) fail('grade ' + want + ' got ' + got + ': ' + t); });
console.log(SENTENCES.length + ' sentences');
if (bad) console.log('FAILS', bad); else console.log('sentences ok');
