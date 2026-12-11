// Pinned collection goals: pick a mineral, a shape or a colour and aim for its next mastery tier.
import { COLOURS, HABITS, MINERALS, MINERAL_COUNT, PER_MINERAL, TINTS, TONES } from "../gen/catalog";
import { ITEM_BY_ID } from "./defs";
import { MASTERY, thresholds, tierOf } from "./museum";
import { lootPotion } from "./potions";
import { Rng, hash32 } from "../gen/rng";
import { addShards, derived, give, store } from "./store";
import type { SaveData } from "./types";

export type GoalKind = "mineral" | "shape" | "colour";
export const MAX_GOALS = 3;
export const goalSize = (kind: GoalKind) => (kind === "mineral" ? PER_MINERAL : kind === "shape" ? MINERAL_COUNT * TINTS.length : MINERAL_COUNT * HABITS.length * TONES.length);
export const goalName = (kind: GoalKind, id: number) => (kind === "mineral" ? MINERALS[id].name : kind === "shape" ? HABITS[id].name : COLOURS[id].name);

let cache: { s: SaveData; codex: number; shape: number[]; colour: number[] } | null = null;
/** Crystals found per shape and per base colour, across every mineral. */
export function sliceCounts(s: SaveData) {
  const codex = derived(s).codex;
  if (cache && cache.s === s && cache.codex === codex) return cache;
  const shape = new Array(HABITS.length).fill(0), colour = new Array(COLOURS.length).fill(0);
  for (const k in s.own) {
    if (!s.own[+k]) continue;
    const r = +k % PER_MINERAL;
    shape[Math.floor(r / TINTS.length)]++;
    colour[Math.floor((r % TINTS.length) / TONES.length)]++;
  }
  cache = { s, codex, shape, colour };
  return cache;
}
export function goalFound(s: SaveData, kind: GoalKind, id: number) {
  if (kind === "mineral") return derived(s).perMineral[id];
  const c = sliceCounts(s);
  return kind === "shape" ? c.shape[id] : c.colour[id];
}
/** Where a goal stands: found, the target and how far along. */
export function goalState(s: SaveData, g: SaveData["x"]["goals"][number]) {
  const size = goalSize(g.kind);
  const found = goalFound(s, g.kind, g.id);
  const th = thresholds(size);
  const target = th[Math.min(9, g.tier)];
  const from = g.tier ? th[g.tier - 1] : 0;
  return { found, target, frac: Math.max(0, Math.min(1, (found - from) / Math.max(1, target - from))), tier: g.tier };
}
export const goalReward = (tier: number) => Math.round(300 * Math.pow(2.2, tier));

export function pinGoal(kind: GoalKind, id: number): string | null {
  const s = store.save;
  if (s.x.goals.some((g) => g.kind === kind && g.id === id)) return "Already pinned";
  if (s.x.goals.length >= MAX_GOALS) return `You can pin up to ${MAX_GOALS} goals`;
  const t = tierOf(goalFound(s, kind, id), goalSize(kind)) + 1;
  if (t > 9) return "That one is already Prismatic";
  s.x.goals.push({ kind, id, tier: t, at: Date.now() });
  store.dirty = true;
  store.emit();
  return null;
}
export function unpinGoal(i: number) {
  store.save.x.goals.splice(i, 1);
  store.dirty = true;
  store.emit();
}
/** Pay out any goal that's been reached; it then moves on to the next tier. */
export function checkGoals(s: SaveData) {
  for (let i = s.x.goals.length - 1; i >= 0; i--) {
    const g = s.x.goals[i];
    let st = goalState(s, g);
    while (st.found >= st.target && g.tier <= 9) {
      const shards = goalReward(g.tier);
      addShards(s, shards, "goals");
      const r = new Rng(hash32(s.seed, "goal", s.x.goalsDone, g.id));
      const potion = lootPotion(r, g.tier < 3 ? 0 : g.tier < 6 ? 1 : 2);
      give(s, potion);
      s.x.goalsDone++;
      store.toast({ kind: "good", title: `Goal reached: ${goalName(g.kind, g.id)} ${MASTERY[g.tier].name}`, body: `+${shards.toLocaleString()} shards and a ${ITEM_BY_ID[potion].name}` });
      g.tier++;
      if (g.tier > 9) { s.x.goals.splice(i, 1); break; }
      st = goalState(s, g);
    }
  }
}
