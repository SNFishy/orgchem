// A headless "ideal player" used to check pacing on every mode. It doesn't move ore around;
// it uses the same income formula the factory reaches when every placed item is used.
import { ALL_ITEMS, REBORN_POOL, SHOP, type ItemDef } from "./items";
import { ECON, headLife, incomeLog, livesFor, ppFor, prestigeGain, priceLog, shardsFor, startCashLog, upCap, gridSize, ascGain, rewardLuck, type Levels } from "./econ";
import { UPGRADES, upgCost } from "./tree";
import { modeOf, type ModeId } from "./modes";

/** Rebirth reward weights: newer items (closer to your life) are favoured so progress stays steady. */
export const rewardWeight = (d: ItemDef, life: number, luck: number) => (d.weight ?? 1) * Math.exp(4 * (d.lifeReq ?? 0) / Math.max(1, life)) / Math.pow(1 + d.rarity, 0.6 / luck);

export function rng(seed: number) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

/** How many droppers the base comfortably feeds for a given width. */
export const dropperSlots = (grid: number) => Math.max(3, Math.floor(grid / 3));

/** Best income (log10, before global multipliers) from a set of owned items. */
export function factoryLog(owned: Map<string, number>, grid: number, cap: number): number {
  const defs: [ItemDef, number][] = [];
  for (const [id, n] of owned) if (n > 0) defs.push([ALL_ITEMS.find((d) => d.id === id)!, n]);
  return factoryLogDefs(defs, grid, cap);
}
export function factoryLogDefs(defs: [ItemDef, number][], grid: number, cap: number): number {
  const slots = dropperSlots(grid);
  const droppers = defs.filter(([d]) => d.kind === "dropper").map(([d, n]) => [d.drop!.value / d.drop!.every, n] as [number, number]).sort((a, b) => b[0] - a[0]);
  let left = slots, flow = 0;
  for (const [v, n] of droppers) { const k = Math.min(left, n); flow += v * k; left -= k; if (!left) break; }
  if (flow <= 0) return -Infinity;
  const tags = new Set(defs.filter(([d]) => d.tagGive).map(([d]) => d.tagGive));
  const ups = defs.filter(([d]) => d.kind === "upgrader" && !d.rewind).map(([d]) => Math.log10(d.mult! * (d.tagNeed && tags.has(d.tagNeed) ? d.tagBonus ?? 1 : 1))).sort((a, b) => b - a);
  let upLog = 0;
  for (let i = 0; i < Math.min(cap, ups.length); i++) upLog += Math.max(0, ups[i]);
  const sell = Math.max(0, ...defs.filter(([d]) => d.kind === "furnace").map(([d]) => d.sell!));
  if (sell <= 0) return -Infinity;
  return Math.log10(flow) + upLog + Math.log10(sell);
}

export interface SimResult { mode: ModeId; marks: Record<string, number>; rebirths: number; prestiges: number; ascensions: number; log: string[] }

