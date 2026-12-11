import { useMemo, useState } from "react";
import { PhotoMode } from "./PhotoMode";
import { Ico, Glyph } from "./icons";
import { ARCH_BY_ID, CODEX_BY_ID, STAR_BY_ID, TIERS, VARIANTS, morphOf } from "../gen/catalog";
import { getGalaxies, getPlanet, getSystem, planetCode, rarityOf, detectTraits } from "../gen/universe";
import { gearOf, maskTraits, setWorldMeta, sysKey, useGame } from "../game/store";
import { PlanetViewer } from "../three/PlanetViewer";
import { Chip, GradeMeter, Modal, Tags, TierBadge, TraitChip, VariantTag, dateTime, fmt1 } from "./common";
import { toggleShowcase, toggleWish } from "../game/features";
import { downloadCard } from "./card";
import { pickQuality } from "../three/common";
import { SIZES, mutationOf, moonTypeOf, creatureOf, mineralOf, ringStyleOf, MOON_TYPES, CREATURES, MINERALS, RING_STYLES, rarityName, rarityColor } from "../gen/collect";
import { Tap } from "./Detail";
import { specialTitle } from "../game/collect";

export function Inspector({ pid, variant, special, onClose, onGoto }: { pid: string; variant?: number; special?: number; onClose: () => void; onGoto?: (g: number, s: number) => void }) {
  const s = useGame();
  const p = getPlanet(s.seed, pid)!;
  const ownedMask = s.vars[p.codexId] ?? 0;
  const sp = special ? s.col.specials.find((x) => x.id === special) : s.col.specials.find((x) => x.pid === pid && x.mut);
  const [v, setV] = useState<number>(variant ?? sp?.v ?? s.pv[pid] ?? 0);
  const mut = sp && sp.v === v ? sp.mut : 0;
  const sys = getSystem(s.seed, p.g, p.s)!;
  const gal = getGalaxies(s.seed)[p.g];
  const rec = s.scanned[sysKey(p.g, p.s)];
  const seenMask = rec?.seen[p.p];
  const traits = seenMask !== undefined ? maskTraits(seenMask) : detectTraits(p, gearOf(s), 0.5);
  const tier = rarityOf(p, traits);
  const spec = s.specimens[p.codexId];
  const isSpecimen = spec?.pid === pid;
  const meta = s.worlds[pid] ?? {};
  const [photo, setPhoto] = useState(false);
  const [name, setName] = useState(meta.name ?? "");
  const [note, setNote] = useState(meta.note ?? "");
  const [editing, setEditing] = useState(false);
  const arch = ARCH_BY_ID[p.archetype];
  const sub = arch.subtypes.find((x) => x.key === p.subtype)!;
  const star = STAR_BY_ID[sys.star];
  const finds = useMemo(() => s.log.finds.filter((f) => f[1] === pid), [s.log.finds.length, pid]);
  const firstFind = finds[0];
  const quality = pickQuality(s.settings.quality);
  const gravity = p.mass / (p.radius * p.radius);
  const hidden = p.traits.length - traits.length;
  const morph = morphOf(arch.giant ? "gas" : "terrain", p.morph);
  const showKey = `${p.codexId}:${v}`;
  const glow = v ? VARIANTS[v].color : TIERS[tier].glow;

  if (photo) return <PhotoMode planet={p} tier={tier} variant={v} mut={mut} title={meta.name || p.name} sub={CODEX_BY_ID[p.codexId]?.name} onClose={() => setPhoto(false)} />;
  return (
    <Modal onClose={onClose} wide className="inspector" title={<><TierBadge tier={tier} /> <VariantTag v={v} /> <span>{meta.name || p.name}</span>{p.colossal && <span className="new-tag colossal">COLOSSAL</span>}</>}>
      <div className="insp-grid">
        <div className={`insp-view vm${v & 3} ${v >= 4 ? "shiny" : ""}`} style={{ ["--c" as string]: glow }}>
          <PlanetViewer planet={p} tier={tier} quality={quality} showAurora={traits.includes("aurora")} reduced={s.settings.reducedMotion} variant={v} mut={mut} scale={sp && sp.v === v ? SIZES[sp.size].scale : 1} life={firstFind || seenMask !== undefined ? creatureOf(pid, p.archetype) : null} />
          {sp && sp.v === v && specialTitle(sp) && <div className="insp-special" style={{ ["--mc" as string]: mutationOf(sp.mut)?.color }}><Tags variant={sp.v || undefined} mut={sp.mut || undefined} size={sp.size > 0 ? SIZES[sp.size].name : undefined} isVoid={!!sp.void} extra={<>{sp.fe && <Chip kind="size" c="#9fe8f0">1st edition</Chip>}{sp.mint && <Chip kind="size" c="#5fd39a">Mint</Chip>}</>} /></div>}
          <div className="insp-hint">Drag to spin · scroll or pinch to zoom</div>
          {ownedMask > 1 && (
            <div className="insp-variants">
              {VARIANTS.filter((x) => ownedMask & (1 << x.id)).map((x) => (
                <button key={x.id} className={`vsw vm${x.id & 3} ${x.id >= 4 ? "shiny" : ""} ${v === x.id ? "on" : ""}`} onClick={() => setV(x.id)} title={`View as ${x.name}`}>{x.short || "N"}</button>
              ))}
            </div>
          )}
        </div>
        <div className="insp-side">
          <div className="insp-entry">
            <div className="eyebrow">{arch.name} · {sub.name} · {morph.name}</div>
            <div className="insp-blurb">{sub.blurb} {morph.key !== "pristine" && morph.blurb}</div>
          </div>
          {isSpecimen ? (
            <div className="spec-note good">★ Your Codex specimen for {CODEX_BY_ID[p.codexId].name}</div>
          ) : spec ? (
            <div className="spec-note">Your specimen is grade {spec.grade}{firstFind ? `; this one scanned at grade ${firstFind[4]}` : ""}.</div>
          ) : null}
          {firstFind && (
            <div className="insp-grade">
              <span className="muted small">Specimen grade</span>
              <GradeMeter grade={isSpecimen ? spec.grade : firstFind[4]} />
            </div>
          )}
          <div className="kv-grid">
            <div><span>Radius</span><b>{fmt1(p.radius)} R⊕</b></div>
            <div><span>Mass</span><b>{p.mass < 10 ? fmt1(p.mass) : Math.round(p.mass).toLocaleString()} M⊕</b></div>
            <div><span>Gravity</span><b>{fmt1(gravity)} g</b></div>
            <div><span>Temperature</span><b>{p.temp} K <small>({Math.round(p.temp - 273)}°C)</small></b></div>
            <div><span>Orbit</span><b>{p.orbit < 0.1 ? p.orbit.toFixed(3) : fmt1(p.orbit)} AU</b></div>
            <div><span>Year</span><b>{p.period < 2 ? `${fmt1(p.period * 24)} h` : p.period > 1000 ? `${fmt1(p.period / 365.25)} yr` : `${fmt1(p.period)} days`}</b></div>
            <div><span>Day</span><b>{fmt1(p.day)} h</b></div>
            <div><span>Axial tilt</span><b>{Math.abs(Math.round((p.tilt * 180) / Math.PI))}°</b></div>
            <div><span>Atmosphere</span><b>{p.atmosphere}</b></div>
            <div><span>Moons</span><b>{p.moons.length}</b></div>
            <div><span>Rings</span><b>{p.rings ? "Yes" : "No"}</b></div>
            <div><span>Star</span><b>{star.name}{sys.companion ? " + companion" : ""}</b></div>
          </div>
          <SatellitePanel pid={pid} p={p} known={!!firstFind || seenMask !== undefined} />
          <div className="insp-traits">
            <div className="label">Traits</div>
            {traits.length ? <div className="chips">{traits.map((t) => <TraitChip key={t} id={t} />)}</div> : <div className="muted small">None detected.</div>}
            {hidden > 0 && <div className="muted small hint">There may be more here. A stronger deep-field sensor might detect it on a rescan.</div>}
          </div>
          <div className="insp-where">
            <div><span className="muted">System</span> {sys.name}</div>
            <div><span className="muted">Galaxy</span> {gal.name}</div>
            <div><span className="muted">Code</span> <code>{planetCode(p)}</code></div>
            {firstFind && <div><span className="muted">Found</span> {dateTime(firstFind[0])}</div>}
          </div>
          <div className="insp-meta">
            {editing ? (
              <div className="col gap-s">
                <input className="input" placeholder={p.name} value={name} maxLength={32} onChange={(e) => setName(e.target.value)} />
                <textarea className="input" placeholder="Notes" value={note} maxLength={400} rows={3} onChange={(e) => setNote(e.target.value)} />
                <div className="row gap">
                  <button className="btn primary sm" onClick={() => { setWorldMeta(pid, { name: name.trim() || undefined, note: note.trim() || undefined }); setEditing(false); }}>Save</button>
                  <button className="btn ghost sm" onClick={() => setEditing(false)}>Cancel</button>
                </div>
              </div>
            ) : (
              <>
                {meta.note && <div className="note">{meta.note}</div>}
                <div className="row gap wrap">
                  <button className="btn sm" onClick={() => setEditing(true)}>✎ Name &amp; notes</button>
                  <button className={`btn sm ${meta.fav ? "fav" : ""}`} onClick={() => setWorldMeta(pid, { fav: !meta.fav })}>{meta.fav ? "★ Favourite" : "☆ Favourite"}</button>
                  {onGoto && <button className="btn sm" onClick={() => onGoto(p.g, p.s)}>Go to system</button>}
                  <button className={`btn sm ${s.showcase.includes(showKey) ? "fav" : ""}`} onClick={() => toggleShowcase(showKey)} disabled={!(ownedMask & (1 << v))} title="Pin to the showcase on your profile">{s.showcase.includes(showKey) ? "📌 In showcase" : "📌 Showcase"}</button>
                  <button className={`btn sm ${s.wish.includes(p.codexId) ? "fav" : ""}`} onClick={() => toggleWish(p.codexId)}>{s.wish.includes(p.codexId) ? "★ Wishlisted" : "☆ Wishlist"}</button>
                  <button className="btn sm" onClick={() => downloadCard(s, p, v, tier, traits)}>🃏 Trading card</button>
                  <button className="btn sm" onClick={() => setPhoto(true)}>📷 Photo mode</button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}

function SatellitePanel({ pid, p, known }: { pid: string; p: ReturnType<typeof getPlanet> & object; known: boolean }) {
  const s = useGame();
  const moons = p.moons.map((_, i) => moonTypeOf(pid, i));
  const cr = creatureOf(pid, p.archetype);
  const mi = mineralOf(pid, p.archetype);
  const ring = p.rings ? ringStyleOf(pid) : null;
  const items: { ref: string; kind: string; name: string; rarity: number; have: boolean }[] = [];
  moons.forEach((m, i) => items.push({ ref: `moon:${m}`, kind: `Moon ${i + 1}`, name: MOON_TYPES[m].name, rarity: MOON_TYPES[m].rarity, have: !!s.col.moons[m] }));
  if (cr !== null) items.push({ ref: `cr:${cr}`, kind: "Life", name: CREATURES[cr].name, rarity: CREATURES[cr].rarity, have: !!s.col.creatures[cr] });
  if (mi !== null) items.push({ ref: `min:${mi}`, kind: "Mineral", name: MINERALS[mi].name, rarity: MINERALS[mi].rarity, have: !!s.col.minerals[mi] });
  if (ring !== null) items.push({ ref: `ring:${ring}`, kind: "Rings", name: RING_STYLES[ring].name, rarity: RING_STYLES[ring].rarity, have: !!s.col.rings[ring] });
  if (!items.length) return <div className="sat-panel"><div className="label">Moons and life</div><div className="muted small">No moons, rings or life on this world.</div></div>;
  return (
    <div className="sat-panel">
      <div className="label">Moons and life <span className="muted small">· tap for details</span></div>
      <div className="sat-list">
        {items.map((it, i) => (
          <Tap key={i} r={it.ref} className={`sat-item ${it.have ? "have" : ""}`} title={it.name}>
            <span className="sat-art">{known ? <Ico i={it.ref} size={40} /> : <Glyph name="question" size={22} />}</span>
            <span className="sat-txt">
              <span className="sat-kind">{it.kind}</span>
              <b>{known ? it.name : "Unscanned"}</b>
              {known && <span className="sat-r" style={{ color: rarityColor(it.rarity) }}>{rarityName(it.rarity)}{it.have ? " · logged" : ""}</span>}
            </span>
          </Tap>
        ))}
      </div>
    </div>
  );
}
