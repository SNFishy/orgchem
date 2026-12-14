// Ship page extras: the crew office and the paint shop, plus the ship picture used around the game.
import { useState } from "react";
import { useGame } from "../game/store";
import { dayKey } from "../game/economy";
import {
  CREW_ACTIVE, CREW_MAX, CREW_RARITY, DECALS, HULLS, LOOK_SLOTS, ROLES, ROLE_IDS, TRAILS, TRINKETS, crewBonusOf, crewLevel, crewXpFor,
  ensureFleet, lookOpen, recruitsFor, trainCost, type CrewMember, type LookSlot, type ShipLook,
} from "../game/opscore";
import { buyLook, dismissCrew, hireCrew, lookCtx, setLook, toggleDuty, trainCrew } from "../game/ops";
import { Glyph } from "./icons";
import { Modal, Progress, Seg, fmt } from "./common";

const by = <T extends { id: string }>(list: T[], id: string) => list.find((x) => x.id === id) ?? list[0];

/** Your ship, painted the way you chose. */
export function ShipArt({ look, size = 220, moving = true }: { look: ShipLook; size?: number; moving?: boolean }) {
  const h = by(HULLS, look.hull), t = by(TRAILS, look.trail), d = by(DECALS, look.decal), k = by(TRINKETS, look.trinket);
  const gid = `sh-${look.hull}-${look.trail}`;
  const tb = t.b ?? t.a;
  return (
    <div className={`ship-art ${moving ? "moving" : ""}`} style={{ width: size, height: size * 0.6 }}>
      <svg viewBox="0 0 200 120" width={size} height={size * 0.6}>
        <defs>
          <linearGradient id={`${gid}-h`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={h.a} /><stop offset="1" stopColor={h.b} /></linearGradient>
          <linearGradient id={`${gid}-t`} x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor={t.a} stopOpacity=".95" /><stop offset=".5" stopColor={tb} stopOpacity=".5" /><stop offset="1" stopColor={tb} stopOpacity="0" /></linearGradient>
          <radialGradient id={`${gid}-c`} cx=".4" cy=".35" r=".7"><stop offset="0" stopColor="#e8fbff" /><stop offset=".5" stopColor="#7fd4ff" stopOpacity=".8" /><stop offset="1" stopColor="#1a3a6a" /></radialGradient>
        </defs>
        <g className="ship-trail">
          <path d="M70 52 C40 48 18 40 0 36 L0 84 C18 80 40 72 70 68 Z" fill={`url(#${gid}-t)`} />
          <path d="M70 56 C46 55 28 54 6 54 L6 66 C28 66 46 65 70 64 Z" fill={t.a} opacity=".55" />
        </g>
        <g className="ship-body">
          <path d="M92 46 L60 14 L74 14 L118 46 Z" fill={`url(#${gid}-h)`} stroke="#0006" />
          <path d="M92 74 L60 106 L74 106 L118 74 Z" fill={`url(#${gid}-h)`} stroke="#0006" />
          <path d="M66 46 C100 36 150 38 186 60 C150 82 100 84 66 74 Z" fill={`url(#${gid}-h)`} stroke="#0008" strokeWidth="1.2" />
          <rect x="62" y="50" width="10" height="20" rx="3" fill="#2a3040" />
          <rect x="58" y="53" width="6" height="14" rx="2" fill={t.a} />
          {d.id === "stripe" && <path d="M70 57 L178 57 L182 60 L178 63 L70 63 Z" fill={d.a} opacity=".85" />}
          {d.id === "chevron" && <g fill={d.a} opacity=".9">{[80, 96, 112].map((x) => <path key={x} d={`M${x} 50 L${x + 9} 60 L${x} 70 L${x + 5} 70 L${x + 14} 60 L${x + 5} 50 Z`} />)}</g>}
          {d.id === "stars" && <g fill={d.a}>{[[84, 52], [100, 66], [118, 54], [134, 64], [92, 60], [150, 58]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 2 ? 1.6 : 1.1} />)}</g>}
          {d.id === "flames" && <path d="M70 60 C80 50 90 56 96 50 C98 58 108 56 112 52 C112 60 120 62 124 60 C116 66 104 70 70 68 Z" fill={d.a} opacity=".9" />}
          {d.id === "checker" && <g fill={d.a} opacity=".8">{Array.from({ length: 8 }, (_, i) => <rect key={i} x={76 + i * 6} y={i % 2 ? 54 : 60} width="6" height="6" />)}</g>}
          {d.id === "eye" && <g><ellipse cx="104" cy="60" rx="12" ry="6" fill="none" stroke={d.a} strokeWidth="1.6" /><circle cx="104" cy="60" r="3" fill={d.a} /></g>}
          {d.id === "crown" && <path d="M86 66 L88 54 L94 60 L100 52 L106 60 L112 54 L114 66 Z" fill={d.a} />}
          <path d="M84 21 L70 15" stroke={h.b} strokeWidth="2" />
          <ellipse cx="150" cy="58" rx="16" ry="9" fill={`url(#${gid}-c)`} stroke="#0008" />
        </g>
      </svg>
      {k.glyph && <span className="ship-trinket" style={{ color: k.a }}><Glyph name={k.glyph} size={Math.round(size * 0.07)} color={k.a} /></span>}
    </div>
  );
}

