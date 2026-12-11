// The Museum: donate duplicates to earn pedestals, level up a wing for each mineral family,
// and walk each wing in 3D.
import { useMemo, useState } from "react";
import { MINERALS, PER_MINERAL, crystal } from "../gen/catalog";
import { PEDESTALS, WINGS, WING_LEVELS, WING_NAMES, pedestalOf } from "../game/extras-data";
import { bonuses, donate, donateSpares } from "../game/extras";
import { store, updateSettings, useGame } from "../game/store";
import { useUI } from "../App";
import { Gallery3D, type GallerySlot } from "../three/Gallery3D";
import { pickQuality } from "../three/specimen";
import { Empty, Modal, Seg, Stat, Thumb, fmt } from "./common";
import { Bar } from "./xcommon";
import { sfx } from "./sfx";
import { Icon } from "./icons";

export function Museum() {
  const s = useGame();
  const [wing, setWing] = useState<number | null>(null);
  const [confirm, setConfirm] = useState(false);
  const b = bonuses(s);
  const exhibits = Object.keys(s.x.museum).length;
  const tiers = useMemo(() => {
    const t = new Array(PEDESTALS.length).fill(0);
    for (const k in s.x.museum) { const p = pedestalOf(s.x.museum[k]); if (p >= 0) t[p]++; }
    return t;
  }, [s.x.donations]);
  const spare = useMemo(() => {
    let n = 0;
    for (const k in s.inv) { const inv = s.inv[k]; for (let v = 0; v < 8; v++) n += Math.max(0, inv[v] - (v === 0 ? s.settings.keepCopies : 1)); }
    return n;
  }, [store.rev]);
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Museum</h1>
          <p>Donate duplicate crystals. Every crystal you donate earns a pedestal, and more copies upgrade it from Stone to Diamond. Pedestals level up each wing, and every wing level gives a permanent bonus.</p>
        </div>
        <div className="row gap-s wrap">
          <button className="btn sm" disabled={!spare} onClick={() => setConfirm(true)}>Donate spares ({fmt(spare)})</button>
        </div>
      </div>
      <div className="stats-row">
        <Stat label="Exhibits" value={fmt(exhibits)} sub={`${fmt(s.x.donations)} copies donated`} />
        {PEDESTALS.slice(1).map((p) => <Stat key={p.id} label={`${p.name} pedestals`} value={fmt(tiers[p.id])} sub={`${p.need}+ copies`} />)}
      </div>
      <div className="card tight row between wrap gap" style={{ marginBottom: 16 }}>
        <span className="small">Copies past your keep limit ({s.settings.keepCopies}) are {s.settings.extras === "donate" ? <b>donated to the museum</b> : <b>melted into shards</b>} as you forge.</span>
        <Seg value={s.settings.extras} onChange={(v) => updateSettings({ extras: v })} options={[{ id: "melt", label: "Melt" }, { id: "donate", label: "Donate" }]} />
      </div>
      {wing === null ? (
        <div className="wings">
          {WINGS.map((w) => {
            const pts = b.wingPoints[w.id], lvl = b.wingLevels[w.id];
            const next = WING_LEVELS[lvl];
            return (
              <button key={w.id} className="wing" onClick={() => setWing(w.id)} style={{ ["--c" as string]: w.color }}>
                <div className="row between"><b>{w.name}</b><span className="pill">{WING_NAMES[lvl]}</span></div>
                <Bar value={pts - (WING_LEVELS[lvl - 1] ?? 0)} max={(next ?? pts) - (WING_LEVELS[lvl - 1] ?? 0) || 1} color={w.color} />
                <div className="small muted">{fmt(pts)} pedestal points{next ? ` · ${fmt(next - pts)} to level ${WING_NAMES[lvl + 1]}` : " · complete"}</div>
                <div className="small">{w.bonus} per level{lvl ? <span className="muted"> (now ×{lvl})</span> : ""}</div>
              </button>
            );
          })}
        </div>
      ) : <WingView wing={wing} onBack={() => setWing(null)} />}
      {confirm && (
        <Modal onClose={() => setConfirm(false)} title="Donate your spares?">
          <p>This donates every normal copy above {s.settings.keepCopies}, and every Silver, Gold and Rainbow copy above 1, to the museum. Donated crystals stay in your Codex.</p>
          <div className="row gap-s"><button className="btn grow" onClick={() => setConfirm(false)}>Cancel</button><button className="btn primary grow" onClick={() => { const n = donateSpares(s.settings.keepCopies); sfx.fuse(); store.toast({ kind: "good", title: `Donated ${fmt(n)} copies` }); setConfirm(false); }}>Donate {fmt(spare)}</button></div>
        </Modal>
      )}
    </div>
  );
}

