// Total found: how many of everything you've ever grown, by variant, colour, tone, shape, mutation, mineral and more.
import { useMemo, useState } from "react";
import { COLOURS, FAMILIES, HABITS, MINERALS, PER_MINERAL, TIERS, TINTS, TONES, TRACES, VARIANTS, crystal } from "../gen/catalog";
import { MUTATIONS } from "../game/extras-data";
import { useGame, useSlowKey } from "../game/store";
import { mineralTiers, mutTimesAll, sweptCount } from "../game/sweep-core";
import { useUI } from "../App";
import { HBars } from "./charts";
import { Seg, Stat, fmt } from "./common";
import { FamilyIcon, HabitIcon, MutIcon } from "./icons";

type By = "variants" | "colours" | "tones" | "shapes" | "mutations" | "minerals" | "traces" | "families" | "rarity";

export function Totals() {
  const s = useGame();
  const ui = useUI();
  const [by, setBy] = useState<By>("variants");
  const slow = useSlowKey(`${s.counters.crystals}|${s.x.planted}|${s.counters.geodes}`);
  const t = useMemo(() => {
    const variant = new Array(8).fill(0), colour = new Array(COLOURS.length).fill(0), tone = new Array(TONES.length).fill(0);
    const shape = new Array(HABITS.length).fill(0), mineral = new Array(MINERALS.length).fill(0), trace = new Array(TRACES.length).fill(0);
    const family = new Array(FAMILIES.length).fill(0), tier = new Array(TIERS.length).fill(0);
    let total = 0;
    for (const k in s.x.fc) {
      const id = +k;
      const n = s.x.fc[id].reduce((a, b) => a + b, 0);
      if (!n) continue;
      total += n;
      s.x.fc[id].forEach((c, v) => (variant[v] += c));
      const m = Math.floor(id / PER_MINERAL), r = id % PER_MINERAL, h = Math.floor(r / TINTS.length), ti = r % TINTS.length;
      mineral[m] += n;
      shape[h] += n;
      colour[Math.floor(ti / TONES.length)] += n;
      tone[ti % TONES.length] += n;
      trace[TINTS[ti].trace] += n;
      family[MINERALS[m].family] += n;
      tier[crystal(id).tier] += n;
    }
    // the Codex sweeper: each swept block is one Normal of every crystal in that mineral
    for (const k in s.x.swept) {
      const m = +k, nb = s.x.swept[m].length;
      if (!nb) continue;
      const n = nb * PER_MINERAL;
      total += n; variant[0] += n; mineral[m] += n; family[MINERALS[m].family] += n;
      for (let h = 0; h < HABITS.length; h++) shape[h] += nb * TINTS.length;
      TINTS.forEach((tn, ti) => { colour[Math.floor(ti / TONES.length)] += nb * HABITS.length; tone[ti % TONES.length] += nb * HABITS.length; trace[tn.trace] += nb * HABITS.length; });
      mineralTiers(m).forEach((c, ti) => (tier[ti] += c * nb));
    }
    return { total, variant, colour, tone, shape, mineral, trace, family, tier };
  }, [slow, sweptCount(s)]); // eslint-disable-line react-hooks/exhaustive-deps
  const muts = mutTimesAll(s);
  const mutTotal = muts.reduce((a, b) => a + b, 0);
  const sorted = <T,>(rows: (T & { value: number })[]) => [...rows].sort((a, b) => b.value - a.value);
  let rows;
  if (by === "variants") rows = VARIANTS.map((v) => ({ label: v.name, value: t.variant[v.id], color: v.color }));
  else if (by === "colours") rows = sorted(COLOURS.map((c) => ({ label: <span className="row gap-s"><i className="swatch" style={{ background: c.hex, width: 10, height: 10 }} />{c.name}</span>, value: t.colour[c.id], color: c.hex, sub: TRACES[c.trace].name })));
  else if (by === "tones") rows = TONES.map((tn) => ({ label: tn.name, value: t.tone[tn.id], color: TINTS[tn.id + 5 * 6].hex }));
  else if (by === "shapes") rows = sorted(HABITS.map((h) => ({ label: <span className="row gap-s"><HabitIcon habit={h.id} size={14} />{h.name}</span>, value: t.shape[h.id] })));
  else if (by === "mutations") rows = sorted(MUTATIONS.map((m) => ({ label: <span className="row gap-s"><MutIcon mut={m.id} size={13} />{m.name}</span>, value: muts[m.id], color: m.color })));
  else if (by === "minerals") rows = sorted(MINERALS.filter((m) => t.mineral[m.id]).map((m) => ({ label: <button className="link plain-link" onClick={() => ui.nav("codex", `m:${m.id}`)}>{m.name}</button>, value: t.mineral[m.id], color: FAMILIES[m.family].color })));
  else if (by === "traces") rows = TRACES.map((tr) => ({ label: tr.name, value: t.trace[tr.id], color: tr.color }));
  else if (by === "families") rows = FAMILIES.map((f) => ({ label: <span className="row gap-s"><FamilyIcon family={f.id} size={14} color={f.color} />{f.name}</span>, value: t.family[f.id], color: f.color }));
  else rows = TIERS.map((tr) => ({ label: tr.name, value: t.tier[tr.id], color: tr.color }));
  const shiny = t.variant[4] + t.variant[5] + t.variant[6] + t.variant[7];
  return (
    <>
      <div className="stats-row">
        <Stat label="Total found" value={fmt(t.total)} sub={sweptCount(s) ? "grown, cracked, harvested or charted by the sweeper" : "every crystal ever grown, cracked or harvested"} />
        <Stat label="Silver · Gold · Rainbow" value={`${fmt(t.variant[1] + t.variant[5])} · ${fmt(t.variant[2] + t.variant[6])} · ${fmt(t.variant[3] + t.variant[7])}`} sub="shinies included" />
        <Stat label="Shiny" value={fmt(shiny)} sub={t.total ? `1 in ${fmt(Math.round(t.total / Math.max(1, shiny)))}` : undefined} />
        <Stat label="Mutated" value={fmt(mutTotal)} sub={`${Object.keys(s.x.mut).length} of ${MUTATIONS.length} kinds`} />
      </div>
      <div className="tabs-scroll">
        <Seg value={by} onChange={setBy} options={[
          { id: "variants", label: "Variants" }, { id: "colours", label: "Colours" }, { id: "tones", label: "Tones" }, { id: "shapes", label: "Shapes" },
          { id: "mutations", label: "Mutations" }, { id: "minerals", label: "Minerals" }, { id: "traces", label: "Traces" }, { id: "families", label: "Families" }, { id: "rarity", label: "Rarity" },
        ]} />
      </div>
      <div className="card">
        <div className="card-head"><h3>Total found by {by === "rarity" ? "rarity" : by.replace(/s$/, "")}</h3><span className="small muted">Open any crystal to see its own totals per variant and mutation.</span></div>
        <HBars rows={rows} fmtV={fmt} />
      </div>
    </>
  );
}
