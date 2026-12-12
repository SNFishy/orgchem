// Moving between the four mines. Shards, rank, items, potions, upgrades and settings travel with you;
// everything tied to a mine's own catalogue (ores, drills, Codex, seeds, mutations, goals, stats) stays in that mine.
import { WORLD } from "../gen/catalog";
import { WORLDS, WORLD_KEY } from "../gen/worlds";
import type { SaveData } from "./types";
import { derived, mutatedCount, newSave, store } from "./store";

import { rankOf } from "./defs";
import { saveNow } from "./persist";
import { BRIDGES, RESEARCH } from "./realms-data";

const SHARED_TOP = new Set([
  "v", "slot", "name", "seed", "created", "updated", "playMs", "shards", "xp", "rankPaid", "title", "items", "boosts", "up",
  "daily", "ach", "settings", "tutorial", "halls", "world", "worlds", "opened", "realm",
]);
const SHARED_X = new Set(["potions", "brewed", "drunk", "look", "bossWins"]);

/** The per-mine part of a save. */
export function stashOf(s: SaveData): Partial<SaveData> {
  const o: Record<string, unknown> = {};
  for (const k of Object.keys(s)) if (!SHARED_TOP.has(k) && k !== "x") o[k] = (s as unknown as Record<string, unknown>)[k];
  const x: Record<string, unknown> = {};
  for (const k of Object.keys(s.x)) if (!SHARED_X.has(k)) x[k] = (s.x as unknown as Record<string, unknown>)[k];
  o.x = x;
  return JSON.parse(JSON.stringify(o)) as Partial<SaveData>;
}

export const openedOf = (s: SaveData) => s.opened ?? [0];
export const isOpen = (s: SaveData, w: number) => w === 0 || openedOf(s).includes(w);
/** Why a mine can't be opened yet, or null if it can. */
export function openBlock(s: SaveData, w: number): string | null {
  const m = WORLDS[w];
  if (isOpen(s, w)) return null;
  if (w > 1 && !isOpen(s, w - 1)) return `Open ${WORLDS[w - 1].name} first.`;
  if (m.realm === 1) return `Build the ${BRIDGES[w]?.name ?? "bridge"} in Worlds.`;
  if (m.realm === 2) return `Research ${RESEARCH.find((n) => n.mine === w)?.name ?? "the way down"} in Worlds.`;
  if (rankOf(s.xp).rank < m.rank) return `Reach rank ${m.rank}.`;
  if (s.shards < m.cost) return `Needs ${m.cost.toLocaleString()} shards.`;
  return null;
}
export function openWorld(w: number): boolean {
  const s = store.save;
  if (openBlock(s, w) || WORLDS[w].realm !== 0) return false;
  s.shards -= WORLDS[w].cost;
  s.counters.shardsSpent += WORLDS[w].cost;
  s.opened = [...openedOf(s), w].sort((a, b) => a - b);
  store.emit();
  return true;
}

/** Saves this mine's progress, brings in the other mine's, and reloads the page into it. */
export async function switchWorld(w: number) {
  const s = store.save;
  if (w === (s.world ?? 0) || !isOpen(s, w)) return;
  const cur = s.world ?? 0;
  const worlds = { ...(s.worlds ?? {}) };
  worlds[cur] = stashOf(s);
  const fresh = stashOf(newSave(s.slot, s.name));
  const target = worlds[w] ?? {};
  delete worlds[w];
  const sx = s.x as unknown as Record<string, unknown>;
  const keepX = Object.fromEntries([...SHARED_X].map((k) => [k, sx[k]]));
  Object.assign(s, fresh, target);
  s.x = { ...(fresh.x as object), ...((target.x ?? {}) as object), ...keepX } as unknown as SaveData["x"];
  if (!target.lastTick) s.lastTick = Date.now();
  s.worlds = worlds;
  s.world = w;
  store.dirty = true;
  await saveNow();
  try { localStorage.setItem(WORLD_KEY, String(w)); } catch { /* ignore */ }
  location.reload();
}

/** A short summary of each mine for the All mines view. */
export interface MineSummary { world: number; open: boolean; codex: number; /** normal crystals plus mutated forms */ forms: number; minerals: number; crystals: number; forges: number; mutations: number; seeds: number; ore: number; layers: number }
// other mines don't change while you're away from them, so their Codex counts are worked out once
const otherForms = new WeakMap<object, number>();
function formsOf(d: Partial<SaveData> | undefined, x: Partial<SaveData["x"]>): number {
  if (!d) return 0;
  let n = otherForms.get(d);
  if (n === undefined) {
    n = 0;
    for (const k in d.own ?? {}) if (d.own![+k]) n++;
    for (const k in x.mf ?? {}) n += new Set(x.mf![+k].map((c) => Math.floor(c / 8))).size;
    otherForms.set(d, n);
  }
  return n;
}
export function mineSummaries(s: SaveData): MineSummary[] {
  return WORLDS.map((m) => {
    const d = (m.id === WORLD ? s : s.worlds?.[m.id]) as Partial<SaveData> | undefined;
    const x = (d?.x ?? {}) as Partial<SaveData["x"]>;
    return {
      world: m.id, open: isOpen(s, m.id),
      codex: m.id === WORLD ? derived(s).codex : Object.keys(d?.own ?? {}).length, forms: m.id === WORLD ? derived(s).codex + mutatedCount(s) : formsOf(d, x), minerals: Object.keys(d?.minerals ?? {}).length,
      crystals: d?.counters?.crystals ?? 0, forges: d?.counters?.forges ?? 0,
      mutations: Object.keys(x.mut ?? {}).length, seeds: Object.keys(x.seedFirst ?? {}).length,
      ore: (d?.oreMined ?? []).reduce((a, b) => a + b, 0), layers: d?.layers ?? (isOpen(s, m.id) ? 1 : 0),
    };
  });
}
