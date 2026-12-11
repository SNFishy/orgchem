import { useMemo, useState } from "react";
import {
  CODEX_SIZE, FAMILIES, HABITS, HEATS, MINERALS, ORES, TIERS, TIER_TOTALS, TINTS, TRACES, VARIANTS, crystal, recipeOf,
} from "../gen/catalog";
import { rankOf } from "../game/defs";
import { ACHIEVEMENTS } from "../game/achievements";
import { derived, luckOf, store, useGame } from "../game/store";
import { useUI } from "../App";
import { Columns, HBars, Heatmap, LineChart, StackBar } from "./charts";
import { Seg, Stat, Thumb, TierBadge, VariantTag, carats, dateTime, dur, fmt, pct } from "./common";

type Tab = "overview" | "collection" | "forging" | "luck" | "economy" | "mining" | "activity" | "log";
const OUTCOME = ["New", "New variant", "Kept", "Melted"];

export function Stats() {
  const [tab, setTab] = useState<Tab>("overview");
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Stats</h1>
          <p>Everything the forge has recorded.</p>
        </div>
      </div>
      <div className="tabs-scroll">
        <Seg value={tab} onChange={setTab} options={[
          { id: "overview", label: "Overview" }, { id: "collection", label: "Collection" }, { id: "forging", label: "Forging" }, { id: "luck", label: "Luck" },
          { id: "economy", label: "Shards" }, { id: "mining", label: "Mining" }, { id: "activity", label: "Activity" }, { id: "log", label: "Find log" },
        ]} />
      </div>
      {tab === "overview" && <Overview />}
      {tab === "collection" && <Collection />}
      {tab === "forging" && <Forging />}
      {tab === "luck" && <Luck />}
      {tab === "economy" && <Economy />}
      {tab === "mining" && <Mining />}
      {tab === "activity" && <Activity />}
      {tab === "log" && <FindLog />}
    </div>
  );
}