export function simulate(mode: ModeId, opts: { hours: number; seed?: number; stopAt?: "prestige" | "ascension" | "reinc"; extraIncomeLog?: number; verbose?: boolean }): SimResult {
  const r = rng(opts.seed ?? 7);
  const m = modeOf(mode);
  const lv: Levels = {};
  let life = 0, prestiges = 0, ascensions = 0, reincs = 0, pp = 0, shards = 0, karma = 0, rebirths = 0;
  let kept = new Map<string, number>(); // reborn rewards
  const perm = new Map<string, number>(); // prestige / ascension items
  let t = 0;
  const marks: Record<string, number> = {};
  const mark = (k: string) => { if (marks[k] === undefined) marks[k] = t / 3600; };
  const log: string[] = [];
  const end = opts.hours * 3600;
  const shopDefs = SHOP.filter((d) => d.kind !== "conveyor");
  const lvl = (id: string) => lv[id] ?? 0;

  const spend = (cur: "pp" | "shards", budget: () => number, pay: (n: number) => void) => {
    for (let guard = 0; guard < 500; guard++) {
      let best: { cost: number; go: () => void } | null = null;
      for (const u of UPGRADES) {
        if (u.cur !== cur || lvl(u.id) >= u.max) continue;
        if (u.id === "night" || u.id === "pods" || u.id === "orecap" || u.id === "a-memory") continue;
        const c = upgCost(u, lvl(u.id));
        if (c <= budget() && (!best || c < best.cost)) best = { cost: c, go: () => { lv[u.id] = lvl(u.id) + 1; } };
      }
      for (const d of ALL_ITEMS) {
        const c = cur === "pp" ? d.pp : d.shards;
        if (!c || (perm.get(d.id) ?? 0) >= (d.kind === "dropper" ? 2 : 1)) continue;
        if (c <= budget() && (!best || c < best.cost)) best = { cost: c, go: () => perm.set(d.id, (perm.get(d.id) ?? 0) + 1) };
      }
      if (!best) return;
      pay(best.cost); best.go();
    }
  };

  while (t < end) {
    // ----- one life -----
    const grid = gridSize(mode, lv), cap = upCap(lv);
    const G = incomeLog({ life, prestiges, ascensions, reincarnations: reincs }, mode, lv, 0) + (opts.extraIncomeLog ?? 0);
    const owned = new Map<string, number>([["clay-pit", 1], ["rusty-spout", 1]]);
    for (const [k, v] of kept) owned.set(k, v);
    for (const [k, v] of perm) owned.set(k, (owned.get(k) ?? 0) + v);
    const pLog = priceLog(life, mode, lv);
    let cashLog = startCashLog(pLog, lv);
    let fLog = factoryLog(owned, grid, cap);
    let lifeT = 12; // rebuilding the layout and the first ore reaching a furnace
    for (let step = 0; step < 400; step++) {
      // best purchase: biggest income gain per cost among shop items
      let best: { d: ItemDef; cost: number; gain: number } | null = null;
      for (const d of shopDefs) {
        const have = owned.get(d.id) ?? 0;
        if ((d.lifeReq ?? 0) > life) continue;
        if (d.kind !== "dropper" && have >= 1) continue;
        if (d.kind === "dropper" && have >= dropperSlots(grid)) continue;
        const cost = Math.max(1, (d.cost ?? 0) * m.price);
        if (Math.log10(cost) > pLog + 0.5) continue;
        owned.set(d.id, have + 1);
        const g = factoryLog(owned, grid, cap) - fLog;
        owned.set(d.id, have);
        if (g <= 1e-9) continue;
        // payback: seconds of the new income needed to earn the cost back
        const pay = Math.log10(cost) - (isFinite(fLog) ? fLog + Math.log10(Math.pow(10, Math.min(g, 300)) - 1) : -999);
        if (!best || pay < best.gain) best = { d, cost, gain: pay };
      }
      const rate = fLog + G; // log10 cash per second
      const cash = Math.pow(10, Math.min(cashLog, 300));
      const timeTo = (targetLog: number) => (cashLog >= targetLog ? 0 : !isFinite(rate) ? Infinity : Math.pow(10, Math.min(targetLog - rate, 300)) * (1 - Math.pow(10, cashLog - targetLog)));
      const tPrice = timeTo(pLog);
      if (best && Math.log10(best.cost) < pLog) {
        const tBuy = timeTo(Math.log10(best.cost));
        if (tBuy < tPrice) {
          lifeT += tBuy;
          const after = Math.log10(Math.max(1e-300, Math.pow(10, Math.min(rate, 300)) * tBuy + cash - best.cost));
          cashLog = isFinite(after) ? after : 0;
          if (cashLog > 300) cashLog = Math.log10(Math.max(1, Math.pow(10, rate) * tBuy));
          owned.set(best.d.id, (owned.get(best.d.id) ?? 0) + 1);
          fLog = factoryLog(owned, grid, cap);
          continue;
        }
      }
      lifeT += tPrice;
      cashLog = Math.max(cashLog, pLog);
      break;
    }
    // a little extra time lets the cash overshoot so a few lives get skipped
    const overshoot = Math.min(lifeT * 0.25, 20);
    cashLog = Math.max(cashLog, Math.log10(Math.pow(10, Math.min(fLog + G, 300)) * overshoot + 1e-300), pLog);
    t += lifeT + overshoot;
    if (!isFinite(lifeT) || lifeT > end) { log.push(`stuck at life ${life}`); break; }
    const gained = livesFor(cashLog, life, mode, lv);
    if (opts.verbose && rebirths % 25 === 0) log.push(`\n  L${life} t=${(t/60).toFixed(1)}m lifeT=${lifeT.toFixed(0)}s f=${fLog.toFixed(1)} G=${G.toFixed(1)} p=${pLog.toFixed(1)} +${gained}`);
    life += Math.max(1, gained);
    rebirths++;
    mark("rebirth1");
    if (life >= 10) mark("life10");
    if (life >= 100) mark("life100");
    if (life >= 500) mark("life500");
    // rewards
    const rolls = 1 + lvl("bounty");
    const pool = REBORN_POOL.filter((d) => (d.lifeReq ?? 0) <= life);
    const luck = rewardLuck(mode, lv);
    const w = pool.map((d) => rewardWeight(d, life, luck));
    const tw = w.reduce((a, b) => a + b, 0);
    for (let k = 0; k < rolls; k++) { let x = r() * tw; for (let i = 0; i < pool.length; i++) { x -= w[i]; if (x <= 0) { kept.set(pool[i].id, (kept.get(pool[i].id) ?? 0) + 1); break; } } }
    // prestige: as soon as possible the first time, later when lives come slowly
    const g = prestigeGain(life);
    if (g > 0 && (prestiges === 0 || lifeT > 60 || life >= (ECON.prestigeLives * 50))) {
      pp += ppFor(g, life, mode, lv);
      prestiges += g;
      mark("prestige1");
      if (prestiges >= 10) mark("prestige10");
      if (prestiges >= 100) mark("prestige100");
      if (prestiges >= 500) mark("prestige500");
      spend("pp", () => pp, (n) => (pp -= n));
      life = headLife(lv);
      if (!lvl("a-keep")) kept = new Map();
      if (opts.stopAt === "prestige") break;
      const ag = ascGain(prestiges);
      if (ag > 0) {
        shards += shardsFor(ag, prestiges, lv);
        ascensions += ag;
        mark("ascension1");
        if (ascensions >= 10) mark("ascension10");
        spend("shards", () => shards, (n) => (shards -= n));
        prestiges = (lv["a-head"] ?? 0) * 25;
        pp = 0;
        for (const u of UPGRADES) if (u.cur === "pp") lv[u.id] = Math.floor(lvl(u.id) * lvl("a-memory") * 0.1);
        for (const d of ALL_ITEMS) if (d.source === "prestige") perm.delete(d.id);
        kept = new Map();
        life = 0;
        if (opts.stopAt === "ascension") break;
      }
    }
  }
  return { mode, marks, rebirths, prestiges, ascensions, log };
}
