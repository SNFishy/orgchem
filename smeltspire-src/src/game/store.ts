// The running game: one save per difficulty mode, the factory simulation, and every action.
import { ALL_ITEMS, CRATES, ITEM, RECIPES, REBORN_POOL, type ItemDef, type Tag } from "./items";
import { D, Decimal, lg, pow10 } from "./num";
import { MODES, modeOf, type ModeId } from "./modes";
import { ECON, ascGain, gridSize, headLife, incomeLog, incomeParts, karmaFor, livesFor, offlineHours, offlineRate, oreCap, ppFor, prestigeGain, priceLog, reincGain, rewardLuck, shardsFor, startCashLog, upCap } from "./econ";
import { UPG, UPGRADES, upgCost, type Currency } from "./tree";
import { AWARDS, awardCount } from "./achievements";
import { rewardWeight } from "./pacing";
import { SCOPES, blankCounters, type Counters, type ItemStat, type Placed, type SaveData, type Scope } from "./types";

export const SAVE_VERSION = 1;
export const DIRS: [number, number][] = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const TAG_BIT: Record<Tag, number> = { heat: 1, frost: 2, charge: 4, polish: 8 };
export const DEF_INDEX: Record<string, number> = Object.fromEntries(ALL_ITEMS.map((d, i) => [d.id, i]));

export interface Ore { x: number; y: number; v: number; ups: number; seen: number[]; tags: number; src: number; last: number; idle: number; rew: boolean; col: string; born: number }
export interface Popup { x: number; y: number; text: string; color: string; t: number }
export interface Toast { id: number; text: string; kind: "info" | "good" | "rare" | "warn"; t: number }

export const footprint = (d: ItemDef, rot: number): [number, number] => (rot % 2 ? [d.h, d.w] : [d.w, d.h]);
export const logAdd = (a: number, b: number) => { if (a === -Infinity || a <= -999) return b; if (b === -Infinity || b <= -999) return a; const m = Math.max(a, b); return m + Math.log10(1 + Math.pow(10, Math.min(a, b) - m)); };

export function newSave(mode: ModeId): SaveData {
  const now = Date.now();
  const c = Object.fromEntries(SCOPES.map((k) => [k, blankCounters()])) as Record<Scope, Counters>;
  return {
    v: SAVE_VERSION, mode, created: now, updated: now, lastTick: now, cash: "10", life: 0, prestiges: 0, ascensions: 0, reincarnations: 0, pp: 0, shards: 0, karma: 0,
    lv: {}, inv: { "rusty-spout": 1 }, placed: [], nextUid: 1, blueprint: [], discovered: { "basic-belt": now, "clay-pit": now, "rusty-spout": now }, c, items: {},
    history: { rebirths: [], layers: [], lifeMs: [], rate: [] },
    rec: { fastestLifeMs: Infinity, mostLives: 0, fastestPrestigeMs: Infinity, fastestAscMs: Infinity, longestSessionMs: 0, bestCrate: -1 },
    starts: { life: now, prestige: now, ascension: now, reinc: now }, ach: {}, boost: { until: 0, log: 0 }, crate: null, nextCrateAt: now + 60_000,
    settings: { autoRebirth: true, rebirthLives: 1, autoPrestige: false, prestigeAt: 1000, autoAscend: false, autoBuild: true },
  };
}
/** A first base: one dropper on a belt into the free furnace. */
function starterLayout(s: SaveData) {
  const n = gridSize(s.mode, s.lv), y = Math.floor(n / 2);
  const put = (id: string, x: number, rot: 0 | 1 | 2 | 3) => s.placed.push({ uid: s.nextUid++, id, x, y, rot });
  put("rusty-spout", 2, 0);
  for (let x = 3; x < 8; x++) put("basic-belt", x, 0);
  put("clay-pit", 8, 0);
  s.inv = {};
}

// ---------- the store ----------
type Listener = () => void;
class Store {
  save!: SaveData;
  ores: Ore[] = [];
  popups: Popup[] = [];
  toasts: Toast[] = [];
  cash = new Decimal(0);
  earned = {} as Record<Scope, Decimal>;
  spent = {} as Record<Scope, Decimal>;
  grid = new Int32Array(0); // index into save.placed + 1
  n = 0;
  gLog = 0; cap = 12; oreMax = 450;
  rateLog = -999; // cash per second, last 10 seconds
  private window: { t: number; log: number }[] = [];
  private timers = new Map<number, number>(); // dropper uid -> seconds until next drop
  private acc = 0; private sec = 0; private crateClock = 0; private buildClock = 0; private saveClock = 0; private sampleClock = 0;
  version = 0; uiVersion = 0;
  private subs = new Set<Listener>();
  private toastId = 1;
  sessionStart = Date.now();
  loaded = false;
  readOnly = false;
  lastOffline: { ms: number; cash: Decimal } | null = null;

