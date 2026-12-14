// The statistics centre: everything the game logs, broken down every useful way.
import { Ico, Glyph } from "./icons";
import { useMemo, useState } from "react";
import { ARCHETYPES, ARCH_BY_ID, CODEX, CODEX_BY_ID, STARS, STAR_BY_ID, TIERS, TRAITS, TRAIT_BY_ID, VARIANTS, VARIANT_ENTRIES } from "../gen/catalog";
import { INDEX_STEPS, indexCount, indexLuck, luckOf, rankLuck, rankOf, variantChances, ITEM_BY_ID } from "../game/defs";
import {
  detectPlanets, detectTraits, getGalaxies, getPlanet, getPlanets, getSystem, getSystems, planetCode, rarityOf, type PlanetDef,
} from "../gen/universe";
import { UPGRADES, UP_BY_ID } from "../game/economy";
import { codexCount, galaxyScanned, gearOf, maskTraits, useGame, worldName } from "../game/store";
import type { SaveData } from "../game/types";
import { HALL_TIERS } from "../game/museum";
import { ACHIEVEMENTS } from "../game/economy";
import { BADGES, COLLECTION_TOTALS, PLANET_COMBOS_PER, VM_PER, colStats, comboTotals } from "../game/collect";
import { MINI_TOTAL, SEEDS } from "../gen/collect";
import { STRAINS } from "../gen/catalog";
import { Columns, HBars, Heatmap, LineChart, StackBar } from "./charts";
import { Seg, Stat, TierBadge, dateStr, dateTime, dur, fmt, fmt1, pct } from "./common";
import { AllTotals, CatDetail, StatPopupHost } from "./StatsMore";
import { Possible } from "./StatsPossible";
import { EverythingStats } from "./StatsEverything";
import { PageHead } from "./CodexHub";
import { ALL_FORMS, codexIndex } from "./CodexHub";

type Tab = "everything" | "journal" | "totals" | "possible" | "overview" | "discoveries" | "variants" | "scanning" | "economy" | "galaxies" | "worlds" | "time" | "luck";

const DAY = 86400000;
const dayStart = (t: number) => {
  const d = new Date(t);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
};
const shortDate = (t: number) => new Date(t).toLocaleDateString(undefined, { day: "numeric", month: "short" });

const SOURCE_NAMES: Record<string, string> = {
  dup: "Converted duplicates", new: "First discoveries", mastery: "Mastery rewards", contract: "Daily contracts", bounty: "Weekly bounties", survey: "Survey data",
  find: "New variants", recycle: "Recycled copies", rank: "Rank-ups", crate: "Caches", daily: "Daily rewards", set: "Collection sets", index: "Variant index",
  outpost: "Outposts", terraform: "Terraforming", wormhole: "Wormhole runs", sky: "Sky events", rival: "Rival race", cards: "Card duplicates",
  build: "Outposts built", crew: "Crew hired and trained", pack: "Card packs", look: "Ship paint",
};

