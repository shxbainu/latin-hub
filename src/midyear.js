// Midyear: sight passages on Chapter 15 history, with words labeled for case / mood and use (exam part 4).
// In a line, {word:code} marks a word to label; everything else is plain text.

export const USES = {
  'nom-subj': ['Nominative: subject', 'Does the action of the verb.'],
  'nom-pred': ['Nominative: predicate nominative', 'Renames the subject after sum, or a passive like factus est.'],
  appos: ['Apposition (same case as the noun it renames)', 'A noun next to another noun, in the same case, renaming it: Caesar, dux Romanorum = Caesar, the general of the Romans.'],
  'gen-poss': ['Genitive: possession', '“of”: whose it is or what it belongs to.'],
  'gen-part': ['Genitive: partitive (of the whole)', 'The whole that a part is taken from: pars militum = part of the soldiers.'],
  'gen-desc': ['Genitive of description', 'A noun + adjective describing a person or thing: vir magnae virtutis = a man of great courage.'],
  'dat-io': ['Dative: indirect object', '“to / for” someone, with verbs of giving, showing, telling.'],
  'dat-verb': ['Dative with a special verb', 'impero, persuadeo, noceo, pareo, credo, faveo… take the dative.'],
  'dat-adj': ['Dative with an adjective', 'amicus, inimicus, similis, gratus + dative: friendly to.'],
  'dat-comp': ['Dative with a compound verb', 'Verbs with a prefix (prae-, inter-, ob-, sub-…): Labienum castris praefecit = he put Labienus in charge of the camp.'],
  'dat-purp': ['Dative of purpose (double dative)', 'What something is FOR, often with a dative of the person too: legionem auxilio misit = he sent a legion as (for) help.'],
  'dat-poss': ['Dative of possession', 'With a form of sum, the owner is dative: mihi est liber = I have a book.'],
  'acc-do': ['Accusative: direct object', 'Receives the action of the verb.'],
  'acc-to': ['Accusative: place to which', 'Motion toward: in / ad + accusative, or a city name alone (Romam).'],
  'acc-time': ['Accusative: extent of time', 'How long: multas horas = for many hours.'],
  'acc-space': ['Accusative: extent of space', 'How far or how big: tria milia passuum = (for) three miles; decem pedes altus = ten feet high.'],
  'acc-inf': ['Accusative: subject of an infinitive', 'In indirect statement or after iubeo, the infinitive’s subject is accusative.'],
  'acc-two': ['Accusative: predicate accusative (two accusatives)', 'With call, name, elect, make: Caesarem consulem creaverunt = they elected Caesar consul. consulem is the 2nd accusative.'],
  'acc-prep': ['Accusative with a preposition', 'ad, ante, apud, circum, contra, inter, ob, per, post, propter, trans take the accusative: trans flumen = across the river.'],
  'abl-means': ['Ablative of means', 'With what thing, no preposition: gladiis = with swords.'],
  'abl-manner': ['Ablative of manner', 'How it is done: (cum +) a noun with an adjective, magna virtute = with great courage.'],
  'abl-acc': ['Ablative of accompaniment', 'With whom: cum + a person or an army.'],
  'abl-agent': ['Ablative of agent', 'By whom, with a passive verb: a / ab + a person.'],
  'abl-when': ['Ablative of time when', 'When it happened: eodem anno = in the same year.'],
  'abl-within': ['Ablative of time within which', 'Within how long: paucis diebus = within a few days.'],
  'abl-where': ['Ablative: place where', 'Where: in + ablative.'],
  'abl-from': ['Ablative: place from which', 'Motion away: a / ab, e / ex, de + ablative, or a city name alone (Roma).'],
  'abl-sep': ['Ablative of separation', 'Freed or kept from something: periculo liberavit = freed from danger.'],
  'abl-cause': ['Ablative of cause', 'WHY, with no preposition: timore fugerunt = they fled because of fear.'],
  'abl-resp': ['Ablative of respect', 'In what way / in what respect: virtute superabant = they surpassed (them) in courage.'],
  'abl-desc': ['Ablative of description', 'Like the genitive of description, often for looks: vir magno corpore = a man with a large body.'],
  'abl-comp': ['Ablative of comparison', '“than”, with a comparative and no quam: clarior Pompeio = more famous than Pompey.'],
  'abl-deg': ['Ablative of degree of difference', 'BY HOW MUCH, with a comparative or post / ante: multo altior = much higher; paulo post = a little later.'],
  'abl-abs': ['Ablative absolute (the noun)', 'A noun + participle (or two nouns) in the ablative, set off by commas: oppido capto = with the town captured; Caesare duce = with Caesar as leader.'],
  loc: ['Locative: place where (cities, domus)', 'No preposition, for city names and domus: Romae = at Rome, domi = at home.'],
  voc: ['Vocative: direct address', 'Someone being spoken to.'],
  ind: ['Indicative: main verb', 'States a fact (or asks a question) in the main clause.'],
  imp: ['Imperative: command', 'A direct order: servate! = keep!'],
  'inf-comp': ['Complementary infinitive', 'Completes verbs like possum, volo, cupio, debeo.'],
  'inf-is': ['Infinitive of indirect statement', 'After saying / thinking / knowing: accusative + infinitive = “that…”.'],
  'subj-purp': ['Subjunctive: purpose clause', 'ut / ne: “in order to, so that”.'],
  'subj-relp': ['Subjunctive: relative purpose clause', 'qui + subjunctive, often after mitto: “to…”.'],
  'subj-res': ['Subjunctive: result clause', 'tam / tantus / ita… ut: “so… that”.'],
  'subj-ic': ['Subjunctive: indirect command', 'An order or request (impero, rogo, persuadeo) + ut / ne.'],
  'subj-iq': ['Subjunctive: indirect question', 'A question word (cur, ubi, quis…) after asking or knowing.'],
  'subj-cum': ['Subjunctive: cum clause', 'cum + subjunctive: when, since, although.'],
  'subj-fear': ['Subjunctive: fear clause', 'timeo ne = “that”, timeo ut = “that… not”.'],
  'subj-hort': ['Subjunctive: hortatory (let us…)', 'A main-clause subjunctive in the 1st person plural: “let us…”.'],
  part: ['Participle (verbal adjective)', 'Agrees with a noun: Graecia capta = captured Greece.'],
  'part-abs': ['Participle in an ablative absolute', 'Noun + participle in the ablative, set off by commas: Philippo victo = with Philip defeated.'],
};
export const isVerbUse = (code) => /^(ind|imp|inf|subj|part)/.test(code);

