// Subjunctive practice: one verb, one requested form, type it.
// Regular verbs come from the grammar engine (legacy.js) and your lesson vocab; the irregular verbs
// (sum, possum, eo, fero, volo, nolo, malo, fio, do, edo and their compounds) are written out here.
import { G, G_RULE, SETS, verbOf, pick, gCheck } from './model.js';

export const SUBJ_TENSES = [['all', 'All'], ['spres', 'Present'], ['simpf', 'Imperfect'], ['sperf', 'Perfect'], ['splup', 'Pluperfect']];
export const SUBJ_VOICES = [['both', 'Both'], ['a', 'Active'], ['p', 'Passive']];
export const SUBJ_VERBS = [['all', 'All verbs'], ['core', 'Common verbs'], ['irr', 'Irregulars only']];
export const SUBJ_FORMS = [['subj', 'Subjunctive'], ['part', 'Participles'], ['inf', 'Infinitives'], ['both', 'Mix'], ['words', 'Key words'], ['tr', 'Translate sentences']];
export const SUBJ_DEFAULT = { form: 'subj', tense: 'all', voice: 'both', verbs: 'all' };
const T4 = ['spres', 'simpf', 'sperf', 'splup'];

/* ---------- irregular verbs ---------- */
const SIM = ['sim', 'sis', 'sit', 'simus', 'sitis', 'sint'];
const ESSEM = ['essem', 'esses', 'esset', 'essemus', 'essetis', 'essent'];
const ERIM = ['erim', 'eris', 'erit', 'erimus', 'eritis', 'erint'];
const ISSEM = ['issem', 'isses', 'isset', 'issemus', 'issetis', 'issent'];
const S = (stem, ends) => ends.map((e) => stem + e);
const six = (gold, alts = []) => gold.map((g, i) => ({ gold: g, ok: [g].concat(alts.map((a) => a[i])) }));
const comp = (sup, aux) => aux.map((a, i) => { const g = i < 3 ? ['us', 'a', 'um'] : ['i', 'ae', 'a']; return { gold: sup + g[0] + ' ' + a, ok: g.map((x) => sup + x + ' ' + a) }; });

export const IRREG = [];
function irr(id, p, m, t, rule, extra) {
  const v = { id, p, m, irr: true, t, rule, pass: !!t['spres-p'], base: false, ...extra };
  IRREG.push(v);
  return v;
}

const RULE_SUM = 'sum: present sim, sis, sit, simus, sitis, sint. Imperfect = esse + endings (essem, esses, esset…). Perfect = fu- + erim, eris… (fuerim). Pluperfect = fu- + issem, isses… (fuissem). A compound keeps the pattern with its prefix: absim, abessem, afuerim, afuissem.';
irr('sum', ['sum', 'esse', 'fui', 'futurum'], 'be', {
  'spres-a': six(SIM), 'simpf-a': six(ESSEM), 'sperf-a': six(S('fu', ERIM)), 'splup-a': six(S('fu', ISSEM)),
}, RULE_SUM, { base: true });
[['absum', 'ab', 'afu', ['absum', 'abesse', 'afui', 'afuturus'], 'be away'],
  ['adsum', 'ad', 'adfu', ['adsum', 'adesse', 'adfui', 'adfuturus'], 'be present'],
  ['desum', 'de', 'defu', ['desum', 'deesse', 'defui', 'defuturus'], 'be lacking'],
  ['praesum', 'prae', 'praefu', ['praesum', 'praeesse', 'praefui', 'praefuturus'], 'be in command of']].forEach(([id, pre, ps, p, m]) => {
  irr(id, p, m, { 'spres-a': six(S(pre, SIM)), 'simpf-a': six(S(pre, ESSEM)), 'sperf-a': six(S(ps, ERIM)), 'splup-a': six(S(ps, ISSEM)) }, RULE_SUM);
});

irr('possum', ['possum', 'posse', 'potui'], 'be able', {
  'spres-a': six(G.IRR.possum.t['spres-a']), 'simpf-a': six(G.IRR.possum.t['simpf-a']), 'sperf-a': six(S('potu', ERIM)), 'splup-a': six(S('potu', ISSEM)),
}, 'possum = pot- + sum, and pot- becomes pos- before s: possim, possem. Perfect potuerim, pluperfect potuissem.', { base: true });

