// The Market: caches to open, boosts to use, the daily Wandering Trader, and the old Exchange (leads).
import { POTIONS, ensurePot, potionPrice } from "../game/potions";
import { buyPotion } from "../game/potionActions";
import { Ico, Glyph } from "./icons";
import { useEffect, useState } from "react";
import { CODEX_BY_ID, TIERS, VARIANTS } from "../gen/catalog";
import { BOOSTS, CRATES, CRATE_PRICE, CRATE_RANK, ITEM_BY_ID, rankOf } from "../game/defs";
import { activateBoost, buyCrate, buyOffer, openCrate, traderOffers, type Loot } from "../game/features";
import { dayKey } from "../game/economy";
import { useGame } from "../game/store";
import { Exchange } from "./Screens";
import { Modal, Portrait, Seg, VariantTag, countdown, fmt, useNow } from "./common";
import { samplePlanet } from "./Atlas";
import { getPlanet } from "../gen/universe";
import { sfx } from "./sfx";
import { COLLECTORS, SEEDS } from "../gen/collect";
import { AUCTION_MS, collectorRequests, currentBlock, fulfil, lotsFor, npcBidAt, placeBid, settleAuctions } from "../game/collect";

function Collectors() {
  const s = useGame();
  const [msg, setMsg] = useState<string | null>(null);
  const reqs = collectorRequests(s);
  return (
    <>
      <p className="muted lead">Three collectors visit each day. Each wants something specific and pays in Stardust, seeds and sometimes card frames. New requests arrive at midnight.</p>
      {msg && <div className="banner warn" onClick={() => setMsg(null)}>{msg}</div>}
      <div className="collector-list">
        {reqs.map((q, i) => {
          const c = COLLECTORS[q.collector];
          const done = s.col.collectors.done.includes(i);
          const can = !done && !!q.need(s);
          return (
            <div key={i} className={`collector ${done ? "done" : ""}`}>
              <span className="col-face"><Ico i={`col:${c.id}`} size={40} /></span>
              <div className="grow">
                <b>{c.name}</b>
                <div className="muted small">{c.blurb}</div>
                <div className="col-want">Wants: <b>{q.text}</b></div>
                <div className="muted small">Pays ✦ {fmt(q.reward.dust)} · a {["Common", "Uncommon", "Rare", "Epic", "Legendary", "Mythic"][q.reward.seedRarity]}+ seed{q.reward.frame ? ` · ${q.reward.frame} card frame` : ""}</div>
              </div>
              <button className="btn primary" disabled={!can} onClick={() => { const e = fulfil(i); if (e) setMsg(e); else sfx.coin(); }}>{done ? "Done" : can ? "Hand over" : "Not yet"}</button>
            </div>
          );
        })}
      </div>
    </>
  );
}

function Auctions() {
  const s = useGame();
  const now = useNow(1000);
  const [msg, setMsg] = useState<string | null>(null);
  const [bid, setBid] = useState<Record<number, string>>({});
  useEffect(() => { settleAuctions(); }, [currentBlock(now)]);
  const block = currentBlock(now);
  const lots = lotsFor(s, block);
  const end = (block + 1) * AUCTION_MS;
  return (
    <>
      <p className="muted lead">A new auction opens every two hours with three lots. Rival bidders raise their offers as the clock runs down. Your Stardust is held while you bid and refunded if you lose. Ends in <b className="text">{countdown(end - now)}</b>.</p>
      {msg && <div className="banner warn" onClick={() => setMsg(null)}>{msg}</div>}
      <div className="lot-grid">
        {lots.map((lot) => {
          const npc = npcBidAt(lot, block, now);
          const mine = s.col.auction.block === block ? s.col.auction.bids[lot.i] ?? 0 : 0;
          const leading = mine >= npc && mine > 0;
          const min = Math.max(Math.round(npc * 1.1), mine + 1);
          return (
            <div key={lot.i} className={`lot ${leading ? "leading" : mine ? "outbid" : ""}`}>
              <div className="lot-icon"><Ico i={lot.icon} size={40} /></div>
              <b>{lot.label}</b>
              <div className="lot-bids">
                <span>Top rival bid<b>✦ {fmt(npc)}</b></span>
                <span>Your bid<b>{mine ? `✦ ${fmt(mine)}` : "–"}</b></span>
              </div>
              <div className={`lot-state ${leading ? "ok" : mine ? "bad" : ""}`}>{leading ? "You're winning, for now" : mine ? "Outbid" : "No bid yet"}</div>
              <div className="row gap-s">
                <input className="input sm num" type="number" placeholder={String(min)} value={bid[lot.i] ?? ""} onChange={(e) => setBid({ ...bid, [lot.i]: e.target.value })} />
                <button className="btn primary sm" onClick={() => { const e = placeBid(lot.i, Number(bid[lot.i] || min)); if (e) setMsg(e); else { sfx.coin(); setBid({ ...bid, [lot.i]: "" }); } }}>Bid</button>
              </div>
            </div>
          );
        })}
      </div>
      <p className="muted small">Won {s.col.auctionsWon} auction{s.col.auctionsWon === 1 ? "" : "s"} so far. Seeds on offer here include rare ones like the {SEEDS[44].name}.</p>
    </>
  );
}

