// Actions for the collection layer: boosts, caches, the forge, the vault, daily rewards, the trader,
import { techRecycle, techWing } from "./tech";
// expeditions, the autopilot, sets, the variant index, the wishlist and the profile.
import { FRAMES, SEEDS, rollSeed } from "../gen/collect";
import { ensureCollect, giveSeed } from "./collect";
import { hash32, Rng } from "../gen/rng";
import { CODEX, CODEX_BY_ID, TIERS, VARIANTS, VARIANT_ENTRIES, type CodexEntry } from "../gen/catalog";
import { detectPlanets, detectTraits, getGalaxies, getPlanets, getSystems, type PlanetDef } from "../gen/universe";
import { dayKey } from "./economy";
import {
  CRATE_PRICE, CRATE_RANK, DAILY, EXPEDITIONS, FORGE_NEED, INDEX_STEPS, ITEM_BY_ID, SETS, XP,
  expeditionSlots, forgeCost, indexCount, indexReward, infuseCost, INFUSE_SHARDS, luckOf, rankOf, recycleValue, setProgress,
  rollVariant, THEMES, TITLES,
} from "./defs";
import {
  addCopy, addDust, addXp, checkAchievements, fragDrop, gearOf, guard, makeFind, nearestUnscanned, stagePending, store, sysKey,
  commitPending,
} from "./store";
import type { SaveData } from "./types";

const give = (s: SaveData, id: string, n = 1) => (s.items[id] = (s.items[id] ?? 0) + n);
const take = (s: SaveData, id: string, n = 1) => {
  if ((s.items[id] ?? 0) < n) return false;
  s.items[id] -= n;
  if (!s.items[id]) delete s.items[id];
  return true;
};
export const entryTier = (s: SaveData, cid: string) => s.specimens[cid]?.tier ?? CODEX_BY_ID[cid]?.tier ?? 0;

// ---------- boosts ----------
export function activateBoost(id: string): boolean {
  if (!guard()) return false;
  const s = store.save;
  const def = ITEM_BY_ID[id];
  if (!def || def.kind !== "boost" || !take(s, id)) return false;
  s.boosts[id] = (s.boosts[id] ?? 0) + (def.scans ?? 10);
  s.counters.boostsUsed++;
  store.toast({ kind: "good", title: `${def.name} active`, icon: def.icon, body: `${s.boosts[id]} scans left` });
  store.emit();
  return true;
}

// ---------- caches ----------
export interface Loot {
  kind: "dust" | "item" | "frag" | "copy";
  label: string;
  icon: string;
  tier: number;
  amount?: number;
  item?: string;
  cid?: string;
  variant?: number;
}
export function buyCrate(id: string): string | null {
  if (!guard()) return null;
  const s = store.save;
  const price = CRATE_PRICE[id];
  if (rankOf(s.xp).rank < CRATE_RANK[id]) return `Reach Charter Rank ${CRATE_RANK[id]} first.`;
  if (s.stardust < price) return "Not enough Stardust.";
  addDust(s, -price, `crate:${id}`);
  give(s, id);
  store.emit();
  return null;
}

