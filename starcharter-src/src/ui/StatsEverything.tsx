// Stats › Everything: one long page of tiles, like Crystal Forge's. Each section can be hidden, each tile opens its numbers.
import { useMemo, useState, type ReactNode } from "react";
import { CODEX, MORPHS, STRAINS, TIERS, VARIANTS } from "../gen/catalog";
import { CREATURES, MINERALS, MOON_TYPES, MUTATIONS, RING_STYLES, SEEDS } from "../gen/collect";
import { COLLECTION_TOTALS, colStats, decodePlanet } from "../game/collect";
import { rankOf } from "../game/defs";
import { ACHIEVEMENTS } from "../game/economy";
import type { SaveData } from "../game/types";
import { useGame } from "../game/store";
import { ALL_FORMS, FAMILIES, codexIndex } from "./CodexHub";
import { HBars } from "./charts";
import { Modal, Seg, dur, fmt, pct } from "./common";
import { openRef } from "./StatsMore";
import { openDetail } from "./Detail";
import { ARCH_BY_ID } from "../gen/catalog";

type Pop = { title: ReactNode; body: () => ReactNode };

export function Tile({ label, value, sub, color, onClick, big }: { label: ReactNode; value: ReactNode; sub?: ReactNode; color?: string; onClick?: () => void; big?: boolean }) {
  return (
    <button className={`etile ${big ? "big" : ""}`} style={color ? { ["--c" as string]: color } : undefined} onClick={onClick} disabled={!onClick}>
      <span className="etile-l">{label}</span>
      <b className="etile-v">{value}</b>
      {sub !== undefined && <span className="etile-s">{sub}</span>}
    </button>
  );
}
export function Section({ title, count, children, start = true }: { title: string; count?: ReactNode; children: ReactNode; start?: boolean }) {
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
export function KV({ rows }: { rows: [ReactNode, ReactNode][] }) {
  return <div className="kvl">{rows.map(([k, v], i) => <div key={i} className="kv-r"><span>{k}</span><b>{v}</b></div>)}</div>;
}
const PopH = ({ children }: { children: ReactNode }) => <div className="label" style={{ margin: "16px 0 8px" }}>{children}</div>;

const DAY = 86400000;
const startOfDay = (t = Date.now()) => { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); };

/** Counts over the whole save that the tiles need, gathered in one pass. */
function useIndex(s: SaveData) {
  return useMemo(() => {
    const held = [0, 0, 0, 0, 0, 0, 0, 0];
    for (const k in s.inv) s.inv[k].forEach((n, v) => (held[v] += n));
    const owned = [0, 0, 0, 0, 0, 0, 0, 0];
    for (const k in s.vars) for (let v = 0; v < 8; v++) if (s.vars[k] & (1 << v)) owned[v]++;
    const strainN = STRAINS.map(() => 0);
    const morphN: Record<string, number> = {};
    for (const e of CODEX) if (e.morph && s.found[e.id]) morphN[e.morph] = (morphN[e.morph] ?? 0) + 1;
    for (const key in s.col.combos) if (key.startsWith("p:")) { const seen = new Set<number>(); for (const c of s.col.combos[key]) seen.add(decodePlanet(c).strain); seen.forEach((x) => strainN[x]++); }
    const famFound: Record<string, number> = {};
    for (const f of FAMILIES) famFound[f.id] = f.kinds.reduce((a, k) => a + k.entries.filter((e) => s.found[e.id]).length, 0);
    const tierFinds = TIERS.map(() => 0);
    for (const f of s.log.finds) if (f[5] !== 3) tierFinds[f[3]]++;
    return { held, owned, strainN, morphN, famFound, tierFinds };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.log.finds.length, Object.keys(s.vars).length, Object.keys(s.col.combos).length]);
}