type Tab = "caches" | "boosts" | "potions" | "trader" | "collectors" | "auctions" | "leads";

export function Market({ huntFor, onGoto, initial }: { huntFor: string | null; onGoto: (g: number, s: number) => void; initial?: string }) {
  const s = useGame();
  const [tab, setTab] = useState<Tab>((initial as Tab) ?? (huntFor ? "leads" : "caches"));
  useEffect(() => {
    if (initial) setTab(initial as Tab);
  }, [initial]);
  const crates = CRATES.reduce((a, c) => a + (s.items[c.id] ?? 0), 0);
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <div className="eyebrow">Spend Stardust and fragments</div>
          <h1>Market</h1>
        </div>
        <Seg value={tab} onChange={setTab} options={[{ id: "caches", label: `Caches${crates ? ` · ${crates}` : ""}` }, { id: "boosts", label: "Boosts" }, { id: "potions", label: "Potions" }, { id: "trader", label: "Trader" }, { id: "collectors", label: "Collectors" }, { id: "auctions", label: "Auctions" }, { id: "leads", label: "Leads" }]} />
      </div>
      {tab === "caches" && <Caches />}
      {tab === "boosts" && <Boosts />}
      {tab === "potions" && <PotionShop />}
      {tab === "trader" && <Trader />}
      {tab === "collectors" && <Collectors />}
      {tab === "auctions" && <Auctions />}
      {tab === "leads" && <Exchange huntFor={huntFor} onGoto={onGoto} />}
    </div>
  );
}

function Caches() {
  const s = useGame();
  const rank = rankOf(s.xp).rank;
  const [opening, setOpening] = useState<{ id: string; loot: Loot[] } | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const open = (id: string) => {
    const loot = openCrate(id);
    if (loot) setOpening({ id, loot });
  };
  return (
    <>
      <p className="muted lead">Caches hold boosts, Shine Shards, fragments, Stardust and copies of planets you've already found, with much better odds of Silver, Gold, Rainbow and Shiny than scanning. You earn them from rank-ups, sets, daily rewards and contracts, or buy them here.</p>
      {msg && <div className="banner warn" onClick={() => setMsg(null)}>{msg}</div>}
      <div className="crate-grid">
        {CRATES.map((c) => {
          const have = s.items[c.id] ?? 0;
          const locked = rank < CRATE_RANK[c.id];
          return (
            <div key={c.id} className={`crate-card ${locked && !have ? "locked" : ""}`} style={{ ["--c" as string]: c.color }}>
              <div className="crate-icon"><Ico i={c.icon} size={40} /></div>
              <div className="crate-name">{c.name}</div>
              <div className="muted small">{c.blurb}</div>
              <div className="crate-have">You have <b>{have}</b></div>
              <div className="row gap wrap center">
                <button className="btn primary" disabled={!have} onClick={() => open(c.id)}>Open{have > 1 ? ` (${have})` : ""}</button>
                <button className="btn" disabled={locked || s.stardust < CRATE_PRICE[c.id]} onClick={() => { const e = buyCrate(c.id); if (e) setMsg(e); else sfx.coin(); }}>
                  {locked ? `🔒 Rank ${CRATE_RANK[c.id]}` : `Buy · ✦ ${fmt(CRATE_PRICE[c.id])}`}
                </button>
              </div>
            </div>
          );
        })}
      </div>
      {opening && <CrateOpen id={opening.id} loot={opening.loot} onAgain={(s.items[opening.id] ?? 0) > 0 ? () => open(opening.id) : undefined} onClose={() => setOpening(null)} />}
    </>
  );
}