export function openCrate(id: string): Loot[] | null {
  if (!guard()) return null;
  const s = store.save;
  if (!take(s, id)) return null;
  const lvl = id === "c_void" ? 2 : id === "c_deep" ? 1 : 0;
  const n = 3 + lvl;
  const r = new Rng(hash32(s.seed, "crate", s.counters.crates, Date.now()));
  const owned = CODEX.filter((e) => e.variants && s.found[e.id]);
  const out: Loot[] = [];
  for (let i = 0; i < n; i++) {
    const roll = r.next();
    const guaranteedCopy = i === n - 1 && owned.length > 0;
    if (guaranteedCopy || roll < 0.3) {
      if (!owned.length) {
        out.push(dustLoot(s, r, lvl));
        continue;
      }
      // copy of something you've found, with much better variant odds than scanning
      const e = r.pick(owned);
      const L = luckOf(s, null);
      L.all *= [6, 14, 30][lvl];
      const v = rollVariant(s.seed, `${e.id}:${s.counters.crates}:${i}:${Date.now()}`, L, entryTier(s, e.id));
      const was = ((s.vars[e.id] ?? 0) & (1 << v)) !== 0;
      addCopy(s, e.id, v);
      if (!was) addXp(s, XP.newVariant(v));
      out.push({ kind: "copy", label: `${VARIANTS[v].name === "Normal" ? "" : VARIANTS[v].name + " "}${e.name}${was ? "" : " · NEW"}`, icon: "g:ringed:#a8c8ff", tier: Math.max(entryTier(s, e.id), [0, 2, 3, 5, 3, 4, 5, 5][v]), cid: e.id, variant: v });
    } else if (roll < 0.55) {
      const pool = lvl === 0 ? ["b_lucky", "b_silver", "b_dust", "b_xp", "b_overclock"] : lvl === 1 ? ["b_lucky", "b_silver", "b_gold", "b_shiny", "b_overclock", "b_dust"] : ["b_gold", "b_rainbow", "b_shiny", "b_lucky", "b_overclock"];
      const it = r.pick(pool);
      give(s, it);
      out.push({ kind: "item", label: ITEM_BY_ID[it].name, icon: ITEM_BY_ID[it].icon, tier: 1 + lvl, item: it, amount: 1 });
    } else if (roll < 0.7) {
      const k = r.int(1, 2 + lvl * 2);
      give(s, "shard", k);
      out.push({ kind: "item", label: `${k} Shine Shard${k > 1 ? "s" : ""}`, icon: "g:fragment:#9ff3ff", tier: 1 + lvl, item: "shard", amount: k });
    } else if (roll < 0.85) {
      const t = Math.min(5, r.int(0, 2) + lvl);
      const k = r.int(1, 3);
      s.fragments[t] += k;
      out.push({ kind: "frag", label: `${k} ${TIERS[t].name} fragment${k > 1 ? "s" : ""}`, icon: "g:fragment", tier: t, amount: k });
    } else out.push(dustLoot(s, r, lvl));
  }
  // every cache also holds a seed, sometimes fertiliser or a card frame
  ensureCollect(s);
  const sd = rollSeed(r, 1 + lvl, lvl);
  const mutated = r.chance(0.03 * (lvl + 1));
  giveSeed(s, sd, mutated, 1);
  out.push({ kind: "item", label: `${mutated ? "Mutated " : ""}${SEEDS[sd].name}`, icon: `seed:${sd}`, tier: Math.min(5, SEEDS[sd].rarity), amount: 1 });
  if (r.chance(0.35)) { give(s, "fert"); out.push({ kind: "item", label: "Fertiliser", icon: "g:flask:#a8ff3a", tier: 1, item: "fert", amount: 1 }); }
  if (r.chance(0.12 + lvl * 0.12)) {
    const fr = FRAMES[Math.min(FRAMES.length - 1, 1 + r.int(0, 2 + lvl * 2))];
    s.col.frames[fr.id] = (s.col.frames[fr.id] ?? 0) + 1;
    out.push({ kind: "item", label: `${fr.name} card frame`, icon: "g:cards:#ff9fe0", tier: fr.rarity, amount: 1 });
  }
  s.counters.crates++;
  addXp(s, XP.crate * (lvl + 1));
  checkAchievements();
  store.emit();
  return out;
}
function dustLoot(s: SaveData, r: Rng, lvl: number): Loot {
  const amt = Math.round(r.range(80, 220) * [1, 4, 14][lvl]);
  addDust(s, amt, "crate");
  return { kind: "dust", label: `${amt.toLocaleString()} Stardust`, icon: "g:dust:#ffd28a", tier: lvl + (amt > 1000 ? 1 : 0), amount: amt };
}

