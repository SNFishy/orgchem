// The stats screen: every counter, per scope, per machine, per mode, with history charts. Laid out like Crystal Forge's.
import { useMemo, useState, type ReactNode } from "react";
import { ALL_ITEMS, ITEM, RARITY, SOURCE_NAME, kindLabel, type Kind, type Source } from "../game/items";
import { D, fmt, fmtTime, int, lg, money, pct, pow10 } from "../game/num";
import { MODES, modeOf } from "../game/modes";
import { SCOPES, SCOPE_NAME, type SaveData, type Scope } from "../game/types";
import { ECON, upCap, oreCap, gridSize, livesFor, priceStepOf } from "../game/econ";
import { AWARDS } from "../game/achievements";
import { useGame } from "./hooks";
import { Card, Kv, PageHead, Sec, Seg, Stat, Thumb, Empty } from "./common";
import { Icon, KIND_ICON } from "./icons";
import { setUI } from "./uiState";

type Sub = "everything" | "income" | "records" | "ore" | "machines" | "floor" | "rebirths" | "layers" | "time" | "collection" | "awards" | "modes";
const GROUPS: [string, [Sub, string][]][] = [
  ["Summary", [["everything", "Everything"], ["income", "Income"], ["records", "Records"]]],
  ["Factory", [["ore", "Ore"], ["machines", "Machines"], ["floor", "Factory floor"]]],
  ["Progress", [["rebirths", "Rebirths"], ["layers", "Prestige and up"], ["time", "Time"]]],
  ["Collection", [["collection", "Machines found"], ["awards", "Awards"]]],
  ["Every mode", [["modes", "All difficulties"]]],
];
const SCOPED: Sub[] = ["everything", "ore", "time"];
const C = { cash: "#6fd39c", ore: "#f2a65a", build: "#7cc6ff", prog: "#a99bff", gold: "#f2c55a", pink: "#ff7ab6", cyan: "#7ff6ff", grey: "#8b92a3", red: "#ff7a8a" };
const $l = (l: number) => (l <= -999 ? "—" : "$" + fmt(pow10(l)));
const SCOPE_SHORT: Record<Scope, string> = { life: "Life", prestige: "Prestige", ascension: "Ascension", reinc: "Reinc.", all: "All time" };