function computeStats(s: SaveData) {
  const pc = new Map<string, PlanetDef>();
  const P = (pid: string) => {
    let p = pc.get(pid);
    if (!p) {
      p = getPlanet(s.seed, pid)!;
      pc.set(pid, p);
    }
    return p;
  };
  const finds = s.log.finds.filter((f) => f[5] !== 3);
  const scans = s.log.scans;
  const dust = s.log.dust;

  // ---- overview ----
  const earned = dust.filter((d) => d[1] > 0).reduce((a, d) => a + d[1], 0);
  const spent = -dust.filter((d) => d[1] < 0).reduce((a, d) => a + d[1], 0);
  const systems = Object.keys(s.scanned).length;
  const days = new Set([...scans.map((x) => dayStart(x[0])), ...s.sessions.map((x) => dayStart(x.start))]);
  const daySorted = [...days].sort((a, b) => a - b);
  let longest = 0, run = 0, prev = -Infinity;
  for (const d of daySorted) {
    run = d - prev <= DAY * 1.5 ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = d;
  }
  let current = 0;
  for (let d = dayStart(Date.now()); days.has(d); d = dayStart(d - DAY / 2)) current++;
  const emptySystems = Object.values(s.scanned).filter((r) => Object.keys(r.seen).length === 0).length;

  // ---- cumulative timelines ----
  const cumPlanets: [number, number][] = [];
  const cumCodex: [number, number][] = [];
  const seenCodex = new Set<string>();
  finds.forEach((f, i) => {
    cumPlanets.push([f[0], i + 1]);
    if (!seenCodex.has(f[2])) {
      seenCodex.add(f[2]);
      cumCodex.push([f[0], seenCodex.size]);
    }
  });
  if (cumCodex.length) cumCodex.push([finds[finds.length - 1][0], seenCodex.size]);
  const balance: [number, number][] = [];
  let bal = 0;
  for (const d of dust) {
    bal += d[1];
    balance.push([d[0], bal]);
  }

  // ---- per-day ----
  const today = dayStart(Date.now());
  const perDay = (arr: number[], n: number) => {
    const out = new Array(n).fill(0);
    for (const t of arr) {
      const k = Math.round((today - dayStart(t)) / DAY);
      if (k >= 0 && k < n) out[n - 1 - k]++;
    }
    return out;
  };
  const dayLabels = (n: number) => Array.from({ length: n }, (_, i) => shortDate(today - (n - 1 - i) * DAY));

  // ---- discoveries ----
  const byTier = [0, 0, 0, 0, 0, 0];
  const byArch = new Map<string, { n: number; g: number; best: number; bestG: number }>();
  const byStar = new Map<string, number>();
  const byTrait = new Map<string, number>();
  const gradeBins = new Array(10).fill(0);
  const outcomes = [0, 0, 0];
  for (const f of finds) {
    byTier[f[3]]++;
    const p = P(f[1]);
    const a = byArch.get(p.archetype) ?? { n: 0, g: 0, best: 0, bestG: 0 };
    a.n++;
    a.g += f[4];
    a.best = Math.max(a.best, f[3]);
    a.bestG = Math.max(a.bestG, f[4]);
    byArch.set(p.archetype, a);
    const sys = getSystem(s.seed, p.g, p.s)!;
    byStar.set(sys.star, (byStar.get(sys.star) ?? 0) + 1);
    for (const t of maskTraits(f[7])) byTrait.set(t, (byTrait.get(t) ?? 0) + 1);
    gradeBins[Math.min(9, Math.floor((f[4] - 1) / 10))]++;
    outcomes[f[5]]++;
  }
  const firsts: { t: number; id: string; tier: number }[] = [];
  const firstSeen = new Set<string>();
  for (const f of s.log.finds) {
    if (!firstSeen.has(f[2])) {
      firstSeen.add(f[2]);
      firsts.push({ t: f[0], id: f[2], tier: f[3] });
    }
  }
  const topGrades = [...finds].sort((a, b) => b[4] - a[4] || b[3] - a[3]).slice(0, 10);
  const rarest = [...finds].sort((a, b) => b[3] - a[3] || b[4] - a[4]).slice(0, 10);

  // ---- scanning ----
  const modeCounts = [0, 0, 0, 0];
  const perScanPlanets = new Array(10).fill(0);
  const accTrend: [number, number][] = [];
  const rolling: [number, number][] = [];
  let durSum = 0, durN = 0, fastestPerfect = Infinity;
  const window: number[] = [];
  scans.forEach((x, i) => {
    modeCounts[x[7]]++;
    if (x[7] !== 2) perScanPlanets[Math.min(9, x[3])]++;
    if (x[7] === 0 && x[4] + x[5] + x[6] > 0) {
      const acc = ((x[4] + x[5] * 0.6) / (x[4] + x[5] + x[6])) * 100;
      accTrend.push([i, acc]);
      window.push(acc);
      if (window.length > 10) window.shift();
      rolling.push([i, window.reduce((a, b) => a + b, 0) / window.length]);
      durSum += x[8];
      durN++;
      if (x[6] === 0 && x[4] > 0 && x[5] === 0) fastestPerfect = Math.min(fastestPerfect, x[8]);
    }
  });
  const sysTotals = Object.entries(s.scanned).map(([k, r]) => {
    const [g, si] = k.split("-").map(Number);
    const sys = getSystem(s.seed, g, si)!;
    const ps = getPlanets(s.seed, sys).filter((p) => r.seen[p.p] !== undefined);
    const score = ps.reduce((a, p) => a + Math.pow(3, rarityOf(p, maskTraits(r.seen[p.p]))), 0);
    return { k, sys, n: ps.length, score, best: r.best };
  });
  const bestSystems = [...sysTotals].sort((a, b) => b.score - a.score).slice(0, 6);

  // ---- economy ----
  const bySource = new Map<string, number>();
  const bySpend = new Map<string, number>();
  let biggest = 0;
  for (const d of dust) {
    if (d[1] > 0) {
      bySource.set(d[2], (bySource.get(d[2]) ?? 0) + d[1]);
      biggest = Math.max(biggest, d[1]);
    } else if (d[1] < 0) {
      const key = d[2].startsWith("up:") ? UP_BY_ID[d[2].slice(3) as keyof typeof UP_BY_ID]?.name ?? d[2] : d[2].startsWith("tech:") ? "Tech tree" : d[2].startsWith("hunt:") ? "Codex hunts" : d[2];
      bySpend.set(key, (bySpend.get(key) ?? 0) - d[1]);
    }
  }
  const upgradeLog = dust.filter((d) => d[2].startsWith("up:")).map((d) => ({ t: d[0], id: d[2].slice(3), cost: -d[1] }));
  const levelAt = new Map<string, number>();
  const upgradeTimeline = upgradeLog.map((u) => {
    const l = (levelAt.get(u.id) ?? 0) + 1;
    levelAt.set(u.id, l);
    return { ...u, level: l };
  });
  const fragEarned = [0, 0, 0, 0, 0, 0];
  for (const f of finds) if (f[5] === 2) fragEarned[f[3]]++;
  // (counts duplicates converted per rarity; fragments drop from a share of them)
  const trades = dust.filter((d) => d[2].startsWith("trade:")).length;

  // ---- galaxies ----
  const gals = getGalaxies(s.seed);
  const galRows = s.unlocked.map((gi) => {
    const g = gals[gi];
    const fs = finds.filter((f) => f[1].startsWith(`${gi}-`));
    const n = galaxyScanned(s, gi);
    return {
      g, n, planets: fs.length, entries: new Set(fs.map((f) => f[2])).size,
      best: fs.reduce((b, f) => Math.max(b, f[3]), -1),
      avgGrade: fs.length ? fs.reduce((a, f) => a + f[4], 0) / fs.length : 0,
      rarePlus: fs.filter((f) => f[3] >= 2).length,
    };
  });
  const starScanned = new Map<string, number>();
  const starPop = new Map<string, number>();
  for (const gi of s.unlocked) {
    for (const sys of getSystems(s.seed, gals[gi])) {
      starPop.set(sys.star, (starPop.get(sys.star) ?? 0) + 1);
      if (s.scanned[`${gi}-${sys.s}`]) starScanned.set(sys.star, (starScanned.get(sys.star) ?? 0) + 1);
    }
  }
  const popTotal = [...starPop.values()].reduce((a, b) => a + b, 0);

  // ---- physical records ----
  const kept = finds.map((f) => P(f[1]));
  const uniq = [...new Map(kept.map((p) => [p.id, p])).values()];
  const rec = (label: string, fn: (p: PlanetDef) => number, show: (p: PlanetDef) => string, max = true) => {
    if (!uniq.length) return null;
    const p = uniq.reduce((b, x) => ((max ? fn(x) > fn(b) : fn(x) < fn(b)) ? x : b));
    return { label, p, value: show(p) };
  };
  const records = [
    rec("Largest", (p) => p.radius, (p) => `${fmt1(p.radius)} R⊕`),
    rec("Smallest", (p) => p.radius, (p) => `${fmt1(p.radius)} R⊕`, false),
    rec("Heaviest", (p) => p.mass, (p) => `${fmt(p.mass)} M⊕`),
    rec("Hottest", (p) => p.temp, (p) => `${p.temp} K`),
    rec("Coldest", (p) => p.temp, (p) => `${p.temp} K`, false),
    rec("Most moons", (p) => p.moons.length, (p) => `${p.moons.length}`),
    rec("Strongest gravity", (p) => p.mass / p.radius ** 2, (p) => `${fmt1(p.mass / p.radius ** 2)} g`),
    rec("Weakest gravity", (p) => p.mass / p.radius ** 2, (p) => `${fmt1(p.mass / p.radius ** 2)} g`, false),
    rec("Longest year", (p) => p.period, (p) => (p.period > 1000 ? `${fmt1(p.period / 365.25)} yr` : `${fmt1(p.period)} d`)),
    rec("Shortest year", (p) => p.period, (p) => (p.period < 2 ? `${fmt1(p.period * 24)} h` : `${fmt1(p.period)} d`), false),
    rec("Longest day", (p) => p.day, (p) => `${fmt1(p.day)} h`),
    rec("Shortest day", (p) => p.day, (p) => `${fmt1(p.day)} h`, false),
    rec("Widest orbit", (p) => p.orbit, (p) => `${fmt1(p.orbit)} AU`),
    rec("Tightest orbit", (p) => p.orbit, (p) => `${p.orbit.toFixed(3)} AU`, false),
    rec("Most tilted", (p) => Math.abs(p.tilt), (p) => `${Math.round((Math.abs(p.tilt) * 180) / Math.PI)}°`),
  ].filter(Boolean) as { label: string; p: PlanetDef; value: string }[];
  const tempBins = [0, 100, 200, 250, 300, 400, 600, 900, 1300, Infinity];
  const tempHist = new Array(tempBins.length - 1).fill(0);
  const radBins = [0, 0.5, 1, 1.5, 2, 4, 6, 9, Infinity];
  const radHist = new Array(radBins.length - 1).fill(0);
  const moonHist = new Array(7).fill(0);
  let ringed = 0;
  const atm = new Map<string, number>();
  for (const p of uniq) {
    tempHist[tempBins.findIndex((b, i) => p.temp >= b && p.temp < tempBins[i + 1])]++;
    radHist[radBins.findIndex((b, i) => p.radius >= b && p.radius < radBins[i + 1])]++;
    moonHist[Math.min(6, p.moons.length)]++;
    if (p.rings) ringed++;
    atm.set(p.atmosphere, (atm.get(p.atmosphere) ?? 0) + 1);
  }

  // ---- time ----
  const heat = Array.from({ length: 7 }, () => new Array(24).fill(0));
  const hours = new Array(24).fill(0);
  for (const x of scans) {
    const d = new Date(x[0]);
    heat[(d.getDay() + 6) % 7][d.getHours()]++;
    hours[d.getHours()]++;
  }

  // ---- luck ----
  const gear = gearOf(s);
  const expected = [0, 0, 0, 0, 0, 0];
  let expectedPrism = 0, expectedAnom = 0;
  const findsPerGal = new Map<number, number>();
  for (const f of finds) {
    const g = Number(f[1].split("-")[0]);
    findsPerGal.set(g, (findsPerGal.get(g) ?? 0) + 1);
  }
  for (const [gi, n] of findsPerGal) {
    const dist = [0, 0, 0, 0, 0, 0];
    let tot = 0, prism = 0, anom = 0;
    for (const sys of getSystems(s.seed, gals[gi])) {
      for (const p of detectPlanets(getPlanets(s.seed, sys), gear)) {
        const tr = detectTraits(p, gear, 0.6);
        dist[rarityOf(p, tr)]++;
        tot++;
        if (tr.some((t) => TRAIT_BY_ID[t].anomaly)) anom++;
      }
    }
    if (!tot) continue;
    for (let t = 0; t < 6; t++) expected[t] += (dist[t] / tot) * n;
    void prism;
    expectedAnom += (anom / tot) * n;
  }
  const actualAnom = finds.filter((f) => maskTraits(f[7]).some((t) => TRAIT_BY_ID[t].anomaly)).length;
  const rarePlusA = byTier.slice(2).reduce((a, b) => a + b, 0);
  const rarePlusE = expected.slice(2).reduce((a, b) => a + b, 0);

  return {
    earned, spent, systems, days: days.size, longest, current, emptySystems, cumPlanets, cumCodex, balance, perDay, dayLabels,
    finds, byTier, byArch, byStar, byTrait, gradeBins, outcomes, firsts, topGrades, rarest, P,
    modeCounts, perScanPlanets, accTrend, rolling, avgDur: durN ? durSum / durN : 0, fastestPerfect, bestSystems,
    bySource, bySpend, biggest, upgradeTimeline, fragEarned, trades,
    galRows, starScanned, starPop, popTotal, records, tempHist, tempBins, radHist, radBins, moonHist, ringed, atm, uniq,
    heat, hours, expected, expectedPrism, expectedAnom, actualAnom, rarePlusA, rarePlusE,
  };
}

