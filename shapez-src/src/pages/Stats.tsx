import { useMemo, useState } from "react";
import { useStore, setState, setStats } from "../store";
import { allStats, playerLevel, achievementsUnlocked, steamCache, StatValue } from "../progress";
import { GROUPS, SHOP, ACHIEVEMENTS } from "../data/stats";
import { ShapeIcon } from "../shape/ShapeIcon";
import { Card, Bar, Spark, fmt, full, ago, toast } from "../ui/common";

const MEDAL = ["bronze", "silver", "gold", "plat", "diamond", "cosmic"];

function show(x: StatValue) {
  if (x.value === undefined) return "—";
  if (x.def.kind === "bool") return x.value ? "Yes" : "No";
  if (x.def.kind === "level" && x.def.max) return `${x.value} / ${x.def.max}`;
  return `${x.value >= 1e4 ? fmt(x.value) : full(x.value)}${x.def.unit ? x.def.unit : ""}`;
}

function StatCard({ x }: { x: StatValue }) {
  const [edit, setEdit] = useState(false);
  const [v, setV] = useState("");
  const editable = !x.def.derived;
  const save = () => {
    const n = x.def.kind === "bool" ? (v.trim() ? 1 : 0) : Number(v.replace(/[, _]/g, ""));
    if (v.trim() !== "" && isFinite(n)) { setStats({ [x.def.id]: n }, "manual"); toast(`${x.def.name} updated`); }
    setEdit(false);
  };
  return (
    <div className={`statcard ${x.reached ? "has" : ""} ${x.next ? "" : x.def.tiers.length ? "maxed" : ""}`}>
      <div className="sc-top">
        <span className="sc-name">{x.def.name}</span>
        <span className={`src src-${x.src}`} title={x.src === "save" ? "Read from your save" : x.src === "manual" ? "Typed in" : x.src === "auto" ? "Worked out by the tracker" : "Not tracked yet"}>{x.src === "none" ? "add" : x.src}</span>
      </div>
      {edit ? (
        <div className="row gap-s">
          {x.def.kind === "bool"
            ? <label className="check"><input type="checkbox" checked={!!v} onChange={e => setV(e.target.checked ? "1" : "")} /> Done</label>
            : <input autoFocus className="num-in grow" inputMode="decimal" value={v} onChange={e => setV(e.target.value)} onKeyDown={e => { if (e.key === "Enter") save(); if (e.key === "Escape") setEdit(false); }} placeholder={x.def.max ? `0 to ${x.def.max}` : "value"} />}
          <button className="btn primary" onClick={save}>Save</button>
        </div>
      ) : (
        <button className={`sc-val ${editable ? "editable" : ""}`} disabled={!editable} onClick={() => { setV(x.value !== undefined ? String(x.value) : ""); setEdit(true); }} title={editable ? "Tap to update" : "Worked out automatically"}>
          {show(x)}{editable && <span className="pen">✎</span>}
        </button>
      )}
      {x.def.tiers.length > 0 && (
        <>
          <div className="medals">
            {x.def.tiers.map((t, i) => (
              <span key={t.name + i} className={`medal ${MEDAL[i] ?? "cosmic"} ${i < x.reached ? "on" : ""}`} title={`${t.name}: ${full(t.at)}${t.achievement ? " (Steam achievement)" : ""}`}>{t.achievement ? "★" : "●"}</span>
            ))}
          </div>
          {x.next ? (
            <>
              <Bar value={x.frac} tone={x.reached ? "magenta" : "cyan"} />
              <div className="small muted">Next: <b className="ink">{x.next.name}</b> at {fmt(x.next.at)}</div>
            </>
          ) : <div className="small gold">✓ Every tier reached</div>}
        </>
      )}
      <div className="sc-foot small muted">
        {x.best !== undefined && x.history.length > 1 && <span>Record {x.def.kind === "bool" ? "" : fmt(x.best)}</span>}
        {x.history.length > 1 && <Spark values={x.history.map(h => h[1])} w={70} h={18} />}
        {x.history.length > 0 && <span>{ago(x.history[x.history.length - 1][0])}</span>}
        {x.def.help && <span>{x.def.help}</span>}
      </div>
    </div>
  );
}