export function StatsPage() {
  const g = useGame();
  const [sub, setSub] = useState<Sub>((localStorage.getItem("ss:statsub") as Sub) || "everything");
  const [sc, setSc] = useState<Scope>("all");
  const pick = (s: Sub) => { setSub(s); localStorage.setItem("ss:statsub", s); };
  const m = modeOf(g.save.mode);
  const title = GROUPS.flatMap((x) => x[1]).find((x) => x[0] === sub)?.[1] ?? "";
  return (
    <>
      <PageHead icon="chart" color={C.prog} label={`Stats · ${m.name}`} title="Stats" sub={`Everything the factory has recorded on ${m.name} since ${new Date(g.save.created).toLocaleDateString()}.`} />
      <div className="stats-shell">
        <nav className="stats-nav">
          {GROUPS.map(([h, items]) => (
            <div key={h} className="sn-group"><div className="sn-h">{h}</div>{items.map(([k, l]) => <button key={k} className={"sn-b" + (sub === k ? " on" : "")} onClick={() => pick(k)}>{l}</button>)}</div>
          ))}
        </nav>
        <div className="stats-main">
          <select className="input stats-pick" value={sub} onChange={(e) => pick(e.target.value as Sub)}>
            {GROUPS.map(([h, items]) => <optgroup key={h} label={h}>{items.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</optgroup>)}
          </select>
          <div className="stats-top">
            <h2>{title}</h2>
            {SCOPED.includes(sub) && <Seg value={sc} options={SCOPES.map((k) => [k, SCOPE_SHORT[k]] as [Scope, string])} onChange={setSc} />}
          </div>
          {sub === "everything" && <Everything sc={sc} />}
          {sub === "income" && <Income />}
          {sub === "records" && <Records />}
          {sub === "ore" && <OreStats sc={sc} />}
          {sub === "machines" && <Machines />}
          {sub === "floor" && <Floor />}
          {sub === "rebirths" && <Rebirths />}
          {sub === "layers" && <LayerHistory />}
          {sub === "time" && <TimeStats sc={sc} />}
          {sub === "collection" && <Collection />}
          {sub === "awards" && <AwardStats />}
          {sub === "modes" && <Modes />}
        </div>
      </div>
    </>
  );
}

const Row = ({ children }: { children: ReactNode }) => <div className="stats-row">{children}</div>;

function Hero({ label, value, sub, side, c = C.prog }: { label: string; value: ReactNode; sub?: ReactNode; side: ReactNode; c?: string }) {
  return (
    <div className="ehero">
      <div className="ehero-main" style={{ ["--c" as string]: c }}><div className="stat-l">{label}</div><div className="ehero-n">{value}</div>{sub && <div className="stat-s">{sub}</div>}</div>
      <div className="ehero-side">{side}</div>
    </div>
  );
}

function Everything({ sc }: { sc: Scope }) {
  const g = useGame();
  const c = g.save.c[sc];
  const cash = g.earned[sc], spent = g.spent[sc];
  const secs = Math.max(1, c.playMs / 1000);
  const avgOre = c.sold ? cash.div(c.sold) : D(0);
  const scopeName = SCOPE_NAME[sc].toLowerCase();
  return (
    <>
      <Hero c={C.cash} label={`Cash earned, ${scopeName}`} value={money(cash)} sub={`${int(c.sold)} ore sold · ${fmtTime(c.playMs)} played`}
        side={<>
          <Stat c={C.prog} label="Rebirths" value={int(c.rebirths)} sub={`${int(c.lives)} lives gained`} />
          <Stat c={C.ore} label="Ore dropped" value={int(c.dropped)} sub={c.dropped ? `${pct(c.sold / c.dropped)} sold` : "none yet"} />
          <Stat c={C.gold} label="Best single ore" value={$l(c.bestOreLog)} />
          <Stat c={C.cyan} label="Best cash rate" value={c.bestRateLog <= -999 ? "—" : $l(c.bestRateLog) + "/s"} />
        </>} />
      <Sec id="ev-cash" title="Cash" count={8}>
        <Row>
          <Stat c={C.cash} label="Earned" value={money(cash)} sub={`${money(cash.div(secs))}/s average`} />
          <Stat c={C.red} label="Spent in the shop" value={money(spent)} sub={cash.gt(0) ? `${pct(Math.min(1, spent.div(cash).toNumber()))} of earnings` : undefined} />
          <Stat c={C.cash} label="Kept" value={money(cash.sub(spent).max(0))} />
          <Stat c={C.cash} label="Average ore sale" value={money(avgOre)} />
          <Stat c={C.gold} label="Best single ore" value={$l(c.bestOreLog)} />
          <Stat c={C.cyan} label="Best cash per second" value={c.bestRateLog <= -999 ? "—" : $l(c.bestRateLog) + "/s"} />
          <Stat c={C.grey} label="Offline earnings" value={money(c.offlineCash)} sub={`${fmtTime(c.offlineMs)} away`} />
          <Stat c={C.cash} label="Cash on hand" value={money(g.cash)} />
        </Row>
      </Sec>
      <Sec id="ev-ore" title="Ore" count={9}>
        <Row>
          <Stat c={C.ore} label="Dropped" value={int(c.dropped)} sub={`${(c.dropped / secs).toFixed(1)} per second`} />
          <Stat c={C.cash} label="Sold" value={int(c.sold)} sub={c.dropped ? pct(c.sold / c.dropped) + " of dropped" : undefined} />
          <Stat c={C.red} label="Lost" value={int(c.lost)} sub="fell off a belt or the base" />
          <Stat c={C.grey} label="Held back (floor full)" value={int(c.capped)} />
          <Stat c={C.prog} label="Upgrades applied" value={int(c.upgrades)} sub={c.dropped ? (c.upgrades / c.dropped).toFixed(2) + " per ore" : undefined} />
          <Stat c={C.pink} label="Tags added" value={int(c.tagsGiven)} />
          <Stat c={C.pink} label="Tag combos" value={int(c.tagBonus)} sub={c.tagsGiven ? pct(c.tagBonus / c.tagsGiven) + " of tags paid off" : undefined} />
          <Stat c={C.cyan} label="Rewinds" value={int(c.rewinds)} />
          <Stat c={C.build} label="Distance travelled" value={int(c.tiles)} sub="tiles of belt" />
        </Row>
      </Sec>
      <Sec id="ev-build" title="Building and loot" count={9}>
        <Row>
          <Stat c={C.build} label="Machines bought" value={int(c.bought)} />
          <Stat c={C.build} label="Placed" value={int(c.placed)} />
          <Stat c={C.grey} label="Picked up" value={int(c.removed)} />
          <Stat c={C.gold} label="Supply pods" value={int(c.crates)} />
          <Stat c={C.cash} label="Pod boosts" value={int(c.boosts)} />
          <Stat c={C.ore} label="Crafts" value={int(c.crafts)} />
          <Stat c={C.cyan} label="Tempered" value={int(c.tempers)} />
          <Stat c={C.prog} label="Rebirth rewards" value={int(c.rewards)} />
          <Stat c={C.grey} label="Taps on the floor" value={int(c.taps)} />
        </Row>
      </Sec>
      <Sec id="ev-prog" title="Progress" count={7}>
        <Row>
          <Stat c={C.prog} label="Rebirths" value={int(c.rebirths)} />
          <Stat c={C.prog} label="Lives gained" value={int(c.lives)} sub={c.rebirths ? (c.lives / c.rebirths).toFixed(2) + " per rebirth" : undefined} />
          <Stat c={C.prog} label="Lives skipped" value={int(c.skipped)} sub={c.lives ? pct(c.skipped / c.lives) + " of lives" : undefined} />
          <Stat c={C.gold} label="Prestiges" value={int(c.prestiges)} />
          <Stat c={C.cyan} label="Ascensions" value={int(c.ascensions)} />
          <Stat c={C.pink} label="Reincarnations" value={int(c.reincarnations)} />
          <Stat c={C.grey} label="Time played" value={fmtTime(c.playMs)} />
        </Row>
      </Sec>
    </>
  );
}

function Income() {
  const g = useGame();
  const parts = g.incomeParts();
  const total = Object.values(parts).reduce((a, b) => a + b, 0);
  const pos = Object.values(parts).reduce((a, b) => a + Math.max(0, b), 0);
  const names: Record<string, string> = { life: "Lives", prestige: "Prestiges", ascension: "Ascensions", reincarnation: "Reincarnations", heat: "Furnace Heat", celestial: "Celestial Furnaces", karma: "Enlightened Hearth", mode: "Difficulty", awards: "Awards", boost: "Pod boost" };
  const rate = g.save.history.rate;
  const pLog = g.priceLog();
  const eta = g.rateLog > -999 ? Math.max(0, (Math.pow(10, Math.min(300, pLog - g.rateLog)) - Math.pow(10, Math.min(300, lg(g.cash) - g.rateLog)))) : Infinity;
  const ups = g.save.placed.filter((p) => ITEM[p.id].kind === "upgrader");
  const types = new Set(ups.map((p) => p.id));
  const s = g.save;
  const valid = rate.filter((v) => v > -999);
  return (
    <>
      <Hero c={C.cash} label="Cash per second" value={g.rateLog <= -999 ? "—" : $l(g.rateLog)} sub="average over the last 10 seconds"
        side={<>
          <Stat c={C.prog} label="Next rebirth in" value={g.livesNow() > 0 ? "Ready" : isFinite(eta) ? fmtTime(eta * 1000) : "—"} />
          <Stat c={C.gold} label="Total multiplier" value={"×" + fmt(pow10(total))} />
          <Stat c={C.cyan} label="Best in two hours" value={valid.length ? $l(Math.max(...valid)) + "/s" : "—"} />
          <Stat c={C.ore} label="Rebirth price" value={money(g.price())} sub={`×${fmt(Math.pow(10, priceStepOf(s.lv)))} per life`} />
        </>} />
      <Card title="Cash per second, last two hours" sub="One point every 10 seconds">
        <LineChart data={rate.map((v, i) => [i, v <= -999 ? NaN : v])} yLabel={(v) => "$" + fmt(pow10(v))} xLabel={(i) => `-${fmtTime((rate.length - i) * 10e3)}`} color={C.cash} />
      </Card>
      <Card title="Where the multiplier comes from" sub="Each bar is that source's share of the total, in powers of ten">
        <HBars rows={Object.entries(parts).filter(([, v]) => v !== 0).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ label: names[k] ?? k, value: Math.max(0, v) / Math.max(1e-9, pos), text: "×" + fmt(pow10(v)), c: v < 0 ? C.red : C.gold }))} />
        <div className="hb-total"><span>Total</span><b>×{fmt(pow10(total))}</b></div>
      </Card>
      <Sec id="inc-limits" title="Factory limits" count={6}>
        <Row>
          <Stat c={C.prog} label="Upgrade limit per ore" value={upCap(s.lv)} sub={`${types.size} upgrader types placed`} />
          <Stat c={C.ore} label="Floor ore limit" value={oreCap(s.lv)} sub={`${g.ores.length} on the floor now`} />
          <Stat c={C.build} label="Base size" value={`${gridSize(s.mode, s.lv)}×${gridSize(s.mode, s.lv)}`} />
          <Stat c={C.grey} label="Machines placed" value={s.placed.length} />
          <Stat c={C.gold} label="Prestige bonus" value={"×" + fmt(pow10(parts.prestige ?? 0))} sub={`${int(s.prestiges)} prestiges`} />
          <Stat c={C.pink} label="Awards bonus" value={"×" + fmt(pow10(parts.awards ?? 0))} sub={`${Object.keys(s.ach).length} awards`} />
        </Row>
      </Sec>
    </>
  );
}

