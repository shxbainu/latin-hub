import React, { useRef, useState } from 'react';
import { X, RotateCcw, ArrowRight, Check } from 'lucide-react';
import { Btn, Panel, cx } from './ui.jsx';

// Fill in a whole chart from memory. Each cell lists every accepted answer; null = no form (shown as —).
export const PRON_CHARTS = [
  {
    title: 'ego, nos, tu, vos, sui',
    cols: ['ego (I)', 'nos (we)', 'tu (you)', 'vos (you all)', 'sui (himself)'],
    rows: [
      ['Nom.', ['ego'], ['nos'], ['tu'], ['vos'], null],
      ['Gen.', ['mei'], ['nostrum', 'nostri'], ['tui'], ['vestrum', 'vestri'], ['sui']],
      ['Dat.', ['mihi'], ['nobis'], ['tibi'], ['vobis'], ['sibi']],
      ['Acc.', ['me'], ['nos'], ['te'], ['vos'], ['se', 'sese']],
      ['Abl.', ['me'], ['nobis'], ['te'], ['vobis'], ['se', 'sese']],
    ],
  },
  {
    title: 'is, ea, id',
    cols: ['he (m.)', 'she (f.)', 'it (n.)', 'they (m.)', 'they (f.)', 'they (n.)'],
    rows: [
      ['Nom.', ['is'], ['ea'], ['id'], ['ei', 'ii'], ['eae'], ['ea']],
      ['Gen.', ['eius'], ['eius'], ['eius'], ['eorum'], ['earum'], ['eorum']],
      ['Dat.', ['ei'], ['ei'], ['ei'], ['eis', 'iis'], ['eis', 'iis'], ['eis', 'iis']],
      ['Acc.', ['eum'], ['eam'], ['id'], ['eos'], ['eas'], ['ea']],
      ['Abl.', ['eo'], ['ea'], ['eo'], ['eis', 'iis'], ['eis', 'iis'], ['eis', 'iis']],
    ],
  },
];

const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z]/g, '');
export const cellOk = (answers, typed) => answers.some((a) => norm(a) === norm(typed));

export function ChartQuiz({ charts = PRON_CHARTS, onExit }) {
  const [ci, setCi] = useState(0);
  const chart = charts[ci];
  // Cells in column order, so Enter walks down a column like you'd recite it.
  const cells = [];
  chart.cols.forEach((_, c) => chart.rows.forEach((r, ri) => { if (r[c + 1]) cells.push(ri + ':' + c); }));
  const [vals, setVals] = useState({});
  const [checked, setChecked] = useState(false);
  const refs = useRef({});
  const ok = (k) => { const [r, c] = k.split(':').map(Number); return cellOk(chart.rows[r][c + 1], vals[k] || ''); };
  const right = cells.filter(ok).length;

  function focusNext(k) {
    const i = cells.indexOf(k), next = cells.slice(i + 1).find((x) => !(checked && ok(x)));
    if (next) refs.current[next].focus(); else check();
  }
  function check() { setChecked(true); }
  function retry() {
    setVals((v) => Object.fromEntries(Object.entries(v).filter(([k]) => ok(k))));
    setChecked(false);
    setTimeout(() => { const first = cells.find((k) => !ok(k)); if (first) refs.current[first].focus(); }, 30);
  }
  function go(i) { setCi(i); setVals({}); setChecked(false); }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-semibold uppercase tracking-wider text-muted">Fill out the whole chart from memory</p>
          <p className="text-[14px] text-muted">Chart {ci + 1} of {charts.length}: {chart.title}. Type each form; Enter goes down the column. Macrons don’t matter.</p>
        </div>
        <Btn variant="ghost" size="sm" onClick={onExit}><X size={15} />Close</Btn>
      </div>
      <div className="flex flex-wrap gap-2">
        {charts.map((c, i) => <Btn key={i} size="sm" variant={i === ci ? 'soft' : 'ghost'} onClick={() => go(i)}>{c.title}</Btn>)}
      </div>
      <Panel className="flex flex-col gap-4 p-5">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-separate border-spacing-1.5 text-left">
            <thead><tr><th />{chart.cols.map((c) => <th key={c} className="px-1 text-[13px] font-semibold text-muted">{c}</th>)}</tr></thead>
            <tbody>
              {chart.rows.map(([cs, ...cols], r) => (
                <tr key={cs}>
                  <th className="pr-2 text-[14px] font-semibold text-muted">{cs}</th>
                  {cols.map((ans, c) => {
                    const k = r + ':' + c;
                    if (!ans) return <td key={c} className="px-2 text-center font-serif text-[18px] text-muted">—</td>;
                    const good = checked && ok(k), bad = checked && !good;
                    return (
                      <td key={c} className="align-top">
                        <input ref={(el) => (refs.current[k] = el)} value={vals[k] || ''} lang="la" autoComplete="off" autoCapitalize="off" spellCheck={false}
                          readOnly={good} aria-label={cs + ' ' + chart.cols[c]}
                          onChange={(e) => { setVals((v) => ({ ...v, [k]: e.target.value })); }}
                          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); focusNext(k); } }}
                          className={cx('w-full rounded-lg border-2 px-2.5 py-2 font-serif text-[18px] outline-none focus:border-accent',
                            good ? 'border-good bg-good-soft' : bad ? 'border-bad bg-bad-soft' : 'border-line bg-surface')} />
                        {bad && <span className="mt-0.5 block px-1 font-serif text-[15px] font-semibold text-good">{ans.join(' / ')}</span>}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {checked ? (
          <div className="flex flex-wrap items-center gap-3">
            <p className={cx('text-[18px] font-bold', right === cells.length ? 'text-good' : 'text-ink')}>{right === cells.length ? <><Check size={18} className="mr-1 inline" />All {cells.length} right.</> : right + ' of ' + cells.length + ' right. The right answers are under the red boxes.'}</p>
            {right < cells.length && <Btn variant="primary" onClick={retry}><RotateCcw size={16} />Clear the wrong ones and try again</Btn>}
            <Btn onClick={() => go(ci)}>Start this chart over, blank</Btn>
            {ci + 1 < charts.length && <Btn variant={right === cells.length ? 'primary' : 'secondary'} onClick={() => go(ci + 1)}>Next chart <ArrowRight size={16} /></Btn>}
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Btn variant="primary" onClick={check}>Check the whole chart</Btn>
            <span className="text-[13px] text-muted">{cells.filter((k) => (vals[k] || '').trim()).length} of {cells.length} filled</span>
          </div>
        )}
      </Panel>
    </div>
  );
}