export const PASSAGES = [
  { title: 'Flamininus frees Greece', lines: [
    ['Philippus erat {rex:nom-pred} {Macedoniae:gen-poss}.', 'Philip was the king of Macedonia.'],
    ['Romani contra Philippum {bellum:acc-do} {gesserunt:ind}.', 'The Romans waged war against Philip.'],
    ['Flamininus magna {virtute:abl-manner} Philippum vicit.', 'Flamininus defeated Philip with great courage.'],
    ['Philippo {victo:part-abs}, Graeci liberi {esse:inf-comp} cupiebant.', 'With Philip defeated, the Greeks wanted to be free.'],
    ['Flamininus Graecos {periculo:abl-sep} liberavit.', 'Flamininus freed the Greeks from danger.'],
    ['Flamininus {Graecos:acc-inf} liberos {esse:inf-is} nuntiavit.', 'Flamininus announced that the Greeks were free.'],
    ['Graeci tanto gaudio clamaverunt ut aves de {caelo:abl-from} {caderent:subj-res}.', 'The Greeks shouted with such great joy that birds fell from the sky.'],
    ['Postea pars {militum:gen-part} Romam rediit.', 'Afterwards part of the soldiers returned to Rome.'],
  ] },
  { title: 'Antiochus is driven out', lines: [
    ['{Antiochus:nom-subj}, rex Syriae, in {Graeciam:acc-to} cum {exercitu:abl-acc} venit.', 'Antiochus, king of Syria, came into Greece with an army.'],
    ['Romani {gladiis:abl-means} et pilis pugnabant.', 'The Romans fought with swords and javelins.'],
    ['Senatus {consuli:dat-verb} imperavit ut Antiochum {pelleret:subj-ic}.', 'The senate ordered the consul to drive out Antiochus.'],
    ['Romani paucis {diebus:abl-within} Antiochum {vicerunt:ind}.', 'The Romans defeated Antiochus within a few days.'],
    ['Antiochus ex {Graecia:abl-from} in {Asiam:acc-to} fugit.', 'Antiochus fled from Greece into Asia.'],
    ['Lucius Scipio {regem:acc-do} iterum apud Magnesiam vicit.', 'Lucius Scipio defeated the king again at Magnesia.'],
    ['Antiochus {legatos:acc-do} misit qui pacem {peterent:subj-relp}.', 'Antiochus sent envoys to ask for peace.'],
  ] },
  { title: 'Cato against Scipio', lines: [
    ['Cato {censor:nom-pred} {factus est:ind}.', 'Cato was made censor.'],
    ['Cato dicebat {luxuriam:acc-inf} {Romanis:dat-verb} {nocere:inf-is}.', 'Cato said that luxury harmed the Romans.'],
    ['Cato Carthaginem {delere:inf-comp} volebat.', 'Cato wanted to destroy Carthage.'],
    ['Scipio {Graecis:dat-adj} amicus erat.', 'Scipio was friendly to the Greeks.'],
    ['Scipio libros {Graecorum:gen-poss} {amabat:ind}.', 'Scipio loved the books of the Greeks.'],
    ['Cato rogavit ubi pecunia {Antiochi:gen-poss} {esset:subj-iq}.', 'Cato asked where the money of Antiochus was.'],
    ['Cum Scipio {accusaretur:subj-cum}, {Roma:abl-from} discessit.', 'When Scipio was accused, he departed from Rome.'],
    ['“{Romani:voc}, {servate:imp} mores {maiorum:gen-poss}!” clamabat Cato.', '“Romans, keep the customs of the ancestors!” Cato used to shout.'],
  ] },
  { title: 'Captured Greece captures Rome', lines: [
    ['Multi {servi:nom-subj} Graeci {Romam:acc-to} ducti sunt.', 'Many Greek slaves were led to Rome.'],
    ['Hi servi {pueros:acc-do} Romanos {docebant:ind}.', 'These slaves taught Roman boys.'],
    ['Graeci {Romanis:dat-io} artem et philosophiam dederunt.', 'The Greeks gave art and philosophy to the Romans.'],
    ['Livius Andronicus Odysseam {Homeri:gen-poss} in linguam Latinam vertit.', 'Livius Andronicus turned the Odyssey of Homer into the Latin language.'],
    ['Polybius a {Romanis:abl-agent} Romam ductus est.', 'Polybius was led to Rome by the Romans.'],
    ['Polybius {historiam:acc-do} scripsit ut Graeci Romanos {intellegerent:subj-purp}.', 'Polybius wrote a history so that the Greeks might understand the Romans.'],
    ['Graecia {capta:part} ferum {victorem:acc-do} cepit.', 'Captured Greece captured its fierce conqueror.'],
  ] },
  { title: '146 BC: Carthage and Corinth', lines: [
    ['Eodem {anno:abl-when} Romani Carthaginem et Corinthum {deleverunt:ind}.', 'In the same year the Romans destroyed Carthage and Corinth.'],
    ['Mummius {statuas:acc-do} Corinthi Romam {portavit:ind}.', 'Mummius carried the statues of Corinth to Rome.'],
    ['Macedonia et Africa {provinciae:nom-pred} factae sunt.', 'Macedonia and Africa were made provinces.'],
    ['Senatus {praetores:acc-do} in provincias mittebat qui eas {regerent:subj-relp}.', 'The senate sent praetors into the provinces to rule them.'],
    ['Multi praetores tam avari erant ut {socios:acc-do} {spoliarent:subj-res}.', 'Many praetors were so greedy that they robbed the allies.'],
    ['Publicani vectigalia magno {studio:abl-manner} colligebant.', 'The tax collectors collected the taxes with great eagerness.'],
  ] },
  { title: 'Slaves on the land', lines: [
    ['Post bella multi {agricolae:nom-subj} agros suos {amiserunt:ind}.', 'After the wars many farmers lost their fields.'],
    ['Divites magnos {agros:acc-do} emerunt et {servos:acc-inf} ibi laborare iusserunt.', 'The rich bought large fields and ordered slaves to work there.'],
    ['Pauperes ex {agris:abl-from} in {urbem:acc-to} migraverunt.', 'The poor moved from the fields into the city.'],
    ['Servi multas {horas:acc-time} sine cibo laborabant.', 'The slaves worked for many hours without food.'],
    ['Domini timebant ne servi {fugerent:subj-fear}.', 'The masters feared that the slaves would flee.'],
    ['In {Sicilia:abl-where} servi arma ceperunt.', 'In Sicily the slaves took up arms.'],
    ['“{Pugnemus:subj-hort} pro libertate!” {clamaverunt:ind} servi.', '“Let us fight for freedom!” the slaves shouted.'],
  ] },
];

