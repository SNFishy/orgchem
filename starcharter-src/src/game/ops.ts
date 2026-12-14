// Actions for the frontier operations (see opscore.ts for the rules and numbers).
import { store, guard, addDust, addXp, checkAchievements, codexCount } from "./store";
import { rankOf } from "./defs";
import { CODEX_BY_ID, type ArchetypeId } from "../gen/catalog";
import { getGalaxies, getPlanet } from "../gen/universe";
import { ING_BY_ID, addMat, ensurePot, type IngId } from "./potions";
import { dayKey, weekKey } from "./economy";
import { REALM } from "../gen/realms";
import type { SaveData } from "./types";
import { TECH_BY_ID, setTech, techState, type TechId } from "./tech";
import {
  ARCH_MAT, CARDS_PER_PACK, CREW_ACTIVE, CREW_MAX, CREW_RARITY, FINISHES, GATE_KINDS, LOOK_SLOTS, OUTPOST_LEVELS, PACKS, RIVAL_PRIZES, ROLES,
  SKY_BY_ID, TERRA_BY_ID, WORM_COST, WORM_MAX, WORM_START_POT, buildCost, cardsOwned, crewBonus, crewLevel, crewXpFor, ensureFleet, ensureOps,
  engOf, opsHooks, outpostPending, outpostSlots, recruitsFor, rivalScore, rivalsFor, rollFinish, skyEvents, skyReward, skyWindow, terraCost, terraHours,
  terraReward, trainCost, upgradeOutpostCost, weekStart, wormGates, wormRoll, type LookCtx, type LookSlot, type SkyEvent,
} from "./opscore";
import { FRAMES } from "../gen/collect";

const mats = (s: SaveData) => ensurePot(s).mats;
function hasMats(s: SaveData, need: Partial<Record<IngId, number>>) {
  const m = mats(s);
  return Object.entries(need).every(([k, n]) => (m[k as IngId] ?? 0) >= (n ?? 0));
}
function payMats(s: SaveData, need: Partial<Record<IngId, number>>) {
  const m = mats(s);
  for (const [k, n] of Object.entries(need)) m[k as IngId] = (m[k as IngId] ?? 0) - (n ?? 0);
}
const matText = (need: Partial<Record<IngId, number>>) => Object.entries(need).map(([k, n]) => `${n} ${ING_BY_ID[k as IngId].name}`).join(", ");
function pay(s: SaveData, dust: number, src: string, need: Partial<Record<IngId, number>> = {}): boolean {
  if (s.stardust < dust) { store.toast({ kind: "warn", title: "Not enough Stardust", body: `Needs ${dust.toLocaleString()} Stardust` }); return false; }
  if (!hasMats(s, need)) { store.toast({ kind: "warn", title: "Missing materials", body: `Needs ${matText(need)}` }); return false; }
  addDust(s, -dust, src);
  payMats(s, need);
  return true;
}
const done = () => { checkAchievements(); store.emit(); };
const rank = (s: SaveData) => rankOf(s.xp).rank;