  subscribe = (f: Listener) => { this.subs.add(f); return () => { this.subs.delete(f); }; };
  getVersion = () => this.uiVersion;
  emit() { this.uiVersion++; this.subs.forEach((f) => f()); }

  // ----- loading and saving -----
  key = (m: ModeId) => `ss:save:${m}`;
  load(mode: ModeId) {
    let s: SaveData | null = null;
    try { const raw = localStorage.getItem(this.key(mode)); if (raw) s = migrate(JSON.parse(raw)); } catch { s = null; }
    const fresh = !s;
    if (!s) s = newSave(mode);
    this.adopt(s);
    if (fresh) starterLayout(this.save), this.rebuildGrid();
    localStorage.setItem("ss:mode", mode);
    this.offlineCatchUp();
    this.loaded = true;
    this.emit();
  }
  adopt(s: SaveData) {
    this.save = s;
    this.cash = D(s.cash);
    for (const k of SCOPES) { this.earned[k] = D(s.c[k].cash); this.spent[k] = D(s.c[k].spent); }
    this.ores = []; this.popups = []; this.timers.clear(); this.window = [];
    this.recompute();
    this.rebuildGrid();
  }
  flush() {
    const s = this.save;
    s.cash = this.cash.toString();
    for (const k of SCOPES) { s.c[k].cash = this.earned[k].toString(); s.c[k].spent = this.spent[k].toString(); }
    s.updated = Date.now();
  }
  persist() {
    if (!this.loaded || this.readOnly) return;
    this.flush();
    try { localStorage.setItem(this.key(this.save.mode), JSON.stringify(this.save, (_k, v) => (v === Infinity ? 1e300 : v === -Infinity ? -999 : v))); } catch { /* storage full */ }
  }
  switchMode(m: ModeId) {
    if (m === this.save.mode) return;
    this.persist();
    this.load(m);
    this.toast(`Switched to ${modeOf(m).name}`, "info");
  }
  offlineCatchUp() {
    const s = this.save, now = Date.now();
    const away = now - s.lastTick;
    s.lastTick = now;
    if (away < 30_000) return;
    const rateLog = s.history.rate.length ? s.history.rate[s.history.rate.length - 1] : -999;
    if (rateLog <= -999) return;
    const ms = Math.min(away, offlineHours(s.lv) * 3600e3);
    const gain = pow10(rateLog).mul(ms / 1000).mul(offlineRate(s.lv));
    this.addCash(gain);
    for (const k of SCOPES) { s.c[k].offlineMs += ms; s.c[k].offlineCash = D(s.c[k].offlineCash).add(gain).toString(); }
    this.lastOffline = { ms: away, cash: gain };
  }

  // ----- derived values -----
  recompute() {
    const s = this.save;
    const boost = s.boost.until > Date.now() ? s.boost.log : 0;
    this.gLog = incomeLog({ life: s.life, prestiges: s.prestiges, ascensions: s.ascensions, reincarnations: s.reincarnations }, s.mode, s.lv, awardCount(s), boost);
    this.cap = upCap(s.lv);
    this.oreMax = oreCap(s.lv);
    const n = gridSize(s.mode, s.lv);
    if (n !== this.n) { this.n = n; this.rebuildGrid(); }
  }
  incomeParts() { const s = this.save; return incomeParts({ life: s.life, prestiges: s.prestiges, ascensions: s.ascensions, reincarnations: s.reincarnations }, s.mode, s.lv, awardCount(s), s.boost.until > Date.now() ? s.boost.log : 0); }
  rebuildGrid() {
    const n = (this.n = gridSize(this.save.mode, this.save.lv));
    this.grid = new Int32Array(n * n);
    this.save.placed = this.save.placed.filter((p) => ITEM[p.id]);
    this.save.placed.forEach((p, i) => {
      const [w, h] = footprint(ITEM[p.id], p.rot);
      for (let dx = 0; dx < w; dx++) for (let dy = 0; dy < h; dy++) {
        const x = p.x + dx, y = p.y + dy;
        if (x >= 0 && y >= 0 && x < n && y < n) this.grid[y * n + x] = i + 1;
      }
    });
    this.version++;
  }
  at(x: number, y: number): Placed | null {
    if (x < 0 || y < 0 || x >= this.n || y >= this.n) return null;
    const i = this.grid[y * this.n + x];
    return i ? this.save.placed[i - 1] : null;
  }
  /** Autorebirth unlocks once you've lived 50 lives on this mode. */
  autoRebirthUnlocked() { return this.save.c.all.lives >= 50 || this.save.c.all.prestiges > 0; }
  priceLog() { return priceLog(this.save.life, this.save.mode, this.save.lv); }
  price() { return pow10(this.priceLog()); }
  livesNow() { return livesFor(lg(this.cash), this.save.life, this.save.mode, this.save.lv); }
  shopCost(d: ItemDef) { return (d.cost ?? 0) * modeOf(this.save.mode).price; }
  stat(id: string): ItemStat { return (this.save.items[id] ??= { bought: 0, got: 0, dropped: 0, sold: 0, ups: 0, earnedLog: -999, maxPlaced: 0 }); }
  owned(id: string) { return (this.save.inv[id] ?? 0) + this.save.placed.filter((p) => p.id === id).length; }

