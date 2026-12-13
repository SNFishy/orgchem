// The stats screen: every counter, per scope, per machine, per mode, with history charts.
import { useMemo, useState } from "react";
import { ALL_ITEMS, ITEM, RARITY, SOURCE_NAME, kindLabel, type Source } from "../game/items";
import { D, fmt, fmtTime, int, lg, money, pct, pow10 } from "../game/num";
import { MODES } from "../game/modes";
import { SCOPES, SCOPE_NAME, type Counters, type SaveData, type Scope } from "../game/types";
import { ECON, priceLog, upCap, oreCap, gridSize, livesFor } from "../game/econ";
import { AWARDS } from "../game/achievements";
import { useGame } from "./hooks";
import { Chips, ItemIcon, Section, Stat } from "./common";
import { setUI } from "./uiState";

type Sub = "overview" | "income" | "ore" | "machines" | "rebirths" | "layers" | "records" | "modes" | "collection";
const SUBS: [Sub, string][] = [["overview", "Overview"], ["income", "Income"], ["ore", "Ore"], ["machines", "Machines"], ["rebirths", "Rebirths"], ["layers", "Layers"], ["records", "Records"], ["modes", "Modes"], ["collection", "Collection"]];

export function StatsPanel() {
  const [sub, setSub] = useState<Sub>("overview");
  return (
    <div className="panel-body">
      <div className="chips-scroll"><Chips value={sub} options={SUBS} onChange={setSub} /></div>
      {sub === "overview" && <Overview />}
      {sub === "income" && <Income />}
      {sub === "ore" && <OreStats />}
      {sub === "machines" && <Machines />}
      {sub === "rebirths" && <Rebirths />}
      {sub === "layers" && <LayerHistory />}
      {sub === "records" && <Records />}
      {sub === "modes" && <Modes />}
      {sub === "collection" && <Collection />}
    </div>
  );
}

const $l = (l: number) => (l <= -999 ? "—" : "$" + fmt(pow10(l)));
function countersOf(g: ReturnType<typeof useGame>, sc: Scope): Counters & { cashD: ReturnType<typeof D>; spentD: ReturnType<typeof D> } {
  return { ...g.save.c[sc], cashD: g.earned[sc], spentD: g.spent[sc] };
}

function Overview() {
  const g = useGame();
  const [sc, setSc] = useState<Scope>("all");
  const c = countersOf(g, sc);
  const avgOre = c.sold ? c.cashD.div(c.sold) : D(0);
  const playH = c.playMs / 3600e3;
  return (
    <>
      <div className="chips-scroll"><Chips value={sc} options={SCOPES.map((k) => [k, SCOPE_NAME[k]] as [Scope, string])} onChange={setSc} /></div>
      <Section title="Cash">
        <div className="stats-grid">
          <Stat k="Earned" v={money(c.cashD)} sub={playH > 0.01 ? `${money(c.cashD.div(Math.max(1, c.playMs / 1000)))}/s average` : undefined} />
          <Stat k="Spent in the shop" v={money(c.spentD)} />
          <Stat k="Best single ore" v={$l(c.bestOreLog)} />
          <Stat k="Best rate" v={c.bestRateLog <= -999 ? "—" : $l(c.bestRateLog) + "/s"} />
          <Stat k="Offline earnings" v={money(c.offlineCash)} sub={fmtTime(c.offlineMs) + " away"} />
          <Stat k="Average ore sale" v={money(avgOre)} />
        </div>
      </Section>
      <Section title="Ore">
        <div className="stats-grid">
          <Stat k="Dropped" v={int(c.dropped)} />
          <Stat k="Sold" v={int(c.sold)} sub={c.dropped ? pct(c.sold / c.dropped) + " of dropped" : undefined} />
          <Stat k="Lost" v={int(c.lost)} sub="fell off a belt or the base" />
          <Stat k="Not dropped (floor full)" v={int(c.capped)} />
          <Stat k="Upgrades applied" v={int(c.upgrades)} sub={c.sold ? (c.upgrades / Math.max(1, c.dropped)).toFixed(2) + " per ore" : undefined} />
          <Stat k="Tags added" v={int(c.tagsGiven)} />
          <Stat k="Tag combos" v={int(c.tagBonus)} />
          <Stat k="Rewinds" v={int(c.rewinds)} />
          <Stat k="Distance travelled" v={int(c.tiles) + " tiles"} />
        </div>
      </Section>
      <Section title="Building">
        <div className="stats-grid">
          <Stat k="Machines bought" v={int(c.bought)} />
          <Stat k="Placed" v={int(c.placed)} />
          <Stat k="Picked up" v={int(c.removed)} />
          <Stat k="Supply pods" v={int(c.crates)} />
          <Stat k="Pod boosts" v={int(c.boosts)} />
          <Stat k="Crafts" v={int(c.crafts)} />
          <Stat k="Tempered" v={int(c.tempers)} />
          <Stat k="Rebirth rewards" v={int(c.rewards)} />
          <Stat k="Taps" v={int(c.taps)} />
        </div>
      </Section>
      <Section title="Progress">
        <div className="stats-grid">
          <Stat k="Rebirths" v={int(c.rebirths)} />
          <Stat k="Lives gained" v={int(c.lives)} sub={c.rebirths ? (c.lives / c.rebirths).toFixed(2) + " per rebirth" : undefined} />
          <Stat k="Lives skipped" v={int(c.skipped)} />
          <Stat k="Prestiges" v={int(c.prestiges)} />
          <Stat k="Ascensions" v={int(c.ascensions)} />
          <Stat k="Reincarnations" v={int(c.reincarnations)} />
          <Stat k="Time played" v={fmtTime(c.playMs)} />
        </div>
      </Section>
    </>
  );
}