function OreStats({ sc }: { sc: Scope }) {
  const g = useGame();
  const ores = g.ores;
  const c = g.save.c[sc];
  const bySrc = new Map<string, { n: number; id?: string }>();
  const ups = new Array(25).fill(0);
  let tagged = 0, idle = 0;
  for (const o of ores) {
    const p = g.save.placed.find((q) => q.uid === o.src);
    const k = p ? ITEM[p.id].name : "Gone";
    const e = bySrc.get(k) ?? { n: 0, id: p?.id }; e.n++; bySrc.set(k, e);
    ups[Math.min(24, o.ups)]++;
    if (o.tags) tagged++;
    if (o.idle > 0) idle++;
  }
  const avgUps = ores.length ? ores.reduce((a, o) => a + o.ups, 0) / ores.length : 0;
  const best = ores.reduce((a, o) => Math.max(a, o.v), 0);
  const srcRows = [...bySrc.entries()].sort((a, b) => b[1].n - a[1].n);
  return (
    <>
      <Hero c={C.ore} label="Ore on the floor right now" value={ores.length} sub={`limit ${g.oreMax} · ${pct(ores.length / Math.max(1, g.oreMax))} full`}
        side={<>
          <Stat c={C.prog} label="Average upgrades" value={avgUps.toFixed(2)} sub={`limit ${g.cap}`} />
          <Stat c={C.pink} label="Tagged ore" value={tagged} />
          <Stat c={C.red} label="Stuck ore" value={idle} sub="sitting on empty floor" />
          <Stat c={C.gold} label="Best ore now" value={fmt(best)} sub="before multipliers" />
        </>} />
      <div className="grid2">
        <Card title="Upgrades per ore" sub="Ore on the floor now"><BarChart data={ups.map((n, i) => [String(i), n] as [string, number]).filter((_, i) => i <= Math.max(g.cap, 1))} color={C.prog} /></Card>
        <Card title="Ore by dropper" sub="Ore on the floor now">
          {srcRows.length ? <HBars rows={srcRows.slice(0, 10).map(([k, v]) => ({ label: k, value: v.n / srcRows[0][1].n, text: String(v.n), c: C.ore, id: v.id }))} /> : <Empty title="No ore on the floor" />}
        </Card>
      </div>
      <Sec id="ore-flow" title={`Ore flow, ${SCOPE_NAME[sc].toLowerCase()}`} count={6}>
        <Row>
          <Stat c={C.ore} label="Dropped" value={int(c.dropped)} />
          <Stat c={C.cash} label="Sold" value={int(c.sold)} sub={c.dropped ? pct(c.sold / c.dropped) : undefined} />
          <Stat c={C.red} label="Lost" value={int(c.lost)} sub={c.dropped ? pct(c.lost / c.dropped) : undefined} />
          <Stat c={C.grey} label="Held back" value={int(c.capped)} />
          <Stat c={C.prog} label="Upgrades per ore" value={c.dropped ? (c.upgrades / c.dropped).toFixed(2) : "—"} />
          <Stat c={C.build} label="Tiles per ore" value={c.dropped ? (c.tiles / c.dropped).toFixed(1) : "—"} />
        </Row>
      </Sec>
    </>
  );
}