function CrateOpen({ id, loot, onClose, onAgain }: { id: string; loot: Loot[]; onClose: () => void; onAgain?: () => void }) {
  const s = useGame();
  const [stage, setStage] = useState(0); // 0 shaking, then n cards revealed
  const def = ITEM_BY_ID[id];
  useEffect(() => {
    setStage(0);
    sfx.crateShake();
    const ts: number[] = [];
    ts.push(window.setTimeout(() => sfx.crateShake(), 350));
    ts.push(window.setTimeout(() => { setStage(1); sfx.crateOpen(Math.max(...loot.map((l) => l.tier))); }, 900));
    loot.forEach((l, i) => ts.push(window.setTimeout(() => { setStage(2 + i); if (l.kind === "copy" && l.variant) sfx.variant(l.variant); else sfx.reveal(l.tier); }, 1200 + i * 420)));
    return () => ts.forEach(clearTimeout);
  }, [loot]);
  return (
    <Modal onClose={onClose} title={<><Ico i={def.icon} size={20} /> {def.name}</>} className="crate-modal" wide>
      <div className={`crate-stage ${stage === 0 ? "shake" : "open"}`} style={{ ["--c" as string]: def.color }}>
        {stage === 0 ? <div className="crate-big"><Ico i={def.icon} size={96} /></div> : (
          <div className="loot-row">
            {loot.map((l, i) => {
              const shown = stage >= 2 + i;
              const spec = l.cid ? s.specimens[l.cid] : null;
              const planet = l.cid ? (spec ? getPlanet(s.seed, spec.pid) : samplePlanet(CODEX_BY_ID[l.cid])) : null;
              const v = l.variant ?? 0;
              return (
                <div key={i} className={`loot ${shown ? "shown" : ""} t${l.tier} ${v ? `vm${v & 3}` : ""} ${v >= 4 ? "shiny" : ""}`} style={{ ["--c" as string]: v ? VARIANTS[v].color : TIERS[Math.min(5, l.tier)].color }}>
                  <div className="loot-back">?</div>
                  <div className="loot-front">
                    {planet ? <Portrait planet={planet} size={88} variant={v} /> : <div className="loot-icon"><Ico i={l.icon} size={44} /></div>}
                    <div className="loot-label">{l.label}</div>
                    {v > 0 && <VariantTag v={v} small />}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      <div className="row gap center">
        {onAgain && stage >= 1 + loot.length && <button className="btn primary" onClick={onAgain}>Open another ({s.items[id] ?? 0})</button>}
        <button className="btn" onClick={onClose}>Done</button>
      </div>
    </Modal>
  );
}

function Boosts() {
  const s = useGame();
  return (
    <>
      <p className="muted lead">Boosts last a number of scans (a probe volley counts as one). Several can run at once, and using the same boost again adds to its length.</p>
      <div className="boost-grid">
        {BOOSTS.map((b) => {
          const have = s.items[b.id] ?? 0;
          const active = s.boosts[b.id] ?? 0;
          return (
            <div key={b.id} className={`boost-card ${active ? "active" : ""}`} style={{ ["--c" as string]: b.color }}>
              <div className="bc-i"><Ico i={b.icon} size={30} /></div>
              <div className="grow">
                <div className="bc-n">{b.name} {active > 0 && <span className="pill sm">{active} scans left</span>}</div>
                <div className="muted small">{b.blurb}</div>
              </div>
              <div className="bc-side">
                <b>×{have}</b>
                <button className="btn primary sm" disabled={!have} onClick={() => activateBoost(b.id)}>Use</button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function Trader() {
  const s = useGame();
  const now = useNow(1000);
  const rank = rankOf(s.xp).rank;
  const [msg, setMsg] = useState<string | null>(null);
  if (rank < 2) return <div className="trader-locked"><div className="tl-i"><Glyph name="bag" size={44} /></div><h3>The Wandering Trader arrives at Charter Rank 2</h3><p className="muted">You're rank {rank}. Scan systems and find new entries to earn XP.</p></div>;
  const offers = traderOffers(s);
  const bought = s.trader.day === dayKey() ? s.trader.bought : [];
  const t = new Date();
  const tomorrow = new Date(t.getFullYear(), t.getMonth(), t.getDate() + 1).getTime();
  return (
    <>
      <div className="trader-head">
        <div className="tl-i"><Glyph name="bag" size={44} /></div>
        <div className="grow">
          <h3>The Wandering Trader</h3>
          <p className="muted small">“Seven deals a day, one of each. Silver and Gold copies of worlds you know, fresh from the far side of the universe.” New stock in {countdown(tomorrow - now)}.</p>
        </div>
      </div>
      {msg && <div className="banner warn" onClick={() => setMsg(null)}>{msg}</div>}
      <div className="offer-grid">
        {offers.map((o) => {
          const sold = bought.includes(o.i);
          const planet = o.cid ? (s.specimens[o.cid] ? getPlanet(s.seed, s.specimens[o.cid].pid) : samplePlanet(CODEX_BY_ID[o.cid])) : null;
          return (
            <div key={o.i} className={`offer ${sold ? "sold" : ""} ${o.variant ? `vm${o.variant & 3}` : ""}`} style={{ ["--c" as string]: TIERS[Math.min(5, o.tier)].color }}>
              <div className="offer-art">{planet ? <Portrait planet={planet} size={80} variant={o.variant ?? 0} /> : <span className="offer-i"><Ico i={o.icon} size={44} /></span>}</div>
              <div className="offer-l">{o.label}</div>
              {o.kind === "item" && o.item && <div className="muted small">{ITEM_BY_ID[o.item].blurb}</div>}
              {o.kind === "copy" && <div className="muted small">A copy for your vault{s.vars[o.cid!] && (s.vars[o.cid!] & (1 << o.variant!)) ? "" : " · new variant for you!"}</div>}
              <button className="btn primary sm" disabled={sold || s.stardust < o.price} onClick={() => { const e = buyOffer(o.i); if (e) setMsg(e); else sfx.coin(); }}>{sold ? "Sold" : `✦ ${fmt(o.price)}`}</button>
            </div>
          );
        })}
      </div>
    </>
  );
}

function PotionShop() {
  const s = useGame();
  const p = ensurePot(s);
  const [msg, setMsg] = useState<string | null>(null);
  return (
    <>
      <p className="muted lead">The apothecary sells Minor potions. Greater and Supreme ones can only be brewed, in the Workshop's Potion Lab.</p>
      {msg && <div className="banner warn" onClick={() => setMsg(null)}>{msg}</div>}
      <div className="boost-grid">
        {POTIONS.map((d) => (
          <div key={d.id} className={`boost-card ${p.active[d.id] ? "active" : ""}`} style={{ ["--c" as string]: d.color }}>
            <div className="bc-i"><Ico i={`pot:${d.id}:0`} size={36} /></div>
            <div className="grow">
              <div className="bc-n">Minor {d.name}</div>
              <div className="muted small">{d.id === "elixir" ? "×1.25 to all luck and potion effects" : `×1.5 ${d.effect.toLowerCase()}`} for 10 min</div>
            </div>
            <div className="bc-side">
              <b>×{p.inv[`${d.id}:0`] ?? 0}</b>
              <button className="btn primary sm" disabled={s.stardust < potionPrice(d.id)} onClick={() => { const e = buyPotion(d.id); if (e) setMsg(e); else sfx.coin(); }}>✦ {fmt(potionPrice(d.id))}</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