export function EverythingStats() {
  const s = useGame();
  const [range, setRange] = useState<"today" | "week" | "all">("all");
  const [pop, setPop] = useState<Pop | null>(null);
  const ix = useIndex(s);
  const cx = codexIndex(s);
  const st = colStats(s);
  const T = COLLECTION_TOTALS;
  const c = s.counters;
  const finds = s.log.finds.filter((f) => f[5] !== 3);
  const mutTotal = Object.values(s.col.mutsSeen).reduce((a, b) => a + b, 0);
  const shinyFinds = c.vfinds.slice(4).reduce((a, b) => a + b, 0);
  const simple = (title: string, rows: [ReactNode, ReactNode][], note?: string): Pop => ({ title, body: () => <>{note && <p className="muted" style={{ marginTop: 0 }}>{note}</p>}<KV rows={rows} /></> });
  const rangeBar = (
    <div className="erange">
      <Seg value={range} onChange={setRange} options={[{ id: "today", label: "Today" }, { id: "week", label: "This week" }, { id: "all", label: "All time" }]} />
    </div>
  );
  const popup = pop && <Modal title={pop.title} onClose={() => setPop(null)}>{pop.body()}</Modal>;
  if (range !== "all") return <>{rangeBar}<RangeView s={s} since={range === "today" ? startOfDay() : startOfDay() - 6 * DAY} label={range === "today" ? "today" : "in the last 7 days"} /></>;
  const r = rankOf(s.xp);
  const locks = c.perfect + c.good + c.miss;
  const coll: [string, number, number, string][] = [
    ["Moons", st.moons, T.moons, "#d8dcff"], ["Life", st.creatures, T.creatures, "#5fd39a"], ["Minerals", st.minerals, T.minerals, "#9fe8f0"], ["Ring styles", st.rings, T.rings, "#ffd38a"],
    ["Constellations", st.consts, T.consts, "#fff3a0"], ["Seeds", Object.keys(s.col.combos).filter((k) => k.startsWith("s:")).length, SEEDS.length, "#b8e07a"], ["Mini planets", st.minis, T.minis, "#7dffb5"],
    ["Mythic worlds", st.myths, T.myths, "#ffcf4a"], ["Seasonal worlds", st.seasonal, T.seasonal, "#ff9fe0"], ["Lore pages", st.lore, T.lore, "#b9a6ff"], ["Hybrids", st.hybrids, T.hybrids, "#8fd8ff"], ["Frames", st.frames, T.frames, "#e0b8ff"],
  ];
  const mutBases = [...new Set(MUTATIONS.map((m) => m.base))];
  return (
    <>
      {rangeBar}
      <div className="ehero">
        <button className="ehero-main" onClick={() => setPop(simple("Planets catalogued", [["Planets catalogued", fmt(finds.length)], ["Systems charted", fmt(Object.keys(s.scanned).length)], ["Scans", fmt(s.log.scans.length)], ["Rescans", fmt(c.rescans)], ["Auto-scans", fmt(c.autoScans)], ["New to the Codex", fmt(finds.filter((f) => f[5] === 0).length)], ["Play time", dur(s.playMs)]]))}>
          <span className="etile-l">Planets catalogued, all time</span>
          <b className="ehero-n">{fmt(finds.length)}</b>
          <span className="etile-s">{fmt(Object.keys(s.scanned).length)} systems charted · {dur(s.playMs)} played</span>
        </button>
        <div className="ehero-side">
          <Tile big label="In your Codex" value={fmt(cx.found + cx.mutated)} sub={`${pct(cx.found + cx.mutated, ALL_FORMS, 2)} of ${fmt(ALL_FORMS)} forms`} color="#a99bff" onClick={() => setPop({ title: "Your Codex", body: () => <><KV rows={[["Forms found", fmt(cx.found + cx.mutated)], ["Of", fmt(ALL_FORMS)], ["Normal entries", `${fmt(cx.found)} of ${fmt(CODEX.length)}`], ["Mutated forms", `${fmt(cx.mutated)} of ${fmt(ALL_FORMS - CODEX.length)}`], ["Kinds of world", `${cx.kindsFound}`]]} /><PopH>By rarity</PopH><HBars rows={TIERS.map((t) => ({ label: t.name, value: cx.tiers[t.id], color: t.color }))} /></> })} />
          <Tile big label="Copies held" value={fmt(ix.held.reduce((a, b) => a + b, 0))} sub={`${fmt(ix.held.slice(1).reduce((a, b) => a + b, 0))} are special variants`} color="#8b92a3" onClick={() => setPop({ title: "Copies held", body: () => <HBars rows={VARIANTS.map((v) => ({ label: v.name, value: ix.held[v.id], color: v.color }))} /> })} />
          <Tile big label="Mutated finds" value={fmt(mutTotal)} sub={`${fmt(Object.keys(s.col.mutsSeen).length)} of ${fmt(MUTATIONS.length)} kinds`} color="#ff6b93" onClick={() => setPop({ title: "Most found mutations", body: () => <HBars rows={MUTATIONS.filter((m) => s.col.mutsSeen[m.id]).sort((a, b) => (s.col.mutsSeen[b.id] ?? 0) - (s.col.mutsSeen[a.id] ?? 0)).slice(0, 30).map((m) => ({ label: m.name, value: s.col.mutsSeen[m.id], color: m.color }))} /> })} />
          <Tile big label="Shiny found" value={fmt(shinyFinds)} sub={`${fmt(cx.shiny)} shiny Codex entries`} color="#ffc451" onClick={() => openRef("v:4")} />
        </div>
      </div>

      <Section title="Variants" count={`${VARIANTS.length}`}>
        {VARIANTS.map((v) => <Tile key={v.id} label={v.name} value={fmt(ix.owned[v.id])} sub={`${fmt(ix.held[v.id])} held · ${fmt(c.vfinds[v.id] ?? 0)} found`} color={v.color} onClick={() => openRef(`v:${v.id}`)} />)}
      </Section>
      <Section title="Rarity tiers" count={`${TIERS.length}`}>
        {TIERS.map((t) => <Tile key={t.id} label={t.name} value={fmt(cx.tiers[t.id])} sub={`${fmt(ix.tierFinds[t.id])} found · ${pct(ix.tierFinds[t.id], finds.length, 1)}`} color={t.color} onClick={() => openRef(`tier:${t.id}`)} />)}
      </Section>
      <Section title="Families" count={`${FAMILIES.length}`}>
        {FAMILIES.map((f) => {
          const kinds = f.kinds.filter((k) => k.entries.some((e) => s.found[e.id])).length;
          const total = f.kinds.reduce((a, k) => a + k.entries.length, 0);
          return <Tile key={f.id} label={f.name} value={fmt(ix.famFound[f.id])} sub={`of ${fmt(total)} · ${kinds}/${f.kinds.length} kinds`} color={f.color} onClick={() => (f.id in ARCH_BY_ID ? openDetail(`arch:${f.id}`) : setPop(simple(f.name, [["Entries found", `${fmt(ix.famFound[f.id])} of ${fmt(total)}`], ["Kinds discovered", `${kinds} of ${f.kinds.length}`], ["Complete", pct(ix.famFound[f.id], total, 1)]])))} />;
        })}
      </Section>
      <Section title="Mutations" count={`${fmt(Object.keys(s.col.mutsSeen).length)} / ${fmt(MUTATIONS.length)} found · ${fmt(mutTotal)} total`} start={false}>
        {mutBases.map((b) => {
          const forms = MUTATIONS.filter((m) => m.base === b);
          const got = forms.filter((m) => s.col.mutsSeen[m.id]).length;
          const n = forms.reduce((a, m) => a + (s.col.mutsSeen[m.id] ?? 0), 0);
          return <Tile key={b} label={forms[0].baseName} value={fmt(n)} sub={`${got} / ${forms.length} forms`} color={got ? forms[0].color : undefined} onClick={() => setPop({ title: `${forms[0].baseName} mutations`, body: () => <HBars rows={forms.map((m) => ({ label: m.name, value: s.col.mutsSeen[m.id] ?? 0, color: m.color }))} /> })} />;
        })}
      </Section>
      <Section title="Colours" count={`${ix.strainN.filter((n) => n).length} / ${STRAINS.length}`} start={false}>
        {STRAINS.map((x) => <Tile key={x.id} label={x.name} value={fmt(ix.strainN[x.id])} sub="entries seen in it" color={x.color} onClick={() => openDetail(`strain:${x.id}`)} />)}
      </Section>
      <Section title="Surfaces" count={`${Object.keys(ix.morphN).length} / ${new Set(MORPHS.map((m) => m.key)).size}`} start={false}>
        {[...new Map(MORPHS.map((m) => [m.key, m])).values()].map((m) => <Tile key={m.key} label={m.name} value={fmt(ix.morphN[m.key] ?? 0)} sub={m.kind === "gas" ? "giant worlds" : "rocky worlds"} />)}
      </Section>
      <Section title="Collections" count={`${coll.length}`}>
        {coll.map(([name, n, t, color]) => <Tile key={name} label={name} value={`${fmt(n)} / ${fmt(t)}`} sub={pct(n, t, 1)} color={n ? color : undefined} />)}
      </Section>
      <Section title="Everything else">
        <Tile label="Charter rank" value={r.rank} sub={`${fmt(s.xp)} XP`} color="#b9a6ff" />
        <Tile label="Stardust now" value={fmt(s.stardust)} sub="banked" color="#ffd36b" />
        <Tile label="Galaxies open" value={`${s.unlocked.length}`} sub={`${fmt(c.warps)} warps`} />
        <Tile label="Perfect locks" value={pct(c.perfect, locks, 1)} sub={`${fmt(c.perfect)} of ${fmt(locks)}`} />
        <Tile label="Best streak" value={fmt(c.bestStreak)} sub={`${fmt(c.streak)} now`} />
        <Tile label="Probes" value={fmt(c.probes)} sub={`${fmt(c.leadsUsed)} leads used`} />
        <Tile label="Contracts" value={fmt(c.contracts)} sub="completed" />
        <Tile label="Forged" value={fmt(c.forged)} sub={`${fmt(c.infused)} infused`} />
        <Tile label="Recycled" value={fmt(c.recycled)} sub="copies" />
        <Tile label="Caches opened" value={fmt(c.crates)} />
        <Tile label="Expeditions" value={fmt(c.expeditions)} />
        <Tile label="Trader buys" value={fmt(c.traderBuys)} />
        <Tile label="Boosts used" value={fmt(c.boostsUsed)} />
        <Tile label="Sessions" value={fmt(s.sessions.length)} sub={`avg ${dur(s.playMs / Math.max(1, s.sessions.length))}`} />
        <Tile label="Daily streak" value={fmt(s.daily.streak)} sub={`${fmt(s.daily.total)} days claimed`} />
        <Tile label="Achievements" value={`${Object.keys(s.ach).length} / ${ACHIEVEMENTS.length}`} sub={pct(Object.keys(s.ach).length, ACHIEVEMENTS.length, 0)} />
        <Tile label="Sets claimed" value={fmt(Object.keys(s.sets).length)} />
        <Tile label="Specials" value={fmt(st.specials)} sub="mutated, void and sized" />
        <Tile label="Moons seen" value={fmt(st.moons)} sub={`of ${MOON_TYPES.length} types`} />
        <Tile label="Life forms" value={fmt(st.creatures)} sub={`of ${CREATURES.length}`} />
        <Tile label="Minerals" value={fmt(st.minerals)} sub={`of ${MINERALS.length}`} />
        <Tile label="Ring styles" value={fmt(st.rings)} sub={`of ${RING_STYLES.length}`} />
      </Section>
      {popup}
    </>
  );
}