function Machines() {
  const g = useGame();
  const [sort, setSort] = useState<"earned" | "name" | "got" | "work">("earned");
  const [kind, setKind] = useState<"all" | Kind>("all");
  const rows = Object.entries(g.save.items).filter(([id]) => ITEM[id] && (kind === "all" || ITEM[id].kind === kind)).map(([id, st]) => ({ id, d: ITEM[id], st, placed: g.save.placed.filter((p) => p.id === id).length, inv: g.save.inv[id] ?? 0 }));
  rows.sort((a, b) => sort === "name" ? a.d.name.localeCompare(b.d.name) : sort === "got" ? b.st.got - a.st.got : sort === "work" ? (b.st.dropped + b.st.ups + b.st.sold) - (a.st.dropped + a.st.ups + a.st.sold) : b.st.earnedLog - a.st.earnedLog);
  const kinds: Kind[] = ["dropper", "upgrader", "furnace", "conveyor"];
  return (
    <>
      <Row>
        {kinds.map((k) => { const n = g.save.placed.filter((p) => ITEM[p.id].kind === k).length; return <Stat key={k} c={kind === k ? C.prog : C.build} label={<><Icon name={KIND_ICON[k]} size={12} /> {kindLabel[k]}s placed</>} value={n} sub={`${Object.keys(g.save.items).filter((id) => ITEM[id]?.kind === k).length} types owned ever`} onClick={() => setKind(kind === k ? "all" : k)} />; })}
      </Row>
      <Card title="Every machine you've owned" right={<Seg value={sort} options={[["earned", "Cash"], ["work", "Work"], ["got", "Got"], ["name", "Name"]]} onChange={setSort} />}>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th /><th>Machine</th><th className="r">Here</th><th className="r">Got</th><th className="r">Work</th><th className="r">Cash</th></tr></thead>
            <tbody>
              {rows.map(({ id, d, st, placed, inv }) => (
                <tr key={id} className="click" onClick={() => setUI({ previewId: id })}>
                  <td style={{ width: 36 }}><Thumb id={id} size={28} /></td>
                  <td><span style={{ color: RARITY[d.rarity].color, fontWeight: 600 }}>{d.name}</span><div className="muted tiny">{kindLabel[d.kind]} · {SOURCE_NAME[d.source]}</div></td>
                  <td className="r">{placed}{inv ? <span className="muted"> +{inv}</span> : ""}</td>
                  <td className="r">{st.got}{st.bought ? <div className="muted tiny">{st.bought} bought</div> : null}</td>
                  <td className="r">{d.kind === "dropper" ? `${int(st.dropped)} dropped` : d.kind === "upgrader" ? `${int(st.ups)} upgrades` : d.kind === "furnace" ? `${int(st.sold)} sold` : "—"}</td>
                  <td className="r">{$l(st.earnedLog)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}

function Floor() {
  const g = useGame();
  const s = g.save;
  const n = gridSize(s.mode, s.lv);
  const used = s.placed.reduce((a, p) => a + ITEM[p.id].w * ITEM[p.id].h, 0);
  const byRar = new Array(RARITY.length).fill(0);
  const bySrc = new Map<Source, number>();
  for (const p of s.placed) { const d = ITEM[p.id]; byRar[d.rarity]++; bySrc.set(d.source, (bySrc.get(d.source) ?? 0) + 1); }
  const kept = s.placed.filter((p) => ITEM[p.id].proof > 0).length;
  return (
    <>
      <Hero c={C.build} label="Floor used" value={pct(used / (n * n), 0)} sub={`${used} of ${n * n} tiles`}
        side={<>
          <Stat c={C.build} label="Machines placed" value={s.placed.length} />
          <Stat c={C.cash} label="Survive a rebirth" value={kept} sub={`${s.placed.length - kept} would be sold`} />
          <Stat c={C.prog} label="Saved layout" value={s.blueprint.length} sub={s.settings.autoBuild ? "rebuilds after rebirth" : "auto rebuild off"} />
          <Stat c={C.gold} label="In storage" value={Object.values(s.inv).reduce((a, b) => a + b, 0)} />
        </>} />
      <div className="grid2">
        <Card title="Placed by rarity"><BarChart data={byRar.map((v, i) => [RARITY[i].name, v] as [string, number]).filter(([, v], i) => v > 0 || i < 4)} colors={RARITY.map((r) => r.color)} /></Card>
        <Card title="Placed by source">{bySrc.size ? <HBars rows={[...bySrc.entries()].sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ label: SOURCE_NAME[k], value: v / s.placed.length, text: String(v), c: C.build }))} /> : <Empty title="Nothing placed" />}</Card>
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
  const counts = new Map<string, number>();
  for (const r of h) for (const id of r.rewards) counts.set(id, (counts.get(id) ?? 0) + 1);
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);
  return (
    <>
      <Hero c={C.prog} label="Rebirths, all time" value={int(g.save.c.all.rebirths)} sub={`${int(g.save.c.all.lives)} lives · ${int(g.save.c.all.skipped)} skipped`}
        side={<>
          <Stat c={C.prog} label="Average life" value={fmtTime(avg)} sub={`median ${fmtTime(med)}`} />
          <Stat c={C.cash} label="Last hour" value={lastHour.length} sub={`${lastHour.reduce((a, r) => a + r.to - r.from, 0)} lives`} />
          <Stat c={C.cyan} label="Autorebirths" value={h.filter((r) => r.auto).length} sub={`of the last ${h.length}`} />
          <Stat c={C.gold} label="Lives right now" value={livesFor(lg(g.cash), g.save.life, g.save.mode, g.save.lv)} sub="if you rebirth now" />
        </>} />
      <div className="grid2">
        <Card title="Life reached over time"><LineChart data={h.map((r) => [r.at, r.to])} xLabel={(t) => new Date(t).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} yLabel={(v) => String(Math.round(v))} color={C.prog} /></Card>
        <Card title="How long each life took" sub="Log scale"><LineChart data={ms.slice(-300).map((v, i) => [i, Math.log10(Math.max(1, v / 1000))])} yLabel={(v) => fmtTime(Math.pow(10, v) * 1000)} xLabel={(i) => `#${Math.round(i)}`} color={C.ore} /></Card>
      </div>
      <div className="grid2">
        <Card title="Rewards by rarity"><BarChart data={rar.map((n, i) => [RARITY[i].name, n] as [string, number]).filter(([, n], i) => n > 0 || i < 5)} colors={RARITY.map((r) => r.color)} /></Card>
        <Card title="Most common rewards">{top.length ? <HBars rows={top.map(([id, n]) => ({ label: ITEM[id]?.name ?? id, value: n / top[0][1], text: String(n), c: RARITY[ITEM[id]?.rarity ?? 0].color, id }))} /> : <Empty title="No rewards yet" />}</Card>
      </div>
      <Card title="Latest rebirths" right={<span className="pill">{h.length}</span>}>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Lives</th><th className="r">Took</th><th className="r">Cash</th><th>Rewards</th></tr></thead>
            <tbody>{[...h].reverse().slice(0, 60).map((r, i) => (
              <tr key={i}><td className="nowrap">{r.from} → {r.to}{r.to - r.from > 1 ? <span className="muted"> (+{r.to - r.from})</span> : null}{r.auto ? <span className="pill tiny-pill">auto</span> : null}</td><td className="r">{fmtTime(r.ms)}</td><td className="r">{$l(r.cashLog)}</td>
                <td>{r.rewards.map((id, k) => <span key={k} style={{ color: RARITY[ITEM[id]?.rarity ?? 0].color }}>{ITEM[id]?.name}{k < r.rewards.length - 1 ? ", " : ""}</span>)}</td></tr>
            ))}</tbody>
          </table>
          {!h.length && <Empty title="No rebirths yet">Fill the rebirth ring, then rebirth.</Empty>}
        </div>
      </Card>
    </>
  );
}

function LayerHistory() {
  const g = useGame();
  const L = g.save.history.layers;
  const by = (k: string) => L.filter((x) => x.kind === k);
  const name = { prestige: "Prestige", ascension: "Ascension", reinc: "Reincarnation" } as const;
  const cur = { prestige: "PP", ascension: "Shards", reinc: "Karma" } as const;
  const col = { prestige: C.gold, ascension: C.cyan, reinc: C.pink } as const;
  const s = g.save;
  return (
    <>
      <Row>
        <Stat c={C.gold} label="Prestiges" value={int(s.prestiges)} sub={`${fmt(s.pp)} PP · ${fmt(by("prestige").reduce((a, x) => a + x.currency, 0))} earned`} />
        <Stat c={C.cyan} label="Ascensions" value={int(s.ascensions)} sub={`${fmt(s.shards)} Shards`} />
        <Stat c={C.pink} label="Reincarnations" value={int(s.reincarnations)} sub={`${fmt(s.karma)} Karma`} />
        <Stat c={C.prog} label="Upgrade levels" value={int(Object.values(s.lv).reduce((a, b) => a + b, 0))} />
        <Stat c={C.gold} label="To next prestige" value={s.life >= ECON.prestigeLives ? "Ready" : int(ECON.prestigeLives - s.life) + " lives"} />
        <Stat c={C.cyan} label="To next ascension" value={s.prestiges >= ECON.ascPrestiges ? "Ready" : int(ECON.ascPrestiges - s.prestiges) + " prestiges"} />
      </Row>
      {(["prestige", "ascension", "reinc"] as const).map((k) => by(k).length ? (
        <Card key={k} title={`${name[k]} history`} right={<span className="pill">{by(k).length}</span>}>
          {by(k).length > 1 && <LineChart data={by(k).map((x) => [x.at, x.total])} xLabel={(t) => new Date(t).toLocaleDateString()} yLabel={(v) => String(Math.round(v))} color={col[k]} />}
          <div className="table-wrap"><table className="table"><thead><tr><th>When</th><th className="r">Gain</th><th className="r">{cur[k]}</th><th className="r">From</th><th className="r">Took</th></tr></thead>
            <tbody>{[...by(k)].reverse().slice(0, 50).map((x, i) => <tr key={i}><td>{new Date(x.at).toLocaleString()}</td><td className="r">+{x.gain}</td><td className="r">+{fmt(x.currency)}</td><td className="r">{x.from.toLocaleString()}</td><td className="r">{fmtTime(x.ms)}</td></tr>)}</tbody></table></div>
        </Card>
      ) : null)}
      {!L.length && <Card><Empty title="No prestiges yet">Reach life {ECON.prestigeLives.toLocaleString()} to prestige.</Empty></Card>}
    </>
  );
}

function TimeStats({ sc }: { sc: Scope }) {
  const g = useGame();
  const s = g.save;
  const c = s.c[sc];
  const since = sc === "all" ? s.created : s.starts[sc === "reinc" ? "reinc" : sc];
  const wall = Date.now() - since;
  return (
    <>
      <Hero c={C.grey} label={`Time played, ${SCOPE_NAME[sc].toLowerCase()}`} value={fmtTime(c.playMs)} sub={`started ${new Date(since).toLocaleString()}`}
        side={<>
          <Stat c={C.prog} label="This session" value={fmtTime(Date.now() - g.sessionStart)} />
          <Stat c={C.grey} label="Offline" value={fmtTime(c.offlineMs)} sub={money(c.offlineCash) + " earned"} />
          <Stat c={C.cash} label="Active share" value={wall > 0 ? pct(Math.min(1, c.playMs / wall), 0) : "—"} sub="of the time since it started" />
          <Stat c={C.gold} label="Longest session" value={fmtTime(Math.max(s.rec.longestSessionMs, Date.now() - g.sessionStart))} />
        </>} />
      <Row>
        <Stat c={C.prog} label="This life" value={fmtTime(Date.now() - s.starts.life)} />
        <Stat c={C.gold} label="This prestige" value={fmtTime(Date.now() - s.starts.prestige)} />
        <Stat c={C.cyan} label="This ascension" value={fmtTime(Date.now() - s.starts.ascension)} />
        <Stat c={C.pink} label="This reincarnation" value={fmtTime(Date.now() - s.starts.reinc)} />
        <Stat c={C.grey} label="Save started" value={new Date(s.created).toLocaleDateString()} />
      </Row>
    </>
  );
}

function Records() {
  const g = useGame();
  const r = g.save.rec, c = g.save.c.all;
  const ft = (x: number) => (isFinite(x) ? fmtTime(x) : "—");
  return (
    <>
      <Sec id="rec-speed" title="Speed" count={3}>
        <Row>
          <Stat c={C.prog} label="Fastest life" value={ft(r.fastestLifeMs)} />
          <Stat c={C.gold} label="Fastest prestige" value={ft(r.fastestPrestigeMs)} />
          <Stat c={C.cyan} label="Fastest ascension" value={ft(r.fastestAscMs)} />
        </Row>
      </Sec>
      <Sec id="rec-best" title="Bests" count={4}>
        <Row>
          <Stat c={C.prog} label="Most lives in one rebirth" value={int(r.mostLives)} />
          <Stat c={C.gold} label="Best single ore" value={$l(c.bestOreLog)} />
          <Stat c={C.cash} label="Best cash per second" value={c.bestRateLog <= -999 ? "—" : $l(c.bestRateLog) + "/s"} />
          <Stat c={C.ore} label="Best supply pod" value={r.bestCrate >= 0 ? ["Timber", "Iron", "Gilded", "Prismatic", "Void"][r.bestCrate] : "—"} />
        </Row>
      </Sec>
      <Sec id="rec-misc" title="This save" count={4}>
        <Row>
          <Stat c={C.grey} label="This session" value={fmtTime(Date.now() - g.sessionStart)} />
          <Stat c={C.grey} label="Longest session" value={fmtTime(Math.max(r.longestSessionMs, Date.now() - g.sessionStart))} />
          <Stat c={C.grey} label="Save started" value={new Date(g.save.created).toLocaleDateString()} />
          <Stat c={C.gold} label="Awards" value={`${Object.keys(g.save.ach).length} / ${AWARDS.length}`} />
        </Row>
      </Sec>
    </>
  );
}

function Modes() {
  const g = useGame();
  const saves = useMemo(() => g.allSaves(), [g.uiVersion]); // eslint-disable-line
  const all = Object.values(saves) as SaveData[];
  const sum = (f: (s: SaveData) => number) => all.reduce((a, s) => a + f(s), 0);
  const sumD = (f: (s: SaveData) => string) => all.reduce((a, s) => a.add(D(f(s))), D(0));
  const maxLife = Math.max(1, ...all.map((s) => s.life));
  return (
    <>
      <Hero c={C.prog} label="Time on every mode" value={fmtTime(sum((s) => s.c.all.playMs))} sub={`${all.length} of ${MODES.length} modes started`}
        side={<>
          <Stat c={C.cash} label="Cash, every mode" value={money(sumD((s) => s.c.all.cash))} />
          <Stat c={C.prog} label="Rebirths, every mode" value={int(sum((s) => s.c.all.rebirths))} />
          <Stat c={C.gold} label="Prestiges, every mode" value={int(sum((s) => s.c.all.prestiges))} />
          <Stat c={C.ore} label="Ore sold, every mode" value={int(sum((s) => s.c.all.sold))} />
        </>} />
      <Card title="Life reached on each mode">
        <HBars rows={MODES.map((m) => ({ label: m.name, value: (saves[m.id]?.life ?? 0) / maxLife, text: saves[m.id] ? (saves[m.id] as SaveData).life.toLocaleString() : "not started", c: m.color }))} />
      </Card>
      <Card title="Side by side">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Mode</th><th className="r">Life</th><th className="r">Prest.</th><th className="r">Asc.</th><th className="r">Reinc.</th><th className="r">Time</th><th className="r">Cash</th><th className="r">Awards</th></tr></thead>
            <tbody>{MODES.map((m) => { const s = saves[m.id] as SaveData | undefined; return (
              <tr key={m.id} className={m.id === g.save.mode ? "current" : ""}><td style={{ color: m.color, fontWeight: 600 }}>{m.name}</td>
                {s ? <><td className="r">{s.life.toLocaleString()}</td><td className="r">{s.c.all.prestiges}</td><td className="r">{s.c.all.ascensions}</td><td className="r">{s.c.all.reincarnations}</td><td className="r">{fmtTime(s.c.all.playMs)}</td><td className="r">{money(s.c.all.cash)}</td><td className="r">{Object.keys(s.ach).length}</td></> : <td colSpan={7} className="muted">not started</td>}</tr>
            ); })}</tbody>
          </table>
        </div>
      </Card>
    </>
  );
}

function Collection() {
  const g = useGame();
  const sources: Source[] = ["shop", "reborn", "evolved", "crate", "craft", "prestige", "ascend", "reinc"];
  const disc = g.save.discovered;
  const total = ALL_ITEMS.length, have = ALL_ITEMS.filter((d) => disc[d.id]).length;
  const kinds: Kind[] = ["dropper", "upgrader", "furnace", "conveyor"];
  return (
    <>
      <Hero c={C.build} label="Machines found" value={`${have} / ${total}`} sub={pct(have / total) + " of the catalogue"}
        side={<>{kinds.map((k) => { const l = ALL_ITEMS.filter((d) => d.kind === k); return <Stat key={k} c={C.build} label={kindLabel[k] + "s"} value={`${l.filter((d) => disc[d.id]).length} / ${l.length}`} />; })}</>} />
      <Sec id="col-src" title="By source" count={sources.length}>
        <Row>{sources.map((s) => { const list = ALL_ITEMS.filter((d) => d.source === s); const n = list.filter((d) => disc[d.id]).length; return <Stat key={s} c={n === list.length ? C.cash : C.prog} label={SOURCE_NAME[s]} value={`${n} / ${list.length}`} sub={pct(n / Math.max(1, list.length), 0)} />; })}</Row>
      </Sec>
      <Sec id="col-rar" title="By rarity" count={RARITY.length}>
        <Row>{RARITY.map((r, i) => { const list = ALL_ITEMS.filter((d) => d.rarity === i); return list.length ? <Stat key={i} c={r.color} label={r.name} value={`${list.filter((d) => disc[d.id]).length} / ${list.length}`} /> : null; })}</Row>
      </Sec>
    </>
  );
}

function AwardStats() {
  const g = useGame();
  const groups = [...new Set(AWARDS.map((a) => a.group))];
  const got = Object.keys(g.save.ach).length;
  const recent = Object.entries(g.save.ach).sort((a, b) => b[1] - a[1]).slice(0, 8);
  return (
    <>
      <Hero c={C.gold} label="Awards earned" value={`${got} / ${AWARDS.length}`} sub={`×${Math.pow(1.02, got).toFixed(2)} income on this mode`}
        side={<>{groups.slice(0, 4).map((gr) => { const l = AWARDS.filter((a) => a.group === gr); return <Stat key={gr} c={C.gold} label={gr} value={`${l.filter((a) => g.save.ach[a.id]).length} / ${l.length}`} />; })}</>} />
      <Card title="By group"><HBars rows={groups.map((gr) => { const l = AWARDS.filter((a) => a.group === gr); const n = l.filter((a) => g.save.ach[a.id]).length; return { label: gr, value: n / l.length, text: `${n} / ${l.length}`, c: C.gold }; })} /></Card>
      <Card title="Latest awards">
        {recent.length ? <Kv rows={recent.map(([id, at]) => [AWARDS.find((a) => a.id === id)?.name ?? id, new Date(at).toLocaleString()])} /> : <Empty title="No awards yet" />}
      </Card>
    </>
  );
}

// ---------- charts ----------
export function LineChart({ data, xLabel, yLabel, height = 180, color = C.prog }: { data: [number, number][]; xLabel?: (x: number) => string; yLabel?: (y: number) => string; height?: number; color?: string }) {
  const pts = data.filter(([, y]) => isFinite(y));
  if (pts.length < 2) return <Empty title="Not enough data yet">Keep playing and this fills in.</Empty>;
  const W = 640, H = height, PL = 64, PB = 22;
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const sx = (x: number) => PL + ((x - x0) / Math.max(1e-9, x1 - x0)) * (W - PL - 8);
  const sy = (y: number) => H - PB - ((y - y0) / Math.max(1e-9, y1 - y0)) * (H - PB - 10);
  const path = pts.map(([x, y], i) => `${i ? "L" : "M"}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join("");
  const ticks = [0, 0.5, 1].map((t) => y0 + (y1 - y0) * t);
  const id = "lg" + color.replace(/[^a-z0-9]/gi, "");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart" style={{ ["--c" as string]: color }}>
      <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={color} stopOpacity=".28" /><stop offset="1" stopColor={color} stopOpacity="0" /></linearGradient></defs>
      {ticks.map((t, i) => <g key={i}><line x1={PL} x2={W} y1={sy(t)} y2={sy(t)} className="grid" /><text x={PL - 8} y={sy(t) + 4} className="lbl" textAnchor="end">{yLabel ? yLabel(t) : t.toFixed(1)}</text></g>)}
      <text x={PL} y={H - 4} className="lbl">{xLabel ? xLabel(x0) : x0}</text>
      <text x={W - 4} y={H - 4} className="lbl" textAnchor="end">{xLabel ? xLabel(x1) : x1}</text>
      <path d={path + `L${sx(x1)},${H - PB}L${sx(x0)},${H - PB}Z`} fill={`url(#${id})`} />
      <path d={path} className="line" />
      <circle cx={sx(pts[pts.length - 1][0])} cy={sy(pts[pts.length - 1][1])} r="3.5" fill={color} />
    </svg>
  );
}
export function BarChart({ data, colors, color = C.prog }: { data: [string, number][]; colors?: string[]; color?: string }) {
  const max = Math.max(1, ...data.map((d) => d[1]));
  return (
    <div className="barchart">
      {data.map(([k, v], i) => <div key={k} className="bc"><div className="bcv">{v || ""}</div><div className="bcb" style={{ height: `${(v / max) * 100}%`, background: colors?.[i] ?? color }} /><div className="bck">{k}</div></div>)}
    </div>
  );
}
export function HBars({ rows }: { rows: { label: ReactNode; value: number; text: ReactNode; c?: string; id?: string }[] }) {
  return (
    <div className="hbars">
      {rows.map((r, i) => (
        <div key={i} className={"hb" + (r.id ? " click" : "")} onClick={r.id ? () => setUI({ previewId: r.id! }) : undefined}>
          <span className="hb-label">{r.id && <Thumb id={r.id} size={20} />}{r.label}</span>
          <span className="hb-track"><i style={{ width: `${Math.max(0, Math.min(1, r.value)) * 100}%`, background: r.c ?? C.prog }} /></span>
          <span className="hb-v">{r.text}</span>
        </div>
      ))}
    </div>
  );
}
