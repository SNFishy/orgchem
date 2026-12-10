import { useEffect, useMemo, useState } from "react";
import { useStore } from "../store";
import { SCENARIOS, MILESTONES_BY } from "../data/game";
import { solve, Recipe } from "../shape/solver";
import { randomShape, rng } from "../shape/enumerate";
import { toCode, trim } from "../shape/code";
import { collection } from "../collection";
import { Card, Shape } from "../ui/common";

/** Buildings that recipes can use, and when you normally get them (Regular milestones, or the Shop). */
export const BUILDINGS = [
  { id: "Rotator", from: "Milestone #0", ms: 0 },
  { id: "Half Destroyer", from: "Milestone #0", ms: 0 },
  { id: "Stacker", from: "Milestone #1", ms: 1 },
  { id: "Unstacker", from: "Check in game", ms: 1 },
  { id: "Painter", from: "Milestone #4", ms: 4 },
  { id: "Pin Pusher", from: "Milestone #6", ms: 6 },
  { id: "Color Mixer", from: "Milestone #7", ms: 7 },
  { id: "Crystal Generator", from: "Milestone #9", ms: 9 },
  { id: "Cutter", from: "Shop", shop: "Cutter" },
  { id: "Reverse Rotator", from: "Shop", shop: "Reverse Rotator" },
  { id: "180° Rotator", from: "Shop", shop: "180° Rotator" },
] as const;

/** Which unlockable buildings a recipe needs. */
export function needs(r: Recipe): Set<string> {
  const out = new Set<string>();
  for (const st of r.steps) {
    const b = st.building;
    if (b.startsWith("Extractor")) continue;
    if (b === "Rotator (clockwise)") out.add("Rotator");
    else if (b === "Rotator (counter-clockwise)") out.add("Reverse Rotator");
    else if (b === "Rotator (180°)") out.add("180° Rotator");
    else out.add(b);
  }
  if (r.colors.some(c => "cmyw".includes(c))) out.add("Color Mixer");
  return out;
}

export function CanMake() {
  const s = useStore(x => x);
  const scn = SCENARIOS[s.scenario];
  const msKey = { regular: "msRegular", hard: "msHard", insane: "msInsane", hexagonal: "msHex" }[s.scenario];
  const ms = s.snapshots.at(-1)?.milestone ?? s.stats?.[msKey]?.v ?? -1;
  const auto = useMemo(() => new Set(BUILDINGS.filter(b => ("ms" in b && ms >= b.ms) || ("shop" in b && s.shop?.[b.shop])).map(b => b.id)), [ms, s.shop]);
  const [have, setHave] = useState<Set<string>>(auto);
  useEffect(() => setHave(auto), [auto]);
  const [results, setResults] = useState<{ code: string; recipe: Recipe; need: Set<string> }[]>([]);
  const [progress, setProgress] = useState(0);

  // Candidates: milestone and goal-line shapes, your cards and favourites, plus 300 random shapes (same every day).
  const candidates = useMemo(() => {
    const set = new Set<string>();
    MILESTONES_BY[s.scenario].list.forEach(m => m.shapes.forEach(x => set.add(x.code)));
    scn.lines.forEach(l => l.shape && set.add(l.shape));
    collection(s).forEach(c => set.add(c.code));
    s.favourites.forEach(c => set.add(c));
    const r = rng(20261210);
    for (let i = 0; i < 300; i++) set.add(toCode(trim(randomShape({ layers: 1 + Math.floor(r() * Math.min(3, scn.maxLayers)), colors: r() < 0.7, pins: r() < 0.25, crystals: r() < 0.15, parts: scn.parts, maxLayers: scn.maxLayers, random: r }))));
    return [...set];
  }, [s.scenario]);

  useEffect(() => {
    let i = 0, stop = false;
    const out: typeof results = [];
    const step = () => {
      const end = Math.min(candidates.length, i + 20);
      for (; i < end; i++) { const recipe = solve(candidates[i], scn.maxLayers); if (recipe.ok && recipe.verified) out.push({ code: candidates[i], recipe, need: needs(recipe) }); }
      setProgress(i / candidates.length);
      if (i < candidates.length && !stop) setTimeout(step, 0); else setResults([...out]);
    };
    step();
    return () => { stop = true; };
  }, [candidates]);

  const can = results.filter(x => [...x.need].every(b => have.has(b)));
  const almost = results.filter(x => { const miss = [...x.need].filter(b => !have.has(b)); return miss.length === 1; });
  const missCount = new Map<string, number>();
  almost.forEach(x => [...x.need].filter(b => !have.has(b)).forEach(b => missCount.set(b, (missCount.get(b) ?? 0) + 1)));
  const unlockNext = [...missCount.entries()].sort((a, b) => b[1] - a[1])[0];
  const toggle = (b: string) => setHave(h => { const n = new Set(h); n.has(b) ? n.delete(b) : n.add(b); return n; });
  const owned = new Set(collection(s).map(c => c.code));

  return (
    <div className="page">
      <div className="page-h"><div><h1>What can I make?</h1><p className="muted">Tick the buildings you have. Every shape below has a checked recipe that only uses those.</p></div></div>
      <Card title="Your buildings" action={<span className="muted small">{ms >= 0 ? `Filled in from milestone #${ms} and your Shop checklist` : <>Set your milestone on <a href="#/difficulty">Overview</a> to fill this in</>}</span>}>
        <div className="row wrap gap-s">
          {BUILDINGS.map(b => <button key={b.id} className={`chip ${have.has(b.id) ? "on" : ""}`} onClick={() => toggle(b.id)} title={b.from}>{have.has(b.id) ? "✓" : "+"} {b.id}</button>)}
        </div>
        {unlockNext && <p className="small top-s">💡 Unlocking <b>{unlockNext[0]}</b> next would open up <b>{unlockNext[1]}</b> more shapes from this list.</p>}
      </Card>
      {progress < 1 && <Card><p className="small muted">Checking {Math.round(progress * candidates.length)} of {candidates.length} shapes…</p></Card>}
      <Card title={`You can make ${can.length} of ${results.length} shapes checked`} action={<span className="muted small">★ = not in your collection yet</span>}>
        <div className="canmake-grid">
          {can.sort((a, b) => Number(owned.has(a.code)) - Number(owned.has(b.code)) || a.recipe.steps.length - b.recipe.steps.length).map(x => (
            <div key={x.code} className={`cm-item ${owned.has(x.code) ? "" : "new"}`}><Shape code={x.code} size={56} /><small>{x.recipe.steps.length} steps{owned.has(x.code) ? "" : " ★"}</small></div>
          ))}
        </div>
      </Card>
      {almost.length > 0 && (
        <Card title={`One building away (${almost.length})`}>
          <div className="canmake-grid">
            {almost.slice(0, 60).map(x => <div key={x.code} className="cm-item dim"><Shape code={x.code} size={48} /><small>needs {[...x.need].find(b => !have.has(b))}</small></div>)}
          </div>
        </Card>
      )}
      <p className="muted small">Shapes come from this difficulty's milestones, your cards and favourites, and 300 random shapes. Use the <a href="#/make">generator</a> to check any other shape.</p>
    </div>
  );
}
