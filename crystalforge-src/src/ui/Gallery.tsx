import { useMemo, useState } from "react";
import { crystal } from "../gen/catalog";
import { HALL_SIZE, MAX_HALLS, autoFillHall, buyHall, hallCost, placeInGallery, store, topCrystals, useGame } from "../game/store";
import { useUI } from "../App";
import { Gallery3D, type GallerySlot } from "../three/Gallery3D";
import { pickQuality } from "../three/specimen";
import { Modal, Seg, Thumb, TierBadge, VariantTag, fmt } from "./common";
import { fmtK } from "../game/defs";
import { lookColor } from "../game/extras";
import { Shard } from "./icons";

const HALL_COLORS = ["#a99bff", "#6fd3c8", "#ffc451", "#ff8aa8", "#7cc6ff", "#b8e07a", "#ff9a5a", "#e8e8f0"];
const HALL_NAMES = ["Amethyst Hall", "Aquamarine Hall", "Citrine Hall", "Rose Hall", "Sapphire Hall", "Peridot Hall", "Sunstone Hall", "Diamond Hall"];

export function Gallery() {
  const s = useGame();
  const ui = useUI();
  const [hall, setHall] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const [hover, setHover] = useState<{ i: number; x: number; y: number } | null>(null);
  const [picking, setPicking] = useState<number | null>(null);
  const base = hall * HALL_SIZE;
  const slots: (GallerySlot | null)[] = useMemo(
    () => Array.from({ length: HALL_SIZE }, (_, i) => {
      const g = s.gallery[base + i];
      return g ? { id: g[0], v: g[1], salt: s.best[g[0]]?.[2] ?? 1 } : null;
    }),
    [store.rev, hall],
  );
  const filled = s.gallery.filter(Boolean).length;
  const selItem = sel !== null ? s.gallery[base + sel] : null;
  const hItem = hover && hover.i !== null ? s.gallery[base + hover.i] : null;
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Gallery</h1>
          <p>{fmt(filled)} crystals on display across {s.halls} hall{s.halls === 1 ? "" : "s"}. Drag to look around, tap a pedestal to walk up to it.</p>
        </div>
        <div className="row gap-s">
          <button className="btn sm" onClick={() => autoFillHall(hall)}>Fill with my best</button>
          {s.halls < MAX_HALLS && <button className="btn sm" disabled={s.shards < hallCost(s.halls)} onClick={() => { if (!buyHall()) setHall(s.halls - 1); }}>New hall <span className="cost"><Shard size={11} /> {fmtK(hallCost(s.halls))}</span></button>}
        </div>
      </div>
      {s.halls > 1 && (
        <div className="tabs-scroll" style={{ marginBottom: 12 }}>
          <Seg value={hall} onChange={(h) => { setHall(h); setSel(null); }} options={Array.from({ length: s.halls }, (_, i) => ({ id: i, label: HALL_NAMES[i] }))} />
        </div>
      )}
      <div className="gallery-wrap">
        <Gallery3D
          slots={slots}
          quality={pickQuality(s.settings.quality)}
          focus={sel}
          hallColor={HALL_COLORS[hall]}
          pedColor={lookColor(s, "pedestal")}
          onPick={(i) => setSel(i === sel ? null : i)}
          onHover={(i, x, y) => setHover(i === null ? null : { i, x, y })}
        />
        {hover && hItem && <div className="g-hover" style={{ left: hover.x, top: hover.y }}>{crystal(hItem[0]).name}</div>}
        <div className="g-tools">{sel !== null && <button className="btn sm" onClick={() => setSel(null)}>Step back</button>}</div>
        {sel !== null && (
          <div className="g-panel">
            {selItem ? (
              <>
                <div className="grow">
                  <div className="row gap-s"><TierBadge tier={crystal(selItem[0]).tier} /><VariantTag v={selItem[1]} /></div>
                  <b>{crystal(selItem[0]).name}</b>
                </div>
                <button className="btn sm" onClick={() => ui.inspect(selItem[0], selItem[1])}>Inspect</button>
                <button className="btn sm" onClick={() => setPicking(sel)}>Swap</button>
                <button className="btn sm ghost" onClick={() => placeInGallery(base + sel, null)}>Remove</button>
              </>
            ) : (
              <>
                <div className="grow"><b>Empty pedestal</b><div className="small muted">Pick any crystal you own to display here.</div></div>
                <button className="btn sm primary" onClick={() => setPicking(sel)}>Choose a crystal</button>
              </>
            )}
          </div>
        )}
      </div>
      <div className="slot-strip">
        {slots.map((sl, i) => (
          <button key={i} className={sel === i ? "on" : ""} onClick={() => setSel(sel === i ? null : i)} title={sl ? crystal(sl.id).name : "Empty"}>
            {sl ? <Thumb id={sl.id} variant={sl.v} salt={sl.salt} size={72} /> : "+"}
          </button>
        ))}
      </div>
      {picking !== null && <PickCrystal onClose={() => setPicking(null)} onPick={(id, v) => { placeInGallery(base + picking, [id, v]); setPicking(null); }} />}
    </div>
  );
}

function PickCrystal({ onClose, onPick }: { onClose: () => void; onPick: (id: number, v: number) => void }) {
  const s = useGame();
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const all = topCrystals(s, 5000);
    const w = q.toLowerCase().split(/\s+/).filter(Boolean);
    return all.filter(([id]) => !w.length || w.every((x) => crystal(id).name.toLowerCase().includes(x))).slice(0, 120);
  }, [q]);
  return (
    <Modal onClose={onClose} title="Choose a crystal to display" wide>
      <input className="input" placeholder="Search your crystals" value={q} onChange={(e) => setQ(e.target.value)} autoFocus style={{ marginBottom: 14 }} />
      {list.length === 0 ? <div className="empty"><div className="empty-t">No crystals found</div></div> : (
        <div className="cgrid">
          {list.map(([id, v]) => (
            <button key={`${id}:${v}`} className="ccard" onClick={() => onPick(id, v)}>
              {v > 0 && <span className="cc-corner"><VariantTag v={v} /></span>}
              <Thumb id={id} variant={v} salt={s.best[id]?.[2] ?? 1} size={110} />
              <span className="cc-name">{crystal(id).name}</span>
              <span className="cc-meta"><TierBadge tier={crystal(id).tier} /></span>
            </button>
          ))}
        </div>
      )}
      <p className="small muted">Showing your best {list.length}. Any crystal can also be placed from its own page.</p>
    </Modal>
  );
}
