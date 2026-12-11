// Codex sweeper actions: build it, add slots, speed it up, and run sweeps (by hand or on auto).
import { MINERALS, WORLD } from "../gen/catalog";
import { MUT_COUNT, MUTATIONS } from "./extras-data";
import { addShards, afterChange, bumpCol, derived, guard, mutIndex, store } from "./store";
import { BAY_COST, BLOCKS, BLOCK_SIZE, MAX_SLOTS, SLOT_COSTS, SPEED_COST, SPEED_MIN, WORLD_BASE, sweepMs, sweptArr, type SweepJob } from "./sweep-core";
import type { SaveData } from "./types";

/** Forms of a block you've already found yourself. */
export function blockFound(s: SaveData, m: number, b: number) {
  return b === 0 ? derived(s).rawPerMineral[m] : mutIndex(s).raw[m * MUT_COUNT + b - 1];
}
/** Shards to sweep a block. The more of it you've found yourself, the cheaper (down to a tenth). */
export function blockCost(s: SaveData, m: number, b: number, found = blockFound(s, m, b)) {
  const base = WORLD_BASE[WORLD] ?? WORLD_BASE[0];
  return Math.round(base * (b === 0 ? 1 : 2) * Math.max(0.1, 1 - found / BLOCK_SIZE));
}
/** Why a block can't be swept yet, or null if it can. */
export function blockLock(s: SaveData, m: number, b: number): string | null {
  if (!s.minerals[m]) return "Discover this mineral first.";
  if (b > 0 && !(s.x.mut[b - 1] > 0)) return `Find a ${MUTATIONS[b - 1].name} crystal in this mine first.`;
  return null;
}
const busy = (s: SaveData) => new Set(s.x.bay.slots.filter(Boolean).map((j) => j!.m * BLOCKS + j!.b));

export interface Candidate { m: number; b: number; cost: number; found: number }
/** Every block that can be swept now, cheapest first. */
export function candidates(s: SaveData): Candidate[] {
  const sw = sweptArr(s), inUse = busy(s), out: Candidate[] = [];
  const pm = derived(s).rawPerMineral, raw = mutIndex(s).raw;
  for (let m = 0; m < MINERALS.length; m++) {
    if (!s.minerals[m]) continue;
    for (let b = 0; b < BLOCKS; b++) {
      const k = m * BLOCKS + b;
      if (sw[k] || inUse.has(k)) continue;
      if (b > 0 && !(s.x.mut[b - 1] > 0)) continue;
      const found = b === 0 ? pm[m] : raw[m * MUT_COUNT + b - 1];
      out.push({ m, b, found, cost: blockCost(s, m, b, found) });
    }
  }
  return out.sort((a, b) => a.cost - b.cost || a.m - b.m || a.b - b.b);
}

export function buildBay(): string | null {
  if (!guard()) return null;
  const s = store.save;
  if (s.x.bay.open) return null;
  if (s.shards < BAY_COST) return "Not enough shards.";
  addShards(s, -BAY_COST, "sweeper");
  s.x.bay.open = true;
  store.emit();
  return null;
}
export function buySlot(): string | null {
  if (!guard()) return null;
  const s = store.save, n = s.x.bay.slots.length;
  if (n >= MAX_SLOTS) return null;
  const c = SLOT_COSTS[n];
  if (s.shards < c) return "Not enough shards.";
  addShards(s, -c, "sweeper");
  s.x.bay.slots.push(null);
  sweepTick(s, Date.now());
  store.emit();
  return null;
}
export function buySpeed(): string | null {
  if (!guard()) return null;
  const s = store.save, lv = s.x.bay.speed + 1;
  if (lv >= SPEED_MIN.length) return null;
  const c = SPEED_COST[lv];
  if (s.shards < c) return "Not enough shards.";
  addShards(s, -c, "sweeper");
  s.x.bay.speed = lv;
  store.emit();
  return null;
}
export function setAuto(on: boolean) {
  if (!guard()) return;
  store.save.x.bay.auto = on;
  sweepTick(store.save, Date.now());
  store.emit();
}
function begin(s: SaveData, slot: number, m: number, b: number, cost: number, at: number) {
  addShards(s, -cost, "sweeper");
  s.x.bay.spent += cost;
  s.x.bay.slots[slot] = { m, b, start: at, end: at + sweepMs(s.x.bay), cost };
}
/** Start a sweep by hand. */
export function startSweep(slot: number, m: number, b: number): string | null {
  if (!guard()) return null;
  const s = store.save, bay = s.x.bay;
  if (!bay.open || slot >= bay.slots.length || bay.slots[slot]) return null;
  if (sweptArr(s)[m * BLOCKS + b] || busy(s).has(m * BLOCKS + b)) return "Already charted.";
  const lock = blockLock(s, m, b);
  if (lock) return lock;
  const c = blockCost(s, m, b);
  if (s.shards < c) return "Not enough shards.";
  begin(s, slot, m, b, c, Date.now());
  store.emit();
  return null;
}
/** Stop a sweep early and get its shards back. */
export function cancelSweep(slot: number) {
  if (!guard()) return;
  const s = store.save, j = s.x.bay.slots[slot];
  if (!j) return;
  const c = j.cost ?? 0;
  s.shards += c; // straight refund: no shard bonus, not counted as earned
  s.x.bay.spent -= c;
  s.x.bay.slots[slot] = null;
  store.emit();
}

function finish(s: SaveData, j: SweepJob) {
  (s.x.swept[j.m] ??= []).push(j.b);
  s.x.bay.done++;
}
let idleSig = "";
/** Finish any sweeps that are done (including while you were away) and, on auto, keep the slots busy. */
export function sweepTick(s: SaveData, now: number) {
  const bay = s.x?.bay;
  if (!bay?.open || store.readOnly) return;
  let done = 0, queue: Candidate[] | null = null, qi = 0;
  const next = () => {
    if (!queue) { queue = candidates(s); qi = 0; }
    while (qi < queue.length) {
      const c = queue[qi++];
      if (sweptArr(s)[c.m * BLOCKS + c.b]) continue;
      if (s.shards < c.cost) return null; // cheapest first, so nothing further is affordable either
      return c;
    }
    return null;
  };
  for (let guardN = 0; guardN < 50_000; guardN++) {
    // earliest finished job, or an idle slot to fill on auto
    let si = -1;
    for (let i = 0; i < bay.slots.length; i++) {
      const j = bay.slots[i];
      if (j && j.end <= now && (si < 0 || j.end < bay.slots[si]!.end)) si = i;
    }
    if (si < 0) {
      if (!bay.auto) break;
      const idle = bay.slots.findIndex((j) => !j);
      if (idle < 0) break;
      // nothing was affordable last time and nothing has changed since: don't re-sort every second
      const sig = `${s.shards}|${s.counters.crystals}|${bay.done}|${Object.keys(s.minerals).length}`;
      if (sig === idleSig) break;
      const c = next();
      if (!c) { idleSig = sig; break; }
      begin(s, idle, c.m, c.b, c.cost, now);
      continue;
    }
    const j = bay.slots[si]!;
    finish(s, j);
    done++;
    bay.slots[si] = null;
    if (bay.auto) {
      const c = next();
      if (c) begin(s, si, c.m, c.b, c.cost, j.end);
    }
  }
  if (done) {
    bumpCol();
    afterChange(s);
    store.toast({ kind: "good", title: done === 1 ? "Sweep finished" : `${done} sweeps finished`, body: `${(done * BLOCK_SIZE).toLocaleString()} forms charted in the Codex.`, group: "sweep", groupTitle: "{n} sweeps finished" });
    store.emit();
  }
}
