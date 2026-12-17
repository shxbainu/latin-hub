import React, { useState } from 'react';
import { ArrowRight, Check, GraduationCap, Table } from 'lucide-react';
import { Btn, Panel, cx } from './ui.jsx';
import { daysUntil, dateOf } from './course.js';
import { PAPER } from './papers.js';
import { MISSED_WORDS } from './vocabmiss.js';
import { TAKES, VERB_TAKES, USES, isVerbUse } from './midyear.js';
import { LESSONS } from './steplessons.js';
import { HISTORY } from './history.js';
import { LessonTable } from './steplesson.jsx';
// Personal pronouns (Jenney ch. 25–28): [pronoun, meaning, singular nom-gen-dat-acc-abl, plural].
// The full conjugation chart, endings marked with | so they show highlighted. Columns: 1st, 2nd, 3rd, 3rd -io, 4th.
const CONJ_CHART = {
  cols: ['', '1st (amo)', '2nd (moneo)', '3rd (rego)', '3rd -io (capio)', '4th (audio)'],
  rows: [
    ['Infinitive', 'am|āre', 'mon|ēre', 'reg|ere', 'cap|ere', 'aud|īre'],
    ['Present', 'am|o, am|as, am|at, am|amus, am|atis, am|ant', 'mon|eo, mon|es, mon|et, mon|emus, mon|etis, mon|ent', 'reg|o, reg|is, reg|it, reg|imus, reg|itis, reg|unt', 'cap|io, cap|is, cap|it, cap|imus, cap|itis, cap|iunt', 'aud|io, aud|is, aud|it, aud|imus, aud|itis, aud|iunt'],
    ['Imperfect', 'am|abam, am|abas…', 'mon|ebam, mon|ebas…', 'reg|ebam, reg|ebas…', 'cap|iebam, cap|iebas…', 'aud|iebam, aud|iebas…'],
    ['Future', 'am|abo, am|abis, am|abit…', 'mon|ebo, mon|ebis, mon|ebit…', 'reg|am, reg|es, reg|et, reg|emus, reg|etis, reg|ent', 'cap|iam, cap|ies, cap|iet… cap|ient', 'aud|iam, aud|ies, aud|iet… aud|ient'],
    ['Present passive', 'am|or, am|aris, am|atur…', 'mon|eor, mon|eris, mon|etur…', 'reg|or, reg|eris, reg|itur… reg|untur', 'cap|ior, cap|eris, cap|itur… cap|iuntur', 'aud|ior, aud|iris, aud|itur… aud|iuntur'],
    ['Present subjunctive', 'am|em, am|es, am|et…', 'mon|eam, mon|eas, mon|eat…', 'reg|am, reg|as, reg|at…', 'cap|iam, cap|ias, cap|iat…', 'aud|iam, aud|ias, aud|iat…'],
    ['Imperfect subjunctive', 'amar|em', 'moner|em', 'reger|em', 'caper|em', 'audir|em'],
    ['Passive infinitive', 'am|ari', 'mon|eri', 'reg|i', 'cap|i', 'aud|iri'],
    ['Command: one / more', 'am|a / am|ate', 'mon|e / mon|ete', 'reg|e / reg|ite', 'cap|e / cap|ite', 'aud|i / aud|ite'],
  ],
  hot: [3, 5, 7],
};
// Every noun case use, grouped by case, for the cheat sheet.
const CASE_GROUPS = [['Nominative', /^(nom|appos)/], ['Genitive', /^gen/], ['Dative', /^dat/], ['Accusative', /^acc/], ['Ablative', /^abl/], ['Vocative and locative', /^(voc|loc)/]]
  .map(([name, re]) => [name, Object.entries(USES).filter(([c]) => !isVerbUse(c) && re.test(c))])
  .concat([['Verbs: mood and use (portare – infinitive of indirect statement)', Object.entries(USES).filter(([c]) => isVerbUse(c))]]);
