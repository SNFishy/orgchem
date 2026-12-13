// Stats tabs for the newer systems: mutations, the lab, the museum and adventures, plus the Codex timelapse.
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { CODEX_SIZE, PER_MINERAL, FAMILIES, HABITS, LAYERS, MINERALS, TIERS, TINTS, VARIANTS, crystal } from "../gen/catalog";
import {
  CUTS, EXPEDITIONS, GRADES, MEDALS, MUTATIONS, PEDESTALS, PET_MAX, REP_LEVELS, SEEDS, WINGS, WING_LEVELS, WING_NAMES,
  pedestalOf, seasonOf, type SeedKind,
} from "../game/extras-data";
import { bonuses, gemValue, mutChance, repLevel } from "../game/extras";
import { MASTERY, hallFound, hallSize, hallTiers, tierOf, toNext } from "../game/museum";
import { derived, mutIndex, mutatedCount, mutFormsBy, store, useGame } from "../game/store";
import type { SaveData } from "../game/types";
import { useUI } from "../App";
import { HBars, LineChart, StackBar } from "./charts";
import { Empty, Seg, Stat, Thumb, TierBadge, VariantTag, carats, dateStr, dateTime, fmt, fmt1, odds, pct } from "./common";
import { GemLabel, MutTag, SeedIcon } from "./xcommon";
import { Shard } from "./icons";
import { MutationDetail } from "./MutationDetail";
import { mutTimesAll } from "../game/grown";

const DAY = 86400_000;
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
const SHORT_F = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short" });
const shortDate = (x: number) => SHORT_F.format(x);
const sum = (o: Record<number, number>) => { let t = 0; for (const k in o) t += o[k]; return t; };

/** Where a find came from, from the batch number in the log. */
export const SOURCE_NAMES: Record<number, string> = { [-1]: "Geode", [-2]: "Growth chamber", [-3]: "Expedition", [-4]: "Boulder", [-5]: "Trading post", [-6]: "Mine boss" };
export const sourceOf = (batch: number, heatName: string) => SOURCE_NAMES[batch] ?? `${heatName} forge`;

/** Cumulative count over time from a list of event times. */
function cumulative(times: number[]): [number, number][] {
  const t = [...times].sort((a, b) => a - b);
  if (!t.length) return [];
  const pts: [number, number][] = [[t[0] - DAY, 0]];
  t.forEach((x, i) => pts.push([x, i + 1]));
  pts.push([Date.now(), t.length]);
  return pts;
}

