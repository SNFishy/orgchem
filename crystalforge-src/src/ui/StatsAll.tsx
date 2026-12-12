// The "Everything" stats page: every count the game keeps, in clean tappable tiles. Tapping a tile opens the full story.
import { useMemo, useState, type ReactNode } from "react";
import {
  CODEX_SIZE, COLOURS, FAMILIES, HABITS, HEATS, LAYERS, MINERALS, ORES, PER_MINERAL, TIERS, TIER_TOTALS, TINTS, TONES, TRACES, VARIANTS, WORLD, crystal, tierTotalsOf,
} from "../gen/catalog";
import { ITEMS, POTIONS, SETS, rankOf } from "../game/defs";
import { ACHIEVEMENTS } from "../game/achievements";
import { REALMS, WORLDS } from "../gen/worlds";
import { mineSummaries } from "../game/mines";
import { realmOf } from "../game/realms";
import { BONUS_NAME, COLLECTIONS, COLL_TOTAL, PARTS, RAR, RESEARCH, collTier } from "../game/realms-data";
import { RECORDS, recFmt } from "../game/records";
import { THEMES, setBonusPct, theme } from "../game/quests";
import { CUTS, MUTATIONS, SEEDS } from "../game/extras-data";
import { ALL_FORMS, FORM_MULT, derived, luckOf, mutFormsBy, mutIndex, useGame, variantProbs } from "../game/store";
import { mineralTiers, plainSweptMinerals, sweptCount } from "../game/sweep-core";
import type { SaveData } from "../game/types";
import { useUI } from "../App";
import { HBars } from "./charts";
import { Modal, Seg, Thumb, dateStr, dateTime, dur, fmt, fmt1, odds, pct } from "./common";
import { FamilyIcon, HabitIcon } from "./icons";

const TIER_NAMES = ["Common", "Uncommon", "Rare", "Epic", "Legendary", "Mythic"];

interface Pop { title: ReactNode; body: () => ReactNode }
type Open = (p: Pop) => void;

/** One pass over the collection. */
function useIndex(s: SaveData) {
  const d = derived(s);
  return useMemo(() => {
    const famTier = FAMILIES.map(() => [0, 0, 0, 0, 0, 0]);
    const famFound = FAMILIES.map(() => 0);
    const hFound = HABITS.map(() => 0), tFound = TINTS.map(() => 0);
    const held = [0, 0, 0, 0, 0, 0, 0, 0];
    const swM = new Set(plainSweptMinerals(s));
    for (const k in s.own) {
      const id = +k;
      if (!s.own[id] || swM.has(Math.floor(id / PER_MINERAL))) continue;
      const c = crystal(id);
      famTier[c.mineral.family][c.tier]++;
      famFound[c.mineral.family]++;
      hFound[c.habit.id]++;
      tFound[c.tint.id]++;
    }
    // a swept mineral counts all 8,000 of its crystals
    for (const m of swM) {
      const f = MINERALS[m].family, mt = mineralTiers(m);
      famFound[f] += PER_MINERAL;
      for (let t = 0; t < 6; t++) famTier[f][t] += mt[t];
      for (let h = 0; h < HABITS.length; h++) hFound[h] += TINTS.length;
      for (let t = 0; t < TINTS.length; t++) tFound[t] += HABITS.length;
    }
    for (const k in s.inv) s.inv[+k].forEach((n, v) => (held[v] += n));
    const specVar = [0, 0, 0, 0, 0, 0, 0, 0];
    for (const sp of s.x.mutSpecs) specVar[sp[2]]++;
    return { famTier, famFound, hFound, tFound, held, specVar };
  }, [d.codex, s.counters.crystals, s.x.mutSpecs.length, sweptCount(s)]);
}

function Tile({ label, value, sub, color, onClick, big }: { label: ReactNode; value: ReactNode; sub?: ReactNode; color?: string; onClick?: () => void; big?: boolean }) {
  return (
    <button className={`etile ${big ? "big" : ""}`} style={color ? { ["--c" as string]: color } : undefined} onClick={onClick} disabled={!onClick}>
      <span className="etile-l">{label}</span>
      <b className="etile-v">{value}</b>
      {sub !== undefined && <span className="etile-s">{sub}</span>}
    </button>
  );
}

function Section({ title, count, children, start = true }: { title: string; count?: ReactNode; children: ReactNode; start?: boolean }) {
  const [open, setOpen] = useState(start);
  return (
    <section className="esec">
      <button className="esec-h" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="esec-t">{title}</span>{count !== undefined && <span className="esec-c">{count}</span>}<span className="grow" /><span className="esec-x">{open ? "Hide" : "Show"}</span>
      </button>
      {open && <div className="egrid">{children}</div>}
    </section>
  );
}

/** Key-value rows for popups. */
function KV({ rows }: { rows: [ReactNode, ReactNode][] }) {
  return <div className="kvl">{rows.map(([k, v], i) => <div key={i} className="kv-r"><span>{k}</span><b>{v}</b></div>)}</div>;
}
function Finds({ list }: { list: { id: number; v: number; salt: number; t: number; mut?: number }[] }) {
  const ui = useUI();
  if (!list.length) return <p className="small muted">None in your recent log.</p>;
  return (
    <div className="pop-finds">
      {list.map((f, i) => (
        <button key={i} className="pop-find" onClick={() => ui.inspect(f.id, f.v)}>
          <Thumb id={f.id} variant={f.v} salt={f.salt} size={64} mut={f.mut ?? -1} />
          <span className="ellipsis small">{crystal(f.id).name}</span>
          <span className="faint small">{dateStr(f.t)}</span>
        </button>
      ))}
    </div>
  );
}
const PopH = ({ children }: { children: ReactNode }) => <div className="label" style={{ margin: "16px 0 8px" }}>{children}</div>;

