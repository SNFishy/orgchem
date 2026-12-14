import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import {
  FAMILIES, HABITS, HEATS, MINERALS, ORES, TIERS, TINTS, TRACES, crystal, crystalId, COLOURS, TONES, tintOf, pairKey, recipeOf,
} from "../gen/catalog";
import { BATCH, ITEM_BY_ID, heatsOpen, kilnSeconds, oreCap, temperZone } from "../game/defs";
import { CODEX_SIZE, WORLD, WORLD_META } from "../gen/catalog";
import { MineEmblem } from "./MineArt";
import {
  ALL_FORMS, mutatedCount, canAfford, derived, newCrystalChance, crystalOdds, dayKey, forge, habitWeights, maxBatch, oddsCtx, recipeCost, recordTemper, setFocus, store, tintWeights, updateSettings, useBoost, useGame, wildFusionChance, deepOpen, DEEP_RANK, toneWeights,
} from "../game/store";
import type { ForgeResult, Recipe } from "../game/types";
import { ActivePotions, OddsNow, PotionShelf } from "./Potions";
import { GoalPicker, PinnedGoals } from "./Pinned";
import { useUI, useHist } from "../App";
import { Modal, Seg, Thumb, TierBadge, VariantTag, carats, fmt, odds, useNow, countdown } from "./common";
import { Viewer } from "../three/Viewer";
import { pickQuality } from "../three/specimen";
import { sfx } from "./sfx";
import { CardTags, MutTag } from "./xcommon";
import { DayStrip } from "./DayStrip";
import { useQuint } from "../game/extras";
import { HabitIcon, Icon, MutIcon } from "./icons";
const Recipes = lazy(() => import("./Codex").then((m) => ({ default: m.Recipes })));
import { Radar } from "./CodexExtras";

type Pick = "a" | "b" | "trace" | null;