const EO_RULE = 'eo: present eam, eas, eat, eamus, eatis, eant. Imperfect = ire + endings (irem, ires, iret…). Perfect = ierim, ieris… (iverim also exists). Pluperfect = issem, isses… (iissem, ivissem also exist). A compound keeps the pattern: adeam, adirem, adierim, adissem.';
const eoLike = (id, pre, p, m, base) => irr(id, p, m, {
  'spres-a': six(S(pre, ['eam', 'eas', 'eat', 'eamus', 'eatis', 'eant'])),
  'simpf-a': six(S(pre, ['irem', 'ires', 'iret', 'iremus', 'iretis', 'irent'])),
  'sperf-a': six(S(pre, ['ierim', 'ieris', 'ierit', 'ierimus', 'ieritis', 'ierint']), [S(pre, ['iverim', 'iveris', 'iverit', 'iverimus', 'iveritis', 'iverint'])]),
  'splup-a': six(S(pre, ISSEM), [S(pre, ['iissem', 'iisses', 'iisset', 'iissemus', 'iissetis', 'iissent']), S(pre, ['ivissem', 'ivisses', 'ivisset', 'ivissemus', 'ivissetis', 'ivissent'])]),
}, EO_RULE, { base });
eoLike('eo', '', ['eo', 'ire', 'ii', 'itum'], 'go', true);
[['adeo', 'ad', ['adeo', 'adire', 'adii', 'aditum'], 'approach'], ['exeo', 'ex', ['exeo', 'exire', 'exii', 'exitum'], 'go out'],
  ['redeo', 'red', ['redeo', 'redire', 'redii', 'reditum'], 'return'], ['transeo', 'trans', ['transeo', 'transire', 'transii', 'transitum'], 'cross'],
  ['ineo', 'in', ['ineo', 'inire', 'inii', 'initum'], 'enter']].forEach(([id, pre, p, m]) => eoLike(id, pre, p, m, false));

const FERO_RULE = 'fero: present feram, feras, ferat… (fer- + am). Imperfect = ferre + endings (ferrem, ferres…). Perfect = tul- + erim (tulerim); pluperfect = tul- + issem (tulissem). Passive: ferar, ferrer; latus sim; latus essem. Compounds keep the pattern: adferam, adferrem, attulerim.';
const feroLike = (id, st, ps, sup, p, m, base) => irr(id, p, m, {
  'spres-a': six(S(st, ['am', 'as', 'at', 'amus', 'atis', 'ant'])),
  'spres-p': six(S(st, ['ar', 'aris', 'atur', 'amur', 'amini', 'antur'])),
  'simpf-a': six(S(st, ['rem', 'res', 'ret', 'remus', 'retis', 'rent'])),
  'simpf-p': six(S(st, ['rer', 'reris', 'retur', 'remur', 'remini', 'rentur'])),
  'sperf-a': six(S(ps, ERIM)), 'splup-a': six(S(ps, ISSEM)),
  'sperf-p': comp(sup, SIM), 'splup-p': comp(sup, ESSEM),
}, FERO_RULE, { base });
feroLike('fero', 'fer', 'tul', 'lat', ['fero', 'ferre', 'tuli', 'latum'], 'carry, bring', true);
feroLike('adfero', 'adfer', 'attul', 'allat', ['adfero', 'adferre', 'attuli', 'allatum'], 'bring to', false);
feroLike('confero', 'confer', 'contul', 'collat', ['confero', 'conferre', 'contuli', 'collatum'], 'bring together', false);
feroLike('infero', 'infer', 'intul', 'illat', ['infero', 'inferre', 'intuli', 'illatum'], 'inflict', false);
feroLike('refero', 'refer', 'rettul', 'relat', ['refero', 'referre', 'rettuli', 'relatum'], 'bring back', false);
feroLike('defero', 'defer', 'detul', 'delat', ['defero', 'deferre', 'detuli', 'delatum'], 'report', false);

