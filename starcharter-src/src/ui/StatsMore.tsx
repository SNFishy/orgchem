// Detailed statistics: the "All totals" tab, the tables behind it, and the detail popup for each Discoveries card.
import { useMemo, useState, type ReactNode } from "react";
import { ARCHETYPES, CODEX, CODEX_BY_ID, STARS, STRAINS, TIERS, TRAITS, VARIANTS } from "../gen/catalog";
import { getGalaxies, getSystem } from "../gen/universe";
import { CREATURES, MINERALS, MINIS_PER_SEED, MOON_TYPES, MUTATIONS, MUTATION_ODDS, MYTHS, RING_STYLES, SEASONAL, HYBRIDS, SEEDS, FRAMES, rarityColor, rarityName } from "../gen/collect";
import { LIMITED, PETS, RIFTS } from "../gen/multi";
import { ITEM_BY_ID, indexCount } from "../game/defs";
import { ACHIEVEMENTS } from "../game/economy";
import { BADGES, M1, decodePlanet } from "../game/collect";
import { HALL_TIERS } from "../game/museum";
import type { SaveData } from "../game/types";
import { Modal, Seg, Stat, dateStr, dur, fmt } from "./common";
import { HBars, LineChart } from "./charts";
import { Glyph, Ico } from "./icons";

export interface Row { key: string; name: string; color?: string; sub?: string; vals: (number | string)[] }
export interface Section { id: string; title: string; group: string; cols: string[]; rows: Row[]; note?: string; total?: boolean; limit?: number; hideZero?: boolean; tiles?: boolean }

const popcount = (n: number) => { let c = 0; for (let b = n >>> 0; b; b &= b - 1) c++; return c; };
const MODE_NAMES = ["Minigame", "Quick scan", "Probe volley", "Rescan", "Expedition", "Autopilot"];
const CHAPTER_NAMES: Record<string, string> = { planets: "Planet types", colossal: "Colossal worlds", anomalies: "Anomalies", stars: "Star classes", phenomena: "Phenomena" };

