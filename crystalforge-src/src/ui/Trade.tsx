// Customers who place orders, and the trading post that swaps spare copies for missing crystals.
import { useMemo, useState } from "react";
import { MINERALS, PER_MINERAL, TIERS, VARIANTS, crystal } from "../gen/catalog";
import { MUTATIONS, REP_LEVELS, SEEDS, SEED_TOKEN_COST, TOKEN_IN, TOKEN_OUT } from "../game/extras-data";
import {
  TRADE_MUT_CHANCE, TRADE_MUT_PRICE, TRADE_SEED_VARIANT, buySeed, buyWithTokens, canServe, candidates, dismissOrder, fulfil, nextOrderIn, repLevel, spareTokens, tokenPrice, tradeInSpares,
} from "../game/extras";
import { ITEM_BY_ID } from "../game/defs";
import { store, useGame } from "../game/store";
import type { Order } from "../game/types";
import { Empty, Modal, Thumb, TierBadge, countdown, fmt, useNow } from "./common";
import { Bar, CardTags, SeedIcon } from "./xcommon";
import { sfx } from "./sfx";
import { Shard, Icon } from "./icons";

export function Customers() {
  const s = useGame();
  useNow(1000);
  const [serve, setServe] = useState<Order | null>(null);
  const lvl = repLevel(s.x.rep);
  const next = REP_LEVELS[lvl + 1];
  return (
    <>
      <div className="card tight row gap wrap" style={{ marginBottom: 16 }}>
        <div className="grow">
          <b>Reputation level {lvl}</b> <span className="muted small">· {fmt(s.x.rep)} rep · {fmt(s.x.served)} customers served</span>
          {next !== undefined && <Bar value={s.x.rep - REP_LEVELS[lvl]} max={next - REP_LEVELS[lvl]} />}
        </div>
        <span className="small muted">{s.x.orders.length < 3 ? `Next customer in ${countdown(nextOrderIn(s))}` : "Your counter is full."}</span>
      </div>
      {s.x.orders.length ? (
        <div className="orders">
          {s.x.orders.map((o) => {
            const can = canServe(s, o);
            return (
              <div key={o.id} className="card order">
                <div className="label">{o.who}</div>
                <div className="order-ask">"Do you have {o.label}?"</div>
                <div className="small muted">Pays <Shard size={11} /> {fmt(o.reward)} · +{o.rep} rep{o.seed !== undefined ? ` · ${SEEDS[o.seed].name}` : ""}{o.item ? ` · ${ITEM_BY_ID[o.item].name}` : ""}</div>
                <div className="row gap-s" style={{ marginTop: 10 }}>
                  <button className="btn primary grow" disabled={!can} onClick={() => setServe(o)}>{can ? "Choose a crystal" : "You don't have one yet"}</button>
                  <button className="btn ghost" onClick={() => dismissOrder(o.id)} title="Send them away"><Icon name="close" size={12} /></button>
                </div>
              </div>
            );
          })}
        </div>
      ) : <Empty title="No customers right now" body="A new one arrives every 20 minutes, even while you're away." />}
      {serve && (
        <Modal onClose={() => setServe(null)} title={`For ${serve.who}`} wide>
          <p className="muted small" style={{ marginTop: 0 }}>Your crystals that fit, with the most copies first. Handing one over uses a copy.</p>
          <div className="pick-grid">
            {candidates(s, serve, 60).map(([id, v, n]) => (
              <button key={`${id}:${v}`} className="pick" onClick={() => { if (fulfil(serve.id, id, v)) { sfx.coin(); setServe(null); } }}>
                <Thumb id={id} variant={v} salt={s.best[id]?.[2] ?? 1} size={72} />
                <span className="small pick-name">{crystal(id).name}</span>
                <TierBadge tier={crystal(id).tier} />
                <CardTags id={id} v={v} />
                <span className="small muted">×{n} held</span>
              </button>
            ))}
          </div>
        </Modal>
      )}
    </>
  );
}

