import { useMemo, useState } from "react";
import { useStore, setState, shapeTotals, uid, hasCrystal } from "../store";
import { parse, toCode, trim } from "../shape/code";
import { Card, Shape, Spark, fmt, full, toast, ago } from "../ui/common";

type Sort = "total" | "week" | "code" | "layers";

export function Totals() {
  const s = useStore(x => x);
  const totals = useMemo(() => shapeTotals(s), [s]);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("total");
  const [code, setCode] = useState("");
  const [amount, setAmount] = useState("");

  const rows = totals
    .filter(t => !q || t.code.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => sort === "code" ? a.code.localeCompare(b.code) : sort === "week" ? b.week - a.week : sort === "layers" ? b.code.split(":").length - a.code.split(":").length : b.total - a.total);

  const grand = totals.reduce((a, t) => a + t.total, 0);
  const byLayers = [1, 2, 3, 4, 5].map(n => totals.filter(t => t.code.split(":").length === n).reduce((a, t) => a + t.total, 0));
  const crystal = totals.filter(t => hasCrystal(t.code)).reduce((a, t) => a + t.total, 0);

  const add = () => {
    const p = parse(code);
    const n = Number(amount.replace(/[, _]/g, ""));
    if (!p.ok || !p.shape) return toast(p.error ?? "Invalid code");
    if (!n) return toast("Enter how many");
    const c = toCode(trim(p.shape));
    setState(st => ({ ...st, log: [...st.log, { id: uid(), t: Date.now(), code: c, amount: n }] }));
    setAmount("");
    toast(`Logged ${full(n)} × ${c}`);
  };

  return (
    <div className="page">
      <div className="page-h"><div><h1>Shape totals</h1><p className="muted">Every shape you've made, added up across all your imports and logs.</p></div></div>

      <div className="stats">
        <div className="stat"><div><div className="stat-v">{fmt(grand)}</div><div className="stat-l">All shapes</div></div></div>
        <div className="stat"><div><div className="stat-v">{totals.length}</div><div className="stat-l">Different shapes</div></div></div>
        <div className="stat"><div><div className="stat-v">{fmt(crystal)}</div><div className="stat-l">With crystals</div></div></div>
        <div className="stat"><div><div className="stat-v">{byLayers.map((v, i) => v ? `${i + 1}L ${fmt(v)}` : null).filter(Boolean).join(" · ") || "—"}</div><div className="stat-l">By layer count</div></div></div>
      </div>

      <Card title="Log shapes by hand">
        <div className="row gap wrap logrow">
          <Shape code={parse(code).ok ? code : ""} size={44} link={false} />
          <input className="code-in grow" placeholder="Shape code, e.g. CuCuCuCu" value={code} onChange={e => setCode(e.target.value)} />
          <input className="num-in" inputMode="numeric" placeholder="How many" value={amount} onChange={e => setAmount(e.target.value)} onKeyDown={e => e.key === "Enter" && add()} />
          <button className="btn primary" onClick={add}>Add</button>
        </div>
        {s.log.length > 0 && (
          <details>
            <summary>{s.log.length} logged entries</summary>
            <ul className="history">
              {s.log.slice().reverse().slice(0, 30).map(l => (
                <li key={l.id}><code>{l.code}</code> +{full(l.amount)} <span className="muted">{ago(l.t)}</span>
                  <button className="x" aria-label="Delete" onClick={() => setState(st => ({ ...st, log: st.log.filter(x => x.id !== l.id) }))}>×</button></li>
              ))}
            </ul>
          </details>
        )}
      </Card>

      <Card title="All shapes" action={
        <div className="row gap-s">
          <input placeholder="Filter" value={q} onChange={e => setQ(e.target.value)} className="filter" />
          <select value={sort} onChange={e => setSort(e.target.value as Sort)} aria-label="Sort">
            <option value="total">Most made</option><option value="week">This week</option><option value="layers">Most layers</option><option value="code">Code A–Z</option>
          </select>
        </div>}>
        {rows.length ? (
          <div className="table-wrap">
            <table className="totals">
              <thead><tr><th></th><th>Shape</th><th className="num">Total</th><th className="num hide-s">7 days</th><th className="hide-s">Trend</th><th className="hide-s">Where from</th></tr></thead>
              <tbody>
                {rows.map(t => (
                  <tr key={t.code}>
                    <td><Shape code={t.code} size={40} /></td>
                    <td><code className="wrapcode">{t.code}</code></td>
                    <td className="num"><b>{fmt(t.total)}</b></td>
                    <td className="num hide-s">{t.week ? `+${fmt(t.week)}` : "—"}</td>
                    <td className="hide-s"><Spark values={t.history} /></td>
                    <td className="hide-s small">
                      {t.fromSave > 0 && <span className="tag" title="Read from your save files">save {fmt(t.fromSave)}</span>}
                      {t.fromOperator > 0 && <span className="tag" title="Worked out from goal-line levels">goal line {fmt(t.fromOperator)}</span>}
                      {t.fromLog > 0 && <span className="tag" title="Logged by hand">logged {fmt(t.fromLog)}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p className="muted">Nothing yet. Import a save, set your goal-line levels on the Operator page, or log shapes above.</p>}
        <p className="muted small">Goal-line numbers are worked out from your level and progress using the wiki's formula. Save numbers are read straight from your save. When the game resets a counter between imports, the new count is added on, so totals never go down.</p>
      </Card>
    </div>
  );
}
