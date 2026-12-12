// The Stats screen: everything the forge has recorded, in thirteen tabs.
import { SeedStats } from "./StatsSeeds";
import { PageHead } from "./PageHead";
import { PotionStats } from "./Potions";
import { EverythingStats, PersonalBests, PossibleStats } from "./StatsAll";
import { ForecastStats, MineralStats, SessionStats, ShapeColourStats } from "./StatsMore";
import { WORLD_META, tierOfId } from "../gen/catalog";
import { REALMS, WORLDS } from "../gen/worlds";
import { openBlock } from "../game/mines";
import { mineSummaries } from "../game/mines";
import { crystalsGrown, grownOf, mineralTiers, plainSweptMinerals, sweptAgg, sweptCount, sweptIn } from "../game/sweep-core";
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import {
  CODEX_SIZE, FAMILIES, PER_MINERAL, HABITS, HEATS, LAYERS, MINERALS, ORES, TIERS, TIER_TOTALS, TINTS, TRACES, VARIANTS, crystal, recipeOf,
} from "../gen/catalog";
import { DRILL_MAX, TITLES, UP_BY_ID, drillRate, layerOres, oreCap, rankOf, type UpId } from "../game/defs";
import { ACHIEVEMENTS } from "../game/achievements";
import {
  ALL_FORMS, FORM_MULT, mutIndex, mutatedCount, CARAT_LABELS, CODEX_MILESTONES, MINERAL_MILESTONES, dayKey, derived, luckOf, store, useGame, variantProbs, codexRev, useSlowKey,
} from "../game/store";
import type { SaveData } from "../game/types";
import { useUI, useHist } from "../App";
import { AdventureStats, LabStats, MuseumStats, MutationStats, SOURCE_NAMES, Timelapse, sourceOf } from "./StatsExtras";
import { MutTag } from "./xcommon";
import { MUTATIONS } from "../game/extras-data";
import { Columns, HBars, Heatmap, LineChart, StackBar } from "./charts";
import { Progress, Seg, Stat, Thumb, TierBadge, VariantTag, carats, dateStr, dateTime, dur, fmt, fmt1, pct } from "./common";
import { Shard } from "./icons";

type Tab = "overview" | "collection" | "records" | "forging" | "luck" | "economy" | "mining" | "time" | "mutations" | "potions" | "lab" | "museum" | "adventures" | "log" | "mines" | "minerals" | "shapes" | "sessions" | "forecast" | "everything" | "possible" | "seeds";
type Range = 7 | 30 | 90 | 0;
const OUTCOME = ["New entry", "New variant", "Copy kept", "Melted", "Donated (old saves)", "Kept as mutation"];
const OUTCOME_COLORS = ["#eceef3", "#a99bff", "#8b92a3", "#4a5060", "#c48a5a", "#ff6b93"];
const DAY = 86400_000;

const GoCtx = createContext<(t: Tab) => void>(() => {});
export function Stats() {
  const [tab, setTab] = useHist<Tab>("stats.tab", "everything");
  return (
    <div className="page">
      <PageHead icon="chart" color="#8fb8ff" title="Stats" sub={<>Everything the forge has recorded in {WORLD_META.name} since {dateStr(store.save.created)}.</>} />
      <GoCtx.Provider value={setTab}>
      <div className="stats-shell">
        <nav className="stats-nav" aria-label="Stats sections">
          {STAT_GROUPS.map((g) => (
            <div key={g.name} className="sn-group">
              <div className="sn-h">{g.name}</div>
              {g.tabs.map(([id, label]) => <button key={id} className={`sn-b ${tab === id ? "on" : ""}`} onClick={() => setTab(id)}>{label}</button>)}
            </div>
          ))}
        </nav>
        <select className="input stats-pick" value={tab} onChange={(e) => setTab(e.target.value as Tab)} aria-label="Stats section">
          {STAT_GROUPS.map((g) => <optgroup key={g.name} label={g.name}>{g.tabs.map(([id, label]) => <option key={id} value={id}>{label}</option>)}</optgroup>)}
        </select>
        <div className="stats-main">
      {tab === "overview" && <Overview />}
      {tab === "collection" && <Collection />}
      {tab === "records" && <Records />}
      {tab === "forging" && <Forging />}
      {tab === "luck" && <Luck />}
      {tab === "economy" && <Economy />}
      {tab === "mining" && <Mining />}
      {tab === "time" && <Time />}
      {tab === "mutations" && <MutationStats />}
      {tab === "potions" && <PotionStats />}
      {tab === "lab" && <LabStats />}
      {tab === "museum" && <MuseumStats />}
      {tab === "adventures" && <AdventureStats />}
      {tab === "log" && <FindLog />}
      {tab === "mines" && <AllMines />}
      {tab === "minerals" && <MineralStats />}
      {tab === "shapes" && <ShapeColourStats />}
      {tab === "sessions" && <SessionStats />}
      {tab === "forecast" && <ForecastStats />}
      {tab === "everything" && <EverythingStats />}
      {tab === "possible" && <PossibleStats />}
      {tab === "seeds" && <SeedStats />}
        </div>
      </div>
      </GoCtx.Provider>
    </div>
  );
}
const STAT_GROUPS: { name: string; tabs: [Tab, string][] }[] = [
  { name: "Summary", tabs: [["everything", "Everything"], ["possible", "Possible crystals"], ["overview", "Overview"], ["forecast", "Forecast"], ["mines", "All mines"]] },
  { name: "Collection", tabs: [["collection", "Collection"], ["minerals", "Every mineral"], ["shapes", "Shapes and colours"], ["mutations", "Mutations"], ["seeds", "Seeds"], ["museum", "Mastery"]] },
  { name: "Play", tabs: [["forging", "Forging"], ["luck", "Luck"], ["records", "Records"], ["sessions", "Sessions"], ["time", "Time"]] },
  { name: "Economy", tabs: [["economy", "Shards"], ["mining", "Mining"], ["potions", "Potions"], ["lab", "Lab"], ["adventures", "Adventures"]] },
  { name: "History", tabs: [["log", "Find log"]] },
];

// ---------- helpers ----------
const keyOf = (t: number) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const parseKey = (k: string) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d).getTime(); };
const SHORT_F = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short" });
const WDAY_F = new Intl.DateTimeFormat(undefined, { weekday: "short", day: "numeric", month: "short" });
const shortDate = (x: number) => SHORT_F.format(x);
const dayLabel = (k: string) => SHORT_F.format(parseKey(k));
/** Day keys for a range, oldest first. Range 0 means since the save was made (at most a year). */
function rangeDays(s: SaveData, r: Range): string[] {
  const n = r || Math.min(366, Math.max(7, Math.ceil((Date.now() - s.created) / DAY) + 1));
  const out: string[] = [];
  for (let i = n - 1; i >= 0; i--) out.push(keyOf(Date.now() - i * DAY));
  return out;
}
const dayVal = (s: SaveData, k: string, i: number) => s.agg.days[k]?.[i] ?? 0;
function sumDays(s: SaveData, keys: string[], i: number) {
  let t = 0;
  for (const k of keys) t += dayVal(s, k, i);
  return t;
}

