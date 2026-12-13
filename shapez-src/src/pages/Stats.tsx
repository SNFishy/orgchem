import { useMemo, useState } from "react";
import { useStore, setState, setStats } from "../store";
import { allStats, playerLevel, StatValue } from "../progress";
import { GROUPS, SHOP } from "../data/stats";
import { fmt, full, ago, toast } from "../ui/common";


function show(x: StatValue) {
  if (x.value === undefined) return "—";
  if (x.def.kind === "bool") return x.value ? "Yes" : "No";
  if (x.def.kind === "level" && x.def.max) return `${x.value} / ${x.def.max}`;
  return `${x.value >= 1e4 ? fmt(x.value) : full(x.value)}${x.def.unit ? x.def.unit : ""}`;
}

/** One row in the tracked list: name, value, tier progress. Tap the value to change it. */
function StatRow({ x }: { x: StatValue }) {
  const [edit, setEdit] = useState(false);
  const [v, setV] = useState("");
  const editable = !x.def.derived;
  const save = () => {
    const n = x.def.kind === "bool" ? (v.trim() ? 1 : 0) : Number(v.replace(/[, _]/g, ""));
    if (v.trim() !== "" && isFinite(n)) { setStats({ [x.def.id]: n }, "manual"); toast(`${x.def.name} updated`); }
    setEdit(false);
  };
  return (
    <div className="srow">
      <div className="sr-name"><b>{x.def.name}</b><span>{x.src === "save" ? "from your save" : x.src === "auto" ? "worked out automatically" : "typed in"}{x.history.length > 0 ? ` · ${ago(x.history[x.history.length - 1][0])}` : ""}</span></div>
      <div className="sr-tiers">
        {x.def.tiers.length > 0 && <>
          <div className="sr-medals">{x.def.tiers.map((t, i) => <i key={i} className={i < x.reached ? "on" : ""} title={`${t.name}: ${full(t.at)}`} />)}</div>
          <small>{x.next ? <>next <b>{x.next.name}</b> at {fmt(x.next.at)}</> : "all tiers done"}</small>
          {x.next && <div className="bar"><div style={{ width: `${x.frac * 100}%` }} /></div>}
        </>}
      </div>
      {edit ? (
        <div className="row gap-s sr-edit">
          <input autoFocus inputMode="decimal" value={v} onChange={e => setV(e.target.value)} onKeyDown={e => { if (e.key === "Enter") save(); if (e.key === "Escape") setEdit(false); }} />
          <button className="btn primary" onClick={save}>Save</button>
        </div>
      ) : (
        <button className="sr-val" disabled={!editable} onClick={() => { setV(x.value !== undefined ? String(x.value) : ""); setEdit(true); }}>{show(x)}</button>
      )}
    </div>
  );
}

/** Quick form to fill in several untracked stats at once. */
function AddStats({ list }: { list: StatValue[] }) {
  const [vals, setVals] = useState<Record<string, string>>({});
  const filled = Object.entries(vals).filter(([, v]) => v.trim() !== "" && isFinite(Number(v.replace(/[, _]/g, ""))));
  const save = () => { setStats(Object.fromEntries(filled.map(([k, v]) => [k, Number(v.replace(/[, _]/g, ""))])), "manual"); setVals({}); toast(`${filled.length} stat${filled.length > 1 ? "s" : ""} added`); };
  return (
    <div className="addstats">
      <div className="as-grid">
        {list.map(x => (
          <label key={x.def.id} className="as-item"><span>{x.def.name}</span>
            {x.def.kind === "bool"
              ? <select value={vals[x.def.id] ?? ""} onChange={e => setVals({ ...vals, [x.def.id]: e.target.value })}><option value="">—</option><option value="1">Yes</option><option value="0">No</option></select>
              : <input inputMode="decimal" placeholder={x.def.max ? `0–${x.def.max}` : "0"} value={vals[x.def.id] ?? ""} onChange={e => setVals({ ...vals, [x.def.id]: e.target.value })} />}
          </label>
        ))}
      </div>
      {filled.length > 0 && <button className="btn primary sticky-save" onClick={save}>Save {filled.length} stat{filled.length > 1 ? "s" : ""}</button>}
    </div>
  );
}

