// Photo mode: a full-screen 3D view of a planet with backdrops, framing and a caption, saved as a PNG.
import { useRef, useState } from "react";
import { PlanetViewer } from "../three/PlanetViewer";
import { TIERS, VARIANTS } from "../gen/catalog";
import { REALM_META } from "../gen/realms";
import type { PlanetDef } from "../gen/universe";
import { mutationOf } from "../gen/collect";
import { useGame } from "../game/store";
import { Glyph } from "./icons";

const BACKDROPS = [
  { id: "space", name: "Starfield", css: "#03050c", stops: ["#03050c", "#03050c"], stars: true },
  { id: "nebula", name: "Nebula", css: "radial-gradient(ellipse at 30% 30%, #4a2a7a, #120a2a 55%, #03050c)", stops: ["#4a2a7a", "#120a2a", "#03050c"], stars: true },
  { id: "realm", name: "Universe", css: "", stops: [], stars: true },
  { id: "sunset", name: "Sunset", css: "linear-gradient(180deg, #ff9a5a, #b0407a 55%, #1a0a2a)", stops: ["#ff9a5a", "#b0407a", "#1a0a2a"], stars: false },
  { id: "studio", name: "Studio", css: "radial-gradient(circle at 50% 45%, #3a4258, #0c0f18 70%)", stops: ["#3a4258", "#0c0f18"], stars: false },
  { id: "black", name: "Black", css: "#000", stops: ["#000", "#000"], stars: false },
] as const;
type Bd = (typeof BACKDROPS)[number]["id"];

export function PhotoMode({ planet, tier, variant = 0, mut = 0, title, sub, onClose }: { planet: PlanetDef; tier: number; variant?: number; mut?: number; title: string; sub?: string; onClose: () => void }) {
  const s = useGame();
  const gl = useRef<HTMLCanvasElement | null>(null);
  const [bd, setBd] = useState<Bd>("nebula");
  const [caption, setCaption] = useState(true);
  const [frame, setFrame] = useState(true);
  const [spin, setSpin] = useState(false);
  const [flash, setFlash] = useState(false);
  const rc = REALM_META.color;
  const b = BACKDROPS.find((x) => x.id === bd)!;
  const css = bd === "realm" ? `radial-gradient(ellipse at 50% 40%, ${rc}55, #0a0c18 60%, #03050c)` : b.css;
  const stops = bd === "realm" ? [`${rc}`, "#0a0c18", "#03050c"] : [...b.stops];
  const accent = variant ? VARIANTS[variant].color : TIERS[tier].color;
  const line = [TIERS[tier].name, variant ? VARIANTS[variant].name : "", mutationOf(mut)?.name ?? "", `${REALM_META.name} universe`].filter(Boolean).join(" · ");

  const save = () => {
    const src = gl.current;
    if (!src) return;
    const W = src.width, H = src.height;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const x = c.getContext("2d")!;
    const g = bd === "sunset" ? x.createLinearGradient(0, 0, 0, H) : x.createRadialGradient(W * 0.5, H * 0.4, 0, W * 0.5, H * 0.45, Math.max(W, H) * 0.7);
    stops.forEach((col, i) => g.addColorStop(stops.length === 1 ? 0 : i / (stops.length - 1), col.length === 9 ? col.slice(0, 7) : col));
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    x.drawImage(src, 0, 0);
    const u = Math.min(W, H) / 100;
    if (frame) {
      x.strokeStyle = accent;
      x.lineWidth = u * 0.8;
      x.strokeRect(u * 2, u * 2, W - u * 4, H - u * 4);
    }
    if (caption) {
      const grd = x.createLinearGradient(0, H * 0.72, 0, H);
      grd.addColorStop(0, "rgba(0,0,0,0)");
      grd.addColorStop(1, "rgba(0,0,0,0.75)");
      x.fillStyle = grd;
      x.fillRect(0, H * 0.72, W, H * 0.28);
      x.fillStyle = "#fff";
      x.font = `700 ${u * 5.2}px Inter, system-ui, sans-serif`;
      x.fillText(title, u * 6, H - u * 13);
      x.fillStyle = accent;
      x.font = `600 ${u * 2.6}px Inter, system-ui, sans-serif`;
      x.fillText(line, u * 6, H - u * 8.5);
      x.fillStyle = "rgba(255,255,255,0.6)";
      x.font = `500 ${u * 2.2}px Inter, system-ui, sans-serif`;
      x.fillText(`${sub ? sub + " · " : ""}Photographed by ${s.name} · Star Charter`, u * 6, H - u * 5);
    }
    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = `${title.replace(/[^\w-]+/g, "-")}.png`;
    a.click();
    setFlash(true);
    setTimeout(() => setFlash(false), 350);
  };

  return (
    <div className="photo-mode" style={{ background: css }} role="dialog" aria-label="Photo mode">
      <div className="pm-view">
        <PlanetViewer planet={planet} tier={tier} quality="high" variant={variant} mut={mut} photo={(c) => (gl.current = c)} stars={b.stars} spin={spin} reduced={s.settings.reducedMotion} />
        {frame && <div className="pm-frame" style={{ borderColor: accent }} />}
        {caption && (
          <div className="pm-caption">
            <b>{title}</b>
            <span style={{ color: accent }}>{line}</span>
            <small>{sub ? `${sub} · ` : ""}Photographed by {s.name}</small>
          </div>
        )}
        {flash && <div className="pm-flash" />}
      </div>
      <div className="pm-bar">
        <div className="pm-group">
          {BACKDROPS.map((x) => <button key={x.id} className={`pm-chip ${bd === x.id ? "on" : ""}`} onClick={() => setBd(x.id)}>{x.name}</button>)}
        </div>
        <div className="pm-group">
          <button className={`pm-chip ${caption ? "on" : ""}`} onClick={() => setCaption(!caption)}>Caption</button>
          <button className={`pm-chip ${frame ? "on" : ""}`} onClick={() => setFrame(!frame)}>Frame</button>
          <button className={`pm-chip ${spin ? "on" : ""}`} onClick={() => setSpin(!spin)}>Spin</button>
        </div>
        <div className="pm-group">
          <button className="btn primary" onClick={save}><Glyph name="eye" size={15} /> Save photo</button>
          <button className="btn ghost" onClick={onClose}>Close</button>
        </div>
      </div>
      <div className="pm-hint">Drag to turn the planet. Scroll or pinch to zoom.</div>
    </div>
  );
}