  // ----- counters -----
  bump(k: keyof Counters, n = 1) { for (const sc of SCOPES) (this.save.c[sc][k] as number) += n; }
  addCash(x: Decimal) { this.cash = this.cash.add(x); for (const k of SCOPES) this.earned[k] = this.earned[k].add(x); }
  spend(x: Decimal | number) { const d = D(x); this.cash = this.cash.sub(d); if (this.cash.lt(0)) this.cash = new Decimal(0); for (const k of SCOPES) this.spent[k] = this.spent[k].add(d); }
  toast(text: string, kind: Toast["kind"] = "info") { this.toasts.push({ id: this.toastId++, text, kind, t: Date.now() }); if (this.toasts.length > 6) this.toasts.shift(); this.emit(); }
  discover(id: string) { if (!this.save.discovered[id]) { this.save.discovered[id] = Date.now(); } }
  give(id: string, n = 1) { this.save.inv[id] = (this.save.inv[id] ?? 0) + n; this.stat(id).got += n; this.discover(id); }

  // ----- the simulation -----
  tick(realDt: number) {
    if (!this.loaded) return;
    if (Date.now() - this.save.lastTick > 30_000) this.offlineCatchUp();
    const dt = 0.05;
    this.acc += Math.min(realDt, 5);
    let steps = 0;
    while (this.acc >= dt && steps < 100) { this.step(dt); this.acc -= dt; steps++; }
    if (this.acc > 1) this.acc = 0;
    this.save.lastTick = Date.now();
    const ms = realDt * 1000;
    this.bump("playMs", ms);
    this.sec += realDt; this.crateClock += realDt; this.buildClock += realDt; this.saveClock += realDt; this.sampleClock += realDt;
    if (this.sec >= 1) { this.sec = 0; this.everySecond(); }
    if (this.buildClock >= 0.4) { this.buildClock = 0; if (this.save.settings.autoBuild) this.autoBuild(); }
    if (this.saveClock >= 10) { this.saveClock = 0; this.persist(); }
    if (this.sampleClock >= 10) { this.sampleClock = 0; const r = this.save.history.rate; r.push(+this.rateLog.toFixed(3)); if (r.length > 720) r.shift(); }
    const now = performance.now();
    this.popups = this.popups.filter((p) => now - p.t < 1200);
  }
  private step(dt: number) {
    const s = this.save, n = this.n;
    // droppers
    for (const p of s.placed) {
      const d = ITEM[p.id];
      if (d.kind !== "dropper" || !d.drop) continue;
      let t = (this.timers.get(p.uid) ?? d.drop.every * Math.random()) - dt;
      if (t <= 0) {
        t += d.drop.every;
        if (this.ores.length >= this.oreMax) this.bump("capped");
        else {
          const [w, h] = footprint(d, p.rot), [dx, dy] = DIRS[p.rot];
          const cx = p.x + w / 2 + dx * (w / 2 + 0.35), cy = p.y + h / 2 + dy * (h / 2 + 0.35);
          this.ores.push({ x: cx, y: cy, v: d.drop.value, ups: 0, seen: [], tags: 0, src: p.uid, last: p.uid, idle: 0, rew: false, col: d.drop.ore, born: performance.now() });
          this.bump("dropped"); this.stat(p.id).dropped++;
        }
      }
      this.timers.set(p.uid, t);
    }
    // ore
    const keep: Ore[] = [];
    let tiles = 0;
    for (const o of this.ores) {
      const tx = Math.floor(o.x), ty = Math.floor(o.y);
      if (tx < 0 || ty < 0 || tx >= n || ty >= n) { this.bump("lost"); continue; }
      const idx = this.grid[ty * n + tx];
      const p = idx ? s.placed[idx - 1] : null;
      const d = p ? ITEM[p.id] : null;
      if (!p || !d || d.kind === "dropper") {
        o.idle += dt;
        if (o.idle > 4) { this.bump("lost"); continue; }
        keep.push(o); continue;
      }
      o.idle = 0;
      if (d.kind === "furnace") { this.sell(o, p, d); continue; }
      if (o.last !== p.uid) { o.last = p.uid; if (d.kind === "upgrader") this.upgrade(o, d); }
      const sp = d.speed ?? 2, [dx, dy] = DIRS[p.rot];
      o.x += dx * sp * dt; o.y += dy * sp * dt;
      // drift to the middle of the lane
      const pull = Math.min(1, 4 * dt);
      if (dx !== 0) o.y += (ty + 0.5 - o.y) * pull; else o.x += (tx + 0.5 - o.x) * pull;
      tiles += sp * dt;
      keep.push(o);
    }
    this.ores = keep;
    if (tiles) this.bump("tiles", tiles);
  }
  private upgrade(o: Ore, d: ItemDef) {
    if (d.rewind) {
      if (!o.rew) { o.rew = true; o.seen = []; o.ups = Math.max(0, o.ups - 4); this.bump("rewinds"); }
      return;
    }
    const k = DEF_INDEX[d.id];
    if (o.seen.includes(k) || o.ups >= this.cap) return;
    o.seen.push(k); o.ups++;
    let m = d.mult ?? 1;
    if (d.tagNeed && o.tags & TAG_BIT[d.tagNeed]) { m *= d.tagBonus ?? 1; o.tags &= ~TAG_BIT[d.tagNeed]; this.bump("tagBonus"); }
    if (d.tagGive) { o.tags |= TAG_BIT[d.tagGive]; this.bump("tagsGiven"); }
    o.v *= m;
    this.bump("upgrades"); this.stat(d.id).ups++;
  }
  private sell(o: Ore, p: Placed, d: ItemDef) {
    const valLog = Math.log10(Math.max(1e-300, o.v * (d.sell ?? 1))) + this.gLog;
    const amount = pow10(valLog);
    this.addCash(amount);
    this.window.push({ t: performance.now(), log: valLog });
    this.bump("sold"); this.stat(d.id).sold++;
    const src = s_srcId(this.save, o.src);
    if (src) { const st = this.stat(src); st.earnedLog = logAdd(st.earnedLog, valLog); }
    const fs = this.stat(d.id); fs.earnedLog = logAdd(fs.earnedLog, valLog);
    for (const sc of SCOPES) if (valLog > this.save.c[sc].bestOreLog) this.save.c[sc].bestOreLog = valLog;
    if (this.popups.length < 40) this.popups.push({ x: o.x, y: o.y, text: "+$" + fmtShort(amount), color: o.col, t: performance.now() });
  }
  private everySecond() {
    const s = this.save, now = performance.now();
    this.window = this.window.filter((w) => now - w.t < 10_000);
    let sum = -999;
    for (const w of this.window) sum = logAdd(sum, w.log);
    this.rateLog = sum <= -999 ? -999 : sum - 1;
    for (const sc of SCOPES) if (this.rateLog > s.c[sc].bestRateLog) s.c[sc].bestRateLog = this.rateLog;
    if (s.boost.until && s.boost.until < Date.now()) { s.boost = { until: 0, log: 0 }; this.recompute(); this.toast("Pod boost ended", "info"); }
    // supply pods
    if (!s.crate && Date.now() >= s.nextCrateAt) this.spawnCrate();
    if (s.crate && Date.now() - s.crate.at > 90_000) { s.crate = null; this.scheduleCrate(); }
    // awards
    for (const a of AWARDS) if (!s.ach[a.id] && a.test(s)) { s.ach[a.id] = Date.now(); this.toast(`Award: ${a.name} (+2% income)`, "good"); this.recompute(); }
    // automation
    if (s.settings.autoRebirth && this.autoRebirthUnlocked()) { const l = this.livesNow(); if (l >= Math.max(1, s.settings.rebirthLives)) this.rebirth(true); }
    if (s.settings.autoPrestige && (s.lv["a-auto"] ?? 0) > 0 && s.life >= Math.max(ECON.prestigeLives, s.settings.prestigeAt)) this.prestige();
    if (s.settings.autoAscend && (s.lv["k-auto"] ?? 0) > 0 && ascGain(s.prestiges) > 0) this.ascend();
    this.emit();
  }

