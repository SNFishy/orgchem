// Blueprint library and the space-platform layout planner.
import { useEffect, useState } from "react";
import { readBlueprint, pasteCost, BlueprintInfo } from "../blueprint";
import { useStore, setState, uid } from "../store";
import { Card, Shape, copy, toast, ago } from "../ui/common";
import { parse } from "../shape/code";

async function shrink(file: File): Promise<string> {
  const img = await createImageBitmap(file);
  const scale = Math.min(1, 480 / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
  c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.72);
}

export function Blueprints() {
  const [calc, setCalc] = useState("");
  const s = useStore(x => x);
  const [q, setQ] = useState("");
  const [tag, setTag] = useState("");
  const [form, setForm] = useState({ name: "", tags: "", code: "", shapes: "", notes: "", image: "" });
  const [open, setOpen] = useState(false);
  const list = (s.blueprints ?? []).filter(b => (!q || (b.name + b.notes + b.tags.join(" ")).toLowerCase().includes(q.toLowerCase())) && (!tag || b.tags.includes(tag)));
  const tags = [...new Set((s.blueprints ?? []).flatMap(b => b.tags))].sort();
  const save = () => {
    if (!form.name.trim() || !form.code.trim()) return toast("Give it a name and paste the blueprint");
    const shapes = form.shapes.split(/[\s,]+/).filter(x => parse(x).ok);
    setState(st => ({ ...st, blueprints: [...(st.blueprints ?? []), { id: uid(), t: Date.now(), name: form.name.trim(), tags: form.tags.split(",").map(x => x.trim().toLowerCase()).filter(Boolean), code: form.code.trim(), image: form.image || undefined, shapes, notes: form.notes }] }));
    setForm({ name: "", tags: "", code: "", shapes: "", notes: "", image: "" }); setOpen(false); toast("Blueprint saved");
  };
  return (
    <div className="page">
      <div className="page-h"><div><h1>Blueprint library</h1><p className="muted">Keep your best builds. In game, copy a blueprint to the clipboard and paste it here. Copy it back to place it again.</p></div>
        <button className="btn primary" onClick={() => setOpen(!open)}>{open ? "Close" : "+ Add blueprint"}</button></div>
      {open && (
        <Card title="New blueprint">
          <div className="form-grid">
            <label className="field">Name<input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Compact crystal line" /></label>
            <label className="field">Tags (comma separated)<input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} placeholder="crystals, compact, 4-layer" /></label>
            <label className="field wide">Blueprint text<textarea rows={3} value={form.code} onChange={e => setForm({ ...form, code: e.target.value })} placeholder="Paste the copied blueprint here" /></label>
            <label className="field">Shapes it makes<input value={form.shapes} onChange={e => setForm({ ...form, shapes: e.target.value })} placeholder="RrcrWrcr:CwcwCwcw" /></label>
            <label className="field">Screenshot<input type="file" accept="image/*" onChange={async e => { const f = e.target.files?.[0]; if (f) setForm({ ...form, image: await shrink(f) }); }} /></label>
            <label className="field wide">Notes<textarea rows={2} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} /></label>
          </div>
          {form.image && <img src={form.image} alt="" className="bp-prev" />}
          <button className="btn primary top-s" onClick={save}>Save blueprint</button>
        </Card>
      )}
      <CostCalc code={calc} />
      <div className="row wrap gap-s center">
        <input className="filter" placeholder="Search" value={q} onChange={e => setQ(e.target.value)} />
        {tags.map(t => <button key={t} className={`chip ${tag === t ? "on" : ""}`} onClick={() => setTag(tag === t ? "" : t)}>#{t}</button>)}
      </div>
      {list.length ? (
        <div className="bp-grid">
          {list.map(b => (
            <div key={b.id} className="bp card">
              {b.image ? <img src={b.image} alt="" /> : <div className="bp-noimg">{b.shapes[0] ? <Shape code={b.shapes[0]} size={90} link={false} /> : "No screenshot"}</div>}
              <b>{b.name}</b>
              <div className="row wrap gap-s">{b.tags.map(t => <span key={t} className="tag">#{t}</span>)}</div>
              {b.shapes.length > 0 && <div className="row wrap gap-s">{b.shapes.map(c => <Shape key={c} code={c} size={34} />)}</div>}
              {b.notes && <p className="small muted">{b.notes}</p>}
              <div className="row gap-s">
                <button className="btn primary" onClick={() => copy(b.code)}>Copy blueprint</button>
                <button className="btn" onClick={() => { setCalc(b.code + " "); scrollTo({ top: 0, behavior: "smooth" }); }}>Cost</button>
                {"share" in navigator && <button className="btn" onClick={() => navigator.share({ title: b.name, text: b.code }).catch(() => {})}>Share</button>}
                <button className="btn danger" onClick={() => { if (confirm(`Delete ${b.name}?`)) setState(st => ({ ...st, blueprints: st.blueprints.filter(x => x.id !== b.id) })); }}>Delete</button>
              </div>
              <span className="muted small">Added {ago(b.t)}</span>
            </div>
          ))}
        </div>
      ) : <Card><p className="muted">No blueprints yet.</p></Card>}
    </div>
  );
}

// ---------- Blueprint cost calculator ----------
function CostCalc({ code: initial }: { code: string }) {
  const [code, setCode] = useState(initial.trim());
  const [info, setInfo] = useState<BlueprintInfo | null | "bad">(null);
  const [manual, setManual] = useState(100);
  const [mult, setMult] = useState(1);
  useEffect(() => { if (initial) setCode(initial.trim()); }, [initial]);
  useEffect(() => { if (!code.trim()) { setInfo(null); return; } readBlueprint(code).then(r => setInfo(r ?? "bad")); }, [code]);
  const n = info && info !== "bad" ? info.total : manual;
  const rows = info && info !== "bad" ? Object.entries(info.buildings).sort((a, b) => b[1] - a[1]) : [];
  return (
    <Card title="Blueprint cost calculator">
      <div className="form-grid">
        <label className="field wide">Blueprint code<textarea rows={2} value={code} onChange={e => setCode(e.target.value)} placeholder="SHAPEZ2-…  (paste one, or leave empty and type a machine count)" /></label>
        {(!info || info === "bad") && <label className="field">Machines<input type="number" min={0} value={manual} onChange={e => setManual(Math.max(0, Number(e.target.value)))} /></label>}
        <label className="field">Paste cost multiplier<select value={mult} onChange={e => setMult(Number(e.target.value))}><option value={0}>0% (Relaxed / Normal)</option><option value={1}>100% (Challenge)</option></select></label>
      </div>
      {info === "bad" && <p className="small err">Couldn't read that blueprint code. Type the machine count instead.</p>}
      <div className="row wrap gap center top-s">
        <div className="bp-cost"><b>{pasteCost(n, mult).toLocaleString()}</b><span>blueprint points to paste</span></div>
        <div className="small muted">{n.toLocaleString()} machines · ceil((machines − 1)<sup>1.3</sup>) × multiplier, from the <a href="https://shapez2.wiki.gg/wiki/Blueprints" target="_blank" rel="noreferrer">wiki</a>. {mult === 1 && n > 1 && <>Splitting it into 2 halves would cost {(2 * pasteCost(Math.ceil(n / 2))).toLocaleString()}.</>}</div>
      </div>
      {rows.length > 0 && <div className="row wrap gap-s top-s">{rows.map(([k, v]) => <span key={k} className="tag"><b>{v}×</b> {k}</span>)}{info && info !== "bad" && info.islands > 0 && <span className="tag">{info.islands} platforms</span>}</div>}
    </Card>
  );
}

// ---------- Platform layout planner ----------
const KINDS = [
  { id: "mine", name: "Mining", color: "#8d96c2" }, { id: "cut", name: "Cutting", color: "#3fe6f0" }, { id: "paint", name: "Painting", color: "#ff4a5a" },
  { id: "stack", name: "Stacking", color: "#ffd83d" }, { id: "crystal", name: "Crystals", color: "#e64cff" }, { id: "pins", name: "Pins", color: "#9aa0ad" },
  { id: "fluid", name: "Fluids", color: "#3d8bff" }, { id: "train", name: "Train station", color: "#3ee07a" }, { id: "vortex", name: "Vortex input", color: "#ffffff" },
];
const W = 18, H = 12;

export function Platforms() {
  const s = useStore(x => x);
  const layouts = s.layouts ?? [];
  const [cur, setCur] = useState(layouts[0]?.id ?? "");
  const [kind, setKind] = useState("cut");
  const [linkFrom, setLinkFrom] = useState<string | null>(null);
  const [mode, setMode] = useState<"paint" | "link" | "erase">("paint");
  const lay = layouts.find(l => l.id === cur);
  const upd = (f: (l: NonNullable<typeof lay>) => NonNullable<typeof lay>) => setState(st => ({ ...st, layouts: st.layouts.map(l => l.id === cur ? f(l) : l) }));
  const create = () => { const id = uid(); setState(st => ({ ...st, layouts: [...(st.layouts ?? []), { id, name: `Layout ${layouts.length + 1}`, cells: {}, links: [] }] })); setCur(id); };
  const click = (k: string) => {
    if (!lay) return;
    if (mode === "paint") upd(l => ({ ...l, cells: { ...l.cells, [k]: kind } }));
    if (mode === "erase") upd(l => { const c = { ...l.cells }; delete c[k]; return { ...l, cells: c, links: l.links.filter(([a, b]) => a !== k && b !== k) }; });
    if (mode === "link") {
      if (!lay.cells[k]) return;
      if (!linkFrom) setLinkFrom(k);
      else { if (linkFrom !== k) upd(l => ({ ...l, links: [...l.links, [linkFrom, k]] })); setLinkFrom(null); }
    }
  };
  const xy = (k: string) => k.split(",").map(Number);
  const counts = lay ? KINDS.map(kd => ({ ...kd, n: Object.values(lay.cells).filter(v => v === kd.id).length })).filter(x => x.n) : [];
  return (
    <div className="page">
      <div className="page-h"><div><h1>Platform planner</h1><p className="muted">Sketch your space platforms on a grid. Paint tiles by job, then link them to plan belts and rails.</p></div>
        <div className="row gap-s">
          {layouts.length > 0 && <select value={cur} onChange={e => setCur(e.target.value)}>{layouts.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}</select>}
          <button className="btn primary" onClick={create}>+ New layout</button>
        </div></div>
      {!lay ? <Card><p className="muted">Make a layout to start.</p></Card> : (
        <div className="plan-wrap">
          <Card className="plan-tools">
            <label className="field">Name<input value={lay.name} onChange={e => upd(l => ({ ...l, name: e.target.value }))} /></label>
            <div className="seg top-s"><button className={mode === "paint" ? "on" : ""} onClick={() => setMode("paint")}>Paint</button><button className={mode === "link" ? "on" : ""} onClick={() => setMode("link")}>Link</button><button className={mode === "erase" ? "on" : ""} onClick={() => setMode("erase")}>Erase</button></div>
            <div className="kinds">{KINDS.map(k => <button key={k.id} className={`chip ${kind === k.id && mode === "paint" ? "on" : ""}`} onClick={() => { setKind(k.id); setMode("paint"); }}><i className="dot" style={{ background: k.color }} />{k.name}</button>)}</div>
            <div className="small muted">{Object.keys(lay.cells).length} platforms · {lay.links.length} links</div>
            <div className="row wrap gap-s">{counts.map(c => <span key={c.id} className="tag">{c.n}× {c.name}</span>)}</div>
            {mode === "link" && <p className="small">{linkFrom ? "Now tap the platform to link to." : "Tap a platform to start a link."}</p>}
            <button className="btn danger top-s" onClick={() => { if (confirm("Delete this layout?")) { setState(st => ({ ...st, layouts: st.layouts.filter(l => l.id !== cur) })); setCur(""); } }}>Delete layout</button>
          </Card>
          <Card className="plan-grid-card">
            <svg viewBox={`0 0 ${W * 10} ${H * 10}`} className="plan-grid">
              {Array.from({ length: W * H }, (_, i) => {
                const x = i % W, y = Math.floor(i / W), k = `${x},${y}`;
                const kd = KINDS.find(z => z.id === lay.cells[k]);
                return <rect key={k} x={x * 10 + 0.5} y={y * 10 + 0.5} width="9" height="9" rx="1.5" fill={kd ? kd.color : "rgba(255,255,255,.04)"} fillOpacity={kd ? 0.85 : 1} stroke={linkFrom === k ? "#fff" : "rgba(120,150,255,.15)"} strokeWidth={linkFrom === k ? 1 : 0.3} onClick={() => click(k)} style={{ cursor: "pointer" }} />;
              })}
              {lay.links.map(([a, b], i) => { const [x1, y1] = xy(a), [x2, y2] = xy(b); return <line key={i} x1={x1 * 10 + 5} y1={y1 * 10 + 5} x2={x2 * 10 + 5} y2={y2 * 10 + 5} stroke="#fff" strokeOpacity=".75" strokeWidth="1.2" strokeDasharray="2 1.5" style={{ pointerEvents: "none" }} />; })}
            </svg>
          </Card>
        </div>
      )}
    </div>
  );
}
