import { lazy, Suspense, useEffect, useMemo, useState } from "react";
const Shape3D = lazy(() => import("../shape/Shape3D"));
import { ShapeIcon } from "../shape/ShapeIcon";
import { Shape as ShapeT, Part, parse, toCode, emptyLayer, QUAD_TYPES, HEX_TYPES, COLORS, COLOR_HEX, COLOR_NAMES, TYPE_NAMES, describePart, trim, posName } from "../shape/code";
import { validate, gravity, ops } from "../shape/physics";
import { useStore, setState } from "../store";
import { SCENARIOS } from "../data/game";
import { Card, copy, go, toast } from "../ui/common";
import { randomShape } from "../shape/enumerate";

export function Generator({ initial, embedded, onCode }: { initial?: string; embedded?: boolean; onCode?: (code: string) => void }) {
  const scn = useStore(s => SCENARIOS[s.scenario]);
  const cb = useStore(s => s.colorBlind);
  const [hex, setHex] = useState(scn.parts === 6);
  const n = hex ? 6 : 4;
  const start = () => { const p = initial ? parse(initial) : null; return p?.ok && p.shape ? p.shape : [Array(n).fill("Cu")]; };
  const [shape, setShape] = useState<ShapeT>(start);
  const [layer, setLayer] = useState(0);
  const [type, setType] = useState<string>(hex ? "H" : "C");
  const [color, setColor] = useState("u");
  const [text, setText] = useState(toCode(shape));
  const [show3d, setShow3d] = useState(false);
  const [opts, setOpts] = useState({ layers: 2, crystals: true, pins: true, colors: true });

  useEffect(() => { setText(toCode(shape)); onCode?.(toCode(trim(shape))); }, [shape]);
  useEffect(() => { const p = parse(initial ?? ""); if (p.ok && p.shape) { setShape(p.shape); setHex(p.parts === 6); } }, [initial]);

  const switchMode = (h: boolean) => { setHex(h); setShape([Array(h ? 6 : 4).fill(h ? "Hu" : "Cu")]); setType(h ? "H" : "C"); setLayer(0); };
  const tool = (): Part => type === "-" ? "--" : type === "P" ? "P-" : type === "c" ? "c" + (color === "u" ? "w" : color) : type + color;
  const setPart = (l: number, i: number) => setShape(s => s.map((ly, li) => li === l ? ly.map((p, pi) => pi === i ? (p === tool() ? "--" : tool()) : p) : ly));
  const issues = useMemo(() => validate(trim(shape), scn.maxLayers), [shape, scn.maxLayers]);
  const code = toCode(trim(shape));
  const types = hex ? HEX_TYPES : QUAD_TYPES;

  const onText = (v: string) => {
    setText(v);
    const p = parse(v);
    if (p.ok && p.shape) { setShape(p.shape); setHex(p.parts === 6); setLayer(l => Math.min(l, p.shape!.length - 1)); }
  };

  return (
    <div className={embedded ? "" : "page"}>
      {!embedded && <div className="page-h">
        <div><h1>Shape generator</h1><p className="muted">Tap parts to paint them with the selected tool, or type a code.</p></div>
        <div className="seg">
          <button className={!hex ? "on" : ""} onClick={() => switchMode(false)}>4 parts</button>
          <button className={hex ? "on" : ""} onClick={() => switchMode(true)}>Hexagonal</button>
        </div>
      </div>}

      <div className="gen">
        <Card className="gen-canvas">
          <ShapeIcon shape={shape} size={300} onPart={setPart} activeLayer={layer} showLetters={cb} className="gen-svg" />
          <div className="layer-tabs" role="tablist">
            {shape.map((_, i) => <button key={i} role="tab" aria-selected={layer === i} className={layer === i ? "on" : ""} onClick={() => setLayer(i)}>Layer {i + 1}</button>)}
            {shape.length < scn.maxLayers && <button onClick={() => { setShape(s => [...s, emptyLayer(n)]); setLayer(shape.length); }}>+ Layer</button>}
            {shape.length > 1 && <button onClick={() => { setShape(s => s.filter((_, i) => i !== layer)); setLayer(l => Math.max(0, l - 1)); }} aria-label="Remove layer">− Remove</button>}
          </div>
          {!embedded && <button className="btn" onClick={() => setShow3d(!show3d)}>{show3d ? "Hide 3D view" : "Show in 3D"}</button>}
          {show3d && !embedded && <Suspense fallback={null}><div style={{ width: "100%" }}><Shape3D shape={trim(shape).length ? trim(shape) : shape} size={260} /></div></Suspense>}
          <div className="parts-list small">
            {shape[layer]?.map((p, i) => <span key={i} className="tag">{posName(i, n)}: {describePart(p)}</span>)}
          </div>
        </Card>

        <div className="gen-side">
          <Card title="Tool">
            <div className="tools">
              {types.map(t => <button key={t} className={`tool ${type === t ? "on" : ""}`} onClick={() => setType(t)}><ShapeIcon code={Array(n).fill(t + (color === "u" || type === "c" ? "u" : color)).join("")} size={34} /><span>{TYPE_NAMES[t]}</span></button>)}
              <button className={`tool ${type === "P" ? "on" : ""}`} onClick={() => setType("P")}><ShapeIcon code={Array(n).fill("P-").join("")} size={34} /><span>Pin</span></button>
              <button className={`tool ${type === "c" ? "on" : ""}`} onClick={() => setType("c")}><ShapeIcon code={Array(n).fill("c" + (color === "u" ? "w" : color)).join("")} size={34} /><span>Crystal</span></button>
              <button className={`tool ${type === "-" ? "on" : ""}`} onClick={() => setType("-")}><ShapeIcon size={34} /><span>Eraser</span></button>
            </div>
            <div className="swatches" role="radiogroup" aria-label="Colour">
              {COLORS.filter(c => c !== "k").map(c => (
                <button key={c} role="radio" aria-checked={color === c} className={`sw ${color === c ? "on" : ""}`} style={{ background: COLOR_HEX[c] }} title={COLOR_NAMES[c]} onClick={() => setColor(c)}>{cb ? c.toUpperCase() : ""}</button>
              ))}
            </div>
            <div className="row wrap gap-s">
              <button className="btn" onClick={() => setShape(s => s.map((l, i) => i === layer ? l.map(() => tool()) : l))}>Fill layer</button>
              <button className="btn" onClick={() => setShape(s => ops.rotateCW(s))}>Rotate ↻</button>
              <button className="btn" onClick={() => { setShape([emptyLayer(n)]); setLayer(0); }}>Clear</button>
            </div>
          </Card>

          {!embedded && <Card title="Code">
            <div className="row gap-s">
              <input className={`code-in grow ${parse(text).ok ? "" : "bad"}`} value={text} onChange={e => onText(e.target.value)} spellCheck={false} aria-label="Shape code" />
              <button className="btn" onClick={() => copy(code)}>Copy</button>
            </div>
            {!parse(text).ok && <div className="err small">{parse(text).error}</div>}
            <div className={`verdict ${issues.length ? "bad" : "good"}`}>
              {issues.length ? <><b>Can't exist as drawn</b><ul>{issues.map((x, i) => <li key={i}>{x}</li>)}</ul>
                <button className="btn" onClick={() => setShape(s => gravity(s).length ? gravity(s) : [emptyLayer(n)])}>Let it fall into place</button></>
                : <><b>✓ Valid shape</b> <span className="muted">· {trim(shape).length} layer{trim(shape).length === 1 ? "" : "s"}</span></>}
            </div>
            <div className="row wrap gap-s">
              <button className="btn primary" disabled={!!issues.length || !code} onClick={() => go(`shape/${encodeURIComponent(code)}`)}>How do I make this?</button>
              <button className="btn" onClick={() => { setState(st => ({ ...st, favourites: [...new Set([...st.favourites, code])] })); toast("Saved to favourites"); }} disabled={!code}>★ Favourite</button>
              <button className="btn" onClick={() => { const u = `${location.origin}${location.pathname}#/make/${encodeURIComponent(code)}`; copy(u); }}>Share link</button>
            </div>
          </Card>}

          {!embedded && <Card title="Random shape">
            <div className="row wrap gap-s small">
              <label>Layers <select value={opts.layers} onChange={e => setOpts(o => ({ ...o, layers: Number(e.target.value) }))}>{Array.from({ length: scn.maxLayers }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}</select></label>
              <label><input type="checkbox" checked={opts.colors} onChange={e => setOpts(o => ({ ...o, colors: e.target.checked }))} /> Colours</label>
              <label><input type="checkbox" checked={opts.pins} onChange={e => setOpts(o => ({ ...o, pins: e.target.checked }))} /> Pins</label>
              <label><input type="checkbox" checked={opts.crystals} onChange={e => setOpts(o => ({ ...o, crystals: e.target.checked }))} /> Crystals</label>
            </div>
            <button className="btn primary" onClick={() => { const r = randomShape({ ...opts, parts: n, maxLayers: scn.maxLayers }); setShape(r); setLayer(0); }}>🎲 Roll a shape</button>
            <p className="muted small">Random shapes always obey the falling rules. They aren't the game's own Random Operator Shapes, which depend on your save's seed.</p>
          </Card>}
        </div>
      </div>
    </div>
  );
}
