import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Lightbulb, X } from 'lucide-react';
import { Btn, Chip, Kbd, Panel, Tabs, DrawCheck, cx, EASE } from './ui.jsx';
import { grade, shuffle } from './model.js';
import { keyWordDeck, keyPickNote, KEY_ITEMS, KEY_SIGNALS, KEY_VERBS } from './subj.js';
import { Steps, Match } from './setview.jsx';

const GROUP = 5;
const learnedOf = (store) => store.get('hub').kwLearned || {};

// Key words: signal words and the verbs that start subjunctive clauses. Learn new in groups, or practice all.
export function KeyWords({ store }) {
  const [tab, setTab] = useState(() => (Object.keys(learnedOf(store)).length ? 'practice' : 'learn'));
  return (
    <div className="flex flex-col gap-4">
      <Tabs id="kw" value={tab} onChange={setTab} tabs={[['learn', 'Learn new'], ['practice', 'Practice']]} />
      {tab === 'learn' ? <Learn store={store} onPractice={() => setTab('practice')} /> : <Quiz store={store} key="all" />}
    </div>
  );
}

/* ---------- Learn new: meet, match, recall in groups of 5 ---------- */
function Learn({ store, onPractice }) {
  const learned = learnedOf(store);
  const st = store.get('hub').kwLearn || null;
  const save = (v) => store.update('hub', (h) => { h.kwLearn = v; });
  const fresh = KEY_ITEMS.filter((x) => !learned[x.id]);
  const chunk = st && st.ids ? st.ids.map((id) => KEY_ITEMS.find((x) => x.id === id)).filter(Boolean) : null;
  const mark = (ids) => store.update('hub', (h) => { const now = Date.now(); h.kwLearned = { ...(h.kwLearned || {}) }; ids.forEach((id) => { h.kwLearned[id] = now; }); });

  function start() { const ids = fresh.slice(0, GROUP).map((x) => x.id); if (ids.length) save({ ids, phase: 'meet', i: 0, miss: {} }); }
  function knowIt(item) {
    mark([item.id]);
    const ids = st.ids.filter((x) => x !== item.id);
    const fill = fresh.find((x) => x.id !== item.id && !ids.includes(x.id));
    if (fill) ids.push(fill.id);
    save(ids.length ? { ...st, ids, i: Math.min(st.i, ids.length - 1) } : null);
  }
  function finish(missed) { mark(chunk.map((x) => x.id)); save({ ...st, phase: 'done', miss: { ...st.miss, ...missed } }); }

  if (!chunk || st.phase === 'done') {
    const justDone = st && st.phase === 'done' && chunk;
    return (
      <Panel className="flex flex-col items-start gap-4 p-7">
        {justDone ? (
          <>
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-good-soft text-good"><DrawCheck size={26} /></span>
            <h2 className="text-2xl font-bold tracking-tight">Group learned</h2>
            <div className="flex flex-wrap gap-2">{chunk.map((x) => <Chip key={x.id} tone={st.miss[x.id] ? 'warm' : 'good'}><span lang="la" className="font-serif text-sm">{x.la}</span>{st.miss[x.id] ? ' · practice this one' : ''}</Chip>)}</div>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold tracking-tight">{fresh.length ? fresh.length + ' key words to learn' : 'Every key word learned'}</h2>
            <p className="max-w-prose text-[15px] text-muted">{fresh.length ? 'Groups of 5: meet each word with a memory hook, match them up, then a quick quiz on what you just met.' : 'Keep them fresh in Practice.'}</p>
          </>
        )}
        <div className="flex flex-wrap gap-2.5">
          {fresh.length > 0 && <Btn variant="primary" onClick={start}>{justDone ? 'Learn the next ' + Math.min(GROUP, fresh.length) : 'Start learning'} <ArrowRight size={16} /></Btn>}
          {(justDone || !fresh.length) && <Btn onClick={onPractice}>Practice</Btn>}
        </div>
      </Panel>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Steps phase={st.phase} />
        <span className="text-sm text-muted tabular">{fresh.length} new left</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={st.phase} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.26, ease: EASE }}>
          {st.phase === 'meet' && <Meet chunk={chunk} i={st.i} onI={(i) => save({ ...st, i })} onKnow={knowIt} onNext={() => save({ ...st, phase: chunk.length > 1 ? 'match' : 'recall' })} />}
          {st.phase === 'match' && <Match chunk={chunk.map((x) => ({ id: x.id, forms: [x.la], meaning: x.en }))}
            onMiss={(id) => save({ ...st, miss: { ...st.miss, [id]: true } })} onDone={() => save({ ...st, phase: 'recall' })} onBack={() => save({ ...st, phase: 'meet', i: 0 })} />}
          {st.phase === 'recall' && <Quiz store={store} only={st.ids} onFinish={finish} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Meet({ chunk, i, onI, onNext, onKnow }) {
  const x = chunk[i];
  const next = () => (i < chunk.length - 1 ? onI(i + 1) : onNext());
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') { e.preventDefault(); next(); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.div key={x.id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3, ease: EASE }}>
        <Panel className="flex flex-col gap-5 p-6 sm:p-8">
          <div className="flex flex-wrap gap-2">
            <Chip tone="accent">Word {i + 1} of {chunk.length}</Chip>
            <Chip>{x.id[0] === 'S' ? 'Signal word' : 'Verb'}</Chip>
          </div>
          <div className="flex flex-col gap-2">
            <span lang="la" className="font-serif text-[clamp(48px,9vw,76px)] font-medium leading-none">{x.la}</span>
            <span className="text-[26px] font-semibold tracking-tight">{x.en}</span>
          </div>
          {x.rule && <p className="rounded-xl border-2 border-accent/40 bg-accent/5 px-4 py-3"><span className="block text-[13px] font-semibold uppercase tracking-[0.1em] text-accent">The rule to memorize</span><span lang="la" className="font-serif text-[24px] font-medium">{x.rule}</span></p>}
          <dl className="flex flex-col divide-y divide-line rounded-xl border border-line">
            {x.info.map(([k, v]) => (
              <div key={k} className="grid gap-x-4 px-3.5 py-2 sm:grid-cols-[110px_1fr]"><dt className="text-[15px] font-semibold text-muted">{k}</dt><dd className="text-[16px]">{v}</dd></div>
            ))}
          </dl>
          {x.hook && <p className="flex items-start gap-2 rounded-xl bg-hl/45 px-4 py-3 text-[15px] leading-relaxed"><Lightbulb size={17} className="mt-0.5 shrink-0" />{x.hook}</p>}
          <div className="flex flex-wrap gap-2.5">
            <Btn variant="primary" onClick={next}>{i < chunk.length - 1 ? 'Next word' : 'Match them up'} <ArrowRight size={16} /></Btn>
            {i > 0 && <Btn onClick={() => onI(i - 1)}>Back</Btn>}
            <Btn variant="ghost" onClick={() => onKnow(x)}>I already know this</Btn>
          </div>
        </Panel>
      </motion.div>
    </AnimatePresence>
  );
}

/* ---------- multiple-choice quiz: all words forever (Practice), or one group once (Learn's recall step) ---------- */
function Quiz({ store, only, onFinish }) {
  const make = () => (only ? shuffle(keyWordDeck().filter((q) => only.includes(q.item))) : keyWordDeck());
  const [deck, setDeck] = useState(make);
  const [res, setRes] = useState(null);
  const [tally, setTally] = useState({ ok: 0, n: 0 });
  const [missed, setMissed] = useState({});
  const [n, setN] = useState(0);
  const q = deck[0];

  function pick(id) {
    if (res) return;
    const ok = id === q.answer;
    grade(store, { kind: 'gram', topic: 'clause', q: { head: 'kw:' + q.id, topic: 'clause' } }, ok ? 3 : 1, null);
    if (!ok) setMissed((m) => ({ ...m, [q.item]: true }));
    setRes({ ok, id }); setTally((t) => ({ ok: t.ok + (ok ? 1 : 0), n: t.n + 1 }));
  }
  function next() {
    // A miss comes back a few cards later. Practice reshuffles when the deck runs out; Learn's quiz ends.
    let d = deck.slice(1);
    if (!res.ok) d.splice(Math.min(only ? 2 : 4, d.length), 0, q);
    if (!d.length) { if (onFinish) { onFinish(missed); return; } d = make(); }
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
  if (!q) return null;

  return (
    <Panel className="p-6">
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-2">
          <Chip tone="accent">{only ? 'Quick quiz' : 'Key words'}</Chip>
          <span className="ml-auto text-[13px] text-muted tabular" aria-live="polite">
            {only ? deck.length + ' left' : tally.n ? tally.ok + ' of ' + tally.n + ' right this visit' : KEY_SIGNALS.length + ' signal words · ' + KEY_VERBS.length + ' verbs'}
          </span>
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
            {!res.ok && (
              <div className="grid gap-2 rounded-xl border-2 border-bad/40 bg-bad-soft/50 px-4 py-3 text-[16px] sm:grid-cols-[110px_1fr]">
                <span className="font-semibold text-bad">You picked</span>
                <span><b lang={q.laChoices ? 'la' : 'en'} className={cx(q.laChoices && 'font-serif text-lg')}>{res.id}</b> <span className="text-muted">— {keyPickNote(q, res.id)}</span></span>
                <span className="font-semibold text-good">Answer</span>
                <b lang={q.laChoices ? 'la' : 'en'} className={cx(q.laChoices && 'font-serif text-lg')}>{q.answer}</b>
              </div>
            )}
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
