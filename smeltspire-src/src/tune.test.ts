// Finds each mode's income offset so its first Prestige takes `factor` × Normal's time. Run: npx vitest run src/tune.test.ts
declare const process: { env: Record<string, string | undefined>; stderr: { write(s: string): void } };
import { simulate } from "./game/pacing";
import { MODES } from "./game/modes";
const seeds = [1, 2, 3];
const avg = (mode: (typeof MODES)[number]["id"], extra: number) => seeds.map((s) => simulate(mode, { hours: 1500, seed: s, stopAt: "prestige", extraIncomeLog: extra }).marks.prestige1 ?? 1500).reduce((a, b) => a + b, 0) / seeds.length;
test("tune", () => {
  const base = avg("normal", 0);
  process.stderr.write(`\nnormal ${base.toFixed(2)}h\n`);
  for (const m of MODES) {
    if (m.id === "normal" || (process.env.MODES && !process.env.MODES.split(",").includes(m.id))) continue;
    const target = base * m.factor;
    let lo = -4, hi = 4; // extra income offset on top of the current one
    for (let i = 0; i < 9; i++) { const mid = (lo + hi) / 2; const t = avg(m.id, mid); if (t > target) lo = mid; else hi = mid; }
    const best = (lo + hi) / 2;
    process.stderr.write(`${m.id} target ${target.toFixed(1)}h -> incomeLog ${(m.incomeLog + best).toFixed(3)} (got ${avg(m.id, best).toFixed(1)}h)\n`);
  }
}, 3600000);
