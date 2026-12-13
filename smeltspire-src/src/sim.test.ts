declare const process: { env: Record<string, string | undefined>; stderr: { write(s: string): void } };
import { simulate } from "./game/pacing";
import { MODES } from "./game/modes";
test("pacing", () => {
  const only = process.env.MODES?.split(",");
  const hours = +(process.env.HOURS ?? 200);
  const stop = (process.env.STOP ?? "prestige") as "prestige" | "ascension";
  for (const m of MODES) {
    if (only && !only.includes(m.id)) continue;
    const t0 = Date.now();
    const r = simulate(m.id, { seed: +(process.env.SEED ?? 7), hours, stopAt: stop, verbose: !!process.env.V });
    process.stderr.write("\n" + [m.id.padEnd(7), Object.entries(r.marks).map(([k, v]) => `${k} ${v < 1 ? (v * 60).toFixed(1) + "m" : v.toFixed(1) + "h"}`).join(" · "), `| rebirths ${r.rebirths} P ${r.prestiges} A ${r.ascensions}`, r.log.join(" "), `(${Date.now() - t0}ms)`].join(" "));
  }
}, 600000);
