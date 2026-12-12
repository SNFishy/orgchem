// Discoveries: a journal of everything there is to find, with % complete per category and milestones.
import { BLOCKS, plainSweptMinerals, sweptArr } from "../game/sweep-core";
import { useMemo, useState } from "react";
import { BASE_COUNT, CODEX_SIZE, COLOURS, FAMILIES, HABITS, MINERALS, PAIRS, PER_MINERAL, TIERS, TIER_TOTALS, TINTS, TONES, VARIANTS, crystal } from "../gen/catalog";
import { SETS } from "../game/defs";
import { ACHIEVEMENTS } from "../game/achievements";
import { CUTS, MUTATIONS, SEEDS } from "../game/extras-data";
import { FORMS_PER } from "../game/extras";
import { MASTERY, hallFound, hallSize, tierOf, toNext } from "../game/museum";
import { ALL_FORMS, FORM_MULT, derived, mutIndex, useGame } from "../game/store";
import { useUI, type Tab, useHist } from "../App";
import { Thumb, dateStr, fmt } from "./common";
import { Icon } from "./icons";
import { TierGem } from "./Collection";

interface Cat {
  key: string;
  name: string;
  icon: string;
  group: string;
  found: number;
  total: number;
  blurb: string;
  go: [Tab, string?];
}
const MILESTONES = [0.01, 0.1, 0.25, 0.5, 0.75, 1];
const ms = (total: number) => [...new Set([1, ...MILESTONES.map((f) => Math.max(1, Math.ceil(total * f)))])].sort((a, b) => a - b);
const pctS = (a: number, b: number) => {
  const p = (a / Math.max(1, b)) * 100;
  return p === 0 ? "0%" : p < 0.1 ? "<0.1%" : p < 10 ? `${p.toFixed(1)}%` : `${Math.floor(p)}%`;
};