export function EverythingStats() {
  const [range, setRange] = useState<"today" | "week" | "all">("all");
  const s = useGame();
  const d = derived(s);
  const ix = useIndex(s);
  const mi = mutIndex(s);
  const mf = mutFormsBy(s);
  const isSweptAny = (m: number) => Object.values(s.x.swept).some((bs) => bs.includes(m + 1));
  const [pop, setPop] = useState<Pop | null>(null);
  const open: Open = setPop;
  const L = luckOf(s);
  const vp = variantProbs(L);
  const mutTotal = Object.values(s.x.mut).reduce((a, b) => a + b, 0);
  const forgeRolls = s.agg.forgeVar.reduce((a, b) => a + b, 0);
  const recent = (pred: (f: SaveData["log"][number]) => boolean) => s.log.filter(pred).slice(-8).reverse().map((f) => ({ id: f[1], v: f[2], salt: f[5], t: f[0], mut: f[9] }));

  const variantPop = (v: number): Pop => ({
    title: <span className="row gap-s"><i className="vdot" style={{ background: VARIANTS[v].color }} />{VARIANTS[v].name}</span>,
    body: () => (
      <>
        <KV rows={[
          ["Codex entries owned in this variant", fmt(d.variantsOwned[v])],
          ["Share of your Codex", pct(d.variantsOwned[v], d.codex, 2)],
          ["Copies you hold now", fmt(ix.held[v])],
          ["Mutated specimens in this variant", fmt(ix.specVar[v])],
          ["Rolled at the forge", fmt(s.agg.forgeVar[v] ?? 0)],
          ["Expected at the forge", fmt1(s.agg.expVar[v] ?? 0)],
          ["Your luck", (s.agg.expVar[v] ?? 0) > 0.5 ? `${((s.agg.forgeVar[v] ?? 0) / s.agg.expVar[v]).toFixed(2)}× expected` : "—"],
          ["Chance per crystal right now", odds(vp[v])],
          ["Value multiplier", `×${[1, 4, 15, 60, 20, 60, 200, 800][v]}`],
        ]} />
        <PopH>Latest {VARIANTS[v].name} finds</PopH>
        <Finds list={recent((f) => f[2] === v)} />
      </>
    ),
  });
  const tierPop = (t: number): Pop => ({
    title: <span className="row gap-s"><i className="vdot" style={{ background: TIERS[t].color }} />{TIERS[t].name}</span>,
    body: () => (
      <>
        <KV rows={[
          ["Codex forms", `${fmt(d.tiers[t] + mi.tier[t])} of ${fmt(TIER_TOTALS[t] * FORM_MULT)}`],
          ["Normal / mutated", `${fmt(d.tiers[t])} / ${fmt(mi.tier[t])}`],
          ["Complete", pct(d.tiers[t] + mi.tier[t], TIER_TOTALS[t] * FORM_MULT, 3)],
          ["Crystals grown in this tier", fmt(s.agg.tier[t] ?? 0)],
          ["Expected from the odds", fmt1(s.agg.expTier[t] ?? 0)],
          ["Shards for a new one", fmt(TIERS[t].shards)],
        ]} />
        <PopH>By family</PopH>
        <HBars rows={FAMILIES.map((f, i) => ({ label: f.short, value: ix.famTier[i][t], color: f.color }))} />
        <PopH>Latest {TIERS[t].name} finds</PopH>
        <Finds list={recent((f) => crystal(f[1]).tier === t)} />
      </>
    ),
  });
  const mutPop = (m: number): Pop => {
    const mu = MUTATIONS[m];
    const specs = s.x.mutSpecs.filter((x) => x[3] === m);
    return {
      title: <span className="row gap-s"><i className="vdot" style={{ background: mu.color }} />{mu.name}</span>,
      body: () => (
        <>
          <p className="muted" style={{ marginTop: 0 }}>{mu.blurb}</p>
          <KV rows={[
            ["Rarity", TIER_NAMES[mu.tier] ?? "—"],
            ["Times it happened", fmt(s.x.mut[m] ?? 0)],
            ["Forms in the Codex", `${fmt(mf[m])} of ${fmt(CODEX_SIZE)}${isSweptAny(m) ? " (includes sweeps)" : ""}`],
            ["Share of all mutations", pct(s.x.mut[m] ?? 0, mutTotal, 1)],
            ["First seen", s.x.mutFirst[m] ? dateTime(s.x.mutFirst[m]) : "Not yet"],
            ["Specimens you hold", fmt(specs.length)],
            ["Only from", mu.only ? mu.only.replace("season:", "the season: ") : "Anywhere"],
          ]} />
          <PopH>Specimens</PopH>
          <Finds list={specs.slice(-8).reverse().map((x) => ({ id: x[1], v: x[2], salt: x[6], t: x[0], mut: x[3] }))} />
        </>
      ),
    };
  };
  const famPop = (f: number): Pop => {
    const ms = MINERALS.filter((m) => m.family === f);
    const pm = d.perMineral;
    return {
      title: <span className="row gap-s"><FamilyIcon family={f} size={18} color={FAMILIES[f].color} />{FAMILIES[f].name}</span>,
      body: () => (
        <>
          <p className="muted" style={{ marginTop: 0 }}>{FAMILIES[f].blurb}</p>
          <KV rows={[["Minerals found", `${ms.filter((m) => s.minerals[m.id]).length} of ${ms.length}`], ["Codex forms", `${fmt(ix.famFound[f] + mi.family[f])} of ${fmt(ms.length * PER_MINERAL * FORM_MULT)}`], ["Normal / mutated", `${fmt(ix.famFound[f])} / ${fmt(mi.family[f])}`], ["Crystals grown", fmt(s.agg.family[f] ?? 0)], ["Of every form", pct(ix.famFound[f] + mi.family[f], ms.length * PER_MINERAL * FORM_MULT, 3)]]} />
          <PopH>By rarity</PopH>
          <HBars rows={TIERS.map((t) => ({ label: t.name, value: ix.famTier[f][t.id], color: t.color }))} />
          <PopH>Minerals</PopH>
          <HBars rows={ms.filter((m) => s.minerals[m.id]).sort((a, b) => pm[b.id] - pm[a.id]).map((m) => ({ label: m.name, value: pm[m.id], color: FAMILIES[f].color }))} />
        </>
      ),
    };
  };
  const shapePop = (h: number): Pop => ({
    title: <span className="row gap-s"><HabitIcon habit={h} size={18} />{HABITS[h].name}</span>,
    body: () => {
      const per = new Map<number, number>();
      const swM = new Set(plainSweptMinerals(s));
      for (const k in s.own) { const id = +k; const m = Math.floor(id / PER_MINERAL); if (s.own[id] && !swM.has(m) && Math.floor((id % PER_MINERAL) / TINTS.length) === h) per.set(m, (per.get(m) ?? 0) + 1); }
      for (const m of swM) per.set(m, TINTS.length);
      const top = [...per.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
      return (
        <>
          <p className="muted" style={{ marginTop: 0 }}>{HABITS[h].blurb}</p>
          <KV rows={[["Rarity", TIER_NAMES[HABITS[h].rar]], ["Codex forms", `${fmt(ix.hFound[h] + mi.habit[h])} of ${fmt(MINERALS.length * TINTS.length * FORM_MULT)}`], ["Normal / mutated", `${fmt(ix.hFound[h])} / ${fmt(mi.habit[h])}`], ["Crystals grown", fmt(s.agg.habit[h] ?? 0)], ["Minerals seen in this shape", per.size]]} />
          <PopH>Most found minerals in this shape</PopH>
          <HBars rows={top.map(([m, n]) => ({ label: MINERALS[m].name, value: n, color: FAMILIES[MINERALS[m].family].color }))} />
        </>
      );
    },
  });
  const colourPop = (c: number): Pop => ({
    title: <span className="row gap-s"><i className="vdot" style={{ background: COLOURS[c].hex }} />{COLOURS[c].name}</span>,
    body: () => (
      <>
        <KV rows={[["Trace element", TRACES[COLOURS[c].trace].name], ["Codex entries", fmt([0, 1, 2, 3, 4].reduce((a, k) => a + ix.tFound[c * 5 + k], 0))], ["Crystals grown", fmt([0, 1, 2, 3, 4].reduce((a, k) => a + (s.agg.tint[c * 5 + k] ?? 0), 0))]]} />
        <PopH>By tone</PopH>
        <HBars rows={TONES.map((t) => ({ label: TINTS[c * 5 + t.id].name, value: ix.tFound[c * 5 + t.id], color: TINTS[c * 5 + t.id].hex }))} />
      </>
    ),
  });
  const simple = (title: string, rows: [ReactNode, ReactNode][], note?: string): Pop => ({ title, body: () => <>{note && <p className="muted" style={{ marginTop: 0 }}>{note}</p>}<KV rows={rows} /></> });

  const c = s.counters;
  const x = s.x;
  const gems = x.gems.length;
  const potionsHeld = ITEMS.filter((i) => i.kind === "potion").reduce((a, i) => a + (s.items[i.id] ?? 0), 0);
  const seedsHeld = Object.values(x.seeds).reduce((a, b) => a + b, 0);
  const rangeBar = (
    <div className="erange">
      <Seg value={range} onChange={setRange} options={[{ id: "today", label: "Today" }, { id: "week", label: "This week" }, { id: "all", label: "All time" }]} />
    </div>
  );
  if (range !== "all") return <>{rangeBar}<RangeView days={range === "today" ? 1 : 7} /></>;
  return (
    <>
      {rangeBar}
      <div className="ehero">
        <button className="ehero-main" onClick={() => open(simple("Crystals grown", [["All crystals ever grown", fmt(c.crystals)], ["From forges", fmt(c.forges)], ["Average per forge", fmt1(c.crystals / Math.max(1, c.forges))], ["Auto-Kiln forges", fmt(c.autoForges)], ["Kept as copies", fmt(s.agg.outcome[2] ?? 0)], ["Melted", fmt(c.melted)], ["New to the Codex", fmt(s.agg.outcome[0] ?? 0)]]))}>
          <span className="etile-l">Crystals grown, all time</span>
          <b className="ehero-n">{fmt(c.crystals)}</b>
          <span className="etile-s">{fmt(c.forges)} forges · {dur(s.playMs)} played</span>
        </button>
        <div className="ehero-side">
          <Tile big label="In your Codex" value={fmt(d.codex + mi.total)} sub={`${pct(d.codex + mi.total, ALL_FORMS, 4)} of ${fmt(ALL_FORMS)} forms`} color="#a99bff" onClick={() => open({ title: "Your Codex", body: () => <><KV rows={[["Forms found", fmt(d.codex + mi.total)], ["Of", fmt(ALL_FORMS)], ["Normal crystals", `${fmt(d.codex)} of ${fmt(CODEX_SIZE)}`], ["Mutated forms", `${fmt(mi.total)} of ${fmt(ALL_FORMS - CODEX_SIZE)}`], ["Minerals", `${d.minerals} of ${MINERALS.length}`]]} /><PopH>By rarity</PopH><HBars rows={TIERS.map((t) => ({ label: t.name, value: d.tiers[t.id], color: t.color }))} /></> })} />
          <Tile big label="Copies held" value={fmt(d.copies)} sub={`${fmt(ix.held.slice(1).reduce((a, b) => a + b, 0))} are special variants`} color="#8b92a3" onClick={() => open({ title: "Copies held", body: () => <HBars rows={VARIANTS.map((v) => ({ label: v.name, value: ix.held[v.id], color: v.color }))} /> })} />
          <Tile big label="Mutated crystals" value={fmt(mutTotal)} sub={`${Object.keys(x.mutFirst).length} of ${MUTATIONS.length} kinds`} color="#ff6b93" onClick={() => open({ title: "Mutations", body: () => <HBars rows={MUTATIONS.filter((m) => x.mut[m.id]).sort((a, b) => (x.mut[b.id] ?? 0) - (x.mut[a.id] ?? 0)).map((m) => ({ label: m.name, value: x.mut[m.id], color: m.color }))} /> })} />
          <Tile big label="Shiny found" value={fmt(c.shiny)} sub={`${fmt(d.shiny)} shiny Codex entries`} color="#ffc451" onClick={() => open(variantPop(4))} />
        </div>
      </div>

      <Section title="Variants" count={`${VARIANTS.length}`}>
        {VARIANTS.map((v) => <Tile key={v.id} label={v.name} value={fmt(d.variantsOwned[v.id])} sub={`${fmt(ix.held[v.id])} held · ${fmt(s.agg.forgeVar[v.id] ?? 0)} rolled`} color={v.color} onClick={() => open(variantPop(v.id))} />)}
      </Section>
      <Section title="Rarity tiers" count={`${TIERS.length}`}>
        {TIERS.map((t) => <Tile key={t.id} label={t.name} value={fmt(d.tiers[t.id] + mi.tier[t.id])} sub={`of ${fmt(TIER_TOTALS[t.id] * FORM_MULT)} · ${fmt(s.agg.tier[t.id] ?? 0)} grown`} color={t.color} onClick={() => open(tierPop(t.id))} />)}
      </Section>
      <Section title="Mutations" count={`${Object.keys(x.mutFirst).length} / ${MUTATIONS.length} found · ${fmt(mutTotal)} total`}>
        {MUTATIONS.map((m) => <Tile key={m.id} label={m.name} value={fmt(x.mut[m.id] ?? 0)} sub={x.mutFirst[m.id] || mf[m.id] ? `${TIER_NAMES[m.tier]} · ${fmt(mf[m.id])} forms in the Codex` : `${TIER_NAMES[m.tier]} · not found`} color={x.mut[m.id] || mf[m.id] ? m.color : undefined} onClick={() => open(mutPop(m.id))} />)}
      </Section>
      <Section title="Families" count={`${FAMILIES.length}`}>
        {FAMILIES.map((f) => <Tile key={f.id} label={f.name} value={fmt(ix.famFound[f.id])} sub={`${MINERALS.filter((m) => m.family === f.id && s.minerals[m.id]).length} / ${MINERALS.filter((m) => m.family === f.id).length} minerals`} color={f.color} onClick={() => open(famPop(f.id))} />)}
      </Section>
      <Section title="Shapes" count={`${ix.hFound.filter((n) => n).length} / ${HABITS.length}`} start={false}>
        {HABITS.map((h) => <Tile key={h.id} label={<span className="row gap-s"><HabitIcon habit={h.id} size={14} />{h.name}</span>} value={fmt(ix.hFound[h.id])} sub={`${fmt(s.agg.habit[h.id] ?? 0)} grown · ${TIER_NAMES[h.rar]}`} onClick={() => open(shapePop(h.id))} />)}
      </Section>
      <Section title="Colours" count={`${ix.tFound.filter((n) => n).length} / ${TINTS.length} tints`} start={false}>
        {COLOURS.map((cl) => <Tile key={cl.id} label={cl.name} value={fmt([0, 1, 2, 3, 4].reduce((a, k) => a + ix.tFound[cl.id * 5 + k], 0))} sub={TRACES[cl.trace].name} color={cl.hex} onClick={() => open(colourPop(cl.id))} />)}
      </Section>
      <Section title="Trace elements" count={`${TRACES.length}`} start={false}>
        {TRACES.map((t) => <Tile key={t.id} label={t.name} value={fmt(s.traces[t.id])} sub={`${fmt(s.traceSpent[t.id] ?? 0)} used · ${fmt(s.agg.trace[t.id] ?? 0)} crystals`} color={t.color} onClick={() => open(simple(t.name, [["In stock", fmt(s.traces[t.id])], ["Used", fmt(s.traceSpent[t.id] ?? 0)], ["Crystals grown with it", fmt(s.agg.trace[t.id] ?? 0)], ["Found in", LAYERS[t.layer].name]], t.blurb))} />)}
      </Section>
      <Section title="Ores" count={`${ORES.length}`} start={false}>
        {ORES.map((o) => <Tile key={o.id} label={o.name} value={fmt(s.ores[o.id])} sub={`${fmt(s.oreMined[o.id])} mined · ${fmt(s.oreSpent[o.id])} used`} color={o.color} onClick={() => open(simple(o.name, [["In stock", fmt(s.ores[o.id])], ["Mined", fmt(s.oreMined[o.id])], ["Used", fmt(s.oreSpent[o.id])], ["Layer", LAYERS[o.layer].name], ["Formula", o.formula]], o.blurb))} />)}
      </Section>
      <Section title="Heats" count={`${HEATS.length}`} start={false}>
        {HEATS.map((h) => <Tile key={h.id} label={h.name} value={fmt(s.agg.heat[h.id] ?? 0)} sub={`forges · ${pct(s.agg.heat[h.id] ?? 0, s.agg.heat.reduce((a, b) => a + b, 0), 0)}`} color={h.color} onClick={() => open(simple(h.name, [["Forges at this heat", fmt(s.agg.heat[h.id] ?? 0)], ["Temperature", h.temp]], h.blurb))} />)}
      </Section>
      <Section title="Seeds" count={`${Object.keys(x.seedFirst).length} / ${SEEDS.length} found`} start={false}>
        {SEEDS.map((sd) => <Tile key={sd.id} label={sd.name} value={fmt(x.seeds[sd.id] ?? 0)} sub={x.seedFirst[sd.id] ? `held · found ${dateStr(x.seedFirst[sd.id])}` : "not found yet"} color={x.seedFirst[sd.id] ? sd.color : undefined} onClick={() => open(simple(sd.name, [["Held", fmt(x.seeds[sd.id] ?? 0)], ["First found", x.seedFirst[sd.id] ? dateTime(x.seedFirst[sd.id]) : "Not yet"], ["Grown from it", fmt(x.harvests.filter((h) => h[1] === sd.id).length)], ["Grow time", `${sd.grow} min`]], sd.blurb))} />)}
      </Section>
      <Section title="Items and potions" count={`${potionsHeld} potions held`} start={false}>
        {ITEMS.map((it) => <Tile key={it.id} label={it.name} value={fmt(s.items[it.id] ?? 0)} sub="held" color={it.color} onClick={() => open(simple(it.name, [["Held", fmt(s.items[it.id] ?? 0)]], it.blurb))} />)}
        {POTIONS.map((p) => { const lg = x.potionLog[p.kind]; return <Tile key={p.kind} label={`${p.name} used`} value={fmt(lg?.[0] ?? 0)} sub={`forges boosted · ${fmt(lg?.[2] ?? 0)} hits`} color={p.color} onClick={() => open(simple(p.name, [["Forges it was active", fmt(lg?.[0] ?? 0)], ["Crystals it touched", fmt(lg?.[1] ?? 0)], ["Hits", fmt(lg?.[2] ?? 0)], ["Hits expected without it", fmt1(lg?.[3] ?? 0)]], p.what))} />; })}
      </Section>
      <Section title="Goals and bosses" count={`${fmt(Object.values(x.bossWins ?? {}).reduce((a, b) => a + b, 0))} bosses beaten`}>
        {(() => {
          const b = x.boss;
          const q = x.quests;
          const wins = x.bossWins ?? {};
          const totalWins = Object.values(wins).reduce((a, n) => a + n, 0);
          const setsDone = Object.keys(s.sets).length;
          const th = theme();
          return (
            <>
              <Tile label={`${th.boss} this week`} value={b ? (b.won ? "Beaten" : `${Math.ceil((b.hp / Math.max(1, b.max)) * 100)}%`) : "—"} sub={b ? `${fmt(b.dmg)} damage · ${fmt(b.strikes)} strikes` : "not met yet"} color={th.color}
                onClick={() => open(simple(th.boss, [["Health", b ? `${fmt(b.hp)} / ${fmt(b.max)}` : "—"], ["Damage this week", fmt(b?.dmg ?? 0)], ["Strikes this week", fmt(b?.strikes ?? 0)], ["Beaten here", fmt(b?.beaten ?? 0)], ...((b?.log ?? []).slice(-5).reverse().map(([at, max, name]) => [dateStr(at), `${name} · ${fmt(max)} health`] as [ReactNode, ReactNode]))], th.bossBlurb))} />
              <Tile label="Bosses beaten" value={fmt(totalWins)} sub="across every mine" color="#ff7a6a"
                onClick={() => open(simple("Bosses beaten", WORLDS.map((w) => [`${THEMES[w.id].boss} (${w.short})`, fmt(wins[w.id] ?? 0)] as [ReactNode, ReactNode]), "Each mine has its own boss. It comes back every Monday with more health."))} />
              <Tile label="Quests done" value={fmt(q?.done ?? 0)} sub={`${fmt(q?.chests ?? 0)} chests opened`} color={th.color}
                onClick={() => open(simple("Mine quests", [["Done in this mine", fmt(q?.done ?? 0)], ["Chests opened", fmt(q?.chests ?? 0)], ["Today", q ? `${q.list.filter((c) => c.done).length} / ${q.list.length}` : "—"], ...((q?.log ?? []).slice(-6).reverse().map(([at, label]) => [dateTime(at), label] as [ReactNode, ReactNode]))]))} />
              <Tile label="Today's quests" value={q ? `${q.list.filter((c) => c.done).length} / ${q.list.length}` : "—"} sub={q?.chest ? "chest opened" : "chest waiting"} color={th.color}
                onClick={() => open(simple("Today's quests", (q?.list ?? []).map((c) => [c.label, `${fmt(c.progress)} / ${fmt(c.target)}${c.claimed ? " · claimed" : c.done ? " · ready" : ""}`] as [ReactNode, ReactNode])))} />
              <Tile label="Set bonus" value={`+${setBonusPct(setsDone)}%`} sub={`${fmt(setsDone)} sets claimed`} color="#6fe0c8"
                onClick={() => open(simple("Set bonus", [["Sets claimed", `${fmt(setsDone)} / ${fmt(SETS.length)}`], ["Bonus now", `+${setBonusPct(setsDone)}% variant odds and shards`], ["Next 1%", setBonusPct(setsDone) >= 30 ? "maxed" : `${5 - (setsDone % 5)} more sets`]], "Every 5 sets claimed adds 1%, up to 30%."))} />
              <Tile label="Achievements" value={`${Object.keys(s.ach).length} / ${ACHIEVEMENTS.length}`} sub={`${((Object.keys(s.ach).length / ACHIEVEMENTS.length) * 100).toFixed(0)}% earned`} color="#c9a8ff" />
              <Tile label="Records broken" value={fmt(x.recordLog?.length ?? 0)} sub="personal bests beaten" color="#ffc451" />
            </>
          );
        })()}
      </Section>
      <Section title="Everything else">
        {([
          ["Rank", rankOf(s.xp).rank, `${fmt(s.xp)} XP`],
          ["Shards now", fmt(s.shards), `${fmt(c.shardsEarned)} earned · ${fmt(c.shardsSpent)} spent`],
          ["Ore pairs tried", Object.keys(s.recipes).length, "of 136"],
          ["Taps", fmt(c.taps), `${fmt(s.agg.oreSrc[0] ?? 0)} ore by hand`],
          ["Drill ore", fmt((s.agg.oreSrc[1] ?? 0) + (s.agg.oreSrc[2] ?? 0)), `${fmt(s.agg.oreSrc[2] ?? 0)} while away`],
          ["Time away", dur(c.offlineMs), "offline progress"],
          ["Melted", fmt(c.melted), "crystals"],
          ["Fused", fmt(c.fused), `${fmt(s.agg.fusions)} fusion minerals`],
          ["Geodes cracked", fmt(c.geodes), ""],
          ["Market buys", fmt(c.marketBuys), ""],
          ["Commissions", fmt(c.commissions), "completed"],
          ["Perfect tempers", fmt(s.agg.temper[0]), `${fmt(s.agg.temper[1])} good · ${fmt(s.agg.temper[2])} missed`],
          ["Best perfect streak", fmt(c.bestPerfectStreak), `${fmt(c.perfectStreak)} now`],
          ["Biggest crystal", `${(s.agg.bestCarats / 100).toFixed(2)} ct`, ""],
          ["Clearest crystal", `${s.agg.bestClarity}`, "clarity"],
          ["Seeds planted", fmt(x.planted), `${fmt(x.harvests.length)} harvested`],
          ["Chambers cracked", fmt(x.cracked), ""],
          ["Gems cut", fmt(x.cutTotal), `${fmt(gems)} held · ${fmt(x.gemsSold)} sold`],
          ["Museum exhibits", fmt(Object.keys(x.museum).length), `${fmt(x.donations)} donations`],
          ["Expeditions", fmt(x.expDone), `${x.crews} crews`],
          ["Boulders broken", fmt(x.boulder?.beaten ?? 0), ""],
          ["Crystal of the day", fmt(x.cotdFound), "found"],
          ["Customers served", fmt(x.served), `${fmt(x.rep)} reputation`],
          ["Trades", fmt(x.traded), `${fmt(x.tokens)} tokens now`],
          ["Alchemy", fmt(x.alchemy), `${fmt(x.quint)} Quintessence`],
          ["Reforges", fmt(x.reforges), `${fmt(x.embers)} embers`],
          ["Pet", x.pet ? x.pet.name : "None", x.pet ? `level ${x.pet.lvl} · fed ${fmt(x.petFed)}×` : ""],
          ["Challenge medals", fmt((x.medals ?? []).reduce((a, b) => a + b, 0)), (x.medals ?? []).join(" / ")],
          ["Radar uses", fmt(x.radarUses), ""],
          ["Potions brewed", fmt(x.brewed), `${fmt(x.drunk)} drunk · ${potionsHeld} held`],
          ["Seeds held", fmt(seedsHeld), ""],
          ["Goals reached", fmt(x.goalsDone), `${x.goals.length} pinned`],
          ["Locked crystals", fmt(Object.keys(x.locked).length), ""],
          ["Sets", fmt(d.setsDone), `${d.setsClaimable} to claim`],
          ["Achievements", fmt(Object.keys(s.ach).length), ""],
          ["Sessions", fmt(s.sessions.length), dur(s.playMs)],
          ["Forge rolls checked", fmt(forgeRolls), "for luck stats"],
        ] as [string, ReactNode, string][]).map(([l, v, sub]) => <Tile key={l} label={l} value={v} sub={sub || undefined} onClick={() => open(simple(l, [[l, v], ...(sub ? [["Details", sub] as [ReactNode, ReactNode]] : [])]))} />)}
      </Section>
      {pop && <Modal onClose={() => setPop(null)} title={pop.title}>{pop.body()}</Modal>}
    </>
  );
}

// ---------- every crystal that could exist ----------
const keyOfDay = (t: number) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
export function PossibleStats() {
  const s = useGame();
  const d = derived(s);
  const ix = useIndex(s);
  const mi = mutIndex(s);
  const mf = mutFormsBy(s);
  const isSweptAny = (m: number) => Object.values(s.x.swept).some((bs) => bs.includes(m + 1));
  const [pop, setPop] = useState<Pop | null>(null);
  const open: Open = setPop;
  const sums = mineSummaries(s);
  const rl = realmOf(s);
  const N = MINERALS.length, H = HABITS.length, T = TINTS.length;
  const pace = (() => { let t = 0; for (let k = 0; k < 7; k++) t += s.agg.days[keyOfDay(Date.now() - k * 86400_000)]?.[2] ?? 0; return t / 7; })();
  // a part of the Codex fills at the share of new finds it has had so far
  const eta = (left: number, found: number) => {
    const rate = pace * (d.codex ? found / d.codex : 0);
    return left <= 0 ? "Complete" : rate < 0.01 ? "Play a little more to see your pace" : left / rate > 36500 ? "Over 100 years at this pace" : `${fmt(Math.ceil(left / rate))} days at this week's pace`;
  };
  const famTotals = useMemo(() => FAMILIES.map((f) => { const out = [0, 0, 0, 0, 0, 0]; for (const m of MINERALS) if (m.family === f.id) tierTotalsOf(m.id).forEach((n, t) => (out[t] += n)); return out; }), []);
  const variantFound = d.variantsOwned.reduce((a, b) => a + b, 0);
  // crystal and mutation pairs in the Codex, swept blocks included
  const mutPairs = mi.total;
  const gemForms = useMemo(() => new Set(s.x.gems.map((g) => `${g[1]}:${g[3]}`)).size, [s.x.gems.length]);
  const detail = (title: ReactNode, possible: number, found: number, extra: [ReactNode, ReactNode][] = [], more?: () => ReactNode, note?: string): Pop => ({
    title,
    body: () => (
      <>
        {note && <p className="muted" style={{ marginTop: 0 }}>{note}</p>}
        <div className="pos-big"><b>{fmt(found)}</b><span>of {fmt(possible)} found</span></div>
        <div className="meter-b" style={{ height: 8, marginBottom: 12 }}><span style={{ width: `${Math.max(found ? 0.5 : 0, (found / possible) * 100)}%` }} /></div>
        <KV rows={[["Possible", fmt(possible)], ["Found", fmt(found)], ["Still to find", fmt(possible - found)], ["Complete", pct(found, possible, 4)], ...(possible >= 10000 ? [["Time to finish", eta(possible - found, found)] as [ReactNode, ReactNode]] : []), ...extra]} />
        {more && more()}
      </>
    ),
  });
  const codexPop = detail("Every form in this mine", ALL_FORMS, d.codex + mi.total, [["Formula", `${N} minerals × ${H} shapes × ${T} colours × ${FORM_MULT} (plain or any of ${MUTATIONS.length} mutations)`], ["Normal crystals", `${fmt(d.codex)} of ${fmt(CODEX_SIZE)}`], ["Mutated forms", `${fmt(mi.total)} of ${fmt(ALL_FORMS - CODEX_SIZE)}`], ["Your pace", `${fmt1(pace)} new a day`]], () => (
    <><PopH>By rarity</PopH><HBars rows={TIERS.map((t) => ({ label: `${t.name} (${fmt(d.tiers[t.id] + mi.tier[t.id])} / ${fmt(TIER_TOTALS[t.id] * FORM_MULT)})`, value: TIER_TOTALS[t.id], color: t.color }))} /></>
  ), "A crystal is one mineral in one shape and one colour. Each can be found plain or with any one of the mutations, and every one of those forms has its own Codex entry.");
  return (
    <>
      <div className="ehero">
        <button className="ehero-main" onClick={() => open(codexPop)}>
          <span className="etile-l">Possible forms in {WORLDS[WORLD].name}</span>
          <b className="ehero-n">{fmt(ALL_FORMS)}</b>
          <span className="etile-s">{fmt(d.codex + mi.total)} found ({fmt(d.codex)} normal, {fmt(mi.total)} mutated) · {fmt(ALL_FORMS - d.codex - mi.total)} still out there</span>
          <div className="meter-b" style={{ marginTop: 10, height: 8 }}><span style={{ width: `${Math.max(0.6, ((d.codex + mi.total) / ALL_FORMS) * 100)}%`, background: "#a99bff" }} /></div>
        </button>
        <div className="ehero-side">
          <Tile big label={`Across all ${WORLDS.length} mines`} value={fmt(ALL_FORMS * WORLDS.length)} sub={`${fmt(sums.reduce((a, m) => a + m.forms, 0))} found`} color="#7affc8" onClick={() => open(detail("Every form in every mine", ALL_FORMS * WORLDS.length, sums.reduce((a, m) => a + m.forms, 0), [], () => <><PopH>By mine</PopH><HBars rows={sums.map((m) => ({ label: `${WORLDS[m.world].name}${m.open ? "" : " (locked)"}`, value: m.codex, color: WORLDS[m.world].color }))} /></>))} />
          <Tile big label="With every variant" value={fmt(CODEX_SIZE * 8)} sub={`${fmt(variantFound)} variant entries found`} color="#ffc451" onClick={() => open(detail("Every crystal in every variant", CODEX_SIZE * 8, variantFound, [["Formula", `${fmt(CODEX_SIZE)} crystals × 8 variants`]], () => <><PopH>By variant</PopH><HBars rows={VARIANTS.map((v) => ({ label: v.name, value: d.variantsOwned[v.id], color: v.color }))} /></>))} />
          <Tile big label="With every mutation" value={fmt(CODEX_SIZE * MUTATIONS.length)} sub={`${fmt(mutPairs)} crystal and mutation pairs found`} color="#ff6b93" onClick={() => open(detail("Every crystal with every mutation", CODEX_SIZE * MUTATIONS.length, mutPairs, [["Formula", `${fmt(CODEX_SIZE)} crystals × ${MUTATIONS.length} mutations`], ["Mutation kinds found", `${Object.keys(s.x.mutFirst).length} of ${MUTATIONS.length}`]], () => <><PopH>Forms of each mutation (of {fmt(CODEX_SIZE)})</PopH><HBars rows={MUTATIONS.map((m) => ({ label: m.name, value: mf[m.id], color: m.color }))} max={CODEX_SIZE} /></>))} />
          <Tile big label="As cut gems" value={fmt(CODEX_SIZE * CUTS.length)} sub={`${fmt(gemForms)} crystal and cut pairs`} color="#5aa9ff" onClick={() => open(detail("Every crystal in every gem cut", CODEX_SIZE * CUTS.length, gemForms, [["Formula", `${fmt(CODEX_SIZE)} crystals × ${CUTS.length} cuts`]], () => <><PopH>Cuts</PopH><HBars rows={CUTS.map((c, i) => ({ label: c.name, value: s.x.gems.filter((g) => g[3] === i).length }))} /></>))} />
        </div>
      </div>

      <Section title="How the number is made" count={`${N} × ${H} × ${T} = ${fmt(CODEX_SIZE)} crystals, × ${FORM_MULT} = ${fmt(ALL_FORMS)} forms`}>
        <Tile label="Minerals" value={N} sub={`${d.minerals} discovered`} color="#a99bff" onClick={() => open(detail("Minerals", N, d.minerals, [["Normal press", `${MINERALS.filter((m) => !m.deep && s.minerals[m.id]).length} of ${MINERALS.filter((m) => !m.deep).length}`], ["Deep Press", `${MINERALS.filter((m) => m.deep && s.minerals[m.id]).length} of ${MINERALS.filter((m) => m.deep).length}`], ["Crystals per mineral", fmt(PER_MINERAL)]], () => <><PopH>By family</PopH><HBars rows={FAMILIES.map((f) => ({ label: `${f.short} (${MINERALS.filter((m) => m.family === f.id && s.minerals[m.id]).length}/${MINERALS.filter((m) => m.family === f.id).length})`, value: MINERALS.filter((m) => m.family === f.id && s.minerals[m.id]).length, color: f.color }))} /></>))} />
        <Tile label="Shapes" value={H} sub={`${ix.hFound.filter((n) => n).length} seen`} color="#6fd39c" onClick={() => open(detail("Shapes", H, ix.hFound.filter((n) => n).length, [["Crystals per shape", fmt(N * T)]], () => <><PopH>Crystals found in each shape (of {fmt(N * T)})</PopH><HBars rows={HABITS.map((h) => ({ label: h.name, value: ix.hFound[h.id] }))} /></>))} />
        <Tile label="Colours" value={T} sub={`${ix.tFound.filter((n) => n).length} seen · ${COLOURS.length} × ${TONES.length} tones`} color="#ff8ad8" onClick={() => open(detail("Colours", T, ix.tFound.filter((n) => n).length, [["Base colours", COLOURS.length], ["Tones each", TONES.length], ["Crystals per colour", fmt(N * H)]], () => <><PopH>By trace element</PopH><HBars rows={TRACES.map((t) => ({ label: t.name, value: ix.tFound.slice(t.id * 25, t.id * 25 + 25).reduce((a, b) => a + b, 0), color: t.color }))} /></>))} />
        <Tile label="Per mineral" value={fmt(PER_MINERAL * FORM_MULT)} sub={`${fmt(PER_MINERAL)} crystals × ${FORM_MULT} forms`} onClick={() => open(detail("Forms per mineral", PER_MINERAL * FORM_MULT * N, d.codex + mi.total, [["Each mineral", `${fmt(PER_MINERAL * FORM_MULT)} forms (${fmt(PER_MINERAL)} crystals × ${FORM_MULT})`], ["Best mineral", (() => { const all = d.perMineral.map((n, i) => n + mi.mineral[i]); const m = all.indexOf(Math.max(...all)); return `${MINERALS[m].name}: ${fmt(all[m])}`; })()]]))} />
        <Tile label="Normal press" value={fmt((N / 2) * PER_MINERAL)} sub={`${fmt(MINERALS.filter((m) => !m.deep).reduce((a, m) => a + d.perMineral[m.id], 0))} found`} onClick={() => open(detail("Normal-press crystals", (N / 2) * PER_MINERAL, MINERALS.filter((m) => !m.deep).reduce((a, m) => a + d.perMineral[m.id], 0)))} />
        <Tile label="Deep Press" value={fmt((N / 2) * PER_MINERAL)} sub={`${fmt(MINERALS.filter((m) => m.deep).reduce((a, m) => a + d.perMineral[m.id], 0))} found`} onClick={() => open(detail("Deep Press crystals", (N / 2) * PER_MINERAL, MINERALS.filter((m) => m.deep).reduce((a, m) => a + d.perMineral[m.id], 0)))} />
      </Section>

      <Section title="By rarity" count={`${TIERS.length} tiers`}>
        {TIERS.map((t) => <Tile key={t.id} label={t.name} value={fmt(TIER_TOTALS[t.id] * FORM_MULT)} sub={`${fmt(d.tiers[t.id] + mi.tier[t.id])} found · ${pct(d.tiers[t.id] + mi.tier[t.id], TIER_TOTALS[t.id] * FORM_MULT, 3)}`} color={t.color} onClick={() => open(detail(`${t.name} forms`, TIER_TOTALS[t.id] * FORM_MULT, d.tiers[t.id] + mi.tier[t.id], [["Share of the Codex", pct(TIER_TOTALS[t.id], CODEX_SIZE, 1)], ["Shards for each new one", fmt(t.shards)]], () => <><PopH>Possible in each family</PopH><HBars rows={FAMILIES.map((f, i) => ({ label: `${f.short} (${fmt(ix.famTier[i][t.id])} found)`, value: famTotals[i][t.id], color: f.color }))} /></>))} />)}
      </Section>

      <Section title="By family" count={`${FAMILIES.length} families`}>
        {FAMILIES.map((f, i) => { const ms = MINERALS.filter((m) => m.family === f.id); return <Tile key={f.id} label={f.name} value={fmt(ms.length * PER_MINERAL * FORM_MULT)} sub={`${fmt(ix.famFound[i] + mi.family[i])} found`} color={f.color} onClick={() => open(detail(f.name, ms.length * PER_MINERAL * FORM_MULT, ix.famFound[i] + mi.family[i], [["Minerals", `${ms.filter((m) => s.minerals[m.id]).length} of ${ms.length} found`]], () => <><PopH>Each mineral (of {fmt(PER_MINERAL)})</PopH><HBars rows={ms.map((m) => ({ label: s.minerals[m.id] ? m.name : "Undiscovered", value: d.perMineral[m.id], color: f.color }))} max={PER_MINERAL} /><PopH>By rarity</PopH><HBars rows={TIERS.map((t) => ({ label: `${t.name} (${fmt(ix.famTier[i][t.id])} / ${fmt(famTotals[i][t.id])})`, value: ix.famTier[i][t.id], color: t.color }))} /></>))} />; })}
      </Section>

      <Section title="By variant" count="8 variants">
        {VARIANTS.map((v) => <Tile key={v.id} label={v.name} value={fmt(CODEX_SIZE)} sub={`${fmt(d.variantsOwned[v.id])} found · ${pct(d.variantsOwned[v.id], CODEX_SIZE, 3)}`} color={v.color} onClick={() => open(detail(`${v.name} crystals`, CODEX_SIZE, d.variantsOwned[v.id], [["Odds per crystal", `1 in ${fmt(v.odds)}`], ["Copies held", fmt(ix.held[v.id])]]))} />)}
      </Section>

      <Section title="By mine" count={`${WORLDS.length} mines`}>
        {sums.map((m) => <Tile key={m.world} label={WORLDS[m.world].name} value={fmt(ALL_FORMS)} sub={m.open ? `${fmt(m.forms)} found · ${m.minerals}/250 minerals` : WORLDS[m.world].realm === 0 ? `Locked · rank ${WORLDS[m.world].rank}` : WORLDS[m.world].realm === 1 ? "Locked · needs its bridge" : "Locked · needs research"} color={WORLDS[m.world].color} onClick={() => open(detail(WORLDS[m.world].name, ALL_FORMS, m.forms, [["Minerals", `${m.minerals} of 250`], ["Mutations found", `${m.mutations} of 50`], ["Seeds found", `${m.seeds} of 50`], ["Layers open", `${m.layers} of 6`]], undefined, WORLDS[m.world].blurb))} />)}
      </Section>

      <Section title="By world" count={`${REALMS.length} worlds`}>
        {REALMS.map((rm) => { const ms = rm.mines.map((w) => sums[w]); const f = ms.reduce((a, m) => a + m.forms, 0); return <Tile key={rm.id} label={`World ${rm.id + 1}: ${rm.name}`} value={fmt(ALL_FORMS * 4)} sub={`${ms.filter((m) => m.open).length}/4 mines · ${fmt(f)} found`} color={rm.color} onClick={() => open(detail(rm.name, ALL_FORMS * 4, f, [["Mines open", `${ms.filter((m) => m.open).length} of 4`], ["Minerals", `${ms.reduce((a, m) => a + m.minerals, 0)} of 1,000`], ["Crystals grown", fmt(ms.reduce((a, m) => a + m.crystals, 0))], ["Ore mined", fmt(ms.reduce((a, m) => a + m.ore, 0))], ["How mines open", rm.how]], () => <><PopH>By mine</PopH><HBars rows={ms.map((m) => ({ label: `${WORLDS[m.world].name}${m.open ? "" : " (locked)"}`, value: m.forms, color: WORLDS[m.world].color }))} /></>, rm.blurb))} />; })}
        <Tile label="Bridges built" value={`${rl.bridges.length} / 4`} sub={`${fmt(rl.voyages)} airship voyages · ${fmt(rl.partsEarned)} parts`} color={REALMS[1].color} onClick={() => open(detail("Skyreach bridges", 4, rl.bridges.length, [["Airships", `${rl.ships.length} of 3`], ["Voyages", fmt(rl.voyages)], ["Parts brought back", fmt(rl.partsEarned)], ...PARTS.map((p) => [p.name, fmt(rl.parts[p.key])] as [ReactNode, ReactNode])]))} />
        <Tile label="Research" value={`${rl.research.length} / ${RESEARCH.length}`} sub={`${fmt(rl.insight)} Insight · ${fmt(rl.insightEarned)} earned`} color={REALMS[2].color} onClick={() => open(detail("Clockwork research", RESEARCH.length, rl.research.length, [["Insight now", fmt(rl.insight)], ["Insight earned", fmt(rl.insightEarned)], ["Insight spent", fmt(RESEARCH.filter((n) => rl.research.includes(n.id)).reduce((a, n) => a + n.cost, 0))]], () => <><PopH>Not researched yet</PopH><p className="small muted">{RESEARCH.filter((n) => !rl.research.includes(n.id)).map((n) => n.name).join(", ") || "None. The tree is complete."}</p></>))} />
      </Section>

      <Section title="Collections" count={`${COLLECTIONS.length} collections · ${COLL_TOTAL} items`}>
        {COLLECTIONS.map((c) => { const u = Object.keys(rl.coll[c.key] ?? {}).length; const n = Object.values(rl.coll[c.key] ?? {}).reduce((a, b) => a + b, 0); return <Tile key={c.key} label={c.name} value={`${u} / ${c.items.length}`} sub={`${fmt(n)} found in all`} color={c.color} onClick={() => open(detail(c.name, c.items.length, u, [["Found in all", fmt(n)], ["Duplicates", fmt(n - u)], ["Where", c.from], ["Set bonus now", collTier(rl, c.key) ? `+${c.tiers[collTier(rl, c.key) - 1]}% ${BONUS_NAME[c.bonus]}` : "None yet"]], () => <><PopH>By rarity</PopH><HBars rows={RAR.map((r, i) => ({ label: `${r.name} (${c.items.filter((it, j) => it.rar === i && rl.coll[c.key]?.[j]).length}/${c.items.filter((it) => it.rar === i).length})`, value: c.items.reduce((a, it, j) => a + (it.rar === i ? rl.coll[c.key]?.[j] ?? 0 : 0), 0), color: r.color }))} /></>, c.blurb))} />; })}
      </Section>

      <Section title="Other things to collect">
        <Tile label="Mutation kinds" value={MUTATIONS.length} sub={`${Object.keys(s.x.mutFirst).length} found`} color="#ff6b93" onClick={() => open(detail("Mutation kinds", MUTATIONS.length, Object.keys(s.x.mutFirst).length, [], () => <><PopH>Not found yet</PopH><p className="small muted">{MUTATIONS.filter((m) => !s.x.mutFirst[m.id]).map((m) => m.name).join(", ") || "None. You've found them all."}</p></>))} />
        <Tile label="Seeds" value={SEEDS.length} sub={`${Object.keys(s.x.seedFirst).length} found`} color="#6fd39c" onClick={() => open(detail("Seeds", SEEDS.length, Object.keys(s.x.seedFirst).length, [], () => <><PopH>Not found yet</PopH><p className="small muted">{SEEDS.filter((x) => !s.x.seedFirst[x.id]).map((x) => x.name).join(", ") || "None."}</p></>))} />
        <Tile label="Ore pairs" value={136} sub={`${Object.keys(s.recipes).length} tried`} onClick={() => open(detail("Ore pairs", 136, Object.keys(s.recipes).length, [["Ores", ORES.length]]))} />
        <Tile label="Sets" value={SETS.length} sub={`${d.setsDone} complete`} color="#f2c55a" onClick={() => open(detail("Sets", SETS.length, d.setsDone, [["Ready to claim", d.setsClaimable]]))} />
        <Tile label="Achievements" value={ACHIEVEMENTS.length} sub={`${Object.keys(s.ach).length} earned`} color="#b88aff" onClick={() => open(detail("Achievements", ACHIEVEMENTS.length, Object.keys(s.ach).length))} />
        <Tile label="Gem cuts" value={CUTS.length} sub={`${new Set(s.x.gems.map((g) => g[3])).size} used`} color="#5aa9ff" onClick={() => open(detail("Gem cuts", CUTS.length, new Set(s.x.gems.map((g) => g[3])).size))} />
      </Section>
      {pop && <Modal onClose={() => setPop(null)} title={pop.title}>{pop.body()}</Modal>}
    </>
  );
}

// ---------- one day or one week ----------
function RangeView({ days }: { days: number }) {
  const s = useGame();
  const [pop, setPop] = useState<Pop | null>(null);
  const start = (() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime() - (days - 1) * 86400_000; })();
  const keys = Array.from({ length: days }, (_, i) => keyOfDay(start + i * 86400_000));
  const sum = (i: number) => keys.reduce((a, k) => a + (s.agg.days[k]?.[i] ?? 0), 0);
  const log = s.log.filter((f) => f[0] >= start);
  const partial = s.log.length >= 4000 && s.log[0][0] > start;
  const finds = (pred: (f: SaveData["log"][number]) => boolean) => log.filter(pred).slice(-12).reverse().map((f) => ({ id: f[1], v: f[2], salt: f[5], t: f[0], mut: f[9] }));
  const count = (pred: (f: SaveData["log"][number]) => boolean) => log.reduce((a, f) => a + (pred(f) ? 1 : 0), 0);
  const listPop = (title: ReactNode, pred: (f: SaveData["log"][number]) => boolean, rows: [ReactNode, ReactNode][] = []): Pop => ({ title, body: () => <><KV rows={[["Found in this period", fmt(count(pred))], ...rows]} /><PopH>Latest</PopH><Finds list={finds(pred)} /></> });
  const label = days === 1 ? "today" : "this week";
  const mutCounts = MUTATIONS.map((m) => count((f) => f[9] === m.id));
  const famCounts = FAMILIES.map((fm) => count((f) => crystal(f[1]).mineral.family === fm.id));
  const newMinerals = Object.entries(s.minerals).filter(([, t]) => t >= start);
  return (
    <>
      {partial && <p className="small muted">Only your last 4,000 finds are kept in detail, so counts by variant, rarity and mutation start partway through this period.</p>}
      <div className="ehero">
        <button className="ehero-main" onClick={() => setPop({ title: `Crystals grown ${label}`, body: () => <KV rows={keys.map((k) => [k, fmt(s.agg.days[k]?.[1] ?? 0)])} /> })}>
          <span className="etile-l">Crystals grown {label}</span>
          <b className="ehero-n">{fmt(sum(1))}</b>
          <span className="etile-s">{fmt(sum(0))} forges · {dur(sum(5))} played</span>
        </button>
        <div className="ehero-side">
          <Tile big label="New to the Codex" value={fmt(sum(2))} sub={label} color="#a99bff" onClick={() => setPop(listPop("New to the Codex", (f) => f[6] === 0))} />
          <Tile big label="Shards earned" value={fmt(sum(3))} sub={label} color="#f2c55a" />
          <Tile big label="Special variants" value={fmt(sum(4))} sub={label} color="#ffc451" onClick={() => setPop(listPop("Special variants", (f) => f[2] > 0))} />
          <Tile big label="New minerals" value={fmt(newMinerals.length)} sub={newMinerals.slice(0, 3).map(([m]) => MINERALS[+m].name).join(", ") || "none yet"} color="#6fd39c" onClick={() => setPop({ title: `New minerals ${label}`, body: () => <KV rows={newMinerals.map(([m, t]) => [MINERALS[+m].name, dateTime(t)])} /> })} />
        </div>
      </div>
      <Section title="Variants" count={label}>
        {VARIANTS.map((v) => <Tile key={v.id} label={v.name} value={fmt(count((f) => f[2] === v.id))} color={v.color} onClick={() => setPop(listPop(v.name, (f) => f[2] === v.id))} />)}
      </Section>
      <Section title="Rarity tiers" count={label}>
        {TIERS.map((t) => <Tile key={t.id} label={t.name} value={fmt(count((f) => crystal(f[1]).tier === t.id))} color={t.color} onClick={() => setPop(listPop(t.name, (f) => crystal(f[1]).tier === t.id))} />)}
      </Section>
      <Section title="Mutations" count={`${mutCounts.filter((n) => n).length} kinds ${label}`}>
        {MUTATIONS.filter((m) => mutCounts[m.id]).map((m) => <Tile key={m.id} label={m.name} value={fmt(mutCounts[m.id])} color={m.color} onClick={() => setPop(listPop(m.name, (f) => f[9] === m.id))} />)}
        {!mutCounts.some((n) => n) && <p className="small muted">No mutations {label} yet.</p>}
      </Section>
      <Section title="Families" count={label}>
        {FAMILIES.map((fm) => <Tile key={fm.id} label={fm.name} value={fmt(famCounts[fm.id])} color={fm.color} onClick={() => setPop(listPop(fm.name, (f) => crystal(f[1]).mineral.family === fm.id))} />)}
      </Section>
      {pop && <Modal onClose={() => setPop(null)} title={pop.title}>{pop.body()}</Modal>}
    </>
  );
}

