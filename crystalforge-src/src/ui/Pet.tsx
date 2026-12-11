// Your pet crystal: it follows you around the menus and levels up as you play.
import { useState } from "react";
import { crystal } from "../gen/catalog";
import { PET_MAX, PET_MOODS, petBonus, petXpNeed } from "../game/extras-data";
import { feedPet, renamePet } from "../game/extras";
import { useGame } from "../game/store";
import { useUI } from "../App";
import { Thumb, fmt } from "./common";
import { Bar, MutTag } from "./xcommon";
import { CopyPicker } from "./CopyPicker";
import { sfx } from "./sfx";

export function PetFloater() {
  const s = useGame();
  const ui = useUI();
  const p = s.x.pet;
  if (!p) return null;
  return (
    <button className="pet-float" onClick={() => ui.nav("profile")} title={`${p.name} · level ${p.lvl}`}>
      <Thumb id={p.id} variant={p.v} mut={p.mut} salt={p.salt} size={34} />
    </button>
  );
}

export function PetCard() {
  const s = useGame();
  const p = s.x.pet;
  const [name, setName] = useState(p?.name ?? "");
  const [feeding, setFeeding] = useState(false);
  if (!p) return (
    <div className="card">
      <h3>Pet crystal</h3>
      <p className="small muted" style={{ marginBottom: 0 }}>Open any crystal you own and choose "Make my pet". It will follow you around the game, level up as you forge, and give small bonuses to shards and mutation odds.</p>
    </div>
  );
  const b = petBonus(p.lvl);
  const days = Math.floor((Date.now() - p.since) / 86400_000);
  const mood = PET_MOODS[Math.min(PET_MOODS.length - 1, Math.floor(p.lvl / 10))];
  return (
    <div className="card">
      <div className="card-head"><h3>Pet crystal</h3><span className="small muted">Together {days} day{days === 1 ? "" : "s"}</span></div>
      <div className="row gap-l wrap">
        <div className="pet-stage"><Thumb id={p.id} variant={p.v} mut={p.mut} salt={p.salt} size={120} /></div>
        <div className="grow col gap-s" style={{ minWidth: 220 }}>
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} onBlur={() => renamePet(name)} aria-label="Pet name" style={{ fontWeight: 650, maxWidth: 260 }} />
          <div className="small muted">{crystal(p.id).name} · <MutTag mut={p.mut} /> {mood}</div>
          <div className="small"><b>Level {p.lvl}</b>{p.lvl < PET_MAX ? ` · ${fmt(p.xp)} / ${fmt(petXpNeed(p.lvl))} XP` : " · max level"}</div>
          {p.lvl < PET_MAX && <Bar value={p.xp} max={petXpNeed(p.lvl)} />}
          <div className="small muted">+{((b.shards - 1) * 100).toFixed(1)}% shards · +{((b.mut - 1) * 100).toFixed(1)}% mutation odds. It gains XP from every crystal you grow.</div>
          <div className="row gap-s"><button className="btn sm" onClick={() => setFeeding(true)}>Feed it spares</button></div>
        </div>
      </div>
      {feeding && <CopyPicker title="Feed your pet" mutated={false} filter={(id, v) => (s.inv[id]?.[v] ?? 0) > (v === 0 ? 1 : 0)} onClose={() => setFeeding(false)} onPick={(x) => { const xp = feedPet(x.id, x.v, 1); if (xp) sfx.coin(); }} />}
    </div>
  );
}