/** Today / this week: the same idea, counted only from the find log. */
function RangeView({ s, since, label }: { s: SaveData; since: number; label: string }) {
  const finds = s.log.finds.filter((f) => f[0] >= since && f[5] !== 3);
  const scans = s.log.scans.filter((x) => x[0] >= since);
  const dust = s.log.dust.filter((d) => d[0] >= since && d[1] > 0).reduce((a, d) => a + d[1], 0);
  const tiers = TIERS.map((t) => finds.filter((f) => f[3] === t.id).length);
  const vars = VARIANTS.map((v) => finds.filter((f) => (f[10] ?? 0) === v.id).length);
  const fresh = finds.filter((f) => f[5] === 0).length;
  const play = s.sessions.filter((x) => x.end >= since).reduce((a, x) => a + (x.end - Math.max(since, x.start)), 0);
  return (
    <>
      <div className="ehero">
        <div className="ehero-main" style={{ cursor: "default" }}>
          <span className="etile-l">Planets catalogued {label}</span>
          <b className="ehero-n">{fmt(finds.length)}</b>
          <span className="etile-s">{fmt(scans.length)} scans · {dur(play)} played</span>
        </div>
        <div className="ehero-side">
          <Tile big label="New Codex entries" value={fmt(fresh)} sub={pct(fresh, finds.length, 1) + " of finds"} color="#a99bff" />
          <Tile big label="Stardust earned" value={fmt(dust)} color="#ffd36b" />
          <Tile big label="Variants" value={fmt(vars.slice(1).reduce((a, b) => a + b, 0))} sub="Silver or better" color="#ff7ae0" />
          <Tile big label="Shiny" value={fmt(vars.slice(4).reduce((a, b) => a + b, 0))} color="#ffc451" />
        </div>
      </div>
      <Section title="Rarity tiers" count={`${TIERS.length}`}>
        {TIERS.map((t) => <Tile key={t.id} label={t.name} value={fmt(tiers[t.id])} sub={pct(tiers[t.id], finds.length, 1)} color={t.color} />)}
      </Section>
      <Section title="Variants" count={`${VARIANTS.length}`}>
        {VARIANTS.map((v) => <Tile key={v.id} label={v.name} value={fmt(vars[v.id])} color={v.color} />)}
      </Section>
    </>
  );
}
