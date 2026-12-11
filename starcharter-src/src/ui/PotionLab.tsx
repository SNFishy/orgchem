// The Potion Lab: brew potions you know, experiment to find new recipes, keep a recipe book,
// and work through today's Lab requests.
import { useState } from "react";
import { brew, canBrew, canExperiment, claimLab, experiment, type ExperimentResult } from "../game/potionActions";
import { EXPERIMENT_DUST, INGREDIENTS, ING_BY_ID, POTIONS, STRENGTHS, ensurePot, isKnown, knownRecipes, labRequests, pairKey, recipe, type IngId, type PotionType } from "../game/potions";
import { dayKey } from "../game/economy";
import { useGame } from "../game/store";
import { Progress, Seg, fmt } from "./common";
import { Glyph, Ico } from "./icons";
import { ActiveEffects } from "./Bag";
import { PageTour } from "./Tour";
import { sfx } from "./sfx";

type LTab = "brew" | "experiment" | "book" | "requests";

export function PotionLab() {
  const s = useGame();
  const p = ensurePot(s);
  const req = labRequests(s, dayKey());
  const ready = req.items.filter((r) => r.progress >= r.target && !r.claimed).length;
  const known = knownRecipes(s);
  const [tab, setTab] = useState<LTab>(ready ? "requests" : "brew");
  return (
    <>
      <PageTour id="lab" steps={[
        { t: "Brew", b: "Potions raise your odds for a while. Pick a strength, check the recipe chips, and brew. Potions go to your Bag." },
        { t: "Experiment", b: "You start with 3 recipes. Mix two ingredients in Experiment to find the other 9. A right pair teaches the recipe and gives you a free potion." },
        { t: "Requests", b: "Three small Lab goals every day. Claim each for Stardust and ingredients, and finish all three for a bonus Greater potion." },
      ]} />
      <div className="ing-strip">
        {INGREDIENTS.map((g) => (
          <div key={g.id} className={`ing-chip ${p.mats[g.id] ? "" : "none"}`} title={`${g.name}: from ${g.from.toLowerCase()}`}>
            <Ico i={`ing:${g.id}`} size={26} />
            <span><b>{fmt(p.mats[g.id] ?? 0)}</b><small>{g.name}</small></span>
          </div>
        ))}
      </div>
      <div className="tabs-scroll" style={{ margin: "12px 0" }}>
        <Seg value={tab} onChange={setTab} options={[
          { id: "brew", label: "Brew" },
          { id: "experiment", label: "Experiment" },
          { id: "book", label: <>Recipe book <small className="muted">{known.length}/{POTIONS.length}</small></> },
          { id: "requests", label: <>Requests {ready ? <em className="badge inline">{ready}</em> : <small className="muted">{req.items.filter((r) => r.claimed).length}/3</small>}</> },
        ]} />
      </div>
      {tab === "brew" && <Brew />}
      {tab === "experiment" && <Experiment />}
      {tab === "book" && <RecipeBook onExperiment={() => setTab("experiment")} />}
      {tab === "requests" && <Requests />}
      <div style={{ marginTop: 14 }}><ActiveEffects /></div>
    </>
  );
}

