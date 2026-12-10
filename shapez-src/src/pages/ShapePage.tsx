import { lazy, Suspense, useMemo, useState } from "react";
const Shape3D = lazy(() => import("../shape/Shape3D"));
import { parse, toCode, trim, describePart, posName, isEmpty } from "../shape/code";
import { solve, optimise, lineWeight } from "../shape/solver";
import { validate } from "../shape/physics";
import { ShapeIcon } from "../shape/ShapeIcon";
import { useStore, setState, shapeTotals } from "../store";
import { SCENARIOS, MILESTONES, colorRecipe } from "../data/game";
import { COLOR_HEX } from "../shape/code";
import { Card, Shape, copy, fmt, toast } from "../ui/common";

export function ShapePage({ code }: { code: string }) {
  const scn = useStore(s => SCENARIOS[s.scenario]);
  const cb = useStore(s => s.colorBlind);
  const favs = useStore(s => s.favourites);
  const all = useStore(s => s);
  const [rate, setRate] = useState(60);
  const [view3d, setView3d] = useState(false);
  const speed = all.machineSpeed || 60;
  const total = useMemo(() => shapeTotals(all).find(t => t.code === code), [all, code]);
  const p = parse(code);
  const [compact, setCompact] = useState(false);
  const standard = useMemo(() => solve(code, scn.maxLayers), [code, scn.maxLayers]);
  const opt = useMemo(() => (compact ? optimise(code, scn.maxLayers) : null), [compact, code, scn.maxLayers]);
  const recipe = opt ? opt.best : standard;
  if (!p.ok || !p.shape) return <div className="page"><Card title="Not a valid shape"><p>{p.error}</p><a className="btn" href="#/index">Back to the index</a></Card></div>;
  const shape = trim(p.shape);
  const n = p.parts!;
  const issues = validate(shape, scn.maxLayers);
  const where = MILESTONES.flatMap(m => m.shapes.filter(s => s.code === code).map(s => `Milestone #${m.n} ${m.name} (× ${s.amount.toLocaleString()})`));
  const line = scn.lines.find(l => l.shape === code);
  const fav = favs.includes(code);

  return (
    <div className="page">
      <section className="shape-hero card">
        <div className="hero-view">
          {view3d ? <Suspense fallback={<div className="shape3d" style={{ height: 240 }} />}><Shape3D shape={shape} size={240} /></Suspense> : <ShapeIcon shape={shape} size={190} showLetters={cb} />}
          <div className="seg small"><button className={!view3d ? "on" : ""} onClick={() => setView3d(false)}>2D</button><button className={view3d ? "on" : ""} onClick={() => setView3d(true)}>3D</button></div>
        </div>
        <div className="grow">
          <div className="eyebrow">{shape.length} layer{shape.length > 1 ? "s" : ""} · {n} parts per layer</div>
          <h1 className="code-title" onClick={() => copy(code)} title="Copy">{code}</h1>
          {where.length > 0 && <div className="small">Needed for: {where.join("; ")}</div>}
          {line && <div className="small">Operator goal line: <b>{line.name}</b></div>}
          {total && <div className="small">You've made <b>{fmt(total.total)}</b> of these.</div>}
          <div className="row wrap gap-s top-s">
            <button className="btn" onClick={() => copy(code)}>Copy code</button>
            <a className="btn" href={`#/make/${encodeURIComponent(code)}`}>Edit in generator</a>
            <button className="btn" onClick={() => { setState(s => ({ ...s, favourites: fav ? s.favourites.filter(x => x !== code) : [...s.favourites, code] })); toast(fav ? "Removed from favourites" : "Saved to favourites"); }}>{fav ? "★ Saved" : "☆ Favourite"}</button>
          </div>
        </div>
      </section>

      <Card title="Layers, bottom to top">
        <div className="layer-row">
          {shape.map((l, i) => (
            <div key={i} className="layer-card">
              <ShapeIcon shape={[l]} size={72} showLetters={cb} />
              <b>Layer {i + 1}</b>
              <ul className="small">{l.map((x, j) => isEmpty(x) ? null : <li key={j}>{posName(j, n)}: {describePart(x)}</li>)}</ul>
            </div>
          ))}
        </div>
      </Card>

      <Card title="How to make it" action={recipe.ok && <span className={`pill ${recipe.verified ? "good" : "warn"}`}>{recipe.verified ? "✓ Checked step by step" : "Unchecked"}</span>}>
        {issues.length > 0 && <div className="verdict bad"><b>This shape can't exist as written</b><ul>{issues.map((x, i) => <li key={i}>{x}</li>)}</ul></div>}
        {!recipe.ok && !issues.length && <div className="verdict bad"><b>No automatic recipe yet</b><ul>{recipe.problems.map((x, i) => <li key={i}>{x}</li>)}</ul></div>}
        {recipe.ok && (
          <>
            <div className="row wrap gap-s center">
              <div className="seg small"><button className={!compact ? "on" : ""} onClick={() => setCompact(false)}>Standard</button><button className={compact ? "on" : ""} onClick={() => setCompact(true)}>⚡ Most compact</button></div>
              {opt && <span className="small muted">{opt.best === opt.standard ? `The standard line is already the most compact of ${opt.tried} tried.` : (() => { const m = Math.round((lineWeight(opt.standard) - lineWeight(opt.best)) * rate / speed); return m >= 1 ? `Saves about ${m} machine${m > 1 ? "s" : ""} at ${rate}/min (tried ${opt.tried} ways).` : `${opt.standard.steps.length - opt.best.steps.length} fewer steps (tried ${opt.tried} ways).`; })()}</span>}
            </div>
            <div className="prod">
              <label className="field">Target output (shapes/min)<input type="number" min={1} value={rate} onChange={e => setRate(Math.max(1, Number(e.target.value)))} /></label>
              <label className="field">One machine handles (shapes/min)<input type="number" min={1} value={speed} onChange={e => setState(s => ({ ...s, machineSpeed: Math.max(1, Number(e.target.value)) }))} /></label>
              <div className="bom grow">
                {Object.entries(machines(recipe.steps, rate, speed)).map(([b, c]) => <span key={b} className="tag"><b>{c}×</b> {b}</span>)}
              </div>
            </div>
            <p className="muted small">Machine counts for the whole line at that output. Set the machine speed to match your upgraded belts (check the Upgrades screen in game). Cutters give both halves at once, so leftover halves are counted only when the recipe uses them.</p>
            <ol className="steps">
              {recipe.steps.map(st => (
                <li key={st.n} className={`step op-${st.op}`}>
                  <div className="step-n">{st.n}</div>
                  <div className="step-body">
                    <div className="step-b">{st.building}</div>
                    <div>{st.text}</div>
                    {st.note && <div className="muted small">{st.note}</div>}
                    <div className="small rate">{fmtRate(st.need * rate)}/min · {Math.ceil((st.need * rate) / speed)} machine{Math.ceil((st.need * rate) / speed) > 1 ? "s" : ""}</div>
                  </div>
                  <div className="step-io">
                    {st.inputs.map((c, i) => <span key={i} className="io"><ShapeIcon code={c} size={40} title={c} />{i < st.inputs.length - 1 ? <span className="plus">+</span> : null}</span>)}
                    {st.inputs.length > 0 && <span className="arrow">→</span>}
                    <ShapeIcon code={st.output} size={48} title={st.output} />
                  </div>
                </li>
              ))}
            </ol>
            {recipe.problems.map((x, i) => <p key={i} className="err small">{x}</p>)}
            <p className="muted small">This is a straightforward production line, not the most compact one. Each step was run through a model of the game's rules (gravity, crystals shattering, the layer limit) to check it gives exactly {toCode(shape)}. If the game disagrees, trust the game.</p>
          </>
        )}
      </Card>

      {recipe.ok && <PaintPlan steps={recipe.steps} rate={rate} />}

      <Card title="Similar shapes">
        <div className="row wrap gap-s">
          {similar(code).map(c => <Shape key={c} code={c} size={52} />)}
        </div>
      </Card>
    </div>
  );
}

function similar(code: string): string[] {
  const p = parse(code);
  if (!p.ok || !p.shape) return [];
  const s = p.shape;
  const out = new Set<string>();
  for (let k = 1; k < s.length; k++) out.add(toCode(s.slice(0, k)));
  for (const c of ["r", "g", "b", "y", "c", "m", "w", "u"]) {
    const t = toCode(s.map(l => l.map(x => (/^[A-Z]/.test(x) && x[0] !== "P" ? x[0] + c : x))));
    if (t !== code) out.add(t);
  }
  return [...out].slice(0, 12);
}

const fmtRate = (n: number) => (n >= 100 ? Math.round(n).toLocaleString() : n.toFixed(n % 1 ? 1 : 0));

function machines(steps: { building: string; need: number; op: string }[], rate: number, speed: number) {
  const out: Record<string, number> = {};
  for (const st of steps) out[st.building] = (out[st.building] ?? 0) + Math.ceil((st.need * rate) / speed);
  return out;
}

/** Paint and crystal fluid needed per minute, by colour, with how to mix each one. */
function PaintPlan({ steps, rate }: { steps: { op: string; need: number; inputs: string[]; output: string }[]; rate: number }) {
  const [per, setPer] = useState(1);
  const use: Record<string, { paint: number; crystal: number }> = {};
  for (const st of steps) {
    if (st.op !== "paint" && st.op !== "crystallize") continue;
    const o = parse(st.output), i = parse(st.inputs[0] ?? "");
    if (!o.ok || !o.shape) continue;
    const before = i.ok && i.shape ? i.shape : [];
    const changed = o.shape.flatMap((l, li) => l.filter((x, j) => x !== before[li]?.[j] && !isEmpty(x)));
    const col = changed.map(x => x[1]).find(c => c && c !== "-") ?? "u";
    const k = use[col] ?? (use[col] = { paint: 0, crystal: 0 });
    if (st.op === "paint") k.paint += st.need * rate; else k.crystal += st.need * rate;
  }
  const cols = Object.entries(use);
  if (!cols.length) return null;
  const names: Record<string, string> = { r: "Red", g: "Green", b: "Blue", y: "Yellow", c: "Cyan", m: "Magenta", w: "White", u: "Uncoloured", k: "Black" };
  return (
    <Card title="Paint & fluid planner">
      <p className="muted small">Each Painter or Crystal Generator use, per minute, at {rate}/min of this shape. Set how much fluid one use takes on your save to get fluid per minute.</p>
      <label className="field" style={{ maxWidth: 220 }}>Fluid per use<input type="number" min={0} step={0.1} value={per} onChange={e => setPer(Math.max(0, Number(e.target.value)))} /></label>
      <div className="paint-grid">
        {cols.map(([c, v]) => (
          <div key={c} className="paint-row">
            <span className="paint-drop" style={{ background: COLOR_HEX[c as keyof typeof COLOR_HEX] ?? "#888" }} />
            <div className="grow">
              <b>{names[c] ?? c}</b>
              <div className="small muted">{colorRecipe(c) || "a primary colour: pump it straight from a fluid source"}</div>
            </div>
            <div className="paint-n">
              {v.paint > 0 && <div><b>{fmtRate(v.paint)}</b> paints/min · {fmtRate(v.paint * per)} fluid</div>}
              {v.crystal > 0 && <div><b>{fmtRate(v.crystal)}</b> crystal fills/min · {fmtRate(v.crystal * per)} fluid</div>}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