  // ----- building -----
  canPlace(d: ItemDef, x: number, y: number, rot: number, ignoreUid = -1) {
    const [w, h] = footprint(d, rot);
    for (let dx = 0; dx < w; dx++) for (let dy = 0; dy < h; dy++) {
      const tx = x + dx, ty = y + dy;
      if (tx < 0 || ty < 0 || tx >= this.n || ty >= this.n) return false;
      const p = this.at(tx, ty);
      if (p && p.uid !== ignoreUid) return false;
    }
    return true;
  }
  buy(id: string, count = 1): number {
    const d = ITEM[id];
    if (!d || d.source !== "shop") return 0;
    if ((d.lifeReq ?? 0) > this.save.life) return 0;
    let got = 0;
    for (let i = 0; i < count; i++) {
      const c = this.shopCost(d);
      if (this.cash.lt(c)) break;
      this.spend(c);
      this.give(id);
      this.stat(id).bought++;
      this.bump("bought");
      got++;
    }
    if (got) this.emit();
    return got;
  }
  /** Belts under a footprint that a new machine may replace (they go back to storage). */
  beltsUnder(d: ItemDef, x: number, y: number, rot: number): Placed[] | null {
    const [w, h] = footprint(d, rot);
    const out = new Map<number, Placed>();
    for (let dx = 0; dx < w; dx++) for (let dy = 0; dy < h; dy++) {
      const tx = x + dx, ty = y + dy;
      if (tx < 0 || ty < 0 || tx >= this.n || ty >= this.n) return null;
      const p = this.at(tx, ty);
      if (!p) continue;
      if (ITEM[p.id].kind !== "conveyor") return null;
      const [pw, ph] = footprint(ITEM[p.id], p.rot);
      if (pw * ph > 1) return null;
      out.set(p.uid, p);
    }
    return [...out.values()];
  }
  place(id: string, x: number, y: number, rot: 0 | 1 | 2 | 3, buyIfNeeded = true): boolean {
    const d = ITEM[id];
    if (!d) return false;
    if (!this.canPlace(d, x, y, rot)) {
      // laying a belt on a belt just turns it; anything else replaces the belts under it
      const under = this.beltsUnder(d, x, y, rot);
      if (!under || !under.length) return false;
      if (d.kind === "conveyor" && under.length === 1 && under[0].id === id) {
        if (under[0].rot === rot) return false;
        under[0].rot = rot; this.rebuildGrid(); this.emit(); return true;
      }
      if ((this.save.inv[id] ?? 0) <= 0 && !(buyIfNeeded && d.source === "shop" && (d.lifeReq ?? 0) <= this.save.life && this.cash.gte(this.shopCost(d)))) return false;
      for (const p of under) this.remove(p.uid);
    }
    if ((this.save.inv[id] ?? 0) <= 0) {
      if (!buyIfNeeded || d.source !== "shop" || !this.buy(id)) return false;
    }
    this.save.inv[id]--;
    if (!this.save.inv[id]) delete this.save.inv[id];
    this.save.placed.push({ uid: this.save.nextUid++, id, x, y, rot });
    this.bump("placed");
    const st = this.stat(id);
    st.maxPlaced = Math.max(st.maxPlaced, this.save.placed.filter((p) => p.id === id).length);
    this.rebuildGrid();
    this.emit();
    return true;
  }
  remove(uid: number) {
    const i = this.save.placed.findIndex((p) => p.uid === uid);
    if (i < 0) return;
    const p = this.save.placed[i];
    this.save.placed.splice(i, 1);
    this.save.inv[p.id] = (this.save.inv[p.id] ?? 0) + 1;
    this.timers.delete(uid);
    this.bump("removed");
    this.rebuildGrid();
    this.emit();
  }
  rotate(uid: number) {
    const p = this.save.placed.find((q) => q.uid === uid);
    if (!p) return;
    const r = ((p.rot + 1) % 4) as 0 | 1 | 2 | 3;
    if (!this.canPlace(ITEM[p.id], p.x, p.y, r, uid)) { this.toast("No room to turn it", "warn"); return; }
    p.rot = r;
    this.rebuildGrid();
    this.emit();
  }
  move(uid: number, x: number, y: number) {
    const p = this.save.placed.find((q) => q.uid === uid);
    if (!p || !this.canPlace(ITEM[p.id], x, y, p.rot, uid)) return false;
    p.x = x; p.y = y;
    this.rebuildGrid(); this.emit();
    return true;
  }
  /** Sell a shop item back for half its price. */
  sellItem(id: string) {
    const d = ITEM[id];
    if (!d || (this.save.inv[id] ?? 0) <= 0) return;
    this.save.inv[id]--;
    if (!this.save.inv[id]) delete this.save.inv[id];
    if (d.source === "shop") this.addCash(D(this.shopCost(d) * 0.5));
    this.emit();
  }
  clearFloor() { for (const p of [...this.save.placed]) this.remove(p.uid); }
  saveBlueprint() { this.save.blueprint = this.save.placed.map((p) => ({ id: p.id, x: p.x, y: p.y, rot: p.rot })); }
  /** Puts the saved layout back: places owned items, buys shop items as cash allows. */
  autoBuild() {
    const s = this.save;
    if (!s.blueprint.length) return;
    let changed = false;
    const order = [...s.blueprint].sort((a, b) => (ITEM[a.id]?.cost ?? 0) - (ITEM[b.id]?.cost ?? 0));
    for (const b of order) {
      const d = ITEM[b.id];
      if (!d) continue;
      const here = this.at(b.x, b.y);
      if (here) continue;
      if (!this.canPlace(d, b.x, b.y, b.rot)) continue;
      if ((s.inv[b.id] ?? 0) > 0 || (d.source === "shop" && (d.lifeReq ?? 0) <= s.life && this.cash.gte(this.shopCost(d)))) {
        if (this.place(b.id, b.x, b.y, b.rot)) changed = true;
      }
    }
    if (changed) this.emit();
  }