// ---------------------------------------------------------------- outposts
/** Worlds you own (one per codex entry) that could take an outpost. */
export function outpostCandidates(s: SaveData) {
  const o = ensureOps(s);
  const used = new Set(o.outposts.map((x) => x.pid));
  const out: { pid: string; cid: string; tier: number; arch: ArchetypeId }[] = [];
  for (const [cid, sp] of Object.entries(s.specimens)) {
    const e = CODEX_BY_ID[cid];
    if (!e || (e.chapter !== "planets" && e.chapter !== "colossal") || used.has(sp.pid)) continue;
    const p = getPlanet(s.seed, sp.pid);
    if (!p) continue;
    out.push({ pid: sp.pid, cid, tier: sp.tier, arch: p.archetype });
  }
  return out.sort((a, b) => b.tier - a.tier);
}
export function buildOutpost(pid: string) {
  if (!guard()) return;
  const s = store.save;
  const o = ensureOps(s);
  if (o.outposts.length >= outpostSlots(rank(s))) { store.toast({ kind: "warn", title: "No free outpost slots", body: "You get another slot every 8 ranks" }); return; }
  const c = outpostCandidates(s).find((x) => x.pid === pid);
  if (!c) return;
  if (!pay(s, buildCost(o.outposts.length), "build")) return;
  const now = Date.now();
  o.outposts.push({ id: o.nextOutpost++, pid, arch: c.arch, tier: c.tier, lvl: 0, last: now, built: now, made: 0 });
  const p = getPlanet(s.seed, pid);
  store.toast({ kind: "good", title: "Outpost built", body: `${p?.name ?? "A world"} is sending home Stardust`, icon: "g:rocket" });
  done();
}
function collectOne(s: SaveData, id: number, now: number): { dust: number; mat: number; matId: IngId } | null {
  const o = ensureOps(s);
  const op = o.outposts.find((x) => x.id === id);
  if (!op) return null;
  const r = outpostPending(op, engOf(s), now);
  if (r.dust <= 0 && r.mat <= 0) return null;
  op.last = now;
  op.made += r.dust;
  o.collected += r.dust;
  addDust(s, r.dust, "outpost");
  if (r.mat) addMat(s, ARCH_MAT[op.arch], r.mat);
  return { dust: r.dust, mat: r.mat, matId: ARCH_MAT[op.arch] };
}
export function collectOutposts(id?: number) {
  if (!guard()) return;
  const s = store.save;
  const now = Date.now();
  let dust = 0;
  const got: Partial<Record<IngId, number>> = {};
  for (const op of ensureOps(s).outposts) {
    if (id !== undefined && op.id !== id) continue;
    const r = collectOne(s, op.id, now);
    if (!r) continue;
    dust += r.dust;
    if (r.mat) got[r.matId] = (got[r.matId] ?? 0) + r.mat;
  }
  if (!dust) { store.toast({ kind: "info", title: "Nothing to collect yet", body: "Outposts fill up over 12 hours" }); return; }
  store.toast({ kind: "good", title: `+${dust.toLocaleString()} Stardust from outposts`, body: Object.keys(got).length ? `Also ${matText(got)}` : undefined, icon: "g:rocket" });
  done();
}
export function upgradeOutpost(id: number) {
  if (!guard()) return;
  const s = store.save;
  const op = ensureOps(s).outposts.find((x) => x.id === id);
  if (!op) return;
  const c = upgradeOutpostCost(op);
  if (!c) return;
  collectOne(s, id, Date.now());
  if (!pay(s, c.dust, "build", c.mats)) return;
  op.lvl++;
  store.toast({ kind: "good", title: `Grew into a ${OUTPOST_LEVELS[op.lvl].name}`, body: `${getPlanet(s.seed, op.pid)?.name ?? "Your world"} now makes ${OUTPOST_LEVELS[op.lvl].rate}× as much`, icon: "g:globe" });
  done();
}
export function abandonOutpost(id: number) {
  if (!guard()) return;
  const s = store.save;
  const o = ensureOps(s);
  collectOne(s, id, Date.now());
  o.outposts = o.outposts.filter((x) => x.id !== id);
  done();
}

// ---------------------------------------------------------------- terraforming
export function terraCandidates(s: SaveData, from: ArchetypeId) {
  const o = ensureOps(s);
  return outpostCandidates(s).concat(o.outposts.map((x) => ({ pid: x.pid, cid: "", tier: x.tier, arch: x.arch })))
    .filter((c) => (o.terra.worlds[c.pid] ?? c.arch) === from);
}
export function startTerraform(pathId: string, pid: string) {
  if (!guard()) return;
  const s = store.save;
  const o = ensureOps(s);
  const p = TERRA_BY_ID[pathId];
  if (!p || o.terra.job) return;
  const c = terraCost(p);
  if (!pay(s, c.dust, "terraform", c.mats)) return;
  const now = Date.now();
  o.terra.job = { pid, path: pathId, start: now, end: now + Math.round(terraHours(p, crewBonus(s, "engineer")) * 3600_000) };
  store.toast({ kind: "good", title: "Terraforming started", body: `${getPlanet(s.seed, pid)?.name ?? "Your world"} will be ready in ${terraHours(p, crewBonus(s, "engineer")).toFixed(1)} h`, icon: "g:globe" });
  done();
}
export function finishTerraform() {
  if (!guard()) return;
  const s = store.save;
  const o = ensureOps(s);
  const j = o.terra.job;
  if (!j || j.end > Date.now()) return;
  const p = TERRA_BY_ID[j.path];
  const first = !o.terra.done[p.id];
  o.terra.done[p.id] = (o.terra.done[p.id] ?? 0) + 1;
  o.terra.worlds[j.pid] = p.to;
  const op = o.outposts.find((x) => x.pid === j.pid);
  if (op) op.arch = p.to;
  o.terra.job = null;
  const r = terraReward(p, first);
  addDust(s, r, "terraform");
  addXp(s, first ? 120 * p.hours : 30 * p.hours);
  store.toast({ kind: "good", title: first ? "New terraform path done" : "Terraform done", body: `+${r} Stardust${first ? " · path added to your collection" : ""}`, icon: "g:leaf" });
  done();
}
export function cancelTerraform() {
  if (!guard()) return;
  const o = ensureOps(store.save);
  o.terra.job = null;
  done();
}