function Income() {
  const g = useGame();
  const parts = g.incomeParts();
  const total = Object.values(parts).reduce((a, b) => a + b, 0);
  const names: Record<string, string> = { life: "Lives", prestige: "Prestiges", ascension: "Ascensions", reincarnation: "Reincarnations", heat: "Furnace Heat", celestial: "Celestial Furnaces", karma: "Enlightened Hearth", mode: "Difficulty", awards: "Awards", boost: "Pod boost" };
  const rate = g.save.history.rate;
  const pLog = g.priceLog();
  const eta = g.rateLog > -999 ? Math.max(0, (Math.pow(10, Math.min(300, pLog - g.rateLog)) - Math.pow(10, Math.min(300, lg(g.cash) - g.rateLog)))) : Infinity;
  const ups = g.save.placed.filter((p) => ITEM[p.id].kind === "upgrader");
  const types = new Set(ups.map((p) => p.id));
  return (
    <>
      <div className="stats-grid">
        <Stat k="Cash per second" v={g.rateLog <= -999 ? "—" : $l(g.rateLog)} sub="last 10 seconds" />
        <Stat k="Next rebirth in" v={g.livesNow() > 0 ? "ready" : fmtTime(eta * 1000)} />
        <Stat k="Total multiplier" v={"×" + fmt(pow10(total))} />
        <Stat k="Upgrade limit per ore" v={upCap(g.save.lv)} sub={`${types.size} upgrader types placed`} />
        <Stat k="Floor ore limit" v={oreCap(g.save.lv)} sub={`${g.ores.length} on the floor`} />
        <Stat k="Base size" v={`${gridSize(g.save.mode, g.save.lv)}×${gridSize(g.save.mode, g.save.lv)}`} />
      </div>
      <Section title="Cash per second, last two hours">
        <LineChart data={rate.map((v, i) => [i, v <= -999 ? NaN : v])} yLabel={(v) => "$" + fmt(pow10(v))} xLabel={(i) => `-${fmtTime((rate.length - i) * 10e3)}`} />
      </Section>
      <Section title="Multipliers">
        <table className="table">
          <thead><tr><th>Source</th><th>×</th><th>Share</th></tr></thead>
          <tbody>
            {Object.entries(parts).filter(([, v]) => v !== 0).map(([k, v]) => (
              <tr key={k}><td>{names[k] ?? k}</td><td>×{fmt(pow10(v))}</td><td><div className="mini-bar"><div style={{ width: pct(Math.max(0, v) / Math.max(1e-9, Object.values(parts).reduce((a, b) => a + Math.max(0, b), 0))) }} /></div></td></tr>
            ))}
            <tr className="total"><td>Total</td><td>×{fmt(pow10(total))}</td><td /></tr>
          </tbody>
        </table>
        <p className="muted small">Per life the rebirth price rises ×{fmt(Math.pow(10, ECON.priceStep))}. Rebirth rewards, crafted items and layer bonuses keep you ahead of it.</p>
      </Section>
    </>
  );
}

