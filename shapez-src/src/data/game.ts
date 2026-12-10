// Game reference data, taken from shapez2.wiki.gg (Milestones and Operator Level pages, December 2026).
// The app lets you replace this with your own export from the `debug.export-game-data` console command.

export type ScenarioId = "regular" | "hard" | "insane" | "hexagonal";

export interface GoalLineDef { id: string; name: string; base: number; growth: number; capLevel: number; shape?: string }
export interface Scenario { id: ScenarioId; name: string; maxLayers: number; parts: 4 | 6; lines: GoalLineDef[] }

export const LEVEL_CAP_AMOUNT = 2_147_482_600;

const line = (name: string, base: number, growth: number, capLevel: number, shape?: string): GoalLineDef =>
  ({ id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), name, base, growth, capLevel, shape });

export const SCENARIOS: Record<ScenarioId, Scenario> = {
  regular: {
    id: "regular", name: "Regular", maxLayers: 4, parts: 4,
    lines: [
      line("Fluids & Painting", 15000, 18, 72, "RbRbRbRb:CrCrCrCr"),
      line("Trains", 12000, 17, 78, "RuRgRuRg:SbSbSbSb"),
      line("Pin Pusher", 10000, 16, 83, "RbCbCbCb:RuCuCuCu:WgWrWgWr"),
      line("Color Mixing", 8000, 16, 85, "SuP-P-Su:P-P-P-P-:RbCgCgRb"),
      line("3rd Platform Floor", 8000, 16, 85, "CcCcP-P-:WwWwCcCc:----WwWw"),
      line("Crystals", 8000, 15, 90, "RyP-RyP-:SwRuSwRu"),
      line("Train Delivery", 8000, 15, 90, "RrcrWrcr:CwcwCwcw"),
      line("Final Qualification", 8000, 15, 90, "cwRwcwCw:cwcwcwcw:CcCcCcCc:CcCcCcCc"),
      line("ROS (No Crystals)", 1000, 5, 299),
      line("ROS (With Crystals)", 1000, 4, 372),
    ],
  },
  hard: {
    id: "hard", name: "Hard", maxLayers: 4, parts: 4,
    lines: [
      line("Fluids & Painting", 15000, 18, 72, "RuRuCuCu:RbRbCrCr"), line("Trains", 12000, 17, 78, "RrRuRrRu:RuRrRuRr:SrSgSrSg"), line("Color Mixing", 10000, 16, 83, "SrSrSrSr:WbWbWbWb:RuCuRuCu:RgCgCgCg"),
      line("Pin Pusher", 8000, 16, 85, "--SmSm--:SrRmRmCm:----CwCw"), line("3rd Platform Floor", 8000, 16, 85, "P-CcRcCc:P-CwRwCw:RwWrP-Wr:P---Wr--"), line("Crystals", 8000, 15, 90, "CyCyCyCy:P-CrCrP-:P-P-P-P-:WyRwRwWy"),
      line("Train Delivery", 8000, 15, 90, "WwcbWwcb:P-cwP-cw:WgP---P-"), line("Final Qualification", 8000, 15, 90, "cwRwcwcw:cwCwcwcw:cccccccc"),
      line("ROS (No Crystals)", 1500, 5, 291), line("ROS (With Crystals)", 1500, 4, 362),
    ],
  },
  insane: {
    id: "insane", name: "Insane", maxLayers: 5, parts: 4,
    lines: [
      line("Fluids & Painting", 15000, 18, 72, "CuRbCuRb:CrRuCrRu:CuRbCuRb:CuRuCuRu"), line("Trains", 12000, 17, 78, "RuCbCuRb:SgWrWrSg:WrCgCgWr:WrCrCrWr"), line("Color Mixing", 10000, 16, 83, "SbSrSbRr:WrRrWrSb:CgRuCgWr:CuWgCuWu"),
      line("Pin Pusher 1", 10000, 16, 83), line("Pin Pusher 2", 10000, 16, 83), line("3rd Platform Floor", 8000, 16, 85),
      line("Crystals 1", 8000, 14, 96), line("Crystals 2", 8000, 14, 96), line("Train Delivery", 8000, 15, 90),
      line("Final Qualification", 8000, 10, 132), line("ROS (No Crystals)", 2000, 7, 206), line("ROS (With Crystals)", 2000, 4, 355),
    ],
  },
  hexagonal: {
    id: "hexagonal", name: "Hexagonal", maxLayers: 4, parts: 6,
    lines: [
      line("Fluids & Painting", 10000, 14, 94), line("Trains", 10000, 15, 88), line("Color Mixing", 10000, 14, 94),
      line("Pin Pusher", 10000, 13, 101), line("3rd Platform Floor", 8000, 16, 85), line("Crystals", 10000, 12, 109),
      line("Train Delivery", 8000, 15, 90), line("Final Qualification", 10000, 10, 129),
      line("ROS (No Crystals)", 1000, 5, 299), line("ROS (With Crystals)", 1000, 4, 372),
    ],
  },
};