// ---------------------------------------------------------------- wormhole runs
export function startWormRun(free: boolean) {
  if (!guard()) return;
  const s = store.save;
  const f = ensureFleet(s);
  if (f.worm.run) return;
  if (free) {
    if (f.worm.freeDay === dayKey()) return;
    f.worm.freeDay = dayKey();
  } else if (!pay(s, WORM_COST, "wormhole")) return;
  const seed = (Date.now() ^ (Math.random() * 1e9)) >>> 0;
  f.worm.run = { depth: 0, pot: WORM_START_POT, mats: {}, gates: wormGates(seed, 0, crewBonus(s, "navigator")), start: Date.now(), seed, log: ["You dive into the wormhole. Three gates shimmer ahead."] };
  f.worm.runs++;
  done();
}
function endRun(s: SaveData, lost: boolean) {
  const f = ensureFleet(s);
  const run = f.worm.run!;
  const wk = weekKey();
  if (f.worm.week !== wk) { f.worm.week = wk; f.worm.weekBest = 0; }
  const cleared = !lost && run.depth >= WORM_MAX;
  const haul = lost ? 0 : run.pot * (cleared ? 2 : 1);
  if (!lost) {
    addDust(s, haul, "wormhole");
    for (const [k, n] of Object.entries(run.mats)) addMat(s, k as IngId, n ?? 0);
    f.worm.banked += haul;
    f.worm.bestHaul = Math.max(f.worm.bestHaul, haul);
    f.worm.weekBest = Math.max(f.worm.weekBest, haul);
    if (cleared) f.worm.relics++;
  }
  f.worm.bestDepth = Math.max(f.worm.bestDepth, run.depth);
  f.worm.history.unshift({ at: Date.now(), depth: run.depth, dust: lost ? run.pot : haul, lost });
  f.worm.history.length = Math.min(f.worm.history.length, 30);
  f.worm.run = null;
  return { haul, cleared };
}
/** Jump through gate k. Returns what happened so the page can show it. */
export function wormJump(k: number): { ok: boolean; cleared?: boolean; haul?: number; lostPot?: number } | null {
  if (!guard()) return null;
  const s = store.save;
  const f = ensureFleet(s);
  const run = f.worm.run;
  if (!run) return null;
  const g = run.gates[k];
  const roll = wormRoll(run, k);
  if (roll < g.risk) {
    const lostPot = run.pot;
    run.log.unshift(`The ${GATE_KINDS[k].name.toLowerCase()} collapsed at depth ${run.depth + 1}. The haul is lost.`);
    endRun(s, true);
    store.toast({ kind: "warn", title: "The gate collapsed", body: `Lost ${lostPot.toLocaleString()} Stardust at depth ${run.depth + 1}`, icon: "g:hole" });
    done();
    return { ok: false, lostPot };
  }
  run.depth++;
  run.pot = Math.round(run.pot * g.mult + 20 * run.depth);
  if (g.loot) run.mats[g.loot] = (run.mats[g.loot] ?? 0) + 1 + Math.floor(run.depth / 4);
  run.log.unshift(`Depth ${run.depth}: through the ${GATE_KINDS[k].name.toLowerCase()}. Haul ${run.pot.toLocaleString()}${g.loot ? ` and ${ING_BY_ID[g.loot].name}` : ""}.`);
  addXp(s, 6 + run.depth * 2);
  if (run.depth >= WORM_MAX) {
    const r = endRun(s, false);
    store.toast({ kind: "ach", title: "Wormhole cleared", body: `Depth ${WORM_MAX}: haul doubled to ${r.haul.toLocaleString()} Stardust, plus a relic`, icon: "g:hole" });
    done();
    return { ok: true, cleared: true, haul: r.haul };
  }
  run.gates = wormGates(run.seed, run.depth, crewBonus(s, "navigator"));
  done();
  return { ok: true };
}
export function wormCashOut() {
  if (!guard()) return;
  const s = store.save;
  if (!ensureFleet(s).worm.run) return;
  const depth = ensureFleet(s).worm.run!.depth;
  const r = endRun(s, false);
  store.toast({ kind: "good", title: `Banked ${r.haul.toLocaleString()} Stardust`, body: `Cashed out at depth ${depth}`, icon: "g:hole" });
  done();
}

