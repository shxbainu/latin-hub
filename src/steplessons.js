// Step-by-step lessons: one idea per step, a small table, then a question you must answer before moving on.
// In table cells "reg|it" shows the stem plain and the ending highlighted.
import { HISTORY } from './history.js';

const PERSONS = ['I', 'you', 'he / she / it', 'we', 'you all', 'they'];

export const LESSONS = {
  conj: {
    title: '3rd and 4th conjugation, step by step',
    sub: 'rego, capio, audio: where their endings differ from amo and moneo',
    steps: [
      {
        h: 'Which conjugation is it?',
        say: 'Look at the first two principal parts. The infinitive (2nd part) tells you almost everything.',
        table: {
          cols: ['', '1st part', 'Infinitive', 'How to spot it'],
          rows: [
            ['1st', 'am|o', 'am|āre', '-āre'],
            ['2nd', 'mon|eo', 'mon|ēre', '-eo and -ēre'],
            ['3rd', 'reg|o', 'reg|ere', '-o and short -ere'],
            ['3rd -io', 'cap|io', 'cap|ere', '-io but short -ere'],
            ['4th', 'aud|io', 'aud|īre', '-io and -īre'],
          ],
          hot: [2, 3, 4],
        },
        tip: '2nd vs 3rd: moneo has -eo, rego just -o. 3rd -io vs 4th: both end in -io, so check the infinitive: capere vs audire.',
        check: { q: 'duco, ducere: which conjugation?', choices: ['1st', '2nd', '3rd', '4th'], answer: 2, why: '-o and short -ere = 3rd, like rego.' },
      },
      {
        h: 'Present tense: 3rd’s vowel changes',
        say: '3rd conjugation endings are -o, -is, -it, -imus, -itis, -unt. capio and audio use the same endings but keep an i in “I” and “they”.',
        table: {
          cols: ['', 'amo (1st)', 'rego (3rd)', 'capio (3rd -io)', 'audio (4th)'],
          rows: PERSONS.map((p, i) => [p,
            'am|' + ['o', 'as', 'at', 'amus', 'atis', 'ant'][i],
            'reg|' + ['o', 'is', 'it', 'imus', 'itis', 'unt'][i],
            'cap|' + ['io', 'is', 'it', 'imus', 'itis', 'iunt'][i],
            'aud|' + ['io', 'is', 'it', 'imus', 'itis', 'iunt'][i]]),
          hot: [5],
        },
        tip: 'Watch “they”: regunt, but capiunt and audiunt.',
        check: { q: '“they lead” (duco, ducere)', choices: ['ducant', 'ducunt', 'ducent', 'duciunt'], answer: 1, why: '3rd conjugation “they” = -unt: ducunt. (ducent = they will lead; ducant = subjunctive.)' },
      },
      {
        h: 'Imperfect: the easy one',
        say: 'Add -ebam, -ebas, -ebat… capio and audio squeeze in an i first: -iebam.',
        table: {
          cols: ['', 'rego', 'capio', 'audio'],
          rows: PERSONS.map((p, i) => [p, ...['reg|e', 'cap|ie', 'aud|ie'].map((s) => s + ['bam', 'bas', 'bat', 'bamus', 'batis', 'bant'][i])]),
        },
        tip: 'Imperfect = “was ___ing”: regebat = he was ruling.',
        check: { q: '“he was hearing” (audio)', choices: ['audebat', 'audiebat', 'audiet', 'audivit'], answer: 1, why: '4th adds the i: aud-ie-bat.' },
      },
      {
        h: 'Future: the biggest trap',
        say: '1st and 2nd make the future with -bo, -bis, -bit. 3rd and 4th don’t: they use ONE a, then all e’s: -am, -es, -et, -emus, -etis, -ent.',
        table: {
          cols: ['', 'amo (1st)', 'rego (3rd)', 'audio (4th)'],
          rows: PERSONS.map((p, i) => [p,
            'am|' + ['abo', 'abis', 'abit', 'abimus', 'abitis', 'abunt'][i],
            'reg|' + ['am', 'es', 'et', 'emus', 'etis', 'ent'][i],
            'aud|' + ['iam', 'ies', 'iet', 'iemus', 'ietis', 'ient'][i]]),
          hot: [2],
        },
        tip: 'So reget does NOT mean “he rules”. It means “he will rule”. capiet = he will take.',
        check: { q: 'reget means…', choices: ['he rules', 'he will rule', 'he was ruling', 'let him rule'], answer: 1, why: '3rd conjugation future: reg-et = he will rule. “He rules” is regit.' },
      },
      {
        h: 'The vowel trick',
        say: 'The same ending means different things in different conjugations. Find the conjugation first, then read the vowel.',
        table: {
          cols: ['Ending', '1st (amo)', '2nd (moneo)', '3rd / 4th (rego, audio)'],
          rows: [
            ['-et', 'am|et = subjunctive', 'mon|et = present', 'reg|et, aud|iet = future'],
            ['-at', 'am|at = present', 'mone|at = subjunctive', 'reg|at, audi|at = subjunctive'],
          ],
        },
        tip: 'Present subjunctive vowels, in order 1st, 2nd, 3rd, 3rd -io, 4th: amEt, monEAt, regAt, capIAt, audIAt. Say it as “we fear a liar”: e, ea, a, ia, ia.',
        check: { q: 'regat is…', choices: ['present', 'future', 'subjunctive', 'imperfect'], answer: 2, why: 'In 3rd conjugation, a = subjunctive. Present is regit, future is reget.' },
      },
      {
        h: 'Subjunctives in 3rd and 4th',
        say: 'Present subjunctive: swap in an a. Imperfect subjunctive: infinitive + -m, -s, -t…',
        table: {
          cols: ['', 'Present subj.', 'Imperfect subj.'],
          rows: [
            ['rego', 'reg|am, reg|as, reg|at…', 'reger|em, reger|es, reger|et…'],
            ['capio', 'capi|am, capi|as, capi|at…', 'caper|em, caper|es, caper|et…'],
            ['audio', 'audi|am, audi|as, audi|at…', 'audir|em, audir|es, audir|et…'],
          ],
        },
        tip: 'regam / capiam / audiam can be future OR present subjunctive (only the “I” form). After ut, ne or cum it’s the subjunctive.',
        check: { q: '…ut urbem ___ (so that he may take; capio)', choices: ['capit', 'capiet', 'capiat', 'capat'], answer: 2, why: 'Present subjunctive of capio: capi-a-t.' },
      },
      {
        h: 'Passive and passive infinitive',
        say: 'Passive endings: -r, -ris, -tur, -mur, -mini, -ntur. Two traps in 3rd: “you are ___ed” uses e, and the passive infinitive is just -i.',
        table: {
          cols: ['', 'Active', 'Passive'],
          rows: [
            ['he', 'reg|it', 'reg|itur'],
            ['they', 'reg|unt', 'reg|untur'],
            ['you', 'reg|is', 'reg|eris'],
            ['to ___', 'reg|ere', 'reg|i'],
            ['to ___ (4th)', 'aud|ire', 'aud|iri'],
            ['to ___ (1st)', 'am|are', 'am|ari'],
          ],
          hot: [2, 3],
        },
        tip: '3rd conjugation: regi = to be ruled, mitti = to be sent, capi = to be taken. Everyone else: -ri.',
        check: { q: '“to be sent” (mitto, mittere)', choices: ['mittiri', 'mitti', 'mittere', 'missus'], answer: 1, why: '3rd conjugation passive infinitive is just -i: mitti.' },
      },
      {
        h: 'Commands',
        say: 'To one person: the infinitive minus -re. To more than one: add -te (3rd changes e to i).',
        table: {
          cols: ['', 'One person', 'More than one'],
          rows: [['amo', 'am|a', 'am|ate'], ['moneo', 'mon|e', 'mon|ete'], ['rego', 'reg|e', 'reg|ite'], ['capio', 'cap|e', 'cap|ite'], ['audio', 'aud|i', 'aud|ite']],
        },
        tip: 'Four short ones to memorize: dic (say!), duc (lead!), fac (do!), fer (carry!).',
        check: { q: '“Lead!” (to one person)', choices: ['duce', 'duc', 'ducite', 'ducis'], answer: 1, why: 'duco is one of the four short ones: duc.' },
      },
      {
        h: 'The perfect: normal for everyone',
        say: 'Take the 3rd principal part, drop the -i, and add the same endings for every conjugation. Only the stem is weird, which is why principal parts matter.',
        table: {
          cols: ['', 'rego → rexi', 'capio → cepi', 'audio → audivi'],
          rows: PERSONS.map((p, i) => [p, ...['rex|', 'cep|', 'audiv|'].map((s) => s + ['i', 'isti', 'it', 'imus', 'istis', 'erunt'][i])]),
        },
        tip: 'Pluperfect adds -eram (rexeram), future perfect -ero (rexero), perfect subjunctive -erim (rexerim), pluperfect subjunctive -issem (rexissem).',
        check: { q: 'capio, capere, cepi, captum: “he took”', choices: ['capit', 'capiet', 'cepit', 'captus'], answer: 2, why: 'Perfect = 3rd principal part cep- + -it.' },
      },
    ],
  },
  pron: {
    title: 'Personal pronouns, step by step',
    sub: 'ego, tu, nos, vos, sui, is / ea / id (Jenney ch. 25–28)',
    steps: [
      {
        h: 'ego and nos: I and we',
        say: 'Learn the column top to bottom. The case tells you the English.',
        table: { cols: ['Case', 'English', 'I (sing.)', 'we (plural)'], rows: [['Nom.', 'I / we', 'ego', 'nos'], ['Gen.', 'of me / of us', 'mei', 'nostrum'], ['Dat.', 'to, for me / us', 'mihi', 'nobis'], ['Acc.', 'me / us', 'me', 'nos'], ['Abl.', 'by, with me / us', 'me', 'nobis']], hot: [2] },
        tip: 'mihi = to me. You missed this on your Jenney test.',
        check: { q: 'Librum ___ dedit. (He gave the book to me.)', choices: ['me', 'mihi', 'mei', 'ego'], answer: 1, why: '“to me” = dative = mihi.' },
      },
      {
        h: 'tu and vos: you and you all',
        say: 'Same pattern as ego: mihi → tibi, me → te, nobis → vobis.',
        table: { cols: ['Case', 'English', 'you (sing.)', 'you all (plural)'], rows: [['Nom.', 'you', 'tu', 'vos'], ['Gen.', 'of you', 'tui', 'vestrum'], ['Dat.', 'to, for you', 'tibi', 'vobis'], ['Acc.', 'you', 'te', 'vos'], ['Abl.', 'by, with you', 'te', 'vobis']], hot: [1, 2] },
        tip: 'tui and vobis were both on your test. vos is both nominative and accusative.',
        check: { q: 'Vos video. means…', choices: ['I see you (one person)', 'I see you all', 'You all see me', 'I see them'], answer: 1, why: 'vos = you all; here it’s accusative, the thing seen.' },
      },
      {
        h: 'sui: himself, herself, themselves',
        say: 'sui points back to the subject of the sentence. It has no nominative, and singular and plural look the same.',
        table: { cols: ['Case', 'English', 'Form'], rows: [['Nom.', '(none)', '—'], ['Gen.', 'of himself', 'sui'], ['Dat.', 'to himself', 'sibi'], ['Acc.', 'himself', 'se'], ['Abl.', 'by himself', 'se']] },
        tip: 'se vs eum: Caesar se defendit = Caesar defended himself. Caesar eum defendit = Caesar defended him (someone else).',
        check: { q: 'Marcus se laudat. means…', choices: ['Marcus praises him (someone else)', 'Marcus praises himself', 'They praise Marcus', 'Marcus is praised'], answer: 1, why: 'se points back to the subject, Marcus.' },
      },
      {
        h: 'is, ea, id: he, she, it (singular)',
        say: 'Used for “he / she / it” and “that”. Genitive eius and dative ei are the same for all three genders.',
        table: { cols: ['Case', 'he (m.)', 'she (f.)', 'it (n.)'], rows: [['Nom.', 'is', 'ea', 'id'], ['Gen.', 'eius', 'eius', 'eius'], ['Dat.', 'ei', 'ei', 'ei'], ['Acc.', 'eum', 'eam', 'id'], ['Abl.', 'eo', 'ea', 'eo']], hot: [1, 2] },
        tip: 'eius = his / her / its (someone else’s).',
        check: { q: 'Puellam vidi et ___ laudavi. (I praised her.)', choices: ['ea', 'eam', 'eius', 'ei'], answer: 1, why: '“her” as the object = accusative feminine = eam.' },
      },
      {
        h: 'is, ea, id: they (plural)',
        say: 'Plural genitive: eorum / earum = their. Dative and ablative are eis for everything.',
        table: { cols: ['Case', 'they (m.)', 'they (f.)', 'they (n.)'], rows: [['Nom.', 'ei', 'eae', 'ea'], ['Gen.', 'eorum', 'earum', 'eorum'], ['Dat.', 'eis', 'eis', 'eis'], ['Acc.', 'eos', 'eas', 'ea'], ['Abl.', 'eis', 'eis', 'eis']], hot: [1, 3] },
        tip: 'ea can be “she” (nom. sing.), “by her” (abl. sing.) or “they / them” (neuter plural). Let the verb decide.',
        check: { q: 'Milites vidi et ___ vocavi. (I called them.)', choices: ['ei', 'eorum', 'eos', 'eis'], answer: 2, why: '“them” as the object, masculine = eos.' },
      },
      {
        h: '“my, your, his own”: these are adjectives',
        say: 'For “my / your / our” use an adjective that matches the noun, not the genitive pronoun.',
        table: { cols: ['English', 'Latin', 'Example'], rows: [['my', 'meus, -a, -um', 'mea mater'], ['your', 'tuus, -a, -um', 'tuus frater'], ['our', 'noster, -tra, -trum', 'nostri milites'], ['your (all)', 'vester, -tra, -trum', 'vestra urbs'], ['his / her / their OWN', 'suus, -a, -um', 'suam matrem amat'], ['his / her (someone else’s)', 'eius', 'matrem eius amat']], hot: [4, 5] },
        tip: 'nostrum / vestrum mean “of us / of you”: nemo nostrum = none of us.',
        check: { q: 'Marcus loves his (own) mother: Marcus matrem ___ amat.', choices: ['eius', 'suam', 'sui', 'eam'], answer: 1, why: 'His OWN = suus, matching matrem: suam. eius would be someone else’s mother.' },
      },
      {
        h: 'cum sticks on the end',
        say: 'With a personal pronoun, cum goes after it as one word.',
        table: { cols: ['English', 'Latin'], rows: [['with me', 'me|cum'], ['with you', 'te|cum'], ['with himself', 'se|cum'], ['with us', 'nobis|cum'], ['with you all', 'vobis|cum']] },
        tip: 'Everywhere else cum goes first: cum amicis.',
        check: { q: '“with us”', choices: ['cum nos', 'nobiscum', 'noscum', 'cum nobis'], answer: 1, why: 'cum sticks on the end: nobiscum.' },
      },
    ],
  },
};

