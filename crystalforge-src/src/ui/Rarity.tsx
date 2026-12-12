// The Codex "Rarity" tab: what "1 in N" means, how your finds spread across the rarity bands, and your rarest finds.
import { useMemo, useState } from "react";
import { VARIANTS, crystal } from "../gen/catalog";
import { MUTATIONS } from "../game/extras-data";
import { RARITY_BANDS, oneIn, rarityBand, useGame, codexRev } from "../game/store";
import { useUI } from "../App";
import { Seg, Thumb, fmt } from "./common";
import { CardTags, RarityPill, fmtOneIn } from "./xcommon";

interface Find { id: number; v: number; mut: number; n: number }

export function RarityTab() {
  const s = useGame();
  const ui = useUI();
  const [kind, setKind] = useState<"all" | "normal" | "mutated">("all");
  const finds = useMemo(() => {
    const out: Find[] = [];
    for (const k in s.own) {
      const id = +k, mask = s.own[id];
      for (let v = 0; v < 8; v++) if (mask & (1 << v)) out.push({ id, v, mut: -1, n: oneIn(id, v) });
    }
    for (const k in s.x.mf) {
      const id = +k;
      for (const c of s.x.mf[id] ?? []) out.push({ id, v: c % 8, mut: Math.floor(c / 8), n: oneIn(id, c % 8, Math.floor(c / 8)) });
    }
    return out;
  }, [codexRev(s)]); // eslint-disable-line react-hooks/exhaustive-deps
  const bands = useMemo(() => {
    const c = RARITY_BANDS.map(() => 0);
    for (const f of finds) c[rarityBand(f.n)]++;
    return c;
  }, [finds]);
  const top = useMemo(() => finds.filter((f) => kind === "all" || (kind === "mutated" ? f.mut >= 0 : f.mut < 0)).sort((a, b) => b.n - a.n).slice(0, 48), [finds, kind]);
  const best = top[0];
  return (
    <>
      <div className="card">
        <div className="card-head"><h3>How rare is each crystal?</h3></div>
        <p className="small muted" style={{ marginTop: 0 }}>
          Every form gets a "1 in N": about how many crystals you'd grow from its recipe before seeing that exact one. It multiplies the crystal's own odds (its shape and colour) by its variant (Silver 1 in 30, Gold 1 in 200, Rainbow 1 in 1,200, Shiny another 1 in 300) and any mutation. These are standard odds, with no upgrades, potions or focus tools, at Warm heat, so they stay the same for everyone.
        </p>
        <div className="rbands">
          {RARITY_BANDS.map((b, i) => (
            <div key={b.name} className="rband" style={{ ["--c" as string]: b.color }}>
              <b>{b.name}</b>
              <span className="small muted">{i === 0 ? `up to 1 in ${fmtOneIn(b.max)}` : isFinite(b.max) ? `to 1 in ${fmtOneIn(b.max)}` : `past 1 in ${fmtOneIn(RARITY_BANDS[i - 1].max)}`}</span>
              <span className="rband-n">{fmt(bands[i])} <small>found</small></span>
            </div>
          ))}
        </div>
      </div>
      {best && (
        <div className="card rbest" onClick={() => ui.inspect(best.id, best.v)} role="button" tabIndex={0}>
          <Thumb id={best.id} variant={best.v} mut={best.mut} salt={s.best[best.id]?.[2] ?? 1} size={88} />
          <div className="grow" style={{ minWidth: 0 }}>
            <div className="label" style={{ margin: 0 }}>Your rarest find</div>
            <h3 style={{ margin: "2px 0 6px" }}>{best.mut >= 0 ? `${MUTATIONS[best.mut].name} ` : ""}{best.v ? `${VARIANTS[best.v].name} ` : ""}{crystal(best.id).name}</h3>
            <RarityPill id={best.id} n={best.n} />
          </div>
        </div>
      )}
      <div className="card">
        <div className="card-head">
          <h3>Rarest finds</h3>
          <Seg value={kind} onChange={setKind} options={[{ id: "all", label: "All" }, { id: "normal", label: "Not mutated" }, { id: "mutated", label: "Mutated" }]} />
        </div>
        {top.length ? (
          <div className="rgrid">
            {top.map((f) => (
              <button key={`${f.id}:${f.v}:${f.mut}`} className="rcard" onClick={() => ui.inspect(f.id, f.v)}>
                <Thumb id={f.id} variant={f.v} mut={f.mut} salt={s.best[f.id]?.[2] ?? 1} size={64} />
                <span className="rcard-t">
                  <b className="ellipsis">{crystal(f.id).name}</b>
                  <RarityPill id={f.id} n={f.n} />
                  <CardTags id={f.id} v={f.v} mut={f.mut} />
                </span>
              </button>
            ))}
          </div>
        ) : <p className="small muted">Grow some crystals and your rarest finds will show up here.</p>}
      </div>
    </>
  );
}