// ---------------------------------------------------------------- sky events
export const baseCounts = (s: SaveData) => getGalaxies(s.seed).map((g) => g.baseCount);
export const skyNow = (s: SaveData, t = Date.now()) => skyEvents(s.seed, s.unlocked, baseCounts(s), skyWindow(t));
function observe(s: SaveData, e: SkyEvent) {
  const o = ensureOps(s);
  if (o.skySeen.includes(e.id)) return false;
  o.skySeen.push(e.id);
  if (o.skySeen.length > 80) o.skySeen.splice(0, o.skySeen.length - 80);
  const def = SKY_BY_ID[e.type];
  const first = !o.sky[e.type];
  o.sky[e.type] = (o.sky[e.type] ?? 0) + 1;
  const r = skyReward(def);
  addDust(s, r.dust * (first ? 2 : 1), "sky");
  addMat(s, def.mat, r.mat);
  addXp(s, r.xp);
  if (def.rarity >= 3) o.packs[0]++;
  opsHooks.sky?.(e.type);
  store.toast({ kind: def.rarity >= 3 ? "ach" : "good", title: `${first ? "New sky event: " : ""}${def.name}`, body: `+${(r.dust * (first ? 2 : 1)).toLocaleString()} Stardust · ${r.mat} ${ING_BY_ID[def.mat].name}${def.rarity >= 3 ? " · a free card pack" : ""}`, icon: `g:${def.glyph}:${def.color}` });
  return true;
}
export function observeSky(id: string) {
  if (!guard()) return;
  const s = store.save;
  const e = skyNow(s).find((x) => x.id === id);
  if (!e || !s.scanned[`${e.g}-${e.s}`]) return;
  observe(s, e);
  done();
}

// ---------------------------------------------------------------- rivals
export function rivalState(s: SaveData, now = Date.now()) {
  const o = ensureOps(s);
  rollRivalWeek(s);
  const rivals = rivalsFor(s.seed, REALM);
  const wk = weekKey();
  const ws = weekStart();
  const rk = rank(s);
  const rows = rivals.map((r, i) => ({ name: r.name, ship: r.ship, color: r.color, you: false, pts: rivalScore(s.seed, wk, r, i, rk, now, ws) }));
  rows.push({ name: s.name || "You", ship: "Your ship", color: "#ffffff", you: true, pts: o.rival.pts });
  rows.sort((a, b) => b.pts - a.pts);
  return { rows, rivals, ends: ws + 7 * 86400_000, place: rows.findIndex((r) => r.you) };
}
/** When a new week starts, settle last week's race. */
export function rollRivalWeek(s: SaveData) {
  const o = ensureOps(s);
  const wk = weekKey();
  if (o.rival.week === wk) return;
  if (o.rival.week) {
    const last = o.rival.week;
    const ws = weekStart() - 7 * 86400_000;
    const rk = rank(s);
    const scores = rivalsFor(s.seed, REALM).map((r, i) => rivalScore(s.seed, last, r, i, rk, ws + 7 * 86400_000, ws));
    const place = scores.filter((x) => x > o.rival.pts).length;
    if (o.rival.pts > 0) {
      const pr = RIVAL_PRIZES[place];
      o.rival.reward = { week: last, place, dust: pr.dust, packs: pr.packs };
      o.rival.history.unshift([last, place]);
      o.rival.history.length = Math.min(o.rival.history.length, 20);
      if (place === 0) o.rival.wins++;
      if (place <= 2) o.rival.podiums++;
    }
  }
  o.rival.week = wk;
  o.rival.pts = 0;
  o.rival.epic = 0;
  o.rival.systems = 0;
}
export function claimRivalPrize() {
  if (!guard()) return;
  const s = store.save;
  const o = ensureOps(s);
  const r = o.rival.reward;
  if (!r) return;
  addDust(s, r.dust, "rival");
  o.packs[1] += r.packs;
  o.rival.reward = null;
  store.toast({ kind: "good", title: `Week prize: ${["1st", "2nd", "3rd", "4th"][r.place]} place`, body: `+${r.dust.toLocaleString()} Stardust${r.packs ? " · a Collector pack" : ""}`, icon: "g:trophy" });
  done();
}

