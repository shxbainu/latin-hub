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
console.log(SENTENCES.length + ' sentences');
if (bad) console.log('FAILS', bad); else console.log('sentences ok');
