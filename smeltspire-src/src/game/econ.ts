// The economy in one place, shared by the game and the pacing simulation.
// Big values are handled as powers of ten (log10) so they never overflow.
import { modeOf, type ModeId } from "./modes";

export const ECON = {
  priceBase: 4, // log10 of the first rebirth price on Normal (1e4)
  priceStep: 0.05, // decades added to the rebirth price per life
  lifeStep: 0, // decades of income multiplier per life (none: rebirth rewards carry you)
  prestigeLives: 1000, // lives needed to Prestige
  ascPrestiges: 1000, // prestiges needed to Ascend
  reincAscensions: 100, // ascensions needed to Reincarnate
  prestigeCountLog: 0.05, // decades of income per prestige this ascension
  ascCountLog: 3, // decades of income per ascension this reincarnation
  reincCountLog: 50, // decades of income per reincarnation
  baseUpCap: 12, // how many upgrader types can touch one ore
};

export interface Layers { life: number; prestiges: number; ascensions: number; reincarnations: number }
export type Levels = Record<string, number>;

/** Rebirth price (log10) at this life. */
export function priceLog(life: number, mode: ModeId, lv: Levels): number {
  const step = ECON.priceStep * (1 - 0.02 * (lv["a-thin"] ?? 0));
  return ECON.priceBase + step * life + Math.log10(modeOf(mode).rebirth);
}
export const priceStepOf = (lv: Levels) => ECON.priceStep * (1 - 0.02 * (lv["a-thin"] ?? 0));
/** Lives gained if you rebirth now with this much cash (log10). 0 = can't afford. */
export function livesFor(cashLog: number, life: number, mode: ModeId, lv: Levels): number {
  const p = priceLog(life, mode, lv);
  if (!(cashLog >= p)) return 0;
  return 1 + Math.floor((cashLog - p) / priceStepOf(lv) + 1e-9) + (lv.momentum ?? 0);
}
export const prestigeGain = (life: number) => (life >= ECON.prestigeLives ? Math.floor(life / ECON.prestigeLives) : 0);
export const ascGain = (prestiges: number) => (prestiges >= ECON.ascPrestiges ? Math.floor(prestiges / ECON.ascPrestiges) : 0);
export const reincGain = (asc: number) => (asc >= ECON.reincAscensions ? Math.floor(asc / ECON.reincAscensions) : 0);
/** Prestige Points for a prestige that gains `g` prestiges at life `life`. */
export const ppFor = (g: number, life: number, mode: ModeId, lv: Levels) => Math.floor(g * Math.pow(life / ECON.prestigeLives, 0.5) * modeOf(mode).pp * Math.pow(2, lv["a-pp"] ?? 0) * 3);
export const shardsFor = (g: number, prestiges: number, lv: Levels) => Math.floor(g * Math.pow(prestiges / ECON.ascPrestiges, 0.5) * Math.pow(2, lv["k-shards"] ?? 0) * 2);
export const karmaFor = (g: number) => g;

/** All income multipliers as a power of ten, broken down for the stats screen. */
export function incomeParts(L: Layers, mode: ModeId, lv: Levels, achievements: number, boostLog = 0) {
  return {
    life: ECON.lifeStep * L.life,
    prestige: ECON.prestigeCountLog * L.prestiges,
    ascension: ECON.ascCountLog * L.ascensions,
    reincarnation: ECON.reincCountLog * L.reincarnations,
    heat: (lv.heat ?? 0) * Math.log10(3),
    celestial: (lv["a-income"] ?? 0) * 4,
    karma: (lv["k-income"] ?? 0) * 12,
    mode: modeOf(mode).incomeLog,
    awards: achievements * Math.log10(1.02),
    boost: boostLog,
  };
}
export const incomeLog = (...a: Parameters<typeof incomeParts>) => Object.values(incomeParts(...a)).reduce((x, y) => x + y, 0);
export const upCap = (lv: Levels) => ECON.baseUpCap + (lv.upcap ?? 0);
export const gridSize = (mode: ModeId, lv: Levels) => modeOf(mode).grid + (lv.grid ?? 0);
/** Cash at the start of a life: enough to skip the first stretch of rebuilding. */
export const startCashLog = (pLog: number, lv: Levels) => Math.max(1, Math.min(pLog - 1, pLog - 8 + (lv.start ?? 0) * 0.5));
export const oreCap = (lv: Levels) => 450 + 100 * (lv.orecap ?? 0);
export const headLife = (lv: Levels) => Math.min(900, (lv.head ?? 0) * 30);
export const offlineRate = (lv: Levels) => 0.25 + 0.075 * (lv.night ?? 0);
export const offlineHours = (lv: Levels) => 2 + (lv.night ?? 0);
export const rewardLuck = (mode: ModeId, lv: Levels) => modeOf(mode).luck * (1 + 0.15 * (lv.luck ?? 0));
