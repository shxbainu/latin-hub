// The answer diff highlights only the letters that differ, ignoring commas, spaces and macrons.
import { diffLetters } from '../src/ui.jsx';
let fails = 0;
const ok = (c, msg) => { if (!c) { fails++; console.log('FAIL ' + msg); } };
const lit = (gold, typed) => [...diffLetters(gold, typed)].map((i) => gold[i]).join('');
ok(lit('spatium, spati, n.', 'saptium spati n.') === 'pa', 'swapped letters, punctuation left out: ' + lit('spatium, spati, n.', 'saptium spati n.'));
ok(lit('spatium, spati, n.', 'spatium spati n') === '', 'missing commas alone are not a mistake');
ok(lit('rēx, rēgis, m.', 'rex regis m') === '', 'macrons optional');
ok(lit('amo', '') === '', 'nothing typed, nothing highlighted');
ok(lit('laudo', 'lando') === 'u', 'one wrong letter');
console.log(fails ? 'FAILS ' + fails : 'diff ok');