/** Shapes needed to finish the next level of a goal line (approximation of the wiki formula). */
export function requirement(def: GoalLineDef, level: number): number {
  if (level >= def.capLevel) return LEVEL_CAP_AMOUNT;
  return Math.min(LEVEL_CAP_AMOUNT, Math.round(def.base * Math.pow(1 + def.growth / 100, level)));
}

/** Total shapes delivered to reach a level from 0. */
export function cumulative(def: GoalLineDef, level: number): number {
  let t = 0;
  for (let l = 0; l < level; l++) t += requirement(def, l);
  return t;
}

export interface Reward { platformUnits: number; blueprintPoints: number; researchPoints: number }
export function reward(level: number, scenario: ScenarioId): Reward {
  const tier = level < 10 ? 0 : level < 25 ? 1 : 2;
  const pu: Record<ScenarioId, number[]> = { regular: [25, 50, 100], hard: [25, 50, 100], insane: [40, 75, 150], hexagonal: [25, 50, 100] };
  return { platformUnits: pu[scenario][tier], blueprintPoints: [25000, 50000, 100000][tier], researchPoints: [2, 4, 10][tier] };
}

export interface MilestoneDef { n: number; name: string; unlocks: string[]; shapes: { code: string; amount: number; goalLine?: boolean }[] }

const sh = (code: string, amount: number, goalLine = false) => ({ code, amount, goalLine });

