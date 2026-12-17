import React, { useRef, useState } from 'react';
import { X, RotateCcw, ArrowRight, Check } from 'lucide-react';
import { Btn, Panel, cx } from './ui.jsx';

// Fill in a whole chart from memory, one chart per pronoun. A cell is "form" or "form/other accepted form"; "-" = no form.
const CASES = ['Nom.', 'Gen.', 'Dat.', 'Acc.', 'Abl.'];
const cell = (x) => (x === '-' ? null : x.split('/'));
// Personal pronouns: singular and plural columns.
const two = (title, cols, sg, pl) => ({ title, cols, rows: CASES.map((c, i) => [c, cell(sg.split(' ')[i]), ...(pl ? [cell(pl.split(' ')[i])] : [])]) });
// Three genders, singular then plural: each row is "m f n" for that case.
const g3 = (title, sg, pl) => ({ title, cols: ['m. sing.', 'f. sing.', 'n. sing.', 'm. plural', 'f. plural', 'n. plural'],
  rows: CASES.map((c, i) => [c, ...sg[i].split(' ').map(cell), ...pl[i].split(' ').map(cell)]) });
export const PRON_CHARTS = [
  two('ego / nos (I, we)', ['I (sing.)', 'we (plural)'], 'ego mei mihi me me', 'nos nostrum/nostri nobis nos nobis'),
  two('tu / vos (you)', ['you (sing.)', 'you all (plural)'], 'tu tui tibi te te', 'vos vestrum/vestri vobis vos vobis'),
  two('sui (himself, themselves)', ['sing. and plural (same)'], '- sui sibi se/sese se/sese'),
  g3('is, ea, id (he, she, it)', ['is ea id', 'eius eius eius', 'ei ei ei', 'eum eam id', 'eo ea eo'], ['ei/ii eae ea', 'eorum earum eorum', 'eis/iis eis/iis eis/iis', 'eos eas ea', 'eis/iis eis/iis eis/iis']),
  g3('hic, haec, hoc (this)', ['hic haec hoc', 'huius huius huius', 'huic huic huic', 'hunc hanc hoc', 'hoc hac hoc'], ['hi hae haec', 'horum harum horum', 'his his his', 'hos has haec', 'his his his']),
  g3('ille, illa, illud (that)', ['ille illa illud', 'illius illius illius', 'illi illi illi', 'illum illam illud', 'illo illa illo'], ['illi illae illa', 'illorum illarum illorum', 'illis illis illis', 'illos illas illa', 'illis illis illis']),
  g3('ipse, ipsa, ipsum (-self)', ['ipse ipsa ipsum', 'ipsius ipsius ipsius', 'ipsi ipsi ipsi', 'ipsum ipsam ipsum', 'ipso ipsa ipso'], ['ipsi ipsae ipsa', 'ipsorum ipsarum ipsorum', 'ipsis ipsis ipsis', 'ipsos ipsas ipsa', 'ipsis ipsis ipsis']),
  g3('idem, eadem, idem (the same)', ['idem eadem idem', 'eiusdem eiusdem eiusdem', 'eidem eidem eidem', 'eundem eandem idem', 'eodem eadem eodem'], ['eidem/iidem/idem eaedem eadem', 'eorundem earundem eorundem', 'eisdem/iisdem/isdem eisdem/iisdem/isdem eisdem/iisdem/isdem', 'eosdem easdem eadem', 'eisdem/iisdem/isdem eisdem/iisdem/isdem eisdem/iisdem/isdem']),
  g3('qui, quae, quod (who, which)', ['qui quae quod', 'cuius cuius cuius', 'cui cui cui', 'quem quam quod', 'quo qua quo'], ['qui quae quae', 'quorum quarum quorum', 'quibus quibus quibus', 'quos quas quae', 'quibus quibus quibus']),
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
          <p className="text-[13px] font-semibold uppercase tracking-wider text-muted">Pronoun charts: fill out each one from memory</p>
          <p className="text-[14px] text-muted">Chart {ci + 1} of {charts.length}: {chart.title}. Type each form; Enter goes down the column. Macrons don’t matter.</p>
        </div>
        <Btn variant="ghost" size="sm" onClick={onExit}><X size={15} />Close</Btn>
      </div>
      <div className="flex flex-wrap gap-2">
        {charts.map((c, i) => <Btn key={i} size="sm" variant={i === ci ? 'soft' : 'ghost'} onClick={() => go(i)}>{c.title}</Btn>)}
      </div>
      <Panel className="flex flex-col gap-4 p-5">
        <div className="overflow-x-auto">
          <table className={cx('border-separate border-spacing-1.5 text-left', chart.cols.length > 2 ? 'w-full min-w-[640px]' : 'w-full max-w-[520px]')}>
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