function Brew() {
  const s = useGame();
  const p = ensurePot(s);
  const [str, setStr] = useState(0);
  const list = [...POTIONS].sort((a, b) => Number(isKnown(s, b.id)) - Number(isKnown(s, a.id)));
  return (
    <>
      <div className="row between wrap gap" style={{ marginBottom: 12 }}>
        <div className="seg">
          {STRENGTHS.map((x) => <button key={x.id} className={str === x.id ? "on" : ""} onClick={() => setStr(x.id)}>{x.name} <small className="muted">×{x.mult} · {x.min} min</small></button>)}
        </div>
        <span className="small muted">{p.brewed} brewed · {p.drunk} drunk</span>
      </div>
      <div className="pot-grid">
        {list.map((d) => {
          if (!isKnown(s, d.id)) return (
            <div key={d.id} className="pot-card locked">
              <div className="row gap">
                <div className="pot-q"><Glyph name="question" size={28} /></div>
                <div className="grow" style={{ minWidth: 0 }}>
                  <b>Unknown recipe</b>
                  <div className="small muted">{d.effect}</div>
                  <div className="small faint">Find it by experimenting or from a recipe scroll</div>
                </div>
              </div>
            </div>
          );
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
    </>
  );
}

function Experiment() {
  const s = useGame();
  const p = ensurePot(s);
  const [a, setA] = useState<IngId | null>(null);
  const [b, setB] = useState<IngId | null>(null);
  const [res, setRes] = useState<ExperimentResult | null>(null);
  const pick = (g: IngId) => {
    setRes(null);
    if (a === g) return setA(null);
    if (b === g) return setB(null);
    if (!a) setA(g); else if (!b) setB(g); else { setA(b); setB(g); }
  };
  const why = a && b ? canExperiment(a, b) : "Pick two ingredients";
  const tried = p.tried ?? [];
  const left = POTIONS.length - knownRecipes(s).length;
  return (
    <>
      <p className="lead">Every recipe is a pair of ingredients. Pick two, then mix. Each try costs one of each and ✦ {EXPERIMENT_DUST}. {left ? <>You have <b>{left}</b> recipe{left > 1 ? "s" : ""} left to find.</> : <>You've found every recipe.</>}</p>
      <div className="exp-bench">
        <div className={`exp-slot ${a ? "on" : ""}`}>{a ? <><Ico i={`ing:${a}`} size={40} /><small>{ING_BY_ID[a].name}</small></> : <small className="muted">First</small>}</div>
        <span className="exp-plus">+</span>
        <div className={`exp-slot ${b ? "on" : ""}`}>{b ? <><Ico i={`ing:${b}`} size={40} /><small>{ING_BY_ID[b].name}</small></> : <small className="muted">Second</small>}</div>
        <button className="btn primary" disabled={!!why} onClick={() => { const r = experiment(a!, b!); if (r) { setRes(r); if (r.kind === "learned") sfx.coin(); } }}>
          <Glyph name="flask" size={15} /> Mix
        </button>
      </div>
      {why && a && b && !res && <div className="small faint" style={{ textAlign: "center", marginTop: 6 }}>{why}</div>}
      {res && (
        <div className={`exp-res ${res.kind}`}>
          {res.kind === "learned" ? <><Ico i={`pot:${res.type}:0`} size={40} /><div><b>New recipe: {POTIONS.find((x) => x.id === res.type)!.name}</b><div className="small muted">A free Minor one is in your Bag.</div></div></> : <div className="small">{res.hint}</div>}
        </div>
      )}
      <div className="ing-pick">
        {INGREDIENTS.map((g) => (
          <button key={g.id} className={`ing-chip ${a === g.id || b === g.id ? "sel" : ""} ${p.mats[g.id] ? "" : "none"}`} onClick={() => pick(g.id)}>
            <Ico i={`ing:${g.id}`} size={26} />
            <span><b>{fmt(p.mats[g.id] ?? 0)}</b><small>{g.name}</small></span>
          </button>
        ))}
      </div>
      <div className="disc-group" style={{ marginTop: 14 }}>Pairs tried · {tried.length}</div>
      <div className="pair-grid">
        {INGREDIENTS.flatMap((x, i) => INGREDIENTS.slice(i + 1).map((y) => {
          const k = pairKey(x.id, y.id);
          const hit = POTIONS.find((q) => pairKey(q.ings[0], q.ings[1]) === k && isKnown(s, q.id));
          const t = tried.includes(k);
          return (
            <button key={k} className={`pair ${hit ? "hit" : t ? "miss" : ""}`} title={hit ? hit.name : t ? "Fizzled" : "Not tried"} onClick={() => { setRes(null); setA(x.id); setB(y.id); }} style={hit ? { ["--c" as string]: hit.color } : undefined}>
              <Ico i={`ing:${x.id}`} size={16} /><Ico i={`ing:${y.id}`} size={16} />
              {hit ? <Ico i={`pot:${hit.id}:0`} size={16} /> : t ? <Glyph name="cross" size={12} /> : <span className="faint">?</span>}
            </button>
          );
        }))}
      </div>
    </>
  );
}

function RecipeBook({ onExperiment }: { onExperiment: () => void }) {
  const s = useGame();
  const p = ensurePot(s);
  return (
    <div className="recipe-book">
      {POTIONS.map((d) => {
        const k = isKnown(s, d.id);
        const made = p.made?.[d.id] ?? 0;
        return (
          <div key={d.id} className={`mut-card recipe ${k ? "" : "unseen"}`} style={{ ["--c" as string]: k ? d.color : undefined }}>
            {k ? <Ico i={`pot:${d.id}:${made >= 25 ? 2 : made >= 5 ? 1 : 0}`} size={46} /> : <div className="pot-q"><Glyph name="question" size={26} /></div>}
            <b>{k ? d.name : "???"}</b>
            <span className="small muted">{d.effect}</span>
            {k ? (
              <span className="row gap-s center"><Ico i={`ing:${d.ings[0]}`} size={18} />+<Ico i={`ing:${d.ings[1]}`} size={18} /></span>
            ) : (
              <button className="btn sm ghost" onClick={onExperiment}>Experiment</button>
            )}
            {k && <span className="small faint">Brewed {made}{made < 5 ? ` · 5 for a Greater flask` : made < 25 ? ` · 25 for a Supreme flask` : ""}</span>}
          </div>
        );
      })}
      <p className="small muted" style={{ gridColumn: "1 / -1" }}>Recipe scrolls turn up in about one in thirty new star systems. Once you know every recipe, scrolls become Stardrops.</p>
    </div>
  );
}

function Requests() {
  const s = useGame();
  const req = labRequests(s, dayKey());
  return (
    <>
      <p className="lead">Three small goals for today. New ones arrive at midnight. Claim all three for a bonus Greater potion{req.bonus ? " (claimed today)" : ""}.</p>
      <div className="lab-reqs">
        {req.items.map((r) => {
          const done = r.progress >= r.target;
          return (
            <div key={r.id} className={`card lab-req ${r.claimed ? "claimed" : done ? "done" : ""}`}>
              <div className="row between gap">
                <b>{r.text}</b>
                <span className="small muted">{r.progress}/{r.target}</span>
              </div>
              <Progress value={r.progress} max={r.target} />
              <div className="row between gap wrap">
                <span className="row gap-s small"><span className="rc ok">✦ {fmt(r.reward.dust)}</span><span className="rc ok"><Ico i={`ing:${r.reward.ing}`} size={16} />×{r.reward.n}</span></span>
                {r.claimed ? <span className="pill sm">Claimed</span> : <button className="btn primary sm" disabled={!done} onClick={() => { if (claimLab(r.id)) sfx.coin(); }}>Claim</button>}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