/** A crew portrait drawn from their look number. */
export function CrewFace({ m, size = 54 }: { m: { look: number; role: CrewMember["role"]; rarity: number }; size?: number }) {
  const skin = ["#f3d3b8", "#e0b48e", "#c68e62", "#9a6440", "#6e4428", "#b8c8ff", "#9be0b8"][m.look % 7];
  const hair = ["#2a1a10", "#5a3a20", "#d8b060", "#a8402a", "#e8e8f0", "#3a3a6a", "#7a2a6a", "#1a6a6a"][(m.look >> 3) % 8];
  const style = (m.look >> 6) % 4;
  const role = ROLES[m.role];
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" className="crew-face" style={{ ["--rc" as string]: CREW_RARITY[m.rarity].color }}>
      <circle cx="30" cy="30" r="29" fill="#12151c" stroke={CREW_RARITY[m.rarity].color} strokeWidth="2" />
      <path d="M10 58 C12 44 20 40 30 40 C40 40 48 44 50 58 Z" fill={role.color} opacity=".85" />
      <path d="M24 40 L30 47 L36 40" fill="none" stroke="#0006" strokeWidth="2" />
      <circle cx="30" cy="27" r="11" fill={skin} />
      {style === 0 && <path d="M19 26 C19 14 41 14 41 26 C38 20 22 20 19 26 Z" fill={hair} />}
      {style === 1 && <path d="M18 30 C16 12 44 12 42 30 L40 24 C36 18 24 18 20 24 Z" fill={hair} />}
      {style === 2 && <path d="M19 24 C20 15 40 15 41 24 L41 34 C39 30 40 24 30 21 C20 24 21 30 19 34 Z" fill={hair} />}
      {style === 3 && <circle cx="30" cy="15" r="5" fill={hair} />}
      <circle cx="26" cy="28" r="1.4" fill="#1a1a22" />
      <circle cx="34" cy="28" r="1.4" fill="#1a1a22" />
      <path d="M27 33 Q30 35 33 33" fill="none" stroke="#1a1a22" strokeWidth="1.2" />
    </svg>
  );
}

const pctTxt = (b: number) => `+${Math.round(b * 1000) / 10}%`;