// Regular scenario (milestones #0 to #3 are shared with the Operator Badge tutorial).
export const MILESTONES: MilestoneDef[] = [
  { n: 0, name: "Rotate & Cut", unlocks: ["Conveyor Belt", "Extractor", "Half Destroyer", "90° Rotator", "Belt Launcher/Catcher"], shapes: [] },
  { n: 1, name: "Stacker & 2nd Floor", unlocks: ["Stacker", "Conveyor Lift", "2nd Floor", "Side Upgrades"],
    shapes: [sh("CuCuCuCu", 10), sh("CuCu----", 40), sh("Cu------", 60), sh("RuRuRuRu", 10), sh("RuRu----", 40)] },
  { n: 2, name: "Blueprints", unlocks: ["Blueprints"],
    shapes: [sh("RuRuRuRu:CuCuCuCu", 240), sh("RuRu----:CuCu----", 400), sh("Ru------:Cu------", 720), sh("Ru------", 240), sh("Ru------:Ru------", 400), sh("Ru--Ru--", 720)] },
  { n: 3, name: "Space Platforms", unlocks: ["Space Belt", "Foundation", "Shape Miner", "Space Platforms", "2nd Platform Floor"],
    shapes: [sh("Cu--Cu--", 320), sh("RuCuRuCu", 320), sh("RuRuRuRu:RuCuRuCu", 640), sh("RuRuRuRu:RuCuRuCu:Cu--Cu--", 960)] },
  { n: 4, name: "Fluids & Painting", unlocks: ["Painter", "Pump", "Pipes", "Fluid Miner", "Operator Level"],
    shapes: [sh("CrCr----", 1200), sh("CrCrCrCr", 2000), sh("RbRbRbRb:CrCrCrCr", 8000, true), sh("Rb------", 1200), sh("RbRb----", 2000)] },
  { n: 5, name: "Trains", unlocks: ["Locomotive", "Rails", "Train Launcher/Catcher", "Shape Wagon", "Trains"],
    shapes: [sh("RgRgRgRg", 3000), sh("RuRgRuRg", 4000), sh("RuRgRuRg:SbSbSbSb", 14000, true), sh("SuSuSuSu", 3000), sh("SbSbSbSb", 4000)] },
  { n: 6, name: "Pin Pusher", unlocks: ["Pin Pusher"],
    shapes: [sh("--Wr--Wr", 4000), sh("WgWrWgWr", 5000), sh("RbCbCbCb:RuCuCuCu:WgWrWgWr", 30000, true), sh("RbCbCbCb", 4000), sh("RbCbCbCb:RuCuCuCu", 5000)] },
  { n: 7, name: "Color Mixing", unlocks: ["Color Mixer", "Secondary & Tertiary Colors"],
    shapes: [sh("P-P-P-P-:RbRbRbRb", 6000), sh("Su----Su:P-----P-:Rb----Rb", 8000), sh("SuP-P-Su:P-P-P-P-:RbCgCgRb", 35000, true), sh("--P-P---:--CgCg--", 6000), sh("--P-P---:--P-P---:--CgCg--", 8000)] },
  { n: 8, name: "3rd Platform Floor", unlocks: ["3rd Platform Floor"],
    shapes: [sh("CcCc----", 7000), sh("CcCcP-P-:----CcCc", 10000), sh("CcCcP-P-:WwWwCcCc:----WwWw", 45000, true), sh("WyWyWyWy", 7000), sh("WwWw----", 10000)] },
  { n: 9, name: "Crystals", unlocks: ["Crystal Generator", "Crystals"],
    shapes: [sh("Ry--Ry--", 9000), sh("RyP-RyP-:--Ru--Ru", 12000), sh("RyP-RyP-:SwRuSwRu", 60000, true), sh("Sb--Sb--", 9000), sh("Sm--Sm--", 12000)] },
  { n: 10, name: "Train Delivery", unlocks: ["Train Vortex Delivery"],
    shapes: [sh("Rr--Wr--", 10000), sh("RrcrWrcr", 12000), sh("RrcrWrcr:CwcwCwcw", 90000, true), sh("Cy--Cy--", 10000), sh("Cw--Cw--", 12000)] },
  { n: 11, name: "Final Qualification", unlocks: ["Infinite Goals"],
    shapes: [sh("--Rm--Cm", 6000), sh("--Rw--Cw", 10000), sh("cwRwcwCw:cwcwcwcw:CcCcCcCc:CcCcCcCc", 150000, true), sh("P-P-P-P-:CuCuCuCu:CuCuCuCu", 6000), sh("P-P-P-P-:CcCcCcCc:CcCcCcCc", 10000)] },
];

/** Colour mixing (Color Mixer). */
export const MIX: Record<string, [string, string]> = {
  y: ["r", "g"], m: ["r", "b"], c: ["g", "b"], w: ["y", "b"],
};
export function colorRecipe(c: string): string {
  if (c === "w") return "white = yellow + blue (or any secondary + the primary it's missing)";
  const m = MIX[c];
  if (!m) return "";
  const n: Record<string, string> = { r: "red", g: "green", b: "blue", y: "yellow" };
  return `${{ y: "yellow", m: "magenta", c: "cyan" }[c as "y"]} = ${n[m[0]]} + ${n[m[1]]}`;
}

