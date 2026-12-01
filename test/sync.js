// Two devices' copies of a document merge without losing either one's work.
import { mergeDoc } from '../src/store.js';
let fails = 0;
const ok = (c, msg) => { if (!c) { fails++; console.log('FAIL ' + msg); } };
const phone = { t: 5, v2: { cards: { 'amo|le': { S: 3, last: 10 }, 'sum|le': { S: 1, last: 2 } } }, days: { d1: 7 }, mode: 'one', mocks: [1] };
const laptop = { t: 9, v2: { cards: { 'sum|le': { S: 2, last: 8 }, 'do|le': { S: 1, last: 1 } } }, days: { d1: 3, d2: 4 }, mode: 'all', mocks: [1, 2] };
const m = mergeDoc(phone, laptop);
ok(m.v2.cards['amo|le'].last === 10 && m.v2.cards['sum|le'].last === 8 && m.v2.cards['do|le'], 'cards: latest review of each word, none lost');
ok(m.days.d1 === 7 && m.days.d2 === 4, 'days: bigger count each day');
ok(m.mode === 'all' && m.mocks.length === 2 && m.t === 9, 'settings and lists from the newer copy');
const g = mergeDoc({ t: 1, stats: { pres: { r: 9, w: 1, last: [1] } } }, { t: 2, stats: { pres: { r: 2, w: 0, last: [] }, perf: { r: 1, w: 0, last: [] } } });
ok(g.stats.pres.r === 9 && g.stats.perf, 'grammar stats: the copy with more answers');
ok(JSON.stringify(mergeDoc(phone, null)) === JSON.stringify(mergeDoc(phone, {})), 'no account copy yet');
console.log(fails ? 'FAILS ' + fails : 'sync ok');