  // ----- supply pods -----
  scheduleCrate() { const lvl = this.save.lv.pods ?? 0; this.save.nextCrateAt = Date.now() + (60_000 + Math.random() * 120_000) / (1 + 0.2 * lvl); }
  spawnCrate() {
    const s = this.save, n = this.n;
    const luck = rewardLuck(s.mode, s.lv);
    let tier = 0;
    for (let t = CRATES.length - 1; t > 0; t--) if (Math.random() < Math.min(0.5, (luck * 1.2) / CRATES[t].every)) { tier = t; break; }
    for (let k = 0; k < 60; k++) {
      const x = Math.floor(Math.random() * n), y = Math.floor(Math.random() * n);
      if (!this.at(x, y)) { s.crate = { x, y, tier, at: Date.now() }; this.toast(`A ${CRATES[tier].name} landed on your base`, tier >= 2 ? "rare" : "info"); return; }
    }
    this.scheduleCrate();
  }
  openCrate() {
    const s = this.save, c = s.crate;
    if (!c) return;
    s.crate = null;
    this.scheduleCrate();
    this.bump("crates");
    s.rec.bestCrate = Math.max(s.rec.bestCrate, c.tier);
    const roll = Math.random();
    const pool = ALL_ITEMS.filter((d) => d.source === "crate" && d.crate === c.tier);
    if (roll < 0.4 && pool.length) {
      const d = pool[Math.floor(Math.random() * pool.length)];
      this.give(d.id);
      this.toast(`${CRATES[c.tier].name}: ${d.name}!`, "rare");
    } else if (roll < 0.8) {
      const gain = this.price().mul(0.05 * Math.pow(3, c.tier) * (0.5 + Math.random()));
      this.addCash(gain);
      this.toast(`${CRATES[c.tier].name}: $${fmtShort(gain)}`, "good");
    } else {
      const mins = 3 + c.tier * 2;
      s.boost = { until: Date.now() + mins * 60e3, log: Math.log10(3 + c.tier * 2) };
      this.bump("boosts");
      this.recompute();
      this.toast(`${CRATES[c.tier].name}: ×${3 + c.tier * 2} income for ${mins} minutes`, "good");
    }
    this.emit();
  }