import { SETS, HARD_WORD } from './model.js';
const HARD_N = SETS.filter((s) => +s.short.slice(1) <= 49).reduce((n, s) => n + s.cards.filter(HARD_WORD).length, 0);

// How to study for the midyear: a few rules, then a plan for each day left. Shown on Today in the last week.
const HOW = [
  ['Test yourself, don’t reread', 'Every step below makes you answer first. Reading notes feels like studying but sticks far less.'],
  ['Spend time where the points are', 'Sight translation 35% · sentences 25% · forms 15% · history 15% · vocab 10%.'],
  ['Short and often', 'Three 20-minute sessions beat one long one. Take a break between steps.'],
  ['Read the “why” on every miss', 'Misses come back a few cards later. That second try is where it sticks.'],
];

// Steps per day, keyed by days left (3 = three or more). Each step names an action Today knows how to run.
const DAYS = {
  3: [
    ['placement', 'Placement check: mark the words you already know', 'Two words per lesson, so the hub stops treating old words as new.', 10],
    ['vocab', 'Vocab: drill 20 words you’d forget', 'Latin → English like the exam, from all 49 lessons, the words you’re weakest on first. Do it more than once.', 10],
    ['papers', 'Fix what you got wrong on your papers', PAPER.length + ' questions you missed on your tests and homework, 20 at a time. Each one is done once you get it right twice.', 15],
    ['uses', 'Case & verb uses: 10 questions', 'gladiis – abl. means, portare – infinitive of indirect statement.', 8],
    ['history', 'History: read the notes, pick your 3 essays', 'You answer 2 of the 5 questions. Know 3 well.', 15],
  ],
  2: [
    ['vocab', 'Vocab: drill 20 words you’d forget', 'New words today: the ones most likely to slip.', 10],
    ['passage', 'Sight passage', 'Translate a passage line by line, then label its words. Part 4 is 35%.', 15],
    ['papers', 'Your paper mistakes, round 2', 'Whatever you missed yesterday comes back.', 10],
    ['forms', 'Forms: 10 questions', 'Gen. sg. of rex, 1st pl. present of amo, subjunctives, participles.', 8],
    ['history', 'History: outline 2 essays from memory, then check', 'Write the thesis and 4 points first, then open the outline.', 15],
  ],
  1: [
    ['sort', 'Know it or not? Sort every word', 'Flip through each word in lessons 1–49 (the ones on your sheet are already counted as don’t know) and tap Know or Don’t know. About 2 seconds a word; it saves as you go, so you can stop and come back.', 25],
    ['mine', 'Drill your don’t-know words', 'Your sheet plus everything you marked don’t know. You type the meaning; misses come back. 25 a round, do rounds until they stick.', 20],
    ['cases', 'Case uses: label 20 nouns', 'Every case use from Jenney’s, one example sentence each: abl. of means, acc. of extent of time, dat. of purpose… The full list is in “Every case and verb use” above. Part 4 is 35%; do 2 rounds.', 12],
    ['pron', 'Personal pronouns: ego, tu, nos, vos, sui, is', 'Your teacher wrote “Review pronouns, ch. 25–28.” Read the chart above, then fill in 12 forms: mihi, tui, vobis, eius…', 8],
    ['takes', 'What the verb takes: impero + dative + ut, iubeo + accusative + infinitive…', 'Pick what each verb takes; after each one you see an example sentence. The full list is in “What each verb takes” above. 15 questions; do 2 rounds.', 10],
    ['small', 'Small words: adverbs, prepositions, conjunctions', 'procul, sic, tam, tot, mox, ob, propter… 99 of them, 25 at a time, the ones you missed first. Do it twice.', 10],
    ['lookalike', 'Look-alike verbs: commoveo, dimitto, intermitto, pervenio…', 'Verbs that look like a simpler verb but mean something else. You guessed these from the prefix on your test and lost points. 48 of them; do 2 rounds.', 10],
    ['hard', 'Hard words: copia, iubeo, cedo, gero, spatium…', 'The ' + HARD_N + ' words in lessons 1–49 that aren’t obvious (easy ones like puella and video are left out). Words you missed on tests come first. 25 a round; do as many rounds as you can.', 20],
    ['papers', 'Fix what you got wrong on your papers', PAPER.length + ' questions from your tests, quizzes and homework. Each is done once you get it right twice.', 15],
    ['weak', 'Drill your weak forms', 'Participles, hic / ipse / ille, perfect passives, noun endings: the forms you miss most.', 10],
    ['passage', 'Sight passage', 'Part 4 is 35%: translate, then label case and verb use.', 15],
    ['history', 'History: read the 5 model answers, then write 2 from memory', 'You answer 2 of the 5. Every answer is built from Zoch ch. 15. Pick your best 3.', 20],
    ['mock', 'If you still have energy: midyear mock', 'Every Latin part, timed.', 15],
  ],
  0: [
    ['mine', 'Part 1 · Vocab: every don’t-know word until all are right', 'All the words you sorted as don’t know, plus your sheet, 25 a round. Words you got right stop coming; misses keep coming back. Do rounds until the counter below says 0. On the test you get 10 minutes for 100 words, so answer fast.', 60],
    ['lconj', 'Part 2 · Learn 3rd and 4th conjugation, step by step', 'One idea per step with a small table, and a question after each: how to spot the conjugation, the present, the future trap, subjunctives, passives.', 8],
    ['conj', 'Part 2 · Conjugations: 20 verb forms', 'Now drill it: present, imperfect, future, perfect system, perfect passives, sum and possum: “1st person plural present active indicative of amo = amamus.”', 10],
    ['pp', 'Part 2 · Principal parts: 20 verbs', 'See the verb, type all four parts: teneo, tenere, tenui, tentum. Needed for every perfect and passive form.', 10],
    ['subj', 'Part 2 · Making subjunctives: 20 forms', 'Present (amet, moneat, regat, audiat), imperfect (infinitive + -m), perfect (-erim), pluperfect (-issem), active and passive.', 15],
    ['lpron', 'Part 2 · Pronouns: fill out the full chart for each one', 'ego, tu, sui, is, then hic, ille, ipse, idem, qui: one chart each. Check, then redo the wrong boxes until each chart is all right.', 15],
    ['decl', 'Part 2 · Declensions and pronouns: 20 forms', '“Gen. sing. of rex = regis.” Noun endings (mari, vestium, auribus), plus ego, tu, is, hic, ille, qui.', 10],
    ['pinf', 'Part 2 · Participles, infinitives, commands: 15 forms', 'Your 2nd-weakest area on your papers: ferens, scriptus, secuturus, amari, regi, audi.', 10],
    ['sent', 'Part 3 · Sentences: translate, label the subjunctive', 'Like the test: translate each sentence, name each subjunctive (nuntiaret – purpose clause). Not every sentence has one, so check the verb first.', 20],
    ['clause', 'Part 3 · Subjunctive uses and sequence: 15 questions', 'Purpose, result, indirect command, indirect question, cum, fear: which one, and which tense.', 10],
    ['cases', 'Part 4 · Case uses: label 20 nouns', 'gladiis – abl. of means. Open “Every case and verb use” above first.', 15],
    ['verbuses', 'Part 4 · Verb mood and use: label 15 verbs', 'portare – infinitive of indirect statement. Indicative, imperative, the infinitives, participles, every subjunctive use. The list is in “Every case and verb use” above.', 10],
    ['passage', 'Part 4 · Sight passage', 'Translate line by line, then label case and mood. Both passages are probably about Zoch ch. 15; this is the biggest part of the exam (35%).', 20],
    ['history', 'Part 5 · History from zero: learn 3 essays', 'Learn questions 2, 3 and 5 (they share facts). For each: read what it’s asking and the 4 points (5 min each). Then tick “Test yourself” and say each point and its facts out loud before you look (15 min). Last, write one from memory in 7 minutes, like the test.', 40],
    ['takes', 'If you have time left: what the verb takes', 'impero + dative + ut vs iubeo + accusative + infinitive.', 5],
  ],
};