// ---------------------------------------------------------------- crew
export function hireCrew(k: number) {
  if (!guard()) return;
  const s = store.save;
  const f = ensureFleet(s);
  const day = dayKey();
  if (f.recruitDay !== day) { f.recruitDay = day; f.hired = []; }
  if (f.hired.includes(k)) return;
  if (f.crew.length >= CREW_MAX) { store.toast({ kind: "warn", title: "Your crew is full", body: `Let someone go first (${CREW_MAX} at most)` }); return; }
  const r = recruitsFor(s.seed, day)[k];
  if (!pay(s, r.cost, "crew")) return;
  f.hired.push(k);
  const m = { id: f.nextId++, name: r.name, role: r.role, rarity: r.rarity, xp: 0, look: r.look, hired: Date.now() };
  f.crew.push(m);
  if (f.active.length < CREW_ACTIVE) f.active.push(m.id);
  store.toast({ kind: "good", title: `${r.name} joined the crew`, body: `${CREW_RARITY[r.rarity].name} ${ROLES[r.role].name}`, icon: `g:${ROLES[r.role].glyph}:${ROLES[r.role].color}` });
  done();
}
export function toggleDuty(id: number) {
  if (!guard()) return;
  const f = ensureFleet(store.save);
  if (f.active.includes(id)) f.active = f.active.filter((x) => x !== id);
  else if (f.active.length < CREW_ACTIVE) f.active.push(id);
  else { store.toast({ kind: "warn", title: "Only 3 on duty", body: "Stand someone down first" }); return; }
  done();
}
export function trainCrew(id: number) {
  if (!guard()) return;
  const s = store.save;
  const m = ensureFleet(s).crew.find((x) => x.id === id);
  if (!m || crewLevel(m.xp) >= 10) return;
  if (!pay(s, trainCost(m), "crew")) return;
  m.xp = Math.max(m.xp, crewXpFor(crewLevel(m.xp) + 1));
  store.toast({ kind: "good", title: `${m.name} reached level ${crewLevel(m.xp)}`, icon: `g:${ROLES[m.role].glyph}:${ROLES[m.role].color}` });
  done();
}
export function dismissCrew(id: number) {
  if (!guard()) return;
  const f = ensureFleet(store.save);
  f.crew = f.crew.filter((x) => x.id !== id);
  f.active = f.active.filter((x) => x !== id);
  done();
}

// ---------------------------------------------------------------- card packs
export const cardPool = (s: SaveData) => Object.keys(s.specimens).filter((cid) => { const e = CODEX_BY_ID[cid]; return e && (e.chapter === "planets" || e.chapter === "colossal"); });
export interface PackCard { cid: string; finish: number; isNew: boolean; dupe: number; frame?: string }
export function openPack(pack: 0 | 1, free: boolean): PackCard[] | null {
  if (!guard()) return null;
  const s = store.save;
  const o = ensureOps(s);
  const pool = cardPool(s);
  if (pool.length < 3) { store.toast({ kind: "warn", title: "Find a few more worlds first", body: "Packs draw from planets you own" }); return null; }
  if (free) {
    if (o.packs[pack] <= 0) return null;
    o.packs[pack]--;
  } else if (!pay(s, PACKS[pack].cost, "pack")) return null;
  const out: PackCard[] = [];
  for (let i = 0; i < CARDS_PER_PACK; i++) {
    // rarer worlds turn up less often
    const ws = pool.map((cid) => 1 / (1 + (CODEX_BY_ID[cid].tier ?? 0)));
    let x = Math.random() * ws.reduce((a, b) => a + b, 0);
    let cid = pool[0];
    for (let j = 0; j < pool.length; j++) { x -= ws[j]; if (x < 0) { cid = pool[j]; break; } }
    const finish = rollFinish(pack, Math.random());
    const bit = 1 << finish;
    const isNew = !((o.cards[cid] ?? 0) & bit);
    let dupe = 0;
    if (isNew) o.cards[cid] = (o.cards[cid] ?? 0) | bit;
    else { dupe = FINISHES[finish].dupe; addDust(s, dupe, "cards"); }
    out.push({ cid, finish, isNew, dupe });
  }
  if (Math.random() < PACKS[pack].frame) {
    const fr = FRAMES[1 + Math.floor(Math.random() * (FRAMES.length - 1))];
    s.col.frames[fr.id] = (s.col.frames[fr.id] ?? 0) + 1;
    out[out.length - 1].frame = fr.id;
  }
  o.opened++;
  done();
  return out;
}