const plain = (la) => la.replace(/\{([^:}]+):[^}]+\}/g, '$1');
// Every labeled word as its own item: { p (passage index), l (line index), word, code, sentence (with only this word bracketed), la, en }.
// Short example sentences, about two per case use (p = -1 in MARKS: examples, not a passage).
export const EXAMPLES = [
  ['{Milites:nom-subj} castra muniverunt.', 'The soldiers fortified the camp.'],
  ['Caesar erat {dux:nom-pred} bonus.', 'Caesar was a good general.'],
  ['Caesar, {dux:appos} Romanorum, Gallos vicit.', 'Caesar, the general of the Romans, defeated the Gauls.'],
  ['Romam, {urbem:appos} magnam, vidimus.', 'We saw Rome, a great city.'],
  ['Castra {hostium:gen-poss} capta sunt.', 'The camp of the enemy was captured.'],
  ['Pars {copiarum:gen-part} in castris mansit.', 'Part of the troops stayed in camp.'],
  ['Multi {militum:gen-part} fugerunt.', 'Many of the soldiers fled.'],
  ['Caesar erat vir magnae {virtutis:gen-desc}.', 'Caesar was a man of great courage.'],
  ['Erat murus decem {pedum:gen-desc}.', 'It was a wall of ten feet.'],
  ['Puer {puellae:dat-io} donum dedit.', 'The boy gave the girl a gift.'],
  ['Nuntius {consuli:dat-io} victoriam nuntiavit.', 'The messenger reported the victory to the consul.'],
  ['{Tibi:dat-verb} credo.', 'I believe you.'],
  ['Dux {militibus:dat-verb} imperavit ut pugnarent.', 'The general ordered the soldiers to fight.'],
  ['Galli erant {Romanis:dat-adj} inimici.', 'The Gauls were unfriendly to the Romans.'],
  ['Filius est {patri:dat-adj} similis.', 'The son is like his father.'],
  ['Caesar Labienum {castris:dat-comp} praefecit.', 'Caesar put Labienus in charge of the camp.'],
  ['Galli {proelio:dat-comp} non interfuerunt.', 'The Gauls did not take part in the battle.'],
  ['Caesar legionem {auxilio:dat-purp} misit.', 'Caesar sent a legion as help.'],
  ['Ea res {saluti:dat-purp} nobis fuit.', 'That thing was a means of safety for us.'],
  ['{Mihi:dat-poss} est liber.', 'I have a book.'],
  ['{Caesari:dat-poss} erant multae legiones.', 'Caesar had many legions.'],
  ['Romani {oppidum:acc-do} oppugnaverunt.', 'The Romans attacked the town.'],
  ['Milites {Romam:acc-to} redierunt.', 'The soldiers returned to Rome.'],
  ['Galli in {silvas:acc-to} fugerunt.', 'The Gauls fled into the woods.'],
  ['Multos {annos:acc-time} in Gallia mansit.', 'He stayed in Gaul for many years.'],
  ['Tres {dies:acc-time} pugnaverunt.', 'They fought for three days.'],
  ['Milites tria {milia:acc-space} passuum processerunt.', 'The soldiers advanced three miles.'],
  ['Murus erat decem {pedes:acc-space} altus.', 'The wall was ten feet high.'],
  ['Dux {milites:acc-inf} pugnare iussit.', 'The general ordered the soldiers to fight.'],
  ['Nuntius dixit {hostes:acc-inf} venire.', 'The messenger said that the enemy was coming.'],
  ['Romani Caesarem {consulem:acc-two} creaverunt.', 'The Romans elected Caesar consul.'],
  ['Eum {regem:acc-two} appellaverunt.', 'They called him king.'],
  ['Copias trans {flumen:acc-prep} duxit.', 'He led the troops across the river.'],
  ['Propter {timorem:acc-prep} fugerunt.', 'They fled because of fear.'],
  ['Hostes {pilis:abl-means} vulneraverunt.', 'They wounded the enemy with javelins.'],
  ['Summa cum {virtute:abl-manner} pugnaverunt.', 'They fought with the greatest courage.'],
  ['Caesar cum {legionibus:abl-acc} venit.', 'Caesar came with the legions.'],
  ['Oppidum a {Romanis:abl-agent} captum est.', 'The town was captured by the Romans.'],
  ['Prima {luce:abl-when} castra moverunt.', 'At dawn they broke camp.'],
  ['Eo {tempore:abl-when} Caesar in Gallia erat.', 'At that time Caesar was in Gaul.'],
  ['Paucis {horis:abl-within} pervenerunt.', 'They arrived within a few hours.'],
  ['In {colle:abl-where} castra posuit.', 'He pitched camp on the hill.'],
  ['Ex {urbe:abl-from} fugerunt.', 'They fled out of the city.'],
  ['{Roma:abl-from} discessit.', 'He left Rome.'],
  ['Romani hostes {oppido:abl-sep} prohibuerunt.', 'The Romans kept the enemy from the town.'],
  ['Milites {timore:abl-cause} fugerunt.', 'The soldiers fled because of fear.'],
  ['Galli {iniuriis:abl-cause} incitati sunt.', 'The Gauls were stirred up because of the wrongs.'],
  ['Helvetii {virtute:abl-resp} reliquos Gallos superabant.', 'The Helvetians surpassed the other Gauls in courage.'],
  ['Hi omnes {lingua:abl-resp} inter se differunt.', 'These all differ from one another in language.'],
  ['Erat vir magno {corpore:abl-desc}.', 'He was a man with a large body.'],
  ['Caesar erat clarior {Pompeio:abl-comp}.', 'Caesar was more famous than Pompey.'],
  ['Nihil est {libertate:abl-comp} melius.', 'Nothing is better than freedom.'],
  ['{Paulo:abl-deg} post Caesar venit.', 'A little later Caesar came.'],
  ['Hic mons {multo:abl-deg} altior est.', 'This mountain is much higher.'],
  ['{Oppido:abl-abs} capto, milites discesserunt.', 'With the town captured, the soldiers left.'],
  ['{Caesare:abl-abs} duce, Romani vicerunt.', 'With Caesar as leader, the Romans won.'],
  ['Caesar {Romae:loc} erat.', 'Caesar was at Rome.'],
  ['Pater {domi:loc} mansit.', 'Father stayed at home.'],
  ['Quid facis, {amice:voc}?', 'What are you doing, friend?'],
];
export const MARKS = [...PASSAGES.map((P, p) => [P.lines, p]), [EXAMPLES, -1]].flatMap(([lines, p]) => lines.flatMap(([la, en], l) => {
  const out = [];
  la.replace(/\{([^:}]+):([^}]+)\}/g, (m, word, code) => {
    out.push({ p, l, word, code, la: plain(la), en, sentence: plain(la.replace(m, '[' + word + ']')) });
    return m;
  });
  return out;
}));
// Plain sentences for translation: { p, l, la, en }.
export const LINES = PASSAGES.flatMap((P, p) => P.lines.map(([la, en], l) => ({ p, l, la: plain(la), en })));