// ---------------------------------------------------------------- crew
export function Crew() {
  const s = useGame();
  const f = ensureFleet(s);
  const day = dayKey();
  const hired = f.recruitDay === day ? f.hired : [];
  const recruits = recruitsFor(s.seed, day);
  const [open, setOpen] = useState<number | null>(null);
  const totals = ROLE_IDS.map((r) => ({ r, b: f.active.reduce((a, id) => { const m = f.crew.find((c) => c.id === id); return m && m.role === r ? a + crewBonusOf(m) : a; }, 0) }));
  const sel = f.crew.find((m) => m.id === open);
  return (
    <>
      <p className="muted lead">Hire people for your ship. Up to {CREW_ACTIVE} can be on duty at once, and each gives a bonus for their job. They level up as you scan. <span className="dust-inline">✦ {fmt(s.stardust)}</span></p>
      <div className="op-bonus">
        {totals.map(({ r, b }) => (
          <div key={r} className={`op-bonus-i ${b ? "on" : ""}`}>
            <Glyph name={ROLES[r].glyph} size={18} color={ROLES[r].color} />
            <div><b>{ROLES[r].name}</b><small>{b ? `${pctTxt(b)} ${ROLES[r].unit}` : "Nobody on duty"}</small></div>
          </div>
        ))}
      </div>

      <h3 className="op-h">On duty <small className="muted">{f.active.length} / {CREW_ACTIVE}</small> · Roster <small className="muted">{f.crew.length} / {CREW_MAX}</small></h3>
      {!f.crew.length ? <p className="muted">Nobody aboard yet. Hire someone from today's recruits below.</p> : (
        <div className="crew-grid">
          {[...f.crew].sort((a, b) => Number(f.active.includes(b.id)) - Number(f.active.includes(a.id)) || b.rarity - a.rarity).map((m) => {
            const lvl = crewLevel(m.xp);
            const on = f.active.includes(m.id);
            return (
              <button key={m.id} className={`crew-card ${on ? "on" : ""}`} onClick={() => setOpen(m.id)} style={{ ["--rc" as string]: CREW_RARITY[m.rarity].color }}>
                <CrewFace m={m} />
                <div className="crew-info">
                  <b>{m.name}</b>
                  <small><span style={{ color: ROLES[m.role].color }}>{ROLES[m.role].name}</span> · <span style={{ color: CREW_RARITY[m.rarity].color }}>{CREW_RARITY[m.rarity].name}</span></small>
                  <div className="crew-lvl"><span>Lv {lvl}</span><Progress value={lvl >= 10 ? 1 : m.xp - crewXpFor(lvl)} max={lvl >= 10 ? 1 : crewXpFor(lvl + 1) - crewXpFor(lvl)} color={ROLES[m.role].color} /></div>
                  <small className="crew-b">{pctTxt(crewBonusOf(m))} {ROLES[m.role].unit}</small>
                </div>
                {on && <span className="crew-duty">On duty</span>}
              </button>
            );
          })}
        </div>
      )}

      <h3 className="op-h">Today's recruits <small className="muted">new faces every day</small></h3>
      <div className="crew-grid">
        {recruits.map((r) => {
          const done = hired.includes(r.k);
          return (
            <div key={r.k} className={`crew-card recruit ${done ? "hired" : ""}`} style={{ ["--rc" as string]: CREW_RARITY[r.rarity].color }}>
              <CrewFace m={r} />
              <div className="crew-info">
                <b>{r.name}</b>
                <small><span style={{ color: ROLES[r.role].color }}>{ROLES[r.role].name}</span> · <span style={{ color: CREW_RARITY[r.rarity].color }}>{CREW_RARITY[r.rarity].name}</span></small>
                <small className="muted">{ROLES[r.role].does}. Starts at {pctTxt(CREW_RARITY[r.rarity].bonus)}.</small>
                <button className="btn sm primary" disabled={done || s.stardust < r.cost || f.crew.length >= CREW_MAX} onClick={() => hireCrew(r.k)}>{done ? "Hired" : `Hire · ✦ ${fmt(r.cost)}`}</button>
              </div>
            </div>
          );
        })}
      </div>

      {sel && (
        <Modal onClose={() => setOpen(null)} title={sel.name}>
          <div className="crew-detail">
            <CrewFace m={sel} size={96} />
            <div>
              <div style={{ color: ROLES[sel.role].color, fontWeight: 600 }}>{CREW_RARITY[sel.rarity].name} {ROLES[sel.role].name}</div>
              <p className="muted small">{ROLES[sel.role].does}.</p>
              <div className="kv"><span>Level</span><b>{crewLevel(sel.xp)} / 10</b></div>
              <div className="kv"><span>Bonus now</span><b>{pctTxt(crewBonusOf(sel))} {ROLES[sel.role].unit}</b></div>
              <div className="kv"><span>Experience</span><b>{fmt(sel.xp)}</b></div>
              <div className="kv"><span>Joined</span><b>{new Date(sel.hired).toLocaleDateString()}</b></div>
            </div>
          </div>
          <div className="row gap wrap" style={{ marginTop: 14 }}>
            <button className="btn primary" onClick={() => toggleDuty(sel.id)}>{f.active.includes(sel.id) ? "Stand down" : "Put on duty"}</button>
            <button className="btn" disabled={crewLevel(sel.xp) >= 10 || s.stardust < trainCost(sel)} onClick={() => trainCrew(sel.id)}>{crewLevel(sel.xp) >= 10 ? "Fully trained" : `Train a level · ✦ ${fmt(trainCost(sel))}`}</button>
            <button className="btn danger" onClick={() => { dismissCrew(sel.id); setOpen(null); }}>Let go</button>
          </div>
        </Modal>
      )}
    </>
  );
}