// ---------- mutations ----------
export function MutationStats() {
  const s = useGame();
  const ui = useUI();
  const [sort, setSort] = useState<"count" | "tier" | "first">("tier");
  const found = Object.keys(s.x.mutFirst).length;
  const [pick, setPick] = useState<number | null>(null);
  const mt = mutTimesAll(s);
  const forged = sum(s.x.mut);
  const total = mt.reduce((a, b) => a + b, 0);
  const mf = mutFormsBy(s);
  const rate = forged / Math.max(1, s.counters.crystals);
  const byTier = TIERS.map((t) => ({ t, all: MUTATIONS.filter((m) => m.tier === t.id).length, got: MUTATIONS.filter((m) => m.tier === t.id && s.x.mutFirst[m.id]).length }));
  const rarest = MUTATIONS.filter((m) => s.x.mutFirst[m.id]).sort((a, b) => b.tier - a.tier || mt[a.id] - mt[b.id])[0];
  const bySource = useMemo(() => {
    const c: Record<string, number> = {};
    for (const f of s.log) if (f[9] != null && f[9] >= 0) { const k = SOURCE_NAMES[f[8]] ?? "Forge"; c[k] = (c[k] ?? 0) + 1; }
    return Object.entries(c).sort((a, b) => b[1] - a[1]);
  }, [s.log.length, s.counters.crystals]);
  const rows = [...MUTATIONS].sort((a, b) =>
    sort === "count" ? mt[b.id] - mt[a.id] :
    sort === "first" ? (s.x.mutFirst[a.id] ?? Infinity) - (s.x.mutFirst[b.id] ?? Infinity) :
    a.tier - b.tier || a.id - b.id);
  const exportMuts = () => download("crystal-forge-mutations.csv", csv([["mutation", "rarity", "effect", "source", "times grown", "forms in codex", "first found"],
    ...MUTATIONS.map((m) => [m.name, TIERS[m.tier].name, m.fx, m.only ?? "any", mt[m.id], mf[m.id], s.x.mutFirst[m.id] ? new Date(s.x.mutFirst[m.id]).toISOString() : ""])]));
  const growth = useMemo(() => cumulative(Object.values(s.x.mutFirst)), [found]);
  return (
    <>
      <div className="stats-row">
        <Stat label="Mutations found" value={`${found} / ${MUTATIONS.length}`} sub={pct(found, MUTATIONS.length, 0)} />
        <Stat label="Mutated crystals" value={fmt(total)} sub={`${fmt(s.x.mutSpecs.length)} specimens kept`} />
        <Stat label="Mutated forms in the Codex" value={fmt(mutatedCount(s))} sub={`of ${fmt(CODEX_SIZE * MUTATIONS.length)}`} />
        <Stat label="Your mutation rate" value={forged ? `1 in ${fmt(1 / rate)}` : "—"} sub="of crystals you forged" />
        <Stat label="Chance right now" value={odds(mutChance(s))} sub={`per crystal · ${seasonOf().name} season`} />
        <Stat label="Rarest found" value={rarest ? rarest.name : "—"} sub={rarest ? `${TIERS[rarest.tier].name} · ${fmt(mt[rarest.id])} grown` : "none yet"} />
        <Stat label="Source-only" value={`${MUTATIONS.filter((m) => m.only && s.x.mutFirst[m.id]).length} / ${MUTATIONS.filter((m) => m.only).length}`} sub="from seasons, chambers, expeditions, alchemy" />
      </div>
      <div className="grid2">
        <Card title="Found by rarity">
          <HBars rows={byTier.map(({ t, all, got }) => ({ label: t.name, value: got, color: t.color, right: `${got} / ${all}` }))} max={Math.max(...byTier.map((b) => b.all))} />
        </Card>
        <Card title="Mutations discovered over time">
          {growth.length ? <LineChart series={[{ name: "Mutations", color: "#a99bff", points: growth }]} xFmt={shortDate} step /> : <div className="chart-empty">No mutations yet.</div>}
        </Card>
      </div>
      <div className="grid2">
        <Card title="Where mutated crystals came from" note="From your recent find log.">
          {bySource.length ? <HBars rows={bySource.map(([k, v]) => ({ label: k, value: v }))} fmtV={fmt} /> : <div className="chart-empty">No mutated finds in the log yet.</div>}
        </Card>
        <Card title="Most mutated minerals" note="Mutated forms in the Codex.">
          {(() => {
            const per = mutIndex(s).mineral;
            const top = MINERALS.filter((m) => per[m.id] > 0).sort((a, b) => per[b.id] - per[a.id]).slice(0, 8);
            return top.length ? <HBars rows={top.map((m) => ({ label: m.name, value: per[m.id], color: FAMILIES[m.family].color }))} fmtV={fmt} /> : <div className="chart-empty">No mutated forms yet.</div>;
          })()}
        </Card>
      </div>
      <Card title="All 50 mutations" right={<div className="row gap-s"><Seg value={sort} onChange={setSort} options={[{ id: "tier", label: "Rarity" }, { id: "count", label: "Most found" }, { id: "first", label: "First found" }]} /><button className="btn sm" onClick={exportMuts}>Export CSV</button></div>}>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Mutation</th><th>Rarity</th><th>Source</th><th className="r">Grown</th><th className="r">In Codex</th><th className="r">Share</th><th>First found</th></tr></thead>
            <tbody>{rows.map((m) => {
              const n = mt[m.id];
              const fm = mf[m.id];
              return (
                <tr key={m.id} className={n || fm ? "" : "faint"} style={{ cursor: "var(--cur-ptr, pointer)" }} onClick={() => setPick(m.id)}>
                  <td>{n ? <MutTag mut={m.id} /> : <span>{m.name}</span>}</td>
                  <td><TierBadge tier={m.tier} /></td>
                  <td className="muted">{m.only ? m.only.replace("season:", "Season: ").replace(/^./, (c) => c.toUpperCase()) : "Anywhere"}</td>
                  <td className="r">{fmt(n)}</td>
                  <td className="r" title={`${fmt(fm)} of ${fmt(CODEX_SIZE)} forms`}>{fmt(fm)}</td>
                  <td className="r">{total ? pct(n, total, 1) : "—"}</td>
                  <td className="muted nowrap">{s.x.mutFirst[m.id] ? dateStr(s.x.mutFirst[m.id]) : "—"}</td>
                </tr>
              );
            })}</tbody>
          </table>
        </div>
      </Card>
      {pick !== null && <MutationDetail mut={pick} onClose={() => setPick(null)} />}
    </>
  );
}