// ---------- forge & vault ----------
export function canForge(s: SaveData, cid: string, from: number) {
  const to = (from & 3) + 1;
  if (to > 3) return { ok: false, need: 0, cost: 0, to: from };
  const need = FORGE_NEED[to];
  const cost = forgeCost(entryTier(s, cid), to);
  const have = s.inv[cid]?.[from] ?? 0;
  const rankOk = to < 3 || rankOf(s.xp).rank >= 8;
  return { ok: have >= need && s.stardust >= cost && rankOk, need, cost, have, to: (from & 4) + to, rankOk };
}
export function forge(cid: string, from: number, times = 1): number {
  if (!guard()) return 0;
  const s = store.save;
  let made = 0;
  for (let i = 0; i < times; i++) {
    const c = canForge(s, cid, from);
    if (!c.ok) break;
    s.inv[cid][from] -= c.need;
    addDust(s, -c.cost, "forge");
    const was = ((s.vars[cid] ?? 0) & (1 << c.to)) !== 0;
    addCopy(s, cid, c.to);
    if (!was) addXp(s, XP.newVariant(c.to) / 2);
    addXp(s, XP.forge(c.to));
    s.counters.forged++;
    made++;
  }
  if (made) {
    const to = (from & 4) + (from & 3) + 1;
    store.toast({ kind: "variant", title: `Forged ${made}× ${VARIANTS[to].name}`, body: CODEX_BY_ID[cid].name, variant: to });
    checkAchievements();
    store.emit();
  }
  return made;
}
export function canInfuse(s: SaveData, cid: string, v: number) {
  if (v >= 4) return { ok: false, shards: 0, cost: 0 };
  const shards = INFUSE_SHARDS[v & 3];
  const cost = infuseCost(entryTier(s, cid), v & 3);
  const have = s.inv[cid]?.[v] ?? 0;
  return { ok: have >= 1 && (s.items.shard ?? 0) >= shards && s.stardust >= cost, shards, cost, have };
}
export function infuse(cid: string, v: number): boolean {
  if (!guard()) return false;
  const s = store.save;
  const c = canInfuse(s, cid, v);
  if (!c.ok) return false;
  s.inv[cid][v]--;
  take(s, "shard", c.shards);
  addDust(s, -c.cost, "infuse");
  const was = ((s.vars[cid] ?? 0) & (1 << (v + 4))) !== 0;
  addCopy(s, cid, v + 4);
  if (!was) addXp(s, XP.newVariant(v + 4) / 2);
  s.counters.infused++;
  store.toast({ kind: "variant", title: `${VARIANTS[v + 4].name}!`, body: CODEX_BY_ID[cid].name, variant: v + 4 });
  checkAchievements();
  store.emit();
  return true;
}
export function recycle(cid: string, v: number, n: number): number {
  if (!guard()) return 0;
  const s = store.save;
  const inv = s.inv[cid];
  if (!inv) return 0;
  n = Math.min(n, inv[v]);
  if (n <= 0) return 0;
  inv[v] -= n;
  const tier = entryTier(s, cid);
  const d = Math.round(recycleValue(tier, v, s.up.cargo) * n * techRecycle(s));
  addDust(s, d, "recycle");
  let frags = 0;
  for (let i = 0; i < n; i++) if (fragDrop(tier, cid, s.counters.recycled + i)) frags++;
  s.fragments[tier] += frags;
  if (v >= 4) give(s, "shard", n * 2);
  s.counters.recycled += n;
  store.emit();
  return d;
}
/** Recycle every normal copy beyond `keep` across the vault. */
export function recycleExtras(keep: number): { copies: number; dust: number } {
  if (!guard()) return { copies: 0, dust: 0 };
  const s = store.save;
  let copies = 0, dust = 0;
  for (const [cid, inv] of Object.entries(s.inv)) {
    if (inv[0] > keep) {
      const n = inv[0] - keep;
      inv[0] = keep;
      const d = Math.round(recycleValue(entryTier(s, cid), 0, s.up.cargo) * n * techRecycle(s));
      dust += d;
      copies += n;
    }
  }
  if (copies) {
    addDust(s, dust, "recycle");
    s.counters.recycled += copies;
    store.toast({ kind: "good", title: `Recycled ${copies} copies`, body: `+${dust.toLocaleString()} Stardust` });
    store.emit();
  }
  return { copies, dust };
}

// ---------- daily ----------
export function dailyState(s: SaveData) {
  const today = dayKey();
  const y = new Date();
  y.setDate(y.getDate() - 1);
  const yesterday = dayKey(y);
  const claimable = s.daily.last !== today;
  const streak = claimable ? (s.daily.last === yesterday ? s.daily.streak + 1 : 1) : s.daily.streak;
  return { claimable, streak, idx: (streak - 1) % DAILY.length };
}
export function claimDaily(): boolean {
  if (!guard()) return false;
  const s = store.save;
  const st = dailyState(s);
  if (!st.claimable) return false;
  const rw = DAILY[st.idx];
  if (rw.dust) addDust(s, rw.dust, "daily");
  for (const [k, n] of Object.entries(rw.items ?? {})) give(s, k, n);
  s.daily = { last: dayKey(), streak: st.streak, total: s.daily.total + 1 };
  store.toast({ kind: "good", title: `Day ${st.streak} reward`, body: rw.label });
  checkAchievements();
  store.emit();
  return true;
}

