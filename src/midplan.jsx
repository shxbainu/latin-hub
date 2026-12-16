import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Btn, Panel, cx } from './ui.jsx';
import { daysUntil, dateOf } from './course.js';
import { PAPER } from './papers.js';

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
    ['vocab', 'Vocab: drill 20 words you’d forget', 'Latin → English like Part 1. Do 2–3 rounds if you can.', 10],
    ['papers', 'Fix what you got wrong on your papers', PAPER.length + ' questions from your tests, quizzes and homework, including the new photos. Each is done once you get it right twice.', 15],
    ['passage', 'Sight passage', 'Part 4 is 35%: translate, then label case and verb use.', 15],
    ['mock', 'Midyear mock', 'Every Latin part, timed. See what’s still shaky.', 15],
    ['uses', 'Case & verb uses: 10 questions', 'Fix anything the mock showed.', 8],
    ['history', 'History: read the 5 model answers, then write 2 from memory', 'You answer 2 of the 5. Every answer is built from Zoch ch. 15. Pick your best 3.', 20],
  ],
  0: [
    ['papers', 'Morning: your paper mistakes, one last time', 'Only the ones you still miss.', 8],
    ['history', 'Morning: reread your 3 model answers', 'Just the thesis and the names, dates and Latin terms.', 5],
    ['keywords', 'Morning: key words (ut, ne, cum, ita, sic, tam…)', 'Fast multiple choice, 5 minutes.', 5],
  ],
};

export function MidyearPlan({ a, doneIds, run }) {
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
      <div className="flex flex-col gap-4">
        {shown.map((k) => {
          const isToday = k === today;
          return (
            <section key={k} className={cx('flex flex-col gap-2 rounded-2xl border p-4', isToday ? 'border-accent/50 bg-accent-soft/30' : 'border-line opacity-80')}>
              <h3 className="flex items-baseline gap-2 text-[17px] font-bold">{k === 3 && left > 3 ? 'Today, and each day until ' + day(2) : isToday ? 'Today · ' + day(k) : day(k)}
                <span className="text-[13px] font-normal text-muted">about {DAYS[k].reduce((n, s) => n + s[3], 0)} min</span></h3>
              <ol className="flex flex-col gap-1.5">
                {DAYS[k].map(([id, title, why, min], i) => {
                  const done = isToday && doneIds.includes('mid-' + id);
                  return (
                    <li key={id + i} className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl bg-surface px-3.5 py-2.5">
                      <span className={cx('flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[13px] font-bold', done ? 'bg-good text-white' : 'bg-sunken text-muted')}>{done ? <Check size={14} /> : i + 1}</span>
                      <span className="min-w-0 flex-1 basis-[240px]"><span className={cx('block text-[16px] font-semibold', done && 'text-muted line-through decoration-1')}>{title}</span><span className="block text-[14px] text-muted">{why} · {min} min</span></span>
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
