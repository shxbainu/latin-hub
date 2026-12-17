import React, { useEffect, useState } from 'react';
import { ArrowLeft, Undo2 } from 'lucide-react';
import { Btn, Kbd, Panel, GenderDot } from './ui.jsx';
import { freePool, ON_SHEET, sortedOf } from './model.js';

// Know / don't know: flip through every word not on the student's sheet and sort it. Sorted words stay sorted (hub.sorted).
export function SortWords({ store, lessons, onExit, onPractice }) {
  const mark = (id, v) => store.update('hub', (h) => { h.sorted = { ...(h.sorted || {}), [id]: v }; });
  // The list is fixed when the page opens, so marking a word doesn't reshuffle it.
  const [list] = useState(() => {
    const s = sortedOf(store);
    const left = freePool(store, { lessons, unlearned: true }).map((p) => p.card).filter((c) => !ON_SHEET(c) && !s[c.id]);
    for (let i = left.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [left[i], left[j]] = [left[j], left[i]]; }
    return left;
  });
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const card = list[i];
  const answer = (v) => { if (!card) return; mark(card.id, v); setI(i + 1); setFlip(false); };
  const undo = () => { if (!i) return; store.update('hub', (h) => { delete (h.sorted || {})[list[i - 1].id]; }); setI(i - 1); setFlip(false); };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); setFlip((f) => !f); }
      else if (e.key === '1' || e.key === 'ArrowLeft') answer('d');
      else if (e.key === '2' || e.key === 'ArrowRight') answer('k');
      else if (e.key === 'Backspace') undo();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const s = sortedOf(store);
  const pool = freePool(store, { lessons, unlearned: true }).map((p) => p.card);
  const sheet = pool.filter(ON_SHEET).length;
  const dont = pool.filter((c) => !ON_SHEET(c) && s[c.id] === 'd').length;
  const know = pool.filter((c) => !ON_SHEET(c) && s[c.id] === 'k').length;
  const total = pool.length - sheet;

  return (
    <div className="flex flex-col gap-5">
      <button type="button" onClick={onExit} className="flex items-center gap-1 self-start text-[13px] font-semibold text-accent hover:underline"><ArrowLeft size={15} />Back to today</button>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-[34px] font-medium leading-none tracking-tight">Know it or not?</h1>
          <p className="mt-2 text-[15px] text-muted">Every word in lessons 1–49 except the {sheet} on your sheet (those already count as don’t know). Be honest: a word you hesitate on is a don’t know.</p>
        </div>
        <Btn variant="primary" onClick={onPractice}>Practice my {sheet + dont} don’t-know words</Btn>
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
        <span><b>{know + dont}</b> of {total} sorted</span>
        <span className="text-good"><b>{know}</b> know</span>
        <span className="text-warm"><b>{dont}</b> don’t know</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-sunken"><div className="h-full bg-accent transition-all" style={{ width: (100 * (know + dont)) / Math.max(1, total) + '%' }} /></div>

      {card ? (
        <Panel className="flex flex-col items-center gap-6 p-8">
          <button type="button" onClick={() => setFlip(!flip)} className="flex min-h-[180px] w-full flex-col items-center justify-center gap-3 rounded-2xl bg-sunken/60 p-6 text-center hover:bg-sunken">
            <span lang="la" className="flex items-center gap-2 font-serif text-[34px] font-medium leading-tight">{card.forms.join(', ')}{card.gender && <span className="text-[20px] text-muted">{card.gender}.</span>}<GenderDot g={card.gender} /></span>
            {flip
              ? <span className="text-[24px] font-semibold text-accent">{card.meaning}{card.note && <span className="block text-[15px] font-normal text-muted">{card.note}</span>}</span>
              : <span className="text-[14px] text-muted">Say the meaning in your head, then click or press <Kbd>Space</Kbd> to flip</span>}
          </button>
          <div className="grid w-full max-w-[560px] grid-cols-2 gap-3">
            <Btn variant="warm" size="lg" onClick={() => answer('d')}>Don’t know <Kbd>1</Kbd></Btn>
            <Btn variant="good" size="lg" onClick={() => answer('k')}>Know <Kbd>2</Kbd></Btn>
          </div>
          {i > 0 && <Btn variant="ghost" size="sm" onClick={undo}><Undo2 size={14} />Undo last</Btn>}
        </Panel>
      ) : (
        <Panel className="flex flex-col items-center gap-4 p-8 text-center">
          <p className="font-serif text-[26px]">All sorted.</p>
          <p className="text-[15px] text-muted">You have {sheet + dont} don’t-know words. Drill them now: you type the meaning, misses come back a few cards later.</p>
          <Btn variant="primary" size="lg" onClick={onPractice}>Practice my don’t-know words</Btn>
        </Panel>
      )}
    </div>
  );
}