export function Forge({ initial }: { initial?: string }) {
  const s = useGame();
  const ui = useUI();
  const [book, setBook] = useHist<"recipes" | "radar" | "potions" | null>("forge.book", initial === "recipes" || initial === "radar" || initial === "potions" ? initial : null);
  const [r, setR] = useState<Recipe>(() => ({ ...s.last, batch: Math.max(1, Math.min(s.last.batch, BATCH[s.up.crucible])) }));
  const [pick, setPick] = useState<Pick>(null);
  const [tempering, setTempering] = useState(false);
  const [reveal, setReveal] = useState<ForgeResult | null>(null);
  const [focusPicker, setFocusPicker] = useState<"habit" | "tint" | null>(null);
  const mineral = recipeOf(r.a, r.b, !!r.deep && deepOpen(s));
  const m = MINERALS[mineral];
  const tried = s.recipes[pairKey(r.a, r.b)] ?? 0;
  const known = tried > 0 || !!s.minerals[mineral] && tried > 0;
  const showName = tried > 0 || s.up.assay >= 2;
  const showFamily = showName || s.up.assay >= 1;
  const err = canAfford(s, r);
  const cost = recipeCost(r);
  const mb = maxBatch(s, r);
  const heats = heatsOpen(s.up.bellows);
  const ctx = oddsCtx(s, r.heat);
  const tw = tintWeights(r.trace, ctx);
  const tsum = tw.reduce((a, b) => a + b, 0);
  const hw = habitWeights(m, ctx);
  const hsum = hw.reduce((a, b) => a + b, 0);
  const wild = wildFusionChance(s, r, 0.8);

  const set = (p: Partial<Recipe>) => setR((x) => ({ ...x, ...p }));
  /** shapes of this mineral you own in a colour, in any tone */
  const ownedTintShapes = (colour: number) => HABITS.filter((h) => TONES.some((tn) => s.own[crystalId(mineral, h.id, tintOf(colour, tn.id))])).length;
  const nw = toneWeights(ctx);
  const nsum = nw.reduce((a, b) => a + b, 0);
  const codexN = derived(s).codex;
  const newChance = useMemo(
    () => (showName ? newCrystalChance(s, { ...r, deep: !!r.deep && deepOpen(s) }) : null),
    [mineral, r.trace, r.heat, r.a, r.b, r.deep, ctx.attune, ctx.heatBoost, ctx.shapeK, ctx.colourK, s.focus.habit, s.focus.tint, codexN, showName],
  );

  const go = () => {
    if (err) {
      sfx.error();
      store.toast({ kind: "warn", title: "Can't forge yet", body: err });
      return;
    }
    if (s.settings.temper === "quick") finish(0.6, []);
    else {
      sfx.ignite();
      setTempering(true);
    }
  };
  const finish = (q: number, taps: ("p" | "g" | "m")[]) => {
    setTempering(false);
    if (taps.length) recordTemper(taps);
    const res = forge(r, q);
    if (res) {
      const best = Math.max(...res.finds.map((f) => crystal(f.id).tier));
      sfx.reveal(best);
      if (res.finds.some((f) => f.outcome === 0)) setTimeout(() => sfx.newEntry(), 250);
      setReveal(res);
      // keep the batch inside what you can still afford
      setR((x) => ({ ...x }));
    }
  };

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT") return;
      if (e.code === "Space" || e.code === "Enter") {
        if (tempering) return; // handled by the gauge
        if (reveal) {
          e.preventDefault();
          setReveal(null);
          return;
        }
        if (document.querySelector(".modal-back")) return;
        e.preventDefault();
        go();
      }
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });

  const oreLocked = (o: number) => ORES[o].layer >= s.layers;
  const today = s.agg.days[dayKey()] ?? [];
  const cap = oreCap(s.up.cart);
  const stock = (have: number, need: number, color: string) => (
    <span className="slot-m"><span style={{ width: `${Math.min(100, (have / cap) * 100)}%`, background: have < need ? "var(--danger)" : color }} /></span>
  );
  const traceLocked = (t: number) => TRACES[t].layer >= s.layers;

  return (
    <div className="page">
      <div className="mine-hero forge-hero" style={{ ["--mc" as string]: WORLD_META.color }}>
        <MineEmblem world={WORLD} size={64} />
        <div className="grow" style={{ minWidth: 0 }}>
          <div className="label" style={{ marginBottom: 2 }}>Forge · {WORLD_META.name}</div>
          <h1 style={{ margin: 0 }}>Forge</h1>
          <p className="muted small" style={{ margin: "2px 0 0" }}>Two ores decide the mineral. The trace element decides the colour. Heat and luck decide the shape.</p>
        </div>
        <div className="row gap-s wrap forge-hero-act">
          <button className="btn sm" onClick={() => setBook("recipes")}><Icon name="assay" size={13} /> Recipe book</button>
          <button className="btn sm" onClick={() => setBook("potions")}><Icon name="potion-2" size={13} /> Potions</button>
          <button className="btn sm" onClick={() => setBook("radar")}><Icon name="radar" size={13} /> Radar{s.items.t_radar ? ` ×${s.items.t_radar}` : ""}</button>
          <Seg value={s.settings.temper} onChange={(v) => { s.settings.temper = v; store.emit(); }} options={[{ id: "minigame", label: "By hand" }, { id: "quick", label: "Quick" }]} />
        </div>
      </div>
      <div className="hero-tiles">
        <div className="htile"><span>Grown today</span><b>{fmt(today[1] ?? 0)}<small> crystals</small></b></div>
        <div className="htile"><span>New today</span><b>{fmt(today[2] ?? 0)}<small> entries</small></b></div>
        <div className="htile"><span>Variants today</span><b>{fmt(today[4] ?? 0)}</b></div>
        <div className="htile"><span>Shards today</span><b>{fmt(today[3] ?? 0)}</b></div>
        <div className="htile"><span>Codex here</span><b>{(((codexN + mutatedCount(s)) / ALL_FORMS) * 100).toFixed(3)}<small>%</small></b></div>
      </div>
      <DayStrip onSet={(x) => setR((y) => ({ ...y, ...x }))} />
      <div className="forge-layout">
        <div>
          <div className="card">
            <div className="crucible">
              <button className={`slot ${pick === "a" ? "on" : ""}`} style={{ ["--sc" as string]: ORES[r.a].color }} onClick={() => setPick(pick === "a" ? null : "a")}>
                <span className="slot-l">Ore</span>
                <span className="slot-n"><i className="ore-dot" style={{ background: ORES[r.a].color }} />{ORES[r.a].name}</span>
                <span className="slot-s">{fmt(s.ores[r.a])} in stock</span>
                {stock(s.ores[r.a], cost.ores[r.a] ?? 0, ORES[r.a].color)}
              </button>
              <span className="plus">+</span>
              <button className={`slot ${pick === "b" ? "on" : ""}`} style={{ ["--sc" as string]: ORES[r.b].color }} onClick={() => setPick(pick === "b" ? null : "b")}>
                <span className="slot-l">Ore</span>
                <span className="slot-n"><i className="ore-dot" style={{ background: ORES[r.b].color }} />{ORES[r.b].name}</span>
                <span className="slot-s">{fmt(s.ores[r.b])} in stock</span>
                {stock(s.ores[r.b], cost.ores[r.b] ?? 0, ORES[r.b].color)}
              </button>
              <span className="plus">+</span>
              <button className={`slot ${pick === "trace" ? "on" : ""}`} style={{ ["--sc" as string]: TRACES[r.trace].color }} onClick={() => setPick(pick === "trace" ? null : "trace")}>
                <span className="slot-l">Trace</span>
                <span className="slot-n"><i className="ore-dot" style={{ background: TRACES[r.trace].color }} />{TRACES[r.trace].name}</span>
                <span className="slot-s">{r.trace ? `${fmt(s.traces[r.trace])} in stock` : "Free"}</span>
              </button>
            </div>
            {pick && (
              <div className="picker">
                {pick !== "trace"
                  ? ORES.map((o) => (
                      <button key={o.id} className={`pick ${(pick === "a" ? r.a : r.b) === o.id ? "on" : ""}`} disabled={oreLocked(o.id)} onClick={() => { set(pick === "a" ? { a: o.id } : { b: o.id }); setPick(null); }} title={o.blurb}>
                        <i className="ore-dot" style={{ background: o.color }} />
                        <span><b>{o.name}</b><small>{oreLocked(o.id) ? "Locked" : `${fmt(s.ores[o.id])} · ${o.formula}`}</small></span>
                      </button>
                    ))
                  : TRACES.map((t) => (
                      <button key={t.id} className={`pick ${r.trace === t.id ? "on" : ""}`} disabled={traceLocked(t.id)} onClick={() => { set({ trace: t.id }); setPick(null); if (s.focus.tint >= 0 && Math.floor(s.focus.tint / 5) !== t.id) setFocus("tint", -1); }} title={t.blurb}>
                        <span className="sym" style={{ background: t.color }}>{t.symbol}</span>
                        <span><b>{t.name}</b><small>{traceLocked(t.id) ? "Locked" : t.id ? `${fmt(s.traces[t.id])} in stock` : "Free"}</small></span>
                      </button>
                    ))}
              </div>
            )}
            <div className="result-line" style={{ ["--tc" as string]: showName ? TIERS[Math.min(5, m.rar)].color : "#8b92a3" }}>
              {showName ? <Thumb id={crystalId(mineral, 0, r.trace * 25)} size={64} /> : <div className="thumb" style={{ width: 64, height: 64 }}><span className="thumb-ph" style={{ ["--c" as string]: "#8b92a3" }} /></div>}
              <div className="grow">
                <div className="small muted">{tried ? `Makes · forged ${fmt(tried)} time${tried === 1 ? "" : "s"}` : "Untried pair"}</div>
                <div className="rl-name">{showName ? m.name : showFamily ? `Something from the ${FAMILIES[m.family].name.toLowerCase()}` : "Unknown mineral"}</div>
                <div className="small muted">{showName ? `${FAMILIES[m.family].name} · ${m.formula} · ${m.system}` : "Forge it to find out. The Assay Lab can reveal pairs before you try them."}</div>
              </div>
              {showName && <TierBadge tier={Math.min(5, m.rar) as 0} />}
            </div>
            <div className="label">Press</div>
            <Seg value={r.deep && deepOpen(s) ? 1 : 0} onChange={(v) => set({ deep: v === 1 })} options={[{ id: 0, label: "Normal" }, { id: 1, label: deepOpen(s) ? "Deep Press" : `Deep Press · rank ${DEEP_RANK}`, disabled: !deepOpen(s) }]} />
            <div className="small muted" style={{ margin: "6px 0 12px" }}>{r.deep && deepOpen(s) ? "Crushes the ores under huge pressure to grow the mineral's high-pressure sister. Uses twice the ore." : "Every ore pair has a second, rarer mineral that only forms in the Deep Press."}</div>
            <div className="label">Heat</div>
            <Seg value={r.heat} onChange={(h) => set({ heat: h })} options={HEATS.map((h) => ({ id: h.id, label: <span className="heat-l"><i style={{ background: h.color }} />{h.name}</span>, disabled: h.id >= heats }))} />
            <div className="small muted" style={{ marginTop: 6 }}>{HEATS[r.heat].temp} · {HEATS[r.heat].blurb}{r.heat >= heats ? "" : ""}{heats < 4 ? ` Upgrade the Bellows to open ${HEATS[heats].name}.` : ""}</div>
            {wild > 0 && <div className="small" style={{ marginTop: 4, color: "#c9a8ff" }}>Wild fusion chance: about {odds(wild)} per crystal with a good temper.</div>}

            <div className="forge-go">
              <div className="batch">
                <span className="small muted">Batch</span>
                <input type="range" min={1} max={Math.max(1, BATCH[s.up.crucible])} value={Math.min(r.batch, BATCH[s.up.crucible])} onChange={(e) => set({ batch: +e.target.value })} disabled={BATCH[s.up.crucible] <= 1} />
                <b className="num">{r.batch}</b>
                <button className="btn sm ghost" onClick={() => set({ batch: Math.max(1, mb) })} disabled={mb < 1}>Max</button>
              </div>
              <div className="grow small muted forge-cost">
                Uses {Object.entries(cost.ores).map(([o, n]) => `${n} ${ORES[+o].name}`).join(" + ")}{cost.trace ? ` + ${cost.trace} ${TRACES[r.trace].name}` : ""}
              </div>
              <button className="btn primary big forge-btn" onClick={go} disabled={!!err || tempering}>Forge {r.batch > 1 ? `${r.batch} crystals` : ""} <span className="kbd" style={{ color: "#3a3f4c", borderColor: "#c8ccd6" }}>Space</span></button>
            </div>
            {err && <div className="small" style={{ color: "var(--danger)", marginTop: 8 }}>{err}</div>}
            {tempering && <Temper heat={r.heat} zoneK={temperZone(s.up.bellows)} onDone={finish} reduced={s.settings.reducedMotion} />}
          </div>

          <div className="card">
            <div className="card-head">
              <h3>Colour odds</h3>
              <div className="row gap-s">
                <FocusButton kind="tint" active={s.focus.tint} onOpen={() => setFocusPicker("tint")} />
                <FocusButton kind="habit" active={s.focus.habit} onOpen={() => setFocusPicker("habit")} />
              </div>
            </div>
            <div className="chances">
              {COLOURS.filter((t) => t.trace === r.trace).map((t, k) => {
                const p = s.focus.tint >= 0 ? (s.focus.tint === t.id ? 1 : 0) : tw[k] / tsum;
                const n = showName ? ownedTintShapes(t.id) : 0;
                return (
                  <div key={t.id} className={`chance ${s.focus.tint === t.id ? "focus" : ""}`} title={`${t.name}: you own ${n} of ${HABITS.length} shapes${showName ? ` of ${m.name}` : ""}`}>
                    <div className="sw" style={{ background: t.hex }} />
                    <b>{t.name}</b>
                    <small>{Math.round(p * 100)}%</small>
                    <small className="faint">{showName ? `${n}/${HABITS.length}` : "?"}</small>
                  </div>
                );
              })}
            </div>
            <div className="tones">
              <span className="small muted">Tone</span>
              {TONES.map((tn) => (
                <span key={tn.id} className="tone" title={`${tn.name}: ${Math.round((nw[tn.id] / nsum) * 100)}% at this heat`}>
                  <i className="tone-sw" style={{ background: TINTS[tintOf(r.trace * 5 + 2, tn.id)].hex }} />
                  {tn.name} <b>{Math.round((nw[tn.id] / nsum) * 100)}%</b>
                </span>
              ))}
            </div>
            <details style={{ marginTop: 14 }}>
              <summary className="small muted" style={{ cursor: "var(--cur-ptr, pointer)" }}>Shape odds{showName ? ` for ${m.name}` : ""}</summary>
              <div className="kv" style={{ marginTop: 10, gridTemplateColumns: "1fr auto 1fr auto" }}>
                {HABITS.map((h) => {
                  const p = s.focus.habit >= 0 ? (s.focus.habit === h.id ? 1 : 0) : hw[h.id] / hsum;
                  return [<span key={`a${h.id}`}>{h.name}</span>, <span key={`b${h.id}`}>{p >= 0.01 ? `${(p * 100).toFixed(1)}%` : odds(p)}</span>];
                })}
              </div>
            </details>
            {newChance !== null && <div className="small muted" style={{ marginTop: 12 }}>Chance each crystal is new to your Codex: <b style={{ color: "var(--text)" }}>{newChance >= 0.01 ? `${(newChance * 100).toFixed(1)}%` : odds(newChance)}</b></div>}
          </div>
        </div>
        <ForgeSide onRecipe={(x) => setR((y) => ({ ...y, ...x }))} onOpen={(id, v) => ui.inspect(id, v)} onPotions={() => setBook("potions")} />
      </div>
      {reveal && <Reveal res={reveal} onClose={() => setReveal(null)} onAgain={() => { setReveal(null); setTimeout(go, 60); }} canAgain={!canAfford(s, r)} />}
      {book && (
        <Modal wide={book !== "potions"} onClose={() => setBook(null)} title={book === "recipes" ? "Recipe book" : book === "potions" ? "Potions" : "Crystal Radar"}>
          {book === "potions" ? (
            <div className="col gap">
              <div><div className="label">Working now</div><ActivePotions empty="Nothing working yet." /></div>
              <div><div className="label">Drink one</div><PotionShelf /></div>
              <button className="btn" onClick={() => ui.nav("lab", "potions")}>Brew more in the Lab</button>
            </div>
          ) : book === "recipes" ? <Suspense fallback={<div className="muted small">Loading…</div>}><Recipes onOpen={(m) => ui.nav("codex", `m:${m}`)} /></Suspense> : <Radar onSetUp={() => { setBook(null); setR({ ...store.save.last }); }} />}
        </Modal>
      )}
      {focusPicker && <FocusPicker kind={focusPicker} trace={r.trace} onClose={() => setFocusPicker(null)} />}
    </div>
  );
}