const shuf = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const family = (code) => (isVerbUse(code) ? code.split('-')[0].replace('part', 'part') : code.split('-')[0]);
// Uses that can both be right for one word (in Graeciam is place to which AND acc. with a preposition): never offer one as a wrong choice for the other.
const CLASH = { 'acc-to': ['acc-prep'], 'acc-prep': ['acc-to'], 'dat-comp': ['dat-verb'], 'dat-verb': ['dat-comp'], 'gen-desc': ['abl-desc'], 'abl-desc': ['gen-desc'] };
// Four choices: the answer, two from the same case / mood (the real confusions), one from elsewhere on the same side.
function useChoices(code) {
  const side = Object.keys(USES).filter((c) => c !== code && isVerbUse(c) === isVerbUse(code) && !(CLASH[code] || []).includes(c));
  const near = shuf(side.filter((c) => family(c) === family(code))).slice(0, 2);
  const far = shuf(side.filter((c) => !near.includes(c))).slice(0, 3 - near.length);
  return shuf([code, ...near, ...far]).map((c) => ({ id: c, label: USES[c][0], sub: '' }));
}
// A labeling question (topic 'caseuse' for nouns, 'mooduse' for verbs), optionally from one passage.
export function usesQ(topic, mark) {
  const pool = MARKS.filter((m) => isVerbUse(m.code) === (topic === 'mooduse'));
  const m = mark || pool[Math.floor(Math.random() * pool.length)];
  const verb = isVerbUse(m.code);
  return {
    topic: verb ? 'mooduse' : 'caseuse', choice: true, head: null, sentence: m.sentence, en: m.en, choices: useChoices(m.code), answer: m.code,
    prompt: verb ? 'Mood and use of the highlighted verb?' : 'Case and use of the highlighted word?', ask: verb ? 'mood and use' : 'case and use',
    why: USES[m.code][1], rule: verb ? 'mooduse' : 'caseuse', id: 'use:' + m.p + ':' + m.l + ':' + m.word, tag: m.p < 0 ? 'Case-use example' : PASSAGES[m.p].title,
  };
}