export function Stats({ onInspect, onNav }: { onInspect: (pid: string, v?: number) => void; onNav?: (t: string, sub?: string) => void }) {
  const s = useGame();
  const [tab, setTab] = useState<Tab>("everything");
  const st = useMemo(() => computeStats(s), [s.log.finds.length, s.log.scans.length, s.log.dust.length, s.unlocked.length, s.up.scanner, s.up.deep, Math.floor(s.playMs / 60000)]);
  const dx = (t: number) => shortDate(t);
  const tot = st.finds.length;
  const locks = s.counters.perfect + s.counters.good + s.counters.miss;
  return (
    <div className="page stats-page">
      <PageHead icon="chart" color="#8fb8ff" title="Stats" sub={<>Everything your ship has recorded since {dateStr(s.created)}.</>}>
        <button className="btn sm" onClick={() => exportCsv(s)}>Export CSV</button>
      </PageHead>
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
      {tab === "everything" && <EverythingStats />}
      {tab === "journal" && <Discoveries onInspect={onInspect} onNav={onNav} />}
      {tab === "totals" && <AllTotals s={s} sourceNames={SOURCE_NAMES} />}
      {tab === "possible" && <Possible s={s} />}
      <StatPopupHost />

      {tab === "overview" && (
        <>
          <div className="stats-row">
            <TapStat go={() => setTab("possible")} label="Codex" value={fmt(codexIndex(s).found + codexIndex(s).mutated)} sub={`${pct(codexIndex(s).found + codexIndex(s).mutated, ALL_FORMS, 2)} of ${fmt(ALL_FORMS)} forms`} c="#a99bff" />
            <TapStat go={() => setTab("journal")} label="Entries" value={`${codexCount(s)} / ${CODEX.length}`} sub={pct(codexCount(s), CODEX.length, 1)} c="#7cf7c8" />
            <TapStat go={() => setTab("everything")} label="Planets catalogued" value={fmt(tot)} sub={`${fmt1(tot / Math.max(1, st.systems))} per system`} />
            <TapStat go={() => setTab("galaxies")} label="Systems charted" value={fmt(st.systems)} sub={`${st.emptySystems} with no planets`} />
            <TapStat go={() => setTab("discoveries")} label="New-entry rate" value={pct(st.finds.filter((f) => f[5] === 0).length, tot, 1)} sub="of planets were new to the Codex" />
            <TapStat go={() => setTab("time")} label="Play time" value={dur(s.playMs)} sub={`${s.sessions.length} sessions · avg ${dur(s.playMs / Math.max(1, s.sessions.length))}`} />
            <TapStat go={() => setTab("economy")} label="Stardust earned" value={fmt(st.earned)} sub={`${fmt(Math.abs(st.spent))} spent · ${fmt(s.stardust)} banked`} c="#ffd36b" />
            <TapStat go={() => setTab("economy")} label="Stardust per hour" value={s.playMs > 5 * 60000 ? fmt(st.earned / (s.playMs / 3600000)) : "—"} sub={s.playMs > 5 * 60000 ? "while playing" : "after 5 minutes of play"} c="#ffd36b" />
            <TapStat go={() => setTab("scanning")} label="Perfect locks" value={pct(s.counters.perfect, locks, 1)} sub={`${fmt(s.counters.perfect)} of ${fmt(locks)} · best streak ${s.counters.bestStreak}`} />
            <TapStat go={() => setTab("discoveries")} label="Rare or better" value={fmt(st.rarePlusA)} sub={pct(st.rarePlusA, tot, 1) + " of finds"} c={TIERS[2].color} />
            <TapStat go={() => setTab("variants")} label="Variant finds" value={fmt(s.counters.vfinds.slice(1).reduce((a, b) => a + b, 0))} sub={`${s.counters.vfinds.slice(4).reduce((a, b) => a + b, 0)} shiny`} c="#ff7ae0" />
            <TapStat go={() => setTab("everything")} label="Charter rank" value={rankOf(s.xp).rank} sub={`${fmt(s.xp)} XP`} c="#b9a6ff" />
            <TapStat go={() => setTab("time")} label="Days played" value={st.days} sub={`streak ${st.current} · longest ${st.longest}`} />
            <TapStat go={() => setTab("galaxies")} label="Galaxies open" value={`${s.unlocked.length}/12`} sub={`${s.counters.warps} warps`} />
            <TapStat go={() => setTab("totals")} label="Achievements" value={Object.keys(s.ach).length} sub="earned" />
          </div>
          <div className="card">
            <h3>Collection over time</h3>
            <LineChart series={[{ name: "Planets catalogued", color: "#5ec8ff", points: st.cumPlanets }, { name: "Codex entries", color: "#7cf7c8", points: st.cumCodex }]} xFmt={dx} />
          </div>
          <div className="two-col">
            <div className="card">
              <h3>Planets per day (last 30 days)</h3>
              <Columns values={st.perDay(st.finds.map((f) => f[0]), 30)} labels={st.dayLabels(30)} />
            </div>
            <div className="card">
              <h3>Rarity mix</h3>
              <StackBar parts={TIERS.map((t) => ({ label: t.name, value: st.byTier[t.id], color: t.color }))} />
              <div className="muted small" style={{ marginTop: 10 }}>Rarest find: {st.rarest[0] ? <button className="link" onClick={() => onInspect(st.rarest[0][1])}>{worldName(s, st.P(st.rarest[0][1]))}</button> : "none yet"}</div>
            </div>
          </div>
        </>
      )}

      {tab === "discoveries" && (
        <>
          <div className="stat-grid">
            {TIERS.map((t) => <Stat key={t.id} label={t.name} value={fmt(st.byTier[t.id])} sub={pct(st.byTier[t.id], tot, 1)} accent={t.color} />)}
          </div>
          <div className="two-col">
            <div className="card">
              <h3>By archetype</h3>
              <HBars rows={ARCHETYPES.filter((a) => st.byArch.has(a.id)).sort((a, b) => st.byArch.get(b.id)!.n - st.byArch.get(a.id)!.n).map((a) => {
                const x = st.byArch.get(a.id)!;
                return { label: <><Ico i={a.icon} size={14} /> {a.name}</>, sub: `avg grade ${Math.round(x.g / x.n)} · best G${x.bestG} · best ${TIERS[x.best].name}`, value: x.n, color: "#5ec8ff" };
              })} />
            </div>
            <div className="card">
              <h3>By star class</h3>
              <HBars rows={STARS.filter((x) => st.byStar.has(x.id)).map((x) => ({ label: x.name, value: st.byStar.get(x.id)!, color: x.color }))} />
              <h3 style={{ marginTop: 18 }}>Traits detected</h3>
              <HBars rows={TRAITS.filter((t) => st.byTrait.has(t.id)).sort((a, b) => st.byTrait.get(b.id)! - st.byTrait.get(a.id)!).map((t) => ({ label: <><Ico i={t.icon} size={14} /> {t.name}</>, value: st.byTrait.get(t.id)!, color: t.anomaly ? "#ff8ad8" : "#8fb8ff", sub: pct(st.byTrait.get(t.id)!, tot, 1) }))} />
            </div>
          </div>
          <div className="two-col">
            <div className="card">
              <h3>Grade distribution</h3>
              <Columns values={st.gradeBins} labels={st.gradeBins.map((_, i) => `${i * 10 + 1}–${i * 10 + 10}`)} color="#b27cff" />
            </div>
            <div className="card">
              <h3>What happened to each find</h3>
              <StackBar parts={[{ label: "New entries", value: st.outcomes[0], color: "#7cf7c8" }, { label: "Kept (replaced specimen)", value: st.outcomes[1], color: "#5ec8ff" }, { label: "Converted", value: st.outcomes[2], color: "#ffd36b" }]} />
            </div>
          </div>
          <div className="two-col">
            <div className="card">
              <h3>Highest-grade finds</h3>
              <FindTable rows={st.topGrades} s={s} P={st.P} onInspect={onInspect} />
            </div>
            <div className="card">
              <h3>Rarest finds</h3>
              <FindTable rows={st.rarest} s={s} P={st.P} onInspect={onInspect} />
            </div>
          </div>
          <div className="card">
            <h3>First discoveries</h3>
            <div className="log-table">
              {[...st.firsts].reverse().slice(0, 40).map((f) => (
                <div key={f.id} className="log-row"><span className="muted small">{dateTime(f.t)}</span><span>{CODEX_BY_ID[f.id]?.name ?? f.id}</span><TierBadge tier={f.tier} small /></div>
              ))}
              {!st.firsts.length && <div className="muted small">Nothing yet.</div>}
            </div>
          </div>
        </>
      )}

      {tab === "variants" && <VariantStats s={s} onInspect={onInspect} />}

      {tab === "scanning" && (
        <>
          <div className="stat-grid">
            <Stat label="Scans" value={fmt(s.log.scans.length)} sub={`${st.modeCounts[0]} minigame · ${st.modeCounts[1]} quick · ${st.modeCounts[2]} by probe · ${st.modeCounts[3]} rescans`} />
            <Stat label="Lock accuracy" value={pct(s.counters.perfect + s.counters.good * 0.6, locks, 1)} sub={`${fmt(s.counters.perfect)} perfect · ${fmt(s.counters.good)} good · ${fmt(s.counters.miss)} missed`} />
            <Stat label="Best perfect streak" value={s.counters.bestStreak} sub={`current ${s.counters.streak}`} />
            <Stat label="Average scan time" value={st.avgDur ? `${fmt1(st.avgDur / 1000)}s` : "—"} sub={st.fastestPerfect < Infinity ? `fastest flawless ${fmt1(st.fastestPerfect / 1000)}s` : undefined} />
            <Stat label="Probe volleys" value={s.counters.probes} />
            <Stat label="Leads followed" value={s.counters.leadsUsed} />
          </div>
          <div className="card">
            <h3>Lock breakdown</h3>
            <StackBar parts={[{ label: "Perfect", value: s.counters.perfect, color: "#7cf7c8" }, { label: "Good", value: s.counters.good, color: "#5ec8ff" }, { label: "Missed", value: s.counters.miss, color: "#ff6b81" }]} />
          </div>
          <div className="card">
            <h3>Accuracy per minigame scan</h3>
            <LineChart series={[{ name: "Each scan", color: "#5a6c94", points: st.accTrend }, { name: "10-scan average", color: "#7cf7c8", points: st.rolling }]} xFmt={(x) => `Scan ${Math.round(x) + 1}`} yFmt={(y) => `${Math.round(y)}%`} />
          </div>
          <div className="two-col">
            <div className="card">
              <h3>Planets detected per scan</h3>
              <Columns values={st.perScanPlanets} labels={st.perScanPlanets.map((_, i) => (i === 9 ? "9+" : String(i)))} color="#5ec8ff" />
            </div>
            <div className="card">
              <h3>Richest systems</h3>
              <div className="log-table">
                {st.bestSystems.map((b) => (
                  <div key={b.k} className="log-row"><span>{b.sys.name}</span><span className="muted small">{b.n} planets</span>{b.best >= 0 ? <TierBadge tier={b.best} small /> : <span />}</div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {tab === "economy" && (
        <>
          <div className="stat-grid">
            <Stat label="Banked" value={`✦ ${fmt(s.stardust)}`} accent="#ffd36b" />
            <Stat label="Earned" value={fmt(st.earned)} />
            <Stat label="Spent" value={fmt(st.spent)} />
            <Stat label="Biggest single gain" value={fmt(st.biggest)} />
            <Stat label="Upgrades bought" value={st.upgradeTimeline.length} sub={`of ${UPGRADES.reduce((a, u) => a + u.costs.length, 0)}`} />
            <Stat label="Trade-ups" value={st.trades} />
          </div>
          <div className="card">
            <h3>Stardust balance over time</h3>
            <LineChart series={[{ name: "Balance", color: "#ffd36b", points: st.balance }]} xFmt={dx} step />
          </div>
          <div className="two-col">
            <div className="card">
              <h3>Earned by source</h3>
              <HBars rows={[...st.bySource.entries()].sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ label: SOURCE_NAMES[k] ?? k, value: v, color: "#ffd36b", sub: pct(v, st.earned, 1) }))} />
            </div>
            <div className="card">
              <h3>Spent on</h3>
              <HBars rows={[...st.bySpend.entries()].sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ label: k, value: v, color: "#b27cff", sub: pct(v, st.spent, 1) }))} />
            </div>
          </div>
          <div className="two-col">
            <div className="card">
              <h3>Duplicates converted and fragments held</h3>
              <HBars rows={TIERS.map((t) => ({ label: t.name, value: st.fragEarned[t.id], color: t.color, right: `${s.fragments[t.id]} held · ${st.fragEarned[t.id]} converted` }))} />
            </div>
            <div className="card">
              <h3>Upgrade history</h3>
              <div className="log-table">
                {[...st.upgradeTimeline].reverse().map((u, i) => (
                  <div key={i} className="log-row"><span className="muted small">{dateTime(u.t)}</span><span>{UP_BY_ID[u.id as keyof typeof UP_BY_ID]?.name} → {u.level}</span><span className="muted small">✦ {fmt(u.cost)}</span></div>
                ))}
                {!st.upgradeTimeline.length && <div className="muted small">No upgrades yet.</div>}
              </div>
            </div>
          </div>
        </>
      )}

      {tab === "galaxies" && (
        <>
          <div className="card">
            <h3>Galaxy breakdown</h3>
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>Galaxy</th><th>Charted</th><th>Planets</th><th>Entries</th><th>Rare+</th><th>Avg grade</th><th>Best</th></tr></thead>
                <tbody>
                  {st.galRows.map((r) => (
                    <tr key={r.g.index}>
                      <td><b>{r.g.name}</b><div className="muted small">Tier {r.g.tier}</div></td>
                      <td>{fmt(r.n)} <span className="muted small">/ {fmt(r.g.systemCount)} ({pct(r.n, r.g.systemCount, 1)})</span></td>
                      <td>{fmt(r.planets)}</td>
                      <td>{r.entries}</td>
                      <td>{r.rarePlus} <span className="muted small">({pct(r.rarePlus, r.planets, 1)})</span></td>
                      <td>{r.avgGrade ? Math.round(r.avgGrade) : "—"}</td>
                      <td>{r.best >= 0 ? <TierBadge tier={r.best} small /> : "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="card">
            <h3>Star classes: charted vs. population</h3>
            <p className="muted small">Bars show systems you've charted; the tick shows how many you'd expect from each class if you scanned at random in your open galaxies.</p>
            <HBars rows={STARS.filter((x) => st.starPop.has(x.id)).map((x) => ({
              label: x.name, value: st.starScanned.get(x.id) ?? 0, color: x.color,
              compare: (st.starPop.get(x.id)! / st.popTotal) * st.systems,
              right: `${st.starScanned.get(x.id) ?? 0} / ${fmt(st.starPop.get(x.id)!)}`,
            }))} />
          </div>
        </>
      )}

      {tab === "worlds" && (
        <>
          <div className="stat-grid">
            <Stat label="Distinct worlds" value={fmt(st.uniq.length)} />
            <Stat label="Ringed" value={fmt(st.ringed)} sub={pct(st.ringed, st.uniq.length, 1)} />
            <Stat label="Total moons" value={fmt(st.uniq.reduce((a, p) => a + p.moons.length, 0))} />
            <Stat label="Avg temperature" value={st.uniq.length ? `${Math.round(st.uniq.reduce((a, p) => a + p.temp, 0) / st.uniq.length)} K` : "—"} />
          </div>
          <div className="card">
            <h3>Records</h3>
            <div className="records">
              {st.records.map((r) => (
                <button key={r.label} className="record" onClick={() => onInspect(r.p.id)}>
                  <span className="muted small">{r.label}</span>
                  <b>{r.value}</b>
                  <span className="small">{worldName(s, r.p)}</span>
                  <span className="muted small">{ARCH_BY_ID[r.p.archetype].name}</span>
                </button>
              ))}
              {!st.records.length && <div className="muted small">Scan some planets first.</div>}
            </div>
          </div>
          <div className="two-col">
            <div className="card">
              <h3>Surface temperature</h3>
              <Columns values={st.tempHist} labels={st.tempBins.slice(0, -1).map((b, i) => (st.tempBins[i + 1] === Infinity ? `${b}+` : `${b}`))} color="#ff9a6a" fmtV={(v) => `${v} worlds`} />
              <div className="muted small">Kelvin</div>
            </div>
            <div className="card">
              <h3>Radius</h3>
              <Columns values={st.radHist} labels={st.radBins.slice(0, -1).map((b, i) => (st.radBins[i + 1] === Infinity ? `${b}+` : `${b}`))} color="#5ec8ff" fmtV={(v) => `${v} worlds`} />
              <div className="muted small">Earth radii</div>
            </div>
          </div>
          <div className="two-col">
            <div className="card">
              <h3>Moons per world</h3>
              <Columns values={st.moonHist} labels={["0", "1", "2", "3", "4", "5", "6+"]} color="#c8c2b8" />
            </div>
            <div className="card">
              <h3>Atmospheres</h3>
              <HBars rows={[...st.atm.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([k, v]) => ({ label: k, value: v, color: "#8fd0ff" }))} />
            </div>
          </div>
        </>
      )}

      {tab === "time" && (
        <>
          <div className="card">
            <h3>When you scan</h3>
            <Heatmap grid={st.heat} rowLabels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]} colLabels={Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"))} />
          </div>
          <div className="two-col">
            <div className="card">
              <h3>Scans per day (last 60 days)</h3>
              <Columns values={st.perDay(s.log.scans.map((x) => x[0]), 60)} labels={st.dayLabels(60)} color="#7cf7c8" />
            </div>
            <div className="card">
              <h3>Scans by hour of day</h3>
              <Columns values={st.hours} labels={st.hours.map((_, i) => String(i))} color="#b27cff" />
            </div>
          </div>
          <div className="card">
            <h3>Recent sessions</h3>
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>Started</th><th>Length</th><th>Scans</th><th>Planets</th><th>Stardust</th></tr></thead>
                <tbody>
                  {[...s.sessions].reverse().slice(0, 25).map((x, i) => (
                    <tr key={i}><td>{dateTime(x.start)}</td><td>{dur(x.end - x.start)}</td><td>{x.scans}</td><td>{x.finds}</td><td>{fmt(x.dust)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {tab === "luck" && (
        <>
          <div className="stat-grid">
            <Stat label="Luck index" value={st.rarePlusE > 0.5 ? `${(st.rarePlusA / st.rarePlusE).toFixed(2)}×` : "—"} sub="Rare+ finds vs expected with your gear" accent="#7cf7c8" />
            <Stat label="Rare+ found" value={fmt(st.rarePlusA)} sub={`expected ≈ ${fmt1(st.rarePlusE)}`} />
            <Stat label="Variant finds" value={fmt(s.counters.vfinds.slice(1).reduce((a, b) => a + b, 0))} sub="see the Variants tab for expected counts" accent="#ff7ae0" />
            <Stat label="Planets with anomalies" value={st.actualAnom} sub={`expected ≈ ${fmt1(st.expectedAnom)}`} />
          </div>
          <div className="card">
            <h3>Rarity: actual vs expected</h3>
            <p className="muted small">Expected counts come from every detectable planet in the galaxies where you found yours, using your current gear. The tick is what an average surveyor would have found.</p>
            <HBars rows={TIERS.map((t) => ({ label: t.name, value: st.byTier[t.id], compare: st.expected[t.id], color: t.color, right: `${st.byTier[t.id]} vs ${fmt1(st.expected[t.id])}` }))} />
          </div>
          <div className="card">
            <h3>Still out there</h3>
            <p className="muted small">Codex entries you haven't found, by rarity.</p>
            <HBars rows={TIERS.map((t) => {
              const missing = CODEX.filter((e) => e.tier === t.id && !s.found[e.id]).length;
              return { label: t.name, value: missing, color: t.color };
            })} />
          </div>
        </>
      )}
        </div>
      </div>
    </div>
  );
}

function TapStat({ label, value, sub, go, c }: { label: string; value: React.ReactNode; sub?: React.ReactNode; go: () => void; c?: string }) {
  return (
    <button className="stat tap" onClick={go} style={c ? { ["--c" as string]: c } : undefined}>
      <span className="stat-go">›</span>
      <div className="stat-l">{label}</div>
      <div className="stat-v">{value}</div>
      {sub !== undefined && <div className="stat-s">{sub}</div>}
    </button>
  );
}

const STAT_GROUPS: { name: string; tabs: [Tab, string][] }[] = [
  { name: "Summary", tabs: [["everything", "Everything"], ["possible", "What's out there"], ["overview", "Overview"], ["totals", "All totals"]] },
  { name: "Collection", tabs: [["journal", "Discoveries"], ["variants", "Variants and collection"], ["galaxies", "Galaxies"], ["worlds", "Planet records"]] },
  { name: "Play", tabs: [["scanning", "Scanning"], ["luck", "Luck"], ["time", "Time"]] },
  { name: "Economy", tabs: [["economy", "Stardust"]] },
  { name: "History", tabs: [["discoveries", "Find log"]] },
];

function FindTable({ rows, s, P, onInspect }: { rows: SaveData["log"]["finds"]; s: SaveData; P: (pid: string) => PlanetDef; onInspect: (pid: string) => void }) {
  if (!rows.length) return <div className="muted small">Nothing yet.</div>;
  return (
    <div className="log-table">
      {rows.map((f, i) => (
        <button key={i} className="log-row" onClick={() => onInspect(f[1])}>
          <span>{worldName(s, P(f[1]))}</span>
          <span className="muted small">{CODEX_BY_ID[f[2]]?.name} · G{f[4]}</span>
          <TierBadge tier={f[3]} small />
        </button>
      ))}
    </div>
  );
}

function exportCsv(s: SaveData) {
  const outcome = ["new entry", "new specimen", "to vault", "trait update"];
  const lines = [["time", "planet", "code", "codex entry", "variant", "rarity", "grade", "outcome", "stardust", "traits", "galaxy", "system", "star", "archetype", "morph", "colossal", "radius", "temp_K", "moons"].join(",")];
  const gals = getGalaxies(s.seed);
  for (const f of s.log.finds) {
    const p = getPlanet(s.seed, f[1]);
    if (!p) continue;
    const sys = getSystem(s.seed, p.g, p.s)!;
    const row = [new Date(f[0]).toISOString(), worldName(s, p), planetCode(p), CODEX_BY_ID[f[2]]?.name ?? f[2], VARIANTS[f[10] ?? 0].name, TIERS[f[3]].name, f[4], outcome[f[5]], f[6], maskTraits(f[7]).map((t) => TRAIT_BY_ID[t].name).join("; "), gals[p.g].name, sys.name, STAR_BY_ID[sys.star].name, p.archetype, p.morph, p.colossal ? "yes" : "no", p.radius.toFixed(2), p.temp, p.moons.length];
    lines.push(row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","));
  }
  const blob = new Blob([lines.join("\n")], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `star-charter-discoveries-${dateStr(Date.now()).replace(/\s/g, "-")}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

function VariantStats({ s, onInspect }: { s: SaveData; onInspect: (pid: string, v?: number) => void }) {
  const L = luckOf(s, null);
  const ch = variantChances(L);
  const finds = s.log.finds.filter((f) => f[5] !== 3);
  const n = finds.length;
  const actual = [0, 0, 0, 0, 0, 0, 0, 0];
  for (const f of finds) actual[f[10] ?? 0]++;
  const mat = (m: number) => actual[m] + actual[m + 4];
  const shinyA = actual[4] + actual[5] + actual[6] + actual[7];
  const exp = { silver: n * ch.silver, gold: n * ch.gold, rainbow: n * ch.rainbow, shiny: n * ch.shiny };
  const cum = useMemo(() => {
    const pts: [number, number][] = [];
    let c = 0;
    for (const f of finds) if ((f[10] ?? 0) > 0) pts.push([f[0], ++c]);
    return pts;
  }, [finds.length]);
  const recent = finds.filter((f) => (f[10] ?? 0) > 0).slice(-12).reverse();
  const byArch = ARCHETYPES.map((a) => {
    let v = 0;
    for (const e of VARIANT_ENTRIES) if (e.archetype === a.id && e.chapter === "planets") v += [1, 2, 3, 4, 5, 6, 7].filter((k) => (s.vars[e.id] ?? 0) & (1 << k)).length;
    return { label: a.name, value: v, color: "#ff7ae0" };
  }).sort((a, b) => b.value - a.value);
  const copies = [0, 0, 0, 0, 0, 0, 0, 0];
  for (const inv of Object.values(s.inv)) inv.forEach((k, i) => (copies[i] += k));
  const rank = rankOf(s.xp).rank;
  const c = s.counters;
  return (
    <>
      <div className="stat-grid">
        {VARIANTS.slice(1).map((v) => <Stat key={v.id} label={`${v.name} scanned`} value={fmt(actual[v.id])} sub={`${indexCount(s, v.id)} entries · ${copies[v.id]} in vault`} accent={v.color} />)}
        <Stat label="Variant luck" value={`×${L.all.toFixed(2)}`} sub={`resonator +${(s.up.luck ?? 0) * 10}% · rank +${Math.round(rankLuck(rank) * 100)}% · index +${Math.round(indexLuck(s) * 100)}%`} accent="#7dffb5" />
      </div>
      <div className="card">
        <h3>Variants: actual vs expected</h3>
        <p className="muted small">Expected counts use your current luck across all {fmt(n)} planets you've catalogued (without event or boost bonuses). Forged and cache copies are not counted here.</p>
        <HBars rows={[
          { label: "Silver", value: mat(1), compare: exp.silver, color: VARIANTS[1].color, right: `${mat(1)} vs ${fmt1(exp.silver)}` },
          { label: "Gold", value: mat(2), compare: exp.gold, color: VARIANTS[2].color, right: `${mat(2)} vs ${fmt1(exp.gold)}` },
          { label: "Rainbow", value: mat(3), compare: exp.rainbow, color: VARIANTS[3].color, right: `${mat(3)} vs ${fmt1(exp.rainbow)}` },
          { label: "Shiny", value: shinyA, compare: exp.shiny, color: "#fff3a0", right: `${shinyA} vs ${fmt1(exp.shiny)}` },
        ]} />
      </div>
      <div className="card">
        <h3>Variant finds over time</h3>
        {cum.length > 1 ? <LineChart series={[{ name: "Variant planets found", color: "#ff7ae0", points: cum }]} xFmt={(t) => shortDate(t)} /> : <div className="muted small">Find a few variants to see this chart.</div>}
      </div>
      <div className="two-col">
        <div className="card">
          <h3>Variant index</h3>
          <HBars rows={VARIANTS.slice(1).map((v) => ({ label: v.name, value: indexCount(s, v.id), color: v.color, right: `${indexCount(s, v.id)}/${VARIANT_ENTRIES.length} · ${INDEX_STEPS.filter((_, i) => s.index[`${v.id}:${i}`]).length} claimed` }))} />
        </div>
        <div className="card">
          <h3>Variants by archetype</h3>
          <HBars rows={byArch.slice(0, 10)} />
        </div>
      </div>
      <div className="stat-grid">
        <Stat label="Forged" value={fmt(c.forged)} sub={`${fmt(c.infused)} shiny infusions`} />
        <Stat label="Recycled copies" value={fmt(c.recycled)} />
        <Stat label="Caches opened" value={fmt(c.crates)} />
        <Stat label="Boosts used" value={fmt(c.boostsUsed)} sub={Object.keys(s.boosts).length ? `${Object.keys(s.boosts).map((k) => ITEM_BY_ID[k].name).join(", ")} active` : undefined} />
        <Stat label="Trader purchases" value={fmt(c.traderBuys)} />
        <Stat label="Expeditions" value={fmt(c.expeditions)} sub={`${s.expeditions.length} out now`} />
        <Stat label="Autopilot scans" value={fmt(c.autoScans)} />
        <Stat label="Daily rewards" value={fmt(s.daily.total)} sub={`streak ${s.daily.streak}`} />
        <Stat label="Shine Shards" value={fmt(s.items.shard ?? 0)} />
        <Stat label="Copies in vault" value={fmt(copies.reduce((a, b) => a + b, 0))} />
      </div>
      <div className="card">
        <h3>Recent variant finds</h3>
        {recent.length === 0 ? <div className="muted small">Nothing yet.</div> : (
          <div className="log-table">
            {recent.map((f, i) => {
              const p = getPlanet(s.seed, f[1]);
              return (
                <button key={i} className="log-row" onClick={() => onInspect(f[1], f[10])}>
                  <span>{p ? worldName(s, p) : f[1]} <b style={{ color: VARIANTS[f[10] ?? 0].color }}>{VARIANTS[f[10] ?? 0].name}</b></span>
                  <span className="muted small">{CODEX_BY_ID[f[2]]?.name} · {dateTime(f[0])}</span>
                  <TierBadge tier={f[3]} small />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

// ---------------------------------------------------------------- discoveries journal (Crystal Forge style)
interface Cat { key: string; name: string; icon: string; group: string; found: number; total: number; blurb: string; go: [string, string?] }
const MILESTONES = [0.01, 0.1, 0.25, 0.5, 0.75, 1];
const msSteps = (total: number) => [...new Set([1, ...MILESTONES.map((f) => Math.max(1, Math.ceil(total * f)))])].sort((a, b) => a - b);
const pctS = (a: number, b: number) => {
  const p = (a / Math.max(1, b)) * 100;
  return p === 0 ? "0%" : p < 0.1 ? "<0.1%" : p < 10 ? `${p.toFixed(1)}%` : `${Math.floor(p)}%`;
};
const GROUP_ORDER = ["Planets", "Forms", "Mutations", "Life and moons", "Seeds and minis", "Legends", "Workshop", "Exploration", "Museum", "Profile"];
const GO_NAME: Record<string, string> = { workshop: "Workshop", profile: "Profile", atlas: "Codex", garden: "Garden", museum: "Museum", map: "Map", goals: "Goals", vault: "Vault" };

function JRing({ frac }: { frac: number }) {
  const r = 30, c = 2 * Math.PI * r;
  return (
    <svg className="disc-ring" width="76" height="76" viewBox="0 0 76 76" aria-hidden="true">
      <circle cx="38" cy="38" r={r} fill="none" stroke="var(--surface-3)" strokeWidth="7" />
      <circle cx="38" cy="38" r={r} fill="none" stroke="var(--accent)" strokeWidth="7" strokeLinecap="round" strokeDasharray={`${c * Math.min(1, frac)} ${c}`} transform="rotate(-90 38 38)" />
      <text x="38" y="43" textAnchor="middle" fontSize="15" fontWeight="700" fill="currentColor">{Math.floor(frac * 100)}%</text>
    </svg>
  );
}

function Discoveries({ onInspect, onNav }: { onInspect: (pid: string, v?: number) => void; onNav?: (t: string, sub?: string) => void }) {
  const s = useGame();
  const [open, setOpen] = useState<string | null>(null);
  const gals = getGalaxies(s.seed);
  const cats = useMemo<Cat[]>(() => {
    const cs = colStats(s);
    const ct = comboTotals(s.col);
    const T = COLLECTION_TOTALS;
    const chap = (c: string) => CODEX.filter((e) => e.chapter === c);
    const foundIn = (c: string) => chap(c).filter((e) => s.found[e.id]).length;
    const arch = new Set(CODEX.filter((e) => s.found[e.id] && e.archetype).map((e) => e.archetype));
    const varForms = Object.values(s.vars).reduce((a, m) => { let n = 0; for (let b = m; b; b &= b - 1) n++; return a + n; }, 0);
    const seedsFound = Object.keys(s.col.combos).filter((k) => k.startsWith("s:")).length;
    const sysTotal = gals.reduce((a, g) => a + g.systemCount, 0);
    const tiers = s.unlocked.reduce((a, g) => a + (s.col.hallTier[g] ?? 0), 0);
    return [
      { key: "codex", name: "Codex entries", icon: "g:book", group: "Planets", found: codexCount(s), total: CODEX.length, blurb: "Every kind of world, anomaly, star and phenomenon.", go: ["atlas", "planets"] },
      { key: "planets", name: "Planet types", icon: "g:planet", group: "Planets", found: foundIn("planets"), total: chap("planets").length, blurb: "Every archetype, subtype and surface.", go: ["atlas", "planets"] },
      { key: "colossal", name: "Colossal worlds", icon: "g:ringed", group: "Planets", found: foundIn("colossal"), total: chap("colossal").length, blurb: "Giants far bigger than they should be.", go: ["atlas", "planets"] },
      { key: "anomalies", name: "Anomalies", icon: "g:eye", group: "Planets", found: foundIn("anomalies"), total: chap("anomalies").length, blurb: "Ruins, signals and other strange things.", go: ["atlas", "planets"] },
      { key: "stars", name: "Star classes", icon: "g:sun", group: "Planets", found: foundIn("stars"), total: chap("stars").length, blurb: "Every kind of star.", go: ["atlas", "planets"] },
      { key: "phen", name: "Phenomena", icon: "g:aurora", group: "Planets", found: foundIn("phenomena"), total: chap("phenomena").length, blurb: "Rare events in the sky.", go: ["atlas", "planets"] },
      { key: "arch", name: "Archetypes", icon: "g:globe", group: "Planets", found: arch.size, total: ARCHETYPES.length, blurb: "The 18 families of worlds.", go: ["atlas", "planets"] },
      { key: "forms", name: "Colour forms", icon: "g:layers", group: "Forms", found: ct.forms, total: CODEX.length * STRAINS.length, blurb: "Every Codex entry in each of its 20 colour forms.", go: ["atlas", "forms"] },
      { key: "variants", name: "Variant forms", icon: "g:sparkle", group: "Forms", found: varForms, total: CODEX.length * VARIANTS.length, blurb: "Every entry in Normal, Silver, Gold, Rainbow and their Shinies.", go: ["atlas", "forms:index"] },
      { key: "muts", name: "Mutations", icon: "g:dna", group: "Mutations", found: cs.muts, total: T.muts, blurb: "Strange forms that turn up now and then.", go: ["atlas", "mutations"] },
      { key: "pcombos", name: "Planet combos", icon: "g:infinity", group: "Forms", found: ct.planets, total: CODEX.length * PLANET_COMBOS_PER, blurb: "Colour form x variant x mutation. Practically endless.", go: ["atlas", "forms"] },
      { key: "seeds", name: "Seeds", icon: "g:seed", group: "Seeds and minis", found: seedsFound, total: SEEDS.length, blurb: "Plant them in the garden.", go: ["atlas", "seeds:seeds"] },
      { key: "scombos", name: "Seed forms", icon: "g:sprout", group: "Seeds and minis", found: ct.seeds, total: SEEDS.length * VM_PER, blurb: "Each seed x 8 variants x every mutation.", go: ["atlas", "seeds:seeds"] },
      { key: "minis", name: "Mini planets", icon: "g:orb", group: "Seeds and minis", found: cs.minis, total: T.minis, blurb: "Each seed grows 1,000 different minis.", go: ["atlas", "seeds:minis"] },
      { key: "mcombos", name: "Mini forms", icon: "g:flower", group: "Seeds and minis", found: ct.minis, total: MINI_TOTAL * VM_PER, blurb: "Mini x variant x mutation.", go: ["atlas", "seeds:minis"] },
      { key: "systems", name: "Systems charted", icon: "g:target", group: "Exploration", found: Object.keys(s.scanned).length, total: sysTotal, blurb: "Every star system in every galaxy.", go: ["map"] },
      { key: "galaxies", name: "Galaxies open", icon: "g:galaxy", group: "Exploration", found: s.unlocked.length, total: gals.length, blurb: "Warp further out to open more.", go: ["map"] },
      { key: "moons", name: "Moon types", icon: "g:moon", group: "Life and moons", found: cs.moons, total: T.moons, blurb: "Every kind of moon.", go: ["atlas", "life:moons"] },
      { key: "life", name: "Life forms", icon: "g:paw", group: "Life and moons", found: cs.creatures, total: T.creatures, blurb: "Creatures from every habitable world.", go: ["atlas", "life:creatures"] },
      { key: "minerals", name: "Minerals", icon: "g:gem", group: "Life and moons", found: cs.minerals, total: T.minerals, blurb: "Deposits found on charted worlds.", go: ["atlas", "life:minerals"] },
      { key: "rings", name: "Ring styles", icon: "g:ring", group: "Life and moons", found: cs.rings, total: T.rings, blurb: "Every kind of ring system.", go: ["atlas", "life:rings"] },
      { key: "consts", name: "Constellations", icon: "g:constellation", group: "Life and moons", found: cs.consts, total: T.consts, blurb: "Chart every star in a pattern to name it.", go: ["atlas", "life:constellations"] },
      { key: "myths", name: "Mythic worlds", icon: "g:crown", group: "Legends", found: cs.myths, total: T.myths, blurb: "Follow the clues to find them.", go: ["atlas", "legends:myths"] },
      { key: "seasonal", name: "Seasonal worlds", icon: "g:calendar", group: "Legends", found: cs.seasonal, total: T.seasonal, blurb: "Each only shows up in its month.", go: ["atlas", "legends:seasonal"] },
      { key: "hybrids", name: "Hybrids", icon: "g:fuse", group: "Workshop", found: cs.hybrids, total: T.hybrids, blurb: "Fuse two worlds together.", go: ["workshop", "fusion"] },
      { key: "lore", name: "Lore pages", icon: "g:scroll", group: "Legends", found: cs.lore, total: T.lore, blurb: "Fragments of the old charters.", go: ["atlas", "legends:lore"] },
      { key: "frames", name: "Card frames", icon: "g:card", group: "Profile", found: cs.frames, total: T.frames, blurb: "Frames for your trading cards.", go: ["profile", "binder"] },
      { key: "ach", name: "Achievements", icon: "g:trophy", group: "Profile", found: ACHIEVEMENTS.filter((a) => s.ach[a.id]).length, total: ACHIEVEMENTS.length, blurb: "Milestones of every kind.", go: ["goals"] },
      { key: "badges", name: "Badges", icon: "g:badge", group: "Profile", found: s.col.badges.length, total: BADGES.length, blurb: "Earned from your collection.", go: ["profile", "badges"] },
      { key: "halls", name: "Museum halls", icon: "g:museum", group: "Museum", found: s.unlocked.filter((g) => (s.col.hallTier[g] ?? 0) > 0).length, total: gals.length, blurb: "Halls with at least Bronze mastery.", go: ["museum"] },
      { key: "mastery", name: "Hall mastery", icon: "g:medal", group: "Museum", found: tiers, total: gals.length * HALL_TIERS.length, blurb: "Every hall up to Prismatic: ten tiers each.", go: ["museum"] },
    ];
  }, [s.log.finds.length, Object.keys(s.scanned).length, s.col.harvests, Object.keys(s.col.combos).length, s.unlocked.length, Object.keys(s.ach).length]);
  const fair = cats.filter((c) => c.total <= 20000);
  const overall = fair.reduce((a, c) => a + c.found / c.total, 0) / fair.length;
  const groups = GROUP_ORDER.filter((g) => cats.some((c) => c.group === g));
  const recent = s.log.finds.filter((f) => f[5] !== 3).slice(-12).reverse();
  const firsts = Object.entries(s.ach).sort((a, b) => b[1] - a[1]).slice(0, 10);
  const byTier = TIERS.map((t) => [CODEX.filter((e) => e.tier === t.id && s.found[e.id]).length, CODEX.filter((e) => e.tier === t.id).length]);
  const tierTotal = s.unlocked.reduce((a, g) => a + (s.col.hallTier[g] ?? 0), 0);
  const allFinds = s.log.finds.filter((f) => f[5] !== 3);
  const planets = allFinds.length;
  const sysN = Object.keys(s.scanned).length;
  const tierN = TIERS.map((t) => allFinds.filter((f) => f[3] === t.id).length);
  const varN = allFinds.filter((f) => (f[10] ?? 0) > 0).length;
  const shinyN = allFinds.filter((f) => (f[10] ?? 0) >= 4).length;
  const cs = colStats(s);
  const earned = s.log.dust.reduce((a, d) => a + Math.max(0, d[1]), 0);
  const tiles: { label: string; value: string; sub?: string; color: string; cat?: string }[] = [
    { label: "Codex entries", value: fmt(codexCount(s)), sub: `of ${fmt(CODEX.length)}`, color: "#7cf7c8", cat: "codex" },
    { label: "Variant finds", value: fmt(varN), sub: `${fmt(shinyN)} shiny`, color: "#ff7ae0", cat: "variants" },
    { label: "Mutations seen", value: fmt(cs.muts), sub: `of ${fmt(COLLECTION_TOTALS.muts)}`, color: "#ffb05e", cat: "muts" },
    { label: "Colour forms", value: fmt(comboTotals(s.col).forms), color: "#5ec8ff", cat: "forms" },
    { label: "Mini planets", value: fmt(cs.minis), sub: `${fmt(s.col.harvests)} harvests`, color: "#9fffcf", cat: "minis" },
    { label: "Life and moons", value: fmt(cs.moons + cs.creatures + cs.minerals + cs.rings), sub: "kinds found", color: "#c8b0ff", cat: "life" },
    { label: "Stardust earned", value: fmt(Math.round(earned)), sub: `${fmt(Math.floor(s.stardust))} banked`, color: "#ffd36b" },
    { label: "Achievements", value: fmt(Object.keys(s.ach).length), sub: `of ${fmt(ACHIEVEMENTS.length)}`, color: "#8fb8ff", cat: "ach" },
  ];
  const tierCats = TIERS.map((t) => ({ key: `tier:${t.id}`, name: `${t.name} entries`, icon: "g:star", group: "Rarity", found: byTier[t.id][0], total: byTier[t.id][1], blurb: `Codex entries whose usual rarity is ${t.name}.`, go: ["atlas"] as [string, string?] }));
  const openCat = [...cats, ...tierCats].find((c) => c.key === open);
  return (
    <div className="disc">
      {openCat && (
        <CatDetail cat={openCat} s={s} steps={msSteps(openCat.total)} sourceNames={SOURCE_NAMES} onClose={() => setOpen(null)}
          goName={GO_NAME[openCat.go[0]] ?? openCat.go[0]} onGo={onNav ? () => { setOpen(null); onNav(openCat.go[0], openCat.go[1]); } : undefined} />
      )}
      <div className="card dh">
        <div className="dh-main">
          <div className="label" style={{ margin: 0 }}>Planets catalogued</div>
          <div className="dh-big">{fmt(planets)}</div>
          <div className="small muted">across {fmt(sysN)} systems in {s.unlocked.length} galax{s.unlocked.length === 1 ? "y" : "ies"} · {fmt1(planets / Math.max(1, sysN))} per system</div>
          <div className="dh-bar">{TIERS.map((t) => tierN[t.id] ? <i key={t.id} title={`${t.name}: ${fmt(tierN[t.id])}`} style={{ flexGrow: tierN[t.id], background: t.color }} /> : null)}</div>
          <div className="dh-legend">{TIERS.map((t) => <span key={t.id}><i style={{ background: t.color }} />{t.name} <b>{fmt(tierN[t.id])}</b></span>)}</div>
        </div>
        <div className="dh-side">
          <JRing frac={overall} />
          <div className="small"><b>{(overall * 100).toFixed(1)}%</b> of the journal complete</div>
          <div className="small muted">{tierTotal} museum hall tier{tierTotal === 1 ? "" : "s"}</div>
        </div>
      </div>
      <div className="dh-tiles">
        {tiles.map((x) => (
          <button key={x.label} className="dh-tile plain" style={{ ["--tc" as string]: x.color }} onClick={() => x.cat && setOpen(x.cat)}>
            <b>{x.value}</b><span>{x.label}</span>{x.sub && <small>{x.sub}</small>}
          </button>
        ))}
      </div>
      {groups.map((g) => (
        <div key={g}>
          <div className="disc-group">{g}</div>
          <div className="disc-grid">
            {cats.filter((c) => c.group === g).map((c) => {
              const steps = msSteps(c.total);
              const next = steps.find((n) => n > c.found);
              return (
                <div key={c.key} className={`disc-card ${c.found >= c.total ? "done" : ""}`}>
                  <button className="plain disc-main" onClick={() => setOpen(c.key)}>
                    <span className="disc-ic"><Ico i={c.icon} size={18} /></span>
                    <span className="grow" style={{ minWidth: 0 }}>
                      <span className="row between"><b className="ellipsis">{c.name}</b><span className="disc-pct">{pctS(c.found, c.total)}</span></span>
                      <span className="disc-bar"><i style={{ width: `${Math.min(100, (c.found / c.total) * 100)}%` }} /></span>
                      <span className="small muted">{fmt(c.found)} / {fmt(c.total)}{next ? ` · next milestone ${fmt(next)}` : " · complete"}</span>
                    </span>
                    <span className="disc-chev" aria-hidden="true">›</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      <div className="disc-group">Rarity</div>
      <div className="disc-grid">
        {TIERS.map((t) => (
          <button key={t.id} className="disc-card plain disc-main" onClick={() => setOpen(`tier:${t.id}`)}>
            <span className="disc-ic" style={{ color: t.color }}><Glyph name={["dot", "dot", "star", "gem", "crown", "sparkle", "infinity"][t.id] ?? "star"} size={18} color={t.color} /></span>
            <span className="grow" style={{ minWidth: 0 }}>
              <span className="row between"><b style={{ color: t.color }}>{t.name}</b><span className="disc-pct">{pctS(byTier[t.id][0], byTier[t.id][1])}</span></span>
              <span className="disc-bar"><i style={{ width: `${(byTier[t.id][0] / Math.max(1, byTier[t.id][1])) * 100}%`, background: t.color }} /></span>
              <span className="small muted">{fmt(byTier[t.id][0])} / {fmt(byTier[t.id][1])} Codex entries</span>
            </span>
          </button>
        ))}
      </div>
      <div className="two-col" style={{ marginTop: 16 }}>
        <div className="card">
          <h3>Latest discoveries</h3>
          {recent.length ? (
            <div className="disc-list">
              {recent.map((f, i) => { const p = getPlanet(s.seed, f[1]); return p ? (
                <button key={i} className="plain row gap-s disc-recent" onClick={() => onInspect(f[1])}>
                  <Ico i={`arch:${p.archetype}`} size={22} />
                  <span className="grow ellipsis">{worldName(s, p)}</span>
                  <span className="small" style={{ color: TIERS[f[3]]?.color }}>{TIERS[f[3]]?.name}</span>
                  <span className="small muted">{dateStr(f[0])}</span>
                </button>
              ) : null; })}
            </div>
          ) : <div className="small muted">Nothing yet. Scan your first system on the Map.</div>}
        </div>
        <div className="card">
          <h3>Milestones reached</h3>
          {firsts.length ? (
            <div className="disc-list">
              {firsts.map(([k, t]) => <div key={k} className="row between small"><span>{ACHIEVEMENTS.find((a) => a.id === k)?.name ?? k}</span><span className="muted">{dateStr(t)}</span></div>)}
            </div>
          ) : <div className="small muted">None yet.</div>}
        </div>
      </div>
    </div>
  );
}
