// The Museum's Journal and Totals, laid out like Crystal Forge's Collection:
// a ring for the whole journal, then one card per kind of discovery with % and milestones.
import { useMemo, useState } from "react";
import { ARCHETYPES, CODEX, CODEX_BY_ID, STRAINS, TIERS, VARIANTS, VARIANT_ENTRIES } from "../gen/catalog";
import { SEEDS, mutationOf } from "../gen/collect";
import { getGalaxies, getSystems } from "../gen/universe";
import { COLLECTION_TOTALS, colStats } from "../game/collect";
import { ACHIEVEMENTS } from "../game/economy";
import { hallFor, tierFor, tierName } from "../game/museum";
import { useGame } from "../game/store";
import { HBars } from "./charts";
import { Seg, fmt } from "./common";
import { Glyph, Ico } from "./icons";
import { TierGem } from "./Museum";

interface Cat { key: string; name: string; icon: string; group: string; found: number; total: number; blurb: string; go: [string, string?] }
const MILESTONES = [0.01, 0.1, 0.25, 0.5, 0.75, 1];
const steps = (total: number) => [...new Set([1, ...MILESTONES.map((f) => Math.max(1, Math.ceil(total * f)))])].sort((a, b) => a - b);
const pctS = (a: number, b: number) => {
  const p = (a / Math.max(1, b)) * 100;
  return p === 0 ? "0%" : p < 0.1 ? "<0.1%" : p < 10 ? `${p.toFixed(1)}%` : `${Math.floor(p)}%`;
};
const popcount = (m: number) => { let n = 0; while (m) { n += m & 1; m >>= 1; } return n; };