// ---------- trader ----------
export interface Offer {
  i: number;
  kind: "item" | "copy" | "frag";
  label: string;
  icon: string;
  price: number;
  item?: string;
  amount?: number;
  cid?: string;
  variant?: number;
  tier: number;
}
export function traderOffers(s: SaveData): Offer[] {
  const day = dayKey();
  const r = new Rng(hash32(s.seed, "trader", day));
  const out: Offer[] = [];
  const boostPool = ["b_lucky", "b_silver", "b_gold", "b_shiny", "b_overclock", "b_dust", "b_xp", "b_rainbow"];
  for (let i = 0; i < 2; i++) {
    const it = r.pick(boostPool);
    out.push({ i: out.length, kind: "item", label: ITEM_BY_ID[it].name, icon: ITEM_BY_ID[it].icon, price: it === "b_rainbow" ? 1400 : it === "b_gold" || it === "b_shiny" ? 700 : 380, item: it, amount: 1, tier: it === "b_rainbow" ? 4 : 2 });
  }
  out.push({ i: out.length, kind: "item", label: "3 Shine Shards", icon: "g:fragment:#9ff3ff", price: 650, item: "shard", amount: 3, tier: 2 });
  out.push({ i: out.length, kind: "item", label: "Signal Cache", icon: "g:crate:#5fd39a", price: 240, item: "c_basic", amount: 1, tier: 1 });
  const owned = CODEX.filter((e) => e.variants && s.found[e.id]);
  const pool = owned.length >= 3 ? owned : CODEX.filter((e) => e.variants && e.tier <= 1);
  for (let i = 0; i < 2; i++) {
    const e = r.pick(pool);
    const v = r.chance(0.18) ? 2 : 1;
    out.push({ i: out.length, kind: "copy", label: `${VARIANTS[v].name} ${e.name}`, icon: "g:ringed:#a8c8ff", price: Math.round((v === 2 ? 1500 : 350) * (1 + e.tier * 0.7)), cid: e.id, variant: v, tier: v === 2 ? 4 : 2 });
  }
  const t = r.int(1, 3);
  out.push({ i: out.length, kind: "frag", label: `3 ${TIERS[t].name} fragments`, icon: "g:fragment", price: [0, 150, 320, 700][t], amount: 3, tier: t });
  return out;
}
export function buyOffer(i: number): string | null {
  if (!guard()) return null;
  const s = store.save;
  if (s.trader.day !== dayKey()) s.trader = { day: dayKey(), bought: [] };
  if (s.trader.bought.includes(i)) return "Already bought today.";
  const o = traderOffers(s)[i];
  if (!o) return null;
  if (s.stardust < o.price) return "Not enough Stardust.";
  addDust(s, -o.price, "trader");
  if (o.kind === "item") give(s, o.item!, o.amount);
  if (o.kind === "frag") s.fragments[o.tier] += o.amount!;
  if (o.kind === "copy") addCopy(s, o.cid!, o.variant!);
  s.trader.bought.push(i);
  s.counters.traderBuys++;
  store.toast({ kind: "good", title: "Purchased", body: o.label });
  checkAchievements();
  store.emit();
  return null;
}

