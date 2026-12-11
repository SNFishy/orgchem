import { useHist } from "../App";
import { useState } from "react";
import { ITEM_BY_ID, GEODE_PRICE, GEODE_RANK, marketOffers, fmtK, rankOf } from "../game/defs";
import { buyGeode, buyOffer, crackGeode, dayKey, store, useGame, type Loot } from "../game/store";
import { Seg, countdown, fmt, useNow } from "./common";
import { Customers, TradingPost } from "./Trade";
import { LootModal } from "./Vault";
import { sfx } from "./sfx";
import { Shard, Icon, SeedGlyph } from "./icons";

export function Market({ initial }: { initial?: string }) {
  const s = useGame();
  const [tab, setTab] = useHist<"shop" | "customers" | "trading">("market.tab", (initial as "shop") ?? "shop");
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Market</h1>
          <p>Buy geodes and supplies, serve customers, and trade spare copies for crystals you're missing.</p>
        </div>
      </div>
      <div className="tabs-scroll">
        <Seg value={tab} onChange={setTab} options={[{ id: "shop", label: "Shop" }, { id: "customers", label: `Customers${s.x.orders.length ? ` (${s.x.orders.length})` : ""}` }, { id: "trading", label: "Trading post" }]} />
      </div>
      {tab === "shop" && <Shop />}
      {tab === "customers" && <Customers />}
      {tab === "trading" && <TradingPost />}
    </div>
  );
}

function Shop() {
  const s = useGame();
  const now = useNow(1000);
  const today = dayKey();
  const offers = marketOffers(today, s.layers, s.seed);
  const bought = s.market.day === today ? s.market.bought : [];
  const rank = rankOf(s.xp).rank;
  const [loot, setLoot] = useState<{ id: string; items: Loot[] } | null>(null);
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);
  const buyCrack = (id: string) => {
    const e = buyGeode(id);
    if (e) { sfx.error(); store.toast({ kind: "warn", title: "Can't buy", body: e }); return; }
    const l = crackGeode(id);
    if (l) { sfx.crack(id === "g_royal" ? 4 : id === "g_fine" ? 2 : 1); setLoot({ id, items: l }); }
  };
  return (
    <>
      <h3>Geodes</h3>
      <div className="geodes" style={{ marginBottom: 26 }}>
        {(["g_rough", "g_fine", "g_royal"] as const).map((g) => {
          const it = ITEM_BY_ID[g];
          const locked = rank < GEODE_RANK[g];
          return (
            <div key={g} className="geode-card">
              <div className="row gap">
                <span className="geode-icon" style={{ background: it.color }} />
                <div className="grow"><b>{it.name}</b><div className="small muted">{it.blurb}</div></div>
              </div>
              <div className="row gap-s">
                <button className="btn primary grow" disabled={locked || s.shards < GEODE_PRICE[g]} onClick={() => buyCrack(g)}>{locked ? `Rank ${GEODE_RANK[g]}` : <>Buy and crack <span className="cost"><Shard size={11} /> {fmtK(GEODE_PRICE[g])}</span></>}</button>
                <button className="btn" disabled={locked || s.shards < GEODE_PRICE[g]} onClick={() => { const e = buyGeode(g); if (!e) { sfx.coin(); store.toast({ kind: "good", title: `Bought a ${it.name}`, body: "It's in your Inventory" }); } }} title="Keep it for later">Keep</button>
              </div>
              {(s.items[g] ?? 0) > 0 && <div className="small muted">You have {s.items[g]} in your Inventory.</div>}
            </div>
          );
        })}
      </div>
      <div className="row between wrap" style={{ marginBottom: 12 }}>
        <h3 style={{ margin: 0 }}>Today's trader</h3>
        <span className="small muted">New stock in {countdown(midnight.getTime() - now)}</span>
      </div>
      <div className="offers">
        {offers.map((o, i) => {
          const sold = bought.includes(i);
          return (
            <div key={i} className={`offer ${sold ? "sold" : ""}`}>
              <div className="row gap">
                <span className="oi" style={{ color: o.color }}>{o.give.seed !== undefined ? <SeedGlyph seed={o.give.seed} size={26} /> : <Icon name={o.icon} size={24} />}</span>
                <div className="grow"><b>{o.label}</b><div className="small muted">{o.blurb}</div></div>
              </div>
              <button className="btn" disabled={sold || s.shards < o.price} onClick={() => { const e = buyOffer(i); if (e) store.toast({ kind: "warn", title: "Can't buy", body: e }); else sfx.coin(); }}>{sold ? "Sold" : <>Buy <span className="cost"><Shard size={11} /> {fmt(o.price)}</span></>}</button>
            </div>
          );
        })}
      </div>
      {loot && <LootModal geode={loot.id} items={loot.items} onClose={() => setLoot(null)} onAgain={() => { const l = crackGeode(loot.id); if (l) { sfx.crack(1); setLoot({ id: loot.id, items: l }); } }} />}
    </>
  );
}