/** Every table the stats centre can show, built once per save change. */
export function buildSections(s: SaveData, sourceNames: Record<string, string> = {}): Section[] {
  const c = s.col;
  const finds = s.log.finds.filter((f) => f[5] !== 3);
  const gals = getGalaxies(s.seed);

  // ---- variants
  const scanned = Array(8).fill(0), forms = Array(8).fill(0), vault = Array(8).fill(0), entries = Array(8).fill(0), specials = Array(8).fill(0);
  const seedForms = Array(8).fill(0), miniForms = Array(8).fill(0), seedsHeld = Array(8).fill(0);
  for (const f of finds) scanned[f[10] ?? 0]++;
  for (const inv of Object.values(s.inv)) inv.forEach((k, i) => (vault[i] += k));
  for (const m of Object.values(s.vars)) for (let v = 0; v < 8; v++) if (m & (1 << v)) entries[v]++;
  for (const sp of c.specials) specials[sp.v]++;
  const mutForms = new Map<number, number>();
  const mutFirst = new Map<number, number>();
  for (const sp of c.specials) if (sp.mut && (!mutFirst.has(sp.mut) || sp.at < mutFirst.get(sp.mut)!)) mutFirst.set(sp.mut, sp.at);
  const strainEntries = Array(STRAINS.length).fill(0);
  for (const [k, a] of Object.entries(c.combos)) {
    if (k[0] === "p") {
      const st = new Set<number>();
      for (const x of a) { const d = decodePlanet(x); forms[d.v]++; st.add(d.strain); if (d.mut) mutForms.set(d.mut, (mutForms.get(d.mut) ?? 0) + 1); }
      st.forEach((i) => strainEntries[i]++);
    } else {
      for (const x of a) {
        const v = Math.floor(x / M1) % 8, mut = x % M1;
        (k[0] === "s" ? seedForms : miniForms)[v]++;
        if (mut) mutForms.set(mut, (mutForms.get(mut) ?? 0) + 1);
      }
    }
  }
  for (const [k, n] of Object.entries(c.sbag)) seedsHeld[Number(k.split(":")[1]) || 0] += n;
  const vRow = (v: number, vals: number[]): Row => ({ key: `v${v}`, name: VARIANTS[v].name, color: VARIANTS[v].color, vals, sub: v ? `1 in ${fmt(VARIANTS[v].odds)}` : undefined });

  // ---- rarity
  const tierFinds = Array(TIERS.length).fill(0);
  for (const f of finds) tierFinds[f[3]]++;

  // ---- codex: archetypes, chapters, traits
  const archPlanets = new Map<string, number>();
  for (const f of finds) { const a = CODEX_BY_ID[f[2]]?.archetype; if (a) archPlanets.set(a, (archPlanets.get(a) ?? 0) + 1); }
  const traitN = Array(TRAITS.length).fill(0);
  for (const f of finds) for (let i = 0; i < TRAITS.length; i++) if (f[7] & (1 << i)) traitN[i]++;

  // ---- galaxies and stars
  const galSys = Array(gals.length).fill(0), galPlanets = Array(gals.length).fill(0);
  const starSys = new Map<string, number>();
  for (const k of Object.keys(s.scanned)) {
    const [g, si] = k.split("-").map(Number);
    galSys[g] = (galSys[g] ?? 0) + 1;
    const sys = getSystem(s.seed, g, si);
    if (sys) starSys.set(sys.star, (starSys.get(sys.star) ?? 0) + 1);
  }
  for (const f of finds) { const g = Number(f[1].split("-")[0]); galPlanets[g] = (galPlanets[g] ?? 0) + 1; }

  // ---- activity
  const scansByMode = Array(MODE_NAMES.length).fill(0);
  for (const e of s.log.scans) scansByMode[e[7]] = (scansByMode[e[7]] ?? 0) + 1;
  const dustBy = new Map<string, [number, number]>();
  for (const [, amt, src] of s.log.dust) { const r = dustBy.get(src) ?? [0, 0]; if (amt >= 0) r[0] += amt; else r[1] -= amt; dustBy.set(src, r); }
  const k = s.counters;
  const minisGrown = (id: number) => (c.minis[id] ?? []).reduce((a, w) => a + popcount(w), 0);

  const simple = (id: string, title: string, group: string, list: { id: number; name: string; rarity: number }[], rec: Record<number, number>, note: string): Section => ({
    id, title, group, cols: ["Found", "Rarity"], hideZero: true, limit: 10,
    note: `${fmt(Object.keys(rec).length)} of ${fmt(list.length)} kinds. ${note}`,
    rows: list.filter((x) => rec[x.id]).map((x) => ({ key: `${id}${x.id}`, name: x.name, color: rarityColor(x.rarity), vals: [rec[x.id], rarityName(x.rarity)] })),
  });

  const out: Section[] = [
    { id: "variants", tiles: true, title: "Planets by variant", group: "Variants", total: true, cols: ["Scanned", "Entries", "Forms", "In vault"],
      note: "Scanned: planets you found in that variant. Entries: Codex entries owned in it. Forms: every colour and mutation combo. In vault: copies held now.",
      rows: [0, 1, 2, 3, 4, 5, 6, 7].map((v) => vRow(v, [scanned[v], entries[v], forms[v], vault[v]])) },
    { id: "garden", tiles: true, title: "Garden by variant", group: "Variants", total: true, cols: ["Seeds held", "Seed forms", "Mini forms", "Specials"],
      rows: [0, 1, 2, 3, 4, 5, 6, 7].map((v) => vRow(v, [seedsHeld[v], seedForms[v], miniForms[v], specials[v]])) },
    { id: "tiers", title: "Planets by rarity", group: "Rarity", total: true, cols: ["Scanned", "Codex", "Of"],
      rows: TIERS.map((t) => ({ key: `t${t.id}`, name: t.name, color: t.color, vals: [tierFinds[t.id], CODEX.filter((e) => e.tier === t.id && s.found[e.id]).length, CODEX.filter((e) => e.tier === t.id).length] })) },
    { id: "mutrar", title: "Mutations by rarity", group: "Mutations", total: true, cols: ["Kinds seen", "Of", "Times seen"],
      rows: [0, 1, 2, 3, 4, 5].map((r) => {
        const ms = MUTATIONS.filter((m) => Math.min(5, m.rarity) === r);
        return { key: `mr${r}`, name: rarityName(r), color: rarityColor(r), vals: [ms.filter((m) => c.mutsSeen[m.id]).length, ms.length, ms.reduce((a, m) => a + (c.mutsSeen[m.id] ?? 0), 0)] };
      }) },
    { id: "muts", title: "Every mutation", group: "Mutations", cols: ["Seen", "Forms", "Rarity", "First seen"], limit: 25,
      note: `${fmt(Object.keys(c.mutsSeen).length)} of ${fmt(MUTATIONS.length)} mutations seen. Search to find any of them.`,
      rows: MUTATIONS.map((m) => ({ key: `m${m.id}`, name: m.name, color: m.color, vals: [c.mutsSeen[m.id] ?? 0, mutForms.get(m.id) ?? 0, rarityName(m.rarity), mutFirst.has(m.id) ? dateStr(mutFirst.get(m.id)!) : "—"] })).sort((a, b) => (b.vals[0] as number) - (a.vals[0] as number)) },
    { id: "strains", title: "Colour forms", group: "Forms", total: true, cols: ["Entries", "Of"], note: "How many Codex entries you own in each colour form.",
      rows: STRAINS.map((st, i) => ({ key: `st${i}`, name: st.name, color: st.color, vals: [strainEntries[i], CODEX.length] })) },
    { id: "chapters", title: "Codex chapters", group: "Worlds", total: true, cols: ["Found", "Of"],
      rows: Object.keys(CHAPTER_NAMES).map((ch) => ({ key: ch, name: CHAPTER_NAMES[ch], vals: [CODEX.filter((e) => e.chapter === ch && s.found[e.id]).length, CODEX.filter((e) => e.chapter === ch).length] })) },
    { id: "arch", title: "Archetypes", group: "Worlds", total: true, cols: ["Planets", "Codex", "Of"],
      rows: ARCHETYPES.map((a) => ({ key: a.id, name: a.name, vals: [archPlanets.get(a.id) ?? 0, CODEX.filter((e) => e.archetype === a.id && s.found[e.id]).length, CODEX.filter((e) => e.archetype === a.id).length] })).sort((a, b) => (b.vals[0] as number) - (a.vals[0] as number)) },
    { id: "traits", title: "Traits and anomalies", group: "Worlds", cols: ["Planets", "Share"],
      rows: TRAITS.map((t, i) => ({ key: t.id, name: t.name, color: t.anomaly ? "#ff8ad8" : undefined, sub: t.anomaly ? "Anomaly" : undefined, vals: [traitN[i], finds.length ? `${((traitN[i] / finds.length) * 100).toFixed(1)}%` : "0%"] })).sort((a, b) => (b.vals[0] as number) - (a.vals[0] as number)) },
    { id: "starsys", title: "Systems by star class", group: "Galaxies", total: true, cols: ["Systems"],
      rows: STARS.map((x) => ({ key: x.id, name: x.name, color: x.color, vals: [starSys.get(x.id) ?? 0] })).sort((a, b) => (b.vals[0] as number) - (a.vals[0] as number)) },
    { id: "galaxies", title: "Galaxies", group: "Galaxies", total: true, cols: ["Systems", "Of", "Planets", "Hall"],
      note: "Galaxies keep growing: a new wave of systems opens at 60% charted.",
      rows: gals.map((g, i) => ({ key: `g${i}`, name: g.name, sub: s.unlocked.includes(i) ? ((s.frontier?.[i] ?? 0) ? `${s.frontier![i]} frontier wave${s.frontier![i] === 1 ? "" : "s"}` : undefined) : "Locked",
        vals: [galSys[i] ?? 0, g.systemCount, galPlanets[i] ?? 0, (c.hallTier[i] ?? 0) ? HALL_TIERS[(c.hallTier[i] ?? 1) - 1]?.name ?? "—" : "—"] })) },
    { id: "seeds", title: "Seeds", group: "Seeds and minis", total: true, cols: ["Held", "Forms", "Minis grown"], hideZero: true, limit: 10,
      note: `${fmt(Object.keys(c.combos).filter((x) => x[0] === "s").length)} of ${fmt(SEEDS.length)} seeds discovered. Each grows ${fmt(MINIS_PER_SEED)} different minis.`,
      rows: SEEDS.map((sd) => {
        const held = Object.entries(c.sbag).filter(([key]) => Number(key.split(":")[0]) === sd.id).reduce((a, [, n]) => a + n, 0);
        return { key: `sd${sd.id}`, name: sd.name, color: sd.color, vals: [held, c.combos[`s:${sd.id}`]?.length ?? 0, minisGrown(sd.id)] };
      }).filter((r) => r.vals.some((v) => v)).sort((a, b) => (b.vals[2] as number) - (a.vals[2] as number) || (b.vals[0] as number) - (a.vals[0] as number)) },
    simple("moons", "Moon types", "Life and moons", MOON_TYPES, c.moons, "Times seen on charted worlds."),
    simple("creatures", "Life forms", "Life and moons", CREATURES, c.creatures, "Times spotted."),
    simple("minerals", "Minerals", "Life and moons", MINERALS, c.minerals, "Deposits found."),
    simple("rings", "Ring styles", "Life and moons", RING_STYLES, c.rings, "Times seen."),
    { id: "consts", title: "Constellations", group: "Life and moons", cols: ["Named"], hideZero: true, limit: 10, note: `${fmt(Object.keys(c.consts).length)} charted.`,
      rows: Object.entries(c.consts).map(([id, t]) => ({ key: `c${id}`, name: c.constNames[Number(id)] ?? `Constellation ${Number(id) + 1}`, vals: [dateStr(t)] })) },
    { id: "myths", title: "Mythic worlds", group: "Legends", cols: ["Found"], hideZero: true, limit: 10, note: `${Object.keys(c.myths).length} of ${MYTHS.length}.`,
      rows: MYTHS.filter((m) => c.myths[m.id]).map((m) => ({ key: `my${m.id}`, name: m.name, color: m.color, vals: [dateStr(c.myths[m.id])] })) },
    { id: "seasonal", title: "Seasonal worlds", group: "Legends", cols: ["Found"], hideZero: true, limit: 10, note: `${Object.keys(c.seasonal).length} of ${SEASONAL.length}.`,
      rows: SEASONAL.filter((m) => c.seasonal[m.id]).map((m) => ({ key: `se${m.id}`, name: m.name, color: m.color, vals: [dateStr(c.seasonal[m.id])] })) },
    { id: "hybrids", title: "Hybrids", group: "Legends", cols: ["Made"], hideZero: true, limit: 10, note: `${Object.keys(c.hybrids).length} of ${HYBRIDS.length}. ${fmt(c.fusions)} fusions in total.`,
      rows: HYBRIDS.filter((m) => c.hybrids[m.id]).map((m) => ({ key: `hy${m.id}`, name: m.name, color: m.color, vals: [c.hybrids[m.id]] })) },
    { id: "items", title: "Items held", group: "Items", cols: ["Held"], hideZero: true,
      rows: [
        ...Object.entries(s.items).filter(([, n]) => n > 0).map(([id, n]) => ({ key: `i${id}`, name: ITEM_BY_ID[id]?.name ?? id, vals: [n] })),
        ...TIERS.map((t) => ({ key: `fr${t.id}`, name: `${t.name} fragments`, color: t.color, vals: [s.fragments[t.id] ?? 0] })),
      ].filter((r) => r.vals[0]) },
    { id: "frames", title: "Card frames", group: "Items", cols: ["Rarity"], hideZero: true, note: `${Object.keys(c.frames).length} of ${FRAMES.length}.`,
      rows: FRAMES.filter((f) => c.frames[f.id]).map((f) => ({ key: `fm${f.id}`, name: f.name, color: rarityColor(f.rarity), vals: [rarityName(f.rarity)] })) },
    { id: "scans", title: "Scans by type", group: "Activity", total: true, cols: ["Scans"],
      rows: MODE_NAMES.map((n, i) => ({ key: `sm${i}`, name: n, vals: [scansByMode[i] ?? 0] })) },
    { id: "activity", title: "Everything you've done", group: "Activity", cols: ["Total"],
      rows: ([
        ["Play time", dur(s.playMs)], ["Sessions", s.sessions.length], ["Days logged in", s.daily.total], ["Login streak", s.daily.streak],
        ["Systems charted", Object.keys(s.scanned).length], ["Planets catalogued", finds.length], ["Codex entries", Object.values(s.found).filter(Boolean).length],
        ["Perfect locks", k.perfect], ["Good locks", k.good], ["Missed locks", k.miss], ["Best perfect streak", k.bestStreak],
        ["Probe volleys", k.probes], ["Leads followed", k.leadsUsed], ["Rescans", k.rescans], ["Warps", k.warps],
        ["Contracts done", k.contracts], ["Expeditions", k.expeditions], ["Autopilot scans", k.autoScans],
        ["Forged", k.forged], ["Shiny infusions", k.infused], ["Copies recycled", k.recycled], ["Caches opened", k.crates],
        ["Boosts used", k.boostsUsed], ["Trader purchases", k.traderBuys], ["Harvests", c.harvests], ["Fusions", c.fusions],
        ["Auctions won", c.auctionsWon], ["Museum stardust earned", c.museumEarned], ["Special finds", c.specials.length], ["Lore pages", c.lore],
        ["Achievements", Object.keys(s.ach).length], ["Badges", c.badges.length], ["Charter XP", s.xp], ["Stardust banked", Math.floor(s.stardust)],
      ] as [string, number | string][]).map(([n, v]) => ({ key: n, name: n, vals: [v] })) },
    { id: "dust", title: "Stardust by source", group: "Activity", cols: ["Earned", "Spent"], total: true,
      rows: [...dustBy.entries()].sort((a, b) => b[1][0] + b[1][1] - (a[1][0] + a[1][1])).map(([src, [e, sp]]) => ({ key: `d${src}`, name: sourceNames[src] ?? src.replace(/^./, (x) => x.toUpperCase()), vals: [Math.round(e), Math.round(sp)] })) },
    { id: "achs", title: "Achievements", group: "Profile", cols: ["Earned"], hideZero: true, limit: 10, note: `${Object.keys(s.ach).length} of ${ACHIEVEMENTS.length}.`,
      rows: Object.entries(s.ach).sort((a, b) => b[1] - a[1]).map(([id, t]) => ({ key: `a${id}`, name: ACHIEVEMENTS.find((a) => a.id === id)?.name ?? id, vals: [dateStr(t)] })) },
    { id: "badges", title: "Badges", group: "Profile", cols: [""], hideZero: true, note: `${c.badges.length} of ${BADGES.length}.`,
      rows: c.badges.map((id) => ({ key: `b${id}`, name: BADGES.find((b) => b.id === id)?.name ?? id, vals: ["✓"] })) },
  ];
  if (s.mv) {
    out.push(
      { id: "rifts", title: "Rift worlds", group: "Multiverse", cols: ["Found"], note: `${Object.keys(s.mv.rifts).length} of ${RIFTS.length}.`, rows: RIFTS.map((r) => ({ key: `r${r.id}`, name: r.name, color: r.color, vals: [s.mv!.rifts[r.id] ? dateStr(s.mv!.rifts[r.id]) : "—"] })) },
      { id: "limited", title: "Limited mutations", group: "Multiverse", cols: ["Found"], note: `${Object.keys(s.mv.limited).length} of ${LIMITED.length}.`, rows: LIMITED.map((r) => ({ key: `l${r.id}`, name: r.name, color: r.color, vals: [s.mv!.limited[r.id] ?? 0] })) },
      { id: "pets", title: "Companions", group: "Multiverse", cols: ["Level"], hideZero: true, note: `${Object.keys(s.mv.pets).length} of ${PETS.length}.`, rows: PETS.filter((p) => s.mv!.pets[p.id]).map((p) => ({ key: `p${p.id}`, name: p.name, color: p.color.startsWith("#") ? p.color : `#${p.color}`, vals: [s.mv!.pets[p.id]] })) },
    );
  }
  return out;
}