// Hard scenario milestones #4–#11 (shapez2.wiki.gg). The first milestones are the shared tutorial.
export const MILESTONES_HARD: MilestoneDef[] = [
  ...MILESTONES.slice(0, 4),
  { n: 4, name: "Fluids & Painting", unlocks: ["Painter", "Fluids", "Operator Level"], shapes: [sh("Cr--Cr--", 1200), sh("Cu--Cu--:Cr--Cr--", 2000), sh("RuRuCuCu:RbRbCrCr", 8000, true), sh("Rb--Rb--", 1200), sh("Ru--Ru--:Rb--Rb--", 2000)] },
  { n: 5, name: "Trains", unlocks: ["Trains"], shapes: [sh("RrRrRuRu", 3000), sh("RrRrRuRu:RuRuRrRr", 4000), sh("RrRuRrRu:RuRrRuRr:SrSgSrSg", 14000, true), sh("Sg--Sg--", 3000), sh("SrSgSrSg", 4000)] },
  { n: 6, name: "Color Mixing", unlocks: ["Color Mixer"], shapes: [sh("RgCgCgCg", 6000), sh("SrSrSrSr:RgCgCgCg", 8000), sh("SrSrSrSr:WbWbWbWb:RuCuRuCu:RgCgCgCg", 25000, true), sh("WbWbWbWb", 6000), sh("WbWbWbWb:RuCuRuCu", 8000)] },
  { n: 7, name: "Pin Pusher", unlocks: ["Pin Pusher"], shapes: [sh("CbRbRbCb:Cu----Cu", 4000), sh("CmRmRmCm:Cw----Cw", 5000), sh("--SmSm--:SrRmRmCm:----CwCw", 30000, true), sh("SrSrSr--", 4000), sh("SrSmSm--", 5000)] },
  { n: 8, name: "3rd Platform Floor", unlocks: ["3rd Platform Floor"], shapes: [sh("P-CcRcCc", 7000), sh("P-CcRcCc:P-CwRwCw:Rw------", 10000), sh("P-CcRcCc:P-CwRwCw:RwWrP-Wr:P---Wr--", 45000, true), sh("P-WuP-Wu:Wu--Wu--", 7000), sh("P-WrP-Wr:Wr--Wr--", 10000)] },
  { n: 9, name: "Crystals", unlocks: ["Crystal Generator"], shapes: [sh("----CyCy", 9000), sh("----CyCy:------P-:------P-:------Wy", 12000), sh("CyCyCyCy:P-CrCrP-:P-P-P-P-:WyRwRwWy", 60000, true), sh("--Cr----:--P-----:--Ru----", 9000), sh("--CrCr--:--P-P---:--RwRw--", 12000)] },
  { n: 10, name: "Train Delivery", unlocks: ["Train Vortex Delivery"], shapes: [sh("RucbRucb:RucwRucw", 10000), sh("WwcbWwcb:--cw--cw", 12000), sh("WwcbWwcb:P-cwP-cw:WgP---P-", 90000, true), sh("Wgcgcgcg", 10000), sh("P-P-P-P-:Wgcgcgcg", 12000)] },
  { n: 11, name: "Final Qualification", unlocks: ["Infinite Goals"], shapes: [sh("cwRwcwcw", 10000), sh("cwRwcwcw:cwCwcwcw", 15000), sh("cwRwcwcw:cwCwcwcw:cccccccc", 150000, true), sh("P-P-P-P-:crcrcrCu", 10000), sh("P-P-----", 15000)] },
];

// Insane: only the first milestones are on the wiki page in readable form.
export const MILESTONES_INSANE: MilestoneDef[] = [
  { n: 1, name: "Fluids & Painting", unlocks: ["Painter", "Fluids"], shapes: [sh("Cu--Cu--:Cr--Cr--", 1200), sh("Cu--Cu--:Cr--Cr--:Rb--Rb--:Ru--Ru--", 2000), sh("CuRbCuRb:CrRuCrRu:CuRbCuRb:CuRuCuRu", 8000, true), sh("Rb--Rb--:Ru--Ru--", 1200), sh("Rb--Rb--:Ru--Ru--:Cu--Cu--:Cu--Cu--", 2000)] },
  { n: 2, name: "Trains", unlocks: ["Trains"], shapes: [sh("Ru----Rb", 3000), sh("RuCbCuRb:--WrWr--", 4000), sh("RuCbCuRb:SgWrWrSg:WrCgCgWr:WrCrCrWr", 14000, true), sh("WrCrWrCr", 3000), sh("SgCgSgCg:WrCrWrCr", 4000)] },
  { n: 3, name: "Color Mixing", unlocks: ["Color Mixer"], shapes: [sh("SbSrSbSb", 6000), sh("SbSrSbSb:WrRrWrWr", 6000), sh("SbSrSbRr:WrRrWrSb:CgRuCgWr:CuWgCuWu", 24000, true), sh("CgRuCgRr", 6000), sh("CgRuCgRr:CuWgCuWu", 6000)] },
];

export const MILESTONES_BY: Record<ScenarioId, { list: MilestoneDef[]; note?: string }> = {
  regular: { list: MILESTONES },
  hard: { list: MILESTONES_HARD, note: "Milestones #0–#3 are the shared tutorial." },
  insane: { list: MILESTONES_INSANE, note: "Only the first Insane milestones are on the wiki in a readable form. Import your game data (debug.export-game-data) to fill in the rest." },
  hexagonal: { list: [], note: "The wiki doesn't list Hexagonal milestone shapes in text form yet. Import your game data to fill these in." },
};
