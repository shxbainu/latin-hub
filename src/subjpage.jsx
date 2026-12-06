import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, Target, X } from 'lucide-react';
import { Btn, Chip, Kbd, Panel, Field, DrawCheck, Choice, cx, EASE, SPRING } from './ui.jsx';
import { gCheck, diagnose, grade, PATTERNS } from './model.js';
import { TranslatePractice, TranslateSheet } from './translate.jsx';
import { SUBJ_FORMS, SUBJ_TENSES, SUBJ_VOICES, SUBJ_VERBS, SUBJ_DEFAULT, subjQ, diagnoseIrr, diagnosePart, irregGuide } from './subj.js';

const Lat = ({ children, className }) => <span lang="la" className={cx('font-serif', className)}>{children}</span>;

/* ---------- the cheat sheet ---------- */
function Head({ children }) {
  return <h3 className="mb-2 font-serif text-[22px] font-medium leading-tight">{children}</h3>;
}
// [name, how to build it, example]
const SUBJ_BUILD = [
  ['Present', <>change the vowel: <b className="text-accent">e · ea · a · ia</b></>, 'laudet, moneat, regat, audiat'],
  ['Imperfect', 'infinitive + endings', 'laudaret'],
  ['Perfect', 'perfect stem + erim', 'laudaverit'],
  ['Pluperfect', 'perfect stem + issem', 'laudavisset'],
  ['Future', 'no real one: 4th part + urus + sim / essem', 'laudaturus sit, laudaturus esset'],
];
const PASS_BUILD = [['Present, imperfect', 'passive endings -r, -ris, -tur…', 'laudetur, laudaretur'], ['Perfect, pluperfect', '4th part + sim / essem', 'laudatus sit, laudatus esset']];
const PART_BUILD = [
  ['Present active', '“-ing”', 'present stem + ns', 'laudans, monens, regens, audiens'],
  ['Perfect passive', '“having been -ed”', '4th part: -us, -a, -um', 'laudatus, -a, -um'],
  ['Future active', '“about to”', '4th part + urus', 'laudaturus, -a, -um'],
];
function Step({ name, how, eg, note }) {
  return (
    <div className="border-b border-line/70 py-2 last:border-b-0">
      <p className="flex flex-wrap items-baseline justify-between gap-x-3 text-[15px]"><span className="font-semibold">{name}{note && <span className="font-normal text-muted"> {note}</span>}</span><span>{how}</span></p>
      <Lat className="text-[17px] text-accent">{eg}</Lat>
    </div>
  );
}