function FocusButton({ kind, active, onOpen }: { kind: "habit" | "tint"; active: number; onOpen: () => void }) {
  const s = useGame();
  const item = kind === "habit" ? "t_mould" : "t_lens";
  const have = s.items[item] ?? 0;
  if (active >= 0) return <button className="btn sm" onClick={() => setFocus(kind, -1)} title="Remove (refunds the item)">{kind === "habit" ? HABITS[active].name : COLOURS[active].name} only <Icon name="close" size={12} /></button>;
  return <button className="btn sm ghost" onClick={onOpen} disabled={!have} title={ITEM_BY_ID[item].blurb}><Icon name={ITEM_BY_ID[item].icon} size={13} color={ITEM_BY_ID[item].color} /> {ITEM_BY_ID[item].name} ×{have}</button>;
}

function FocusPicker({ kind, trace, onClose }: { kind: "habit" | "tint"; trace: number; onClose: () => void }) {
  const opts = kind === "habit" ? HABITS.map((h) => ({ id: h.id, name: h.name, sub: h.blurb, color: "#a7b0bf" })) : COLOURS.filter((t) => t.trace === trace).map((t) => ({ id: t.id, name: t.name, sub: `${TRACES[t.trace].name} · any tone`, color: t.hex }));
  return (
    <Modal onClose={onClose} title={kind === "habit" ? "Shape Mould: choose a shape" : "Colour Lens: choose a colour"}>
      <p className="muted small" style={{ marginTop: 0 }}>Your next forge will only grow this {kind === "habit" ? "shape" : "colour"}. You can take it off again for a refund until you forge.</p>
      <div className="picker">
        {opts.map((o) => (
          <button key={o.id} className="pick" onClick={() => { setFocus(kind, o.id); onClose(); }} title={o.sub}>
            {kind === "habit" ? <HabitIcon habit={o.id} size={18} /> : <i className="ore-dot" style={{ background: o.color }} />}
            <span><b>{o.name}</b><small>{kind === "habit" ? `Rarity +${HABITS[o.id].rar}` : o.sub}</small></span>
          </button>
        ))}
      </div>
    </Modal>
  );
}

