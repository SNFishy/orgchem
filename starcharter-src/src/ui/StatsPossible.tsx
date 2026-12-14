// "What's out there": everything that can be discovered, how big each pool is, and how much of it you've found.
import { useMemo, useState, type ReactNode } from "react";
import { ARCHETYPES, CODEX, STARS, STRAINS, TIERS, VARIANTS } from "../gen/catalog";
import { getGalaxies, getPlanets, getSystems } from "../gen/universe";
import {
  CREATURES, FRAMES, HYBRIDS, LORE, MINERALS, MINIS_PER_SEED, MINI_TOTAL, MOON_TYPES, MUTATIONS, MUTATION_ODDS, MYTHS, RING_STYLES, SEASONAL, SEASONAL_ODDS, SEEDS,
  rarityName,
} from "../gen/collect";
import { LIMITED, LIMITED_ODDS, PETS, PET_ODDS, RIFTS, RIFT_ODDS } from "../gen/multi";
import { BADGES, COLLECTION_TOTALS, PLANET_COMBOS_PER, VM_PER, colStats, comboTotals } from "../game/collect";
import { ACHIEVEMENTS } from "../game/economy";
import { codexCount } from "../game/store";
import type { SaveData } from "../game/types";
import { HBars } from "./charts";
import { fmt } from "./common";
import { Ico } from "./icons";
import { InfoPopup, StatTable, chapterSection, openRef, type Section, type StatBox } from "./StatsMore";
import { openDetail } from "./Detail";
import { CatalogGrid } from "./Catalog";

interface Pool {
  key: string; name: string; icon: string; group: string; total: number; found: number; color: string;
  how: string; odds?: [string, string]; detail?: (s: SaveData) => ReactNode;
}
const pctS = (a: number, b: number) => {
  const p = (a / Math.max(1, b)) * 100;
  return p === 0 ? "0%" : p < 0.01 ? "<0.01%" : p < 10 ? `${p.toFixed(p < 1 ? 2 : 1)}%` : `${Math.floor(p)}%`;
};
const Card = ({ title, note, children }: { title: string; note?: string; children: ReactNode }) => (
  <div className="card"><h3>{title}</h3>{note && <p className="small muted stat-note">{note}</p>}{children}</div>
);

/** Planets that exist right now, counted across every galaxy (the frontier adds more over time). */
function universeCensus(seed: number) {
  const gals = getGalaxies(seed);
  const perGal = gals.map((g) => {
    const sys = getSystems(seed, g);
    return { name: g.name, systems: sys.length, planets: sys.reduce((a, x) => a + x.planetCount, 0) };
  });
  const byStar = new Map<string, number>();
  const perSys = Array(10).fill(0);
  for (const g of gals) for (const x of getSystems(seed, g)) { byStar.set(x.star, (byStar.get(x.star) ?? 0) + 1); perSys[x.planetCount]++; }
  return { perGal, byStar, perSys, planets: perGal.reduce((a, x) => a + x.planets, 0), systems: perGal.reduce((a, x) => a + x.systems, 0) };
}
/** Copies of each Codex entry that exist in the open galaxies (generates the planets, so only run on demand). */
function codexCensus(s: SaveData) {
  const gals = getGalaxies(s.seed);
  const n = new Map<string, number>();
  let planets = 0;
  for (const gi of s.unlocked) for (const sys of getSystems(s.seed, gals[gi])) for (const p of getPlanets(s.seed, sys)) { n.set(p.codexId, (n.get(p.codexId) ?? 0) + 1); planets++; }
  return { n, planets };
}

const rarityBars = (list: { id: number; rarity: number }[], has: (id: number) => boolean) =>
  [0, 1, 2, 3, 4, 5, 6].map((r) => {
    const all = list.filter((x) => Math.min(6, x.rarity) === r);
    const got = all.filter((x) => has(x.id)).length;
    return { r, all: all.length, got };
  }).filter((x) => x.all > 0).map((x) => ({ label: rarityName(x.r), value: x.got / x.all, right: `${fmt(x.got)} / ${fmt(x.all)}`, sub: pctS(x.got, x.all) }));