export function TradingPost() {
  const s = useGame();
  const [mineral, setMineral] = useState<number | null>(null);
  const [sure, setSure] = useState(false);
  const [seedSure, setSeedSure] = useState(false);
  // keep 1 of each by default, like Inventory's Melt spares: the forge already melts Normal copies above the keep
  // limit as they're grown, so counting from that limit left nothing to trade
  const [keep, setKeep] = useState(1);
  const spare = useMemo(() => spareTokens(s, keep), [store.rev, keep]);
  const known = MINERALS.filter((m) => s.minerals[m.id]);
  return (
    <>
      <div className="grid2">
        <div className="card">
          <h3>Trade in spares</h3>
          <div className="stat-v">{fmt(s.x.tokens)} <span className="small muted">tokens</span></div>
          <p className="small muted">Trade spare Normal copies for tokens, then spend tokens on seeds or missing crystals. Each spare is worth {TOKEN_IN.map((n, i) => `${n} for ${TIERS[i].name}`).join(", ")}. Locked copies are never traded.</p>
          <div className="row gap-s wrap" style={{ marginBottom: 10 }}>
            <span className="small muted">Keep</span>
            {[1, 2, 3, 5].map((k) => <button key={k} className={`btn sm ${keep === k ? "primary" : "ghost"}`} onClick={() => setKeep(k)}>{k} of each</button>)}
          </div>
          <button className="btn primary block" disabled={!spare.copies} onClick={() => { const n = tradeInSpares(keep); if (n) { sfx.coin(); store.toast({ kind: "good", title: `+${fmt(n)} tokens` }); } }}>Trade {fmt(spare.copies)} spares for {fmt(spare.tokens)} tokens</button>
        </div>
        <div className="card">
          <h3>Seeds for tokens</h3>
          <label className="row gap-s small" style={{ margin: "0 0 10px" }}>
            <input type="checkbox" checked={seedSure} onChange={(e) => setSeedSure(e.target.checked)} />
            <span><b>Guarantee a mutated seed</b> <span className="muted">· costs {TRADE_MUT_PRICE}× tokens. Otherwise each seed has a {Math.round(TRADE_MUT_CHANCE * 100)}% chance to come mutated. A mutated seed always grows a crystal with its mutation.</span></span>
          </label>
          <p className="small muted" style={{ margin: "0 0 10px" }}>Every seed can also come as a <b>variant seed</b>: Silver {Math.round(TRADE_SEED_VARIANT.silver * 100)}%, Gold {Math.round(TRADE_SEED_VARIANT.gold * 100)}%, Rainbow {(TRADE_SEED_VARIANT.rainbow * 100).toFixed(1)}%, and {Math.round(TRADE_SEED_VARIANT.shiny * 100)}% to be Shiny on top. A variant seed always grows at least that variant.</p>
          <div className="seed-list compact">
            {SEEDS.filter((x) => !x.only && x.tier <= 3).slice(0, 40).map((x) => {
              const c = SEED_TOKEN_COST(x.tier) * (seedSure ? TRADE_MUT_PRICE : 1);
              return (
                <div key={x.id} className="seed-row">
                  <SeedIcon seed={x.id} size={22} />
                  <span className="grow small">{x.name}</span>
                  <button className="btn sm" disabled={s.x.tokens < c} onClick={() => {
                    const got = buySeed(x.id, seedSure);
                    if (!got) return;
                    sfx.coin();
                    const { mut, v } = got;
                    const vName = v ? (v === 4 ? "Shiny" : v > 4 ? `Shiny ${VARIANTS[v & 3].name}` : VARIANTS[v].name) : "";
                    if (v || mut >= 0) {
                      const what = [vName, mut >= 0 ? MUTATIONS[mut].name : ""].filter(Boolean).join(" ");
                      store.toast({ kind: "variant", title: `${what} seed!`, body: `${x.name}. Plant it in the Lab to grow a ${what} crystal.`, tier: Math.max(mut >= 0 ? MUTATIONS[mut].tier : 0, (v & 3) + (v >= 4 ? 1 : 0)) });
                    }
                  }}>{c}</button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <div className="card-head"><h3>Buy a missing crystal</h3>
          <select className="input auto" value={mineral ?? ""} onChange={(e) => setMineral(e.target.value === "" ? null : +e.target.value)}>
            <option value="">Choose a mineral you know</option>
            {known.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </div>
        {mineral === null ? <p className="small muted">Pick a mineral to see every crystal of it you're still missing, and what each costs. Prices: {TIERS.map((t, i) => `${t.name} ${TOKEN_OUT[i]}`).join(", ")}.</p> : (
          <>
          <label className="row gap-s small" style={{ margin: "0 0 10px" }}>
            <input type="checkbox" checked={sure} onChange={(e) => setSure(e.target.checked)} />
            <span><b>Guarantee a mutation</b> <span className="muted">· costs {TRADE_MUT_PRICE}× tokens. Otherwise each crystal has a {Math.round(TRADE_MUT_CHANCE * 100)}% chance to arrive mutated.</span></span>
          </label>
          <div className="pick-grid">
            {Array.from({ length: PER_MINERAL }, (_, k) => mineral * PER_MINERAL + k).filter((id) => !s.own[id]).slice(0, 200).map((id) => {
              const price = tokenPrice(id) * (sure ? TRADE_MUT_PRICE : 1);
              return (
                <button key={id} className="pick" disabled={s.x.tokens < price} onClick={() => {
                  const mut = buyWithTokens(id, sure);
                  if (mut === null) return;
                  sfx.coin();
                  store.toast(mut >= 0 ? { kind: "variant", title: `It arrived mutated: ${MUTATIONS[mut].name}!`, body: crystal(id).name, tier: MUTATIONS[mut].tier } : { kind: "good", title: "Bought", body: crystal(id).name });
                }}>
                  <Thumb id={id} size={64} dim />
                  <span className="small">{crystal(id).habit.name}, {crystal(id).tint.name}</span>
                  <span className="small muted row gap-s"><TierBadge tier={crystal(id).tier} /> {price}{sure ? " · mutated" : ""}</span>
                </button>
              );
            })}
          </div>
          </>
        )}
      </div>
    </>
  );
}
