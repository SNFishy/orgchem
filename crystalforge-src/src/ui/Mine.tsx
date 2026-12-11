import { useEffect, useRef, useState } from "react";
import { LAYERS, ORES, TRACES } from "../gen/catalog";
import { Rng, hash32 } from "../gen/rng";
import { DRILL_MAX, drillCost, drillRate, fmtK, layerOres, layerTraces, offlineHours, oreCap, tapPower } from "../game/defs";
import { buyDrill, drillActive, openLayer, store, tapRock, useBoost, useGame } from "../game/store";
import { rankOf } from "../game/defs";
import { countdown, fmt, useNow } from "./common";
import { sfx } from "./sfx";
import { MineExtras } from "./MineExtras";
import { Shard, Icon } from "./icons";

interface Float {
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
}

export function Mine() {
  const s = useGame();
  const [layer, setLayer] = useState(s.layers - 1);
  const now = useNow(1000);
  const cap = oreCap(s.up.cart);
  const od = drillActive(s, now);
  const rank = rankOf(s.xp).rank;
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Mine</h1>
          <p>Tap the rock face for ore. Drills keep digging on their own, for up to {offlineHours(s.up.cart)} hours while you're away.</p>
        </div>
        <div className="row gap-s">
          {od ? <span className="pill"><Icon name="fuel" size={12} /> Overdrive · {countdown((s.boosts.b_drill ?? 0) - now)}</span> : (s.items.b_drill ?? 0) > 0 && <button className="btn sm" onClick={() => useBoost("b_drill")}>Use Overdrive Oil ×{s.items.b_drill}</button>}
        </div>
      </div>
      <MineExtras />
      <div className="mine-layout">
        <div>
          <RockFace layer={layer} />
          <div style={{ marginTop: 16 }}>
            {LAYERS.map((L) => {
              const open = L.id < s.layers;
              const next = L.id === s.layers;
              const lvl = s.drills[L.id];
              const c = drillCost(L.id, lvl);
              const rate = drillRate(lvl) * (od ? 3 : 1);
              return (
                <div key={L.id} className={`layer ${layer === L.id && open ? "sel" : ""} ${open ? "" : "locked"}`} onClick={() => open && setLayer(L.id)} style={{ cursor: open ? "pointer" : "default" }}>
                  <span className="bar" style={{ background: L.color }} />
                  <div>
                    <div className="row gap-s"><b>{L.name}</b><span className="small faint">{L.depth}</span></div>
                    <div className="small muted">{L.blurb}</div>
                    <div className="layer-ores">
                      {layerOres(L.id).map((o) => <span key={o.id}><i className="ore-dot" style={{ background: o.color, width: 9, height: 9 }} />{o.name}</span>)}
                      {layerTraces(L.id).map((t) => <span key={t.id} className="muted">+ {t.name} traces</span>)}
                    </div>
                  </div>
                  <div className="col gap-s layer-act" onClick={(e) => e.stopPropagation()}>
                    {open ? (
                      <>
                        <span className="small muted">Drill {lvl}/{DRILL_MAX} · {fmt1(rate)} ore/min each</span>
                        <button className="btn sm" disabled={c === null || s.shards < c} onClick={() => { if (buyDrill(L.id)) sfx.coin(); }}>{c === null ? "Max" : <>Upgrade drill <span className="cost"><Shard size={11} /> {fmtK(c)}</span></>}</button>
                      </>
                    ) : next ? (
                      <>
                        <span className="small muted">Needs rank {L.rank}</span>
                        <button className="btn sm primary" disabled={rank < L.rank || s.shards < L.cost} onClick={() => { const e = openLayer(L.id); if (e) store.toast({ kind: "warn", title: "Can't open yet", body: e }); else { setLayer(L.id); sfx.rankUp(); } }}>Open <span className="cost"><Shard size={11} /> {fmtK(L.cost)}</span></button>
                      </>
                    ) : <span className="small faint">Locked</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="card tight">
          <div className="label">Ore stock · {fmtK(cap)} max each</div>
          <div className="ore-list">
            {ORES.filter((o) => o.layer < s.layers).map((o) => (
              <div key={o.id}>
                <div className="ore-row">
                  <i className="ore-dot" style={{ background: o.color, width: 10, height: 10 }} />
                  <span>{o.name}</span>
                  <b className="num">{fmt(s.ores[o.id])}</b>
                </div>
                <div className="ore-cap"><span style={{ width: `${Math.min(100, (s.ores[o.id] / cap) * 100)}%` }} /></div>
              </div>
            ))}
          </div>
          <div className="label" style={{ marginTop: 16 }}>Trace elements</div>
          <div className="ore-list">
            {TRACES.filter((t) => t.id && t.layer < s.layers).map((t) => (
              <div key={t.id} className="ore-row"><i className="ore-dot" style={{ background: t.color, width: 10, height: 10 }} /><span>{t.name}</span><b className="num">{fmt(s.traces[t.id])}</b></div>
            ))}
          </div>
          <p className="small muted" style={{ marginBottom: 0 }}>Trace elements turn up while tapping, in geodes and in the Market. {tapPower(s.up.hammer)} ore per tap; upgrade the Rock Hammer in the Workshop for more.</p>
        </div>
      </div>
    </div>
  );
}
const fmt1 = (n: number) => (n >= 100 ? Math.round(n).toLocaleString() : n.toFixed(1));

function RockFace({ layer }: { layer: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [floats, setFloats] = useState<Float[]>([]);
  const fid = useRef(0);
  const L = LAYERS[layer];
  useEffect(() => {
    const c = ref.current!;
    const draw = () => {
      const w = c.clientWidth, h = c.clientHeight;
      const dpr = Math.min(2, devicePixelRatio);
      c.width = w * dpr;
      c.height = h * dpr;
      const x = c.getContext("2d")!;
      x.scale(dpr, dpr);
      const r = new Rng(hash32("rock", layer));
      const base = L.color;
      x.fillStyle = "#14161c";
      x.fillRect(0, 0, w, h);
      // strata
      for (let i = 0; i < 9; i++) {
        x.fillStyle = shade(base, 0.12 + r.next() * 0.22);
        x.beginPath();
        const y0 = (i / 9) * h;
        x.moveTo(0, y0);
        for (let px = 0; px <= w; px += 24) x.lineTo(px, y0 + Math.sin(px / 90 + i) * 8 + r.range(-4, 4));
        x.lineTo(w, h);
        x.lineTo(0, h);
        x.closePath();
        x.fill();
      }
      // facets
      for (let i = 0; i < 160; i++) {
        const px = r.next() * w, py = r.next() * h, sz = 6 + r.next() * 26;
        x.fillStyle = shade(base, 0.1 + r.next() * 0.25);
        x.beginPath();
        x.moveTo(px, py - sz);
        x.lineTo(px + sz * 0.8, py + r.range(-4, 4));
        x.lineTo(px + r.range(-4, 4), py + sz * 0.7);
        x.lineTo(px - sz * 0.9, py);
        x.closePath();
        x.fill();
      }
      // ore specks
      const ores = layerOres(layer);
      for (let i = 0; i < 70; i++) {
        const o = r.pick(ores);
        const px = r.next() * w, py = r.next() * h, sz = 2 + r.next() * 5;
        x.fillStyle = o.color;
        x.globalAlpha = 0.55 + r.next() * 0.4;
        x.beginPath();
        x.moveTo(px, py - sz);
        x.lineTo(px + sz, py);
        x.lineTo(px, py + sz);
        x.lineTo(px - sz, py);
        x.fill();
      }
      x.globalAlpha = 1;
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(c);
    return () => ro.disconnect();
  }, [layer]);
  const tap = (e: React.PointerEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const res = tapRock(layer);
    if (!res) return;
    sfx.tap();
    const id = ++fid.current;
    const fl: Float[] = [{ id, x: e.clientX - rect.left, y: e.clientY - rect.top - 10, text: `+${res.amount} ${ORES[res.ore].name}`, color: ORES[res.ore].color }];
    if (res.trace) fl.push({ id: ++fid.current, x: e.clientX - rect.left, y: e.clientY - rect.top + 10, text: `+ ${TRACES[res.trace].name}`, color: TRACES[res.trace].color });
    if (res.geode) fl.push({ id: ++fid.current, x: e.clientX - rect.left, y: e.clientY - rect.top - 30, text: "Geode!", color: "#ffc451" });
    setFloats((f) => [...f.slice(-14), ...fl]);
    setTimeout(() => setFloats((f) => f.filter((x) => !fl.some((y) => y.id === x.id))), 950);
  };
  return (
    <div className="rockface" onPointerDown={tap}>
      <canvas ref={ref} />
      <span className="rf-hint">{L.name} · tap to mine</span>
      {floats.map((f) => <span key={f.id} className="float" style={{ left: f.x, top: f.y, color: f.color }}>{f.text}</span>)}
    </div>
  );
}
function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`;
}
