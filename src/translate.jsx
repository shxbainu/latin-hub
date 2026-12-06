import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, X } from 'lucide-react';
import { Btn, Chip, Panel, Choice, cx, EASE } from './ui.jsx';
import { grade, shuffle } from './model.js';
import { SENTENCES, TR_TYPES, TR_DIRS, TR_TYPE_NAME, autoGrade, missedSpans } from './sentences.js';

const Lat = ({ children, className }) => <span lang="la" className={cx('font-serif', className)}>{children}</span>;

// Latin with the key subjunctive verbs highlighted.
function Marked({ text, keys }) {
  const words = keys.flatMap((k) => k.split(' '));
  return text.split(/(\s+)/).map((w, i) => {
    const bare = w.toLowerCase().replace(/[^a-z]/g, '');
    return words.includes(bare) ? <mark key={i} className="rounded bg-hl px-0.5 text-ink">{w}</mark> : <React.Fragment key={i}>{w}</React.Fragment>;
  });
}

// The model answer with the meaning words you left out underlined.
function Missed({ s, missing }) {
  const keyWords = s.key.flatMap((k) => k.split(' '));
  return missedSpans(s, missing).map(([w, miss], i) => {
    const key = s.dir === 'en' && keyWords.includes(w.toLowerCase().replace(/[^a-z]/g, ''));
    return <span key={i} className={cx(miss && 'underline decoration-bad decoration-2 underline-offset-4', key && 'rounded bg-hl px-0.5')}>{w}</span>;
  });
}

/* ---------- cheat sheet ---------- */
const HOW = [
  ['Purpose', 'ut / ne, qui', '“to”, “in order to”, “so as not to”', 'venit ut videret · he came to see'],
  ['Indirect command', 'order / ask + ut / ne', '“to”, “not to” after the order', 'imperavit eis ut irent · he ordered them to go'],
  ['Fearing', 'timeo ne / ut', 'ne = “that”, ut = “that… not”', 'timeo ne veniat · I fear he will come'],
  ['Indirect question', 'ask / know + cur, ubi, quis, num…', 'normal English, no question mark', 'rogavit ubi esset · he asked where he was'],
  ['Result', 'tam, ita, tantus, tot… ut', '“so… that”', 'tam fortis ut… · so brave that…'],
  ['Cum', 'cum + subjunctive', '“when”, “since”, or with tamen “although”', 'cum venisset · when he had come'],
];
const TENSE = [['present', 'is / will'], ['imperfect', 'was / would'], ['perfect', 'has / did'], ['pluperfect', 'had']];

export function TranslateSheet() {
  return (
    <div className="flex flex-col gap-6">
      <section>
        <h3 className="mb-2 font-serif text-[22px] font-medium leading-tight">Latin → English</h3>
        <ol className="flex flex-col gap-1.5 text-[15px]">
          <li><b>1.</b> Find the main verb first and translate it.</li>
          <li><b>2.</b> Spot the clause word (ut, ne, cum, qui, cur…) and the subjunctive verb.</li>
          <li><b>3.</b> Name the clause, then use its English pattern below.</li>
        </ol>
      </section>
      <section>
        <h3 className="mb-2 font-serif text-[22px] font-medium leading-tight">Clause → English</h3>
        {HOW.map(([n, spot, en, eg]) => (
          <div key={n} className="border-b border-line/70 py-2 last:border-b-0">
            <p className="flex flex-wrap items-baseline justify-between gap-x-3 text-[15px]"><span className="font-semibold">{n}</span><span className="text-muted">{spot}</span></p>
            <p className="text-[15px]">{en}</p>
            <Lat className="text-[16px] text-accent">{eg}</Lat>
          </div>
        ))}
      </section>
      <section>
        <h3 className="mb-2 font-serif text-[22px] font-medium leading-tight">Subjunctive tense → English</h3>
        <div className="grid grid-cols-2 gap-1.5 text-[15px]">
          {TENSE.map(([t, en]) => <div key={t} className="rounded-lg bg-sunken px-3 py-1.5"><b>{t}</b> · {en}</div>)}
        </div>
        <p className="mt-2 rounded-lg bg-hl px-3 py-2 text-[15px]">English → Latin: main verb now → present / perfect. Main verb past → imperfect / pluperfect. Purpose, commands and result only use present or imperfect.</p>
      </section>
    </div>
  );
}
/* ---------- practice ---------- */
const deckOf = (cfg) => shuffle(SENTENCES.filter((s) => (cfg.dir === 'both' || s.dir === cfg.dir) && (cfg.type === 'all' || s.type === cfg.type)));