// What the student's graded papers show they miss most (counted from the paper mistakes in papersdata.js).
const WEAK = [
  ['Vocab', MISSED_WORDS.length, 'Your biggest one. Compound verbs guessed from the prefix: dimitto = dismiss (not “send from”), intermitto = interrupt, pervenio = arrive, deficio = fail, revolt, incito = urge on. Small words: tam = so, tot = so many, sic = thus, talis = such, tantus = so great, quantus = how great. Also: cupiditas = desire, greed (not hope), negotium = business, copiae = troops, imperator = general, venio = come (not go). From your Jenney 1–49 test: subito = suddenly and procul = far (not “almost”: that’s paene), quot = how many, umquam = ever, vallum = rampart (not valley), calamitas = disaster, conservo = save. These come first in every vocab drill now.'],
  ['Participles', 23, 'Present = -ns, -ntis “-ing” (ferens, sequens). Perfect passive = 4th principal part “having been ___” (scriptus). Future active = 4th part + -urus “about to ___” (versurus, secuturus). Noun + participle both in the ablative = ablative absolute: “with the peace having been made.”'],
  ['Adjective and pronoun endings', 17, 'The adjective matches the noun’s gender, not its look: tantos flores (flos is m.), tantas urbes, acria genera (genus is n.). UNUS NAUTA words (unus, nullus, ullus, solus, neuter, alius, uter, totus, alter), plus ipse and ille, take -ius in the genitive and -i in the dative: unius patris, alterius, ipsi. hic has huius, huic: huic militi.'],
  ['Verb forms', 12, 'Perfect passive participle matches the subject: missus sis (he), motae sint (they, f.). Future passive 2nd sing. of 1st/2nd conj. is -beris (iuvaberis); 3rd/4th is -eris (capieris).'],
  ['Small words', 9, 'tam = so · tantus = so great · tot = so many · talis = such · quantus = how great · sic = thus · satis = enough · num = question expecting “no.”'],
  ['Pronouns', 4, 'Your teacher wrote “Review pronouns, ch. 25–28.” You wrote t— for tui, eo for mihi, vo for vobis, and missed illa (abl. f.). Chart and drill below.'],
  ['Vocative', 3, '-us → -e (Brute); -ius → -i (Luci Corneli).'],
];

