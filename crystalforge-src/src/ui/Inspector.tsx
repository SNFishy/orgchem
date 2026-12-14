import { cutRequest } from "./CopyPicker";
import { useState } from "react";
import { FAMILIES, HABITS, HEATS, ORES, PER_MINERAL, TINTS, TRACES, VARIANTS, crystal, pairsFor, pairKey } from "../gen/catalog";
import { ITEM_BY_ID, POTION_BY_KIND, heatsOpen } from "../game/defs";
import { brewAndDrink, canBrewAndDrink, suggestPotions } from "../game/potions";
import {
  FUSE_NEED, crystalOdds, fuse, meltValue, melt, placeInGallery, starshine, toggleFav, toggleShowcase, toggleWish, useGame, HALL_SIZE,
} from "../game/store";
import { Modal, Seg, TierBadge, VariantPips, VariantTag, carats, dateStr, fmt, odds } from "./common";
import { RarityPill, rarityBreakdown } from "./xcommon";
import { Viewer } from "../three/Viewer";
import { pickQuality } from "../three/specimen";
import { sfx } from "./sfx";
import { useUI, useHist } from "../App";
import { PhotoMode } from "./PhotoMode";
import { CUTS, GRADES, MUTATIONS } from "../game/extras-data";
import { FORMS_PER, crystalForms, setPet } from "../game/extras";
import { grownOf } from "../game/grown";
import { FormsMap } from "./Collection";
import { isLocked, isSpecLocked, setLock, setSpecLock, store } from "../game/store";
import { Thumb } from "./common";
import type { MutSpec } from "../game/types";
import { Icon, MutIcon } from "./icons";