// ---------------------------------------------------------------- ship looks
export function lookCtx(s: SaveData): LookCtx {
  const o = ensureOps(s);
  const f = ensureFleet(s);
  return {
    rank: rank(s), codex: codexCount(s), depth: f.worm.bestDepth, outposts: o.outposts.length, cards: cardsOwned(o),
    sky: Object.values(o.sky).reduce((a, b) => a + b, 0), wins: o.rival.wins, terra: Object.keys(o.terra.done).length, crew: f.nextId - 1,
  };
}
export function buyLook(slot: LookSlot, id: string) {
  if (!guard()) return;
  const s = store.save;
  const f = ensureFleet(s);
  const def = LOOK_SLOTS[slot].find((x) => x.id === id);
  if (!def?.dust || f.owned.includes(`${slot}:${id}`)) return;
  if (!pay(s, def.dust, "look")) return;
  f.owned.push(`${slot}:${id}`);
  f.look[slot] = id;
  done();
}
export function setLook(slot: LookSlot, id: string) {
  if (!guard()) return;
  ensureFleet(store.save).look[slot] = id;
  done();
}

// ---------------------------------------------------------------- hooks from the store
opsHooks.commit = (s, systems, finds) => {
  if (!s.ops && !s.fleet) ensureOps(s);
  const o = ensureOps(s);
  // rival race points: new systems, plus 3 for every Epic or better find
  rollRivalWeek(s);
  const epic = finds.filter((f) => f.tier >= 3).length;
  o.rival.systems += systems.length;
  o.rival.epic += epic;
  o.rival.pts += systems.length + 3 * epic;
  // sky events you flew through
  const evs = skyNow(s);
  for (const e of evs) if (systems.some((x) => x.g === e.g && x.s === e.s)) observe(s, e);
  // crew on duty learn on the job
  const f = s.fleet;
  if (f) {
    const gain = 5 * systems.length + 10 * finds.length;
    for (const id of f.active) {
      const m = f.crew.find((c) => c.id === id);
      if (!m) continue;
      const before = crewLevel(m.xp);
      m.xp += gain;
      if (crewLevel(m.xp) > before) store.toast({ kind: "good", title: `${m.name} reached level ${crewLevel(m.xp)}`, body: ROLES[m.role].name, icon: `g:${ROLES[m.role].glyph}:${ROLES[m.role].color}` });
    }
  }
};
let lastFullToast = 0;
opsHooks.tick = (s, now) => {
  const o = s.ops;
  if (!o) return;
  const win = skyWindow(now);
  if (o.skyWin !== win) {
    const fresh = o.skyWin !== undefined;
    o.skyWin = win;
    if (fresh) store.toast({ kind: "info", title: "New sky events", body: "Comets and flares are showing on the Frontier page", icon: "g:comet:#9cf2ff" });
  }
  const j = o.terra.job;
  if (j && j.end <= now && j.end > now - 61_000) store.toast({ kind: "good", title: "Terraforming finished", body: "Collect it on the Frontier page", icon: "g:leaf" });
  if (o.outposts.length && now - lastFullToast > 3600_000 && o.outposts.some((x) => now - x.last >= 12 * 3600_000 && now - x.last < 12 * 3600_000 + 61_000)) {
    lastFullToast = now;
    store.toast({ kind: "info", title: "An outpost is full", body: "Collect it so it keeps working", icon: "g:rocket" });
  }
};

// ================================================================ Stardust tech tree
export function buyTech(id: TechId): boolean {
  if (!guard()) return false;
  const s = store.save;
  const st = techState(s, id);
  if (st.cost === null || st.locked || s.stardust < st.cost) return false;
  addDust(s, -st.cost, `tech:${id}`);
  setTech(s, id, st.lvl + 1);
  const t = TECH_BY_ID[id];
  store.toast({ kind: "good", title: `${t.name} → level ${st.lvl + 1}`, body: t.per(st.lvl + 1), icon: t.icon });
  done();
  return true;
}