const VNM = 'volo, nolo, malo: present velim / nolim / malim, then -is, -it, -imus, -itis, -int. Imperfect = the infinitive + endings (vellem, nollem, mallem). Perfect voluerim, noluerim, maluerim. Pluperfect voluissem, noluissem, maluissem.';
[['volo', ['volo', 'velle', 'volui'], 'want', 'vel', 'vell', 'volu'], ['nolo', ['nolo', 'nolle', 'nolui'], 'not want', 'nol', 'noll', 'nolu'], ['malo', ['malo', 'malle', 'malui'], 'prefer', 'mal', 'mall', 'malu']].forEach(([id, p, m, a, b, c]) =>
  irr(id, p, m, {
    'spres-a': six(S(a, ['im', 'is', 'it', 'imus', 'itis', 'int'])),
    'simpf-a': six(S(b, ['em', 'es', 'et', 'emus', 'etis', 'ent'])),
    'sperf-a': six(S(c, ERIM)), 'splup-a': six(S(c, ISSEM)),
  }, VNM, { base: true }));

irr('fio', ['fio', 'fieri', 'factus sum'], 'become', {
  'spres-a': six(S('fi', ['am', 'as', 'at', 'amus', 'atis', 'ant'])),
  'simpf-a': six(S('fier', ['em', 'es', 'et', 'emus', 'etis', 'ent'])),
  'sperf-a': comp('fact', SIM), 'splup-a': comp('fact', ESSEM),
}, 'fio: present fiam, fias, fiat… Imperfect fierem, fieres… (fieri + endings). Perfect factus sim; pluperfect factus essem (fio is the passive of facio).', { base: true });

irr('do', ['do', 'dare', 'dedi', 'datum'], 'give', {
  'spres-a': six(S('d', ['em', 'es', 'et', 'emus', 'etis', 'ent'])),
  'spres-p': six(S('d', ['er', 'eris', 'etur', 'emur', 'emini', 'entur'])),
  'simpf-a': six(S('dar', ['em', 'es', 'et', 'emus', 'etis', 'ent'])), 'simpf-p': six(S('dar', ['er', 'eris', 'etur', 'emur', 'emini', 'entur'])),
  'sperf-a': six(S('deder', ['im', 'is', 'it', 'imus', 'itis', 'int'])), 'splup-a': six(S('dediss', ['em', 'es', 'et', 'emus', 'etis', 'ent'])),
  'sperf-p': comp('dat', SIM), 'splup-p': comp('dat', ESSEM),
}, 'do: the a is short, so the present subjunctive is dem, des, det… (not deam). Imperfect darem; perfect dederim; pluperfect dedissem. Passive: der, darer; datus sim; datus essem.', { base: true });

irr('edo', ['edo', 'edere', 'edi', 'esum'], 'eat', {
  'spres-a': six(S('ed', ['am', 'as', 'at', 'amus', 'atis', 'ant']), [S('ed', ['im', 'is', 'it', 'imus', 'itis', 'int'])]),
  'simpf-a': six(S('eder', ['em', 'es', 'et', 'emus', 'etis', 'ent']), [ESSEM]),
  'sperf-a': six(S('ed', ERIM)), 'splup-a': six(S('ed', ISSEM)),
}, 'edo: present edam (or edim); imperfect ederem (or essem, from esse); perfect ederim; pluperfect edissem.', { base: true });

/* ---------- regular verbs ---------- */
const EXTRA_NP = new Set(['consuesco', 'cresco', 'occido']); // no personal passive
let LESSON_POOL = null;
export function lessonVerbs() {
  if (LESSON_POOL) return LESSON_POOL;
  const seen = new Set(), out = [];
  SETS.forEach((s) => s.cards.forEach((c) => {
    const v = verbOf(c);
    if (!v || seen.has(v.id)) return;
    const [f0, inf, pf] = v.p;
    if (/eo$/.test(f0) && /ire$/.test(inf)) return; // eo compounds are written out above
    if (/(ferre|esse|posse|velle|nolle|malle|fieri)$/.test(inf)) return;
    if (!/i$/.test(pf)) return;
    seen.add(v.id); out.push(EXTRA_NP.has(v.id) ? { ...v, np: true } : v);
  }));
  return (LESSON_POOL = out);
}