function WingView({ wing, onBack }: { wing: number; onBack: () => void }) {
  const s = useGame();
  const ui = useUI();
  const w = WINGS[wing];
  const [sort, setSort] = useState<"best" | "new">("best");
  const ex = useMemo(() => Object.keys(s.x.museum).map(Number).filter((id) => crystal(id).mineral.family === w.family)
    .sort((a, b) => (sort === "best" ? s.x.museum[b] - s.x.museum[a] : b - a)), [s.x.donations, sort, wing]);
  const slots: (GallerySlot | null)[] = useMemo(() => Array.from({ length: 12 }, (_, i) => {
    const id = ex[i];
    if (id === undefined) return null;
    return { id, v: s.best[id]?.[3] ?? 0, salt: s.best[id]?.[2] ?? 1, ped: PEDESTALS[pedestalOf(s.x.museum[id])].color };
  }), [ex]);
  const total = MINERALS.filter((m) => m.family === w.family).length * PER_MINERAL;
  // crystals of this wing you could donate now
  const canGive = useMemo(() => Object.keys(s.inv).map(Number).filter((id) => crystal(id).mineral.family === w.family && s.inv[id][0] > 1).sort((a, b) => s.inv[b][0] - s.inv[a][0]).slice(0, 24), [store.rev, wing]);
  return (
    <>
      <div className="row gap-s wrap" style={{ marginBottom: 12 }}>
        <button className="btn sm" onClick={onBack}><Icon name="arrow-left" size={12} /> All wings</button>
        <b>{w.name}</b><span className="muted small">{fmt(ex.length)} of {fmt(total)} crystals exhibited</span>
      </div>
      {ex.length ? (
        <div className="gallery-wrap museum-hall"><Gallery3D slots={slots} quality={pickQuality(s.settings.quality)} focus={null} hallColor={w.color} onPick={(i) => ex[i] !== undefined && ui.inspect(ex[i])} onHover={() => {}} /></div>
      ) : <Empty title="This wing is empty" body="Donate a crystal from this family to open it." />}
      {canGive.length > 0 && (
        <div className="card" style={{ marginTop: 16 }}>
          <h3>Ready to donate</h3>
          <p className="small muted" style={{ marginTop: -6 }}>Crystals from this family you have more than one of. Tap to donate one copy.</p>
          <div className="thumb-row">
            {canGive.map((id) => (
              <button key={id} className="mini plain" onClick={() => { if (donate(id, 0, 1)) sfx.tap(); }} title={crystal(id).name}>
                <Thumb id={id} salt={s.best[id]?.[2] ?? 1} size={64} />
                <span className="small muted">×{s.inv[id][0]}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="card" style={{ marginTop: 16 }}>
        <div className="card-head"><h3>Exhibits</h3><Seg value={sort} onChange={setSort} options={[{ id: "best", label: "Best pedestals" }, { id: "new", label: "Catalogue order" }]} /></div>
        <div className="exhibits">
          {ex.slice(0, 240).map((id) => {
            const n = s.x.museum[id], t = pedestalOf(n), nx = PEDESTALS[t + 1];
            return (
              <button key={id} className="exhibit" onClick={() => ui.inspect(id)} style={{ ["--c" as string]: PEDESTALS[t].color }}>
                <Thumb id={id} variant={s.best[id]?.[3] ?? 0} salt={s.best[id]?.[2] ?? 1} size={72} />
                <span className="ped-bar" />
                <span className="small ellipsis">{crystal(id).name}</span>
                <span className="small muted">{PEDESTALS[t].name} · {n}{nx ? `/${nx.need}` : ""}</span>
              </button>
            );
          })}
        </div>
        {ex.length > 240 && <div className="small muted" style={{ marginTop: 8 }}>Showing the first 240 exhibits.</div>}
      </div>
    </>
  );
}