function simplePool(key: string, name: string, icon: string, group: string, list: { id: number; name: string; rarity: number; color: string; blurb?: string }[], rec: Record<number, number>, color: string, how: string, kind: string, grid = true): Pool {
  return {
    key, name, icon, group, color, how, total: list.length, found: Object.keys(rec).length,
    detail: () => (
      <>
        <Card title="Found by rarity"><HBars max={1} rows={rarityBars(list, (id) => !!rec[id])} /></Card>
        {grid ? <div className="card"><h3>Every one</h3><CatalogGrid unit={name.toLowerCase()} items={list.map((x) => ({ ref: `${kind}:${x.id}`, name: x.name, rarity: x.rarity, have: rec[x.id] ?? 0, blurb: x.blurb, color: x.color }))} /></div>
          : <StatTable sec={{ id: key, title: `Every ${name.toLowerCase().replace(/s$/, "")}`, group: "", cols: ["Found", "Rarity"], limit: 25,
          rows: list.map((x) => ({ key: `${key}${x.id}`, ref: `${kind}:${x.id}`, name: x.name, color: x.color, vals: [rec[x.id] ? "Found" : "—", rarityName(x.rarity)] })) }} />}
      </>
    ),
  };
}

export function Possible({ s }: { s: SaveData }) {
  const [open, setOpen] = useState<string | null>(null);
  const census = useMemo(() => universeCensus(s.seed), [s.seed, Object.values(s.frontier ?? {}).join(",")]);
  const c = s.col;
  const cs = colStats(s);
  const ct = comboTotals(c);
  const finds = s.log.finds.filter((f) => f[5] !== 3);
  const varForms = Object.values(s.vars).reduce((a, m) => { let n = 0; for (let b = m; b; b &= b - 1) n++; return a + n; }, 0);
  const seedsFound = Object.keys(c.combos).filter((k) => k.startsWith("s:")).length;
  const strainW = STRAINS.reduce((a, x) => a + x.weight, 0);

  const pools: Pool[] = [
    {
      key: "planets", name: "Planets in the universe", icon: "g:planet", group: "The universe", color: "#5ec8ff", total: census.planets, found: finds.length,
      how: `Every planet orbiting the ${fmt(census.systems)} star systems that exist right now. Each galaxy opens a new wave of systems once you've charted 60% of it, so this number keeps growing forever.`,
      detail: () => {
        const charted = new Array(census.perGal.length).fill(0);
        for (const f of finds) charted[Number(f[1].split("-")[0])]++;
        return (
          <>
            <Card title="Planets charted in each galaxy"><HBars max={1} rows={census.perGal.map((g, i) => ({ label: g.name, value: charted[i] / Math.max(1, g.planets), right: `${fmt(charted[i])} / ${fmt(g.planets)}`, sub: `${fmt(g.systems)} systems${s.unlocked.includes(i) ? "" : " · locked"}`, onClick: () => openRef(`gal:${i}`) }))} /></Card>
            <div className="two-col">
              <Card title="Planets per system" note="How many planets each star system has."><HBars rows={census.perSys.map((n, k) => ({ label: `${k} planet${k === 1 ? "" : "s"}`, value: n })).filter((r) => r.value)} /></Card>
              <Card title="Stars in the universe"><HBars rows={STARS.map((x) => ({ label: x.name, value: census.byStar.get(x.id) ?? 0, onClick: () => openRef(`star:${x.id}`) })).filter((r) => r.value).sort((a, b) => b.value - a.value)} /></Card>
            </div>
          </>
        );
      },
    },
    {
      key: "systems", name: "Star systems", icon: "g:target", group: "The universe", color: "#8fb8ff", total: census.systems, found: Object.keys(s.scanned).length,
      how: "Every star system across all galaxies. More appear at the edge of a galaxy as you chart it.",
      detail: () => {
        const ch = new Array(census.perGal.length).fill(0);
        for (const k of Object.keys(s.scanned)) ch[Number(k.split("-")[0])]++;
        return <Card title="Systems charted per galaxy"><HBars max={1} rows={census.perGal.map((g, i) => ({ label: g.name, value: ch[i] / Math.max(1, g.systems), right: `${fmt(ch[i])} / ${fmt(g.systems)}`, sub: (s.frontier?.[i] ?? 0) ? `${s.frontier![i]} frontier wave${s.frontier![i] === 1 ? "" : "s"}` : undefined, onClick: () => openRef(`gal:${i}`) }))} /></Card>;
      },
    },
    {
      key: "galaxies", name: "Galaxies", icon: "g:galaxy", group: "The universe", color: "#c8b0ff", total: census.perGal.length, found: s.unlocked.length,
      how: "Warp further out to open each galaxy. Each has its own museum hall.",
    },
    {
      key: "codex", name: "Codex entries", icon: "g:book", group: "Kinds of world", color: "#7cf7c8", total: CODEX.length, found: codexCount(s),
      how: "Every kind of planet, colossal world, anomaly, star and phenomenon.",
      detail: () => <CodexDetail s={s} />,
    },
    {
      key: "arch", name: "Archetypes", icon: "g:globe", group: "Kinds of world", color: "#5fd39a", total: ARCHETYPES.length,
      found: new Set(CODEX.filter((e) => s.found[e.id] && e.archetype).map((e) => e.archetype)).size,
      how: "The families of worlds, from barren rocks to living planets.",
      detail: () => <Card title="Entries found in each archetype"><HBars max={1} rows={ARCHETYPES.map((a) => { const all = CODEX.filter((e) => e.archetype === a.id); const got = all.filter((e) => s.found[e.id]).length; return { label: a.name, value: got / Math.max(1, all.length), right: `${got} / ${all.length}`, onClick: () => openDetail(`arch:${a.id}`) }; })} /></Card>,
    },
    {
      key: "forms", name: "Colour forms", icon: "g:layers", group: "Forms", color: "#5ec8ff", total: CODEX.length * STRAINS.length, found: ct.forms,
      how: `${fmt(CODEX.length)} Codex entries × ${STRAINS.length} colour forms.`,
      detail: () => <Card title="Chance of each colour form" note="The chance a planet rolls each colour."><HBars rows={STRAINS.map((x, i) => ({ label: x.name, value: x.weight / strainW, right: pctS(x.weight, strainW), sub: x.weight ? `1 in ${fmt(Math.round(strainW / x.weight))}` : undefined, onClick: () => openDetail(`strain:${i}`) }))} max={Math.max(...STRAINS.map((x) => x.weight / strainW))} /></Card>,
    },
    {
      key: "variants", name: "Variant forms", icon: "g:sparkle", group: "Forms", color: "#ff7ae0", total: CODEX.length * VARIANTS.length, found: varForms,
      how: `${fmt(CODEX.length)} Codex entries × 8 variants (Normal, Silver, Gold, Rainbow and their Shinies).`,
      detail: () => {
        const own = VARIANTS.map((v) => Object.values(s.vars).filter((m) => m & (1 << v.id)).length);
        return (
          <>
            <Card title="Entries owned in each variant"><HBars max={1} rows={VARIANTS.map((v) => ({ label: v.name, value: own[v.id] / CODEX.length, right: `${fmt(own[v.id])} / ${fmt(CODEX.length)}`, sub: v.id ? `1 in ${fmt(v.odds)} per planet` : "the usual form", onClick: () => openRef(`v:${v.id}`) }))} /></Card>
            <Card title="How many exist in the universe right now" note={`Expected number of each variant among the ${fmt(census.planets)} planets that exist now.`}>
              <HBars rows={VARIANTS.slice(1).map((v) => ({ label: v.name, value: census.planets / v.odds, right: fmt(Math.round(census.planets / v.odds)), onClick: () => openRef(`v:${v.id}`) }))} />
            </Card>
          </>
        );
      },
    },
    {
      key: "muts", name: "Mutations", icon: "g:dna", group: "Forms", color: "#ffb05e", total: MUTATIONS.length, found: Object.keys(c.mutsSeen).length,
      how: `${MUTATIONS.length} strange forms, from common Molten to mythic ones.`, odds: [`1 in ${MUTATION_ODDS}`, "planets you catalogue, before luck"],
      detail: () => <><Card title="Found by rarity"><HBars max={1} rows={rarityBars(MUTATIONS, (id) => !!c.mutsSeen[id]).map((r, i) => ({ ...r, onClick: () => openRef(`mutrar:${i}`) }))} /></Card><div className="card"><h3>Every mutation</h3><CatalogGrid unit="mutations" items={MUTATIONS.map((m) => ({ ref: `mut:${m.id}`, name: m.name, base: m.baseName, form: m.formWord, rarity: m.rarity, have: c.mutsSeen[m.id] ?? 0, blurb: m.blurb, color: m.color }))} /></div></>,
    },
    {
      key: "combos", name: "Planet combos", icon: "g:infinity", group: "Forms", color: "#ff7ae0", total: CODEX.length * PLANET_COMBOS_PER, found: ct.planets,
      how: `${fmt(CODEX.length)} entries × ${STRAINS.length} colours × 8 variants × ${fmt(MUTATIONS.length + 1)} mutation options (including none). Practically endless.`,
    },
    { key: "seeds", name: "Seeds", icon: "g:seed", group: "Garden", color: "#7dffb5", total: SEEDS.length, found: seedsFound, how: "Every seed you can plant in the Garden.",
      detail: () => <><Card title="Found by rarity"><HBars max={1} rows={rarityBars(SEEDS, (id) => !!c.combos[`s:${id}`])} /></Card><div className="card"><h3>Every seed</h3><CatalogGrid unit="seeds" items={SEEDS.map((x) => ({ ref: `seed:${x.id}`, name: x.name, base: x.baseName, form: x.formWord, rarity: x.rarity, have: c.combos[`s:${x.id}`]?.length ?? 0, blurb: x.blurb, color: x.color }))} /></div></> },
    { key: "seedforms", name: "Seed forms", icon: "g:sprout", group: "Garden", color: "#7dffb5", total: SEEDS.length * VM_PER, found: ct.seeds, how: `${fmt(SEEDS.length)} seeds × 8 variants × ${fmt(MUTATIONS.length + 1)} mutation options.` },
    { key: "minis", name: "Mini planets", icon: "g:orb", group: "Garden", color: "#9fffcf", total: MINI_TOTAL, found: cs.minis, how: `${fmt(SEEDS.length)} seeds × ${fmt(MINIS_PER_SEED)} different minis each.` },
    { key: "miniforms", name: "Mini forms", icon: "g:flower", group: "Garden", color: "#9fffcf", total: MINI_TOTAL * VM_PER, found: ct.minis, how: `${fmt(MINI_TOTAL)} minis × 8 variants × ${fmt(MUTATIONS.length + 1)} mutation options.` },
    simplePool("moons", "Moon types", "g:moon", "Life and moons", MOON_TYPES, c.moons, "#c8b0ff", "Every kind of moon that can orbit a charted world.", "moon"),
    simplePool("life", "Life forms", "g:paw", "Life and moons", CREATURES, c.creatures, "#7cf7c8", "Creatures living on habitable worlds.", "cr"),
    simplePool("minerals", "Minerals", "g:gem", "Life and moons", MINERALS, c.minerals, "#ffd36b", "Deposits found on charted worlds.", "min"),
    simplePool("rings", "Ring styles", "g:ring", "Life and moons", RING_STYLES, c.rings, "#8fd0ff", "Every kind of ring system.", "ring"),
    { key: "consts", name: "Constellations", icon: "g:constellation", group: "Life and moons", color: "#8fb8ff", total: COLLECTION_TOTALS.consts, found: cs.consts, how: "Chart every star in a pattern to name it." },
    simplePool("myths", "Mythic worlds", "g:crown", "Legends", MYTHS.map((m) => ({ ...m, rarity: 5 })), c.myths, "#ffd36b", "Legendary worlds you track down by following clues.", "myth", false),
    { ...simplePool("seasonal", "Seasonal worlds", "g:calendar", "Legends", SEASONAL.map((m) => ({ ...m, rarity: 4 })), c.seasonal, "#ff9a6b", "Each one only appears during its month.", "season", false), odds: [`1 in ${SEASONAL_ODDS}`, "finds during its month, before luck"] },
    simplePool("hybrids", "Hybrids", "g:fuse", "Legends", HYBRIDS.map((m) => ({ ...m, rarity: 3 })), c.hybrids, "#ff7ae0", "Fuse two worlds together in the Workshop.", "hybrid", false),
    { key: "lore", name: "Lore pages", icon: "g:scroll", group: "Legends", color: "#c9b48a", total: LORE.length, found: c.lore, how: "Fragments of the old charters, found while exploring." },
    ...(s.mv ? [
      { key: "rifts", name: "Rift worlds", icon: "g:aurora", group: "Multiverse", color: "#ff9fe0", total: RIFTS.length, found: Object.keys(s.mv.rifts).length, how: "Worlds stitched from two universes.", odds: [`1 in ${RIFT_ODDS}`, "systems scanned, once you've visited both universes"] },
      { key: "limited", name: "Limited mutations", icon: "g:star", group: "Multiverse", color: "#7fd0ff", total: LIMITED.length, found: Object.keys(s.mv.limited).length, how: "Each only appears during its event week.", odds: [`1 in ${LIMITED_ODDS}`, "finds during its event week"] },
      { key: "pets", name: "Companions", icon: "g:paw", group: "Multiverse", color: "#c8b0ff", total: PETS.length, found: Object.keys(s.mv.pets).length, how: "Creatures that follow your ship and boost your luck.", odds: [`1 in ${PET_ODDS}`, "garden harvests, before luck"] },
    ] as Pool[] : []),
    { key: "frames", name: "Card frames", icon: "g:card", group: "Profile", color: "#b27cff", total: FRAMES.length, found: Object.keys(c.frames).length, how: "Frames for your trading cards.",
      detail: () => <Card title="Found by rarity"><HBars max={1} rows={rarityBars(FRAMES.map((f, i) => ({ id: i, rarity: f.rarity })), (i) => !!c.frames[FRAMES[i].id])} /></Card> },
    { key: "ach", name: "Achievements", icon: "g:trophy", group: "Profile", color: "#8fb8ff", total: ACHIEVEMENTS.length, found: Object.keys(s.ach).length, how: "Milestones of every kind." },
    { key: "badges", name: "Badges", icon: "g:badge", group: "Profile", color: "#ffd36b", total: BADGES.length, found: c.badges.length, how: "Earned from your collection." },
  ];
  const groups = Array.from(new Set(pools.map((p) => p.group)));
  const finite = pools.filter((p) => p.key !== "planets" && p.key !== "systems" && p.total < 1e5);
  const distinct = finite.reduce((a, p) => a + p.total, 0), distinctFound = finite.reduce((a, p) => a + p.found, 0);
  const cur = pools.find((p) => p.key === open);
  return (
    <div className="po">
      <div className="card dh">
        <div className="dh-main">
          <div className="label" style={{ margin: 0 }}>Planets that exist right now</div>
          <div className="dh-big">{fmt(census.planets)}</div>
          <div className="small muted">in {fmt(census.systems)} star systems across {census.perGal.length} galaxies. New systems keep appearing at the frontier, so there's no limit.</div>
          <div className="dh-bar"><i style={{ flexGrow: finds.length, background: "#5ec8ff" }} /><i style={{ flexGrow: Math.max(0, census.planets - finds.length), background: "var(--surface-3)" }} /></div>
          <div className="dh-legend"><span><i style={{ background: "#5ec8ff" }} />Charted <b>{fmt(finds.length)}</b></span><span><i style={{ background: "var(--surface-3)" }} />Still out there <b>{fmt(census.planets - finds.length)}</b></span></div>
        </div>
        <div className="dh-side">
          <div className="po-big">{fmt(distinct)}</div>
          <div className="small">different things to collect</div>
          <div className="small muted">you have {fmt(distinctFound)} ({pctS(distinctFound, distinct)})</div>
        </div>
      </div>
      {groups.map((g) => (
        <div key={g}>
          <div className="disc-group">{g}</div>
          <div className="po-grid">
            {pools.filter((p) => p.group === g).map((p) => (
              <button key={p.key} className="po-card plain" style={{ ["--tc" as string]: p.color }} onClick={() => setOpen(p.key)}>
                <span className="po-top"><Ico i={p.icon} size={16} /><span className="ellipsis">{p.name}</span><span className="disc-chev">›</span></span>
                <b className="po-num">{fmt(p.total)}</b>
                <span className="po-bar"><i style={{ width: `${Math.min(100, (p.found / Math.max(1, p.total)) * 100)}%` }} /></span>
                <span className="small muted">You've found {fmt(p.found)} · {pctS(p.found, p.total)}</span>
              </button>
            ))}
          </div>
        </div>
      ))}
      {cur && (
        <InfoPopup title={cur.name} icon={cur.icon} onClose={() => setOpen(null)}
          stats={([
            { label: "Possible", value: fmt(cur.total), accent: cur.color },
            { label: "You've found", value: fmt(cur.found), sub: pctS(cur.found, cur.total) },
            { label: "Still out there", value: fmt(Math.max(0, cur.total - cur.found)) },
            cur.odds ? { label: "Odds", value: cur.odds[0], sub: cur.odds[1] } : null,
          ].filter(Boolean) as StatBox[])}
          blurb={<p className="small muted" style={{ margin: 0 }}><b style={{ color: "var(--text)" }}>How this is worked out:</b> {cur.how}</p>}>
          {cur.detail?.(s)}
        </InfoPopup>
      )}
    </div>
  );
}

