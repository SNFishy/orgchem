// The Potion Lab: brew potions from ingredients you collect while scanning and harvesting.
import { useState } from "react";
import { brew, canBrew } from "../game/potionActions";
import { INGREDIENTS, ING_BY_ID, POTIONS, STRENGTHS, ensurePot, recipe, type IngId, type PotionType } from "../game/potions";
import { useGame } from "../game/store";
import { fmt } from "./common";
import { Ico } from "./icons";
import { ActiveEffects } from "./Bag";
import { sfx } from "./sfx";

export function PotionLab() {
  const s = useGame();
  const p = ensurePot(s);
  const [str, setStr] = useState(0);
  return (
    <>
      <p className="lead">Brew potions to raise your odds for a while. Ingredients drop as you scan moons, life, minerals and rings, and from every garden harvest. Rarer finds give Stardrops and Void Ink for stronger brews. Different potions stack, and drinking the same one again adds its time.</p>
      <div className="ing-strip">
        {INGREDIENTS.map((g) => (
          <div key={g.id} className={`ing-chip ${p.mats[g.id] ? "" : "none"}`} title={`${g.name}: from ${g.from.toLowerCase()}`}>
            <Ico i={`ing:${g.id}`} size={26} />
            <span><b>{fmt(p.mats[g.id] ?? 0)}</b><small>{g.name}</small></span>
          </div>
        ))}
      </div>
      <div className="row between wrap gap" style={{ margin: "12px 0" }}>
        <div className="seg">
          {STRENGTHS.map((x) => <button key={x.id} className={str === x.id ? "on" : ""} onClick={() => setStr(x.id)}>{x.name} <small className="muted">×{x.mult} · {x.min} min</small></button>)}
        </div>
        <span className="small muted">{p.brewed} brewed · {p.drunk} drunk</span>
      </div>
      <div className="pot-grid">
        {POTIONS.map((d) => {
          const r = recipe(d.id, str);
          const why = canBrew(d.id, str);
          return (
            <div key={d.id} className="pot-card" style={{ ["--c" as string]: d.color }}>
              <div className="row gap">
                <Ico i={`pot:${d.id}:${str}`} size={56} />
                <div className="grow" style={{ minWidth: 0 }}>
                  <b>{STRENGTHS[str].name} {d.name}</b>
                  <div className="small muted">{d.id === "elixir" ? `×${1 + (STRENGTHS[str].mult - 1) / 2} to every potion effect and all luck` : `×${STRENGTHS[str].mult} ${d.effect.toLowerCase()}`} for {STRENGTHS[str].min} min</div>
                  <div className="small faint">You have {p.inv[`${d.id}:${str}`] ?? 0}</div>
                </div>
              </div>
              <div className="pot-recipe">
                {(Object.entries(r.ings) as [IngId, number][]).filter(([, n]) => n > 0).map(([k, n]) => {
                  const have = p.mats[k] ?? 0;
                  return <span key={k} className={`rc ${have >= n ? "ok" : "short"}`} title={ING_BY_ID[k].name}><Ico i={`ing:${k}`} size={16} />{fmt(Math.min(have, n))}/{n}</span>;
                })}
                <span className={`rc ${s.stardust >= r.dust ? "ok" : "short"}`}>✦ {fmt(r.dust)}</span>
              </div>
              <div className="row gap-s">
                <button className="btn primary sm" disabled={!!why} title={why ?? ""} onClick={() => { if (brew(d.id as PotionType, str)) sfx.coin(); }}>Brew</button>
                <button className="btn sm" disabled={!!why} onClick={() => { if (brew(d.id as PotionType, str, 5)) sfx.coin(); }}>Brew up to 5</button>
                {why && <span className="small faint">{why}</span>}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 14 }}><ActiveEffects /></div>
    </>
  );
}