/* ---------- questions ---------- */
export function formsOf(v, tk) { return v.irr ? v.t[tk] || null : G.TENSES[tk].build(v); }
const PART_RULE = {
  pap: 'Present active participle (-ing): present stem + ns. 1st -ans, 2nd and 3rd -ens, 3rd -io and 4th -iens (vocans, monens, regens, capiens, audiens). Genitive -ntis.',
  ppp: 'Perfect passive participle (having been ___ed): the 4th principal part with -us, -a, -um (vocatus, monitus, rectus, captus, auditus).',
  fap: 'Future active participle (about to ___): the 4th principal part minus -um, plus -urus, -a, -um (vocaturus, moniturus, recturus).',
};
// Participle question: one verb, one of its participles, nominative singular masculine.
export function partQ(cfg, last) {
  const pool = (cfg.verbs === 'core' || cfg.verbs === 'irr' ? G.VERBS : lessonVerbs()).filter((v) => /um$/.test(v.p[3] || ''));
  let v = pick(pool);
  for (let i = 0; i < 20 && last && v.id === last; i++) v = pick(pool);
  const list = G.participles(v), one = pick(list);
  return {
    topic: 'part', part: true, verb: v, key: one.key, head: v.p[0], parts: v.p.filter(Boolean).join(', '), meaning: v.m,
    conj: G.CONJ_NAME[v.k], ask: one.label + ' participle', cell: one.cell, full: list.map((x) => x.cell), list, rule: PART_RULE[one.key], irr: false,
  };
}
// Typed a different participle of the same verb?
const INF_RULE = {
  pa: 'Present active infinitive (to ___): the 2nd principal part (laudare, monere, regere, capere, audire).',
  pp: 'Present passive infinitive (to be ___ed): 1st -ari, 2nd -eri, 4th -iri; 3rd and 3rd -io just -i (laudari, moneri, regi, capi, audiri).',
  fa: 'Perfect active infinitive (to have ___ed): perfect stem (3rd part minus -i) + isse (laudavisse, rexisse).',
  fp: 'Perfect passive infinitive (to have been ___ed): 4th part as -us, -a, -um + esse (laudatus esse).',
  ua: 'Future active infinitive (to be about to ___): 4th part stem + -urus, -a, -um + esse (laudaturus esse).',
};
// Infinitive question: one verb, one of its infinitives (compound ones accept any gender).
export function infQ(cfg, last) {
  const pool = (cfg.verbs === 'core' || cfg.verbs === 'irr' ? G.VERBS : lessonVerbs()).filter((v) => /um$/.test(v.p[3] || ''));
  let v = pick(pool);
  for (let i = 0; i < 20 && last && v.id === last; i++) v = pick(pool);
  const list = G.infinitives(v), one = pick(list);
  return {
    topic: 'inf', part: true, inf: true, verb: v, key: one.key, head: v.p[0], parts: v.p.filter(Boolean).join(', '), meaning: v.m,
    conj: G.CONJ_NAME[v.k], ask: one.label + ' infinitive', cell: one.cell, full: list.map((x) => x.cell), list, rule: INF_RULE[one.key], irr: false,
  };
}
export function diagnosePart(q, typed) {
  const hit = q.list.find((x) => x.key !== q.key && gCheck(x.cell, typed));
  return hit ? { cat: 'tense', msg: 'That is the ' + hit.label + (q.inf ? ' infinitive' : ' participle') + ' (' + hit.cell.gold + ').' } : null;
}

export function subjQ(cfg, last) {
  const c = { ...SUBJ_DEFAULT, ...cfg };
  const mix = c.form === 'both' ? Math.random() : -1;
  if (c.form === 'part' || (mix >= 0 && mix < 0.25)) return partQ(c, last);
  if (c.form === 'inf' || (mix >= 0.25 && mix < 0.5)) return infQ(c, last);
  const tenses = c.tense === 'all' || !T4.includes(c.tense) ? T4 : [c.tense];
  const voices = c.voice === 'both' ? ['a', 'p'] : [c.voice];
  let v = null, tk = null;
  for (let tries = 0; tries < 60 && !v; tries++) {
    const vc = pick(voices), k = pick(tenses) + '-' + vc;
    const irrs = IRREG.filter((x) => x.t[k]);
    let cand = null;
    if (c.verbs === 'irr' || Math.random() < 0.15) cand = irrs.length ? pick(irrs) : null;
    if (!cand && c.verbs !== 'irr') {
      const base = (c.verbs === 'core' ? G.VERBS : lessonVerbs()).filter((x) => !(vc === 'p' && x.np));
      cand = base.length ? pick(base) : null;
    }
    if (!cand || (last && cand.id === last && tries < 40)) continue;
    v = cand; tk = k;
  }
  if (!v) { tk = 'spres-a'; v = G.VERBS[0]; }
  const person = Math.floor(Math.random() * 6);
  const cells = formsOf(v, tk);
  const tenseLabel = G.TENSES[tk].label.replace(v.irr && !v.pass ? / (active|passive)$/ : /$^/, '');
  return {
    topic: 'subj', verb: v, tk, person, head: v.p[0], parts: v.p.filter(Boolean).join(', '), meaning: v.m,
    conj: v.irr ? 'irregular' : G.CONJ_NAME[v.k], personLabel: G.PERSONS[person], tenseLabel,
    ask: G.PERSONS[person] + ' ' + tenseLabel, cell: cells[person], full: cells, rule: v.irr ? v.rule : G_RULE[tk], irr: !!v.irr,
  };
}