function RangeSeg({ value, onChange }: { value: Range; onChange: (r: Range) => void }) {
  return <Seg value={value} onChange={onChange} options={[{ id: 7, label: "7d" }, { id: 30, label: "30d" }, { id: 90, label: "90d" }, { id: 0, label: "All" }]} />;
}
function Card({ title, right, children, note }: { title: ReactNode; right?: ReactNode; children: ReactNode; note?: ReactNode }) {
  return (
    <div className="card">
      <div className="card-head"><h3>{title}</h3>{right}</div>
      {note && <p className="small muted stat-note">{note}</p>}
      {children}
    </div>
  );
}
function download(name: string, text: string, type = "text/csv") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
const csvCell = (v: unknown) => { const t = String(v); return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
const csv = (rows: unknown[][]) => rows.map((r) => r.map(csvCell).join(",")).join("\n");
const ratio = (a: number, b: number) => (b > 0.5 ? `${(a / b).toFixed(2)}×` : "—");
const shardName = (k: string) => ({
  forge: "New crystals", melt: "Melting", rank: "Rank rewards", achievements: "Achievements", sets: "Sets", commission: "Commissions",
  daily: "Daily rewards", geode: "Geodes", fuse: "Fusing", drills: "Drills", layers: "Mine layers", market: "Market", gallery: "Gallery halls",
} as Record<string, string>)[k] ?? (k.startsWith("up:") ? `Workshop: ${UP_BY_ID[k.slice(3) as UpId]?.name ?? k.slice(3)}` : k);
const buyName = (w: string) => {
  const [a, b] = w.split(":");
  if (a === "up") return UP_BY_ID[b as UpId]?.name ?? b;
  if (a === "drill") return `${LAYERS[+b]?.name ?? "Layer"} drill`;
  if (a === "layer") return `Opened ${LAYERS[+b]?.name ?? "layer"}`;
  if (a === "hall") return "Gallery hall";
  return w;
};

/** Codex size over time, from daily snapshots, falling back to summed new entries. */
function codexSeries(s: SaveData): [number, number][] {
  const snaps = Object.keys(s.agg.snap).sort();
  let pts: [number, number][];
  if (snaps.length) pts = snaps.map((k) => [parseKey(k), s.agg.snap[k][0]]);
  else {
    let cum = 0;
    pts = Object.keys(s.agg.days).sort().map((k) => { cum += s.agg.days[k][2]; return [parseKey(k), cum]; });
  }
  if (pts.length === 1) pts = [[pts[0][0] - DAY, 0], ...pts];
  return pts;
}

// ---------- overview ----------
function Overview() {
  const go = useContext(GoCtx);
  const s = useGame();
  const d = derived(s);
  const ui = useUI();
  const r = rankOf(s.xp);
  const [range, setRange] = useState<Range>(30);
  const hours = Math.max(1 / 60, s.playMs / 3600_000);
  const week = rangeDays(s, 7);
  const newWeek = sumDays(s, week, 2);
  const left = CODEX_SIZE - d.codex;
  const pace = newWeek / 7;
  const days = rangeDays(s, range);
  const growth = useMemo(() => codexSeries(s), [s.counters.crystals, d.codex]);
  const rarest = useMemo(() => {
    let best: SaveData["log"][number] | null = null;
    const sc = (f: SaveData["log"][number]) => crystal(f[1]).points * 10 + (f[2] & 3) * 30 + (f[2] >= 4 ? 25 : 0);
    for (const f of s.log) if (!best || sc(f) > sc(best)) best = f;
    return best;
  }, [s.log.length]);
  const nextCodex = CODEX_MILESTONES.find((m) => d.codex < m);
  return (
    <>
      <div className="stats-row">
        <Stat onClick={() => go("possible")} label="Codex" value={fmt(d.codex + mutIndex(s).total)} sub={`${pct(d.codex + mutIndex(s).total, ALL_FORMS, 4)} of ${fmt(ALL_FORMS)} forms`} />
        <Stat onClick={() => go("minerals")} label="Minerals" value={`${d.minerals} / ${MINERALS.length}`} sub={`${Object.keys(s.recipes).length} of 136 ore pairs tried`} />
        <Stat onClick={() => go("everything")} label="Crystals grown" value={fmt(crystalsGrown(s))} sub={sweptCount(s) ? `${fmt(s.counters.crystals)} forged · ${fmt(crystalsGrown(s) - s.counters.crystals)} by the sweeper` : `${fmt(s.counters.forges)} forges · ${fmt1(s.counters.crystals / Math.max(1, s.counters.forges))} per forge`} />
        <Stat onClick={() => go("forging")} label="New-entry rate" value={pct(s.agg.outcome[0], s.agg.outcome.reduce((a, b) => a + b, 0), 1)} sub="of crystals were new to the Codex" />
        <Stat onClick={() => go("forecast")} label="This week" value={`+${fmt(newWeek)}`} sub={`new entries · ${fmt(sumDays(s, week, 1))} grown`} />
        <Stat onClick={() => go("forecast")} label="Pace" value={pace >= 1 ? (left ? `${fmt(Math.ceil(left / pace))} days` : "Done") : "—"} sub={pace >= 1 ? "to fill the Codex at this week's rate" : "forge a little to see your pace"} />
        <Stat onClick={() => go("sessions")} label="Play time" value={dur(s.playMs)} sub={`${fmt(s.counters.crystals / hours)} crystals an hour`} />
        <Stat onClick={() => go("forecast")} label="Rank" value={r.rank} sub={`${fmt(s.xp)} XP · ${TITLES.find((t) => t.id === s.title)?.name ?? "Apprentice"}`} />
        <Stat onClick={() => go("economy")} label="Shards earned" value={fmt(s.counters.shardsEarned)} sub={`${fmt(s.counters.shardsSpent)} spent · ${fmt(s.shards)} now`} />
        <Stat onClick={() => go("collection")} label="Sets" value={`${d.setsDone}`} sub={`${d.setsClaimable} ready to claim`} />
        <Stat onClick={() => go("everything")} label="Achievements" value={`${Object.keys(s.ach).length} / ${ACHIEVEMENTS.length}`} sub={pct(Object.keys(s.ach).length, ACHIEVEMENTS.length, 0)} />
        <Stat onClick={() => go("luck")} label="Shiny found" value={fmt(s.counters.shiny)} sub={`${d.rainbow} Rainbow entries`} />
        <Stat onClick={() => go("mutations")} label="Mutations" value={`${Object.keys(s.x.mutFirst).length} / ${MUTATIONS.length}`} sub={`${fmt(mutatedCount(s))} mutated forms in the Codex`} />
        <Stat onClick={() => go("museum")} label="Museum" value={fmt(Object.keys(s.x.museum).length)} sub={`exhibits · ${fmt(s.x.donations)} donations`} />
      </div>
      <div className="grid2">
        <Card title="Codex growth" right={nextCodex ? <span className="small muted">Next: {fmt(nextCodex)}</span> : undefined}>
          <LineChart series={[{ name: "Codex", color: "#a99bff", points: growth }]} xFmt={shortDate} />
          {nextCodex && <div className="row gap-s" style={{ marginTop: 10 }}><Progress value={d.codex} max={nextCodex} color="#a99bff" /><span className="small muted nowrap">{fmt(d.codex)} / {fmt(nextCodex)}</span></div>}
        </Card>
        <Card title="Crystals grown per day" right={<RangeSeg value={range} onChange={setRange} />}>
          <Columns values={days.map((k) => dayVal(s, k, 1))} labels={days.map(dayLabel)} color="#8b92a3" highlight={days.length - 1} />
          <div className="small muted" style={{ marginTop: 8 }}>{fmt(sumDays(s, days, 1))} grown · {fmt(sumDays(s, days, 2))} new entries · {fmt(sumDays(s, days, 4))} variants</div>
        </Card>
      </div>
      <div className="grid2">
        <Card title="Rarity mix of your Codex">
          <StackBar parts={TIERS.map((t) => ({ label: t.name, value: d.tiers[t.id], color: t.color }))} />
        </Card>
        <Card title="What happened to each crystal">
          <StackBar parts={OUTCOME.map((label, i) => ({ label, value: s.agg.outcome[i] ?? 0, color: OUTCOME_COLORS[i] }))} />
        </Card>
      </div>
      <Timelapse />
      {rarest && (
        <Card title="Rarest find in your recent log">
          <div className="row gap-l wrap" style={{ cursor: "var(--cur-ptr, pointer)" }} onClick={() => ui.inspect(rarest[1], rarest[2])}>
            <Thumb id={rarest[1]} variant={rarest[2]} salt={rarest[5]} size={96} />
            <div>
              <div className="row gap-s"><TierBadge tier={crystal(rarest[1]).tier} /><VariantTag v={rarest[2]} /></div>
              <b>{crystal(rarest[1]).name}</b>
              <div className="small muted">{dateTime(rarest[0])} · {carats(rarest[4])} · clarity {rarest[3]}</div>
            </div>
          </div>
        </Card>
      )}
    </>
  );
}

// ---------- collection ----------
function Collection() {
  const s = useGame();
  const d = derived(s);
  const slow = useSlowKey(store.rev);
  const ui = useUI();
  const data = useMemo(() => {
    const fam = new Array(FAMILIES.length).fill(0);
    const tint = new Array(TINTS.length).fill(0);
    const habit = new Array(HABITS.length).fill(0);
    const copies = new Array(8).fill(0);
    const swM = new Set(plainSweptMinerals(s));
    for (const k in s.own) {
      if (!s.own[+k] || swM.has(Math.floor(+k / PER_MINERAL))) continue;
      const c = crystal(+k);
      fam[c.mineral.family]++;
      tint[c.tint.id]++;
      habit[c.habit.id]++;
    }
    // swept minerals count all 8,000 crystals
    for (const m of swM) {
      fam[MINERALS[m].family] += PER_MINERAL;
      for (let h = 0; h < HABITS.length; h++) habit[h] += TINTS.length;
      for (let t = 0; t < TINTS.length; t++) tint[t] += HABITS.length;
    }
    for (const k in s.inv) s.inv[k].forEach((n, v) => (copies[v] += n));
    return { fam, tint, habit, copies };
  }, [codexRev(s), slow]); // eslint-disable-line react-hooks/exhaustive-deps
  const mi = mutIndex(s);
  const FPM = PER_MINERAL * FORM_MULT;
  const all = d.codex + mi.total;
  const tierAll = TIER_TOTALS.map((n) => n * FORM_MULT);
  const mins = MINERALS.map((m) => ({ m, n: d.perMineral[m.id] + mi.mineral[m.id] }));
  const closest = mins.filter((x) => x.n > 0 && x.n < FPM).sort((a, b) => b.n - a.n).slice(0, 10);
  const exportCol = () => {
    const rows: unknown[][] = [["no", "name", "mineral", "shape", "colour", "rarity", "variants owned", "copies", "times grown", "best clarity", "best carats"]];
    for (const k of Object.keys(s.own).map(Number).sort((a, b) => a - b)) {
      const c = crystal(k), b = s.best[k];
      const vs = VARIANTS.filter((v) => s.own[k] & (1 << v.id)).map((v) => v.name).join(" / ");
      rows.push([c.no, c.name, c.mineral.name, c.habit.name, c.tint.name, TIERS[c.tier].name, vs, (s.inv[k] ?? []).reduce((a, x) => a + x, 0), grownOf(s, k), b?.[0] ?? "", b ? (b[1] / 100).toFixed(2) : ""]);
    }
    download("crystal-forge-collection.csv", csv(rows));
  };
  return (
    <>
      <div className="stats-row">
        <Stat label="Entries" value={fmt(all)} sub={`${pct(all, ALL_FORMS, 4)} · ${fmt(d.codex)} normal, ${fmt(mi.total)} mutated`} />
        <Stat label="Still out there" value={fmt(ALL_FORMS - all)} sub={`of ${fmt(ALL_FORMS)} forms`} />
        <Stat label="Minerals complete" value={`${mins.filter((x) => x.n >= FPM).length} / ${MINERALS.length}`} sub={`all ${fmt(FPM)} forms`} />
        <Stat label="Copies held" value={fmt(d.copies)} sub={VARIANTS.filter((v) => v.id && data.copies[v.id]).map((v) => `${fmt(data.copies[v.id])} ${v.name}`).slice(0, 3).join(" · ") || "no variants yet"} />
      </div>
      <Card title="Completion map" right={<button className="btn sm" onClick={exportCol}>Export CSV</button>} note="One square per mineral, grouped by family. Brighter means more of its 408,000 forms found (8,000 crystals, each plain or with any of 50 mutations); outlined ones are complete. Tap one to open it in the Codex.">
        <div className="cmap">
          {FAMILIES.map((f) => (
            <div key={f.id} className="cmap-fam">
              <div className="cmap-l small muted">{f.name}</div>
              <div className="cmap-cells">
                {MINERALS.filter((m) => m.family === f.id).map((m) => {
                  const n = d.perMineral[m.id] + mi.mineral[m.id], known = !!s.minerals[m.id];
                  return (
                    <button key={m.id} className={`cmap-c ${n >= FPM ? "full" : ""}`} title={`${known ? m.name : "Undiscovered"} · ${fmt(n)} / ${fmt(FPM)}`} onClick={() => known && ui.nav("codex", `m:${m.id}`)}
                      style={{ background: n ? `color-mix(in srgb, ${f.color} ${Math.round(22 + Math.sqrt(n / FPM) * 78)}%, var(--surface-2))` : undefined }} />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Card>
      <div className="grid2">
        <Card title="By rarity" note="Forms found, normal and mutated, and how many of each tier exist in the full Codex.">
          <HBars rows={TIERS.map((t) => ({ label: <TierBadge tier={t.id} />, value: d.tiers[t.id] + mi.tier[t.id], color: t.color, right: `${fmt(d.tiers[t.id] + mi.tier[t.id])} / ${fmt(tierAll[t.id])}`, sub: pct(d.tiers[t.id] + mi.tier[t.id], tierAll[t.id], 3) }))} max={Math.max(...tierAll)} />
        </Card>
        <Card title="Variant coverage" note="Codex entries you own in each variant, out of 2,000,000.">
          <HBars rows={VARIANTS.map((v) => ({ label: v.name, value: d.variantsOwned[v.id], color: v.color, right: `${fmt(d.variantsOwned[v.id])} · ${pct(d.variantsOwned[v.id], CODEX_SIZE, 3)}`, sub: `${fmt(data.copies[v.id])} copies held` }))} />
        </Card>
      </div>
      <div className="grid2">
        <Card title="By family">
          <HBars rows={FAMILIES.map((f) => { const tot = MINERALS.filter((m) => m.family === f.id).length * FPM, n = data.fam[f.id] + mi.family[f.id]; return { label: f.name, value: n / tot, color: f.color, right: `${fmt(n)} / ${fmt(tot)}` }; })} max={1} fmtV={(v) => pct(v, 1, 1)} />
        </Card>
        <Card title="Closest to complete">
          {closest.length ? <HBars rows={closest.map((x) => ({ label: x.m.name, value: x.n, color: FAMILIES[x.m.family].color, right: `${fmt(x.n)} / ${fmt(FPM)}`, sub: `${fmt(FPM - x.n)} to go` }))} max={FPM} /> : <div className="chart-empty">Nothing in progress yet.</div>}
        </Card>
      </div>
      <div className="grid2">
        <Card title="By shape">
          <HBars rows={HABITS.map((h) => ({ label: h.name, value: data.habit[h.id], color: "#8b92a3", right: `${fmt(data.habit[h.id])} / 5,000` }))} max={5000} />
        </Card>
        <Card title="By colour">
          <HBars rows={TINTS.map((t) => ({ label: <><i className="swatch" style={{ background: t.hex, width: 9, height: 9 }} />{t.name}</>, value: data.tint[t.id], color: t.hex, right: `${fmt(data.tint[t.id])} / 2,500` }))} max={2500} />
        </Card>
      </div>
    </>
  );
}

// ---------- records ----------
function Records() {
  const s = useGame();
  const d = derived(s);
  const slow = useSlowKey(store.rev);
  const ui = useUI();
  const rec = useMemo(() => {
    const ids = Object.keys(s.best).map(Number);
    const by = (score: (id: number) => number) => [...ids].sort((a, b) => score(b) - score(a)).slice(0, 10);
    const variantOf = (id: number) => s.best[id][3];
    const rareScore = (id: number) => crystal(id).points * 100 + (s.best[id][3] & 3) * 40 + (s.best[id][3] >= 4 ? 30 : 0) + s.best[id][0] / 100;
    const copies = (id: number) => (s.inv[id] ?? []).reduce((a, b) => a + b, 0);
    return {
      biggest: by((id) => s.best[id][1]), clearest: by((id) => s.best[id][0] * 1000 + s.best[id][1] / 100), rarest: by(rareScore),
      grown: [...Object.keys(s.cnt).map(Number)].sort((a, b) => grownOf(s, b) - grownOf(s, a)).slice(0, 10), copies: by(copies), copiesOf: copies, variantOf,
    };
  }, [codexRev(s), slow]); // eslint-disable-line react-hooks/exhaustive-deps
  const pairs = Object.entries(s.recipes).sort((a, b) => b[1] - a[1]);
  const top = (id: number | undefined, label: string, value: ReactNode) => id === undefined ? null : (
    <button className="rec" onClick={() => ui.inspect(id, s.best[id]?.[3] ?? 0)}>
      <Thumb id={id} variant={s.best[id]?.[3] ?? 0} salt={s.best[id]?.[2] ?? 1} size={64} />
      <div><div className="stat-l">{label}</div><div className="rec-v">{value}</div><div className="small muted">{crystal(id).name}</div></div>
    </button>
  );
  const firsts = Object.entries(s.minerals).map(([k, t]) => [+k, t] as const).sort((a, b) => a[1] - b[1]);
  const ms = Object.entries(s.agg.ms).sort((a, b) => a[1] - b[1]);
  const msName = (k: string) => {
    const [a, b] = k.split(":");
    if (a === "codex") return `${fmt(+b)} Codex ${+b === 1 ? "entry" : "entries"}`;
    if (a === "minerals") return `${b} mineral${b === "1" ? "" : "s"} discovered`;
    if (a === "tier") return `First ${TIERS[+b].name} crystal`;
    if (a === "var") return `First ${VARIANTS[+b].name} crystal`;
    return k;
  };
  const Table = ({ ids, cols }: { ids: number[]; cols: [string, (id: number) => ReactNode][] }) => (
    <div className="table-wrap">
      <table className="table">
        <thead><tr><th>#</th><th>Crystal</th>{cols.map(([h]) => <th key={h} className="r">{h}</th>)}</tr></thead>
        <tbody>{ids.map((id, i) => (
          <tr key={id} style={{ cursor: "var(--cur-ptr, pointer)" }} onClick={() => ui.inspect(id, s.best[id]?.[3] ?? 0)}>
            <td className="faint">{i + 1}</td>
            <td><span className="row gap-s"><i className="swatch" style={{ background: crystal(id).tint.hex, width: 9, height: 9 }} />{crystal(id).name}</span></td>
            {cols.map(([h, f]) => <td key={h} className="r">{f(id)}</td>)}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
  if (!Object.keys(s.best).length) return <div className="card"><div className="chart-empty">Forge your first crystal to start setting records.</div></div>;
  return (
    <>
      <PersonalBests />
      <div className="recs">
        {top(rec.biggest[0], "Biggest crystal", carats(s.best[rec.biggest[0]][1]))}
        {top(rec.clearest[0], "Clearest crystal", `clarity ${s.best[rec.clearest[0]][0]}`)}
        {top(rec.rarest[0], "Rarest owned", <>{TIERS[crystal(rec.rarest[0]).tier].name}{rec.variantOf(rec.rarest[0]) ? ` · ${VARIANTS[rec.variantOf(rec.rarest[0])].name}` : ""}</>)}
        {top(rec.grown[0], "Grown most often", `${fmt(grownOf(s, rec.grown[0]))} times`)}
        {top(rec.copies[0], "Most copies held", fmt(rec.copiesOf(rec.copies[0])))}
      </div>
      <div className="stats-row">
        <Stat label="Favourite recipe" value={pairs[0] ? `${fmt(pairs[0][1])}×` : "—"} sub={pairs[0] ? (() => { const [a, b] = pairs[0][0].split("+").map(Number); return `${ORES[a].name} + ${ORES[b].name} → ${MINERALS[recipeOf(a, b)].name}`; })() : undefined} />
        <Stat label="Best perfect streak" value={s.counters.bestPerfectStreak} sub={`current ${s.counters.perfectStreak}`} />
        <Stat label="Longest session" value={dur(Math.max(0, ...s.sessions.map((x) => x.end - x.start)))} />
        <Stat label="Best day" value={fmt(Math.max(0, ...Object.values(s.agg.days).map((v) => v[2])))} sub="new entries in one day" />
        <Stat label="Daily streak" value={s.daily.streak} sub={`${s.daily.total} rewards claimed`} />
        <Stat label="Wild fusions" value={fmt(s.agg.fusions)} sub="crystals that fused at Blazing heat" />
      </div>
      <div className="grid2">
        <Card title="Largest specimens"><Table ids={rec.biggest} cols={[["Size", (id) => carats(s.best[id][1])], ["Clarity", (id) => s.best[id][0]]]} /></Card>
        <Card title="Rarest owned"><Table ids={rec.rarest} cols={[["Rarity", (id) => <TierBadge tier={crystal(id).tier} />], ["Best", (id) => (rec.variantOf(id) ? <VariantTag v={rec.variantOf(id)} /> : <span className="faint">Normal</span>)]]} /></Card>
      </div>
      <div className="grid2">
        <Card title="Milestones">
          {ms.length ? (
            <div className="timeline">{ms.map(([k, t]) => <div key={k} className="tl-row"><span className="tl-dot" /><span>{msName(k)}</span><span className="small muted">{dateStr(t)}</span></div>)}</div>
          ) : <div className="chart-empty">No milestones yet.</div>}
          <div className="small muted" style={{ marginTop: 10 }}>
            Next: {[CODEX_MILESTONES.find((m) => d.codex < m) && `${fmt(CODEX_MILESTONES.find((m) => d.codex < m)!)} entries`, MINERAL_MILESTONES.find((m) => d.minerals < m) && `${MINERAL_MILESTONES.find((m) => d.minerals < m)} minerals`].filter(Boolean).join(" · ") || "everything is done"}
          </div>
        </Card>
        <Card title="Minerals in order of discovery">
          <div className="table-wrap scroll-y">
            <table className="table">
              <thead><tr><th>#</th><th>Mineral</th><th>Family</th><th className="r">Found</th><th className="r">Entries</th></tr></thead>
              <tbody>{firsts.map(([m, t], i) => (
                <tr key={m} style={{ cursor: "var(--cur-ptr, pointer)" }} onClick={() => ui.nav("codex", `m:${m}`)}>
                  <td className="faint">{i + 1}</td><td>{MINERALS[m].name}</td><td className="muted">{FAMILIES[MINERALS[m].family].name}</td>
                  <td className="r muted">{dateStr(t)}</td><td className="r">{d.perMineral[m]}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        </Card>
      </div>
    </>
  );
}

// ---------- forging ----------
function Forging() {
  const s = useGame();
  const t = s.agg.temper;
  const totalT = t[0] + t[1] + t[2];
  const pairs = Object.entries(s.recipes).sort((a, b) => b[1] - a[1]).slice(0, 12);
  const manual = s.forgeLog.filter((f) => !f[7]);
  const trend = useMemo((): [number, number][] => {
    const w = 20, out: [number, number][] = [];
    let sum = 0;
    manual.forEach((f, i) => {
      sum += f[6];
      if (i >= w) sum -= manual[i - w][6];
      if (i >= Math.min(w, manual.length) - 1) out.push([i + 1, sum / Math.min(w, i + 1)]);
    });
    return out;
  }, [s.forgeLog.length]);
  const avgTemper = manual.length ? manual.reduce((a, f) => a + f[6], 0) / manual.length : 0;
  const batches = Object.entries(s.agg.batch).map(([k, v]) => [+k, v] as const).sort((a, b) => a[0] - b[0]);
  return (
    <>
      <div className="stats-row">
        <Stat label="Forges" value={fmt(s.counters.forges)} sub={`${fmt(s.counters.forges - s.counters.autoForges)} by hand · ${fmt(s.counters.autoForges)} by the Auto-Kiln`} />
        <Stat label="Crystals per forge" value={fmt1(s.counters.crystals / Math.max(1, s.counters.forges))} />
        <Stat label="Temper accuracy" value={totalT ? pct(t[0] + t[1] * 0.5, totalT, 1) : "—"} sub={`${fmt(t[0])} perfect · ${fmt(t[1])} good · ${fmt(t[2])} missed`} />
        <Stat label="Average temper" value={manual.length ? `${Math.round(avgTemper)}%` : "—"} sub={`over your last ${fmt(manual.length)} hand forges`} />
        <Stat label="Recipes tried" value={`${Object.keys(s.recipes).length} / 136`} />
        <Stat label="Wild fusions" value={fmt(s.agg.fusions)} />
        <Stat label="Copies melted" value={fmt(s.counters.melted)} />
        <Stat label="Fusions in the Inventory" value={fmt(s.counters.fused)} sub="five copies into the next variant" />
      </div>
      <div className="grid2">
        <Card title="Temper quality over time" note="Rolling average of your last 20 hand forges. Higher temper means clearer, bigger crystals.">
          {trend.length > 1 ? <LineChart series={[{ name: "Temper", color: "#eceef3", points: trend }]} xFmt={(x) => `#${Math.round(x)}`} yFmt={(y) => `${Math.round(y)}%`} /> : <div className="chart-empty">Forge by hand a few times to see a trend.</div>}
        </Card>
        <Card title="Temper results">
          <StackBar parts={[{ label: "Perfect", value: t[0], color: "#eceef3" }, { label: "Good", value: t[1], color: "#8b92a3" }, { label: "Missed", value: t[2], color: "#7a3a48" }]} />
          <h3 style={{ marginTop: 22 }}>Heat used</h3>
          <HBars rows={HEATS.map((h) => ({ label: h.name, value: s.agg.heat[h.id], color: h.color, right: `${fmt(s.agg.heat[h.id])} · ${pct(s.agg.heat[h.id], s.counters.forges, 0)}` }))} />
        </Card>
      </div>
      <div className="grid2">
        <Card title="Clarity of every crystal">
          <Columns values={s.agg.clarity} labels={s.agg.clarity.map((_, i) => `${i * 10 + 1}–${i * 10 + 10}`)} color="#a99bff" />
        </Card>
        <Card title="Size of every crystal">
          <Columns values={s.agg.carats} labels={CARAT_LABELS.map((l) => `${l} ct`)} color="#8fb8d8" />
        </Card>
      </div>
      <div className="grid2">
        <Card title="Batch sizes">
          {batches.length ? <Columns values={batches.map((b) => b[1])} labels={batches.map((b) => `×${b[0]}`)} color="#8b92a3" /> : <div className="chart-empty">No forges yet.</div>}
        </Card>
        <Card title="Trace elements used">
          <HBars rows={TRACES.map((tr) => ({ label: tr.name, value: s.agg.trace[tr.id], color: tr.color, sub: tr.id ? `${fmt(s.traceSpent[tr.id])} spent` : undefined }))} />
        </Card>
      </div>
      <div className="grid2">
        <Card title="Favourite recipes">
          {pairs.length === 0 ? <div className="chart-empty">No forges yet.</div> : (
            <HBars rows={pairs.map(([k, n]) => { const [a, b] = k.split("+").map(Number); return { label: `${ORES[a].name} + ${ORES[b].name}`, value: n, color: "#a99bff", sub: MINERALS[recipeOf(a, b)].name }; })} />
          )}
        </Card>
        <Card title="Shapes grown">
          {(() => { const g = (h: number) => (s.agg.habit[h] ?? 0) + sweptAgg(s).habit[h]; const all = crystalsGrown(s); return <HBars rows={[...HABITS].sort((a, b) => g(b.id) - g(a.id)).map((h) => ({ label: h.name, value: g(h.id), color: "#8b92a3", right: `${fmt(g(h.id))} · ${pct(g(h.id), all, 1)}` }))} />; })()}
        </Card>
      </div>
    </>
  );
}

// ---------- luck ----------
const DRY_NAMES = ["Silver or better", "Gold or better", "Rainbow", "Shiny"];
function Luck() {
  const s = useGame();
  const L = luckOf(s);
  const vp = variantProbs(L);
  const fv = s.agg.forgeVar, ev = s.agg.expVar;
  const varGot = fv.slice(1).reduce((a, b) => a + b, 0), varExp = ev.slice(1).reduce((a, b) => a + b, 0);
  // weight rarer tiers more, so the score says whether your rare rolls beat the odds
  const tierW = [0, 1, 2, 4, 8, 16];
  const tierGot = s.agg.tier.reduce((a, n, i) => a + n * tierW[i], 0), tierExp = s.agg.expTier.reduce((a, n, i) => a + n * tierW[i], 0);
  const pMat = [vp[1] + vp[2] + vp[3] + vp[5] + vp[6] + vp[7], vp[2] + vp[3] + vp[6] + vp[7], vp[3] + vp[7], vp[4] + vp[5] + vp[6] + vp[7]];
  return (
    <>
      <div className="stats-row">
        <Stat label="Variant luck" value={ratio(varGot, varExp)} sub="variants found ÷ expected, forge only" />
        <Stat label="Rarity luck" value={ratio(tierGot, tierExp)} sub="rare rolls found ÷ expected" />
        <Stat label="Silver odds" value={`1 in ${fmt(1 / vp[1])}`} sub={`×${L.variant.toFixed(2)} variant boost${s.boosts.b_lucky ? ", Lucky Charm on" : ""}`} />
        <Stat label="Gold odds" value={`1 in ${fmt(1 / vp[2])}`} />
        <Stat label="Rainbow odds" value={`1 in ${fmt(1 / vp[3])}`} />
        <Stat label="Shiny odds" value={`1 in ${fmt(1 / (vp[4] + vp[5] + vp[6] + vp[7]))}`} sub={`×${L.shiny.toFixed(2)} shiny boost`} />
      </div>
      <Card title="Variants found vs expected" note="Bars are what the forge gave you. The white tick is what you'd expect at the odds you had on each forge. Geodes and Starshine aren't counted.">
        <HBars rows={VARIANTS.filter((v) => v.id).map((v) => ({ label: v.name, value: fv[v.id], compare: ev[v.id], color: v.color, right: `${fmt(fv[v.id])} / ${ev[v.id] < 10 ? ev[v.id].toFixed(1) : fmt(ev[v.id])}`, sub: ratio(fv[v.id], ev[v.id]) }))} />
      </Card>
      <div className="grid2">
        <Card title="Rarity found vs expected" note="Expected uses each recipe's real shape and colour odds at the heat and attunement you used.">
          <HBars rows={TIERS.map((t) => ({ label: t.name, value: s.agg.tier[t.id], compare: s.agg.expTier[t.id], color: t.color, right: `${fmt(s.agg.tier[t.id])} / ${s.agg.expTier[t.id] < 10 ? s.agg.expTier[t.id].toFixed(1) : fmt(s.agg.expTier[t.id])}`, sub: ratio(s.agg.tier[t.id], s.agg.expTier[t.id]) }))} />
        </Card>
        <Card title="Droughts" note="Crystals forged since your last find of each kind, and your longest wait.">
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Kind</th><th className="r">Now</th><th className="r">Longest</th><th className="r">Average gap</th><th className="r">Chance by now</th></tr></thead>
              <tbody>{DRY_NAMES.map((n, i) => {
                const since = s.agg.since[i];
                return (
                  <tr key={n}>
                    <td>{n}</td><td className="r">{fmt(since)}</td><td className="r">{fmt(s.agg.dry[i])}</td><td className="r muted">{fmt(1 / pMat[i])}</td>
                    <td className="r" title="How likely you were to have found one in this many crystals">{pct(1 - Math.pow(1 - pMat[i], since), 1, 0)}</td>
                  </tr>
                );
              })}</tbody>
            </table>
          </div>
        </Card>
      </div>
    </>
  );
}

// ---------- shards ----------
function Economy() {
  const s = useGame();
  const [range, setRange] = useState<Range>(30);
  const inR = Object.entries(s.agg.shardsIn).sort((a, b) => b[1] - a[1]);
  const outR = Object.entries(s.agg.shardsOut).sort((a, b) => b[1] - a[1]);
  const days = rangeDays(s, range);
  const bal = Object.keys(s.agg.snap).sort().map((k) => [parseKey(k), s.agg.snap[k][1]] as [number, number]);
  const balPts = bal.length === 1 ? [[bal[0][0] - DAY, bal[0][1]] as [number, number], ...bal] : bal;
  const buys = [...s.agg.buys].reverse().slice(0, 60);
  const totIn = s.counters.shardsEarned, totOut = s.counters.shardsSpent;
  return (
    <>
      <div className="stats-row">
        <Stat label="Balance" value={fmt(s.shards)} />
        <Stat label="Earned" value={fmt(totIn)} />
        <Stat label="Spent" value={fmt(totOut)} sub={pct(totOut, totIn, 0) + " of earnings"} />
        <Stat label="Per hour played" value={fmt(totIn / Math.max(1 / 60, s.playMs / 3600_000))} />
        <Stat label="Last 7 days" value={fmt(sumDays(s, rangeDays(s, 7), 3))} sub="earned" />
        <Stat label="Purchases" value={fmt(s.agg.buys.length)} sub="upgrades, drills, layers and halls" />
      </div>
      <div className="grid2">
        <Card title="Balance over time">
          {balPts.length > 1 ? <LineChart series={[{ name: "Balance", color: "#f2c55a", points: balPts }]} xFmt={shortDate} step /> : <div className="chart-empty">Come back tomorrow to see a trend.</div>}
        </Card>
        <Card title="Earned per day" right={<RangeSeg value={range} onChange={setRange} />}>
          <Columns values={days.map((k) => dayVal(s, k, 3))} labels={days.map(dayLabel)} color="#f2c55a" highlight={days.length - 1} />
        </Card>
      </div>
      <div className="grid2">
        <Card title="Where shards came from"><HBars rows={inR.map(([k, v]) => ({ label: shardName(k), value: v, color: "#f2c55a", sub: pct(v, totIn, 1) }))} /></Card>
        <Card title="Where shards went"><HBars rows={outR.map(([k, v]) => ({ label: shardName(k), value: v, color: "#8b92a3", sub: pct(v, totOut, 1) }))} /></Card>
      </div>
      <Card title="Purchase history">
        {buys.length ? (
          <div className="table-wrap scroll-y">
            <table className="table">
              <thead><tr><th>When</th><th>Bought</th><th className="r">Level</th><th className="r">Cost</th></tr></thead>
              <tbody>{buys.map((b, i) => <tr key={i}><td className="muted">{dateTime(b[0])}</td><td>{buyName(b[1])}</td><td className="r">{b[2]}</td><td className="r"><Shard size={11} /> {fmt(b[3])}</td></tr>)}</tbody>
            </table>
          </div>
        ) : <div className="chart-empty">Nothing bought yet. Upgrades live in the Workshop.</div>}
      </Card>
    </>
  );
}

// ---------- mining ----------
function Mining() {
  const s = useGame();
  const total = s.oreMined.reduce((a, b) => a + b, 0);
  const src = s.agg.oreSrc;
  const perMin = LAYERS.slice(0, s.layers).reduce((a, L) => a + drillRate(s.drills[L.id]) * layerOres(L.id).length, 0);
  const cap = oreCap(s.up.cart);
  return (
    <>
      <div className="stats-row">
        <Stat label="Ore mined" value={fmt(total)} sub={`${fmt(s.oreSpent.reduce((a, b) => a + b, 0))} spent in the forge`} />
        <Stat label="Drill output" value={`${fmt(perMin)} / min`} sub={`${fmt(perMin * 60)} an hour across all layers`} />
        <Stat label="Rock taps" value={fmt(s.counters.taps)} />
        <Stat label="Layers open" value={`${s.layers} / ${LAYERS.length}`} />
        <Stat label="Time away" value={dur(s.counters.offlineMs)} sub="drills kept running" />
        <Stat label="Geodes cracked" value={fmt(s.counters.geodes)} sub={`${fmt(s.counters.marketBuys)} market purchases`} />
      </div>
      <div className="grid2">
        <Card title="Where your ore came from">
          <StackBar parts={[{ label: "Taps", value: src[0], color: "#eceef3" }, { label: "Drills while playing", value: src[1], color: "#8b92a3" }, { label: "Drills while away", value: src[2], color: "#4a5060" }]} />
        </Card>
        <Card title="Drills">
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Layer</th><th className="r">Level</th><th className="r">Per ore / min</th><th className="r">Ores</th></tr></thead>
              <tbody>{LAYERS.map((L) => (
                <tr key={L.id} className={L.id < s.layers ? "" : "faint"}>
                  <td><span className="row gap-s"><i className="swatch" style={{ background: L.color, width: 9, height: 9 }} />{L.name}</span></td>
                  <td className="r">{L.id < s.layers ? `${s.drills[L.id]} / ${DRILL_MAX}` : "Closed"}</td>
                  <td className="r">{L.id < s.layers ? fmt1(drillRate(s.drills[L.id])) : "—"}</td>
                  <td className="r">{layerOres(L.id).length}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        </Card>
      </div>
      <Card title="Every ore" note={`Storage holds ${fmt(cap)} of each ore.`}>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Ore</th><th className="r">In stock</th><th>Storage</th><th className="r">Mined</th><th className="r">Spent</th></tr></thead>
            <tbody>{ORES.filter((o) => o.layer < s.layers || s.oreMined[o.id] > 0).map((o) => (
              <tr key={o.id}>
                <td><span className="row gap-s"><i className="ore-dot" style={{ background: o.color, width: 9, height: 9 }} />{o.name}</span></td>
                <td className="r">{fmt(s.ores[o.id])}</td>
                <td style={{ minWidth: 90 }}><Progress value={s.ores[o.id]} max={cap} color={o.color} /></td>
                <td className="r">{fmt(s.oreMined[o.id])}</td>
                <td className="r">{fmt(s.oreSpent[o.id])}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </Card>
    </>
  );
}

// ---------- time ----------
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
function Time() {
  const s = useGame();
  const [range, setRange] = useState<Range>(30);
  const grid = Array.from({ length: 7 }, (_, d) => s.agg.hourWeek.slice(d * 24, d * 24 + 24));
  const byDay = grid.map((r) => r.reduce((a, b) => a + b, 0));
  const byHour = Array.from({ length: 24 }, (_, h) => grid.reduce((a, r) => a + r[h], 0));
  const sessions = [...s.sessions].reverse().slice(0, 30);
  const lens = s.sessions.map((x) => x.end - x.start);
  const playedDays = Object.values(s.agg.days).filter((v) => v[0] > 0 || (v[5] ?? 0) > 60_000).length;
  const days = rangeDays(s, range);
  const allDays = Object.keys(s.agg.days).sort().reverse().slice(0, 60);
  const today = dayKey();
  return (
    <>
      <div className="stats-row">
        <Stat label="Play time" value={dur(s.playMs)} sub={`today ${dur(dayVal(s, today, 5))}`} />
        <Stat label="Days played" value={fmt(playedDays)} sub={`since ${dateStr(s.created)}`} />
        <Stat label="Sessions" value={fmt(s.sessions.length)} sub="most recent 120 kept" />
        <Stat label="Average session" value={dur(lens.length ? lens.reduce((a, b) => a + b, 0) / lens.length : 0)} />
        <Stat label="Favourite day" value={byDay.some(Boolean) ? WEEKDAYS[byDay.indexOf(Math.max(...byDay))] : "—"} />
        <Stat label="Favourite hour" value={byHour.some(Boolean) ? `${byHour.indexOf(Math.max(...byHour))}:00` : "—"} />
      </div>
      <Card title="Time played per day" right={<RangeSeg value={range} onChange={setRange} />}>
        <Columns values={days.map((k) => dayVal(s, k, 5) / 60_000)} labels={days.map(dayLabel)} color="#a99bff" highlight={days.length - 1} fmtV={(v) => dur(v * 60_000)} />
      </Card>
      <Card title="When you forge" note="Crystals grown by weekday and hour.">
        <Heatmap grid={grid} rowLabels={WEEKDAYS} colLabels={Array.from({ length: 24 }, (_, i) => String(i))} color="169,155,255" />
      </Card>
      <div className="grid2">
        <Card title="By weekday"><Columns values={byDay} labels={WEEKDAYS} color="#8b92a3" /></Card>
        <Card title="By hour"><Columns values={byHour} labels={byHour.map((_, h) => String(h))} color="#8b92a3" /></Card>
      </div>
      <div className="grid2">
        <Card title="Recent sessions">
          <div className="table-wrap scroll-y">
            <table className="table">
              <thead><tr><th>Started</th><th className="r">Length</th><th className="r">Forges</th><th className="r">New</th><th className="r">Shards</th></tr></thead>
              <tbody>{sessions.map((x, i) => <tr key={i}><td>{dateTime(x.start)}</td><td className="r">{dur(x.end - x.start)}</td><td className="r">{fmt(x.forges)}</td><td className="r">{fmt(x.newEntries)}</td><td className="r">{fmt(x.shards)}</td></tr>)}</tbody>
            </table>
          </div>
        </Card>
        <Card title="By day">
          <div className="table-wrap scroll-y">
            <table className="table">
              <thead><tr><th>Day</th><th className="r">Played</th><th className="r">Crystals</th><th className="r">New</th><th className="r">Variants</th><th className="r">Shards</th></tr></thead>
              <tbody>{allDays.map((k) => { const v = s.agg.days[k]; return <tr key={k}><td>{WDAY_F.format(parseKey(k))}</td><td className="r">{dur(v[5] ?? 0)}</td><td className="r">{fmt(v[1])}</td><td className="r">{fmt(v[2])}</td><td className="r">{fmt(v[4] ?? 0)}</td><td className="r">{fmt(v[3])}</td></tr>; })}</tbody>
            </table>
          </div>
        </Card>
      </div>
    </>
  );
}

// ---------- find log ----------
function FindLog() {
  const s = useGame();
  const ui = useUI();
  const [only, setOnly] = useState<"all" | "new" | "variants" | "mutated" | "other">("all");
  const [tier, setTier] = useState(-1);
  const [q, setQ] = useState("");
  const [limit, setLimit] = useState(200);
  const all = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return [...s.log].reverse().filter((f) => {
      if (only === "new" && f[6] !== 0) return false;
      if (only === "variants" && !f[2]) return false;
      if (only === "mutated" && !(f[9] != null && f[9] >= 0)) return false;
      if (only === "other" && !(f[8] < 0)) return false;
      const c = crystal(f[1]);
      if (tier >= 0 && c.tier !== tier) return false;
      if (ql && !c.name.toLowerCase().includes(ql) && !c.no.toLowerCase().includes(ql)) return false;
      return true;
    });
  }, [s.log.length, s.counters.crystals, only, tier, q]);
  const rows = all.slice(0, limit);
  const exportLog = () => {
    const out: unknown[][] = [["time", "no", "crystal", "rarity", "variant", "mutation", "carats", "clarity", "source", "result"]];
    for (const f of [...s.log].reverse()) {
      const c = crystal(f[1]);
      out.push([new Date(f[0]).toISOString(), c.no, c.name, TIERS[c.tier].name, VARIANTS[f[2]].name, f[9] != null && f[9] >= 0 ? MUTATIONS[f[9]].name : "", (f[4] / 100).toFixed(2), f[3], sourceOf(f[8], HEATS[f[7]]?.name ?? ""), OUTCOME[f[6]]]);
    }
    download("crystal-forge-finds.csv", csv(out));
  };
  return (
    <div className="card">
      <div className="card-head wrap gap-s">
        <h3>{fmt(all.length)} of the last {fmt(s.log.length)} crystals</h3>
        <button className="btn sm" onClick={exportLog} disabled={!s.log.length}>Export CSV</button>
      </div>
      <div className="row gap-s wrap" style={{ marginBottom: 12 }}>
        <input className="input" placeholder="Search name or CF number" value={q} onChange={(e) => setQ(e.target.value)} style={{ flex: "1 1 200px" }} />
        <select className="input" value={tier} onChange={(e) => setTier(+e.target.value)} style={{ flex: "0 0 auto", width: "auto" }}>
          <option value={-1}>Any rarity</option>
          {TIERS.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
        <Seg value={only} onChange={setOnly} options={[{ id: "all", label: "All" }, { id: "new", label: "New" }, { id: "variants", label: "Variants" }, { id: "mutated", label: "Mutated" }, { id: "other", label: "Not forged" }]} />
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>When</th><th>Crystal</th><th>Rarity</th><th>Variant</th><th>Mutation</th><th className="r">Size</th><th className="r">Clarity</th><th>Source</th><th>Result</th></tr></thead>
          <tbody>
            {rows.map((f, i) => {
              const c = crystal(f[1]);
              return (
                <tr key={i} style={{ cursor: "var(--cur-ptr, pointer)" }} onClick={() => ui.inspect(f[1], f[2])}>
                  <td className="muted nowrap">{dateTime(f[0])}</td>
                  <td><span className="row gap-s"><i className="swatch" style={{ background: c.tint.hex, width: 9, height: 9 }} />{c.name}</span></td>
                  <td><TierBadge tier={c.tier} /></td>
                  <td>{f[2] ? <VariantTag v={f[2]} /> : <span className="faint">—</span>}</td>
                  <td>{f[9] != null && f[9] >= 0 ? <MutTag mut={f[9]} /> : <span className="faint">—</span>}</td>
                  <td className="r">{carats(f[4])}</td>
                  <td className="r">{f[3]}</td>
                  <td className="muted">{SOURCE_NAMES[f[8]] ?? HEATS[f[7]]?.name ?? "—"}</td>
                  <td className={f[6] === 0 ? "" : "muted"}>{OUTCOME[f[6]]}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!rows.length && <div className="chart-empty">Nothing matches.</div>}
      </div>
      {all.length > limit && <button className="btn block" style={{ marginTop: 12 }} onClick={() => setLimit(limit + 400)}>Show more ({fmt(all.length - limit)} left)</button>}
    </div>
  );
}

function AllMines() {
  const s = useGame();
  const sums = mineSummaries(s);
  const tot = sums.reduce((a, m) => ({ codex: a.codex + m.forms, minerals: a.minerals + m.minerals, crystals: a.crystals + m.crystals, ore: a.ore + m.ore }), { codex: 0, minerals: 0, crystals: 0, ore: 0 });
  return (
    <>
      <div className="stats-row">
        <Stat label="Forms in all Codexes" value={fmt(tot.codex)} sub={`of ${fmt(ALL_FORMS * WORLDS.length)}`} />
        <Stat label="Minerals found" value={fmt(tot.minerals)} sub={`of ${fmt(250 * WORLDS.length)}`} />
        <Stat label="Crystals grown" value={fmt(tot.crystals)} />
        <Stat label="Mines open" value={`${sums.filter((m) => m.open).length} / ${WORLDS.length}`} />
      </div>
      {REALMS.map((rm) => (
      <div key={rm.id}>
      <div className="mine-realm-h" style={{ ["--c" as string]: rm.color, marginTop: 18 }}><b>World {rm.id + 1}: {rm.name}</b><span className="small faint">{rm.how}</span></div>
      <div className="all-mines" style={{ marginTop: 8 }}>
        {rm.mines.map((i) => sums[i]).map((m) => {
          const w = WORLDS[m.world];
          return (
            <div key={m.world} className="card" style={{ ["--c" as string]: w.color }}>
              <div className="row between"><b>{w.name}</b>{m.world === WORLD_META.id && <span className="small faint">You are here</span>}</div>
              {m.open ? (
                <dl>
                  <dt>Codex</dt><dd>{fmt(m.forms)} <span className="faint">({pct(m.forms, ALL_FORMS, 4)})</span></dd>
                  <dt>Minerals</dt><dd>{m.minerals} / 250</dd>
                  <dt>Mutations found</dt><dd>{m.mutations} / 50</dd>
                  <dt>Seeds found</dt><dd>{m.seeds} / 50</dd>
                  <dt>Crystals grown</dt><dd>{fmt(m.crystals)}</dd>
                  <dt>Forges</dt><dd>{fmt(m.forges)}</dd>
                  <dt>Ore mined</dt><dd>{fmt(m.ore)}</dd>
                  <dt>Layers open</dt><dd>{m.layers} / 6</dd>
                </dl>
              ) : <p className="small muted" style={{ marginBottom: 0 }}>{w.realm === 0 ? <>Locked. Opens at rank {w.rank} for {fmt(w.cost)} shards, from the mine menu at the top.</> : <>Locked. {openBlock(s, w.id)}</>}</p>}
            </div>
          );
        })}
      </div>
      </div>
      ))}
      <CompareMines />
    </>
  );
}

/** Side-by-side numbers for every mine. Rarity uses the same rules in every mine, so it can be worked out from any mine's ids. */
function CompareMines() {
  const s = useGame();
  const slowCmp = useSlowKey(store.rev, 3000);
  const rows = useMemo(() => WORLDS.map((w) => {
    const d = (w.id === WORLD_META.id ? s : s.worlds?.[w.id]) as Partial<SaveData> | undefined;
    const own = d?.own ?? {};
    const vars = [0, 0, 0, 0, 0, 0, 0, 0], tiers = [0, 0, 0, 0, 0, 0];
    let codex = 0;
    const x = (d?.x ?? {}) as Partial<SaveData["x"]>;
    const swM = new Set(Object.keys(x.swept ?? {}).map(Number).filter((m) => x.swept![m].includes(0)));
    const normalIn: Record<number, number> = {};
    for (const k in own) {
      const m = own[+k];
      if (!m) continue;
      for (let v = 0; v < 8; v++) if (m & (1 << v)) vars[v]++;
      const mi = Math.floor(+k / PER_MINERAL);
      if (swM.has(mi)) { if (m & 1) normalIn[mi] = (normalIn[mi] ?? 0) + 1; continue; }
      codex++;
      tiers[tierOfId(+k)]++;
    }
    for (const mi of swM) {
      codex += PER_MINERAL;
      vars[0] += PER_MINERAL - (normalIn[mi] ?? 0);
      mineralTiers(mi).forEach((n, t) => (tiers[t] += n));
    }
    return {
      w, open: w.id === 0 || (s.opened ?? [0]).includes(w.id), codex, vars, tiers,
      minerals: Object.keys(d?.minerals ?? {}).length, crystals: (d?.counters?.crystals ?? 0) + sweptIn(x.swept).crystals, forges: d?.counters?.forges ?? 0,
      shiny: d?.counters?.shiny ?? 0, mutTotal: Object.values(x.mut ?? {}).reduce((a, b) => a + b, 0) + sweptIn(x.swept).mutated, mutKinds: Object.keys(x.mutFirst ?? {}).length,
      seeds: Object.keys(x.seedFirst ?? {}).length, gems: (x.gems ?? []).length, ore: (d?.oreMined ?? []).reduce((a, b) => a + b, 0), layers: d?.layers ?? 0,
      melted: d?.counters?.melted ?? 0, taps: d?.counters?.taps ?? 0,
      bosses: s.x.bossWins?.[w.id] ?? 0, quests: x.quests?.done ?? 0, chests: x.quests?.chests ?? 0, sets: Object.keys(d?.sets ?? {}).length,
      commissions: d?.counters?.commissions ?? 0, achs: Object.keys(d?.ach ?? {}).length,
    };
  }), [slowCmp]); // eslint-disable-line react-hooks/exhaustive-deps
  const best = (vals: number[]) => Math.max(...vals);
  const line = (label: ReactNode, get: (r: (typeof rows)[number]) => number, color?: string) => {
    const vals = rows.map(get);
    const top = best(vals);
    return (
      <tr key={String(label)}>
        <th scope="row"><span className="row gap-s">{color && <i className="vdot" style={{ background: color }} />}{label}</span></th>
        {rows.map((r, i) => <td key={r.w.id} className={`r ${vals[i] === top && top > 0 ? "cmp-top" : ""} ${r.open ? "" : "faint"}`}>{r.open ? fmt(vals[i]) : "—"}</td>)}
      </tr>
    );
  };
  return (
    <Card title="Compare mines" note="The highest number in each row is highlighted.">
      <div className="table-wrap cmp-wrap">
        <table className="table cmp">
          <thead><tr><th />{rows.map((r) => <th key={r.w.id} className="r"><span className="cmp-h" style={{ ["--c" as string]: r.w.color }}>{r.w.short}</span></th>)}</tr></thead>
          <tbody>
            <tr className="cmp-sec"><td colSpan={5}>Collection</td></tr>
            {line("Codex entries", (r) => r.codex)}
            {line("Minerals", (r) => r.minerals)}
            {line("Mutation kinds", (r) => r.mutKinds)}
            {line("Seeds found", (r) => r.seeds)}
            <tr className="cmp-sec"><td colSpan={5}>Variants in the Codex</td></tr>
            {VARIANTS.map((v) => line(v.name, (r) => r.vars[v.id], v.color))}
            <tr className="cmp-sec"><td colSpan={5}>Rarity in the Codex</td></tr>
            {TIERS.map((t) => line(t.name, (r) => r.tiers[t.id], t.color))}
            <tr className="cmp-sec"><td colSpan={5}>Activity</td></tr>
            {line("Crystals grown", (r) => r.crystals)}
            {line("Forges", (r) => r.forges)}
            {line("Shiny found", (r) => r.shiny)}
            {line("Mutated crystals", (r) => r.mutTotal)}
            {line("Gems held", (r) => r.gems)}
            {line("Crystals melted", (r) => r.melted)}
            {line("Ore mined", (r) => r.ore)}
            {line("Taps", (r) => r.taps)}
            {line("Layers open", (r) => r.layers)}
            <tr className="cmp-sec"><td colSpan={5}>Goals</td></tr>
            {line("Bosses beaten", (r) => r.bosses)}
            {line("Quests done", (r) => r.quests)}
            {line("Quest chests", (r) => r.chests)}
            {line("Sets claimed", (r) => r.sets)}
            {line("Commissions", (r) => r.commissions)}
            {line("Achievements", (r) => r.achs)}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
