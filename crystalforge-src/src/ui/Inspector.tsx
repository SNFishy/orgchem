import { useState } from "react";
import { FAMILIES, HABITS, HEATS, ORES, TRACES, VARIANTS, crystal, pairsFor, pairKey } from "../gen/catalog";
import { ITEM_BY_ID } from "../game/defs";
import {
  FUSE_NEED, crystalOdds, fuse, meltValue, melt, placeInGallery, starshine, toggleFav, toggleShowcase, toggleWish, useGame, HALL_SIZE,
} from "../game/store";
import { Modal, TierBadge, VariantPips, VariantTag, carats, dateStr, fmt, odds } from "./common";
import { Viewer } from "../three/Viewer";
import { pickQuality } from "../three/specimen";
import { sfx } from "./sfx";

export function Inspector({ id, variant, onClose }: { id: number; variant?: number; onClose: () => void }) {
  const s = useGame();
  const d = crystal(id);
  const mask = s.own[id] ?? 0;
  const best = s.best[id];
  const [v, setV] = useState<number>(() => variant ?? (best ? best[3] : 0));
  const inv = s.inv[id] ?? [0, 0, 0, 0, 0, 0, 0, 0];
  const owned = !!mask;
  const salt = best ? best[2] : 1;
  const knownPairs = pairsFor(d.mineral.id).filter(([a, b]) => s.recipes[pairKey(a, b)] || s.up.assay >= 2);
  const p = knownPairs[0];
  const chance = p ? crystalOdds(s, { a: p[0], b: p[1], trace: d.tint.trace, heat: s.last.heat, batch: 1 }, id) : 0;
  const inGallery = s.gallery.findIndex((g) => g && g[0] === id && g[1] === v);
  const freeSlot = s.gallery.findIndex((g, i) => !g && i < s.halls * HALL_SIZE);
  const fav = s.favs.includes(id);
  const wish = s.wish.includes(id);
  const show = s.showcase.some(([a, b]) => a === id && b === v);
  const canView = (x: number) => !!(mask & (1 << x)) || x === 0;

  return (
    <Modal onClose={onClose} wide title={<span className="row gap-s">{d.no}<span className="faint">·</span><span className="muted">{FAMILIES[d.mineral.family].name}</span></span>}>
      <div className="inspect">
        <div>
          <Viewer id={id} variant={canView(v) ? v : 0} salt={salt} clarity={best?.[0]} quality={pickQuality(s.settings.quality)} />
          <div className="var-row">
            {VARIANTS.map((x) => (
              <button key={x.id} className={`var-btn ${v === x.id ? "on" : ""}`} disabled={!(mask & (1 << x.id)) && x.id !== 0} onClick={() => setV(x.id)} title={mask & (1 << x.id) ? `${x.name}: you have ${inv[x.id]}` : `${x.name}: not found yet (about 1 in ${x.odds.toLocaleString()})`}>
                {x.name}{inv[x.id] ? ` ×${inv[x.id]}` : ""}
              </button>
            ))}
          </div>
          <div className="small muted">Drag to spin. Scroll or pinch to zoom.{!owned && " You haven't grown this one yet: this is a preview."}</div>
        </div>
        <div>
          <div className="row gap-s wrap">
            <TierBadge tier={d.tier} />
            <VariantTag v={v} />
            <VariantPips mask={mask} />
          </div>
          <div className="ins-name" style={{ marginTop: 6 }}>{d.name}</div>
          <div className="ins-sub">
            <span>{owned ? `Grown ${fmt(s.cnt[id] ?? 0)} time${(s.cnt[id] ?? 0) === 1 ? "" : "s"}` : "Not collected"}</span>
            {best && <span>· best {carats(best[1])}, clarity {best[0]}</span>}
          </div>
          <p className="blurb" style={{ marginTop: 0 }}>{d.mineral.blurb} {d.habit.blurb} {d.tint.glow ? "It glows softly in the dark." : ""}</p>
          <div className="kv">
            <span>Mineral</span><span>{d.mineral.name} <span className="faint">{d.mineral.formula}</span></span>
            <span>Crystal system</span><span style={{ textTransform: "capitalize" }}>{d.mineral.system}</span>
            <span>Lustre</span><span style={{ textTransform: "capitalize" }}>{d.mineral.lustre}</span>
            <span>Hardness · density</span><span>{d.mineral.hardness} Mohs · {d.mineral.sg} g/cm³</span>
            <span>Shape</span><span>{d.habit.name}</span>
            <span>Colour</span><span className="row gap-s" style={{ justifyContent: "flex-end" }}><i className="swatch" style={{ background: d.tint.hex, width: 10, height: 10 }} />{d.tint.name}</span>
            <span>Trace element</span><span>{TRACES[d.tint.trace].name}</span>
            <span>Rarity points</span><span>{d.mineral.rar} + {d.habit.rar} + {d.tint.rar} = {d.points}</span>
            {best && <><span>First found</span><span>{dateStr(Math.min(best[4], best[4]))}</span></>}
          </div>
          <div className="card tight" style={{ marginTop: 14, marginBottom: 12, background: "var(--surface-2)" }}>
            <div className="label">How to make it</div>
            {p ? (
              <div className="small">
                <b>{ORES[p[0]].name} + {ORES[p[1]].name}</b> with <b>{TRACES[d.tint.trace].name}</b>
                <div className="muted">About {odds(chance)} per crystal at {HEATS[s.last.heat].name} heat. A Seed Crystal ({d.habit.name}) and a Colour Lens ({d.tint.name}) make it certain.</div>
              </div>
            ) : (
              <div className="small muted">You haven't found the ore pair for {d.mineral.name} yet. Try new pairs in the Forge, or build the Assay Lab.</div>
            )}
          </div>
          <div className="row gap-s wrap">
            <button className="btn sm" onClick={() => toggleWish(id)}>{wish ? "★ On wishlist" : "☆ Wishlist"}</button>
            {owned && <button className="btn sm" onClick={() => toggleFav(id)}>{fav ? "♥ Favourite" : "♡ Favourite"}</button>}
            {owned && canView(v) && <button className="btn sm" onClick={() => toggleShowcase(id, v)}>{show ? "In showcase ✓" : "Add to showcase"}</button>}
            {owned && canView(v) && (inGallery >= 0
              ? <button className="btn sm" onClick={() => placeInGallery(inGallery, null)}>Remove from gallery</button>
              : <button className="btn sm" disabled={freeSlot < 0} onClick={() => placeInGallery(freeSlot, [id, v])} title={freeSlot < 0 ? "Your gallery is full" : ""}>Put in gallery</button>)}
          </div>
          {owned && inv.some((n) => n > 0) && (
            <div style={{ marginTop: 16 }}>
              <div className="label">Your copies</div>
              <div className="col gap-s">
                {VARIANTS.map((x) => inv[x.id] > 0 && (
                  <div key={x.id} className="row gap wrap" style={{ justifyContent: "space-between" }}>
                    <span className="small"><b>{x.name}</b> ×{inv[x.id]}</span>
                    <span className="row gap-s wrap">
                      {(x.id & 3) < 3 && <button className="btn sm" disabled={inv[x.id] < FUSE_NEED} onClick={() => { if (fuse(id, x.id)) { sfx.fuse(); setV(x.id + 1); } }} title={`${FUSE_NEED} ${x.name} → 1 ${VARIANTS[x.id + 1].name}`}>Fuse {FUSE_NEED} → {VARIANTS[x.id + 1].name}</button>}
                      {x.id < 4 && (s.items.t_star ?? 0) > 0 && <button className="btn sm" onClick={() => { if (starshine(id, x.id)) setV(x.id + 4); }} title={ITEM_BY_ID.t_star.blurb}>✦ Make shiny</button>}
                      <button className="btn sm ghost" onClick={() => { melt(id, x.id, 1); sfx.coin(); }} title="Melt one copy into shards">Melt 1 (+{fmt(meltValue(s, id, x.id))})</button>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="small faint" style={{ marginTop: 14 }}>{HABITS.length} shapes × 40 colours = 800 crystals of {d.mineral.name}.</div>
        </div>
      </div>
    </Modal>
  );
}
