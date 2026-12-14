// Actions for the two new worlds (Skyreach airships and bridges, Clockwork research) and the collections.
import { WORLD } from "../gen/catalog";
import { WORLDS } from "../gen/worlds";
import type { SaveData } from "./types";
import { addShards, addXp, guard, store } from "./store";
import { invalidateBonuses } from "./extras";
import {
  BRIDGES, COLLECTIONS, COLL_BY_KEY, INSIGHT, PARTS, RAR, RESEARCH_BY_ID, SHIP_MAX, SKY_SITES, VOYAGES,
  migrateRealm, mulOf, runeSlots, shipCost, type PartKey, type RealmState,
} from "./realms-data";

export const realmOf = (s: SaveData): RealmState => (s.realm = s.realm ? s.realm : migrateRealm(undefined));
const isOpenMine = (s: SaveData, w: number) => w === 0 || (s.opened ?? [0]).includes(w);
const bump = (r: RealmState) => { r.bv++; invalidateBonuses(); };

// ---------- collections ----------
function rollItem(key: string): number {
  const c = COLL_BY_KEY[key];
  const tot = c.items.reduce((a, it) => a + RAR[it.rar].w, 0);
  let x = Math.random() * tot;
  for (let i = 0; i < c.items.length; i++) { x -= RAR[c.items[i].rar].w; if (x <= 0) return i; }
  return 0;
}
/** Adds `n` items of a collection (or one specific item); returns the indexes found. */
export function giveCollectible(s: SaveData, key: string, n = 1, item?: number): number[] {
  const c = COLL_BY_KEY[key];
  if (!c) return [];
  const r = realmOf(s);
  const rec = (r.coll[key] ??= {});
  const out: number[] = [];
  for (let k = 0; k < n; k++) {
    const i = item ?? rollItem(key);
    const fresh = !rec[i];
    rec[i] = (rec[i] ?? 0) + 1;
    out.push(i);
    if (fresh) {
      r.collFirst[`${key}:${i}`] = Date.now();
      addInsight(s, INSIGHT.newCollectible);
      bump(r);
      store.toast({ kind: "good", title: `New ${c.one}: ${c.items[i].name}`, body: `${RAR[c.items[i].rar].name} · ${c.items[i].blurb}`, group: "coll", groupTitle: "{n} new collectibles" });
    }
  }
  return out;
}
/** Rolls a drop with an expected count (e.g. 0.02 per melt × 50 melts = 1). */
function maybeDrop(s: SaveData, key: string, expected: number) {
  const c = COLL_BY_KEY[key];
  if (c.mines && !c.mines.includes(WORLD)) return;
  let k = Math.floor(expected);
  if (Math.random() < expected - k) k++;
  if (k > 0) giveCollectible(s, key, Math.min(10, k));
}

// ---------- Insight ----------
export function addInsight(s: SaveData, n: number) {
  const r = realmOf(s);
  const v = n * mulOf(r, "insight");
  r.insight += v;
  r.insightEarned += v;
}

/** Called from store.progress for every tracked action: Insight and collection drops. */
export function realmProgress(s: SaveData, kind: string, n: number) {
  const realm = WORLDS[WORLD]?.realm ?? 0;
  switch (kind) {
    case "mine":
      maybeDrop(s, "fossils", 0.012);
      if (realm === 1) maybeDrop(s, "feathers", 0.015);
      if (realm === 2) maybeDrop(s, "clockwork", 0.012);
      break;
    case "forge":
      maybeDrop(s, "geodes", 0.006 * n);
      if (realm === 2) maybeDrop(s, "clockwork", 0.01 * n);
      break;
    case "variant":
      maybeDrop(s, "meteorites", 0.04 * n);
      break;
    case "new":
      addInsight(s, INSIGHT.newEntry * n);
      maybeDrop(s, "runes", (WORLD === 6 ? 0.02 : 0.004) * n);
      break;
    case "mineral":
      addInsight(s, INSIGHT.newMineral * n);
      break;
    case "melt":
      maybeDrop(s, "marbles", 0.02 * n);
      break;
  }
}

// ---------- runes ----------
export function toggleRune(i: number): string | null {
  if (!guard()) return null;
  const r = realmOf(store.save);
  if (!(r.coll.runes?.[i] ?? 0)) return "You haven't found that rune yet.";
  if (r.runes.includes(i)) r.runes = r.runes.filter((x) => x !== i);
  else {
    if (r.runes.length >= runeSlots(r)) return "All rune slots are full. Take one off first.";
    r.runes = [...r.runes, i];
  }
  bump(r);
  store.emit();
  return null;
}