export function Journal({ onNav }: { onNav: (tab: string, sub?: string) => void }) {
  const s = useGame();
  const [open, setOpen] = useState<string | null>(null);
  const key = `${s.updated}`;
  const cats = useMemo<Cat[]>(() => {
    const st = colStats(s);
    const T = COLLECTION_TOTALS;
    const ch = (c: string) => { const l = CODEX.filter((e) => e.chapter === c); return [l.filter((e) => s.found[e.id]).length, l.length] as const; };
    const [pl, plT] = ch("planets"), [co, coT] = ch("colossal"), [an, anT] = ch("anomalies"), [sr, srT] = ch("stars"), [ph, phT] = ch("phenomena");
    const varForms = VARIANT_ENTRIES.reduce((a, e) => a + popcount(s.vars[e.id] ?? 0), 0);
    const seeds = Object.keys(s.col.combos).filter((k) => k.startsWith("s:")).length;
    const gals = getGalaxies(s.seed);
    const sysTotal = s.unlocked.reduce((a, g) => a + getSystems(s.seed, gals[g]).length, 0);
    const halls = s.unlocked.map((g) => hallFor(s, g));
    const hallRanked = halls.filter((h) => tierFor(h.found, h.total) > 0).length;
    const roomTiers = halls.reduce((a, h) => a + h.sections.reduce((b, x) => b + tierFor(x.found, x.total), 0), 0);
    const roomMax = halls.reduce((a, h) => a + h.sections.length * 10, 0);
    return [
      { key: "planets", name: "Planets", icon: "g:ringed:#a8c8ff", group: "Codex", found: pl, total: plT, blurb: "Every world type, in every surface form.", go: ["atlas", "planets"] },
      { key: "colossal", name: "Colossal worlds", icon: "g:monolith:#9a979e", group: "Codex", found: co, total: coT, blurb: "Huge worlds, one per type.", go: ["atlas", "planets"] },
      { key: "anomalies", name: "Anomalies", icon: "g:eye:#ff8ad8", group: "Codex", found: an, total: anT, blurb: "Strange traits that turn up on planets.", go: ["atlas", "planets"] },
      { key: "stars", name: "Stars", icon: "g:star:#ffd36b", group: "Codex", found: sr, total: srT, blurb: "Every class of star.", go: ["atlas", "planets"] },
      { key: "phenomena", name: "Phenomena", icon: "g:comet:#b27cff", group: "Codex", found: ph, total: phT, blurb: "Nebulae, storms and stranger things.", go: ["atlas", "planets"] },
      { key: "colours", name: "Colour forms", icon: "g:flower:#e0b8ff", group: "Forms", found: st.forms, total: VARIANT_ENTRIES.length * STRAINS.length, blurb: "Every planet in every colour.", go: ["atlas", "forms"] },
      { key: "variants", name: "Variant forms", icon: "g:sparkle:#fff3a0", group: "Forms", found: varForms, total: VARIANT_ENTRIES.length * VARIANTS.length, blurb: "Silver, Gold, Rainbow and their Shinies, for every planet.", go: ["atlas", "forms:index"] },
      { key: "muts", name: "Mutations", icon: "g:dna:#7dffb5", group: "Forms", found: st.muts, total: T.muts, blurb: "Rare strange forms. About 1 in 30 finds.", go: ["atlas", "mutations"] },
      { key: "moons", name: "Moons", icon: "g:moon:#d8dcff", group: "Life and moons", found: st.moons, total: T.moons, blurb: "Moon types around the planets you chart.", go: ["atlas", "life:moons"] },
      { key: "life", name: "Life", icon: "g:leaf:#5fd39a", group: "Life and moons", found: st.creatures, total: T.creatures, blurb: "Creatures on living worlds.", go: ["atlas", "life:creatures"] },
      { key: "minerals", name: "Minerals", icon: "g:gem:#9fe8f0", group: "Life and moons", found: st.minerals, total: T.minerals, blurb: "Crystals and ores from rocky worlds.", go: ["atlas", "life:minerals"] },
      { key: "rings", name: "Ring styles", icon: "g:ringed:#ffd38a", group: "Life and moons", found: st.rings, total: T.rings, blurb: "Every kind of planetary ring.", go: ["atlas", "life:rings"] },
      { key: "consts", name: "Constellations", icon: "g:constellation:#fff3a0", group: "Life and moons", found: st.consts, total: T.consts, blurb: "Star patterns across the galaxies.", go: ["atlas", "life:constellations"] },
      { key: "seeds", name: "Seeds", icon: "g:seed:#b8e07a", group: "Garden", found: seeds, total: SEEDS.length, blurb: "Grow them in the Garden.", go: ["atlas", "seeds:seeds"] },
      { key: "minis", name: "Mini planets", icon: "g:sprout:#7dffb5", group: "Garden", found: st.minis, total: T.minis, blurb: "A thousand minis per seed.", go: ["atlas", "seeds:minis"] },
      { key: "myths", name: "Mythic worlds", icon: "g:crown:#ffcf4a", group: "Legends", found: st.myths, total: T.myths, blurb: "One-of-a-kind legendary worlds.", go: ["atlas", "legends:myths"] },
      { key: "seasonal", name: "Seasonal", icon: "g:calendar:#ff9ad0", group: "Legends", found: st.seasonal, total: T.seasonal, blurb: "Only during their season.", go: ["atlas", "legends:seasonal"] },
      { key: "lore", name: "Lore", icon: "g:book:#c8b6ff", group: "Legends", found: st.lore, total: T.lore, blurb: "Pages of the old charts.", go: ["atlas", "legends:lore"] },
      { key: "systems", name: "Systems charted", icon: "g:sun:#ffd36b", group: "Universe", found: Object.keys(s.scanned).length, total: sysTotal, blurb: "Every star system in your open galaxies.", go: ["map"] },
      { key: "galaxies", name: "Galaxies open", icon: "g:galaxy:#8fd8ff", group: "Universe", found: s.unlocked.length, total: gals.length, blurb: "Open more from the universe map.", go: ["map"] },
      { key: "halls", name: "Museum halls ranked", icon: "g:museum:#c9a8ff", group: "Museum", found: hallRanked, total: Math.max(1, s.unlocked.length), blurb: "Halls with at least Bronze.", go: ["museum", "map"] },
      { key: "rooms", name: "Room mastery", icon: "g:medal:#ffcf4a", group: "Museum", found: roomTiers, total: Math.max(1, roomMax), blurb: "Every room up to Prismatic: ten tiers each.", go: ["museum", "index"] },
      { key: "ach", name: "Achievements", icon: "g:trophy:#ffcf4a", group: "Museum", found: Object.keys(s.ach).length, total: ACHIEVEMENTS.length, blurb: "Milestones of every kind.", go: ["goals"] },
    ];
  }, [key]);
  const fair = cats.filter((c) => c.total <= 20000);
  const overall = fair.reduce((a, c) => a + Math.min(1, c.found / c.total), 0) / fair.length;
  const groups = [...new Set(cats.map((c) => c.group))];
  const codexN = cats[0].found + cats[1].found + cats[2].found + cats[3].found + cats[4].found;
  return (
    <div className="disc fit-body">
      <div className="card disc-hero">
        <JRing frac={overall} />
        <div className="grow" style={{ minWidth: 0 }}>
          <div className="label" style={{ margin: 0 }}>Discoveries</div>
          <h2 style={{ margin: "2px 0 4px" }}>{(overall * 100).toFixed(1)}% of the journal complete</h2>
          <div className="small muted">{fmt(codexN)} codex entries · {fmt(cats[7].found)} mutations · {fmt(cats[14].found)} minis · {fmt(cats[18].found)} systems charted.</div>
        </div>
      </div>
      <div className="disc-groups">
        {groups.map((g) => (
          <div key={g} className="disc-col">
            <div className="disc-group">{g}</div>
            {cats.filter((c) => c.group === g).map((c) => {
              const st = steps(c.total);
              const next = st.find((n) => n > c.found);
              const isOpen = open === c.key;
              return (
                <div key={c.key} className={`disc-card ${c.found >= c.total ? "done" : ""} ${isOpen ? "open" : ""}`}>
                  <button className="plain disc-main" onClick={() => setOpen(isOpen ? null : c.key)}>
                    <span className="disc-ic"><Ico i={c.icon} size={18} /></span>
                    <span className="grow" style={{ minWidth: 0 }}>
                      <span className="row between"><b className="ellipsis">{c.name}</b><span className="disc-pct">{pctS(c.found, c.total)}</span></span>
                      <span className="disc-bar"><i style={{ width: `${Math.min(100, (c.found / c.total) * 100)}%` }} /></span>
                      <span className="small muted">{fmt(c.found)} / {fmt(c.total)}{next ? ` · next ${fmt(next)}` : " · complete"}</span>
                    </span>
                  </button>
                  {isOpen && (
                    <div className="disc-more">
                      <div className="small muted">{c.blurb}</div>
                      <div className="disc-steps">
                        {st.map((n) => <span key={n} className={c.found >= n ? "on" : ""}><Glyph name={c.found >= n ? "check" : "lock"} size={10} />{fmt(n)}</span>)}
                      </div>
                      <button className="btn sm" onClick={() => onNav(c.go[0], c.go[1])}>Open</button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function JRing({ frac }: { frac: number }) {
  const r = 34, c = 2 * Math.PI * r;
  return (
    <svg className="disc-ring" width="84" height="84" viewBox="0 0 84 84">
      <circle cx="42" cy="42" r={r} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="7" />
      <circle cx="42" cy="42" r={r} fill="none" stroke="url(#jr)" strokeWidth="7" strokeLinecap="round" strokeDasharray={`${c * Math.max(0.005, frac)} ${c}`} transform="rotate(-90 42 42)" />
      <defs><linearGradient id="jr" x1="0" x2="1"><stop offset="0" stopColor="var(--accent)" /><stop offset="1" stopColor="var(--accent-b)" /></linearGradient></defs>
      <text x="42" y="47" textAnchor="middle" fontSize="16" fontWeight="700" fill="#fff">{Math.floor(frac * 100)}%</text>
    </svg>
  );
}

type TotTab = "variants" | "rarity" | "types" | "galaxies" | "mutations";
export function Totals() {
  const s = useGame();
  const [t, setT] = useState<TotTab>("variants");
  const finds = s.log.finds.filter((f) => f[5] !== 3);
  const byV = VARIANTS.map((v) => finds.filter((f) => (f[10] ?? 0) === v.id).length);
  const mutated = s.col.specials.filter((x) => x.mut).length;
  const shiny = byV.slice(4).reduce((a, b) => a + b, 0);
  const gals = getGalaxies(s.seed);
  const rows = t === "variants" ? VARIANTS.map((v, i) => ({ label: v.name, value: byV[i], color: v.color }))
    : t === "rarity" ? TIERS.map((x) => ({ label: x.name, value: finds.filter((f) => f[3] === x.id).length, color: x.color }))
    : t === "types" ? ARCHETYPES.map((a) => ({ label: a.name, value: finds.filter((f) => CODEX_BY_ID[f[2]]?.archetype === a.id).length })).sort((a, b) => b.value - a.value)
    : t === "galaxies" ? s.unlocked.map((g) => ({ label: gals[g].name, value: finds.filter((f) => f[1].startsWith(`${g}-`)).length }))
    : Object.entries(s.col.mutsSeen).map(([id, n]) => ({ label: mutationOf(+id)?.name ?? id, value: n, color: mutationOf(+id)?.color })).sort((a, b) => b.value - a.value).slice(0, 14);
  return (
    <div className="totals fit-body">
      <div className="tot-tiles">
        <div className="tot"><span>Total found</span><b>{fmt(finds.length)}</b><small>every planet ever charted</small></div>
        <div className="tot"><span>Silver · Gold · Rainbow</span><b>{fmt(byV[1] + byV[5])} · {fmt(byV[2] + byV[6])} · {fmt(byV[3] + byV[7])}</b><small>shinies included</small></div>
        <div className="tot"><span>Shiny</span><b>{fmt(shiny)}</b><small>about 1 in {fmt(VARIANTS[4].odds)}</small></div>
        <div className="tot"><span>Mutated</span><b>{fmt(mutated)}</b><small>{Object.keys(s.col.mutsSeen).length} kinds seen</small></div>
        <div className="tot"><span>Best hall</span><b>{tierName(Math.max(0, ...s.unlocked.map((g) => { const h = hallFor(s, g); return tierFor(h.found, h.total); })))}</b><small><TierGem tier={1} size={10} /> Bronze to Prismatic</small></div>
      </div>
      <div className="tabs-scroll" style={{ margin: "12px 0 10px" }}>
        <Seg value={t} onChange={setT} options={[{ id: "variants", label: "Variants" }, { id: "rarity", label: "Rarity" }, { id: "types", label: "Planet types" }, { id: "galaxies", label: "Galaxies" }, { id: "mutations", label: "Mutations" }]} />
      </div>
      <div className="card tot-chart">
        <h3>Total found by {t === "types" ? "planet type" : t === "galaxies" ? "galaxy" : t === "mutations" ? "mutation (top 14)" : t}</h3>
        <HBars rows={rows} />
      </div>
    </div>
  );
}
