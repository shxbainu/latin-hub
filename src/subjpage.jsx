import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, Target, X } from 'lucide-react';
import { Btn, Chip, Kbd, Panel, Field, DrawCheck, Choice, cx, EASE, SPRING } from './ui.jsx';
import { gCheck, diagnose, grade, PATTERNS } from './model.js';
import { TranslatePractice, TranslateSheet } from './translate.jsx';
import { SUBJ_FORMS, SUBJ_TENSES, SUBJ_VOICES, SUBJ_VERBS, SUBJ_DEFAULT, subjQ, diagnoseIrr, diagnosePart, irregGuide } from './subj.js';

const Lat = ({ children, className }) => <span lang="la" className={cx('font-serif', className)}>{children}</span>;

/* ---------- the cheat sheet: mostly charts ---------- */
function Head({ children }) {
  return <h3 className="mb-2 font-serif text-[22px] font-medium leading-tight">{children}</h3>;
}
// A chart. Cells are strings; a cell starting with "~" is Latin (serif, accent colour).
function Chart({ head, rows, first = true }) {
  const cell = (c) => (typeof c === 'string' && c[0] === '~' ? <Lat className="text-[16px] text-accent">{c.slice(1)}</Lat> : c);
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-[15px]">
        <thead><tr>{head.map((h, i) => <th key={i} className="border-b border-line pb-1 pr-2 text-[13px] font-semibold uppercase tracking-wide text-muted">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => (
          <tr key={i} className="border-b border-line/70 last:border-b-0 align-top">
            {r.map((c, j) => <td key={j} className={cx('py-1.5 pr-2', first && j === 0 && 'font-semibold')}>{cell(c)}</td>)}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}
const Tip = ({ children }) => <p className="mt-2 rounded-lg bg-hl px-3 py-2 text-[15px]">{children}</p>;

// Full sum / possum subjunctive charts: these are irregular, so they're spelled out.
function IrrChart({ id }) {
  const g = irregGuide(id);
  return <Chart head={[id].concat(g.rows.map(([n]) => n))} rows={[0, 1, 2, 3, 4, 5].map((i) => [['I', 'you', 'he/she', 'we', 'you all', 'they'][i]].concat(g.rows.map(([, f]) => '~' + f[i])))} />;
}

function GuideBody({ form }) {
  const subj = (
    <section key="s">
      <Head>Subjunctive forms</Head>
      <Chart head={['tense', 'build it', 'active', 'passive']} rows={[
        ['Present', 'change the vowel + endings', '~laudet', '~laudetur'],
        ['Imperfect', 'infinitive + endings', '~laudaret', '~laudaretur'],
        ['Perfect', 'perfect stem + erim', '~laudaverit', '~laudatus sit'],
        ['Pluperfect', 'perfect stem + issem', '~laudavisset', '~laudatus esset'],
      ]} />
      <p className="mb-1 mt-3 text-[15px] font-semibold text-muted">Present: which vowel?</p>
      <Chart first={false} head={['1st', '2nd', '3rd', '3rd -io', '4th']} rows={[['e', 'ea', 'a', 'ia', 'ia'], ['~laudet', '~moneat', '~regat', '~capiat', '~audiat']]} />
      <Tip>“<b>wE fEAr A lIAr</b>”: e · ea · a · ia.</Tip>
    </section>
  );
  const irr = (
    <section key="i">
      <Head>sum &amp; possum subjunctive</Head>
      <IrrChart id="sum" />
      <div className="mt-3"><IrrChart id="possum" /></div>
      <Tip>possum = <b>pos</b> + the sum form: possim, possem. Perfect and pluperfect use <b>potu-</b>: potuerim, potuissem.</Tip>
    </section>
  );
  const seq = (
    <section key="q">
      <Head>Which subjunctive tense?</Head>
      <p className="mb-1 text-[15px] font-semibold text-muted">English → Latin: match the English verb</p>
      <Chart head={['English in the clause', 'Latin subjunctive', 'example']} rows={[
        ['is / are ___ing', 'present', '~rogo quid facias · what you are doing'],
        ['was / were ___ing, would', 'imperfect', '~rogavi quid faceres · what you were doing'],
        ['did, has / have ___ed', 'perfect', '~rogo quid feceris · what you did'],
        ['had ___ed', 'pluperfect', '~rogavi quid fecisses · what you had done'],
      ]} />
      <Tip>Clauses that say “to” or “not to” (purpose, commands) and result / fear clauses: present after a now main verb (<Lat>venit ut videat</Lat>), imperfect after a past one (<Lat>venit ut videret</Lat>). Never perfect or pluperfect.</Tip>
      <p className="mb-1 mt-3 text-[15px] font-semibold text-muted">Why it works: the main verb picks the row</p>
      <Chart head={['main verb', 'same time', 'already done']} rows={[
        ['Now (present, future)', 'present', 'perfect'],
        ['Past (imperfect, perfect, pluperfect)', 'imperfect', 'pluperfect'],
      ]} />
      <p className="mt-2 text-[15px] text-muted">Rare, in two Lesson 47 sentences: <Lat className="text-ink">facturi sint</Lat> = “they are going to do”. It’s the future participle (<Lat className="text-ink">facturi</Lat>, about to do) + <Lat className="text-ink">sint</Lat>, the subjunctive of <Lat className="text-ink">sunt</Lat> (they are). Latin has no “will” subjunctive, so it says “they are about to” instead.</p>
    </section>
  );
  const words = (
    <section key="w">
      <Head>Words that signal a subjunctive</Head>
      <Chart head={['word', 'means', 'clause']} rows={[
        ['~ut', 'to, so that · so… that · (after fear) that… not', 'purpose, command, result, fear'],
        ['~ne', 'not to, so that… not · (after fear) that', 'purpose, command, fear'],
        ['~ut non', 'so that… not', 'result (never ne)'],
        ['~qui', 'to (someone who would)', 'purpose'],
        ['~cum', 'when, since, although', 'cum clause'],
        ['~tamen', 'nevertheless: makes cum “although”', 'cum clause'],
        ['~cur · ubi · quo', 'why · where · where to', 'indirect question'],
        ['~quis, quid', 'who, what', 'indirect question'],
        ['~quot · quantus', 'how many · how great', 'indirect question'],
        ['~num', 'whether', 'indirect question'],
        ['~utrum… an / necne', 'whether… or / or not', 'indirect question'],
        ['~ita · sic · tam', 'so · in this way · so (+ adj.)', 'result'],
        ['~tantus · talis · tot', 'so great · such · so many', 'result'],
      ]} />
      <p className="mb-1 mt-3 text-[15px] font-semibold text-muted">Verbs that start a subjunctive clause</p>
      <Chart head={['verb', 'person in', 'then']} rows={[
        ['~impero, mando', 'dative', 'ut / ne: order to'],
        ['~persuadeo', 'dative', 'ut / ne: persuade to'],
        ['~oro, rogo', 'accusative', 'ut / ne: beg, ask to'],
        ['~moneo', 'accusative', 'ut / ne: warn, advise to'],
        ['~postulo', 'ab + ablative', 'ut / ne: demand that'],
        ['~quaero, rogo', 'ex / ab + abl. · acc.', 'question word: ask why, where…'],
        ['~scio, nescio', '—', 'question word: know why…'],
        ['~timeo', '—', 'ne = that · ut = that… not'],
        ['~accidit', '—', 'ut: it happened that'],
        ['~efficio', '—', 'ut: bring it about that'],
      ]} />
    </section>
  );
  const part = (
    <section key="p">
      <Head>Participles</Head>
      <Chart head={['participle', 'means', 'build it', 'example']} rows={[
        ['Present active', '“-ing”', 'present stem + ns', '~laudans, -ntis'],
        ['Perfect passive', '“having been -ed”', '4th part', '~laudatus, -a, -um'],
        ['Future active', '“about to”', '4th part + urus', '~laudaturus, -a, -um'],
      ]} />
      <Tip>Present active: 1st <b>-ans</b> · 2nd, 3rd <b>-ens</b> · 3rd -io, 4th <b>-iens</b>.</Tip>
    </section>
  );
  const inf = (
    <section key="f">
      <Head>Infinitives</Head>
      <Chart head={['tense', 'active', 'passive']} rows={[
        ['Present', '~laudare', '~laudari'],
        ['Perfect', '~laudavisse', '~laudatus esse'],
        ['Future', '~laudaturus esse', '~laudatum iri (rare)'],
      ]} />
      <Chart first={false} head={['', 'means', 'build it']} rows={[
        ['Present', 'to ___ · to be ___ed', '2nd part · passive -ari, -eri, -i (3rd), -iri'],
        ['Perfect', 'to have ___ed · to have been ___ed', 'perfect stem + isse · 4th part + esse'],
        ['Future', 'to be about to ___', '4th part + urus esse'],
      ]} />
      <Tip>Same idea as the subjunctive chart: present = same time, perfect = already done, future = later.</Tip>
    </section>
  );
  const order = form === 'tr' ? [<TranslateSheet key="t" />, words, seq, subj, irr]
    : form === 'part' ? [part, inf, subj, irr, seq, words]
    : form === 'inf' ? [inf, part, subj, irr, seq, words]
    : [subj, seq, words, irr, part, inf];
  return <div className="flex flex-col gap-7">{order}</div>;
}

function Guide({ form }) {
  const [open, setOpen] = useState(false);
  return (
    <aside className="min-w-0 lg:sticky lg:top-6 lg:self-start">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open}
        className="flex w-full items-center gap-2 rounded-2xl border border-line bg-surface px-4 py-3 text-left text-[15px] font-semibold lg:hidden">
        Cheat sheet
        <motion.span className="ml-auto text-muted" animate={{ rotate: open ? 180 : 0 }} transition={SPRING}><ChevronDown size={16} /></motion.span>
      </button>
      <div className={cx(open ? 'mt-3 block' : 'hidden', 'lg:mt-0 lg:block')}>
        <Panel className="p-5 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto">
          <GuideBody form={form} />
        </Panel>
      </div>
    </aside>
  );
}

/* ---------- practice ---------- */
const SETTINGS = [['Form', 'form', SUBJ_FORMS], ['Tense', 'tense', SUBJ_TENSES], ['Voice', 'voice', SUBJ_VOICES], ['Verbs', 'verbs', SUBJ_VERBS]];

export function Subjunctive({ store, embedded }) {
  const [cfg, setCfg] = useState(() => {
    const c = { ...SUBJ_DEFAULT, ...(store.get('hub').subjCfg || {}) };
    if (!SUBJ_TENSES.some(([k]) => k === c.tense)) c.tense = 'all'; // an option that was removed
    return c;
  });
  const [n, setN] = useState(0);
  const [q, setQ] = useState(() => subjQ(cfg, null));
  const [val, setVal] = useState('');
  const [res, setRes] = useState(null);
  const [tally, setTally] = useState({ ok: 0, n: 0 });
  const inp = useRef(null);
  useEffect(() => { if (inp.current) inp.current.focus(); }, [n]);

  function set(p) {
    const c = { ...cfg, ...p };
    if ((c.form === 'part' || c.form === 'inf') && c.verbs === 'irr') c.verbs = 'all';
    setCfg(c);
    store.update('hub', (h) => { h.subjCfg = c; });
    setQ(subjQ(c, null)); setVal(''); setRes(null); setN((x) => x + 1);
  }
  function finish(ok, diag, typed) {
    grade(store, { kind: 'gram', topic: q.topic, q: { head: q.head, topic: q.topic } }, ok ? 3 : 1, diag);
    setRes({ ok, diag, typed });
    setTally((t) => ({ ok: t.ok + (ok ? 1 : 0), n: t.n + 1 }));
  }
  function check() {
    if (res || !val.trim()) return;
    const ok = gCheck(q.cell, val);
    finish(ok, ok ? null : q.part ? diagnosePart(q, val) : q.irr ? diagnoseIrr(q, val) : diagnose(null, q, val), val);
  }
  function next() { setQ(subjQ(cfg, q.head)); setVal(''); setRes(null); setN((x) => x + 1); }
  const also = q.cell.ok.filter((x) => x !== q.cell.gold);

  return (
    <div className="flex flex-col gap-6">
      {!embedded && (
        <header>
          <p className="text-[13px] font-semibold uppercase tracking-wider text-accent">One verb, one form · type it · no macrons needed</p>
          <h1 className="font-serif text-[40px] font-medium leading-none tracking-tight">Subjunctive &amp; participles</h1>
        </header>
      )}
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_460px]">
        <div className="flex min-w-0 flex-col gap-5">
          <div className="flex flex-col gap-2.5">
            {SETTINGS.filter(([, k]) => cfg.form === 'tr' ? k === 'form' : cfg.form === 'part' || cfg.form === 'inf' ? k !== 'tense' && k !== 'voice' : true).map(([label, k, opts]) => (
              <div key={k} className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                <span className="w-12 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">{label}</span>
                <Choice id={'subj-' + k} label={label} value={cfg[k]} onChange={(v) => set({ [k]: v })} options={(cfg.form === 'part' || cfg.form === 'inf') && k === 'verbs' ? opts.filter(([v]) => v !== 'irr') : opts} />
              </div>
            ))}
          </div>

          {cfg.form === 'tr' ? <TranslatePractice store={store} /> : <Panel className="p-6">
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Chip tone="accent">Grammar</Chip>
                  <Chip>{q.inf ? 'Infinitive' : q.part ? 'Participle' : 'Subjunctive'}</Chip>
                  <Chip>{q.conj}</Chip>
                  <span className="ml-auto text-xs text-muted tabular" aria-live="polite">{tally.n ? tally.ok + ' of ' + tally.n + ' right this visit' : ''}</span>
                </div>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={n} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2, ease: EASE }} className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span lang="la" className="font-serif text-[clamp(40px,8vw,62px)] font-medium leading-none">{q.head}</span>
                      <span lang="la" className="font-serif text-lg text-muted">{q.parts.split(', ').slice(1).join(', ')} · {q.meaning}</span>
                    </div>
                    <p className="text-lg font-medium">Give the <span className="text-accent">{q.ask}</span>.</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <form autoComplete="off" noValidate onSubmit={(e) => { e.preventDefault(); if (res) next(); else check(); }} className="flex flex-col gap-4">
                <Field ref={inp} id="subj-answer" label="Your answer" big value={val} onChange={(e) => setVal(e.target.value)}
                  readOnly={!!res} state={res ? (res.ok ? 'ok' : 'bad') : null} gold={q.cell.gold} typed={val} />
                {!res && (
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Btn variant="primary" type="submit" disabled={!val.trim()}>Check</Btn>
                    <Btn variant="ghost" onClick={() => finish(false, null, '')}>I don’t know</Btn>
                  </div>
                )}
              </form>

              <AnimatePresence>
                {res && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: EASE }} className="flex flex-col gap-3">
                    <div className={cx('flex items-center gap-2 text-sm font-bold uppercase tracking-wide', res.ok ? 'text-good' : 'text-bad')}>
                      {res.ok ? <DrawCheck size={20} /> : <X size={18} strokeWidth={2.6} />}
                      {res.ok ? 'Correct' : 'Not quite'}
                    </div>
                    {also.length > 0 && <p lang="la" className="text-sm text-muted">Also accepted: <span className="font-serif text-lg text-ink">{also.join(', ')}</span></p>}
                    {res.diag && (
                      <div className="flex items-start gap-3 rounded-xl bg-sunken px-4 py-3">
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-warm-soft text-warm"><Target size={16} /></span>
                        <p className="text-[15px] leading-relaxed"><strong className="font-semibold">{PATTERNS[res.diag.cat].label}.</strong> {res.diag.msg}</p>
                      </div>
                    )}
                    {!res.ok && <p className="rounded-xl bg-accent-soft/60 px-4 py-3 text-[15px] leading-relaxed"><strong className="font-semibold">Rule.</strong> {q.rule}</p>}
                    {!res.ok && <p lang="la" className="text-sm text-muted">{q.inf ? 'All infinitives' : q.part ? 'All participles' : 'Whole tense'}: {q.full.map((c) => c.gold).join(', ')}</p>}
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Btn variant="primary" onClick={next}>Next <ArrowRight size={16} /></Btn>
                      <span className="ml-auto hidden text-xs text-muted sm:inline"><Kbd>Enter</Kbd> next</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Panel>}
        </div>
        <Guide form={cfg.form} />
      </div>
    </div>
  );
}