function OreStats() {
  const g = useGame();
  const ores = g.ores;
  const bySrc = new Map<string, number>();
  const ups = new Array(25).fill(0);
  let tagged = 0, idle = 0;
  for (const o of ores) {
    const p = g.save.placed.find((q) => q.uid === o.src);
    const k = p ? ITEM[p.id].name : "Gone";
    bySrc.set(k, (bySrc.get(k) ?? 0) + 1);
    ups[Math.min(24, o.ups)]++;
    if (o.tags) tagged++;
    if (o.idle > 0) idle++;
  }
  const avgUps = ores.length ? ores.reduce((a, o) => a + o.ups, 0) / ores.length : 0;
  const best = ores.reduce((a, o) => Math.max(a, o.v), 0);
  return (
    <>
      <div className="stats-grid">
        <Stat k="Ore on the floor" v={ores.length} sub={`limit ${g.oreMax}`} />
        <Stat k="Average upgrades" v={avgUps.toFixed(2)} />
        <Stat k="Tagged ore" v={tagged} />
        <Stat k="Stuck ore" v={idle} sub="on empty floor" />
        <Stat k="Best ore now (before multipliers)" v={fmt(best)} />
      </div>
      <Section title="Upgrades per ore">
        <BarChart data={ups.map((n, i) => [String(i), n] as [string, number]).filter((_, i) => i <= Math.max(g.cap, 1))} />
      </Section>
      <Section title="Ore by dropper">
        <table className="table"><tbody>{[...bySrc.entries()].sort((a, b) => b[1] - a[1]).map(([k, n]) => <tr key={k}><td>{k}</td><td>{n}</td></tr>)}</tbody></table>
      </Section>
    </>
  );
}