// History: each essay as a lesson, one point per step, with a question on the fact that proves it.
const HQ = [
  [
    { q: 'Why did Rome avoid governing directly?', choices: ['It had no civil service', 'The Senate forbade it', 'The Greeks refused', 'It had no army there'], answer: 0 },
    { q: 'What were civitates foederatae?', choices: ['Tax-paying subjects', 'States allied by treaty, no taxes', 'Client kings', 'Tax collectors'], answer: 1 },
    { q: 'What set a province’s taxes, borders and laws?', choices: ['The mos maiorum', 'The lex provinciae', 'The Lex Oppia', 'The publicani'], answer: 1 },
    { q: 'Verres is your example of…', choices: ['a fair governor', 'a corrupt governor', 'a client king', 'a Greek teacher'], answer: 1 },
  ],
  [
    { q: 'mos maiorum means…', choices: ['the greatest custom', 'custom of the ancestors', 'more money', 'law of the province'], answer: 1 },
    { q: 'pietas means…', choices: ['courage', 'seriousness', 'duty to gods, family and country', 'self-control'], answer: 2 },
    { q: 'Livy says foreign luxury came to Rome with…', choices: ['Greek slaves', 'the army back from Asia', 'Carthage', 'the publicani'], answer: 1 },
    { q: 'Cato’s complaint: a jar of pickled fish cost as much as…', choices: ['a house', 'a pair of oxen', 'a slave', 'a farm'], answer: 1 },
  ],
  [
    { q: 'About how much of Italy was enslaved (class notes)?', choices: ['1–2%', '15–25%', 'half', '75%'], answer: 1 },
    { q: 'latifundia are…', choices: ['huge slave-worked estates', 'tax collectors', 'slave markets', 'small family farms'], answer: 0 },
    { q: 'Why were landless soldiers dangerous?', choices: ['They joined Carthage', 'They were loyal to their general, not Rome', 'They became slaves', 'They left Italy'], answer: 1 },
    { q: 'Which two writers were slaves?', choices: ['Cato and Ennius', 'Livius Andronicus and Terence', 'Livy and Sallust', 'Plautus and Polybius'], answer: 1 },
  ],
  [
    { q: '“Graecia capta ferum victorem cepit” means…', choices: ['Rome captured Greece forever', 'Captured Greece captured its wild conqueror', 'Greece and Rome were allies', 'Greece defeated Rome in war'], answer: 1 },
    { q: 'Who translated the Odyssey into Latin?', choices: ['Ennius', 'Livius Andronicus', 'Plautus', 'Cato'], answer: 1 },
    { q: 'Plautus and Terence copied…', choices: ['Greek New Comedy', 'Greek tragedy', 'Roman satire', 'Homer'], answer: 0 },
    { q: 'Which philosophy did Romans like (duty)?', choices: ['Epicureanism', 'Cynicism', 'Stoicism', 'Skepticism'], answer: 2 },
  ],
  [
    { q: 'Zoch says the quarrel between Cato and Scipio…', choices: ['started a war', 'sums up the social turmoil of the time', 'ended the republic', 'was about Carthage'], answer: 1 },
    { q: 'Which shows Cato’s old Roman ways?', choices: ['Wore Greek slippers', 'Sold a fancy Babylonian robe and taught his own son', 'Hired a Greek tutor', 'Spent money on theater'], answer: 1 },
    { q: 'Cato (Scipio’s quaestor) reported him in Sicily for…', choices: ['stealing loot', 'wasting money on theater and athletics', 'losing a battle', 'bribing judges'], answer: 1 },
    { q: 'Where did Scipio go at the end?', choices: ['Carthage', 'Greece', 'Liternum: “ungrateful Rome”', 'Asia'], answer: 2 },
  ],
];
HISTORY.essays.forEach((e, i) => {
  LESSONS['h' + (i + 1)] = {
    title: 'History question ' + (i + 1),
    sub: e.q,
    history: true,
    steps: [
      { h: 'What they’re really asking', say: e.plan.gist, tip: 'Remember it as: ' + e.plan.hook },
      ...e.plan.steps.map(([say, proof], k) => ({
        h: 'Point ' + (k + 1) + ' of ' + e.plan.steps.length,
        say,
        facts: proof.split(/ · |(?<=\.) (?=[A-Z“])/),
        check: { ...HQ[i][k], why: proof },
      })),
      { h: 'Your last sentence', say: e.plan.end, tip: 'Now close this and say all ' + e.plan.steps.length + ' points out loud, each with one fact. Then write it in 7 minutes.' },
    ],
  };
});
