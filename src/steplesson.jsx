import React, { useEffect, useState } from 'react';
import { ArrowRight, X, Check, RotateCcw, Lightbulb } from 'lucide-react';
import { Btn, Panel, Kbd, cx } from './ui.jsx';

// "reg|it" → stem plain, ending highlighted. A cell can hold several: "reg|am, reg|as".
export function Ending({ text }) {
  return String(text).split(/(\S+\|\S+)/).map((tok, i) => {
    if (!tok.includes('|')) return <React.Fragment key={i}>{tok}</React.Fragment>;
    const [stem, rest] = tok.split('|');
    const [, end, punct] = rest.match(/^(.*?)([,.…;]*)$/);
    return <span key={i}>{stem}<b className="font-semibold text-accent">{end}</b>{punct}</span>;
  });
}

export function LessonTable({ table }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="w-full text-left">
        <thead className="bg-sunken text-[12px] uppercase tracking-wider text-muted"><tr>{table.cols.map((c, i) => <th key={i} className="px-3.5 py-2 font-semibold">{c}</th>)}</tr></thead>
        <tbody>
          {table.rows.map((r, i) => (
            <tr key={i} className={cx('border-t border-line', (table.hot || []).includes(i) && 'bg-warm/10')}>
              {r.map((c, j) => <td key={j} className={cx('px-3.5 py-2.5 align-top', j === 0 ? 'text-[14px] font-semibold text-muted' : 'font-serif text-[19px]')}><Ending text={c} /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// A lesson: one step at a time, each ending in a question you answer before moving on. Missed ones can be redone at the end.
export function StepLesson({ lesson, onExit }) {
  const [order, setOrder] = useState(() => lesson.steps.map((_, i) => i));
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState(null);
  const [missed, setMissed] = useState([]);
  const [done, setDone] = useState(false);
  // History: read the point, then it hides and you answer from memory.
  const [quiz, setQuiz] = useState(false);
  const step = lesson.steps[order[at]];
  const ck = step && step.check;
  const recall = lesson.history && ck;
  const hidden = recall && quiz && pick === null;
  const answered = pick !== null;
  const checks = order.filter((i) => lesson.steps[i].check).length;

  function choose(k) {
    if (!ck || answered) return;
    setPick(k);
    if (k !== ck.answer) setMissed((m) => [...m, order[at]]);
  }
  function next() {
    if (ck && !answered && !(recall && !quiz)) return;
    if (recall && !quiz) { setQuiz(true); return; }
    setPick(null); setQuiz(false);
    if (at + 1 < order.length) setAt(at + 1); else setDone(true);
  }
  function redo() {
    setOrder(missed); setMissed([]); setAt(0); setPick(null); setQuiz(false); setDone(false);
  }
  useEffect(() => {
    function onKey(e) {
      if (done) return;
      if (ck && !answered && (!recall || quiz) && /^[1-4]$/.test(e.key) && ck.choices[+e.key - 1]) { e.preventDefault(); choose(+e.key - 1); }
      else if (e.key === 'Enter' && (!ck || answered || (recall && !quiz))) { e.preventDefault(); next(); }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-semibold uppercase tracking-wider text-muted">{lesson.title}</p>
          <p className="truncate text-[14px] text-muted">{lesson.sub}</p>
        </div>
        <Btn variant="ghost" size="sm" onClick={onExit}><X size={15} />Close</Btn>
      </div>
      <div className="flex gap-1.5">{order.map((_, i) => <span key={i} className={cx('h-1.5 flex-1 rounded-full', i < at || done ? 'bg-accent' : i === at ? 'bg-accent/50' : 'bg-sunken')} />)}</div>

      {done ? (
        <Panel className="flex flex-col items-start gap-3 p-6">
          <h2 className="text-2xl font-bold">{missed.length ? 'You missed ' + missed.length + ' of ' + checks : 'All ' + checks + ' right'}</h2>
          {missed.length > 0 && <ul className="list-disc pl-5 text-[16px]">{missed.map((i) => <li key={i}>{lesson.steps[i].h}</li>)}</ul>}
          <p className="text-[16px] text-muted">{missed.length ? 'Go through just those steps again until they’re all right.' : lesson.history ? 'Now close this and say every point out loud with one fact each.' : 'Now do the drill in the plan to lock it in.'}</p>
          <div className="flex flex-wrap gap-2.5">
            {missed.length > 0 && <Btn variant="primary" onClick={redo}><RotateCcw size={16} />Redo the {missed.length} I missed</Btn>}
            <Btn variant={missed.length ? 'secondary' : 'primary'} onClick={onExit}>Done</Btn>
          </div>
        </Panel>
      ) : (
        <Panel className="flex flex-col gap-4 p-6">
          <p className="text-[13px] font-semibold text-accent">Step {at + 1} of {order.length}</p>
          <h2 className="-mt-3 text-[26px] font-bold leading-tight tracking-tight">{step.h}</h2>
          {!hidden && <p className="max-w-[70ch] text-[18px] leading-relaxed">{step.say}</p>}
          {step.table && <LessonTable table={step.table} />}
          {hidden && <p className="rounded-xl border border-dashed border-line px-4 py-3 text-[16px] text-muted">The facts are hidden now. Answer from memory.</p>}
          {step.facts && !hidden && (
            <ul className="grid gap-2 sm:grid-cols-2">
              {step.facts.map((f) => <li key={f} className="rounded-xl border border-line bg-sunken/50 px-3.5 py-2.5 text-[16px] leading-snug">{f}</li>)}
            </ul>
          )}
          {step.tip && <p className="flex gap-2.5 rounded-xl bg-accent-soft/50 px-4 py-3 text-[16px] leading-snug"><Lightbulb size={18} className="mt-0.5 shrink-0 text-accent" /><span>{step.tip}</span></p>}

          {ck && (!recall || quiz) && (
            <div className="mt-1 flex flex-col gap-2.5 border-t border-line pt-4">
              <p className="text-[17px] font-semibold">Check: {ck.q}</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {ck.choices.map((c, k) => {
                  const right = answered && k === ck.answer, wrong = answered && k === pick && k !== ck.answer;
                  return (
                    <button key={k} type="button" disabled={answered} onClick={() => choose(k)}
                      className={cx('flex items-center gap-3 rounded-xl border-2 px-3.5 py-3 text-left text-[16px] transition-colors',
                        right ? 'border-good bg-good-soft' : wrong ? 'border-bad bg-bad-soft' : 'border-line bg-surface hover:border-accent/60')}>
                      <Kbd>{k + 1}</Kbd><span className="font-serif text-[17px]">{c}</span>
                    </button>
                  );
                })}
              </div>
              {answered && <p className={cx('text-[16px] font-semibold', pick === ck.answer ? 'text-good' : 'text-bad')}>{pick === ck.answer ? <><Check size={16} className="mr-1 inline" />Right. </> : 'Not quite. '}<span className="font-normal text-ink">{ck.why}</span></p>}
            </div>
          )}
          <div className="flex items-center gap-3">
            <Btn variant="primary" onClick={next} disabled={ck && !answered && !(recall && !quiz)}>{recall && !quiz ? 'Got it, quiz me' : at + 1 < order.length ? 'Next' : 'Finish'} <ArrowRight size={16} /></Btn>
            <span className="text-[13px] text-muted">{recall && !quiz ? 'Read the point and its facts, then hide them · Enter' : ck && !answered ? 'Answer to go on · keys 1–4' : 'Enter'}</span>
          </div>
        </Panel>
      )}
    </div>
  );
}