// ---------- expeditions ----------
export function startExpedition(g: number, dur: number): string | null {
  if (!guard()) return null;
  const s = store.save;
  const slots = expeditionSlots(rankOf(s.xp).rank);
  if (s.expeditions.length >= slots) return slots === 0 ? "Expeditions open at Charter Rank 3." : "All expedition slots are busy.";
  if (!s.unlocked.includes(g)) return "Unlock that galaxy first.";
  const now = Date.now();
  s.expeditions.push({ id: ++s.counters.scanId, g, start: now, end: now + EXPEDITIONS[dur].ms, dur });
  store.toast({ kind: "info", title: "Expedition launched", body: `${EXPEDITIONS[dur].name} to ${getGalaxies(s.seed)[g].name} · back in ${EXPEDITIONS[dur].label}` });
  store.emit();
  return null;
}
export function recallExpedition(id: number) {
  const s = store.save;
  s.expeditions = s.expeditions.filter((e) => e.id !== id);
  store.emit();
}
/** Turn a finished expedition into a pending scan the player reveals like any other. */
export function claimExpedition(id: number): boolean {
  if (!guard()) return false;
  const s = store.save;
  const ex = s.expeditions.find((e) => e.id === id);
  if (!ex || ex.end > Date.now() || s.pending) return false;
  const gal = getGalaxies(s.seed)[ex.g];
  const systems = getSystems(s.seed, gal);
  const r = new Rng(hash32(s.seed, "exped", ex.id));
  const gear = gearOf(s);
  const L = luckOf(s, ex.g, ex.end);
  const want = EXPEDITIONS[ex.dur].finds;
  const picked: PlanetDef[] = [];
  const seen = new Set<string>();
  for (let k = 0; k < want * 30 && picked.length < want; k++) {
    const sys = systems[r.int(0, systems.length - 1)];
    const ps = detectPlanets(getPlanets(s.seed, sys), gear);
    if (!ps.length) continue;
    const p = r.pick(ps);
    if (seen.has(p.id)) continue;
    seen.add(p.id);
    picked.push(p);
  }
  const finds = picked.map((p) => {
    const q = r.range(0.25, 0.6);
    return makeFind(s, p, q, detectTraits(p, gear, q), L);
  });
  s.expeditions = s.expeditions.filter((e) => e.id !== id);
  s.counters.expeditions++;
  addXp(s, 15 * (ex.dur + 1));
  stagePending(finds, [], { mode: 4 });
  return true;
}

// ---------- autopilot ----------
export const autopilotInterval = (lvl: number) => [0, 30, 18, 10][lvl] * 1000;
export function autopilotStep(): { name: string; finds: number; best: number; dust: number } | null {
  const s = store.save;
  if (store.readOnly || s.pending || !s.up.autopilot) return null;
  const gal = getGalaxies(s.seed)[s.galaxy];
  const systems = getSystems(s.seed, gal);
  const anchor = systems[Math.min(systems.length - 1, (s.counters.autoScans * 7) % systems.length)];
  const target = (!s.scanned[sysKey(anchor.g, anchor.s)] ? anchor : nearestUnscanned(s, anchor, 1)[0]) ?? null;
  if (!target) return null;
  const finds = detectPlanets(getPlanets(s.seed, target), gearOf(s)).map((p) => makeFind(s, p, 0.4, detectTraits(p, gearOf(s), 0.4), luckOf(s, target.g)));
  // Autopilot wing: extra drones chart more systems each tick
  const more = techWing(s) ? nearestUnscanned(s, target, techWing(s)) : [];
  for (const sys of more) for (const p of detectPlanets(getPlanets(s.seed, sys), gearOf(s))) finds.push(makeFind(s, p, 0.4, detectTraits(p, gearOf(s), 0.4), luckOf(s, sys.g)));
  const pend = stagePending(finds, [{ g: target.g, s: target.s }, ...more.map((x) => ({ g: x.g, s: x.s }))], { mode: 5 });
  const best = pend.finds.reduce((b, f) => Math.max(b, f.tier), -1);
  const res = commitPending();
  s.counters.autoScans++;
  return { name: target.name, finds: pend.finds.length, best, dust: res.dust };
}

// ---------- sets & index ----------
export function claimSet(id: string): boolean {
  if (!guard()) return false;
  const s = store.save;
  const set = SETS.find((x) => x.id === id);
  if (!set || s.sets[id] || setProgress(s, set) < set.need) return false;
  s.sets[id] = Date.now();
  addDust(s, set.reward.dust, "set");
  for (const [k, n] of Object.entries(set.reward.items ?? {})) give(s, k, n);
  addXp(s, XP.set);
  store.toast({ kind: "good", title: `Set complete: ${set.name}`, icon: set.icon, body: `+${set.reward.dust} Stardust${set.reward.items ? " and items" : ""}` });
  checkAchievements();
  store.emit();
  return true;
}
export function claimIndex(v: number, step: number): boolean {
  if (!guard()) return false;
  const s = store.save;
  const key = `${v}:${step}`;
  if (s.index[key] || indexCount(s, v) < INDEX_STEPS[step]) return false;
  s.index[key] = Date.now();
  const rw = indexReward(v, step);
  addDust(s, rw.dust, "index");
  give(s, "shard", rw.shards);
  store.toast({ kind: "variant", title: `${VARIANTS[v].name} Index · ${INDEX_STEPS[step]}`, body: `+${rw.dust} Stardust · ${rw.shards} Shine Shards · +2% luck forever`, variant: v });
  store.emit();
  return true;
}
// the nav badges ask for this on every refresh; it walks the whole codex, so reuse the last answer until game data changes
let ccMemo: { s: SaveData; rev: number; v: { sets: number; index: number } } | null = null;
export function claimableCounts(s: SaveData) {
  if (ccMemo && ccMemo.s === s && ccMemo.rev === store.dataRev) return ccMemo.v;
  const v = claimableCountsRaw(s);
  ccMemo = { s, rev: store.dataRev, v };
  return v;
}
function claimableCountsRaw(s: SaveData) {
  const sets = SETS.filter((x) => !s.sets[x.id] && setProgress(s, x) >= x.need).length;
  let index = 0;
  for (let v = 1; v < 8; v++) {
    const n = indexCount(s, v);
    INDEX_STEPS.forEach((st, i) => !s.index[`${v}:${i}`] && n >= st && index++);
  }
  return { sets, index };
}

