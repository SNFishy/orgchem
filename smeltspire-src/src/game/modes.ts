// Six difficulty modes. Each has its own save; switch any time from the Modes screen.
// "factor" is how long the first Prestige should take compared with Normal (the pacing sim checks it).
export type ModeId = "baby" | "easy" | "normal" | "medium" | "hard" | "insane";
export interface Mode {
  id: ModeId; name: string; factor: number; color: string; blurb: string;
  /** × on every shop price */ price: number;
  /** × on every rebirth price */ rebirth: number;
  /** log10 bonus on all income (tuned by the pacing sim) */ incomeLog: number;
  /** base factory size in tiles (square) */ grid: number;
  /** × on crafting and evolving costs */ craft: number;
  /** × on rare rolls from rebirths and crates */ luck: number;
  /** × on prestige points earned */ pp: number;
}
export const MODES: Mode[] = [
  { id: "baby", name: "Baby", factor: 0.1, color: "#8fe3ff", blurb: "Gentle. Huge income, cheap rebirths, roomy base.", price: 0.5, rebirth: 0.05, incomeLog: 1.23, grid: 26, craft: 0.5, luck: 0.85, pp: 1 },
  { id: "easy", name: "Easy", factor: 0.4, color: "#7be08a", blurb: "Relaxed pace with a full-size base.", price: 1, rebirth: 0.4, incomeLog: 0.8, grid: 24, craft: 0.75, luck: 0.95, pp: 1 },
  { id: "normal", name: "Normal", factor: 1, color: "#ffd166", blurb: "The intended experience.", price: 1, rebirth: 1, incomeLog: 0, grid: 22, craft: 1, luck: 1, pp: 1 },
  { id: "medium", name: "Medium", factor: 1.75, color: "#ff9f43", blurb: "Shop ×1.5, rebirths ×2, a smaller base, better loot.", price: 1.5, rebirth: 2, incomeLog: -0.1, grid: 20, craft: 1.5, luck: 1.15, pp: 1.25 },
  { id: "hard", name: "Hard", factor: 3, color: "#ff5e5b", blurb: "Shop ×2.5, rebirths ×4, a tight base, rare loot is likelier.", price: 2.5, rebirth: 4, incomeLog: -0.2, grid: 18, craft: 2, luck: 1.35, pp: 1.6 },
  { id: "insane", name: "Insane", factor: 5, color: "#c56cff", blurb: "Shop ×4, rebirths ×8, a cramped base. For the brave.", price: 4, rebirth: 8, incomeLog: -0.3, grid: 16, craft: 3, luck: 1.6, pp: 2 },
];
export const modeOf = (id: ModeId) => MODES.find((m) => m.id === id)!;