// ---------------------------------------------------------------- paint shop
const SLOT_NAMES: Record<LookSlot, string> = { hull: "Hull paint", trail: "Engine trail", decal: "Decal", trinket: "Cockpit trinket" };
export function Customise() {
  const s = useGame();
  const f = ensureFleet(s);
  const ctx = lookCtx(s);
  const [slot, setSlot] = useState<LookSlot>("hull");
  const [preview, setPreview] = useState<string | null>(null);
  const list = LOOK_SLOTS[slot];
  const showLook = preview ? { ...f.look, [slot]: preview } : f.look;
  const all = (Object.keys(LOOK_SLOTS) as LookSlot[]).flatMap((k) => LOOK_SLOTS[k].map((d) => lookOpen(d, ctx, f.owned, k)));
  return (
    <>
      <div className="paint-hero">
        <ShipArt look={showLook} size={300} />
        <div>
          <div className="eyebrow">{preview ? "Preview" : "Your ship"}</div>
          <h2 style={{ margin: "2px 0 6px" }}>{s.name || "Survey Ship"}</h2>
          <div className="muted small">{by(HULLS, showLook.hull).name} · {by(TRAILS, showLook.trail).name} trail · {by(DECALS, showLook.decal).name} · {by(TRINKETS, showLook.trinket).name}</div>
          <div className="muted small" style={{ marginTop: 8 }}>{all.filter(Boolean).length} of {all.length} looks unlocked</div>
        </div>
      </div>
      <div className="tabs-scroll" style={{ margin: "14px 0" }}>
        <Seg value={slot} onChange={(v) => { setSlot(v); setPreview(null); }} options={(Object.keys(SLOT_NAMES) as LookSlot[]).map((k) => ({ id: k, label: <>{SLOT_NAMES[k]} <small className="muted">{LOOK_SLOTS[k].filter((d) => lookOpen(d, ctx, f.owned, k)).length}/{LOOK_SLOTS[k].length}</small></> }))} />
      </div>
      <div className="paint-grid">
        {list.map((d) => {
          const open = lookOpen(d, ctx, f.owned, slot);
          const on = f.look[slot] === d.id;
          return (
            <div key={d.id} className={`paint-card ${on ? "on" : ""} ${open ? "" : "locked"}`} onMouseEnter={() => setPreview(d.id)} onMouseLeave={() => setPreview(null)}>
              <button className="paint-sw" onClick={() => setPreview(preview === d.id ? null : d.id)} aria-label={`Preview ${d.name}`}>
                {slot === "trinket" ? (d.glyph ? <Glyph name={d.glyph} size={26} color={d.a} /> : <span className="muted small">None</span>)
                  : <span className="paint-swatch" style={{ background: d.b ? `linear-gradient(135deg, ${d.a}, ${d.b})` : d.a === "transparent" ? "repeating-linear-gradient(45deg,#2a2f3a 0 4px,#1a1e26 4px 8px)" : d.a }} />}
              </button>
              <b>{d.name}</b>
              {on ? <span className="paint-tag">In use</span>
                : open ? <button className="btn sm" onClick={() => setLook(slot, d.id)}>Use</button>
                  : d.dust ? <button className="btn sm primary" disabled={s.stardust < d.dust} onClick={() => buyLook(slot, d.id)}>✦ {fmt(d.dust)}</button>
                    : <small className="muted"><Glyph name="lock" size={12} /> {d.text}</small>}
            </div>
          );
        })}
      </div>
    </>
  );
}