function LessonCard({ title, line, mins, onLearn, chart, learnLabel, extra }) {
  const [show, setShow] = useState(false);
  return (
    <section className={cx('flex flex-col gap-3 rounded-2xl border border-line p-4', show && 'lg:col-span-2')}>
      <div>
        <h3 className="text-[18px] font-bold">{title}</h3>
        <p className="text-[15px] leading-snug text-muted">{line}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Btn variant="primary" size="sm" onClick={onLearn}><GraduationCap size={15} />{learnLabel || 'Learn it step by step'} · {mins} min</Btn>
        {extra}
        <Btn size="sm" onClick={() => setShow(!show)}><Table size={15} />{show ? 'Hide the chart' : 'Just show the chart'}</Btn>
      </div>
      {show && chart}
    </section>
  );
}

export function MidyearPlan({ a, doneIds, run, mineLeft, learn }) {
  const left = daysUntil(a);
  const today = Math.min(3, left);
  const day = (k) => { const d = new Date(dateOf(a)); d.setDate(d.getDate() - k); return d.toLocaleDateString(undefined, { weekday: 'long' }); };
  const shown = [3, 2, 1, 0].filter((k) => k <= today);
  return (
    <Panel className="flex flex-col gap-5 border-accent/40 p-6">
      <div>
        <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent">{a.title} · {day(0)}{left > 0 ? ' · in ' + left + (left === 1 ? ' day' : ' days') : ' · today'}</p>
        <h2 className="font-serif text-[30px] font-medium leading-tight tracking-tight">How to study for the midyear</h2>
      </div>
      <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {HOW.map(([k, v]) => <div key={k}><dt className="text-[15px] font-semibold">{k}</dt><dd className="text-[15px] leading-snug text-muted">{v}</dd></div>)}
      </dl>
      <div className="rounded-2xl border border-warm/40 bg-warm/5 p-4">
        <h3 className="text-[17px] font-bold">What you get wrong most <span className="text-[13px] font-normal text-muted">from your graded tests, quizzes and homework</span></h3>
        <dl className="mt-2 flex flex-col gap-2">
          {WEAK.map(([k, n, v]) => <div key={k}><dt className="text-[15px] font-semibold">{k} <span className="font-normal text-muted">· {n} misses</span></dt><dd className="text-[15px] leading-snug">{v}</dd></div>)}
        </dl>
      </div>
      <section className="flex flex-col gap-3 rounded-2xl border border-accent/40 bg-accent-soft/30 p-4">
        <div>
          <h3 className="text-[18px] font-bold">History essays: Zoch ch. 15 <span className="text-[14px] font-normal text-muted">Part 5 · you write 2 of 5 in 15 minutes</span></h3>
          <p className="text-[15px] leading-snug text-muted">Learn these 3; they share facts. Each lesson shows one point at a time, then hides it and asks you a question.</p>
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          {HISTORY.pick.map((n) => (
            <button key={n} type="button" onClick={() => learn('h' + n)} className="flex flex-col gap-1 rounded-xl border border-line bg-surface px-3.5 py-3 text-left hover:border-accent/60">
              <span className="flex items-center gap-1.5 text-[13px] font-semibold text-accent"><GraduationCap size={14} />Question {n} · 5 min</span>
              <span className="text-[15px] font-semibold leading-snug">{HISTORY.essays[n - 1].q}</span>
            </button>
          ))}
        </div>
        <Btn size="sm" className="self-start" onClick={() => run('history')}>All 5 questions, the points to write, and the timeline <ArrowRight size={15} /></Btn>
      </section>
      <div className="grid gap-3 lg:grid-cols-2">
        <LessonCard title="3rd and 4th conjugation" line="rego, capio, audio: why their endings are different, the future trap, and the vowel trick. 9 short steps, each with a question." mins={8}
          onLearn={() => learn('conj')} chart={<LessonTable table={CONJ_CHART} />} />
        <LessonCard title="Pronoun charts" line="A full chart for each pronoun: ego, tu, sui, is, hic, ille, ipse, idem, qui. Fill each one out from memory, check it, then redo just the boxes you got wrong (mihi, tui, vobis were on your test)." mins={15}
          learnLabel="Fill out the charts" onLearn={() => learn('pronchart')}
          extra={<Btn size="sm" onClick={() => learn('pron')}>Step-by-step lesson</Btn>} chart={<div className="flex flex-col gap-3">{LESSONS.pron.steps.slice(0, 5).map((st) => <div key={st.h}><p className="mb-1 text-[14px] font-bold">{st.h}</p><LessonTable table={st.table} /></div>)}</div>} />
      </div>
      <details className="rounded-2xl border border-line p-4">
        <summary className="cursor-pointer text-[17px] font-bold">Every case and verb use <span className="text-[13px] font-normal text-muted">for labeling nouns, pronouns and verbs on the sight passages · click to open</span></summary>
        <p className="mt-2 text-[15px] leading-snug"><b>How to label:</b> 1) find the case from the ending, 2) ask what job the word does, 3) write both: <i>gladiis – abl. of means</i>. A preposition usually decides it for you (in + abl. = place where, cum + person = accompaniment, a / ab + person with a passive verb = agent). There’s no “ablative of purpose”: purpose is the <b>dative of purpose</b> (auxilio = as help), ad + accusative, or ut + subjunctive.</p>
        <div className="mt-3 grid gap-3 lg:grid-cols-2">
          {CASE_GROUPS.map(([name, uses]) => (
            <section key={name} className="rounded-xl bg-surface px-3.5 py-2.5">
              <h4 className="text-[15px] font-bold text-accent">{name}</h4>
              <dl className="mt-1 flex flex-col gap-1.5">
                {uses.map(([c, [label, why]]) => <div key={c}><dt className="text-[14px] font-semibold">{label.replace(/^(Nominative|Genitive|Dative|Accusative|Ablative|Vocative|Locative): /, '')}</dt><dd className="text-[14px] leading-snug text-muted">{why}</dd></div>)}
              </dl>
            </section>
          ))}
        </div>
      </details>
      <details className="rounded-2xl border border-line p-4">
        <summary className="cursor-pointer text-[17px] font-bold">What each verb takes <span className="text-[13px] font-normal text-muted">which case the person goes in, and ut / ne or an infinitive · click to open</span></summary>
        <p className="mt-2 text-[15px] leading-snug"><b>The big trap:</b> impero takes the <b>dative + ut</b> (militibus imperavit ut pugnarent), but iubeo takes the <b>accusative + infinitive</b> (milites pugnare iussit). Both mean “ordered the soldiers to fight.” When you see ut / ne after a verb of asking or ordering, translate it as “to” / “not to.”</p>
        <dl className="mt-3 flex flex-col gap-2.5">
          {Object.entries(TAKES).map(([code, [label, why]]) => (
            <div key={code} className="rounded-xl bg-surface px-3.5 py-2.5">
              <dt className="text-[15px] font-semibold">{label}: <span lang="la" className="font-serif text-[17px] font-normal text-accent">{VERB_TAKES.filter((v) => v.codes[0] === code).map((v) => v.verb).join(', ')}</span></dt>
              <dd className="text-[14px] leading-snug text-muted">{why}</dd>
            </div>
          ))}
        </dl>
      </details>
      <div className="flex flex-col gap-4">
        {shown.map((k) => {
          const isToday = k === today;
          return (
            <section key={k} className={cx('flex flex-col gap-2 rounded-2xl border p-4', isToday ? 'border-accent/50 bg-accent-soft/30' : 'border-line opacity-80')}>
              <h3 className="flex items-baseline gap-2 text-[17px] font-bold">{k === 3 && left > 3 ? 'Today, and each day until ' + day(2) : isToday ? 'Today · ' + day(k) : day(k)}
                <span className="text-[13px] font-normal text-muted">about {DAYS[k].reduce((n, s) => n + s[3], 0)} min</span></h3>
              <ol className="flex flex-col gap-1.5">
                {DAYS[k].map(([id, title, why, min], i) => {
                  const done = isToday && (id === 'mine' && mineLeft ? mineLeft.left === 0 : doneIds.includes('mid-' + id));
                  return (
                    <li key={id + i} className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl bg-surface px-3.5 py-2.5">
                      <span className={cx('flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[13px] font-bold', done ? 'bg-good text-white' : 'bg-sunken text-muted')}>{done ? <Check size={14} /> : i + 1}</span>
                      <span className="min-w-0 flex-1 basis-[240px]"><span className={cx('block text-[16px] font-semibold', done && 'text-muted line-through decoration-1')}>{title}</span><span className="block text-[14px] text-muted">{why} · {min} min</span>{id === 'mine' && mineLeft && <span className={cx('block text-[14px] font-semibold', mineLeft.left ? 'text-accent' : 'text-good')}>{mineLeft.left ? mineLeft.left + ' of ' + mineLeft.total + ' still not right · keep going until this says 0' : 'All ' + mineLeft.total + ' right. Done.'}</span>}</span>
                      {isToday && <Btn size="sm" variant={done ? 'ghost' : 'soft'} onClick={() => run(id)}>{done ? 'Again' : 'Start'} <ArrowRight size={14} /></Btn>}
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
    </Panel>
  );
}