const dayLabel = (k: string) => { const [, m, d] = k.split("-"); return `${+d}/${+m}`; };
function lastDays(n: number) {
  const out: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400_000);
    out.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`);
  }
  return out;
}

function Overview() {
  const s = useGame();
  const d = derived(s);
  const r = rankOf(s.xp);
  const hours = Math.max(1 / 60, s.playMs / 3600_000);
  const days = Object.keys(s.agg.days).sort();
  let cum = 0;
  const growth: [number, number][] = days.map((k) => { cum += s.agg.days[k][2]; return [new Date(k).getTime(), cum]; });
  const recentDays = lastDays(30);
  const rarest = useMemo(() => {
    let best: (typeof s.log)[number] | null = null;
    for (const f of s.log) if (!best || crystal(f[1]).points * 10 + f[2] * 30 > crystal(best[1]).points * 10 + best[2] * 30) best = f;
    return best;
  }, [s.log.length]);
  const ui = useUI();
  return (
    <>
      <div className="stats-row">
        <Stat label="Codex" value={fmt(d.codex)} sub={`${pct(d.codex, CODEX_SIZE, 3)} of ${fmt(CODEX_SIZE)}`} />
        <Stat label="Minerals" value={`${d.minerals} / ${MINERALS.length}`} sub={`${Object.keys(s.recipes).length} ore pairs tried`} />
        <Stat label="Crystals grown" value={fmt(s.counters.crystals)} sub={`${fmt(s.counters.forges)} forges · ${(s.counters.crystals / Math.max(1, s.counters.forges)).toFixed(1)} per forge`} />
        <Stat label="New-entry rate" value={pct(d.codex, s.counters.crystals, 1)} sub="of crystals were new to the Codex" />
        <Stat label="Play time" value={dur(s.playMs)} sub={`${fmt(s.counters.crystals / hours)} crystals per hour`} />
        <Stat label="Rank" value={r.rank} sub={`${fmt(s.xp)} XP total`} />
        <Stat label="Shards earned" value={fmt(s.counters.shardsEarned)} sub={`${fmt(s.counters.shardsSpent)} spent`} />
        <Stat label="Sets" value={`${d.setsDone}`} sub={`${d.setsClaimable} ready to claim`} />
        <Stat label="Achievements" value={`${Object.keys(s.ach).length} / ${ACHIEVEMENTS.length}`} />
        <Stat label="Shiny found" value={fmt(s.counters.shiny)} sub={`${d.rainbow} Rainbow entries`} />
        <Stat label="Best perfect streak" value={s.counters.bestPerfectStreak} sub={`current ${s.counters.perfectStreak}`} />
        <Stat label="Biggest crystal" value={carats(s.agg.bestCarats)} sub={`best clarity ${s.agg.bestClarity}`} />
      </div>
      <div className="grid2">
        <div className="card">
          <h3>Codex growth</h3>
          <LineChart series={[{ name: "Codex", color: "#a99bff", points: growth.length === 1 ? [[growth[0][0] - 86400_000, 0], ...growth] : growth }]} xFmt={(x) => new Date(x).toLocaleDateString(undefined, { day: "numeric", month: "short" })} />
        </div>
        <div className="card">
          <h3>Crystals grown, last 30 days</h3>
          <Columns values={recentDays.map((k) => s.agg.days[k]?.[1] ?? 0)} labels={recentDays.map(dayLabel)} color="#8b92a3" highlight={29} />
        </div>
      </div>
      {rarest && (
        <div className="card">
          <h3>Rarest find in your recent log</h3>
          <div className="row gap-l wrap" style={{ cursor: "pointer" }} onClick={() => ui.inspect(rarest[1], rarest[2])}>
            <Thumb id={rarest[1]} variant={rarest[2]} salt={rarest[5]} size={96} />
            <div>
              <div className="row gap-s"><TierBadge tier={crystal(rarest[1]).tier} /><VariantTag v={rarest[2]} /></div>
              <b>{crystal(rarest[1]).name}</b>
              <div className="small muted">{dateTime(rarest[0])} · {carats(rarest[4])} · clarity {rarest[3]}</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Collection() {
  const s = useGame();
  const d = derived(s);
  const data = useMemo(() => {
    const fam = new Array(FAMILIES.length).fill(0);
    const tint = new Array(TINTS.length).fill(0);
    const habit = new Array(HABITS.length).fill(0);
    for (const k in s.own) {
      const c = crystal(+k);
      fam[c.mineral.family]++;
      tint[c.tint.id]++;
      habit[c.habit.id]++;
    }
    return { fam, tint, habit };
  }, [d.codex]);
  const mins = MINERALS.map((m) => ({ m, n: d.perMineral[m.id] })).sort((a, b) => b.n - a.n);
  return (
    <>
      <div className="grid2">
        <div className="card">
          <h3>By rarity</h3>
          <HBars rows={TIERS.map((t) => ({ label: <TierBadge tier={t.id} />, value: d.tiers[t.id], color: t.color, right: `${fmt(d.tiers[t.id])} / ${fmt(TIER_TOTALS[t.id])}` }))} max={Math.max(...TIER_TOTALS)} />
          <div className="small muted" style={{ marginTop: 10 }}>{TIERS.map((t) => `${t.name} ${pct(d.tiers[t.id], TIER_TOTALS[t.id], 2)}`).join(" · ")}</div>
        </div>
        <div className="card">
          <h3>By family</h3>
          <HBars rows={FAMILIES.map((f) => ({ label: f.name, value: data.fam[f.id], color: f.color, right: `${fmt(data.fam[f.id])} / ${fmt(MINERALS.filter((m) => m.family === f.id).length * 800)}` }))} />
        </div>
      </div>
      <div className="grid2">
        <div className="card">
          <h3>By shape</h3>
          <HBars rows={HABITS.map((h) => ({ label: h.name, value: data.habit[h.id], color: "#8b92a3", right: `${fmt(data.habit[h.id])} / 5,000` }))} max={5000} />
        </div>
        <div className="card">
          <h3>By colour</h3>
          <HBars rows={TINTS.map((t) => ({ label: <><i className="swatch" style={{ background: t.hex, width: 9, height: 9 }} />{t.name}</>, value: data.tint[t.id], color: t.hex, right: `${fmt(data.tint[t.id])} / 2,500` }))} max={2500} />
        </div>
      </div>
      <div className="grid2">
        <div className="card">
          <h3>Variants owned</h3>
          <HBars rows={VARIANTS.map((v) => ({ label: v.name, value: d.variantsOwned[v.id], color: v.color }))} />
        </div>
        <div className="card">
          <h3>Most complete minerals</h3>
          <HBars rows={mins.slice(0, 15).map((x) => ({ label: s.minerals[x.m.id] ? x.m.name : "Undiscovered", value: x.n, color: FAMILIES[x.m.family].color, right: `${x.n} / 800` }))} max={800} />
        </div>
      </div>
    </>
  );
}

function Forging() {
  const s = useGame();
  const t = s.agg.temper;
  const pairs = Object.entries(s.recipes).sort((a, b) => b[1] - a[1]).slice(0, 12);
  const totalT = t[0] + t[1] + t[2];
  const auto = s.counters.autoForges;
  return (
    <>
      <div className="stats-row">
        <Stat label="Forges" value={fmt(s.counters.forges)} sub={`${fmt(auto)} by the Auto-Kiln`} />
        <Stat label="Temper accuracy" value={pct(t[0] + t[1] * 0.5, totalT, 1)} sub={`${fmt(t[0])} perfect · ${fmt(t[1])} good · ${fmt(t[2])} missed`} />
        <Stat label="Wild fusions" value={fmt(s.agg.fusions)} />
        <Stat label="Copies melted" value={fmt(s.counters.melted)} sub={`${fmt(s.counters.fused)} variants fused`} />
      </div>
      <div className="grid2">
        <div className="card">
          <h3>Temper results</h3>
          <StackBar parts={[{ label: "Perfect", value: t[0], color: "#eceef3" }, { label: "Good", value: t[1], color: "#8b92a3" }, { label: "Missed", value: t[2], color: "#7a3a48" }]} />
          <h3 style={{ marginTop: 22 }}>Heat used</h3>
          <HBars rows={HEATS.map((h) => ({ label: h.name, value: s.agg.heat[h.id], color: h.color }))} />
        </div>
        <div className="card">
          <h3>Trace elements used</h3>
          <HBars rows={TRACES.map((tr) => ({ label: tr.name, value: s.agg.trace[tr.id], color: tr.color, sub: tr.id ? `${fmt(s.traceSpent[tr.id])} spent` : undefined }))} />
        </div>
      </div>
      <div className="grid2">
        <div className="card">
          <h3>Favourite recipes</h3>
          {pairs.length === 0 ? <div className="chart-empty">No forges yet.</div> : (
            <HBars rows={pairs.map(([k, n]) => { const [a, b] = k.split("+").map(Number); return { label: `${ORES[a].name} + ${ORES[b].name}`, value: n, color: "#a99bff", sub: MINERALS[recipeOf(a, b)].name }; })} />
          )}
        </div>
        <div className="card">
          <h3>Rarity of every crystal grown</h3>
          <HBars rows={TIERS.map((ti) => ({ label: ti.name, value: s.agg.tier[ti.id], color: ti.color, right: `${fmt(s.agg.tier[ti.id])} · ${pct(s.agg.tier[ti.id], s.counters.crystals, 1)}` }))} />
          <h3 style={{ marginTop: 22 }}>Shapes grown</h3>
          <HBars rows={[...HABITS].sort((a, b) => s.agg.habit[b.id] - s.agg.habit[a.id]).slice(0, 10).map((h) => ({ label: h.name, value: s.agg.habit[h.id], color: "#8b92a3" }))} />
        </div>
      </div>
    </>
  );
}

function Luck() {
  const s = useGame();
  const L = luckOf(s);
  const n = s.counters.crystals;
  const rows = VARIANTS.filter((v) => v.id).map((v) => {
    const mat = v.id & 3, shiny = v.id >= 4;
    const pm = mat ? (L.variant / v.odds) * (shiny ? 300 : 1) : 1 - L.variant * (1 / 30 + 1 / 200 + 1 / 1200);
    const p = pm * (shiny ? L.shiny / 300 : 1 - L.shiny / 300);
    return { v, got: s.agg.variant[v.id], exp: n * p };
  });
  const totalGot = rows.reduce((a, r) => a + r.got, 0), totalExp = rows.reduce((a, r) => a + r.exp, 0);
  return (
    <>
      <div className="stats-row">
        <Stat label="Variant luck" value={totalExp > 0.5 ? `${(totalGot / totalExp).toFixed(2)}×` : "—"} sub="found ÷ expected at today's odds" />
        <Stat label="Variant odds boost" value={`${L.variant.toFixed(2)}×`} sub={s.boosts.b_lucky ? "Lucky Charm active" : "from the Resonator"} />
        <Stat label="Silver odds" value={`1 in ${Math.round(30 / L.variant)}`} />
        <Stat label="Gold odds" value={`1 in ${Math.round(200 / L.variant)}`} />
        <Stat label="Rainbow odds" value={`1 in ${fmt(1200 / L.variant)}`} />
        <Stat label="Shiny odds" value={`1 in ${Math.round(300 / L.shiny)}`} />
      </div>
      <div className="card">
        <h3>Variants found vs expected</h3>
        <p className="small muted" style={{ marginTop: -6 }}>Bars are what you found from forging and geodes. The white tick is how many you'd expect from {fmt(n)} crystals at your current odds.</p>
        <HBars rows={rows.map((r) => ({ label: r.v.name, value: r.got, compare: r.exp, color: r.v.color, right: `${fmt(r.got)} / ${r.exp < 10 ? r.exp.toFixed(1) : fmt(r.exp)}` }))} />
      </div>
    </>
  );
}

function Economy() {
  const s = useGame();
  const inR = Object.entries(s.agg.shardsIn).sort((a, b) => b[1] - a[1]);
  const outR = Object.entries(s.agg.shardsOut).sort((a, b) => b[1] - a[1]);
  const name = (k: string) => ({ forge: "New crystals", melt: "Melting", rank: "Rank rewards", achievements: "Achievements", sets: "Sets", commission: "Commissions", daily: "Daily rewards", geode: "Geodes", fuse: "Fusing", drills: "Drills", layers: "Mine layers", market: "Market", gallery: "Gallery halls" } as Record<string, string>)[k] ?? (k.startsWith("up:") ? `Workshop: ${k.slice(3)}` : k);
  const days = lastDays(30);
  return (
    <>
      <div className="stats-row">
        <Stat label="Balance" value={`◆ ${fmt(s.shards)}`} />
        <Stat label="Earned" value={fmt(s.counters.shardsEarned)} />
        <Stat label="Spent" value={fmt(s.counters.shardsSpent)} />
        <Stat label="Per hour played" value={fmt(s.counters.shardsEarned / Math.max(1 / 60, s.playMs / 3600_000))} />
      </div>
      <div className="grid2">
        <div className="card"><h3>Where shards came from</h3><HBars rows={inR.map(([k, v]) => ({ label: name(k), value: v, color: "#f2c55a" }))} /></div>
        <div className="card"><h3>Where shards went</h3><HBars rows={outR.map(([k, v]) => ({ label: name(k), value: v, color: "#8b92a3" }))} /></div>
      </div>
      <div className="card">
        <h3>Shards earned, last 30 days</h3>
        <Columns values={days.map((k) => s.agg.days[k]?.[3] ?? 0)} labels={days.map(dayLabel)} color="#f2c55a" highlight={29} />
      </div>
    </>
  );
}

function Mining() {
  const s = useGame();
  const total = s.oreMined.reduce((a, b) => a + b, 0);
  return (
    <>
      <div className="stats-row">
        <Stat label="Ore mined" value={fmt(total)} />
        <Stat label="Ore spent" value={fmt(s.oreSpent.reduce((a, b) => a + b, 0))} />
        <Stat label="Rock taps" value={fmt(s.counters.taps)} />
        <Stat label="Time away" value={dur(s.counters.offlineMs)} sub="drills kept running" />
        <Stat label="Geodes cracked" value={fmt(s.counters.geodes)} />
        <Stat label="Market purchases" value={fmt(s.counters.marketBuys)} />
      </div>
      <div className="grid2">
        <div className="card"><h3>Mined</h3><HBars rows={ORES.filter((o) => s.oreMined[o.id] > 0).map((o) => ({ label: o.name, value: s.oreMined[o.id], color: o.color }))} /></div>
        <div className="card"><h3>Spent in the forge</h3><HBars rows={ORES.filter((o) => s.oreSpent[o.id] > 0).map((o) => ({ label: o.name, value: s.oreSpent[o.id], color: o.color }))} /></div>
      </div>
    </>
  );
}

function Activity() {
  const s = useGame();
  const grid = Array.from({ length: 7 }, (_, d) => s.agg.hourWeek.slice(d * 24, d * 24 + 24));
  const sessions = [...s.sessions].reverse().slice(0, 25);
  const days = Object.keys(s.agg.days).sort().reverse().slice(0, 30);
  return (
    <>
      <div className="card">
        <h3>When you forge</h3>
        <Heatmap grid={grid} rowLabels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]} colLabels={Array.from({ length: 24 }, (_, i) => String(i))} color="169,155,255" />
      </div>
      <div className="grid2">
        <div className="card">
          <h3>Recent sessions</h3>
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Started</th><th className="r">Length</th><th className="r">Crystals</th><th className="r">New</th><th className="r">Shards</th></tr></thead>
              <tbody>{sessions.map((x, i) => <tr key={i}><td>{dateTime(x.start)}</td><td className="r">{dur(x.end - x.start)}</td><td className="r">{fmt(x.crystals)}</td><td className="r">{fmt(x.newEntries)}</td><td className="r">{fmt(x.shards)}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <h3>By day</h3>
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Day</th><th className="r">Forges</th><th className="r">Crystals</th><th className="r">New</th><th className="r">Shards</th></tr></thead>
              <tbody>{days.map((k) => { const v = s.agg.days[k]; return <tr key={k}><td>{new Date(k).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" })}</td><td className="r">{fmt(v[0])}</td><td className="r">{fmt(v[1])}</td><td className="r">{fmt(v[2])}</td><td className="r">{fmt(v[3])}</td></tr>; })}</tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

function FindLog() {
  const s = useGame();
  const ui = useUI();
  const [only, setOnly] = useState<"all" | "new" | "variants">("all");
  const rows = useMemo(() => [...s.log].reverse().filter((f) => only === "all" || (only === "new" ? f[6] === 0 : f[2] > 0)).slice(0, 200), [store.rev, only]);
  return (
    <div className="card">
      <div className="card-head">
        <h3>Last {fmt(s.log.length)} crystals</h3>
        <Seg value={only} onChange={setOnly} options={[{ id: "all", label: "All" }, { id: "new", label: "New only" }, { id: "variants", label: "Variants" }]} />
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>When</th><th>Crystal</th><th>Rarity</th><th>Variant</th><th className="r">Size</th><th className="r">Clarity</th><th>Heat</th><th>Result</th></tr></thead>
          <tbody>
            {rows.map((f, i) => {
              const c = crystal(f[1]);
              return (
                <tr key={i} style={{ cursor: "pointer" }} onClick={() => ui.inspect(f[1], f[2])}>
                  <td className="muted">{dateTime(f[0])}</td>
                  <td><span className="row gap-s"><i className="swatch" style={{ background: c.tint.hex, width: 9, height: 9 }} />{c.name}</span></td>
                  <td><TierBadge tier={c.tier} /></td>
                  <td>{f[2] ? <VariantTag v={f[2]} /> : <span className="faint">—</span>}</td>
                  <td className="r">{carats(f[4])}</td>
                  <td className="r">{f[3]}</td>
                  <td className="muted">{HEATS[f[7]]?.name ?? "Geode"}</td>
                  <td className={f[6] === 0 ? "" : "muted"}>{OUTCOME[f[6]]}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