function Machines() {
  const g = useGame();
  const [sort, setSort] = useState<"earned" | "name" | "got" | "work">("earned");
  const rows = Object.entries(g.save.items).filter(([id]) => ITEM[id]).map(([id, st]) => ({ id, d: ITEM[id], st, placed: g.save.placed.filter((p) => p.id === id).length, inv: g.save.inv[id] ?? 0 }));
  rows.sort((a, b) => sort === "name" ? a.d.name.localeCompare(b.d.name) : sort === "got" ? b.st.got - a.st.got : sort === "work" ? (b.st.dropped + b.st.ups + b.st.sold) - (a.st.dropped + a.st.ups + a.st.sold) : b.st.earnedLog - a.st.earnedLog);
  return (
    <>
      <Chips value={sort} options={[["earned", "By cash"], ["work", "By work done"], ["got", "By times got"], ["name", "By name"]]} onChange={setSort} />
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th /><th>Machine</th><th>Here</th><th>Got</th><th>Work</th><th>Cash</th></tr></thead>
          <tbody>
            {rows.map(({ id, d, st, placed, inv }) => (
              <tr key={id} onClick={() => setUI({ previewId: id })}>
                <td><ItemIcon id={id} size={22} /></td>
                <td><span style={{ color: RARITY[d.rarity].color }}>{d.name}</span><div className="muted small">{kindLabel[d.kind]}</div></td>
                <td>{placed}{inv ? ` +${inv}` : ""}</td>
                <td>{st.got}{st.bought ? <div className="muted small">{st.bought} bought</div> : null}</td>
                <td>{d.kind === "dropper" ? `${int(st.dropped)} dropped` : d.kind === "upgrader" ? `${int(st.ups)} upgrades` : d.kind === "furnace" ? `${int(st.sold)} sold` : "—"}</td>
                <td>{$l(st.earnedLog)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Rebirths() {
  const g = useGame();
  const h = g.save.history.rebirths;
  const ms = g.save.history.lifeMs;
  const avg = ms.length ? ms.reduce((a, b) => a + b, 0) / ms.length : 0;
  const sorted = [...ms].sort((a, b) => a - b);
  const med = sorted.length ? sorted[Math.floor(sorted.length / 2)] : 0;
  const rar = new Array(10).fill(0);
  for (const r of h) for (const id of r.rewards) if (ITEM[id]) rar[ITEM[id].rarity]++;
  const lastHour = h.filter((r) => Date.now() - r.at < 3600e3);
  return (
    <>
      <div className="stats-grid">
        <Stat k="Average life" v={fmtTime(avg)} sub={`median ${fmtTime(med)}`} />
        <Stat k="Rebirths in the last hour" v={lastHour.length} sub={`${lastHour.reduce((a, r) => a + r.to - r.from, 0)} lives`} />
        <Stat k="Autorebirths" v={h.filter((r) => r.auto).length} sub={`of the last ${h.length}`} />
        <Stat k="Lives right now" v={livesFor(lg(g.cash), g.save.life, g.save.mode, g.save.lv)} sub="if you rebirth now" />
      </div>
      <Section title="Life reached over time">
        <LineChart data={h.map((r) => [r.at, r.to])} xLabel={(t) => new Date(t).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} yLabel={(v) => String(Math.round(v))} />
      </Section>
      <Section title="How long each life took">
        <LineChart data={ms.slice(-300).map((v, i) => [i, Math.log10(Math.max(1, v / 1000))])} yLabel={(v) => fmtTime(Math.pow(10, v) * 1000)} xLabel={(i) => `#${Math.round(i)}`} />
      </Section>
      <Section title="Rewards by rarity">
        <BarChart data={rar.map((n, i) => [RARITY[i].name, n] as [string, number]).filter(([, n], i) => n > 0 || i < 5)} colors={RARITY.map((r) => r.color)} />
      </Section>
      <Section title="Latest rebirths">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Lives</th><th>Took</th><th>Cash</th><th>Rewards</th></tr></thead>
            <tbody>{[...h].reverse().slice(0, 60).map((r, i) => (
              <tr key={i}><td>{r.from} → {r.to}{r.to - r.from > 1 ? <span className="muted"> (+{r.to - r.from})</span> : null}{r.auto ? <span className="muted"> auto</span> : null}</td><td>{fmtTime(r.ms)}</td><td>{$l(r.cashLog)}</td>
                <td>{r.rewards.map((id, k) => <span key={k} style={{ color: RARITY[ITEM[id]?.rarity ?? 0].color }}>{ITEM[id]?.name}{k < r.rewards.length - 1 ? ", " : ""}</span>)}</td></tr>
            ))}</tbody>
          </table>
        </div>
      </Section>
    </>
  );
}

function LayerHistory() {
  const g = useGame();
  const L = g.save.history.layers;
  const by = (k: string) => L.filter((x) => x.kind === k);
  const name = { prestige: "Prestige", ascension: "Ascension", reinc: "Reincarnation" } as const;
  const cur = { prestige: "PP", ascension: "Shards", reinc: "Karma" } as const;
  return (
    <>
      <div className="stats-grid">
        <Stat k="Prestige Points now" v={fmt(g.save.pp)} sub={`${fmt(by("prestige").reduce((a, x) => a + x.currency, 0))} earned (kept history)`} />
        <Stat k="Ascension Shards now" v={fmt(g.save.shards)} />
        <Stat k="Karma now" v={fmt(g.save.karma)} />
        <Stat k="Upgrade levels" v={Object.values(g.save.lv).reduce((a, b) => a + b, 0)} />
      </div>
      {(["prestige", "ascension", "reinc"] as const).map((k) => by(k).length ? (
        <Section key={k} title={`${name[k]} history`}>
          {by(k).length > 1 && <LineChart data={by(k).map((x) => [x.at, x.total])} xLabel={(t) => new Date(t).toLocaleDateString()} yLabel={(v) => String(Math.round(v))} />}
          <table className="table"><thead><tr><th>When</th><th>Gain</th><th>{cur[k]}</th><th>From</th><th>Took</th></tr></thead>
            <tbody>{[...by(k)].reverse().slice(0, 50).map((x, i) => <tr key={i}><td>{new Date(x.at).toLocaleString()}</td><td>+{x.gain}</td><td>+{fmt(x.currency)}</td><td>{x.from.toLocaleString()}</td><td>{fmtTime(x.ms)}</td></tr>)}</tbody></table>
        </Section>
      ) : null)}
      {!L.length && <p className="muted">No prestiges yet. Reach life {ECON.prestigeLives}.</p>}
    </>
  );
}

function Records() {
  const g = useGame();
  const r = g.save.rec, c = g.save.c.all;
  return (
    <div className="stats-grid">
      <Stat k="Fastest life" v={isFinite(r.fastestLifeMs) ? fmtTime(r.fastestLifeMs) : "—"} />
      <Stat k="Most lives in one rebirth" v={r.mostLives} />
      <Stat k="Fastest prestige" v={isFinite(r.fastestPrestigeMs) ? fmtTime(r.fastestPrestigeMs) : "—"} />
      <Stat k="Fastest ascension" v={isFinite(r.fastestAscMs) ? fmtTime(r.fastestAscMs) : "—"} />
      <Stat k="Best supply pod" v={r.bestCrate >= 0 ? ["Timber", "Iron", "Gilded", "Prismatic", "Void"][r.bestCrate] : "—"} />
      <Stat k="Best single ore" v={$l(c.bestOreLog)} />
      <Stat k="Best cash per second" v={$l(c.bestRateLog) + "/s"} />
      <Stat k="This session" v={fmtTime(Date.now() - g.sessionStart)} />
      <Stat k="Save started" v={new Date(g.save.created).toLocaleDateString()} />
      <Stat k="Awards" v={`${Object.keys(g.save.ach).length} / ${AWARDS.length}`} />
    </div>
  );
}

function Modes() {
  const g = useGame();
  const saves = useMemo(() => g.allSaves(), [g.uiVersion]); // eslint-disable-line
  const all = Object.values(saves) as SaveData[];
  const sum = (f: (s: SaveData) => number) => all.reduce((a, s) => a + f(s), 0);
  const sumD = (f: (s: SaveData) => string) => all.reduce((a, s) => a.add(D(f(s))), D(0));
  return (
    <>
      <div className="stats-grid">
        <Stat k="Modes played" v={`${all.length} / ${MODES.length}`} />
        <Stat k="Time on all modes" v={fmtTime(sum((s) => s.c.all.playMs))} />
        <Stat k="Cash on all modes" v={money(sumD((s) => s.c.all.cash))} />
        <Stat k="Rebirths on all modes" v={int(sum((s) => s.c.all.rebirths))} />
        <Stat k="Prestiges on all modes" v={int(sum((s) => s.c.all.prestiges))} />
        <Stat k="Ore sold on all modes" v={int(sum((s) => s.c.all.sold))} />
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>Mode</th><th>Life</th><th>Prest.</th><th>Asc.</th><th>Reinc.</th><th>Time</th><th>Cash</th><th>Awards</th></tr></thead>
          <tbody>{MODES.map((m) => { const s = saves[m.id]; return (
            <tr key={m.id} className={m.id === g.save.mode ? "current" : ""}><td style={{ color: m.color }}>{m.name}</td>
              {s ? <><td>{s.life}</td><td>{s.c.all.prestiges}</td><td>{s.c.all.ascensions}</td><td>{s.c.all.reincarnations}</td><td>{fmtTime(s.c.all.playMs)}</td><td>{money(s.c.all.cash)}</td><td>{Object.keys(s.ach).length}</td></> : <td colSpan={7} className="muted">not started</td>}</tr>
          ); })}</tbody>
        </table>
      </div>
    </>
  );
}

function Collection() {
  const g = useGame();
  const sources: Source[] = ["shop", "reborn", "evolved", "crate", "craft", "prestige", "ascend", "reinc"];
  const disc = g.save.discovered;
  const total = ALL_ITEMS.length, have = ALL_ITEMS.filter((d) => disc[d.id]).length;
  return (
    <>
      <div className="stats-grid">
        <Stat k="Machines found" v={`${have} / ${total}`} sub={pct(have / total)} />
        {sources.map((s) => { const list = ALL_ITEMS.filter((d) => d.source === s); return <Stat key={s} k={SOURCE_NAME[s]} v={`${list.filter((d) => disc[d.id]).length} / ${list.length}`} />; })}
      </div>
      <Section title="By rarity">
        <table className="table"><tbody>{RARITY.map((r, i) => { const list = ALL_ITEMS.filter((d) => d.rarity === i); return list.length ? <tr key={i}><td style={{ color: r.color }}>{r.name}</td><td>{list.filter((d) => disc[d.id]).length} / {list.length}</td></tr> : null; })}</tbody></table>
      </Section>
      <Section title="Catalogue">
        <div className="catalogue">
          {ALL_ITEMS.map((d) => disc[d.id] ? (
            <div key={d.id} className="cat-cell" title={d.name} onClick={() => setUI({ previewId: d.id })}><ItemIcon id={d.id} size={34} /></div>
          ) : <div key={d.id} className="cat-cell unknown" title={`${SOURCE_NAME[d.source]}${d.lifeReq ? ` · life ${d.lifeReq}` : ""}`}>?</div>)}
        </div>
      </Section>
    </>
  );
}

// ---------- charts ----------
export function LineChart({ data, xLabel, yLabel, height = 140 }: { data: [number, number][]; xLabel?: (x: number) => string; yLabel?: (y: number) => string; height?: number }) {
  const pts = data.filter(([, y]) => isFinite(y));
  if (pts.length < 2) return <p className="muted small">Not enough data yet.</p>;
  const W = 340, H = height, P = 30;
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const sx = (x: number) => P + ((x - x0) / Math.max(1e-9, x1 - x0)) * (W - P - 6);
  const sy = (y: number) => H - 18 - ((y - y0) / Math.max(1e-9, y1 - y0)) * (H - 28);
  const path = pts.map(([x, y], i) => `${i ? "L" : "M"}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join("");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart">
      <line x1={P} y1={H - 18} x2={W} y2={H - 18} className="axis" />
      <text x={2} y={sy(y1) + 4} className="lbl">{yLabel ? yLabel(y1) : y1.toFixed(1)}</text>
      <text x={2} y={sy(y0)} className="lbl">{yLabel ? yLabel(y0) : y0.toFixed(1)}</text>
      <text x={P} y={H - 4} className="lbl">{xLabel ? xLabel(x0) : x0}</text>
      <text x={W - 4} y={H - 4} className="lbl" textAnchor="end">{xLabel ? xLabel(x1) : x1}</text>
      <path d={path + `L${sx(x1)},${H - 18}L${sx(x0)},${H - 18}Z`} className="area" />
      <path d={path} className="line" />
    </svg>
  );
}
export function BarChart({ data, colors }: { data: [string, number][]; colors?: string[] }) {
  const max = Math.max(1, ...data.map((d) => d[1]));
  return (
    <div className="barchart">
      {data.map(([k, v], i) => <div key={k} className="bc"><div className="bcv">{v || ""}</div><div className="bcb" style={{ height: `${(v / max) * 100}%`, background: colors?.[i] ?? "var(--accent)" }} /><div className="bck">{k}</div></div>)}
    </div>
  );
}
export const _p = priceLog;