// Full sum / possum subjunctive charts: these are irregular, so they're spelled out.
function IrrChart({ id }) {
  const g = irregGuide(id);
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead><tr>
          <th className="pb-1 pr-2 text-[15px] font-semibold"><Lat>{id}</Lat></th>
          {g.rows.map(([n]) => <th key={n} className="pb-1 pr-2 text-[14px] font-semibold text-muted">{n}</th>)}
        </tr></thead>
        <tbody>{[0, 1, 2, 3, 4, 5].map((i) => (
          <tr key={i} className="border-t border-line/70">
            <td className="py-1 pr-2 text-[14px] text-muted">{['I', 'you', 'he/she', 'we', 'you all', 'they'][i]}</td>
            {g.rows.map(([n, f]) => <td key={n} className="py-1 pr-2"><Lat className="text-[16px]">{f[i]}</Lat></td>)}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}

function GuideBody({ form }) {
  const subj = (
    <section key="s">
      <Head>Subjunctive: build it</Head>
      {SUBJ_BUILD.map(([n, h, e]) => <Step key={n} name={n} how={h} eg={e} />)}
      <p className="mt-2 rounded-lg bg-hl px-3 py-2 text-[15px]">Present vowel trick: <b>“wE fEAr A lIAr”</b>. 1st e · 2nd ea · 3rd a · 3rd -io and 4th ia.</p>
      <p className="mb-1 mt-3 text-[15px] font-semibold text-muted">Passive</p>
      {PASS_BUILD.map(([n, h, e]) => <Step key={n} name={n} how={h} eg={e} />)}
    </section>
  );
  const irr = (
    <section key="i">
      <Head>sum &amp; possum subjunctive</Head>
      <IrrChart id="sum" />
      <div className="mt-3"><IrrChart id="possum" /></div>
      <p className="mt-2 rounded-lg bg-hl px-3 py-2 text-[15px]">possum = <b>pos</b> + the sum form: pos + <b>sim</b> = possim, pos + <b>sem</b> = possem. Perfect and pluperfect use <b>potu-</b>: potuerim, potuissem.</p>
    </section>
  );
  const part = (
    <section key="p">
      <Head>Participles: build it</Head>
      {PART_BUILD.map(([n, m, h, e]) => <Step key={n} name={n} note={m} how={h} eg={e} />)}
      <p className="mt-2 rounded-lg bg-hl px-3 py-2 text-[15px]">Present active endings: 1st <b>-ans</b> · 2nd, 3rd <b>-ens</b> · 3rd -io, 4th <b>-iens</b>. Genitive <b>-ntis</b>.</p>
      <p className="mt-2 text-[15px] text-muted">The 4th principal part is the key for two of them: <Lat className="text-ink">laudatum</Lat> → <Lat className="text-ink">laudatus</Lat>, <Lat className="text-ink">laudaturus</Lat>.</p>
    </section>
  );
  return (
    <div className="flex flex-col gap-6">
      {form === 'tr' ? <TranslateSheet key="t" /> : null}
      {form === 'part' ? [part, subj, irr] : [subj, irr, part]}
      <section>
        <Head>Which subjunctive tense?</Head>
        <div className="grid grid-cols-[auto_1fr_1fr_1fr] gap-1.5 text-[15px]">
          <span /><span className="font-semibold text-muted">same time</span><span className="font-semibold text-muted">already done</span><span className="font-semibold text-muted">later</span>
          <span className="font-semibold">Now verb</span><span className="rounded-lg bg-sunken px-2 py-1">present</span><span className="rounded-lg bg-sunken px-2 py-1">perfect</span><span className="rounded-lg bg-sunken px-2 py-1"><Lat>-urus sim</Lat></span>
          <span className="font-semibold">Past verb</span><span className="rounded-lg bg-sunken px-2 py-1">imperfect</span><span className="rounded-lg bg-sunken px-2 py-1">pluperfect</span><span className="rounded-lg bg-sunken px-2 py-1"><Lat>-urus essem</Lat></span>
        </div>
        <p className="mt-2 text-[15px] text-muted">Now = present, future, future perfect. Past = imperfect, perfect, pluperfect. “Later” is mostly in indirect questions: nescio quid facturus sit = I don’t know what he will do.</p>
      </section>
    </div>
  );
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
  const [cfg, setCfg] = useState(() => ({ ...SUBJ_DEFAULT, ...(store.get('hub').subjCfg || {}) }));
  const [n, setN] = useState(0);
  const [q, setQ] = useState(() => subjQ(cfg, null));
  const [val, setVal] = useState('');
  const [res, setRes] = useState(null);
  const [tally, setTally] = useState({ ok: 0, n: 0 });
  const inp = useRef(null);
  useEffect(() => { if (inp.current) inp.current.focus(); }, [n]);

  function set(p) {
    const c = { ...cfg, ...p };
    if (c.form === 'part' && c.verbs === 'irr') c.verbs = 'all';
    if (c.tense === 'sfut' && c.verbs === 'irr') c.tense = 'all';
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
            {SETTINGS.filter(([, k]) => cfg.form === 'tr' ? k === 'form' : cfg.form === 'part' ? k !== 'tense' && k !== 'voice' : !(k === 'voice' && cfg.tense === 'sfut')).map(([label, k, opts]) => (
              <div key={k} className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                <span className="w-12 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">{label}</span>
                <Choice id={'subj-' + k} label={label} value={cfg[k]} onChange={(v) => set({ [k]: v })} options={(cfg.form === 'part' || cfg.tense === 'sfut') && k === 'verbs' ? opts.filter(([v]) => v !== 'irr') : cfg.verbs === 'irr' && k === 'tense' ? opts.filter(([v]) => v !== 'sfut') : opts} />
              </div>
            ))}
          </div>

          {cfg.form === 'tr' ? <TranslatePractice store={store} /> : <Panel className="p-6">
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Chip tone="accent">Grammar</Chip>
                  <Chip>{q.part ? 'Participle' : 'Subjunctive'}</Chip>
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
                    {!res.ok && <p lang="la" className="text-sm text-muted">{q.part ? 'All participles' : 'Whole tense'}: {q.full.map((c) => c.gold).join(', ')}</p>}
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