/* ---------- What each verb takes (case of the person, ut / ne, infinitive…) ---------- */
export const TAKES = {
  'dat-ut': ['Dative + ut / ne', 'Indirect command. The person told is dative: militibus imperavit ut… = he ordered the soldiers to…'],
  'acc-ut': ['Accusative + ut / ne', 'Indirect command. The person asked is accusative: matrem rogavit ut… = she asked her mother to…'],
  'ab-ut': ['a / ab + ablative + ut / ne', 'Indirect command. You demand or ask FROM someone: ab hostibus postulaverunt ut… = they demanded from the enemy that…'],
  'acc-inf': ['Accusative + infinitive, no ut', 'An order with an infinitive, not ut: milites pugnare iussit = he ordered the soldiers to fight.'],
  'is': ['Accusative + infinitive = “that…”', 'Indirect statement, after saying, thinking, knowing, hearing: dixit hostes venire = he said that the enemy was coming.'],
  'dat': ['Dative (special verb)', 'The person is dative, not accusative: tibi credo = I believe you.'],
  'acc-dat': ['Accusative thing + dative person', 'Give / hand over something TO someone: puellae donum dedit = he gave the girl a gift.'],
  'comp': ['Just an infinitive (complementary)', 'Can / ought / want / begin / decide TO do something: pugnare possunt = they can fight.'],
  'fear': ['ne / ut + subjunctive (fear clause)', 'timeo ne = I fear THAT; timeo ut = I fear that… NOT. Backwards from what you expect.'],
  'iq': ['Question word + subjunctive', 'Indirect question: cur, ubi, quis… + subjunctive: nescio cur venerit = I don’t know why he came.'],
  'sep': ['Ablative of separation', 'Free or keep FROM something, often no preposition: periculo liberavit = he freed them from danger.'],
  'relp': ['qui / ut + subjunctive (purpose)', 'Sent people TO do something: legatos misit qui pacem peterent = he sent envoys to ask for peace.'],
  'res': ['ut + subjunctive (result)', 'accidit ut… = it happened that… The ut clause says what happened.'],
};
// [verb as in the word list, its other right answers…], meaning, example (bracketed word is the person / thing it takes), English.
export const VERB_TAKES = [
  [['impero', 'dat-ut'], 'order, command', 'Dux [militibus] imperavit ut pugnarent.', 'The general ordered the soldiers to fight.'],
  [['persuadeo', 'dat-ut'], 'persuade', 'Caesar [Gallis] persuasit ne fugerent.', 'Caesar persuaded the Gauls not to flee.'],
  [['mando', 'dat-ut', 'acc-dat'], 'command, entrust', 'Consul [legato] mandavit ut castra muniret.', 'The consul ordered the lieutenant to fortify the camp.'],
  [['rogo', 'acc-ut', 'iq'], 'ask', 'Puella [matrem] rogavit ut veniret.', 'The girl asked her mother to come.'],
  [['oro', 'acc-ut'], 'beg', 'Captivi [Caesarem] oraverunt ne se interficeret.', 'The captives begged Caesar not to kill them.'],
  [['moneo', 'acc-ut'], 'warn, advise', 'Pater [filium] monuit ne pugnaret.', 'The father warned his son not to fight.'],
  [['postulo', 'ab-ut'], 'demand', 'Romani [ab hostibus] postulaverunt ut arma traderent.', 'The Romans demanded from the enemy that they hand over their weapons.'],
  [['peto', 'ab-ut'], 'seek, ask', 'Galli [a Caesare] petiverunt ne oppidum deleret.', 'The Gauls asked Caesar not to destroy the town.'],
  [['iubeo', 'acc-inf'], 'order', 'Dux [milites] pugnare iussit.', 'The general ordered the soldiers to fight. (Same meaning as impero, but accusative + infinitive.)'],
  [['cogo', 'acc-inf'], 'compel, force', 'Hostes [nostros] fugere coegerunt.', 'The enemy forced our men to flee.'],
  [['dico', 'is'], 'say, tell', 'Nuntius dixit [hostes] venire.', 'The messenger said that the enemy was coming.'],
  [['nego', 'is'], 'deny, say… not', 'Puer negavit [se] pecuniam cepisse.', 'The boy said that he had not taken the money.'],
  [['puto', 'is'], 'think', 'Putabam [te] amicum esse.', 'I thought that you were a friend.'],
  [['spero', 'is'], 'hope', 'Speramus [nos] victuros esse.', 'We hope that we will win.'],
  [['sentio', 'is'], 'feel, realize', 'Caesar sensit [hostes] fugere.', 'Caesar realized that the enemy was fleeing.'],
  [['scio', 'is'], 'know', 'Scio [te] fortem esse.', 'I know that you are brave.'],
  [['cognosco', 'is'], 'learn, find out', 'Caesar cognovit [Gallos] castra movisse.', 'Caesar found out that the Gauls had moved camp.'],
  [['nuntio', 'is', 'acc-dat'], 'announce, report', 'Nuntiaverunt [Romanos] vicisse.', 'They announced that the Romans had won.'],
  [['audio', 'is'], 'hear', 'Audivi [regem] mortuum esse.', 'I heard that the king had died.'],
  [['respondeo', 'is'], 'reply, answer', 'Respondit [se] non venturum esse.', 'He replied that he would not come.'],
  [['credo', 'dat', 'is'], 'believe, trust', '[Tibi] credo.', 'I believe you.'],
  [['do', 'acc-dat'], 'give', 'Puer [puellae] donum dedit.', 'The boy gave the girl a gift.'],
  [['trado', 'acc-dat'], 'hand over, surrender', 'Oppidum [hostibus] tradiderunt.', 'They handed the town over to the enemy.'],
  [['possum', 'comp'], 'be able, can', 'Milites [pugnare] non possunt.', 'The soldiers can’t fight.'],
  [['debeo', 'comp'], 'owe, ought', 'Patriam [defendere] debemus.', 'We ought to defend our country.'],
  [['cupio', 'comp', 'is'], 'want, desire', 'Graeci liberi [esse] cupiebant.', 'The Greeks wanted to be free.'],
  [['incipio', 'comp'], 'begin', 'Milites castra [munire] inceperunt.', 'The soldiers began to fortify the camp.'],
  [['constituo', 'comp'], 'decide', 'Caesar bellum [gerere] constituit.', 'Caesar decided to wage war.'],
  [['paro', 'comp'], 'prepare', 'Hostes oppidum [oppugnare] parabant.', 'The enemy were preparing to attack the town.'],
  [['dubito', 'comp', 'iq'], 'doubt, hesitate', 'Milites [pugnare] non dubitaverunt.', 'The soldiers did not hesitate to fight.'],
  [['timeo', 'fear', 'comp'], 'fear', 'Timeo [ne] hostes veniant.', 'I fear that the enemy will come.'],
  [['nescio', 'iq', 'is', 'comp'], 'not know', 'Nescio [cur] venerit.', 'I don’t know why he came.'],
  [['quaero', 'iq'], 'seek, ask', 'Ex me quaesivit [ubi] pater esset.', 'He asked me where my father was.'],
  [['libero', 'sep'], 'free, set free', 'Flamininus Graecos [periculo] liberavit.', 'Flamininus freed the Greeks from danger.'],
  [['prohibeo', 'sep', 'acc-inf'], 'keep from, prevent', 'Romani hostes [oppido] prohibuerunt.', 'The Romans kept the enemy from the town.'],
  [['mitto', 'relp'], 'send', 'Caesar legatos misit [qui] pacem peterent.', 'Caesar sent envoys to ask for peace.'],
  [['accido', 'res'], 'happen', 'Accidit [ut] hostes eo die venirent.', 'It happened that the enemy came on that day.'],
].map(([[verb, ...codes], meaning, la, en]) => ({ verb, codes, meaning, la, en }));
// One question: what does this verb take? Wrong choices never include another right answer for that verb.
export function takesQ(v) {
  const others = shuf(Object.keys(TAKES).filter((c) => !v.codes.includes(c))).slice(0, 3);
  return {
    topic: 'mooduse', choice: true, head: null, rule: 'mooduse', id: 'take:' + v.verb, tag: 'What the verb takes',
    sentence: '[' + v.verb + '] = ' + v.meaning, prompt: 'What does it take?', ask: 'what it takes',
    en: v.la.replace(/[[\]]/g, '') + ' = ' + v.en, why: TAKES[v.codes[0]][1],
    answer: v.codes[0], choices: shuf([v.codes[0], ...others]).map((c) => ({ id: c, label: TAKES[c][0], sub: '' })),
  };
}
export const takesItems = (n = 15) => shuf(VERB_TAKES).slice(0, n).map((v) => ({ kind: 'gram', q: takesQ(v), topic: 'mooduse', key: 'g' + Math.random() }));

// A round of case-use questions covering as many different uses as possible (one example per use).
// Part 4c: label the mood and use of verbs (portare – infinitive of indirect statement). One per use, then repeats.
export const verbItems = (n = 15) => {
  const codes = shuf(Object.keys(USES).filter((c) => isVerbUse(c) && MARKS.some((m) => m.code === c)));
  return Array.from({ length: n }, (_, i) => {
    const ms = MARKS.filter((m) => m.code === codes[i % codes.length]), q = usesQ(null, ms[Math.floor(Math.random() * ms.length)]);
    return { kind: 'gram', q, topic: q.topic, key: 'g' + Math.random() };
  });
};
export const caseItems = (n = 20) => shuf(Object.keys(USES).filter((c) => !isVerbUse(c))).slice(0, n).map((c) => {
  const ms = MARKS.filter((m) => m.code === c), q = usesQ(null, ms[Math.floor(Math.random() * ms.length)]);
  return { kind: 'gram', q, topic: q.topic, key: 'g' + Math.random() };
});