// ---------- wishlist / profile ----------
export function toggleWish(cid: string) {
  const s = store.save;
  if (s.wish.includes(cid)) s.wish = s.wish.filter((x) => x !== cid);
  else {
    if (s.wish.length >= 6) {
      store.toast({ kind: "warn", title: "Wishlist is full", body: "Remove an entry first (six at most)." });
      return;
    }
    s.wish = [...s.wish, cid];
  }
  store.emit();
}
export function toggleShowcase(key: string) {
  const s = store.save;
  if (s.showcase.includes(key)) s.showcase = s.showcase.filter((x) => x !== key);
  else {
    if (s.showcase.length >= 6) {
      store.toast({ kind: "warn", title: "Showcase is full", body: "Remove one first (six at most)." });
      return;
    }
    s.showcase = [...s.showcase, key];
  }
  store.emit();
}
export function setProfile(patch: { title?: string; theme?: string; name?: string }) {
  const s = store.save;
  const rank = rankOf(s.xp).rank;
  if (patch.title && (TITLES.find((t) => t.id === patch.title)?.rank ?? 999) <= rank) s.title = patch.title;
  if (patch.theme && (THEMES.find((t) => t.id === patch.theme)?.rank ?? 999) <= rank) s.theme = patch.theme;
  if (patch.name !== undefined) s.name = patch.name.slice(0, 32) || "Survey Ship";
  store.emit();
}

/** Collection score: every variant of every entry is worth points by rarity. */
export function collectionScore(s: SaveData): number {
  let n = 0;
  for (const e of CODEX) {
    if (!s.found[e.id]) continue;
    n += 10 * (e.tier + 1);
    const m = s.vars[e.id] ?? 0;
    for (let v = 1; v < 8; v++) if (m & (1 << v)) n += [0, 30, 100, 400, 120, 360, 1200, 4800][v] * (e.tier + 1);
  }
  return n;
}

// ---------- universe census (how many of each entry exist) ----------
export interface Census {
  planets: number;
  systems: number;
  by: Record<string, number>;
}
const censusCache = new Map<number, Promise<Census>>();
export function universeCensus(seed: number): Promise<Census> {
  let hit = censusCache.get(seed);
  if (hit) return hit;
  hit = new Promise((resolve) => {
    const gals = getGalaxies(seed);
    const c: Census = { planets: 0, systems: 0, by: {} };
    let gi = 0;
    const step = () => {
      const t0 = performance.now();
      while (gi < gals.length && performance.now() - t0 < 12) {
        for (const sys of getSystems(seed, gals[gi])) {
          c.systems++;
          c.by[`star.${sys.star}`] = (c.by[`star.${sys.star}`] ?? 0) + 1;
          for (const p of getPlanets(seed, sys)) {
            c.planets++;
            c.by[p.codexId] = (c.by[p.codexId] ?? 0) + 1;
            if (p.colossal) c.by[`colossal.${p.archetype}`] = (c.by[`colossal.${p.archetype}`] ?? 0) + 1;
            for (const t of p.traits) if (t.id && CODEX_BY_ID[`anom.${t.id}`]) c.by[`anom.${t.id}`] = (c.by[`anom.${t.id}`] ?? 0) + 1;
          }
        }
        gi++;
      }
      if (gi < gals.length) setTimeout(step, 0);
      else resolve(c);
    };
    setTimeout(step, 0);
  });
  censusCache.set(seed, hit);
  return hit;
}
export const variantEntries = (): CodexEntry[] => VARIANT_ENTRIES;
