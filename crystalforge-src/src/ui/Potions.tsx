// Potions: brewing in the Lab, the shelf you drink from, and what's working right now.
import { useMemo, useState } from "react";
import { COLOURS, TINTS, TONES, crystal } from "../gen/catalog";
import { DYE_CHANCE, ITEM_BY_ID, POTIONS, STRENGTHS, parsePotion, potionId, variantOdds, type PotionDef } from "../game/defs";
import { MUTATIONS } from "../game/extras-data";
import { activePotions, brewPotion, drinkBlock, drinkPotion, dyeable, ingredients, setDye } from "../game/potions";
import { luckOf, useGame } from "../game/store";
import { mutChance } from "../game/extras";
import { Modal, Thumb, fmt, odds } from "./common";
import { Icon, Shard } from "./icons";
import { sfx } from "./sfx";

const effect = (p: PotionDef, lvl: number) =>
  p.kind === "dye" ? `${Math.round(DYE_CHANCE[lvl] * 100)}% of crystals dyed` : p.kind === "shape" || p.kind === "colour" ? `${p.what} up a lot` : `${p.what} ×${STRENGTHS[lvl].mult}`;

/** Pick the colour a Colour Dye paints crystals. Only colours you've found can be picked. */
export function DyePicker({ onClose, onPick }: { onClose: () => void; onPick?: (t: number) => void }) {
  const s = useGame();
  const [q, setQ] = useState("");
  const found = TINTS.filter((t) => dyeable(s, t.id)).length;
  const ql = q.trim().toLowerCase();
  return (
    <Modal onClose={onClose} title="Pick a dye colour" wide>
      <p className="small muted" style={{ marginTop: 0 }}>While a Colour Dye works, each forged crystal has a chance to come out in this colour, whatever ore you use. You can dye any colour you've found ({found} of {TINTS.length}). Change it any time.</p>
      <input className="input" placeholder="Search colours" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="dye-grid">
        {COLOURS.filter((c) => !ql || TONES.some((tn) => TINTS[c.id * 5 + tn.id].name.toLowerCase().includes(ql))).map((c) => (
          <div key={c.id} className="dye-row">
            {TONES.map((tn) => {
              const t = TINTS[c.id * 5 + tn.id];
              const ok = dyeable(s, t.id);
              return (
                <button key={t.id} className={`dye-sw ${s.x.dyeTint === t.id ? "on" : ""}`} disabled={!ok} title={ok ? t.name : `${t.name}: not found yet`} style={{ ["--c" as string]: t.hex }}
                  onClick={() => { if (setDye(t.id)) { sfx.tap(); onPick?.(t.id); onClose(); } }}>
                  <i />{ok ? <span className="ellipsis">{t.name}</span> : <span className="faint">?</span>}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </Modal>
  );
}
/** The chosen dye colour, as a small chip. */
export function DyeChip({ onClick }: { onClick?: () => void }) {
  const s = useGame();
  const t = s.x.dyeTint >= 0 ? TINTS[s.x.dyeTint] : null;
  return (
    <button className="dye-chip" onClick={onClick} title="Change the dye colour">
      {t ? <><i style={{ background: t.hex }} />{t.name}</> : <span className="muted">Pick a colour</span>}
    </button>
  );
}

export function PotionIcon({ id, size = 20 }: { id: string; size?: number }) {
  const it = ITEM_BY_ID[id];
  return <span style={{ color: it.color, display: "inline-flex" }}><Icon name={it.icon} size={size} /></span>;
}

/** The potions working right now, with forges left. */
export function ActivePotions({ empty }: { empty?: string }) {
  const s = useGame();
  const on = activePotions(s);
  const [pick, setPick] = useState(false);
  if (!on.length) return empty ? <div className="small muted">{empty}</div> : null;
  return (
    <div className="col gap-s">
      {on.map((p) => (
        <div key={p.def.kind} className="res-row">
          <span className="grow row gap-s" style={{ minWidth: 0 }}><PotionIcon id={potionId(p.def.kind, p.lvl)} size={14} /> <span className="ellipsis">{p.st.name} {p.def.name}</span></span>
          {p.def.kind === "dye" && <DyeChip onClick={() => setPick(true)} />}
          <span className="muted small nowrap">{p.left} forges</span>
        </div>
      ))}
      {pick && <DyePicker onClose={() => setPick(false)} />}
    </div>
  );
}

/** Every potion you hold, ready to drink. */
export function PotionShelf({ onDrink }: { onDrink?: () => void }) {
  const s = useGame();
  const held = POTIONS.flatMap((p) => STRENGTHS.map((_, lvl) => potionId(p.kind, lvl))).filter((id) => s.items[id] > 0);
  const [dyeFor, setDyeFor] = useState<string | null>(null);
  const drink = (id: string) => { if (drinkPotion(id)) { sfx.coin(); onDrink?.(); } };
  if (!held.length) return <div className="small muted">No potions yet. Brew them in the Lab, or find them in geodes, boulders and the Market.</div>;
  return (
    <div className="potion-shelf">
      {held.map((id) => {
        const block = drinkBlock(s, id);
        return (
          <div key={id} className="potion-row">
            <PotionIcon id={id} size={22} />
            <div className="grow" style={{ minWidth: 0 }}>
              <b className="ellipsis" style={{ display: "block" }}>{ITEM_BY_ID[id].name} <span className="muted">×{s.items[id]}</span></b>
              <span className="small muted">{block ?? ITEM_BY_ID[id].blurb}</span>
            </div>
            <button className="btn sm" disabled={!!block} onClick={() => (parsePotion(id)?.kind === "dye" && s.x.dyeTint < 0 ? setDyeFor(id) : drink(id))}>Drink</button>
          </div>
        );
      })}
      {dyeFor && <DyePicker onClose={() => setDyeFor(null)} onPick={() => drink(dyeFor)} />}
    </div>
  );
}

/** The Lab's brewing bench. */
export function Brewery() {
  const s = useGame();
  const [keepOne, setKeepOne] = useState(true);
  const [confirm, setConfirm] = useState<{ p: PotionDef; lvl: number } | null>(null);
  const [dyePick, setDyePick] = useState(false);
  return (
    <div className="col gap">
      <div className="grid2" style={{ alignItems: "start" }}>
        <div className="card" style={{ marginBottom: 0 }}>
          <div className="card-head"><h3>Working now</h3><span className="small muted">Each forge uses up one</span></div>
          <ActivePotions empty="Nothing yet. Drink a potion and it boosts every forge until it runs out." />
        </div>
        <div className="card" style={{ marginBottom: 0 }}>
          <div className="card-head"><h3>Your potions</h3></div>
          <div className="shelf-scroll"><PotionShelf /></div>
        </div>
      </div>
      <div className="card" style={{ marginBottom: 0 }}>
        <p className="small muted" style={{ marginTop: 0 }}>
          Brew from spare copies and shards. Minor lasts {STRENGTHS[0].forges} forges, Strong {STRENGTHS[1].forges} and Grand {STRENGTHS[2].forges}.
          Different potions stack. Only one of each kind works at once: a stronger one replaces a weaker one, and the same strength adds its forges.
          Your Codex never changes when copies are used.
        </p>
        <label className="toggle" style={{ paddingBottom: 0 }}>
          <div><div style={{ fontWeight: 600 }}>Keep one of each</div><div className="muted small">Never use the last copy of a crystal, or the last specimen of a mutated form.</div></div>
          <input type="checkbox" checked={keepOne} onChange={(e) => setKeepOne(e.target.checked)} />
        </label>
      </div>
      <div className="brew-grid">
        {POTIONS.map((p) => (
          <div key={p.kind} className="card brew-card" style={{ marginBottom: 0 }}>
            <div className="row gap" style={{ marginBottom: 10 }}>
              <PotionIcon id={potionId(p.kind, 2)} size={30} />
              <div style={{ minWidth: 0 }}>
                <h3 style={{ margin: 0 }}>{p.name}</h3>
                <div className="small muted">{p.kind === "dye" ? "Dyes forged crystals one colour you pick." : `Boosts ${p.what}.`} Brewed from {p.needs}.</div>
              </div>
            </div>
            {p.kind === "dye" && <div className="row gap-s" style={{ marginBottom: 8 }}><span className="small muted">Colour:</span><DyeChip onClick={() => setDyePick(true)} /></div>}
            {STRENGTHS.map((st, lvl) => {
              const ing = ingredients(s, p.kind, lvl, keepOne);
              const short = ing.have < ing.need ? `Need ${ing.need} ${p.needs}, you have ${fmt(ing.have)}` : s.shards < ing.shards ? "Not enough shards" : null;
              const id = potionId(p.kind, lvl);
              return (
                <div key={lvl} className="brew-row">
                  <PotionIcon id={id} size={18} />
                  <div className="grow" style={{ minWidth: 0 }}>
                    <div><b>{st.name}</b> <span className="small muted">{p.kind === "dye" ? `${Math.round(DYE_CHANCE[lvl] * 100)}% dyed` : p.kind === "shape" || p.kind === "colour" ? "much better odds" : `×${st.mult}`} · {st.forges} forges</span></div>
                    <div className="small muted">{ing.need} {p.needs} · <Shard size={10} /> {fmt(ing.shards)}</div>
                  </div>
                  {s.items[id] > 0 && <span className="pill" title="Held">×{s.items[id]}</span>}
                  <button className="btn sm" disabled={!!short} title={short ?? undefined} onClick={() => setConfirm({ p, lvl })}>Brew</button>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      {dyePick && <DyePicker onClose={() => setDyePick(false)} />}
      {confirm && <BrewConfirm p={confirm.p} lvl={confirm.lvl} keepOne={keepOne} onClose={() => setConfirm(null)} />}
    </div>
  );
}

function BrewConfirm({ p, lvl, keepOne, onClose }: { p: PotionDef; lvl: number; keepOne: boolean; onClose: () => void }) {
  const s = useGame();
  const ing = useMemo(() => ingredients(s, p.kind, lvl, keepOne), [p, lvl, keepOne]);
  const id = potionId(p.kind, lvl);
  return (
    <Modal onClose={onClose} title={`Brew a ${ITEM_BY_ID[id].name}?`}>
      <p style={{ marginTop: 0 }}>This uses <b className="gold"><Shard size={11} /> {fmt(ing.shards)}</b> and these {p.kind === "mutation" ? "specimens" : "copies"}:</p>
      <div className="brew-uses">
        {ing.copies.map(([cid, v, n]) => (
          <div key={`${cid}:${v}`} className="brew-use" title={crystal(cid).name}>
            <Thumb id={cid} variant={v} salt={s.best[cid]?.[2] ?? 1} size={56} />
            <span className="small">×{n}</span>
          </div>
        ))}
        {ing.specs.map((sp, i) => (
          <div key={i} className="brew-use" title={`${MUTATIONS[sp[3]].name} ${crystal(sp[1]).name}`}>
            <Thumb id={sp[1]} variant={sp[2]} salt={sp[6]} mut={sp[3]} size={56} />
            <span className="small ellipsis" style={{ maxWidth: 60 }}>{MUTATIONS[sp[3]].name}</span>
          </div>
        ))}
      </div>
      <div className="row gap" style={{ justifyContent: "flex-end", marginTop: 14 }}>
        <button className="btn" onClick={onClose}>Cancel</button>
        <button className="btn primary" onClick={() => { if (brewPotion(p.kind, lvl, keepOne)) sfx.fuse(); onClose(); }}>Brew it</button>
      </div>
    </Modal>
  );
}

/** Your odds per crystal right now, with every boost and potion counted. */
export function OddsNow() {
  const s = useGame();
  const L = luckOf(s);
  const [ps, pg, pr] = variantOdds(L);
  const on = s.x.potions;
  const rows: [string, number, boolean][] = [
    ["Silver", ps, !!(on.silver || on.luck)], ["Gold", pg, !!(on.gold || on.luck)], ["Rainbow", pr, !!(on.rainbow || on.luck)],
    ["Shiny", Math.min(1, L.shiny / 300), !!on.shiny], ["Mutation", mutChance(s), !!on.mutation],
  ];
  return (
    <div className="odds-now">
      {rows.map(([k, p, boosted]) => (
        <div key={k} className="res-row"><span className="grow">{k}</span><b className={`num small ${boosted ? "boosted" : ""}`}>{odds(p)}</b></div>
      ))}
    </div>
  );
}

const HIT: Record<string, string> = { silver: "Silvers", gold: "Golds", rainbow: "Rainbows", shiny: "Shinies", mutation: "Mutations", luck: "Silver, Gold or Rainbow", shape: "Rare shapes", colour: "Rare colours", dye: "Dyed colour" };
/** Stats: what each potion has actually got you, against what you'd expect without it. */
export function PotionStats() {
  const s = useGame();
  const rows = POTIONS.filter((p) => s.x.potionLog[p.kind]);
  return (
    <div className="col gap">
      <div className="stat-strip">
        <div><b>{fmt(s.x.brewed)}</b><span>brewed</span></div>
        <div><b>{fmt(s.x.drunk)}</b><span>drunk</span></div>
        <div><b>{fmt(Object.values(s.x.potionLog).reduce((a, r) => a + r[0], 0))}</b><span>boosted forges</span></div>
      </div>
      {!rows.length ? <div className="card"><div className="small muted">Drink a potion and forge a few times. This shows how many extra finds each potion got you.</div></div> : (
        <div className="card">
          <div className="card-head"><h3>What potions got you</h3><span className="small muted">Found while it worked, against what you'd expect without it</span></div>
          <div className="potion-log">
            {rows.map((p) => {
              const [forges, crystals, hits, exp] = s.x.potionLog[p.kind];
              const extra = hits - exp;
              return (
                <div key={p.kind} className="plog-row">
                  <span className="row gap-s" style={{ minWidth: 0 }}><span style={{ color: p.color, display: "inline-flex" }}><Icon name="potion-2" size={16} /></span><b className="ellipsis">{p.name}</b></span>
                  <span className="small muted">{fmt(forges)} forges · {fmt(crystals)} crystals</span>
                  <span className="small">{HIT[p.kind]}: <b>{fmt(hits)}</b> <span className="muted">vs about {exp < 10 ? exp.toFixed(1) : fmt(exp)} without</span></span>
                  <span className={`small ${extra > 0 ? "good" : "muted"}`}>{extra >= 0 ? "+" : ""}{Math.abs(extra) < 10 ? extra.toFixed(1) : fmt(extra)} extra{exp > 0 ? ` · ×${(hits / exp).toFixed(1)}` : ""}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