// ---------- lab: seeds, chamber, gems, alchemy ----------
const KIND_NAMES: Record<SeedKind, string> = { family: "Family", trace: "Trace", habit: "Habit", fusion: "Fusion", special: "Special" };
export function LabStats() {
  const s = useGame();
  const ui = useUI();
  const seen = Object.keys(s.x.seedFirst).length;
  const owned = sum(s.x.seeds);
  const kinds = (Object.keys(KIND_NAMES) as SeedKind[]).map((k) => ({ k, all: SEEDS.filter((x) => x.kind === k).length, got: SEEDS.filter((x) => x.kind === k && s.x.seedFirst[x.id]).length }));
  const h = s.x.harvests;
  const hMut = h.filter((x) => x[4] >= 0).length;
  const hVar = h.filter((x) => x[3] > 0).length;
  const bySeed = useMemo(() => {
    const c: Record<number, number> = {};
    for (const x of h) c[x[1]] = (c[x[1]] ?? 0) + 1;
    return Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 10);
  }, [h.length]);
  const gradeMix = GRADES.map((_, i) => s.x.gems.filter((g) => g[4] === i).length);
  const cutMix = CUTS.map((c) => ({ c, n: s.x.gems.filter((g) => g[3] === c.id).length }));
  const gemWorth = s.x.gems.reduce((t, g) => t + gemValue(s, g), 0);
  const bestGem = [...s.x.gems].sort((a, b) => gemValue(s, b) - gemValue(s, a))[0];
  const exportHarvests = () => download("crystal-forge-harvests.csv", csv([["time", "seed", "crystal", "variant", "mutation", "carats", "clarity"],
    ...h.map((x) => [new Date(x[0]).toISOString(), SEEDS[x[1]]?.name, crystal(x[2]).name, VARIANTS[x[3]].name, x[4] >= 0 ? MUTATIONS[x[4]].name : "", (x[5] / 100).toFixed(2), x[6]])]));
  return (
    <>
      <div className="stats-row">
        <Stat label="Seed types found" value={`${seen} / ${SEEDS.length}`} sub={`${fmt(owned)} seeds in the pouch`} />
        <Stat label="Chambers" value={`${s.x.chambers.length}`} sub={`${s.x.chambers.filter(Boolean).length} growing now`} />
        <Stat label="Planted" value={fmt(s.x.planted)} sub={`${fmt(h.length)} harvested`} />
        <Stat label="Cracked chambers" value={fmt(s.x.cracked)} sub={h.length ? `${pct(s.x.cracked, h.length, 1)} of harvests` : "left a seed too long"} />
        <Stat label="Harvest mutations" value={h.length ? pct(hMut, h.length, 1) : "—"} sub={`${fmt(hMut)} mutated · ${fmt(hVar)} variants`} />
        <Stat label="Gems cut" value={fmt(s.x.cutTotal)} sub={`${fmt(s.x.gems.length)} kept · ${fmt(s.x.gemsSold)} sold`} />
        <Stat label="Gem collection value" value={`${fmt(gemWorth)} shards`} sub={bestGem ? `best: ${crystal(bestGem[1]).name}` : "no gems yet"} />
        <Stat label="Alchemy" value={fmt(s.x.alchemy)} sub={`transmutations · ${fmt(s.x.quint)} Quintessence${s.x.quintForges ? ` · ${s.x.quintForges} charged forges` : ""}`} />
      </div>
      <div className="grid2">
        <Card title="Seed types by kind">
          <HBars rows={kinds.map(({ k, all, got }) => ({ label: KIND_NAMES[k], value: got, right: `${got} / ${all}` }))} max={Math.max(...kinds.map((k) => k.all))} />
        </Card>
        <Card title="Most planted seeds">
          {bySeed.length ? <HBars rows={bySeed.map(([k, v]) => ({ label: <span className="row gap-s"><SeedIcon seed={+k} size={16} />{SEEDS[+k].name}</span>, value: v, color: SEEDS[+k].color }))} fmtV={fmt} /> : <div className="chart-empty">Nothing harvested yet.</div>}
        </Card>
      </div>
      <div className="grid2">
        <Card title="Polish grades">
          {s.x.gems.length ? <StackBar parts={GRADES.map((g, i) => ({ label: g, value: gradeMix[i], color: ["#4a5060", "#8b92a3", "#c3c8d4", "#a99bff", "#ffc451"][i] }))} /> : <div className="chart-empty">No gems kept.</div>}
        </Card>
        <Card title="Cuts in your collection">
          {s.x.gems.length ? <HBars rows={cutMix.map(({ c, n }) => ({ label: c.name, value: n }))} fmtV={fmt} /> : <div className="chart-empty">No gems kept.</div>}
        </Card>
      </div>
      <Card title="Recent harvests" right={<button className="btn sm" onClick={exportHarvests} disabled={!h.length}>Export CSV</button>}>
        {h.length ? (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>When</th><th>Seed</th><th>Crystal</th><th>Variant</th><th>Mutation</th><th className="r">Size</th><th className="r">Clarity</th></tr></thead>
              <tbody>{[...h].reverse().slice(0, 60).map((x, i) => (
                <tr key={i} style={{ cursor: "var(--cur-ptr, pointer)" }} onClick={() => ui.inspect(x[2], x[3])}>
                  <td className="muted nowrap">{dateTime(x[0])}</td>
                  <td><span className="row gap-s"><SeedIcon seed={x[1]} size={16} />{SEEDS[x[1]]?.name}</span></td>
                  <td>{crystal(x[2]).name}</td>
                  <td>{x[3] ? <VariantTag v={x[3]} /> : <span className="faint">—</span>}</td>
                  <td>{x[4] >= 0 ? <MutTag mut={x[4]} /> : <span className="faint">—</span>}</td>
                  <td className="r">{carats(x[5])}</td>
                  <td className="r">{x[6]}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : <Empty title="No harvests yet" body="Plant a seed in the Lab's growth chamber." />}
      </Card>
      {bestGem && (
        <Card title="Most valuable gem">
          <div className="row gap-l wrap">
            <Thumb id={bestGem[1]} variant={bestGem[2]} salt={bestGem[7]} mut={bestGem[6]} cut={bestGem[3]} size={96} />
            <div>
              <b>{crystal(bestGem[1]).name}</b>
              <div className="row gap-s" style={{ margin: "4px 0" }}><GemLabel cut={bestGem[3]} grade={bestGem[4]} />{bestGem[6] >= 0 && <MutTag mut={bestGem[6]} />}</div>
              <div className="small muted">{carats(bestGem[5])} · worth <Shard size={11} /> {fmt(gemValue(s, bestGem))} · cut {dateStr(bestGem[0])}</div>
            </div>
          </div>
        </Card>
      )}
    </>
  );
}

// ---------- museum ----------
export function MuseumStats() {
  const s = useGame();
  const ui = useUI();
  const d = derived(s);
  const hf = hallFound(d.perMineral);
  const ht = hallTiers(d.perMineral);
  const all = toNext(d.codex, CODEX_SIZE);
  const mt = MINERALS.map((m) => tierOf(d.perMineral[m.id], PER_MINERAL));
  const byTier = MASTERY.map((_, i) => mt.filter((t) => t === i).length);
  const close = MINERALS.filter((m) => d.perMineral[m.id] > 0).map((m) => ({ m, n: toNext(d.perMineral[m.id], PER_MINERAL) }))
    .filter((x) => x.n.next !== null).sort((a, b) => b.n.frac - a.n.frac).slice(0, 12);
  return (
    <>
      <div className="stats-row">
        <Stat label="Museum tier" value={all.tier >= 0 ? MASTERY[all.tier].name : "None yet"} sub={all.next !== null ? `${fmt(all.need)} more crystals to ${MASTERY[all.next].name}` : "Complete"} />
        <Stat label="Halls with a tier" value={`${ht.filter((t) => t >= 0).length} / ${FAMILIES.length}`} sub={`best: ${MASTERY[Math.max(0, ...ht)]?.name ?? "none"}`} />
        <Stat label="Minerals with a tier" value={`${mt.filter((t) => t >= 0).length} / ${MINERALS.length}`} sub={`${byTier.slice(4).reduce((a, b) => a + b, 0)} at Jade or better`} />
        <Stat label="Prismatic minerals" value={fmt(byTier[9])} sub={`all ${fmt(PER_MINERAL)} crystals found`} />
      </div>
      <div className="grid2">
        <Card title="Minerals by mastery tier" note="Each mineral climbs from Bronze to Prismatic as you find more of its crystals.">
          <StackBar parts={MASTERY.map((t, i) => ({ label: t.name, value: byTier[i], color: t.color }))} />
        </Card>
        <Card title="Halls">
          <HBars rows={FAMILIES.map((f, i) => {
            const n = toNext(hf[i], hallSize(i));
            return { label: `${f.name} Hall`, value: hf[i], color: ht[i] >= 0 ? MASTERY[ht[i]].color : "#555b66", right: `${ht[i] >= 0 ? MASTERY[ht[i]].name : "Not started"}${n.next !== null ? ` · ${fmt(n.need)} to ${MASTERY[n.next].name}` : ""}`, sub: WINGS[i].bonus + " per tier" };
          })} fmtV={fmt} />
        </Card>
      </div>
      <Card title="Closest to their next tier">
        {close.length ? (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Mineral</th><th>Tier</th><th className="r">Grown</th><th className="r">Next</th></tr></thead>
              <tbody>{close.map(({ m, n }) => (
                <tr key={m.id} style={{ cursor: "var(--cur-ptr, pointer)" }} onClick={() => ui.nav("codex", `m:${m.id}`)}>
                  <td>{m.name}</td>
                  <td>{n.tier >= 0 ? <span className="row gap-s"><i className="swatch" style={{ background: MASTERY[n.tier].color, width: 9, height: 9 }} />{MASTERY[n.tier].name}</span> : "None"}</td>
                  <td className="r">{fmt(d.perMineral[m.id])}</td>
                  <td className="r muted">{fmt(n.need)} to {MASTERY[n.next!].name}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : <Empty title="Nothing yet" body="Grow crystals to start climbing the mastery tiers." />}
      </Card>
    </>
  );
}

// ---------- adventures: expeditions, boulders, customers, trading, challenge, reforge, pet ----------
export function AdventureStats() {
  const s = useGame();
  const x = s.x;
  const rl = repLevel(x.rep);
  const expKinds = EXPEDITIONS.map((e) => x.expLog.filter((l) => l[2] === e.id).length);
  const expLayers = LAYERS.map((l, i) => ({ l, n: x.expLog.filter((e) => e[1] === i).length })).filter((r) => r.n);
  const weeks = Object.entries(x.chalBest).sort((a, b) => (a[0] < b[0] ? 1 : -1));
  return (
    <>
      <div className="stats-row">
        <Stat label="Expeditions" value={fmt(x.expDone)} sub={`${x.crews} crew${x.crews === 1 ? "" : "s"} · ${x.exps.filter(Boolean).length} out now`} />
        <Stat label="Boulders broken" value={fmt(x.boulder.beaten)} sub={`today's: ${fmt(x.boulder.hp)} / ${fmt(x.boulder.max)} left`} />
        <Stat label="Orders served" value={fmt(x.served)} sub={`reputation ${fmt(x.rep)} · level ${rl}`} />
        <Stat label="Trade tokens" value={fmt(x.tokens)} sub={`${fmt(x.tokensIn)} earned · ${fmt(x.tokensOut)} spent · ${fmt(x.traded)} trades`} />
        <Stat label="Crystals of the Day" value={fmt(x.cotdFound)} sub="found on their day" />
        <Stat label="Challenge medals" value={`${x.medals[2]} gold`} sub={`${x.medals[1]} silver · ${x.medals[0]} bronze`} />
        <Stat label="Reforges" value={fmt(x.reforges)} sub={`${fmt(x.embers)} embers · +${fmt1(x.embers * 2)}% shards`} />
        <Stat label="Radar scans" value={fmt(x.radarUses)} sub={`${fmt(s.items.t_radar ?? 0)} radars left`} />
      </div>
      <div className="grid2">
        <Card title="Expeditions by length">
          <HBars rows={EXPEDITIONS.map((e, i) => ({ label: e.name, value: expKinds[i], sub: `${e.minutes >= 60 ? `${e.minutes / 60} h` : `${e.minutes} min`}` }))} fmtV={fmt} />
        </Card>
        <Card title="Expeditions by layer">
          {expLayers.length ? <HBars rows={expLayers.map(({ l, n }) => ({ label: l.name, value: n, color: l.color }))} fmtV={fmt} /> : <div className="chart-empty">No expeditions yet.</div>}
        </Card>
      </div>
      <div className="grid2">
        <Card title="Customer reputation">
          <div className="row gap-s" style={{ marginBottom: 8 }}><b>Level {rl}</b><span className="small muted">{REP_LEVELS[rl + 1] ? `${fmt(REP_LEVELS[rl + 1] - x.rep)} to level ${rl + 1}` : "Top level"}</span></div>
          <HBars rows={REP_LEVELS.slice(1).map((n, i) => ({ label: `Level ${i + 1}`, value: Math.min(100, (x.rep / n) * 100), right: x.rep >= n ? "Reached" : `${fmt(x.rep)} / ${fmt(n)}`, color: x.rep >= n ? "#6fd39c" : undefined }))} max={100} />
        </Card>
        <Card title="Weekly challenge history" note="Fewest forges to collect all 24 targets. Gold at 60 or fewer.">
          {weeks.length ? (
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>Week</th><th className="r">Best forges</th><th>Medal</th></tr></thead>
                <tbody>{weeks.slice(0, 12).map(([w, n]) => {
                  const m = n <= 60 ? 3 : n <= 90 ? 2 : n <= 130 ? 1 : 0;
                  return <tr key={w}><td>{w}</td><td className="r">{fmt(n)}</td><td>{MEDALS[m]}</td></tr>;
                })}</tbody>
              </table>
            </div>
          ) : <div className="chart-empty">No challenge finished yet.</div>}
        </Card>
      </div>
      <div className="grid2">
        <Card title="Recent expeditions">
          {x.expLog.length ? (
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>When</th><th>Layer</th><th>Kind</th><th>Brought back</th></tr></thead>
                <tbody>{[...x.expLog].reverse().slice(0, 15).map((e, i) => (
                  <tr key={i}><td className="muted nowrap">{dateTime(e[0])}</td><td>{LAYERS[e[1]]?.name}</td><td className="muted">{EXPEDITIONS[e[2]].name}</td><td className="small">{e[3]}</td></tr>
                ))}</tbody>
              </table>
            </div>
          ) : <div className="chart-empty">No expeditions yet.</div>}
        </Card>
        <Card title="Reforge log">
          {x.reforgeLog.length ? (
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>#</th><th>When</th><th className="r">Codex then</th><th className="r">Embers gained</th></tr></thead>
                <tbody>{x.reforgeLog.map((r, i) => <tr key={i}><td>{i + 1}</td><td className="muted">{dateStr(r[0])}</td><td className="r">{fmt(r[2])}</td><td className="r">+{fmt(r[1])}</td></tr>)}</tbody>
              </table>
            </div>
          ) : <div className="chart-empty">You haven't reforged yet. It unlocks at rank 20 in the Workshop.</div>}
        </Card>
      </div>
      <Card title="Crystal pet">
        {x.pet ? (
          <div className="row gap-l wrap">
            <Thumb id={x.pet.id} variant={x.pet.v} salt={x.pet.salt} mut={x.pet.mut} size={80} />
            <div className="grow">
              <b>{x.pet.name}</b> <span className="muted small">· {crystal(x.pet.id).name}</span>
              <div className="small muted">Level {x.pet.lvl} of {PET_MAX} · {fmt(x.petFed)} crystals fed · together since {dateStr(x.pet.since)}</div>
              <div className="small muted">Pet bonus: +{fmt1(x.pet.lvl * 0.5)}% shards, +{fmt1(x.pet.lvl * 0.4)}% mutation chance</div>
            </div>
          </div>
        ) : <div className="chart-empty">No pet yet. Open any crystal and choose "Make my pet".</div>}
      </Card>
    </>
  );
}

// ---------- Codex timelapse ----------
const CELL = 1, GAP = 4, BW = TINTS.length * CELL, BH = HABITS.length * CELL, COLS = 10;
const ROWS = Math.ceil(MINERALS.length / COLS);
const CW = COLS * BW + (COLS - 1) * GAP, CH = ROWS * BH + (ROWS - 1) * GAP;
const hexRgb = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const TINT_RGB = TINTS.map((t) => hexRgb(t.hex));
const cellXY = (id: number) => {
  const m = Math.floor(id / PER_MINERAL), h = Math.floor((id % PER_MINERAL) / TINTS.length), t = id % TINTS.length;
  return [(m % COLS) * (BW + GAP) + t * CELL, Math.floor(m / COLS) * (BH + GAP) + h * CELL];
};
function timelineOf(s: SaveData): [number, number][] {
  const ev: [number, number][] = [];
  for (const k in s.own) {
    const id = +k;
    const t = s.x.first[id] ?? s.best[id]?.[4] ?? s.created;
    ev.push([t, id]);
  }
  return ev.sort((a, b) => a[0] - b[0]);
}

export function Timelapse() {
  const s = useGame();
  const ref = useRef<HTMLCanvasElement>(null);
  const ev = useMemo(() => timelineOf(s), [Object.keys(s.own).length]);
  const [pos, setPos] = useState(ev.length);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<1 | 2 | 4>(1);
  const [rec, setRec] = useState(false);
  const drawn = useRef(0);
  const img = useRef<ImageData | null>(null);

  // Draw the base once, then add or remove cells as the position moves.
  const reset = () => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#0d0f13";
    ctx.fillRect(0, 0, CW, CH);
    ctx.fillStyle = "#1a1d24";
    for (let m = 0; m < MINERALS.length; m++) ctx.fillRect((m % COLS) * (BW + GAP), Math.floor(m / COLS) * (BH + GAP), BW, BH);
    img.current = ctx.getImageData(0, 0, CW, CH);
    drawn.current = 0;
  };
  const paint = (upto: number) => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    if (!img.current || upto < drawn.current) reset();
    const d = img.current!.data;
    for (let i = drawn.current; i < upto; i++) {
      const id = ev[i][1];
      const [x, y] = cellXY(id);
      const [r, g, b] = TINT_RGB[id % TINTS.length];
      for (let dy = 0; dy < CELL; dy++) for (let dx = 0; dx < CELL; dx++) {
        const o = ((y + dy) * CW + x + dx) * 4;
        d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = 255;
      }
    }
    drawn.current = upto;
    ctx.putImageData(img.current!, 0, 0);
  };
  useEffect(() => { paint(Math.min(pos, ev.length)); }, [pos, ev]);
  useEffect(() => { setPos(ev.length); }, [ev.length]);

  // Playback: the whole history in about 12 seconds at 1×.
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const per = Math.max(1, ev.length / (12000 / speed));
    let p = pos >= ev.length ? 0 : pos;
    const step = (t: number) => {
      p = Math.min(ev.length, p + per * (t - last));
      last = t;
      setPos(Math.floor(p));
      if (p >= ev.length) { setPlaying(false); return; }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed]);

  const recordVideo = () => {
    const c = ref.current;
    if (!c || typeof MediaRecorder === "undefined" || !c.captureStream) return;
    const stream = c.captureStream(30);
    const mime = ["video/webm;codecs=vp9", "video/webm"].find((m) => MediaRecorder.isTypeSupported(m)) ?? "";
    const r = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
    const chunks: Blob[] = [];
    r.ondataavailable = (e) => chunks.push(e.data);
    r.onstop = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob(chunks, { type: "video/webm" }));
      a.download = "crystal-forge-timelapse.webm";
      a.click();
      setRec(false);
    };
    setRec(true);
    setPos(0);
    setPlaying(true);
    r.start();
    const wait = () => (drawn.current >= ev.length ? setTimeout(() => r.stop(), 800) : setTimeout(wait, 200));
    setTimeout(wait, 500);
  };
  const savePng = () => ref.current?.toBlob((b) => {
    if (!b) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = "crystal-forge-codex.png";
    a.click();
  });
  const at = ev[Math.max(0, Math.min(ev.length, pos) - 1)];
  return (
    <Card title="Codex timelapse" note={`Every crystal you own lights up on the day you first grew it. Each block is one mineral: columns are the ${TINTS.length} colours, rows are the ${HABITS.length} shapes.`}
      right={<span className="small muted">{fmt(Math.min(pos, ev.length))} / {fmt(ev.length)}</span>}>
      <div className="timelapse"><canvas ref={ref} width={CW} height={CH} /></div>
      <div className="row gap-s wrap" style={{ marginTop: 10 }}>
        <button className="btn sm primary" disabled={!ev.length || rec} onClick={() => { if (!playing && pos >= ev.length) setPos(0); setPlaying(!playing); }}>{playing ? "Pause" : pos >= ev.length ? "Replay" : "Play"}</button>
        <Seg value={speed} onChange={setSpeed} options={[{ id: 1, label: "1×" }, { id: 2, label: "2×" }, { id: 4, label: "4×" }]} />
        <input type="range" className="grow" min={0} max={ev.length} value={Math.min(pos, ev.length)} onChange={(e) => { setPlaying(false); setPos(+e.target.value); }} style={{ minWidth: 120 }} />
        <span className="small muted nowrap">{at ? dateStr(at[0]) : "—"}</span>
        <button className="btn sm" onClick={savePng} disabled={!ev.length}>Save image</button>
        <button className="btn sm" onClick={recordVideo} disabled={!ev.length || rec || typeof MediaRecorder === "undefined"}>{rec ? "Recording…" : "Save video"}</button>
      </div>
      <div className="small faint" style={{ marginTop: 6 }}>{HABITS.length} shapes × {TINTS.length} tints × {MINERALS.length} minerals.</div>
    </Card>
  );
}

// ---------- cutting ----------
const GRADE_COLORS = ["#4a5060", "#8b92a3", "#c3c8d4", "#a99bff", "#ffc451"];
const vName = (v: number) => (v === 4 ? "Shiny" : VARIANTS[v].name);
export function CuttingStats() {
  const s = useGame();
  const ui = useUI();
  const c = s.x.cuts;
  const gems = s.x.gems;
  const held = useMemo(() => gems.map((g, i) => ({ g, i, val: gemValue(s, g) })).sort((a, b) => b.val - a.val), [gems.length, store.rev]);
  const heldVal = held.reduce((a, x) => a + x.val, 0);
  const n = s.x.cutTotal;
  const tracked = c ? c.byGrade.reduce((a, b) => a + b, 0) : 0;
  const avgGrade = tracked ? c.byGrade.reduce((a, b, i) => a + b * i, 0) / tracked : 0;
  const ideal = c?.byGrade[GRADES.length - 1] ?? 0;
  const pairs = new Set(gems.map((g) => `${g[1]}:${g[3]}`)).size;
  if (!c || !n) return <Empty title="No gems cut yet" body={<>Cut a crystal into a gem in the Lab. <button className="link" onClick={() => ui.nav("lab", "cutting")}>Open the cutting bench</button></>} />;
  const log = [...c.log].reverse();
  return (
    <>
      <div className="stats-row">
        <Stat label="Gems cut" value={fmt(n)} sub={`${fmt(gems.length)} kept · ${fmt(s.x.gemsSold)} sold`} />
        <Stat label="Shards spent cutting" value={fmt(c.spent)} sub={tracked === n ? `${fmt(Math.round(c.spent / Math.max(1, n)))} per cut` : "counted from this update on"} />
        <Stat label="Shards from selling gems" value={fmt(c.earned)} sub={tracked === n ? `${c.earned - c.spent >= 0 ? "+" : ""}${fmt(c.earned - c.spent)} after cutting costs` : "counted from this update on"} />
        <Stat label="Gems you hold are worth" value={fmt(heldVal)} sub={held[0] ? `shards · best: ${crystal(held[0].g[1]).name}` : "none held"} />
        <Stat label="Average polish" value={tracked ? GRADES[Math.round(avgGrade)] : "—"} sub={`${fmt(ideal)} ${GRADES[GRADES.length - 1]} · ${tracked ? pct(ideal, tracked, 1) : "0%"}`} />
        <Stat label="Mutated gems" value={fmt(c.mutated)} sub={tracked ? `${pct(c.mutated, tracked, 1)} of gems cut` : ""} />
        <Stat label="Carats cut" value={carats(c.carats)} sub={tracked ? `${carats(Math.round(c.carats / tracked))} average` : ""} />
        <Stat label="Crystal and cut pairs" value={fmt(pairs)} sub={`of ${fmt(CODEX_SIZE * CUTS.length)} possible (held gems)`} />
      </div>
      {c.best && (
        <Card title="Most valuable gem ever cut">
          <div className="row gap" style={{ cursor: "var(--cur-ptr, pointer)" }} onClick={() => ui.inspect(c.best![1], c.best![2])}>
            <Thumb id={c.best[1]} variant={c.best[2]} mut={c.best[6]} cut={c.best[3]} size={72} />
            <div>
              <b>{crystal(c.best[1]).name}</b>
              <div className="row gap-s wrap" style={{ marginTop: 4 }}><GemLabel cut={c.best[3]} grade={c.best[4]} /><VariantTag v={c.best[2]} />{c.best[6] >= 0 && <MutTag mut={c.best[6]} />}</div>
              <div className="small muted" style={{ marginTop: 4 }}>{carats(c.best[5])} · worth {fmt(c.best[0])} shards · {dateStr(c.best[7])}</div>
            </div>
          </div>
        </Card>
      )}
      <div className="grid2">
        <Card title="Polish grades" note="Every gem you've cut, kept or sold.">
          <StackBar parts={GRADES.map((g, i) => ({ label: g, value: c.byGrade[i], color: GRADE_COLORS[i] }))} />
        </Card>
        <Card title="Cuts used">
          <HBars rows={CUTS.map((ct) => ({ label: ct.name, value: c.byCut[ct.id] }))} fmtV={fmt} />
        </Card>
      </div>
      <div className="grid2">
        <Card title="Variants cut">
          <HBars rows={VARIANTS.map((v) => ({ label: vName(v.id), value: c.byVariant[v.id], color: v.color }))} fmtV={fmt} />
        </Card>
        <Card title="Rarity cut">
          <HBars rows={TIERS.map((t) => ({ label: t.name, value: c.byTier[t.id] ?? 0, color: t.color }))} fmtV={fmt} />
        </Card>
      </div>
      <Card title={`Gems you hold (${fmt(gems.length)})`} note="Most valuable first. Tap one to look at it.">
        {held.length ? (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Gem</th><th>Cut</th><th>Variant</th><th>Mutation</th><th className="r">Size</th><th className="r">Worth</th></tr></thead>
              <tbody>{held.slice(0, 40).map(({ g, i, val }) => (
                <tr key={i} style={{ cursor: "var(--cur-ptr, pointer)" }} onClick={() => ui.inspect(g[1], g[2])}>
                  <td>{crystal(g[1]).name}</td>
                  <td><GemLabel cut={g[3]} grade={g[4]} /></td>
                  <td>{g[2] ? <VariantTag v={g[2]} /> : <span className="faint">Normal</span>}</td>
                  <td>{g[6] >= 0 ? <MutTag mut={g[6]} /> : <span className="faint">none</span>}</td>
                  <td className="r">{carats(g[5])}</td>
                  <td className="r"><Shard size={10} /> {fmt(val)}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : <div className="chart-empty">You've sold every gem you cut.</div>}
      </Card>
      <Card title="Recent cuts">
        {log.length ? (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>When</th><th>Crystal</th><th>Cut</th><th>Variant</th><th>Mutation</th><th className="r">Cost</th><th className="r">Worth</th></tr></thead>
              <tbody>{log.slice(0, 60).map((x, i) => (
                <tr key={i} style={{ cursor: "var(--cur-ptr, pointer)" }} onClick={() => ui.inspect(x[1], x[2])}>
                  <td className="muted nowrap">{dateTime(x[0])}</td>
                  <td>{crystal(x[1]).name}</td>
                  <td><GemLabel cut={x[3]} grade={x[4]} /></td>
                  <td>{x[2] ? <VariantTag v={x[2]} /> : <span className="faint">Normal</span>}</td>
                  <td>{x[6] >= 0 ? <MutTag mut={x[6]} /> : <span className="faint">none</span>}</td>
                  <td className="r">{fmt(x[7])}</td>
                  <td className="r">{fmt(x[8])}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : <div className="chart-empty">Cuts from now on are listed here.</div>}
      </Card>
    </>
  );
}