export function Stats() {
  const s = useStore(x => x);
  const stats = useMemo(() => allStats(s), [s]);
  const lv = useMemo(() => playerLevel(s), [s]);
  const [group, setGroup] = useState<string>("all");
  const [showAdd, setShowAdd] = useState(false);
  const [showShop, setShowShop] = useState(false);
  const inGroup = stats.filter(x => group === "all" || x.def.group === group);
  const tracked = inGroup.filter(x => x.value !== undefined);
  const untracked = inGroup.filter(x => x.value === undefined && !x.def.derived);
  const near = stats.filter(x => x.value !== undefined && x.next && x.frac >= 0.6).sort((a, b) => b.frac - a.frac).slice(0, 4);
  const shopN = Object.values(s.shop ?? {}).filter(Boolean).length;

  return (
    <div className="page">
      <section className="lvl-head">
        <div className="lh-badge"><span>Level</span><b>{lv.level}</b></div>
        <div className="grow">
          <div className="eyebrow">Player level · {lv.title}</div>
          <div className="bar lh-bar"><div style={{ width: `${lv.frac * 100}%` }} /></div>
          <div className="row between small"><span>{full(lv.xp)} XP</span><span className="muted">{full(Math.ceil(lv.need - lv.into))} XP to level {lv.level + 1}</span></div>
        </div>
        <div className="lh-facts">
          <div><b>{lv.tracked}<small>/{lv.totalStats}</small></b><span>stats tracked</span></div>
          <div><b>{lv.tiers}<small>/{lv.tiersTotal}</small></b><span>tiers</span></div>
          <div><b>{shopN}<small>/{lv.shopTotal}</small></b><span>shop items</span></div>
        </div>
      </section>

      {near.length > 0 && (
        <div className="near">
          {near.map(x => <div key={x.def.id} className="near-i"><span>Almost: {x.next!.name}</span><b>{x.def.name}</b><div className="bar"><div style={{ width: `${x.frac * 100}%` }} /></div><small>{fmt(x.value!)} / {fmt(x.next!.at)}</small></div>)}
        </div>
      )}

      <div className="pills">
        <button className={group === "all" ? "on" : ""} onClick={() => setGroup("all")}>All</button>
        {GROUPS.map(g => { const n = stats.filter(x => x.def.group === g.id && x.value !== undefined).length; return <button key={g.id} className={group === g.id ? "on" : ""} onClick={() => setGroup(g.id)}>{g.name}{n ? <i>{n}</i> : null}</button>; })}
      </div>

      <section className="card slist">
        {tracked.length ? GROUPS.filter(g => tracked.some(x => x.def.group === g.id)).map(g => (
          <div key={g.id} className="sl-group">
            {group === "all" && <div className="sl-gh">{g.name}</div>}
            {tracked.filter(x => x.def.group === g.id).map(x => <StatRow key={x.def.id} x={x} />)}
          </div>
        )) : <div className="empty"><h2>No stats here yet</h2><p>Load your save, or fill some in below.</p></div>}
      </section>

      {untracked.length > 0 && (
        <section className="card">
          <button className="disclose" onClick={() => setShowAdd(!showAdd)}><span>{showAdd ? "▾" : "▸"} Add stats by hand</span><span className="muted small">{untracked.length} not tracked{group === "all" ? "" : " in this group"}</span></button>
          {showAdd && <AddStats list={untracked} />}
        </section>
      )}

      <section className="card">
        <button className="disclose" onClick={() => setShowShop(!showShop)}><span>{showShop ? "▾" : "▸"} Shop unlocks</span><span className="muted small">{shopN} / {lv.shopTotal} bought</span></button>
        {showShop && SHOP.map(g => (
          <div key={g.group} className="shop-g">
            <b className="small">{g.group}</b>
            <div className="row wrap gap-s">
              {g.items.map(it => <button key={it} className={`chip ${s.shop?.[it] ? "on" : ""}`} onClick={() => setState(st => ({ ...st, shop: { ...st.shop, [it]: !st.shop?.[it] } }))}>{s.shop?.[it] ? "✓ " : ""}{it}</button>)}
            </div>
          </div>
        ))}
      </section>
      <p className="muted small">Achievements are on the <a href="#/steam">Achievements</a> tab.</p>
    </div>
  );
}