function ForgeSide({ onRecipe, onOpen, onPotions }: { onRecipe: (r: Partial<Recipe>) => void; onOpen: (id: number, v?: number) => void; onPotions: () => void }) {
  const s = useGame();
  const [picking, setPicking] = useState(false);
  const potionsHeld = Object.entries(s.items).filter(([k, n]) => k.startsWith("p_") && n > 0).reduce((a, [, n]) => a + n, 0);
  const now = useNow(1000);
  const recent = s.log.slice(-15).reverse();
  const boosts = Object.entries(s.boosts).filter(([k]) => k !== "b_drill");
  const boostItems = ["b_lucky", "b_heat", "b_twin"].filter((k) => s.items[k]);
  const ksec = kilnSeconds(s.up.kiln);
  const wish = s.wish.slice(0, 6);
  return (
    <div className="col gap">
      <div className="card tight side-ores" style={{ marginBottom: 0 }}>
        <div className="label">Ore</div>
        <div className="side-list">
          {ORES.filter((o) => o.layer < s.layers).map((o) => (
            <div key={o.id} className="res-row"><span className="grow"><i className="ore-dot" style={{ background: o.color, width: 9, height: 9 }} />{o.name}</span><b className="num">{fmt(s.ores[o.id])}</b></div>
          ))}
        </div>
        <div className="label" style={{ marginTop: 14 }}>Trace elements</div>
        <div className="side-list">
          {TRACES.filter((t) => t.id && t.layer < s.layers).map((t) => (
            <div key={t.id} className="res-row"><span className="grow"><i className="ore-dot" style={{ background: t.color, width: 9, height: 9 }} />{t.name}</span><b className="num">{fmt(s.traces[t.id])}</b></div>
          ))}
        </div>
      </div>
      <div className="card tight" style={{ marginBottom: 0 }}>
        <div className="label">Goals</div>
        <PinnedGoals onPick={() => setPicking(true)} />
        {picking && <GoalPicker onClose={() => setPicking(false)} />}
      </div>
      <div className="card tight" style={{ marginBottom: 0 }}>
        <div className="row between" style={{ marginBottom: 6 }}>
          <div className="label" style={{ margin: 0 }}>Potions</div>
          <button className="btn sm ghost" onClick={onPotions}>{potionsHeld ? `Drink (${potionsHeld})` : "Brew"}</button>
        </div>
        <ActivePotions empty="None working. Potions boost Silver, Gold, Rainbow, Shiny, mutations and rare shapes or colours." />
        <div className="label" style={{ marginTop: 12 }}>Odds per crystal</div>
        <OddsNow />
      </div>
      {(boosts.length > 0 || boostItems.length > 0 || ksec > 0 || s.x.quint > 0 || s.x.quintForges > 0) && (
        <div className="card tight" style={{ marginBottom: 0 }}>
          <div className="label">Boosts</div>
          <div className="col gap-s">
            {boosts.map(([k, n]) => <div key={k} className="res-row"><span className="grow row gap-s"><Icon name={ITEM_BY_ID[k].icon} size={13} color={ITEM_BY_ID[k].color} /> {ITEM_BY_ID[k].name}</span><span className="muted small">{n} forges left</span></div>)}
            {boostItems.map((k) => <button key={k} className="btn sm" onClick={() => useBoost(k)} title={ITEM_BY_ID[k].blurb}>Use {ITEM_BY_ID[k].name} (×{s.items[k]})</button>)}
            {s.x.quintForges > 0 && <div className="res-row"><span className="grow row gap-s"><Icon name="alchemy" size={13} /> Quintessence</span><span className="muted small">{s.x.quintForges} forges left</span></div>}
            {s.x.quint > 0 && <button className="btn sm" onClick={() => useQuint()} title="Ten forges with ten times the mutation odds">Use Quintessence (×{s.x.quint})</button>}
            {ksec > 0 && (
              <div className="res-row">
                <span className="grow row gap-s"><Icon name="kiln" size={13} /> Auto-Kiln</span>
                <span className="muted small">{s.settings.autoKiln ? (canAfford(s, s.last) ? "Out of ore" : `next in ${countdown(ksec * 1000 - s.kiln.acc)}`) : "Off"}</span>
                <button className={`btn sm ${s.settings.autoKiln ? "" : "primary"}`} onClick={() => updateSettings({ autoKiln: !s.settings.autoKiln })} title="The Auto-Kiln repeats your last recipe on its own, spending ore. Turn it off to stop that.">{s.settings.autoKiln ? "Turn off" : "Turn on"}</button>
              </div>
            )}
          </div>
          {void now}
        </div>
      )}
      {wish.length > 0 && (
        <div className="card tight" style={{ marginBottom: 0 }}>
          <div className="label">Wishlist</div>
          <div className="col gap-s">
            {wish.map((id) => {
              const d = crystal(id);
              const pair = Object.keys(s.recipes).find((k) => { const [a, b] = k.split("+").map(Number); return recipeOf(a, b, d.mineral.deep) === d.mineral.id; });
              return (
                <div key={id} className="res-row">
                  <button className="link small" style={{ textAlign: "left", color: s.own[id] ? "var(--muted)" : "var(--text)", textDecoration: "none" }} onClick={() => onOpen(id)}>{s.own[id] ? <Icon name="check" size={11} /> : null} {d.name}</button>
                  {pair && <button className="btn sm ghost" onClick={() => { const [a, b] = pair.split("+").map(Number); onRecipe({ a, b, trace: d.tint.trace, deep: d.mineral.deep }); }}>Load</button>}
                </div>
              );
            })}
          </div>
        </div>
      )}
      <div className="card tight" style={{ marginBottom: 0 }}>
        <div className="label">Recent</div>
        {recent.length === 0 ? <div className="small muted">Your crystals will appear here.</div> : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6 }}>
            {recent.map((f, i) => (
              <button key={i} onClick={() => onOpen(f[1], f[2])} style={{ padding: 0, border: 0, background: "none", cursor: "var(--cur-ptr, pointer)" }} title={crystal(f[1]).name}>
                <Thumb id={f[1]} variant={f[2]} salt={f[5]} size={52} className="recent-thumb" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/** Three taps on a swinging heat needle. Narrower zones at higher heat. */
function Temper({ heat, zoneK, onDone, reduced }: { heat: number; zoneK: number; onDone: (q: number, taps: ("p" | "g" | "m")[]) => void; reduced: boolean }) {
  const [taps, setTaps] = useState<("p" | "g" | "m")[]>([]);
  const [pos, setPos] = useState(0);
  const [marks, setMarks] = useState<number[]>([]);
  const posRef = useRef(0);
  const doneRef = useRef(false);
  const speed = [0.55, 0.7, 0.85, 1.0][heat] * (reduced ? 0.7 : 1);
  const zones = useMemo(() => {
    const zw = [0.2, 0.17, 0.14, 0.12][heat] * zoneK;
    return [0, 1, 2].map((i) => 0.18 + ((i * 0.31 + Math.random() * 0.25) % 0.64));
  }, []);
  const zw = [0.2, 0.17, 0.14, 0.12][heat] * zoneK;
  const zone = zones[Math.min(2, taps.length)];
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const loop = () => {
      const t = (performance.now() - t0) / 1000;
      const p = 0.5 - 0.5 * Math.cos(t * Math.PI * speed * (1 + taps.length * 0.15));
      posRef.current = p;
      setPos(p);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [taps.length]);
  const tap = () => {
    if (doneRef.current) return;
    const p = posRef.current;
    const d = Math.abs(p - (zone + zw / 2));
    const res: "p" | "g" | "m" = d < zw * 0.18 ? "p" : d < zw / 2 ? "g" : "m";
    if (res === "p") sfx.lockPerfect();
    else if (res === "g") sfx.lockGood();
    else sfx.lockMiss();
    const nt = [...taps, res];
    setMarks((m) => [...m, p]);
    setTaps(nt);
    if (nt.length >= 3) {
      doneRef.current = true;
      const q = nt.reduce((a, x) => a + (x === "p" ? 1 : x === "g" ? 0.65 : 0.2), 0) / 3;
      setTimeout(() => onDone(q, nt), 380);
    }
  };
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        if (!e.repeat) tap();
      }
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });
  const msg = taps.length ? { p: "Perfect", g: "Good", m: "Missed" }[taps[taps.length - 1]] : "Tap when the needle is in the bright zone";
  return (
    <div className="temper" style={{ marginTop: 16 }}>
      <div className="gauge" onPointerDown={(e) => { e.preventDefault(); tap(); }}>
        {taps.length < 3 && (
          <>
            <div className="zone" style={{ left: `${zone * 100}%`, width: `${zw * 100}%` }} />
            <div className="zone perfect" style={{ left: `${(zone + zw / 2 - zw * 0.18) * 100}%`, width: `${zw * 0.36 * 100}%` }} />
          </>
        )}
        {marks.map((m, i) => <div key={i} className="tick" style={{ left: `${m * 100}%`, background: taps[i] === "p" ? "#fff" : taps[i] === "g" ? "#8b92a3" : "#7a3a48" }} />)}
        <div className="needle" style={{ left: `${pos * 100}%`, ["--c" as string]: HEATS[heat].color }} />
      </div>
      <div className="temper-pips">{[0, 1, 2].map((i) => <i key={i} className={taps[i] ?? ""} />)}</div>
      <div className="temper-msg">{msg}</div>
    </div>
  );
}

function outcomeLabel(o: number) {
  return o === 0 ? "New" : o === 1 ? "New variant" : o === 3 ? "Melted" : o === 4 ? "Donated" : "";
}

/** A big crucible makes up to 2,000 crystals: the reveal shows the best of them. */
const REVEAL_MAX = 60;
function Reveal({ res, onClose, onAgain, canAgain }: { res: ForgeResult; onClose: () => void; onAgain: () => void; canAgain: boolean }) {
  const s = useGame();
  const ui = useUI();
  const sorted = [...res.finds].sort((a, b) => (b.mut >= 0 ? 1 : 0) - (a.mut >= 0 ? 1 : 0) || (a.outcome === 0 ? 0 : 1) - (b.outcome === 0 ? 0 : 1) || b.variant - a.variant || crystal(b.id).points - crystal(a.id).points);
  const muts = res.finds.filter((f) => f.mut >= 0).length;
  const top = sorted[0];
  const newN = res.finds.filter((f) => f.outcome === 0).length;
  const melted = res.finds.filter((f) => f.outcome === 3).length;
  const fusions = res.finds.filter((f) => f.fusion).length;
  const quality = pickQuality(s.settings.quality);
  const td = crystal(top.id);
  return (
    <Modal onClose={onClose} wide={res.finds.length > 1} title={res.finds.length > 1 ? `${res.finds.length} crystals` : "Your crystal"}>
      <div className={`reveal-hero rt${td.tier} ${top.outcome === 0 ? "is-new" : ""}`} style={{ ["--tc" as string]: TIERS[td.tier].color }}>
        <span className="rv-burst" aria-hidden="true">{td.tier >= 3 && Array.from({ length: 14 }, (_, i) => <i key={i} style={{ ["--a" as string]: `${i * 25.7}deg`, ["--d" as string]: `${(i % 4) * 60}ms` }} />)}</span>
        {top.outcome === 0 && <span className="rv-stamp">New!</span>}
        <Viewer id={top.id} variant={top.variant} salt={top.salt} clarity={top.clarity} quality={quality} mut={top.mut} />
        <div>
          <div className="row gap-s wrap">
            <TierBadge tier={td.tier} />
            <VariantTag v={top.variant} />
            {top.outcome === 0 && <span className="new-tag">New to Codex</span>}
            {top.fusion && <span className="new-tag" style={{ color: "#c9a8ff" }}>Wild fusion</span>}
            <MutTag mut={top.mut} />
          </div>
          <div className="ins-name" style={{ marginTop: 6 }}>{td.name}</div>
          <div className="muted small">{td.no} · {carats(top.carats)} · clarity {top.clarity}</div>
          <p className="blurb">{td.mineral.blurb} {td.habit.blurb}</p>
          <div className="kv" style={{ maxWidth: 360 }}>
            <span>Temper</span><span>{Math.round(res.temper * 100)}%</span>
            <span>New to Codex</span><span>{newN}</span>
            {melted > 0 && <><span>Spares melted</span><span>{melted}</span></>}
            {fusions > 0 && <><span>Wild fusions</span><span>{fusions}</span></>}
            {muts > 0 && <><span>Mutations</span><span>{muts}</span></>}
            <span>Shards</span><span className="gold">+{fmt(res.shards)}</span>
            <span>XP</span><span>+{fmt(res.xp)}</span>
          </div>
        </div>
      </div>
      {muts > 0 && (
        <div className="mut-banner">
          <MutIcon mut={res.finds.find((f) => f.mut >= 0)?.mut ?? 0} size={20} />
          <div className="grow">
            <b>{muts === 1 ? "A mutation!" : `${muts} mutations!`}</b>
            <div className="small muted">Mutated crystals are kept separately in your Inventory, under Mutated. Every kind you find is listed in the Codex.</div>
          </div>
          <button className="btn sm" onClick={() => { onClose(); ui.nav("vault", "mutated"); }}>See them</button>
        </div>
      )}
      {res.finds.length > 1 && (
        <div className="reveal-grid" style={{ marginTop: 16 }}>
          {sorted.slice(0, REVEAL_MAX).map((f, i) => {
            const d = crystal(f.id);
            return (
              <button key={i} className="ccard rcard" style={{ animationDelay: `${Math.min(i, 30) * 25}ms` }} onClick={() => ui.inspect(f.id, f.variant)}>
                <Thumb id={f.id} variant={f.variant} salt={f.salt} size={110} mut={f.mut} />
                <span className="cc-name">{d.name}</span>
                <span className="cc-meta"><TierBadge tier={d.tier} />{outcomeLabel(f.outcome) && <span className={f.outcome === 3 ? "tiny faint" : "new-tag"}>{outcomeLabel(f.outcome)}</span>}</span>
                <CardTags id={f.id} v={f.variant} mut={f.mut} />
              </button>
            );
          })}
        </div>
      )}
      {sorted.length > REVEAL_MAX && <p className="small muted" style={{ marginTop: 8 }}>Showing the best {REVEAL_MAX} of {sorted.length.toLocaleString()}. The rest are in your Inventory and the Codex.</p>}
      <div className="reveal-sum">
        <span className="small muted">{TIERS.map((t, i) => { const n = res.finds.filter((f) => crystal(f.id).tier === i).length; return n ? `${n} ${t.name}` : null; }).filter(Boolean).join(" · ")}</span>
        <div className="row gap">
          <button className="btn" onClick={onClose}>Close</button>
          <button className="btn primary" onClick={onAgain} disabled={!canAgain}>Forge again <span className="kbd" style={{ color: "#3a3f4c", borderColor: "#c8ccd6" }}>Space</span></button>
        </div>
      </div>
    </Modal>
  );
}