export function TranslatePractice({ store }) {
  const [cfg, setCfg] = useState(() => ({ dir: 'both', type: 'all', ...(store.get('hub').trCfg || {}) }));
  const [deck, setDeck] = useState(() => deckOf(cfg));
  const [val, setVal] = useState('');
  const [shown, setShown] = useState(false);
  const [tally, setTally] = useState({ ok: 0, n: 0 });
  const [n, setN] = useState(0);
  const inp = useRef(null);
  useEffect(() => { if (inp.current) inp.current.focus({ preventScroll: true }); }, [n]);

  const s = deck[0];
  function set(p) {
    const c = { ...cfg, ...p };
    setCfg(c); store.update('hub', (h) => { h.trCfg = c; });
    setDeck(deckOf(c)); setVal(''); setShown(false); setN((x) => x + 1);
  }
  function rate(ok) {
    grade(store, { kind: 'gram', topic: 'clause', q: { head: s.id, topic: 'clause' } }, ok ? 3 : 1, null);
    setTally((t) => ({ ok: t.ok + (ok ? 1 : 0), n: t.n + 1 }));
    // A miss comes back three sentences later; a finished deck reshuffles.
    let d = deck.slice(1);
    if (!ok) d.splice(Math.min(3, d.length), 0, s);
    if (!d.length) d = deckOf(cfg);
    setDeck(d); setVal(''); setShown(false); setN((x) => x + 1);
  }
  const ag = shown && s ? autoGrade(s, val) : null;
  const keyOk = ag && s.dir === 'en' ? ag.keyOk : null;
  const VERDICT = { right: ['Looks right', 'text-good'], close: ['Close: check the marked words, then decide', 'text-warm'], wrong: ['Not quite', 'text-bad'] };

  return (
    <>
      {/* Way and Clause sit under the page's Form choice, styled the same. */}
      <div className="-mt-2.5 flex flex-col gap-2.5">
        {[['Way', 'dir', TR_DIRS], ['Clause', 'type', TR_TYPES]].map(([label, k, opts]) => (
          <div key={k} className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
            <span className="w-12 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">{label}</span>
            <Choice id={'tr-' + k} label={label} value={cfg[k]} onChange={(v) => set({ [k]: v })} options={opts} />
          </div>
        ))}
      </div>

        {!s ? <Panel className="p-6 text-[17px]">No sentences for that choice yet. Pick another clause or direction.</Panel> : (
          <Panel className="p-6">
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-2">
                <Chip tone="accent">Lesson {s.lesson}</Chip>
                <Chip>{TR_TYPE_NAME[s.type]}</Chip>
                <span className="ml-auto text-[13px] text-muted tabular" aria-live="polite">{tally.n ? tally.ok + ' of ' + tally.n + ' right this visit' : SENTENCES.length + ' sentences from the book'}</span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={n} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2, ease: EASE }} className="flex flex-col gap-2">
                  <p className="text-[15px] font-semibold text-muted">{s.dir === 'la' ? 'Translate into English' : 'Translate into Latin'}</p>
                  {s.dir === 'la'
                    ? <Lat className="text-[clamp(24px,3.2vw,32px)] leading-snug">{s.la}</Lat>
                    : <p className="text-[clamp(21px,2.6vw,27px)] font-medium leading-snug">{s.en}</p>}
                </motion.div>
              </AnimatePresence>

              <form autoComplete="off" noValidate className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); if (!shown) setShown(true); }}>
                <label htmlFor="tr-answer" className="text-[13px] font-semibold text-muted">Your translation</label>
                <textarea ref={inp} id="tr-answer" lang={s.dir === 'la' ? 'en' : 'la'} rows={3} value={val} readOnly={shown} onChange={(e) => setVal(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (!shown) setShown(true); else { const v = autoGrade(s, val).verdict; if (v !== 'close') rate(v === 'right'); } } }}
                  spellCheck={s.dir === 'la'} autoCapitalize="off" autoCorrect="off"
                  className={cx('w-full resize-y rounded-xl border-2 border-line bg-surface px-3.5 py-3 text-[18px] leading-relaxed outline-none transition-colors focus:border-accent', s.dir === 'en' && 'font-serif text-[20px]')} />
                {!shown && (
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Btn variant="primary" type="submit">Check</Btn>
                    <span className="text-[14px] text-muted">Word order doesn’t matter. Enter checks it.</span>
                  </div>
                )}
              </form>

              <AnimatePresence>
                {shown && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: EASE }} className="flex flex-col gap-3">
                    <p className={cx('flex flex-wrap items-center gap-x-2 text-[16px] font-semibold', VERDICT[ag.verdict][1])} aria-live="polite">
                      {ag.verdict === 'right' ? <Check size={18} /> : ag.verdict === 'wrong' ? <X size={18} /> : null}
                      {VERDICT[ag.verdict][0]}
                      <span className="font-normal text-muted">· {Math.round(ag.score * 100)}% of the words match{ag.missing.length ? ', underlined ones are missing' : ''}{ag.negOff ? ' · your “not” doesn’t match' : ''}</span>
                    </p>
                    <div className="rounded-xl bg-good-soft px-4 py-3">
                      <p className="text-[13px] font-semibold text-good">{s.dir === 'la' ? 'English' : 'Latin'}</p>
                      {s.dir === 'la'
                        ? <p className="text-[18px] leading-relaxed"><Missed s={s} missing={ag.missing} /></p>
                        : <Lat className="text-[22px] leading-snug"><Missed s={s} missing={ag.missing} /></Lat>}
                    </div>
                    {s.dir === 'la' && <p className="text-[16px]"><Lat className="text-[19px]"><Marked text={s.la} keys={s.key} /></Lat></p>}
                    {keyOk !== null && (
                      <p className={cx('flex items-center gap-2 text-[15px] font-semibold', keyOk ? 'text-good' : 'text-bad')}>
                        {keyOk ? <Check size={18} /> : <X size={18} />}
                        {keyOk ? 'You have the key subjunctive: ' : 'The key subjunctive is missing: '}<Lat className="text-[17px]">{s.key.join(' / ')}</Lat>
                      </p>
                    )}
                    <p className="rounded-xl bg-accent-soft/60 px-4 py-3 text-[15px] leading-relaxed"><strong className="font-semibold">Why.</strong> {s.tip}</p>
                    {/* The grader only compares words, so you can always overrule it. */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      {ag.verdict === 'close' ? (
                        <>
                          <span className="text-[15px] font-semibold">Did you get it?</span>
                          <Btn variant="primary" onClick={() => rate(true)}>Got it <ArrowRight size={16} /></Btn>
                          <Btn onClick={() => rate(false)}>Missed it, show again later</Btn>
                        </>
                      ) : (
                        <>
                          <Btn variant="primary" onClick={() => rate(ag.verdict === 'right')}>Next <ArrowRight size={16} /></Btn>
                          <Btn variant="ghost" onClick={() => rate(ag.verdict !== 'right')}>{ag.verdict === 'right' ? 'No, I missed it' : 'No, mine is right too'}</Btn>
                        </>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Panel>
        )}
    </>
  );
}