  // ----- reset layers -----
  private wipe(maxProof: number) {
    const s = this.save;
    s.placed = s.placed.filter((p) => ITEM[p.id].proof > maxProof);
    for (const id of Object.keys(s.inv)) if (ITEM[id] && ITEM[id].proof <= maxProof) delete s.inv[id];
    this.ores = [];
    this.timers.clear();
    this.rebuildGrid();
  }
  private resetCounters(scope: Scope) { this.save.c[scope] = blankCounters(); this.earned[scope] = new Decimal(0); this.spent[scope] = new Decimal(0); }
  rebirth(auto = false): boolean {
    const s = this.save;
    const lives = this.livesNow();
    if (lives <= 0) return false;
    const now = Date.now();
    const ms = now - s.starts.life;
    const from = s.life;
    const cashLog = lg(this.cash);
    s.life += lives;
    // rewards
    const rolls = 1 + (s.lv.bounty ?? 0) + (lives >= 25 ? 1 : 0);
    const pool = REBORN_POOL.filter((d) => (d.lifeReq ?? 0) <= s.life);
    const luck = rewardLuck(s.mode, s.lv);
    const w = pool.map((d) => rewardWeight(d, s.life, luck));
    const tw = w.reduce((a, b) => a + b, 0);
    const got: string[] = [];
    for (let k = 0; k < rolls; k++) {
      let x = Math.random() * tw;
      for (let i = 0; i < pool.length; i++) { x -= w[i]; if (x <= 0) { got.push(pool[i].id); break; } }
    }
    this.saveBlueprintIfBigger();
    this.wipe(0);
    for (const id of got) this.give(id);
    this.bump("rewards", got.length);
    this.bump("rebirths"); this.bump("lives", lives); this.bump("skipped", lives - 1);
    s.history.rebirths.push({ at: now, from, to: s.life, ms, cashLog: +cashLog.toFixed(2), rewards: got, auto });
    if (s.history.rebirths.length > 1000) s.history.rebirths.shift();
    s.history.lifeMs.push(ms); if (s.history.lifeMs.length > 2000) s.history.lifeMs.shift();
    s.rec.fastestLifeMs = Math.min(s.rec.fastestLifeMs, ms);
    s.rec.mostLives = Math.max(s.rec.mostLives, lives);
    this.cash = pow10(startCashLog(this.priceLog(), s.lv));
    this.resetCounters("life");
    s.starts.life = now;
    this.recompute();
    if (!auto || lives >= 10 || got.some((id) => ITEM[id].rarity >= 5)) {
      const best = got.map((id) => ITEM[id]).sort((a, b) => b.rarity - a.rarity)[0];
      this.toast(`Reborn: ${lives > 1 ? `+${lives} lives` : "life " + s.life}${best ? ` · ${best.name}` : ""}`, best && best.rarity >= 5 ? "rare" : "good");
    }
    this.autoBuild();
    this.persist();
    this.emit();
    return true;
  }
  private saveBlueprintIfBigger() { if (this.save.placed.length >= this.save.blueprint.length * 0.8) this.saveBlueprint(); }
  prestige(): boolean {
    const s = this.save;
    const g = prestigeGain(s.life);
    if (!g) return false;
    const now = Date.now();
    const pp = ppFor(g, s.life, s.mode, s.lv);
    const ms = now - s.starts.prestige;
    s.history.layers.push({ at: now, kind: "prestige", gain: g, currency: pp, ms, from: s.life, total: s.prestiges + g });
    s.pp += pp; s.prestiges += g;
    this.bump("prestiges", g);
    s.rec.fastestPrestigeMs = Math.min(s.rec.fastestPrestigeMs, ms);
    this.saveBlueprint();
    this.wipe((s.lv["a-keep"] ?? 0) > 0 ? 0 : 1);
    s.life = headLife(s.lv);
    this.cash = pow10(startCashLog(this.priceLog(), s.lv));
    this.resetCounters("life"); this.resetCounters("prestige");
    s.starts.life = s.starts.prestige = now;
    this.recompute();
    this.toast(`Prestige! +${g} (${pp} PP)`, "rare");
    this.autoBuild();
    this.persist(); this.emit();
    return true;
  }
  ascend(): boolean {
    const s = this.save;
    const g = ascGain(s.prestiges);
    if (!g) return false;
    const now = Date.now();
    const sh = shardsFor(g, s.prestiges, s.lv);
    const ms = now - s.starts.ascension;
    s.history.layers.push({ at: now, kind: "ascension", gain: g, currency: sh, ms, from: s.prestiges, total: s.ascensions + g });
    s.shards += sh; s.ascensions += g;
    this.bump("ascensions", g);
    s.rec.fastestAscMs = Math.min(s.rec.fastestAscMs, ms);
    const mem = (s.lv["a-memory"] ?? 0) * 0.1;
    for (const u of UPGRADES) if (u.cur === "pp") s.lv[u.id] = Math.floor((s.lv[u.id] ?? 0) * mem);
    s.pp = 0;
    s.prestiges = (s.lv["a-head"] ?? 0) * 25;
    this.wipe(2);
    s.life = 0;
    this.cash = new Decimal(10);
    this.resetCounters("life"); this.resetCounters("prestige"); this.resetCounters("ascension");
    s.starts.life = s.starts.prestige = s.starts.ascension = now;
    this.recompute();
    this.toast(`Ascended! +${g} (${sh} Shards)`, "rare");
    this.autoBuild();
    this.persist(); this.emit();
    return true;
  }
  reincarnate(): boolean {
    const s = this.save;
    const g = reincGain(s.ascensions);
    if (!g) return false;
    const now = Date.now();
    const k = karmaFor(g);
    s.history.layers.push({ at: now, kind: "reinc", gain: g, currency: k, ms: now - s.starts.reinc, from: s.ascensions, total: s.reincarnations + g });
    s.karma += k; s.reincarnations += g;
    this.bump("reincarnations", g);
    const keepAsc = (s.lv["k-keep"] ?? 0) > 0;
    for (const u of UPGRADES) if (u.cur === "pp" || (u.cur === "shards" && !keepAsc)) delete s.lv[u.id];
    s.pp = 0; s.shards = keepAsc ? s.shards : 0; s.prestiges = 0; s.ascensions = 0;
    this.wipe(3);
    s.life = 0;
    this.cash = new Decimal(10);
    for (const sc of ["life", "prestige", "ascension", "reinc"] as Scope[]) this.resetCounters(sc);
    s.starts.life = s.starts.prestige = s.starts.ascension = s.starts.reinc = now;
    this.recompute();
    this.toast(`Reincarnated! +${g} Karma`, "rare");
    this.persist(); this.emit();
    return true;
  }

