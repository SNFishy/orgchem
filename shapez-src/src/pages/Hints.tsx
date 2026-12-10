import { useMemo, useState } from "react";
import { useStore } from "../store";
import { allStats, achievementsUnlocked } from "../progress";
import { ACHIEVEMENTS } from "../data/stats";
import { Card, Bar, Shape, fmt } from "../ui/common";

/** Hand-written tips for achievements that need a specific trick. */
const TIPS: Record<string, { tip: string; shape?: string }> = {
  "The Logo!": { tip: "Build the shapez 2 logo shape (check the wiki for its code), then paste it into the generator for a step-by-step recipe." },
  "Emerging Operator": { tip: "Needs 300+ shapes per second into the Vortex. Upgrade belt speed first, then feed every Vortex input with full belts of any accepted shape." },
  "What happens to the Driver?": { tip: "Buffer shapes in storage, then release 2,500+ at once into several Vortex inputs. Trains unloading straight into the Vortex make this easy." },
  "Feed 'em All": { tip: "Buy every Vortex input upgrade in the Shop." },
  "Simulate the Simulation": { tip: "Unlock any Simulated building in the Shop (wires section) and place it." },
  "Architecture": { tip: "Select any area and save it as a blueprint." },
  "Copy Pasta": { tip: "Paste a blueprint with 1,000+ structures. A long belt run copied a few times counts." },
  "Faster": { tip: "Research the last train speed upgrade." },
  "Hyperdrive": { tip: "Max out the train speed upgrade line." },
  "We're so Back": { tip: "Story moment near the end of the milestones: rebuild the Vortex platform and launch it." },
  "Yellow Bug": { tip: "On Classic Regular, deliver 5,000 of the yellow bug-looking shape. Find it with the Index and its recipe." },
  "Trading Empire": { tip: "Run enough trading rocket launchers to hit 100 launches a minute at once." },
  "As you Wish": { tip: "Start a Challenge-difficulty world and reach milestone 5." },
  "Captain Future": { tip: "Finish every milestone and buy every Shop item in one world." },
  "MAMmon": { tip: "Random operator shapes (ROS) change: keep a flexible MAM (make-anything machine) to level them." },
};

export function Hints() {
  const s = useStore(x => x);
  const [showAll, setShowAll] = useState(false);
  const got = achievementsUnlocked(s);
  const stats = useMemo(() => allStats(s), [s]);
  const rows = useMemo(() => ACHIEVEMENTS.filter(a => a.group !== "Hidden").map(a => {
    let sv, tier;
    for (const x of stats) { const t = x.def.tiers.find(t => t.name === a.name); if (t) { sv = x; tier = t; break; } }
    const value = sv?.value ?? 0;
    const reached = !!tier && value >= tier.at;
    const frac = got.has(a.name) || reached ? 1 : tier ? Math.min(0.999, value / tier.at) : 0;
    return { a, sv, tier, value, frac, tip: TIPS[a.name], unlocked: got.has(a.name) || reached };
  }).filter(r => showAll || !r.unlocked).sort((x, y) => y.frac - x.frac), [stats, got, showAll]);
  const close = rows.filter(r => !r.unlocked && r.frac >= 0.5);

  return (
    <div className="page">
      <div className="page-h"><div><h1>Achievement hints</h1><p className="muted">What to do next for each achievement you haven't got, closest first.</p></div>
        <label className="check"><input type="checkbox" checked={showAll} onChange={e => setShowAll(e.target.checked)} /> Show unlocked too</label></div>
      {close.length > 0 && <Card className="glow" title="Almost there"><p className="small">{close.length} achievement{close.length > 1 ? "s are" : " is"} more than halfway done: {close.slice(0, 5).map(r => r.a.name).join(", ")}.</p></Card>}
      <div className="hint-list">
        {rows.map(r => (
          <div key={r.a.name} className={`hint card ${r.unlocked ? "got" : ""}`}>
            <div className="row between center"><b>{r.unlocked ? "✓ " : ""}{r.a.name}</b><span className="pill">{r.a.group}</span></div>
            <div className="small muted">{r.a.desc}</div>
            {r.tier && !r.unlocked && (
              <>
                <Bar value={r.frac} />
                <div className="small">{r.sv?.value === undefined ? <>Not tracked yet. <a href="#/stats">Add your {r.sv?.def.name.toLowerCase()}</a></> : <>{fmt(r.value)} / {fmt(r.tier.at)} · {fmt(r.tier.at - r.value)} to go</>}</div>
              </>
            )}
            {r.tip && <div className="hint-tip small">{r.tip.shape && <Shape code={r.tip.shape} size={36} />}<span>💡 {r.tip.tip}</span></div>}
          </div>
        ))}
      </div>
      <p className="muted small">17 hidden achievements aren't listed. Their names are on the Stats page.</p>
    </div>
  );
}