function CodexDetail({ s }: { s: SaveData }) {
  const cen = useMemo(() => codexCensus(s), [s.seed, s.unlocked.length]);
  const chapters = ["planets", "colossal", "anomalies", "stars", "phenomena"];
  const names: Record<string, string> = { planets: "Planet types", colossal: "Colossal worlds", anomalies: "Anomalies", stars: "Star classes", phenomena: "Phenomena" };
  const missing: Section = {
    id: "missing", title: "Still out there in your open galaxies", group: "", cols: ["Copies", "Rarity"], limit: 25,
    note: `Codex entries you haven't found yet, and how many of each exist among the ${fmt(cen.planets)} planets in your open galaxies. Zero means look in a galaxy you haven't opened.`,
    rows: CODEX.filter((e) => !s.found[e.id]).map((e) => ({ key: e.id, name: e.name, color: TIERS[e.tier].color, sub: e.group, vals: [cen.n.get(e.id) ?? 0, TIERS[e.tier].name] })).sort((a, b) => (b.vals[0] as number) - (a.vals[0] as number)),
  };
  return (
    <>
      <div className="two-col">
        <Card title="By chapter"><HBars max={1} rows={chapters.map((ch) => { const all = CODEX.filter((e) => e.chapter === ch); const got = all.filter((e) => s.found[e.id]).length; return { label: names[ch], value: got / all.length, right: `${got} / ${all.length}`, onClick: () => openRef(`chapter:${ch}`) }; })} /></Card>
        <Card title="By rarity"><HBars max={1} rows={TIERS.map((t) => { const all = CODEX.filter((e) => e.tier === t.id); const got = all.filter((e) => s.found[e.id]).length; return { label: t.name, value: got / Math.max(1, all.length), right: `${got} / ${all.length}`, onClick: () => openRef(`tier:${t.id}`) }; })} /></Card>
      </div>
      <StatTable sec={missing} />
      <StatTable sec={chapterSection(s, "planets")} />
    </>
  );
}