/** Codex entries of one chapter (or rarity), found first. */
export function chapterSection(s: SaveData, chapter: string): Section {
  const list = CODEX.filter((e) => e.chapter === chapter);
  return {
    id: `ch:${chapter}`, title: `All ${CHAPTER_NAMES[chapter]?.toLowerCase() ?? chapter}`, group: "", cols: ["Found", "Rarity"], limit: 15,
    rows: list.map((e) => ({ key: e.id, name: e.name, color: TIERS[e.tier].color, sub: e.group, vals: [s.found[e.id] ?? 0, TIERS[e.tier].name] }))
      .sort((a, b) => (b.vals[0] as number) - (a.vals[0] as number) || a.name.localeCompare(b.name)),
  };
}

// ---------------------------------------------------------------- section views (Crystal Forge style: stat tiles, bar charts, tables)
const isNum = (v: unknown): v is number => typeof v === "number";
const show = (v: number | string) => (isNum(v) ? fmt(v) : v);
/** Turn a row's columns into a headline value and small labelled facts; "Of" columns merge into the one before as "a / b". */
function facts(sec: Section, r: Row) {
  const out: { label: string; value: string; frac?: number; raw?: number }[] = [];
  sec.cols.forEach((c, i) => {
    if (c === "Of" && out.length) {
      const prev = out[out.length - 1];
      const a = r.vals[i - 1], b = r.vals[i];
      prev.value = `${show(a)} / ${show(b)}`;
      if (isNum(a) && isNum(b) && b > 0) prev.frac = a / b;
      return;
    }
    out.push({ label: c, value: show(r.vals[i]), raw: isNum(r.vals[i]) ? (r.vals[i] as number) : undefined });
  });
  return out;
}
const Dot = ({ c }: { c?: string }) => <i className="cl-dot" style={{ background: c ?? "var(--hair-2)" }} />;