export function Discoveries() {
  const s = useGame();
  const ui = useUI();
  const d = derived(s);
  const mi = mutIndex(s);
  const [open, setOpen] = useHist<string | null>("col.cat", null);
  const cats = useMemo<Cat[]>(() => {
    const habits = new Set<number>(), colours = new Set<number>(), tones = new Set<number>(), tints = new Set<number>();
    for (const k in s.own) {
      const id = +k;
      if (!s.own[id]) continue;
      const r = id % PER_MINERAL, t = r % TINTS.length;
      habits.add(Math.floor(r / TINTS.length));
      tints.add(t);
      colours.add(Math.floor(t / TONES.length));
      tones.add(t % TONES.length);
    }
    const deepFound = MINERALS.filter((m) => m.deep && s.minerals[m.id]).length;
    const varForms = d.variantsOwned.reduce((a, b) => a + b, 0);
    // a swept mutation block charts the Normal form of that mutation on all 8,000 crystals
    const sw = sweptArr(s);
    let mutForms = 0;
    for (const k in s.x.mf) {
      const m = Math.floor(+k / PER_MINERAL);
      for (const c of s.x.mf[+k]) if (!(c % 8 === 0 && sw[m * BLOCKS + c / 8 + 1])) mutForms++;
    }
    for (const k in s.x.swept) for (const bl of s.x.swept[+k]) if (bl > 0) mutForms += PER_MINERAL;
    if (plainSweptMinerals(s).length) { HABITS.forEach((_, h) => habits.add(h)); for (let t = 0; t < TINTS.length; t++) { tints.add(t); colours.add(Math.floor(t / TONES.length)); tones.add(t % TONES.length); } }
    const seedForms = Object.values(s.x.sf).reduce((a, b) => a + b.length, 0);
    const cuts = new Set(s.x.gems.map((g) => g[3])).size;
    const hf = hallFound(d.perMineral);
    const mineralTiers = MINERALS.reduce((n, m) => n + tierOf(d.perMineral[m.id], PER_MINERAL) + 1, 0);
    return [
      { key: "crystals", name: "Codex forms", icon: "codex", group: "Codex", found: d.codex + mi.total, total: ALL_FORMS, blurb: `Every mineral × shape × colour, plain or with any of ${MUTATIONS.length} mutations.`, go: ["codex", "all"] },
      { key: "minerals", name: "Minerals", icon: "minerals", group: "Codex", found: d.minerals - deepFound, total: BASE_COUNT, blurb: "One for every pair of ores, plus the fusions.", go: ["codex", "minerals"] },
      { key: "deep", name: "Deep Press minerals", icon: "press", group: "Codex", found: deepFound, total: MINERALS.length - BASE_COUNT, blurb: "The pressed sisters. Use the Deep Press in the Forge.", go: ["codex", "minerals"] },
      { key: "shapes", name: "Shapes", icon: "mould", group: "Codex", found: habits.size, total: HABITS.length, blurb: "Crystal habits, from prisms to halos.", go: ["codex", "all"] },
      { key: "colours", name: "Colours", icon: "lens", group: "Codex", found: colours.size, total: COLOURS.length, blurb: "Five per trace element.", go: ["codex", "all"] },
      { key: "tones", name: "Tones", icon: "wave", group: "Codex", found: tones.size, total: TONES.length, blurb: "Pure, Pale, Dusky, Misty and Vivid.", go: ["codex", "all"] },
      { key: "tints", name: "Colour × tone", icon: "rainbow", group: "Codex", found: tints.size, total: TINTS.length, blurb: "All 200 shades.", go: ["codex", "all"] },
      { key: "variants", name: "Variant forms", icon: "silver", group: "Forms", found: varForms, total: CODEX_SIZE * VARIANTS.length, blurb: "Every crystal in Normal, Silver, Gold, Rainbow and their Shinies.", go: ["vault"] },
      { key: "mutations", name: "Mutations", icon: "mutation", group: "Forms", found: Object.keys(s.x.mut).length, total: MUTATIONS.length, blurb: "Strange forms that turn up now and then.", go: ["codex", "mutations"] },
      { key: "mutforms", name: "Mutated forms", icon: "sparkle", group: "Forms", found: mutForms, total: CODEX_SIZE * (FORMS_PER - 8), blurb: "Crystal × variant × mutation. Practically endless.", go: ["codex", "mutations"] },
      { key: "seeds", name: "Seeds", icon: "seed", group: "Lab", found: Object.keys(s.x.seedFirst).length, total: SEEDS.length, blurb: "Plant them in the growth chamber.", go: ["lab", "seeds"] },
      { key: "seedforms", name: "Seed forms", icon: "clover", group: "Lab", found: seedForms, total: SEEDS.length * FORMS_PER, blurb: "Each seed × 8 variants × 51 mutations.", go: ["lab", "seeds"] },
      { key: "cuts", name: "Gem cuts", icon: "gem", group: "Lab", found: cuts, total: CUTS.length, blurb: "Cut a crystal into a gem in the Lab.", go: ["lab", "cutting"] },
      { key: "recipes", name: "Ore pairs", icon: "assay", group: "Forge", found: Object.keys(s.recipes).length, total: PAIRS.length, blurb: "Every pair of ores makes one mineral.", go: ["forge", "recipes"] },
      { key: "sets", name: "Sets", icon: "set", group: "Goals", found: d.setsDone, total: SETS.length, blurb: "Themed groups of crystals.", go: ["goals", "sets"] },
      { key: "ach", name: "Achievements", icon: "trophy", group: "Goals", found: Object.keys(s.ach).length, total: ACHIEVEMENTS.length, blurb: "Milestones of every kind.", go: ["goals", "achievements"] },
      { key: "halls", name: "Museum halls", icon: "museum", group: "Museum", found: hf.filter((n, f) => tierOf(n, hallSize(f)) >= 0).length, total: FAMILIES.length, blurb: "Halls with at least Bronze mastery.", go: ["museum", "map"] },
      { key: "mastery", name: "Mineral mastery", icon: "star", group: "Museum", found: mineralTiers, total: MINERALS.length * MASTERY.length, blurb: "Every mineral up to Prismatic: ten tiers each.", go: ["museum", "index"] },
    ];
  }, [d.codex, d.minerals, d.setsDone, s.x.gems.length, Object.keys(s.ach).length, Object.keys(s.x.mut).length, s.x.harvests.length, mi.total, Object.keys(s.x.swept).length]);
  // overall: the average completion of the finite categories (forms are too big to count fairly)
  const fair = cats.filter((c) => c.total <= 20000);
  const overall = fair.reduce((a, c) => a + c.found / c.total, 0) / fair.length;
  const groups = [...new Set(cats.map((c) => c.group))];
  const recent = s.log.filter((e) => e[6] === 0).slice(-12).reverse();
  const firsts = Object.entries(s.agg.ms).sort((a, b) => b[1] - a[1]).slice(0, 10);
  const all = toNext(d.codex, CODEX_SIZE);
  return (
    <div className="disc">
      <div className="card disc-hero">
        <Ring frac={overall} />
        <div className="grow" style={{ minWidth: 0 }}>
          <div className="label" style={{ margin: 0 }}>Discoveries</div>
          <h2 style={{ margin: "2px 0 4px" }}>{(overall * 100).toFixed(1)}% of the journal complete</h2>
          <div className="small muted">{fmt(d.codex + mi.total)} forms · {d.minerals} minerals · {Object.keys(s.x.mut).length} mutations · {Object.keys(s.x.seedFirst).length} seeds. Museum: <TierGem tier={all.tier} size={11} /> {all.tier >= 0 ? MASTERY[all.tier].name : "not started"}.</div>
        </div>
      </div>
      {groups.map((g) => (
        <div key={g}>
          <div className="disc-group">{g}</div>
          <div className="disc-grid">
            {cats.filter((c) => c.group === g).map((c) => {
              const steps = ms(c.total);
              const next = steps.find((n) => n > c.found);
              const isOpen = open === c.key;
              return (
                <div key={c.key} className={`disc-card ${c.found >= c.total ? "done" : ""} ${isOpen ? "open" : ""}`}>
                  <button className="plain disc-main" onClick={() => setOpen(isOpen ? null : c.key)}>
                    <span className="disc-ic"><Icon name={c.icon} size={18} /></span>
                    <span className="grow" style={{ minWidth: 0 }}>
                      <span className="row between"><b className="ellipsis">{c.name}</b><span className="disc-pct">{pctS(c.found, c.total)}</span></span>
                      <span className="disc-bar"><i style={{ width: `${Math.min(100, (c.found / c.total) * 100)}%` }} /></span>
                      <span className="small muted">{fmt(c.found)} / {fmt(c.total)}{next ? ` · next milestone ${fmt(next)}` : " · complete"}</span>
                    </span>
                  </button>
                  {isOpen && (
                    <div className="disc-more">
                      <div className="small muted">{c.blurb}</div>
                      <div className="disc-steps">
                        {steps.map((n) => <span key={n} className={c.found >= n ? "on" : ""} title={`${fmt(n)}`}><Icon name={c.found >= n ? "check" : "lock"} size={10} />{fmt(n)}</span>)}
                      </div>
                      <button className="btn sm" onClick={() => ui.nav(c.go[0], c.go[1])}>Open {c.go[0] === "museum" ? "Collection" : c.go[0][0].toUpperCase() + c.go[0].slice(1)}</button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
      <div className="disc-group">Rarity</div>
      <div className="disc-grid">
        {TIERS.map((t) => (
          <button key={t.id} className="disc-card plain disc-main" onClick={() => ui.nav("codex", "all")}>
            <span className="disc-ic" style={{ color: t.color }}><Icon name={["shard", "shard", "star", "rare", "legendary", "mythic"][t.id]} size={18} /></span>
            <span className="grow" style={{ minWidth: 0 }}>
              <span className="row between"><b style={{ color: t.color }}>{t.name}</b><span className="disc-pct">{pctS(d.tiers[t.id] + mi.tier[t.id], TIER_TOTALS[t.id] * FORM_MULT)}</span></span>
              <span className="disc-bar"><i style={{ width: `${((d.tiers[t.id] + mi.tier[t.id]) / (TIER_TOTALS[t.id] * FORM_MULT)) * 100}%`, background: t.color }} /></span>
              <span className="small muted">{fmt(d.tiers[t.id] + mi.tier[t.id])} / {fmt(TIER_TOTALS[t.id] * FORM_MULT)}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="grid2" style={{ marginTop: 16 }}>
        <div className="card">
          <h3>Latest discoveries</h3>
          {recent.length ? (
            <div className="thumb-row">
              {recent.map((e, i) => <button key={i} className="mini plain" onClick={() => ui.inspect(e[1], e[2])} title={crystal(e[1]).name}><Thumb id={e[1]} variant={e[2]} salt={e[5]} size={56} /></button>)}
            </div>
          ) : <div className="small muted">Nothing yet. Grow your first crystal in the Forge.</div>}
        </div>
        <div className="card">
          <h3>Milestones reached</h3>
          {firsts.length ? (
            <div className="col gap-s">
              {firsts.map(([k, t]) => <div key={k} className="row between small"><span>{msLabel(k)}</span><span className="muted">{dateStr(t)}</span></div>)}
            </div>
          ) : <div className="small muted">None yet.</div>}
        </div>
      </div>
    </div>
  );
}

const VAR_NAMES = VARIANTS.map((v) => v.name);
function msLabel(k: string) {
  const [kind, v] = k.split(":");
  const n = Number(v);
  if (kind === "codex") return `${fmt(n)} crystal${n === 1 ? "" : "s"} in the Codex`;
  if (kind === "minerals") return `${n} mineral${n === 1 ? "" : "s"} discovered`;
  if (kind === "tier") return `First ${TIERS[n]?.name ?? "?"} crystal`;
  if (kind === "var") return `First ${VAR_NAMES[n] ?? "?"} crystal`;
  return k;
}

function Ring({ frac }: { frac: number }) {
  const r = 30, c = 2 * Math.PI * r;
  return (
    <svg className="disc-ring" width="76" height="76" viewBox="0 0 76 76" aria-hidden="true">
      <circle cx="38" cy="38" r={r} fill="none" stroke="var(--line, #2a2e37)" strokeWidth="7" />
      <circle cx="38" cy="38" r={r} fill="none" stroke="var(--accent, #a99bff)" strokeWidth="7" strokeLinecap="round" strokeDasharray={`${c * Math.min(1, frac)} ${c}`} transform="rotate(-90 38 38)" />
      <text x="38" y="43" textAnchor="middle" fontSize="15" fontWeight="700" fill="currentColor">{Math.floor(frac * 100)}%</text>
    </svg>
  );
}
