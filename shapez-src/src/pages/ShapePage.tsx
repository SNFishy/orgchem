import { useMemo } from "react";
import { parse, toCode, trim, describePart, posName, isEmpty } from "../shape/code";
import { solve } from "../shape/solver";
import { validate } from "../shape/physics";
import { ShapeIcon } from "../shape/ShapeIcon";
import { useStore, setState, shapeTotals } from "../store";
import { SCENARIOS, MILESTONES } from "../data/game";
import { Card, Shape, copy, fmt, toast } from "../ui/common";

export function ShapePage({ code }: { code: string }) {
  const scn = useStore(s => SCENARIOS[s.scenario]);
  const cb = useStore(s => s.colorBlind);
  const favs = useStore(s => s.favourites);
  const all = useStore(s => s);
  const total = useMemo(() => shapeTotals(all).find(t => t.code === code), [all, code]);
  const p = parse(code);
  const recipe = useMemo(() => solve(code, scn.maxLayers), [code, scn.maxLayers]);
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
        <ShapeIcon shape={shape} size={190} showLetters={cb} />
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
            <div className="bom">
              {Object.entries(recipe.buildings).map(([b, c]) => <span key={b} className="tag">{c}× {b}</span>)}
            </div>
            <ol className="steps">
              {recipe.steps.map(st => (
                <li key={st.n} className={`step op-${st.op}`}>
                  <div className="step-n">{st.n}</div>
                  <div className="step-body">
                    <div className="step-b">{st.building}</div>
                    <div>{st.text}</div>
                    {st.note && <div className="muted small">{st.note}</div>}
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