export function Stats() {
  const s = useStore(x => x);
  const stats = useMemo(() => allStats(s), [s]);
  const lv = useMemo(() => playerLevel(s), [s]);
  const [group, setGroup] = useState<string>("all");
  const [filter, setFilter] = useState<"all" | "todo" | "near">("all");
  const got = achievementsUnlocked(s);
  const steam = steamCache();
  const shown = stats.filter(x => (group === "all" || x.def.group === group) && (filter === "all" || (filter === "todo" ? x.value === undefined : x.next && x.frac >= 0.6)));

  return (
    <div className="page">
      <section className="player card glow">
        <div className="player-badge">
          <ShapeIcon code="CcCcP-P-:WwWwCcCc:----WwWw" size={104} />
          <div className="player-lv"><span>Level</span><b>{lv.level}</b></div>
        </div>
        <div className="grow">
          <div className="eyebrow">Player profile</div>
          <h1>{lv.title}</h1>
          <Bar value={lv.frac} tone="magenta" />
          <div className="row between small"><span>{full(lv.xp)} XP</span><span className="muted">{full(Math.ceil(lv.need - lv.into))} XP to level {lv.level + 1}</span></div>
          <div className="chips top-s">
            <span className="pill">{lv.tiers} / {lv.tiersTotal} tiers</span>
            <span className="pill">{lv.tracked} / {lv.totalStats} stats tracked</span>
            <span className="pill">{got.size} / {lv.achTotal} achievements</span>
            <span className="pill">{Object.values(s.shop ?? {}).filter(Boolean).length} / {lv.shopTotal} shop items</span>
          </div>
        </div>
      </section>

      <div className="row wrap gap-s center">
        <div className="seg tabs">
          <button className={group === "all" ? "on" : ""} onClick={() => setGroup("all")}>All</button>
          {GROUPS.map(g => <button key={g.id} className={group === g.id ? "on" : ""} onClick={() => setGroup(g.id)}>{g.name}</button>)}
        </div>
        <select value={filter} onChange={e => setFilter(e.target.value as typeof filter)} aria-label="Filter">
          <option value="all">Every stat</option><option value="near">Close to a tier</option><option value="todo">Not tracked yet</option>
        </select>
      </div>

      {GROUPS.filter(g => group === "all" || g.id === group).map(g => {
        const list = shown.filter(x => x.def.group === g.id);
        if (!list.length) return null;
        return (
          <Card key={g.id} title={<span className="row gap-s center"><ShapeIcon code={g.icon} size={28} />{g.name}</span>} action={<span className="muted small">{list.reduce((a, x) => a + x.reached, 0)} / {list.reduce((a, x) => a + x.def.tiers.length, 0)} tiers</span>}>
            <div className="statgrid">{list.map(x => <StatCard key={x.def.id} x={x} />)}</div>
          </Card>
        );
      })}

      {(group === "all" || group === "progress") && filter === "all" && (
        <>
          <Card title="Shop unlocks" action={<span className="muted small">{Object.values(s.shop ?? {}).filter(Boolean).length} / {lv.shopTotal}</span>}>
            {SHOP.map(g => (
              <div key={g.group} className="shop-g">
                <b className="small">{g.group}</b>
                <div className="row wrap gap-s">
                  {g.items.map(it => <button key={it} className={`chip ${s.shop?.[it] ? "on" : ""}`} onClick={() => setState(st => ({ ...st, shop: { ...st.shop, [it]: !st.shop?.[it] } }))}>{s.shop?.[it] ? "✓ " : ""}{it}</button>)}
                </div>
              </div>
            ))}
            <p className="muted small">Tap what you've bought in the in-game Shop. Upgrade levels (speed, vortex inputs and so on) are in the Shop upgrades stats above.</p>
          </Card>
          <Card title="Achievements" action={<span className="muted small">{got.size} / {ACHIEVEMENTS.length}{steam ? " · synced from Steam" : ""}</span>}>
            {[...new Set(ACHIEVEMENTS.map(a => a.group))].map(grp => (
              <div key={grp} className="shop-g">
                <b className="small">{grp}</b>
                <div className="achlist">
                  {ACHIEVEMENTS.filter(a => a.group === grp).map(a => {
                    const on = got.has(a.name);
                    const fromSteam = steam?.achievements.some(x => x.name === a.name && x.unlocked);
                    return (
                      <button key={a.name} className={`achrow ${on ? "on" : ""}`} disabled={!!fromSteam} onClick={() => setState(st => ({ ...st, achieved: { ...st.achieved, [a.name]: !st.achieved?.[a.name] } }))}>
                        <span className="tick">{on ? "★" : "☆"}</span><span><b>{a.name}</b><span className="muted">{a.desc}</span></span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            <p className="muted small">Tick achievements by hand, or load them from Steam on the <a href="#/steam">Achievements</a> page and they'll tick themselves.</p>
          </Card>
        </>
      )}
    </div>
  );
}
