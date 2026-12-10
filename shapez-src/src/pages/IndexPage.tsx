import { useMemo, useState } from "react";
import { MILESTONES, SCENARIOS } from "../data/game";
import { QUAD_TYPES, HEX_TYPES, COLORS, COLOR_HEX, COLOR_NAMES, TYPE_NAMES, parse, toCode, trim } from "../shape/code";
import { layers, countLayers, LayerFilter, randomShape } from "../shape/enumerate";
import { Card, Shape, go } from "../ui/common";
import { useStore } from "../store";
import { ShapeIcon } from "../shape/ShapeIcon";

type Tab = "game" | "layers" | "explore" | "favs";
const PAGE = 120;

export function IndexPage() {
  const [tab, setTab] = useState<Tab>("game");
  const [q, setQ] = useState("");
  const favs = useStore(s => s.favourites);
  const p = parse(q);
  return (
    <div className="page">
      <div className="page-h"><div><h1>Shape index</h1><p className="muted">Every shape has a page with step-by-step build instructions.</p></div></div>
      <Card>
        <div className="row gap center">
          <Shape code={p.ok ? q.trim() : ""} size={48} link={false} />
          <input className="code-in grow" placeholder="Look up any shape code, e.g. RuRgRuRg:SbSbSbSb" value={q} onChange={e => setQ(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && p.ok) go(`shape/${encodeURIComponent(toCode(trim(p.shape!)))}`); }} spellCheck={false} />
          <button className="btn primary" disabled={!p.ok} onClick={() => go(`shape/${encodeURIComponent(toCode(trim(p.shape!)))}`)}>Show recipe</button>
        </div>
        {q && !p.ok && <div className="err small">{p.error}</div>}
      </Card>
      <div className="seg tabs">
        <button className={tab === "game" ? "on" : ""} onClick={() => setTab("game")}>Milestones & goals</button>
        <button className={tab === "layers" ? "on" : ""} onClick={() => setTab("layers")}>Every layer</button>
        <button className={tab === "explore" ? "on" : ""} onClick={() => setTab("explore")}>Explore</button>
        <button className={tab === "favs" ? "on" : ""} onClick={() => setTab("favs")}>★ {favs.length}</button>
      </div>
      {tab === "game" && <GameShapes />}
      {tab === "layers" && <EveryLayer />}
      {tab === "explore" && <Explore />}
      {tab === "favs" && (
        <Card title="Favourites">{favs.length ? <div className="shape-grid">{favs.map(c => <Tile key={c} code={c} />)}</div> : <p className="muted">Save shapes from the generator with ★.</p>}</Card>
      )}
    </div>
  );
}

function Tile({ code, label }: { code: string; label?: string }) {
  return (
    <a className="tile" href={`#/shape/${encodeURIComponent(code)}`}>
      <ShapeIcon code={code} size={64} />
      <code>{code}</code>
      {label && <span className="muted small">{label}</span>}
    </a>
  );
}

function GameShapes() {
  const lines = SCENARIOS.regular.lines.filter(l => l.shape);
  return (
    <>
      <Card title="Operator goal lines (Regular)">
        <div className="shape-grid">{lines.map(l => <Tile key={l.id} code={l.shape!} label={l.name} />)}</div>
      </Card>
      {MILESTONES.filter(m => m.shapes.length).map(m => (
        <Card key={m.n} title={`#${m.n} ${m.name}`}>
          <div className="shape-grid">{m.shapes.map(s => <Tile key={s.code} code={s.code} label={`× ${s.amount.toLocaleString()}${s.goalLine ? " · goal line" : ""}`} />)}</div>
        </Card>
      ))}
    </>
  );
}

function EveryLayer() {
  const scn = useStore(s => SCENARIOS[s.scenario]);
  const [hex, setHex] = useState(scn.parts === 6);
  const allTypes = hex ? HEX_TYPES : QUAD_TYPES;
  const [types, setTypes] = useState<string[]>([...allTypes]);
  const [colors, setColors] = useState<string[]>(["u"]);
  const [pins, setPins] = useState(false);
  const [crystals, setCrystals] = useState(false);
  const [limit, setLimit] = useState(PAGE);
  const f: LayerFilter = { parts: hex ? 6 : 4, types: types.filter(t => (allTypes as readonly string[]).includes(t)), colors, pins, crystals };
  const count = countLayers(f);
  const list = useMemo(() => {
    const out: string[] = [];
    for (const c of layers(f)) { out.push(c); if (out.length >= limit) break; }
    return out;
  }, [JSON.stringify(f), limit]);
  const toggle = (arr: string[], v: string, set: (x: string[]) => void) => { set(arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v]); setLimit(PAGE); };

  return (
    <Card title={`${count.toLocaleString()} different layers`} action={<div className="seg small"><button className={!hex ? "on" : ""} onClick={() => { setHex(false); setTypes([...QUAD_TYPES]); }}>4 parts</button><button className={hex ? "on" : ""} onClick={() => { setHex(true); setTypes([...HEX_TYPES]); }}>Hex</button></div>}>
      <div className="filters">
        <div className="row wrap gap-s">{allTypes.map(t => <button key={t} className={`chip ${types.includes(t) ? "on" : ""}`} onClick={() => toggle(types, t, setTypes)}>{TYPE_NAMES[t]}</button>)}
          <button className={`chip ${pins ? "on" : ""}`} onClick={() => { setPins(!pins); setLimit(PAGE); }}>Pins</button>
          <button className={`chip ${crystals ? "on" : ""}`} onClick={() => { setCrystals(!crystals); setLimit(PAGE); }}>Crystals</button>
        </div>
        <div className="row wrap gap-s">{COLORS.filter(c => c !== "k").map(c => <button key={c} className={`chip sw-chip ${colors.includes(c) ? "on" : ""}`} onClick={() => toggle(colors, c, setColors)}><i style={{ background: COLOR_HEX[c] }} />{COLOR_NAMES[c]}</button>)}</div>
      </div>
      <p className="muted small">One layer is anything you can put on a single floor. Rotations of the same layer are only listed once. Stack layers from this list to make every possible multi-layer shape. There are far too many of those to list, so look them up above or build them in the generator.</p>
      <div className="shape-grid dense">{list.map(c => <Tile key={c} code={c} />)}</div>
      {list.length < count && <button className="btn wide" onClick={() => setLimit(l => l + PAGE * 2)}>Show more ({(count - list.length).toLocaleString()} left)</button>}
    </Card>
  );
}

function Explore() {
  const scn = useStore(s => SCENARIOS[s.scenario]);
  const [seed, setSeed] = useState(0);
  const [layersN, setLayersN] = useState(2);
  const shapes = useMemo(() => Array.from({ length: 24 }, () => toCode(randomShape({ layers: layersN, colors: true, pins: true, crystals: true, parts: scn.parts, maxLayers: scn.maxLayers }))), [seed, layersN, scn.id]);
  return (
    <Card title="Random multi-layer shapes" action={<div className="row gap-s"><select value={layersN} onChange={e => setLayersN(Number(e.target.value))}>{Array.from({ length: scn.maxLayers }, (_, i) => <option key={i} value={i + 1}>{i + 1} layers</option>)}</select><button className="btn primary" onClick={() => setSeed(seed + 1)}>🎲 Reroll</button></div>}>
      <div className="shape-grid">{shapes.map((c, i) => <Tile key={i + c} code={c} />)}</div>
    </Card>
  );
}