// What did you type instead? Looks for the answer among this verb's other forms (irregular verbs only; regular ones use diagnose() in model.js).
export function diagnoseIrr(q, typed) {
  const v = q.verb, tables = Object.entries(v.t);
  const base = G.IRR[v.id];
  if (base) Object.entries(base.t).forEach(([k, cells]) => { if (!v.t[k]) tables.push([k, cells.map(G.simple)]); });
  const isSubj = (k) => /^s(pres|impf|perf|plup)-/.test(k);
  for (const [k, cells] of tables) {
    for (let i = 0; i < 6; i++) {
      if ((k === q.tk && i === q.person) || !G.TENSES[k] || !gCheck(cells[i], typed)) continue;
      const cat = k === q.tk ? 'person' : isSubj(k) !== isSubj(q.tk) ? 'mood' : G.TENSES[k].pass !== G.TENSES[q.tk].pass ? 'voice' : 'tense';
      return { cat, msg: 'You wrote the ' + G.PERSONS[i] + ' ' + G.TENSES[k].label + ' (' + cells[i].gold + ').' };
    }
  }
  return null;
}

/* ---------- guide data (from the notes) ---------- */
export const IRR_GUIDE_ORDER = ['sum', 'possum', 'eo', 'fero', 'volo', 'nolo', 'malo', 'fio', 'do', 'edo'];
const TK_NAME = { 'spres-a': 'Present', 'simpf-a': 'Imperfect', 'sperf-a': 'Perfect', 'splup-a': 'Pluperfect', 'spres-p': 'Present passive', 'simpf-p': 'Imperfect passive', 'sperf-p': 'Perfect passive', 'splup-p': 'Pluperfect passive' };
export function irregGuide(id) {
  const v = IRREG.find((x) => x.id === id);
  if (!v) return null;
  const rows = Object.keys(TK_NAME).filter((k) => v.t[k]).map((k) => [TK_NAME[k], v.t[k].map((c) => c.gold)]);
  return { id, parts: v.p.join(', '), meaning: v.m, rows, rule: v.rule };
}

