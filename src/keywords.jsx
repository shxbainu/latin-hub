import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { Btn, Chip, Kbd, Panel, DrawCheck, cx, EASE } from './ui.jsx';
import { grade } from './model.js';
import { keyWordDeck, KEY_SIGNALS, KEY_VERBS } from './subj.js';

// Key words practice: signal words and the verbs that start subjunctive clauses, as quick multiple choice.
export function KeyWords({ store }) {
  const [deck, setDeck] = useState(keyWordDeck);
  const [res, setRes] = useState(null);
  const [tally, setTally] = useState({ ok: 0, n: 0 });
  const [n, setN] = useState(0);
  const q = deck[0];

  function pick(id) {
    if (res) return;
    const ok = id === q.answer;
    grade(store, { kind: 'gram', topic: 'clause', q: { head: 'kw:' + q.id, topic: 'clause' } }, ok ? 3 : 1, null);
    setRes({ ok, id }); setTally((t) => ({ ok: t.ok + (ok ? 1 : 0), n: t.n + 1 }));
  }
  function next() {
    // A miss comes back four cards later; a finished deck reshuffles.
    let d = deck.slice(1);
    if (!res.ok) d.splice(Math.min(4, d.length), 0, q);
    if (!d.length) d = keyWordDeck();
    setDeck(d); setRes(null); setN((x) => x + 1);
  }
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (!res && /^[1-5]$/.test(e.key) && q.choices[+e.key - 1]) { e.preventDefault(); pick(q.choices[+e.key - 1].id); }
      else if (res && e.key === 'Enter') { e.preventDefault(); next(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <Panel className="p-6">
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-2">
          <Chip tone="accent">Key words</Chip>
          <span className="ml-auto text-[13px] text-muted tabular" aria-live="polite">{tally.n ? tally.ok + ' of ' + tally.n + ' right this visit' : KEY_SIGNALS.length + ' signal words · ' + KEY_VERBS.length + ' verbs'}</span>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={n} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2, ease: EASE }} className="flex flex-col gap-2">
            {q.la ? <span lang="la" className="font-serif text-[clamp(40px,8vw,62px)] font-medium leading-none">{q.show}</span>
              : <p className="text-[clamp(24px,3.4vw,32px)] font-semibold leading-tight">{q.show}</p>}
            <p className="text-lg font-medium">{q.ask}</p>
          </motion.div>
        </AnimatePresence>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {q.choices.map((c, i) => {
            const right = res && c.id === q.answer, wrong = res && res.id === c.id && !res.ok;
            return (
              <button key={c.id} type="button" onClick={() => pick(c.id)} disabled={!!res}
                className={cx('flex items-center gap-3 rounded-xl border-2 px-3.5 py-3 text-left transition-colors', right ? 'border-good bg-good-soft' : wrong ? 'border-bad bg-bad-soft' : 'border-line bg-surface hover:border-accent/60')}>
                <Kbd>{i + 1}</Kbd>
                <span lang={q.laChoices ? 'la' : 'en'} className={cx('font-semibold', q.laChoices && 'font-serif text-lg')}>{c.label}</span>
              </button>
            );
          })}
        </div>
        {res && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, ease: EASE }} className="flex flex-col gap-3">
            <div className={cx('flex items-center gap-2 text-sm font-bold uppercase tracking-wide', res.ok ? 'text-good' : 'text-bad')}>
              {res.ok ? <DrawCheck size={20} /> : <X size={18} strokeWidth={2.6} />}{res.ok ? 'Correct' : 'Not quite, it comes back in a few cards'}
            </div>
            <p className="rounded-xl bg-accent-soft/60 px-4 py-3 text-[15px] leading-relaxed">{q.note}</p>
            <div className="flex items-center gap-2.5">
              <Btn variant="primary" onClick={next}>Next <ArrowRight size={16} /></Btn>
              <span className="ml-auto hidden text-xs text-muted sm:inline"><Kbd>Enter</Kbd> next</span>
            </div>
          </motion.div>
        )}
      </div>
    </Panel>
  );
}