export function StatTable({ sec, query = "", bare }: { sec: Section; query?: string; bare?: boolean }) {
  const [az, setAz] = useState<"most" | "az">("most");
  const [all, setAll] = useState(false);
  const q = query.trim().toLowerCase();
  let rows = q ? sec.rows.filter((r) => r.name.toLowerCase().includes(q) || (r.sub ?? "").toLowerCase().includes(q)) : sec.rows;
  if (az === "az") rows = [...rows].sort((a, b) => a.name.localeCompare(b.name));
  if (q && !rows.length) return null;
  const totals = sec.total && rows.length > 1 ? sec.cols.map((c, i) => (c !== "Of" && rows.every((r) => isNum(r.vals[i])) ? rows.reduce((a, r) => a + (r.vals[i] as number), 0) : null)) : null;
  const totalLine = totals && <div className="cl-total">{sec.cols.map((c, i) => (totals[i] === null ? null : <span key={c}><b>{fmt(totals[i]!)}</b> {c.toLowerCase()}</span>))}</div>;
  const mode = sec.tiles ? "tiles" : !sec.limit && rows.length <= 20 && rows.every((r) => isNum(r.vals[0])) ? "bars" : "table";
  const limit = sec.limit ?? 25;
  const shown = all || q || mode !== "table" ? rows : rows.slice(0, limit);

  let body: ReactNode;
  if (mode === "tiles") {
    body = (
      <div className="cl-tiles">
        {shown.map((r) => {
          const f = facts(sec, r);
          return (
            <div key={r.key} className="cl-tile" style={{ ["--c" as string]: r.color ?? "var(--accent)" }}>
              <div className="cl-tile-name">{r.name}</div>
              <div className="cl-tile-big">{f[0].value}</div>
              <div className="cl-tile-lab">{f[0].label}</div>
              {f.length > 1 && <div className="cl-tile-facts">{f.slice(1).map((x) => <span key={x.label}>{x.label} <b>{x.value}</b></span>)}</div>}
              {r.sub && <div className="cl-tile-sub">{r.sub}</div>}
            </div>
          );
        })}
      </div>
    );
  } else if (mode === "bars") {
    const fr = sec.cols[1] === "Of";
    body = (
      <HBars
        max={fr ? 1 : undefined}
        rows={shown.map((r) => {
          const f = facts(sec, r);
          const rest = f.slice(1).filter((x) => x.value !== "").map((x) => (x.label ? `${x.label} ${x.value}` : x.value)).join(" · ");
          return {
            label: <span className="hb-name"><Dot c={r.color} />{r.name}</span>,
            sub: [r.sub, rest].filter(Boolean).join(" · ") || undefined,
            value: fr ? f[0].frac ?? 0 : (r.vals[0] as number),
            right: f[0].value,
          };
        })}
      />
    );
  } else {
    body = (
      <>
        <div className="table-wrap">
          <table className="table cl-table">
            <thead><tr><th>Name</th>{sec.cols.map((c, i) => <th key={i} className={rows.some((r) => isNum(r.vals[i])) ? "r" : ""}>{c}</th>)}</tr></thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.key} className={r.vals[0] === 0 ? "faint" : ""}>
                  <td><span className="cl-cell"><Dot c={r.color} /><span className="ellipsis">{r.name}</span>{r.sub && <small>{r.sub}</small>}</span></td>
                  {r.vals.map((v, i) => <td key={i} className={isNum(v) ? "r num" : "muted"}>{show(v)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {shown.length === 0 && <div className="chart-empty">Nothing yet.</div>}
        {!q && rows.length > limit && <button className="btn block cl-more" onClick={() => setAll(!all)}>{all ? "Show fewer" : `Show all ${fmt(rows.length)}`}</button>}
      </>
    );
  }
  return (
    <div className="card cl">
      <div className="cl-head">
        <div className="grow" style={{ minWidth: 0 }}>
          <h3>{sec.title}</h3>
          {totalLine}
        </div>
        {mode === "table" && rows.length > 3 && <Seg value={az} onChange={setAz} options={[{ id: "most", label: `Most ${sec.cols[0].toLowerCase()}` }, { id: "az", label: "A–Z" }]} />}
      </div>
      {sec.note && <p className="small muted stat-note">{sec.note}</p>}
      {body}
      {bare ? null : null}
    </div>
  );
}

// ---------------------------------------------------------------- headline numbers per topic
export interface StatBox { label: string; value: string; sub?: string; accent?: string }
function groupStats(s: SaveData, g: string): StatBox[] {
  const c = s.col;
  const finds = s.log.finds.filter((f) => f[5] !== 3);
  if (g === "Variants") {
    const v = finds.filter((f) => (f[10] ?? 0) > 0).length, sh = finds.filter((f) => (f[10] ?? 0) >= 4).length;
    const best = finds.reduce((m, f) => Math.max(m, VARIANTS[f[10] ?? 0].odds), 1);
    return [
      { label: "Variant planets", value: fmt(v), sub: `${finds.length ? ((v / finds.length) * 100).toFixed(1) : 0}% of finds` },
      { label: "Shiny planets", value: fmt(sh), sub: "1 in 250 base odds" },
      { label: "Rarest variant", value: VARIANTS.find((x) => x.odds === best)?.name ?? "Normal", sub: best > 1 ? `1 in ${fmt(best)}` : "none yet" },
      { label: "Copies in vault", value: fmt(Object.values(s.inv).reduce((a, inv) => a + inv.reduce((x, y) => x + y, 0), 0)) },
    ];
  }
  if (g === "Mutations") {
    const seen = Object.keys(c.mutsSeen).length, times = Object.values(c.mutsSeen).reduce((a, b) => a + b, 0);
    const rarest = MUTATIONS.filter((m) => c.mutsSeen[m.id]).sort((a, b) => b.rarity - a.rarity)[0];
    return [
      { label: "Mutations found", value: `${fmt(seen)} / ${fmt(MUTATIONS.length)}`, sub: `${((seen / MUTATIONS.length) * 100).toFixed(1)}%` },
      { label: "Mutated finds", value: fmt(times), sub: `base chance 1 in ${MUTATION_ODDS} per find` },
      { label: "Your mutation rate", value: times ? `1 in ${fmt(Math.round(finds.length / times))}` : "—", sub: "of all planets catalogued" },
      { label: "Rarest found", value: rarest?.name ?? "—", sub: rarest ? rarityName(rarest.rarity) : "none yet" },
    ];
  }
  if (g === "Worlds") return [
    { label: "Planets catalogued", value: fmt(finds.length) },
    { label: "Codex entries", value: `${fmt(Object.values(s.found).filter(Boolean).length)} / ${fmt(CODEX.length)}` },
    { label: "Archetypes", value: `${new Set(CODEX.filter((e) => s.found[e.id] && e.archetype).map((e) => e.archetype)).size} / ${ARCHETYPES.length}` },
  ];
  if (g === "Galaxies") {
    const gals = getGalaxies(s.seed);
    return [
      { label: "Systems charted", value: fmt(Object.keys(s.scanned).length), sub: `of ${fmt(gals.reduce((a, x) => a + x.systemCount, 0))} so far` },
      { label: "Galaxies open", value: `${s.unlocked.length} / ${gals.length}` },
      { label: "Frontier waves", value: fmt(Object.values(s.frontier ?? {}).reduce((a, b) => a + b, 0)), sub: "new systems open at 60% charted" },
    ];
  }
  return [];
}

// ---------------------------------------------------------------- "All totals" tab
const GROUP_ICON: Record<string, string> = {
  Variants: "sparkle", Rarity: "star", Mutations: "dna", Forms: "layers", Worlds: "globe", Galaxies: "galaxy", "Seeds and minis": "seed",
  "Life and moons": "moon", Legends: "crown", Items: "gem", Activity: "target", Profile: "trophy", Multiverse: "orb",
};
export function AllTotals({ s, sourceNames }: { s: SaveData; sourceNames: Record<string, string> }) {
  const secs = useMemo(() => buildSections(s, sourceNames), [s.log.finds.length, s.log.scans.length, Object.keys(s.col.combos).length, s.col.specials.length, s.updated]);
  const [q, setQ] = useState("");
  const groups = Array.from(new Set(secs.map((x) => x.group)));
  const [grp, setGrp] = useState(groups[0]);
  const searching = q.trim().length > 0;
  const shown = searching ? secs : secs.filter((x) => x.group === grp);
  const hits = searching ? secs.reduce((a, x) => a + x.rows.filter((r) => r.name.toLowerCase().includes(q.trim().toLowerCase())).length, 0) : 0;
  const boxes = searching ? [] : groupStats(s, grp);
  return (
    <div className="cl-page">
      <aside className="cl-side">
        <div className="cl-search">
          <Glyph name="search" size={14} />
          <input placeholder="Search every stat" value={q} onChange={(e) => setQ(e.target.value)} />
          {q && <button className="plain" onClick={() => setQ("")} aria-label="Clear">✕</button>}
        </div>
        <nav className="cl-nav">
          {groups.map((g) => (
            <button key={g} className={!searching && grp === g ? "on" : ""} onClick={() => { setGrp(g); setQ(""); }}>
              <Glyph name={GROUP_ICON[g] ?? "dot"} size={15} /><span>{g}</span>
            </button>
          ))}
        </nav>
      </aside>
      <div className="cl-body">
        <div className="cl-title">{searching ? <>{fmt(hits)} result{hits === 1 ? "" : "s"} for “{q.trim()}”</> : grp}</div>
        {boxes.length > 0 && <div className="stat-grid cl-stats">{boxes.map((b) => <Stat key={b.label} label={b.label} value={b.value} sub={b.sub} accent={b.accent} />)}</div>}
        {shown.map((x) => <StatTable key={`${x.id}:${grp}`} sec={x} query={q} />)}
        {searching && hits === 0 && <div className="card small muted">Nothing matches that. Try a mutation, variant, galaxy or counter name.</div>}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- popups
/** A Crystal Forge style detail popup: headline stat tiles, a short explanation, then charts and tables. */
export function InfoPopup({ title, icon, stats, blurb, children, onClose, footer }: {
  title: ReactNode; icon?: string; stats: StatBox[]; blurb?: ReactNode; children?: ReactNode; onClose: () => void; footer?: ReactNode;
}) {
  return (
    <Modal onClose={onClose} wide className="cat-modal" title={<span className="row gap-s">{icon && <Ico i={icon} size={18} />}{title}</span>}>
      <div className="stat-grid cl-stats">{stats.map((b) => <Stat key={b.label} label={b.label} value={b.value} sub={b.sub} accent={b.accent} />)}</div>
      {blurb && <div className="cat-blurb">{blurb}</div>}
      <div className="cat-body">{children}</div>
      {footer && <div className="row" style={{ marginTop: 14 }}>{footer}</div>}
    </Modal>
  );
}

export interface DetailCat { key: string; name: string; icon: string; found: number; total: number; blurb: string; go: [string, string?] }
const DETAIL: Record<string, string[]> = {
  codex: ["chapters", "tiers"], planets: ["arch", "ch:planets"], colossal: ["ch:colossal"], anomalies: ["traits", "ch:anomalies"], stars: ["starsys", "ch:stars"], phen: ["ch:phenomena"],
  arch: ["arch"], forms: ["strains"], variants: ["variants"], muts: ["mutrar", "muts"], pcombos: ["variants", "strains", "mutrar"],
  seeds: ["seeds"], scombos: ["garden"], minis: ["seeds"], mcombos: ["garden"], systems: ["galaxies", "starsys"], galaxies: ["galaxies"],
  moons: ["moons"], life: ["creatures"], minerals: ["minerals"], rings: ["rings"], consts: ["consts"], myths: ["myths"], seasonal: ["seasonal"],
  hybrids: ["hybrids"], lore: [], frames: ["frames"], ach: ["achs"], badges: ["badges"], halls: ["galaxies"], mastery: ["galaxies"],
  "tier:0": ["tiers"], "tier:1": ["tiers"], "tier:2": ["tiers"], "tier:3": ["tiers"], "tier:4": ["tiers"], "tier:5": ["tiers"], "tier:6": ["tiers"],
};
const CODEX_CATS: Record<string, string | null> = { codex: null, planets: "planets", colossal: "colossal", anomalies: "anomalies", stars: "stars", phen: "phenomena" };

export function CatDetail({ cat, s, steps, goName, onGo, onClose, sourceNames }: {
  cat: DetailCat; s: SaveData; steps: number[]; goName?: string; onGo?: () => void; onClose: () => void; sourceNames: Record<string, string>; ring?: ReactNode;
}) {
  const secs = useMemo(() => {
    const all = buildSections(s, sourceNames);
    return (DETAIL[cat.key] ?? []).map((id) => (id.startsWith("ch:") ? chapterSection(s, id.slice(3)) : all.find((x) => x.id === id))).filter(Boolean) as Section[];
  }, [cat.key]);
  const growth = useMemo(() => {
    if (!(cat.key in CODEX_CATS)) return null;
    const ch = CODEX_CATS[cat.key];
    const pts: [number, number][] = [];
    let n = 0;
    for (const f of s.log.finds) if (f[5] === 0 && (!ch || CODEX_BY_ID[f[2]]?.chapter === ch)) pts.push([f[0], ++n]);
    return pts.length > 1 ? pts : null;
  }, [cat.key]);
  const next = steps.find((n) => n > cat.found);
  const pctv = (cat.found / Math.max(1, cat.total)) * 100;
  return (
    <InfoPopup title={cat.name} icon={cat.icon} onClose={onClose}
      stats={[
        { label: "Found", value: fmt(cat.found), sub: `${pctv === 0 ? "0" : pctv < 0.1 ? "<0.1" : pctv.toFixed(pctv < 10 ? 1 : 0)}% complete` },
        { label: "Possible", value: fmt(cat.total) },
        { label: "Still to find", value: fmt(Math.max(0, cat.total - cat.found)) },
        { label: "Next milestone", value: next ? fmt(next) : "Done", sub: next ? `${fmt(next - cat.found)} to go` : "every milestone reached" },
      ]}
      blurb={<>
        <p className="small muted" style={{ margin: "0 0 8px" }}>{cat.blurb}</p>
        <div className="disc-steps">{steps.map((n) => <span key={n} className={cat.found >= n ? "on" : ""}><Glyph name={cat.found >= n ? "check" : "lock"} size={10} />{fmt(n)}</span>)}</div>
      </>}
      footer={onGo && <button className="btn primary" onClick={onGo}>Go to {goName}</button>}
    >
      {growth && <div className="card"><h3>Discovered over time</h3><LineChart series={[{ name: cat.name, color: "#7cf7c8", points: growth }]} xFmt={(t) => dateStr(t)} /></div>}
      {secs.map((x) => <StatTable key={x.id} sec={x} />)}
      {cat.key === "lore" && <div className="card small">You've collected {fmt(s.col.lore)} lore pages. Read them in the Codex under Legends.</div>}
    </InfoPopup>
  );
}