/* ---------- test-style sentence questions (Mock quiz parts 3 and 4) ---------- */
import { SENTENCES, TR_TYPES, TR_TYPE_NAME } from './sentences.js';
const SUBJ8 = ['spres-a', 'simpf-a', 'sperf-a', 'splup-a', 'spres-p', 'simpf-p', 'sperf-p', 'splup-p'];
const TNAME4 = { spres: 'present', simpf: 'imperfect', sperf: 'perfect', splup: 'pluperfect' };
const findCache = {};
// Which verb, tense and person is this subjunctive? Searches your lesson verbs; null if not found.
export function findSubj(form) {
  if (form in findCache) return findCache[form];
  let hit = null;
  for (const v of IRREG.concat(lessonVerbs(), G.VERBS)) {
    for (const tk of SUBJ8) {
      const cells = v.irr ? v.t[tk] : !(G.TENSES[tk].pass && v.np) && G.TENSES[tk].build(v);
      if (!cells) continue;
      const i = cells.findIndex((c) => gCheck(c, form));
      if (i >= 0) { hit = { v, tk, person: i, cells }; break; }
    }
    if (hit) break;
  }
  return (findCache[form] = hit);
}
const words = (t) => t.replace(/[.,;:!?“”"]/g, '').split(/\s+/).filter(Boolean);
const looksVerb = (w) => w.length >= 4 && /(t|nt|mus|tis|re|ri|isse|bo|bit|o|s)$/.test(w);

// Part 3: a book sentence. "Which word is the subjunctive?" or "What kind of clause?"
export function laSentenceQ(kind) {
  const pool = SENTENCES.filter((s) => s.dir === 'la');
  const s = pick(pool);
  if (kind === 'which') {
    const key = pick(s.key);
    const keyWords = s.key.flatMap((k) => k.toLowerCase().split(' '));
    // Never offer another word that could itself be a subjunctive (pugnemus, legatis…).
    const others = words(s.la).map((w) => w.toLowerCase()).filter((w) => !keyWords.includes(w) && !findSubj(w));
    const verbish = shuffleArr(others.filter(looksVerb)), rest = shuffleArr(others.filter((w) => !looksVerb(w) && w.length > 2));
    const wrong = verbish.concat(rest).filter((w, i, a) => a.indexOf(w) === i).slice(0, 3);
    const choices = shuffleArr([key].concat(wrong)).map((w) => ({ id: w, label: w, sub: '' }));
    return { topic: 'clause', choice: true, laChoices: true, head: null, sentence: s.la, en: s.en, choices, answer: key, prompt: 'Which word is a subjunctive verb?', ask: 'the subjunctive', why: s.tip, id: s.id };
  }
  const key = s.key[0];
  const choices = TR_TYPES.slice(1).map(([k, l]) => ({ id: k, label: l, sub: '' }));
  const marked = s.la.replace(new RegExp('\\b' + key.replace(' ', '\\s+') + '\\b'), '[' + key + ']');
  return { topic: 'clause', choice: true, head: null, sentence: marked, en: s.en, choices, answer: s.type, prompt: 'What kind of clause is the highlighted subjunctive in?', ask: 'kind of clause', why: s.tip, id: s.id };
}
// Part 4: an English sentence; pick the Latin form for the missing verb (same verb and person, four tenses).
export function enSentenceQ() {
  const pool = SENTENCES.filter((s) => s.dir === 'en' && findSubj(s.key[0]));
  const s = pick(pool), key = s.key[0], f = findSubj(key);
  const voice = f.tk.slice(-1);
  const opts = ['spres', 'simpf', 'sperf', 'splup'].map((t) => {
    const tk = t + '-' + voice, cell = formsOf(f.v, tk)[f.person];
    return { id: tk, label: tk === f.tk ? key : cell.gold, sub: '' };
  });
  const blank = s.la.replace(new RegExp('\\b' + key.replace(' ', '\\s+') + '\\b'), '[___]');
  return {
    topic: 'seq', choice: true, laChoices: true, head: null, sentence: blank, en: s.en, showEn: true, choices: opts, answer: f.tk,
    prompt: 'Which Latin verb fits the English?', ask: 'the Latin verb', why: s.tip + ' (' + TNAME4[f.tk.split('-')[0]] + ' subjunctive' + (voice === 'p' ? ', passive' : '') + ')', id: s.id,
  };
}
function shuffleArr(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }

/* ---------- key words for subjunctives (cheat sheet + Key words practice) ---------- */
export const KEY_SIGNALS = [
  ['ut', 'to, so that · so… that · (after fear) that… not', 'purpose, command, result, fear'],
  ['ne', 'not to, so that… not · (after fear) that', 'purpose, command, fear'],
  ['ut non', 'so that… not', 'result'],
  ['qui', 'to (someone who would)', 'purpose'],
  ['cum', 'when, since, although', 'cum clause'],
  ['tamen', 'nevertheless: makes cum “although”', 'cum clause'],
  ['cur', 'why', 'indirect question'],
  ['ubi', 'where', 'indirect question'],
  ['quo', 'where to', 'indirect question'],
  ['quis, quid', 'who, what', 'indirect question'],
  ['quot', 'how many', 'indirect question'],
  ['quantus', 'how great', 'indirect question'],
  ['num', 'whether', 'indirect question'],
  ['utrum… an', 'whether… or', 'indirect question'],
  ['necne', 'or not', 'indirect question'],
  ['ita', 'thus, in this way (so, with a verb)', 'result'],
  ['sic', 'thus, in this way (so, with a verb)', 'result'],
  ['tam', 'so (with an adjective or adverb)', 'result'],
  ['tantus', 'so great, so big', 'result'],
  ['talis', 'such, of such a kind', 'result'],
  ['tot', 'so many', 'result'],
];
export const KEY_VERBS = [
  ['impero', 'order', 'dative', 'ut / ne'],
  ['mando', 'command, entrust', 'dative', 'ut / ne'],
  ['persuadeo', 'persuade', 'dative', 'ut / ne'],
  ['oro', 'beg', 'accusative', 'ut / ne'],
  ['rogo', 'ask', 'accusative', 'ut / ne, or a question word'],
  ['moneo', 'warn, advise', 'accusative', 'ut / ne'],
  ['postulo', 'demand', 'ab / ex + ablative', 'ut / ne'],
  ['quaero', 'seek, ask', 'ab / ex + ablative', 'a question word'],
  ['scio, nescio', 'know, not know', 'no person', 'a question word'],
  ['timeo', 'fear', 'no person', 'ne = that · ut = that… not'],
  ['accidit', 'it happens', 'no person', 'ut: it happened that'],
  ['efficio', 'bring about', 'no person', 'ut: bring it about that'],
];
const uniqVals = (rows, i) => [...new Set(rows.map((r) => r[i]))];
function mcq(right, pool, n = 4) {
  const wrong = shuffleArr(pool.filter((x) => x !== right)).slice(0, n - 1);
  return shuffleArr([right].concat(wrong)).map((x) => ({ id: x, label: x }));
}
// Words that get mixed up: a meaning question uses the others in the group as its wrong answers.
export const KEY_MIX = [
  ['ita', 'sic', 'tam', 'tantus', 'talis', 'tot'], ['ut', 'ne', 'ut non', 'qui'], ['cur', 'ubi', 'quo', 'quis, quid', 'quot', 'quantus'],
  ['num', 'utrum… an', 'necne'], ['cum', 'tamen'], ['quantus', 'tantus'], ['quot', 'tot'],
  ['impero', 'mando', 'persuadeo', 'moneo'], ['oro', 'rogo', 'quaero', 'postulo'], ['scio, nescio', 'timeo', 'accidit', 'efficio'],
];
const KEY_SAME = { ita: 'sic', sic: 'ita' }; // same meaning, so never each other's wrong answer
function meaningChoices(la, en, rows) {
  const mates = new Set(KEY_MIX.filter((g) => g.includes(la)).flat());
  const ok = (r) => r[0] !== la && r[0] !== KEY_SAME[la];
  const rivals = shuffleArr(rows.filter((r) => ok(r) && mates.has(r[0])).map((r) => r[1]));
  const rest = shuffleArr(rows.filter((r) => ok(r) && !mates.has(r[0])).map((r) => r[1]));
  return shuffleArr([en].concat([...new Set(rivals.concat(rest))].slice(0, 3))).map((x) => ({ id: x, label: x }));
}
export const isMixed = (la) => KEY_MIX.some((g) => g.includes(la));
const NEXT = { 'ut / ne': 'ut / ne (an order or request)', 'a question word': 'a question word (an indirect question)' };
// The whole fact about a word in one line, shown when it's taught and after every answer.
export const keyFact = (la, cs, then) => cs === 'no person' ? la + ' (no person) → ' + then : la + ' + ' + cs + ' (the person) → ' + then;
// Every question the Key words practice can ask, each with one right answer. Meanings are always Latin → English.
export function keyWordDeck() {
  const out = [];
  KEY_SIGNALS.forEach(([la, en, cl]) => {
    const item = 'S:' + la, note = la + ' = ' + en + ' · clause: ' + cl;
    out.push({ item, id: 'm:' + la, show: la, la: true, ask: 'What does ' + la + ' mean?', answer: en, choices: meaningChoices(la, en, KEY_SIGNALS), note, mixed: isMixed(la) });
    // Only words that start one kind of clause, so there is exactly one right answer.
    if (!cl.includes(',')) out.push({ item, id: 'c:' + la, show: la, la: true, ask: 'What kind of clause does ' + la + ' start?', answer: cl, choices: mcq(cl, uniqVals(KEY_SIGNALS, 2).filter((x) => !x.includes(','))), note });
  });
  KEY_VERBS.forEach(([la, en, cs, then]) => {
    const item = 'V:' + la, note = keyFact(la, cs, then) + ' · means ' + en;
    out.push({ item, id: 'vm:' + la, show: la, la: true, ask: 'What does ' + la + ' mean?', answer: en, choices: meaningChoices(la, en, KEY_VERBS), note, mixed: isMixed(la) });
    if (cs !== 'no person') out.push({ item, id: 'vc:' + la, show: la, la: true, ask: 'With ' + la + ', which case is the person (the one being ordered, asked or persuaded)?', answer: cs, choices: mcq(cs, uniqVals(KEY_VERBS, 2).filter((x) => x !== 'no person')), note });
    if (NEXT[then]) out.push({ item, id: 'vt:' + la, show: la, la: true, ask: 'What starts the clause after ' + la + '?', answer: NEXT[then], choices: shuffleArr(Object.values(NEXT)).map((x) => ({ id: x, label: x })), note });
  });
  return shuffleArr(out);
}

// After a wrong pick: what the picked choice actually belongs to, so the miss still teaches something.
export function keyPickNote(q, id) {
  const kind = q.id.split(':')[0];
  const list = (xs) => xs.join(', ');
  const sig = (i) => KEY_SIGNALS.filter((r) => r[i] === id).map((r) => r[0]);
  const verb = (i) => KEY_VERBS.filter((r) => r[i] === id).map((r) => r[0]);
  if (kind === 'm') return '“' + id + '” is ' + list(sig(1)) + '.';
  if (kind === 'c') return id + ' clauses start with ' + list(sig(2)) + '.';
  if (kind === 'vm') return '“' + id + '” is ' + list(verb(1)) + '.';
  if (kind === 'vc') return id + ' goes with ' + list(verb(2)) + '.';
  if (kind === 'vt') { const k = Object.keys(NEXT).find((x) => NEXT[x] === id); return k + ' comes after ' + list(verb(3).length ? verb(3) : KEY_VERBS.filter((r) => r[3] === k).map((r) => r[0])) + '.'; }
  return '';
}

// Memory hooks for Learn mode.
const KEY_HOOK = {
  ut: 'ut + subjunctive: “to” or “so that” (purpose, command), “so… that” after a so-word (result). After a fear verb it flips: “that… not”.', ne: 'ne = no / not. After a fear verb it flips: “that”.', 'ut non': 'A result’s “not” is ut non, never ne.', qui: 'After sending someone: misit qui nuntiaret = he sent someone to report.',
  cum: 'cum + a subjunctive verb = when / since / although (with an ablative noun it’s just “with”).', tamen: 'tamen in the main clause flips cum to “although”.',
  cur: 'CURious? → why?', ubi: 'UBIquitous = everywhere → where?', quo: '“Quo vadis?” = where are you going?', 'quis, quid': 'quid pro quo = “what for what”.',
  quot: 'QUOTa, QUOTient → how many.', quantus: 'QUANTity → how great, how much.', num: 'num asks “whether” in an indirect question.',
  'utrum… an': 'utrum = which of two → whether this… or that.', necne: 'nec + ne → or not.', ita: '“ita est” = it is so.', sic: '[sic] in English = “thus, written so”.',
  tam: 'tam goes before an adjective or adverb: tam fortis = so brave.', tantus: 'tantus ↔ quantus: so great ↔ how great.', talis: 'talis ↔ qualis: such ↔ what sort.', tot: 'TOTal → so many.',
  impero: 'An emperor gives orders TO people → dative.', mando: 'A mandate is an order → dative, like impero.', persuadeo: 'You persuade TO someone: persuadeo tibi → dative.',
  oro: 'An orator begs and pleads. You beg someone directly → accusative.', rogo: 'interROGate: ask someone directly → accusative.', moneo: 'MONitor: warn someone → accusative.',
  postulo: 'POSTULate: demand something FROM someone → ab.', quaero: 'QUERy, QUEst: ask FROM someone → ex / ab.', 'scio, nescio': 'SCIence = knowing.',
  timeo: 'TIMid = afraid. ne means “that” here, the opposite of what it looks like.', accidit: 'An ACCIDent is something that happens.', efficio: 'EFFect: bring something about.',
};
// Everything Learn mode teaches, one entry per word.
export const KEY_ITEMS = KEY_SIGNALS.map(([la, en, cl]) => ({ id: 'S:' + la, la, en, info: [['Clause', cl]], hook: KEY_HOOK[la] }))
  .concat(KEY_VERBS.map(([la, en, cs, then]) => ({ id: 'V:' + la, la, en, rule: keyFact(la, cs, then), info: [['Person in', cs], ['Then', then]], hook: KEY_HOOK[la] })));
