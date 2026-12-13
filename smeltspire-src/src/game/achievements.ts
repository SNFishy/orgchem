// Awards: each one adds +2% to all income, for good.
import type { SaveData } from "./types";
import { ALL_ITEMS } from "./items";
import { lg } from "./num";

export interface Award { id: string; name: string; desc: string; test: (s: SaveData) => boolean; group: string }
const A: Award[] = [];
const add = (group: string, id: string, name: string, desc: string, test: (s: SaveData) => boolean) => A.push({ id, group, name, desc, test });

for (const n of [1, 10, 50, 100, 250, 500, 750, 1000, 2500, 5000, 10000]) add("Lives", "life-" + n, `Life ${n.toLocaleString()}`, `Reach life ${n.toLocaleString()}`, (s) => s.life >= n || s.c.all.lives >= n);
for (const n of [1, 10, 100, 500, 1000, 5000]) add("Prestige", "p-" + n, n === 1 ? "Crowned" : `${n.toLocaleString()} prestiges`, `Prestige ${n.toLocaleString()} times in total`, (s) => s.c.all.prestiges >= n);
for (const n of [1, 5, 25, 100]) add("Ascension", "a-" + n, n === 1 ? "Ascended" : `${n} ascensions`, `Ascend ${n} times in total`, (s) => s.c.all.ascensions >= n);
for (const n of [1, 5]) add("Reincarnation", "r-" + n, n === 1 ? "Born again" : `${n} reincarnations`, `Reincarnate ${n} times`, (s) => s.c.all.reincarnations >= n);
for (const e of [3, 6, 12, 24, 50, 100, 200, 300]) add("Cash", "cash-" + e, `$1e${e} earned`, `Earn $1e${e} in total`, (s) => lg(s.c.all.cash) >= e);
for (const n of [100, 10000, 1e6, 1e8]) add("Ore", "ore-" + n, `${n.toLocaleString()} ore sold`, `Sell ${n.toLocaleString()} ore`, (s) => s.c.all.sold >= n);
for (const n of [1, 25, 250, 2500]) add("Pods", "crate-" + n, `${n.toLocaleString()} pods`, `Open ${n.toLocaleString()} supply pods`, (s) => s.c.all.crates >= n);
add("Pods", "void-pod", "Into the void", "Open a Void Pod", (s) => s.rec.bestCrate >= 4);
for (const n of [1, 10, 50]) add("Foundry", "craft-" + n, `${n} crafts`, `Craft ${n} items in the Foundry`, (s) => s.c.all.crafts >= n);
for (const n of [1, 10, 40]) add("Foundry", "temper-" + n, `${n} tempered`, `Temper ${n} items`, (s) => s.c.all.tempers >= n);
for (const n of [25, 75, 150, ALL_ITEMS.length]) add("Collection", "disc-" + n, n === ALL_ITEMS.length ? "Every machine" : `${n} machines found`, `Own ${n} different items`, (s) => Object.keys(s.discovered).length >= n);
for (const n of [10, 100, 1000]) add("Rebirth", "skip-" + n, `Skip ${n} lives`, `Skip ${n} lives in one rebirth`, (s) => s.rec.mostLives > n);
add("Rebirth", "speed-life", "Speed smelter", "Finish a life in under 10 seconds", (s) => s.rec.fastestLifeMs < 10000);
for (const h of [1, 10, 50, 200]) add("Time", "play-" + h, `${h}h played`, `Play ${h} hours on this mode`, (s) => s.c.all.playMs >= h * 3600e3);
for (const n of [1e3, 1e5, 1e7]) add("Upgrades", "ups-" + n, `${n.toLocaleString()} upgrades`, `Upgrade ore ${n.toLocaleString()} times`, (s) => s.c.all.upgrades >= n);

export const AWARDS = A;
export const awardCount = (s: SaveData) => Object.keys(s.ach).length;