  // ----- shops and the foundry -----
  anyCraftable() { return RECIPES.some((r) => this.canCraft(r)); }
  anyUpgradeAffordable() { return UPGRADES.some((u) => { const l = this.save.lv[u.id] ?? 0; return l < u.max && this.wallet(u.cur) >= upgCost(u, l) && this.wallet(u.cur) > 0; }); }
  wallet(cur: Currency) { return cur === "pp" ? this.save.pp : cur === "shards" ? this.save.shards : this.save.karma; }
  pay(cur: Currency, n: number) { if (cur === "pp") this.save.pp -= n; else if (cur === "shards") this.save.shards -= n; else this.save.karma -= n; }
  buyUpgrade(id: string): boolean {
    const u = UPG[id], lvl = this.save.lv[id] ?? 0;
    if (!u || lvl >= u.max) return false;
    const c = upgCost(u, lvl);
    if (this.wallet(u.cur) < c) return false;
    this.pay(u.cur, c);
    this.save.lv[id] = lvl + 1;
    this.recompute();
    this.emit();
    return true;
  }
  buyLayerItem(id: string): boolean {
    const d = ITEM[id];
    const [cur, c] = d.pp ? ["pp", d.pp] as const : d.shards ? ["shards", d.shards] as const : d.karma ? ["karma", d.karma] as const : [null, 0] as const;
    if (!cur || this.wallet(cur) < c) return false;
    this.pay(cur, c);
    this.give(id);
    this.stat(id).bought++;
    this.toast(`Bought ${d.name}`, "good");
    this.emit();
    return true;
  }
  recipeCost(r: (typeof RECIPES)[number]) {
    const m = modeOf(this.save.mode).craft;
    return { cash: r.cash ? r.cash * m : 0, pp: r.pp ? Math.ceil(r.pp * m) : 0 };
  }
  canCraft(r: (typeof RECIPES)[number]) {
    const c = this.recipeCost(r);
    return r.needs.every(([id, n]) => (this.save.inv[id] ?? 0) >= n) && this.cash.gte(c.cash) && this.save.pp >= c.pp;
  }
  craft(rid: string): boolean {
    const r = RECIPES.find((x) => x.id === rid);
    if (!r || !this.canCraft(r)) return false;
    const c = this.recipeCost(r);
    for (const [id, n] of r.needs) { this.save.inv[id] -= n; if (!this.save.inv[id]) delete this.save.inv[id]; }
    if (c.cash) this.spend(c.cash);
    if (c.pp) this.save.pp -= c.pp;
    this.give(r.out);
    if (ITEM[r.out].source === "evolved") this.bump("tempers"); else this.bump("crafts");
    this.toast(`Made ${ITEM[r.out].name}`, "rare");
    this.emit();
    return true;
  }