// ---------- personal bests ----------
export function PersonalBests() {
  const s = useGame();
  const [pop, setPop] = useState<Pop | null>(null);
  const rec = s.x.records ?? {};
  const log = s.x.recordLog ?? [];
  return (
    <>
      <Section title="Personal bests" count={`${log.length} records broken so far`}>
        {RECORDS.map((r) => {
          const cur = rec[r.key];
          const hist = log.filter((l) => l[1] === r.key);
          return (
            <Tile key={r.key} label={r.name} value={cur ? `${recFmt(r, cur[0])}` : "—"} sub={cur ? `${r.unit} · ${dateStr(cur[1])}` : r.unit} color={r.key.startsWith("dry") ? "#5d6474" : "#f2c55a"}
              onClick={() => setPop({ title: r.name, body: () => (
                <>
                  <p className="muted" style={{ marginTop: 0 }}>{r.blurb}</p>
                  <KV rows={[["Best", cur ? `${recFmt(r, cur[0])} ${r.unit}` : "Not set yet"], ["Set on", cur ? dateTime(cur[1]) : "—"], ["Times broken", fmt(hist.length)]]} />
                  {hist.length > 0 && <><PopH>History</PopH><KV rows={[...hist].reverse().slice(0, 20).map((h) => [dateTime(h[0]), `${recFmt(r, h[3])} → ${recFmt(r, h[2])}`])} /></>}
                </>
              ) })} />
          );
        })}
      </Section>
      {pop && <Modal onClose={() => setPop(null)} title={pop.title}>{pop.body()}</Modal>}
    </>
  );
}