// ---------- Skyreach: airships ----------
export const siteOpen = (s: SaveData, site: number) => isOpenMine(s, SKY_SITES[site].after);
export const voyageEnds = (sh: { len: number; at: number }) => sh.at + VOYAGES[sh.len].minutes * 60_000;
export function buyShip(): string | null {
  if (!guard()) return null;
  const s = store.save;
  const r = realmOf(s);
  if (r.ships.length >= SHIP_MAX) return null;
  const c = shipCost(r.ships.length);
  if (s.shards < c) return "Not enough shards.";
  addShards(s, -c, "airship");
  r.ships.push(null);
  store.emit();
  return null;
}
export function launchShip(slot: number, site: number, len: number): string | null {
  if (!guard()) return null;
  const s = store.save;
  const r = realmOf(s);
  if (slot >= r.ships.length || r.ships[slot]) return "That airship is busy.";
  if (!siteOpen(s, site)) return `Open ${WORLDS[SKY_SITES[site].after].name} first.`;
  r.ships[slot] = { site, len, at: Date.now() };
  store.emit();
  return null;
}
export interface VoyageLoot { parts: [PartKey, number][]; extra: { key: string; items: number[] } | null; shards: number }
export function claimShip(slot: number): VoyageLoot | null {
  if (!guard()) return null;
  const s = store.save;
  const r = realmOf(s);
  const sh = r.ships[slot];
  if (!sh || Date.now() < voyageEnds(sh)) return null;
  const site = SKY_SITES[sh.site];
  const v = VOYAGES[sh.len];
  const mul = v.mult * mulOf(r, "parts");
  const loot: VoyageLoot = { parts: [], extra: null, shards: 0 };
  for (const p of site.parts) {
    const n = Math.max(1, Math.round((6 + Math.random() * 5) * mul));
    r.parts[p] += n;
    r.partsEarned += n;
    loot.parts.push([p, n]);
  }
  if (site.extra) {
    const ex = Math.min(6, v.mult * (site.extra === "feathers" ? 0.45 : 0.25));
    let k = Math.floor(ex);
    if (Math.random() < ex - k) k++;
    if (k) {
      // feathers only drop inside Skyreach mines from mining, but voyages always bring them back
      const items: number[] = [];
      for (let i = 0; i < k; i++) items.push(...giveCollectible(s, site.extra, 1));
      loot.extra = { key: site.extra, items };
    }
  }
  loot.shards = Math.round(80 * v.mult * (1 + sh.site));
  addShards(s, loot.shards, "voyage");
  r.ships[slot] = null;
  r.voyages++;
  const sum = loot.parts.map(([p, n]) => `${n} ${PARTS.find((x) => x.key === p)!.name.toLowerCase()}`).join(", ") + (loot.extra ? `, ${loot.extra.items.length} ${COLL_BY_KEY[loot.extra.key].name.toLowerCase()}` : "");
  r.voyageLog.push([Date.now(), sh.site, sh.len, sum]);
  if (r.voyageLog.length > 60) r.voyageLog.splice(0, r.voyageLog.length - 60);
  addXp(s, 15 + sh.len * 25);
  store.dirty = true;
  store.emit();
  return loot;
}

// ---------- Skyreach: bridges ----------
export function bridgeBlock(s: SaveData, w: number): string | null {
  const b = BRIDGES[w];
  if (!b) return "No bridge goes there.";
  const r = realmOf(s);
  if (r.bridges.includes(w)) return null;
  if (!isOpenMine(s, w - 1)) return `Open ${WORLDS[w - 1].name} first.`;
  for (const [k, n] of Object.entries(b.cost) as [PartKey, number][]) if (r.parts[k] < n) return `Needs more ${PARTS.find((p) => p.key === k)!.name.toLowerCase()}.`;
  return null;
}
export function buildBridge(w: number): string | null {
  if (!guard()) return null;
  const s = store.save;
  const err = bridgeBlock(s, w);
  if (err) return err;
  const r = realmOf(s);
  if (!r.bridges.includes(w)) {
    for (const [k, n] of Object.entries(BRIDGES[w].cost) as [PartKey, number][]) r.parts[k] -= n;
    r.bridges = [...r.bridges, w];
  }
  s.opened = [...new Set([...(s.opened ?? [0]), w])].sort((a, b) => a - b);
  addXp(s, 500);
  store.toast({ kind: "rank", title: `${BRIDGES[w].name} built`, body: `${WORLDS[w].name} is open. Travel there from the mine menu.` });
  store.dirty = true;
  store.emit();
  return null;
}

// ---------- Clockwork: research ----------
export const researched = (s: SaveData, id: string) => realmOf(s).research.includes(id);
export function researchBlock(s: SaveData, id: string): string | null {
  const n = RESEARCH_BY_ID[id];
  if (!n) return "Unknown research.";
  const r = realmOf(s);
  if (r.research.includes(id)) return null;
  if (n.mineOpen !== undefined && !isOpenMine(s, n.mineOpen)) return `Open ${WORLDS[n.mineOpen].name} first.`;
  const miss = n.need.filter((x) => !r.research.includes(x));
  if (miss.length) return `Research ${miss.map((x) => RESEARCH_BY_ID[x].name).join(" and ")} first.`;
  if (r.insight < n.cost) return `Needs ${Math.ceil(n.cost - r.insight).toLocaleString()} more Insight.`;
  return null;
}
export function doResearch(id: string): string | null {
  if (!guard()) return null;
  const s = store.save;
  const err = researchBlock(s, id);
  if (err) return err;
  const r = realmOf(s);
  if (r.research.includes(id)) return null;
  const n = RESEARCH_BY_ID[id];
  r.insight -= n.cost;
  r.research = [...r.research, id];
  if (n.mine !== undefined) {
    s.opened = [...new Set([...(s.opened ?? [0]), n.mine])].sort((a, b) => a - b);
    store.toast({ kind: "rank", title: `${n.name} researched`, body: `${WORLDS[n.mine].name} is open. Travel there from the mine menu.` });
  } else store.toast({ kind: "good", title: `${n.name} researched`, body: n.blurb });
  addXp(s, 200 + Math.round(n.cost / 20));
  bump(r);
  store.dirty = true;
  store.emit();
  return null;
}

/** A starting grant of Insight from everything already discovered, given once. */
export function backfillInsight(s: SaveData, codexAll: number, mineralsAll: number) {
  const r = realmOf(s);
  if (r.insightEarned > 0) return;
  const v = Math.min(3000, Math.round(codexAll * 0.05 + mineralsAll * 2));
  r.insight += v;
  r.insightEarned += v;
}

export const collectionsSummary = (s: SaveData) => {
  const r = realmOf(s);
  return COLLECTIONS.map((c) => ({ c, unique: Object.keys(r.coll[c.key] ?? {}).length, count: Object.values(r.coll[c.key] ?? {}).reduce((a, b) => a + b, 0) }));
};