  // ----- import / export / reset -----
  exportText() { this.flush(); return btoa(unescape(encodeURIComponent(JSON.stringify(this.save)))); }
  importText(t: string) {
    const s = migrate(JSON.parse(decodeURIComponent(escape(atob(t.trim())))));
    if (!s) throw new Error("That doesn't look like a Smeltspire save");
    this.persist();
    localStorage.setItem(this.key(s.mode), JSON.stringify(s));
    this.load(s.mode);
  }
  wipeMode(m: ModeId) {
    localStorage.removeItem(this.key(m));
    if (m === this.save.mode) this.load(m);
  }
  /** Saves of every mode (for the all-modes stats and the mode picker). */
  allSaves(): Partial<Record<ModeId, SaveData>> {
    const out: Partial<Record<ModeId, SaveData>> = {};
    for (const m of MODES) {
      if (m.id === this.save?.mode) { this.flush(); out[m.id] = this.save; continue; }
      try { const raw = localStorage.getItem(this.key(m.id)); if (raw) out[m.id] = migrate(JSON.parse(raw)) ?? undefined; } catch { /* skip */ }
    }
    return out;
  }
}

function s_srcId(s: SaveData, uid: number) { const p = s.placed.find((q) => q.uid === uid); return p?.id; }
function fmtShort(d: Decimal) { const e = d.exponent + Math.log10(Math.max(1e-300, d.mantissa)); if (e < 3) return Math.floor(d.toNumber()).toString(); const S = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc"]; const t = Math.floor(e / 3); if (t < S.length) return (Math.pow(10, e - t * 3)).toFixed(1) + S[t]; return Math.pow(10, e - Math.floor(e)).toFixed(1) + "e" + Math.floor(e); }

export function migrate(raw: unknown): SaveData | null {
  if (!raw || typeof raw !== "object") return null;
  const s = raw as SaveData;
  if (!s.mode || !MODES.some((m) => m.id === s.mode)) return null;
  const base = newSave(s.mode);
  const out = { ...base, ...s, settings: { ...base.settings, ...s.settings }, rec: { ...base.rec, ...s.rec }, history: { ...base.history, ...s.history }, starts: { ...base.starts, ...s.starts } } as SaveData;
  for (const k of SCOPES) out.c[k] = { ...blankCounters(), ...(s.c?.[k] ?? {}) };
  if (out.rec.fastestLifeMs >= 1e300) out.rec.fastestLifeMs = Infinity;
  if (out.rec.fastestPrestigeMs >= 1e300) out.rec.fastestPrestigeMs = Infinity;
  if (out.rec.fastestAscMs >= 1e300) out.rec.fastestAscMs = Infinity;
  out.v = SAVE_VERSION;
  return out;
}

export const store = new Store();
if (typeof window !== "undefined") (window as unknown as { ss: Store }).ss = store;
export type { Store };