export function Inspector({ id, variant, onClose }: { id: number; variant?: number; onClose: () => void }) {
  const s = useGame();
  const ui = useUI();
  const [photo, setPhoto] = useState<{ v: number; mut: number; salt: number; cut: number } | null>(null);
  const [mutView, setMutView] = useState<MutSpec | null>(null);
  const specs = s.x.mutSpecs.filter((x) => x[1] === id);
  const gems = s.x.gems.filter((g) => g[1] === id);
  const d = crystal(id);
  const own = s.own[id] ?? 0;
  const mask = s.own[id] ?? 0;
  const best = s.best[id];
  const [v, setV] = useState<number>(() => variant ?? (best ? best[3] : 0));
  const inv = s.inv[id] ?? [0, 0, 0, 0, 0, 0, 0, 0];
  const owned = !!own;
  const grown = grownOf(s, id);
  const salt = best ? best[2] : 1;
  const knownPairs = pairsFor(d.mineral.id).filter(([a, b]) => s.recipes[pairKey(a, b)] || s.up.assay >= 2);
  const p = knownPairs[0];
  const chance = p ? crystalOdds(s, { a: p[0], b: p[1], trace: d.tint.trace, heat: s.last.heat, batch: 1, deep: d.mineral.deep }, id) : 0;
  const inGallery = s.gallery.findIndex((g) => g && g[0] === id && g[1] === v);
  const freeSlot = s.gallery.findIndex((g, i) => !g && i < s.halls * HALL_SIZE);
  const fav = s.favs.includes(id);
  const wish = s.wish.includes(id);
  const show = s.showcase.some(([a, b]) => a === id && b === v);
  const [pane, setPane] = useHist<"overview" | "forms" | "copies">("insp.pane", "overview");
  const copiesN = inv.reduce((a, b) => a + b, 0);
  const formsN = crystalForms(s, id);
  const mutOf = (x: number) => { let n = 0; const r = s.x.mfc[id] ?? {}; for (const k in r) if (+k % 8 === x) n += r[+k]; return n; };
  const canView = (x: number) => !!(own & (1 << x)) || x === 0;
  const suggest = suggestPotions(s, id);

  return (
    <Modal onClose={onClose} wide title={<span className="row gap-s"><button className="top-back sm" onClick={() => ui.back()} aria-label="Back" title="Back"><Icon name="arrow-left" size={16} /></button>{d.no}<span className="faint">·</span><span className="muted">{FAMILIES[d.mineral.family].name}</span></span>}>
      <div className="inspect">
        <div>
          <Viewer id={id} variant={mutView ? mutView[2] : canView(v) ? v : 0} salt={mutView ? mutView[6] : salt} mut={mutView ? mutView[3] : -1} clarity={mutView ? mutView[4] : best?.[0]} quality={pickQuality(s.settings.quality)} />
          <div className="var-row">
            {VARIANTS.map((x) => (
              <button key={x.id} className={`var-btn ${v === x.id && !mutView ? "on" : ""}`} disabled={!(mask & (1 << x.id)) && x.id !== 0} onClick={() => { setV(x.id); setMutView(null); }} title={mask & (1 << x.id) ? `${x.name}: you have ${inv[x.id]}` : `${x.name}: not found yet (about 1 in ${x.odds.toLocaleString()})`}>
                {x.name}{inv[x.id] ? ` ×${inv[x.id]}` : ""}
              </button>
            ))}
          </div>
          {specs.length > 0 && (
            <div className="var-row">
              {specs.slice(-12).map((sp, i) => <button key={i} className={`var-btn ${mutView === sp ? "on" : ""}`} onClick={() => setMutView(mutView === sp ? null : sp)} ><MutIcon mut={sp[3]} size={12} /> {MUTATIONS[sp[3]].name}</button>)}
            </div>
          )}
          <div className="small muted">Drag to spin. Scroll or pinch to zoom.{!owned && " You haven't grown this one yet: this is a preview."}</div>
          <div className="row gap-s wrap" style={{ marginTop: 8 }}>
            <button className="btn sm" onClick={() => setPhoto(mutView ? { v: mutView[2], mut: mutView[3], salt: mutView[6], cut: -1 } : { v: canView(v) ? v : 0, mut: -1, salt, cut: -1 })}><Icon name="camera" size={13} /> Photo mode</button>
            {owned && <button className="btn sm" onClick={() => { setPet(id, mutView ? mutView[2] : v, mutView ? mutView[3] : -1, mutView ? mutView[6] : salt); store.toast({ kind: "good", title: "New pet", body: `${crystal(id).name} will follow you around.` }); }}>{s.x.pet?.id === id ? <><Icon name="heart" size={12} /> Your pet</> : "Make my pet"}</button>}
            {owned && (inv.some((n) => n > 0) || specs.length > 0) && <button className="btn sm" onClick={() => {
              // put this crystal on the bench: the mutated specimen being viewed, else the variant being viewed, else the best copy held
              const vv = inv[v] > 0 && !isLocked(s, id, v) ? v : [7, 6, 5, 4, 3, 2, 1, 0].find((x) => inv[x] > 0 && !isLocked(s, id, x));
              cutRequest.p = mutView ? { id, v: mutView[2], spec: mutView } : vv !== undefined ? { id, v: vv } : specs.length ? { id, v: specs[specs.length - 1][2], spec: specs[specs.length - 1] } : null;
              ui.nav("lab", "cutting");
              window.dispatchEvent(new Event("cf-cut"));
            }}>Cut into a gem</button>}
          </div>
          {gems.length > 0 && (
            <div className="thumb-row" style={{ marginTop: 8 }}>
              {gems.slice(-6).map((g, i) => <button key={i} className="mini plain" onClick={() => setPhoto({ v: g[2], mut: g[6], salt: g[7], cut: g[3] })} title={`${CUTS[g[3]].name} · ${GRADES[g[4]]}`}><Thumb id={g[1]} variant={g[2]} mut={g[6]} cut={g[3]} salt={g[7]} size={48} /></button>)}
            </div>
          )}
        </div>
        <div>
          <div className="row gap-s wrap">
            <TierBadge tier={d.tier} />
            <VariantTag v={v} />
            <VariantPips mask={mask} />
          </div>
          <div className="ins-name-row" style={{ marginTop: 6 }}>
            <div className="ins-name">{d.name}</div>
            <RarityPill id={id} v={mutView ? mutView[2] : v} mut={mutView ? mutView[3] : -1} />
          </div>
          <div className="ins-sub">
            <span>{grown ? `Grown ${fmt(grown)} time${grown === 1 ? "" : "s"}` : owned ? "Collected" : "Not collected"}</span>
            {best && <span>· best {carats(best[1])}, clarity {best[0]}</span>}
          </div>
          <div className="ins-tabs"><Seg value={pane} onChange={setPane} options={[{ id: "overview", label: "Overview" }, { id: "forms", label: `Forms ${formsN}/${FORMS_PER}` }, { id: "copies", label: `Copies${copiesN ? ` (${copiesN})` : ""}` }]} /></div>
          {pane === "overview" && (<>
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
            <span title="Standard odds: no upgrades, potions or focus tools, Warm heat, its own recipe">How rare</span><span>{rarityBreakdown(id, mutView ? mutView[2] : v, mutView ? mutView[3] : -1)}</span>
            {best && <><span>First found</span><span>{dateStr(s.x.first[id] ?? best[4])}</span></>}
            {mutView && <><span>Mutation</span><span style={{ color: MUTATIONS[mutView[3]].color }}>{MUTATIONS[mutView[3]].name}</span></>}
          </div>
          <div className="card tight" style={{ marginTop: 14, marginBottom: 12, background: "var(--surface-2)" }}>
            <div className="label">How to make it</div>
            {p ? (
              <div className="small">
                <b>{ORES[p[0]].name} + {ORES[p[1]].name}</b> with <b>{TRACES[d.tint.trace].name}</b>
                <div className="muted">About {odds(chance)} per crystal at {HEATS[s.last.heat].name} heat. A Shape Mould ({d.habit.name}) and a Colour Lens ({d.tint.name}) make it certain.</div>
                <button className="btn sm" style={{ marginTop: 8 }} onClick={() => { store.save.last = { ...store.save.last, a: p[0], b: p[1], trace: d.tint.trace, deep: d.mineral.deep, heat: Math.min(heatsOpen(s.up.bellows) - 1, Math.max(s.last.heat, d.habit.rar + d.tint.rar >= 3 ? 3 : 1)) }; store.emit(); ui.nav("forge"); }}>Set it up in the Forge</button>
              </div>
            ) : (
              <div className="small muted">You haven't found the ore pair for {d.mineral.name} yet. Try new pairs in the Forge, or build the Assay Lab.</div>
            )}
          </div>
          {suggest.length > 0 && (
            <div className="card tight" style={{ marginBottom: 12, background: "var(--surface-2)" }}>
              <div className="label">Potions that help</div>
              <div className="col gap-s">
                {suggest.map((k) => {
                  const pd = POTION_BY_KIND[k];
                  const on = s.x.potions[k];
                  const why = k === "shape" ? `${d.habit.name} is a rare shape` : k === "colour" ? `${d.tint.name} is a rare colour` : k === "mutation" ? "no mutated form yet" : `no ${k === "shiny" ? "Shiny" : VARIANTS[k === "silver" ? 1 : k === "gold" ? 2 : 3].name} yet`;
                  return (
                    <div key={k} className="row gap-s">
                      <span style={{ color: pd.color, display: "inline-flex" }}><Icon name="potion-2" size={16} /></span>
                      <span className="grow small" style={{ minWidth: 0 }}><b>{pd.name}</b> <span className="muted">· {why}{on ? ` · ${on.left} forges left` : ""}</span></span>
                      <button className="btn sm" disabled={!canBrewAndDrink(s, k)} title={canBrewAndDrink(s, k) ? undefined : "Nothing to drink, and not enough to brew one"} onClick={() => { const r = brewAndDrink(k); if (r) sfx.fuse(); }}>{on ? "Top up" : "Brew and drink"}</button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          <div className="row gap-s wrap">
            <button className="btn sm" onClick={() => toggleWish(id)}><Icon name={wish ? "star" : "star-o"} size={13} /> {wish ? "On wishlist" : "Wishlist"}</button>
            {owned && <button className="btn sm" onClick={() => toggleFav(id)}><Icon name={fav ? "heart" : "heart-o"} size={13} /> Favourite</button>}
            {owned && canView(v) && <button className="btn sm" onClick={() => toggleShowcase(id, v)}>{show ? <><Icon name="check" size={12} /> In showcase</> : "Add to showcase"}</button>}
            {owned && canView(v) && (inGallery >= 0
              ? <button className="btn sm" onClick={() => placeInGallery(inGallery, null)}>Remove from gallery</button>
              : <button className="btn sm" disabled={freeSlot < 0} onClick={() => placeInGallery(freeSlot, [id, v])} title={freeSlot < 0 ? "Your gallery is full" : ""}>Put in gallery</button>)}
          </div>
          {mutView && <p className="small muted" style={{ marginTop: 12 }}>{MUTATIONS[mutView[3]].blurb} Grown {dateStr(mutView[0])} · {carats(mutView[5])} · clarity {mutView[4]}.</p>}
          </>)}
          {pane === "forms" && (<>
          <div className="card tight" style={{ marginTop: 14, background: "var(--surface-2)" }}>
            <FormsMap has={(mut, x) => (mut < 0 ? !!(mask & (1 << x)) : (s.x.mf[id] ?? []).includes(mut * 8 + x))} count={(mut, x) => (mut < 0 ? Math.max(0, (s.x.fc[id]?.[x] ?? 0) - mutOf(x)) : s.x.mfc[id]?.[mut * 8 + x] ?? 0)} title="Every form of this crystal" note="8 variants (Silver, Gold, Rainbow and their Shinies) × 51 (plain + 50 mutations)." />
          </div>
          <div className="small faint" style={{ marginTop: 10 }}>{HABITS.length} shapes × {TINTS.length} colours = {PER_MINERAL.toLocaleString()} crystals of {d.mineral.name}, each with {FORMS_PER} forms.</div>
          </>)}
          {pane === "copies" && (<>
          <div className="kv" style={{ marginBottom: 12 }}>
            <span>Total grown</span><span>{fmt(grown)}</span>
            <span>Held now</span><span>{fmt(copiesN)}</span>
            <span>Mutated specimens</span><span>{fmt(specs.length)}</span>
            <span>Gems cut</span><span>{fmt(gems.length)}</span>
          </div>
          {owned && inv.some((n) => n > 0) && (
            <div style={{ marginTop: 16 }}>
              <div className="label">Your copies</div>
              <div className="col gap-s">
                {VARIANTS.map((x) => inv[x.id] > 0 && (
                  <div key={x.id} className="row gap wrap" style={{ justifyContent: "space-between" }}>
                    <span className="small">{isLocked(s, id, x.id) && <Icon name="lock" size={11} />} <b>{x.name}</b> ×{inv[x.id]}</span>
                    <span className="row gap-s wrap">
                      <button className="btn sm ghost" onClick={() => setLock(id, x.id, !isLocked(s, id, x.id))} title="Locked copies are never melted, fused, brewed, traded, cut or fed">{isLocked(s, id, x.id) ? "Unlock" : "Lock"}</button>
                      {!isLocked(s, id, x.id) && <>
                      {(x.id & 3) < 3 && <button className="btn sm" disabled={inv[x.id] < FUSE_NEED} onClick={() => { if (fuse(id, x.id)) { sfx.fuse(); setV(x.id + 1); } }} title={`${FUSE_NEED} ${x.name} → 1 ${VARIANTS[x.id + 1].name}`}>Fuse {FUSE_NEED} → {VARIANTS[x.id + 1].name}</button>}
                      {x.id < 4 && (s.items.t_star ?? 0) > 0 && <button className="btn sm" onClick={() => { if (starshine(id, x.id)) setV(x.id + 4); }} title={ITEM_BY_ID.t_star.blurb}><Icon name="shiny" size={13} /> Make shiny</button>}
                      <button className="btn sm ghost" onClick={() => { melt(id, x.id, 1); sfx.coin(); }} title="Melt one copy into shards">Melt 1 (+{fmt(meltValue(s, id, x.id))})</button>
                      </>}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {specs.length > 0 && (
            <div style={{ marginTop: 16 }}>
              <div className="label">Mutated specimens</div>
              <div className="col gap-s">
                {specs.slice(0, 30).map((sp, i) => (
                  <div key={i} className="row gap-s">
                    <span className="grow small" style={{ minWidth: 0 }}>{isSpecLocked(s, sp) && <Icon name="lock" size={11} />} <b style={{ color: MUTATIONS[sp[3]].color }}>{MUTATIONS[sp[3]].name}</b> <span className="muted">{VARIANTS[sp[2]].name} · {carats(sp[5])}</span></span>
                    <button className="btn sm ghost" onClick={() => setSpecLock(sp, !isSpecLocked(s, sp))}>{isSpecLocked(s, sp) ? "Unlock" : "Lock"}</button>
                  </div>
                ))}
              </div>
            </div>
          )}
          {!(owned && inv.some((n) => n > 0)) && <div className="small muted">No copies held right now. Spare copies melt automatically past your keep limit (Settings).</div>}
          </>)}
        </div>
      </div>
      {photo && <PhotoMode id={id} variant={photo.v} salt={photo.salt} mut={photo.mut} cut={photo.cut} clarity={best?.[0]} onClose={() => setPhoto(null)} />}
    </Modal>
  );
}
