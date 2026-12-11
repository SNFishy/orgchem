import { useEffect, useRef, useState } from "react";
import { LAYERS, ORES, TRACES, WORLD, WORLD_META } from "../gen/catalog";
import { oreMul } from "../game/extras";
import { MineEmblem, Meter, Pips } from "./MineArt";
import { Rng, hash32 } from "../gen/rng";
import { DRILL_MAX, drillCost, drillRate, fmtK, layerOres, layerTraces, offlineHours, oreCap, tapPower } from "../game/defs";
import { buyDrill, drillActive, openLayer, store, tapRock, useBoost, useGame } from "../game/store";
import { rankOf } from "../game/defs";
import { countdown, fmt, useNow } from "./common";
import { sfx } from "./sfx";
import { MineExtras } from "./MineExtras";
import { BossPanel, QuestsPanel } from "./Quests";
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
  const rateOf = (L: number) => drillRate(s.drills[L]) * oreMul(s, L) * (od ? 3 : 1);
  const totalRate = LAYERS.filter((L) => L.id < s.layers).reduce((a, L) => a + rateOf(L.id) * layerOres(L.id).length, 0);
  const openOres = ORES.filter((o) => o.layer < s.layers);
  const full = openOres.filter((o) => s.ores[o.id] >= cap).length;
  const mined = s.oreMined.reduce((a, b) => a + b, 0);
  return (
    <div className="page mine-page" style={{ ["--mc" as string]: WORLD_META.color }}>
      <div className="mine-hero">
        <MineEmblem world={WORLD} size={64} />
        <div className="grow" style={{ minWidth: 0 }}>
          <div className="label" style={{ marginBottom: 2 }}>Mine</div>
          <h1 style={{ margin: 0 }}>{WORLD_META.name}</h1>
          <p className="muted small" style={{ margin: "2px 0 0" }}>Tap the rock face for ore. Drills dig on their own, for up to {offlineHours(s.up.cart)} hours while you're away.</p>
        </div>
        <div className="mine-hero-act">
          {od ? <span className="pill"><Icon name="fuel" size={12} /> Overdrive ×3 · {countdown((s.boosts.b_drill ?? 0) - now)}</span> : (s.items.b_drill ?? 0) > 0 && <button className="btn sm" onClick={() => useBoost("b_drill")}><Icon name="fuel" size={13} /> Overdrive ×{s.items.b_drill}</button>}
        </div>
      </div>
      <div className="hero-tiles">
        <div className="htile"><span>Drill output</span><b>{fmt1(totalRate)}<small> ore/min</small></b></div>
        <div className="htile"><span>Layers open</span><b>{s.layers}<small> / {LAYERS.length}</small></b></div>
        <div className="htile"><span>Ore mined here</span><b>{fmtK(mined)}</b></div>
        <div className="htile"><span>Stores full</span><b className={full ? "warn-t" : ""}>{full}<small> / {openOres.length}</small></b></div>
        <div className="htile"><span>Per tap</span><b>{fmt(tapPower(s.up.hammer) * oreMul(s, layer))}<small> ore</small></b></div>
      </div>
      <div className="mine-layout">
        <div style={{ minWidth: 0 }}>
          <div className="layer-tabs" role="tablist">
            {LAYERS.filter((L) => L.id < s.layers).map((L) => (
              <button key={L.id} role="tab" aria-selected={layer === L.id} className={`ltab ${layer === L.id ? "on" : ""}`} style={{ ["--c" as string]: L.color }} onClick={() => setLayer(L.id)}>
                <i />{L.name}
              </button>
            ))}
          </div>
          <RockFace layer={layer} />
          <div className="mine-goals" style={{ marginTop: 16 }}><BossPanel compact /><QuestsPanel compact /></div>
          <div><MineExtras /></div>
          <div className="label" style={{ margin: "20px 0 10px" }}>The shaft</div>
          <div className="shaft">
            {LAYERS.map((L) => {
              const open = L.id < s.layers;
              const next = L.id === s.layers;
              const lvl = s.drills[L.id];
              const c = drillCost(L.id, lvl);
              const rate = rateOf(L.id);
              const nextRate = drillRate(lvl + 1) * oreMul(s, L.id) * (od ? 3 : 1);
              return (
                <div key={L.id} className={`shaft-row ${layer === L.id && open ? "sel" : ""} ${open ? "" : next ? "next" : "locked"}`} style={{ ["--c" as string]: L.color }} onClick={() => open && setLayer(L.id)}>
                  <div className="shaft-depth"><span className="shaft-n">{L.id + 1}</span><span className="shaft-line" /></div>
                  <div className="shaft-body">
                    <div className="row between gap wrap">
                      <div className="row gap-s" style={{ minWidth: 0 }}><b>{L.name}</b><span className="small faint">{L.depth}</span></div>
                      {open && <span className="small muted">{fmt1(rate)} ore/min each</span>}
                    </div>
                    <div className="small muted clamp2">{L.blurb}</div>
                    <div className="chips-row">
                      {layerOres(L.id).map((o) => <span key={o.id} className="ore-chip"><i style={{ background: o.color }} />{o.name}</span>)}
                      {layerTraces(L.id).map((t) => <span key={t.id} className="ore-chip trace"><i style={{ background: t.color }} />{t.name}</span>)}
                    </div>
                    {open ? (
                      <div className="drill-row" onClick={(e) => e.stopPropagation()}>
                        <div className="grow" style={{ minWidth: 0 }}>
                          <div className="small"><b>Drill {lvl}</b><span className="faint"> / {DRILL_MAX}</span>{c !== null && <span className="faint"> · next {fmt1(nextRate)}/min</span>}</div>
                          <Pips n={lvl} of={DRILL_MAX} color={L.color} />
                        </div>
                        <button className="btn sm" disabled={c === null || s.shards < c} onClick={() => { if (buyDrill(L.id)) sfx.coin(); }}>{c === null ? "Max" : <>Upgrade <span className="cost"><Shard size={11} /> {fmtK(c)}</span></>}</button>
                      </div>
                    ) : next ? (
                      <div className="drill-row" onClick={(e) => e.stopPropagation()}>
                        <div className="grow col gap-s" style={{ minWidth: 0 }}>
                          <Meter label="Rank" value={rank} max={L.rank} right={`${Math.min(rank, L.rank)} / ${L.rank}`} color={L.color} />
                          <Meter label="Shards" value={s.shards} max={L.cost} right={`${fmtK(Math.min(s.shards, L.cost))} / ${fmtK(L.cost)}`} color={L.color} />
                        </div>
                        <button className="btn sm primary" disabled={rank < L.rank || s.shards < L.cost} onClick={() => { const e = openLayer(L.id); if (e) store.toast({ kind: "warn", title: "Can't open yet", body: e }); else { setLayer(L.id); sfx.rankUp(); } }}>Open layer</button>
                      </div>
                    ) : <div className="small faint" style={{ marginTop: 8 }}><Icon name="lock" size={12} /> Open the layer above first</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="card tight ore-side">
          <div className="row between"><div className="label" style={{ margin: 0 }}>Ore stock</div><span className="small faint">{fmtK(cap)} max each</span></div>
          {LAYERS.filter((L) => L.id < s.layers).map((L) => (
            <div key={L.id} className="ore-group">
              <div className="ore-group-h" style={{ color: L.color }}>{L.name}</div>
              {layerOres(L.id).map((o) => {
                const f = Math.min(1, s.ores[o.id] / cap);
                return (
                  <div key={o.id} className="ore-tile">
                    <div className="ore-row">
                      <i className="ore-dot" style={{ background: o.color, width: 10, height: 10 }} />
                      <span>{o.name}</span>
                      <b className="num">{fmt(s.ores[o.id])}</b>
                    </div>
                    <div className="ore-meta"><span className={`ore-cap ${f >= 1 ? "full" : ""}`}><span style={{ width: `${f * 100}%`, background: o.color }} /></span><span className="small faint">{f >= 1 ? "Full" : `+${fmt1(rateOf(L.id))}/min`}</span></div>
                  </div>
                );
              })}
            </div>
          ))}
          <div className="label" style={{ marginTop: 16 }}>Trace elements</div>
          <div className="ore-list">
            {TRACES.filter((t) => t.id && t.layer < s.layers).map((t) => (
              <div key={t.id} className="ore-row"><i className="ore-dot" style={{ background: t.color, width: 10, height: 10 }} /><span>{t.name}</span><b className="num">{fmt(s.traces[t.id])}</b></div>
            ))}
          </div>
          <p className="small muted" style={{ marginBottom: 0 }}>Trace elements turn up while tapping, in geodes and in the Market. Upgrade the Rock Hammer in the Workshop for more ore per tap.</p>
        </div>
      </div>
    </div>
  );
}
const fmt1 = (n: number) => (n >= 100 ? Math.round(n).toLocaleString() : n.toFixed(1));

function RockFace({ layer }: { layer: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [floats, setFloats] = useState<Float[]>([]);
  const [combo, setCombo] = useState(0);
  const [hit, setHit] = useState(0);
  const comboT = useRef<ReturnType<typeof setTimeout> | null>(null);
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
    setCombo((c) => c + 1);
    setHit((h) => h + 1);
    if (comboT.current) clearTimeout(comboT.current);
    comboT.current = setTimeout(() => setCombo(0), 1600);
    setTimeout(() => setFloats((f) => f.filter((x) => !fl.some((y) => y.id === x.id))), 950);
  };
  return (
    <div className={`rockface ${hit ? (hit % 2 ? "hit-a" : "hit-b") : ""}`} onPointerDown={tap}>
      <canvas ref={ref} />
      {combo > 1 && <span className={`rf-combo ${combo >= 20 ? "hot" : ""}`}>Combo ×{combo}</span>}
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
