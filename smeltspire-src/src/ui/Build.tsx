import { useState } from "react";
import { ALL_ITEMS, ITEM, SHOP, SOURCE_NAME, type ItemDef, type Kind, type Source } from "../game/items";
import { store } from "../game/store";
import { fmt, money, pow10 } from "../game/num";
import { useGame, useUI } from "./hooks";
import { setUI } from "./uiState";
import { Chips, ItemIcon, ItemMeta } from "./common";
import { sfx } from "./sfx";

type Filter = "all" | Kind;
const FILTERS: [Filter, string][] = [["all", "All"], ["dropper", "Droppers"], ["upgrader", "Upgraders"], ["furnace", "Furnaces"], ["conveyor", "Belts"]];

export function BuildPanel() {
  const g = useGame();
  const ui = useUI();
  const [sub, setSub] = useState<"shop" | "inv">("shop");
  const [filter, setFilter] = useState<Filter>("all");
  const [showLocked, setShowLocked] = useState(false);
  const life = g.save.life;
  const pick = (id: string) => { setUI({ tool: { kind: "place", id }, selected: null, moving: null }); sfx("click"); };
  const shop = SHOP.filter((d) => filter === "all" || d.kind === filter);
  const unlocked = shop.filter((d) => (d.lifeReq ?? 0) <= life);
  const nextLocked = shop.filter((d) => (d.lifeReq ?? 0) > life).slice(0, showLocked ? 999 : 3);
  const invIds = Object.keys(g.save.inv).filter((id) => ITEM[id] && g.save.inv[id] > 0 && (filter === "all" || ITEM[id].kind === filter));
  const bySource = new Map<Source, string[]>();
  for (const id of invIds) { const s = ITEM[id].source; bySource.set(s, [...(bySource.get(s) ?? []), id]); }
  const invCount = Object.values(g.save.inv).reduce((a, b) => a + b, 0);
  return (
    <div className="panel-body">
      <div className="row gap">
        <Chips value={sub} options={[["shop", "Shop"], ["inv", `Inventory (${invCount})`]]} onChange={setSub} />
      </div>
      <Chips value={filter} options={FILTERS} onChange={setFilter} />
      {sub === "shop" ? (
        <div className="list">
          {unlocked.map((d) => <ShopRow key={d.id} d={d} active={ui.tool.kind === "place" && ui.tool.id === d.id} onPick={() => pick(d.id)} />)}
          {nextLocked.map((d) => (
            <div key={d.id} className="item-row locked">
              <ItemIcon id={d.id} size={36} />
              <div className="grow"><div className="name">{d.name}</div><div className="desc">Unlocks at life {d.lifeReq}</div></div>
              <div className="cost">{money(store.shopCost(d))}</div>
            </div>
          ))}
          <button className="link" onClick={() => setShowLocked(!showLocked)}>{showLocked ? "Hide locked items" : "Show all locked items"}</button>
        </div>
      ) : (
        <div className="list">
          {invIds.length === 0 && <p className="muted">Nothing in storage. Rebirth rewards, pods, crafts and layer shops add items here.</p>}
          {[...bySource.entries()].map(([src, ids]) => (
            <div key={src}>
              <h4 className="group">{SOURCE_NAME[src]}</h4>
              {ids.sort((a, b) => ITEM[b].rarity - ITEM[a].rarity).map((id) => {
                const d = ITEM[id];
                return (
                  <div key={id} className={"item-row" + (ui.tool.kind === "place" && ui.tool.id === id ? " active" : "")} onClick={() => pick(id)}>
                    <ItemIcon id={id} size={36} />
                    <div className="grow"><div className="name">{d.name} <span className="count">×{g.save.inv[id]}</span></div><ItemMeta d={d} /><div className="desc">{d.desc}</div></div>
                    <button className="ghost small" onClick={(e) => { e.stopPropagation(); setUI({ previewId: id }); }}>Info</button>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ShopRow({ d, active, onPick }: { d: ItemDef; active: boolean; onPick: () => void }) {
  const g = useGame();
  const cost = g.shopCost(d);
  const can = g.cash.gte(cost);
  const owned = g.owned(d.id);
  return (
    <div className={"item-row" + (active ? " active" : "")} onClick={onPick}>
      <ItemIcon id={d.id} size={36} />
      <div className="grow">
        <div className="name">{d.name} {owned ? <span className="count">×{owned}</span> : null}</div>
        <div className="desc">{d.desc}</div>
      </div>
      <div className="col right">
        <div className={"cost" + (can ? "" : " dim")}>{cost === 0 ? "Free" : money(cost)}</div>
        <div className="row gap-s">
          <button className="small" disabled={!can} onClick={(e) => { e.stopPropagation(); if (g.buy(d.id)) sfx("buy"); }}>Buy</button>
          <button className="ghost small" onClick={(e) => { e.stopPropagation(); setUI({ previewId: d.id }); }}>Info</button>
        </div>
      </div>
    </div>
  );
}

/** Pop-up card with the 3D preview and every stat about one item type. */
export function ItemInfo({ id }: { id: string }) {
  const g = useGame();
  const d = ITEM[id];
  if (!d) return null;
  const st = g.save.items[id];
  const placed = g.save.placed.filter((p) => p.id === id).length;
  return (
    <div className="modal-back" onClick={() => setUI({ previewId: null })}>
      <div className="modal item-info" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={() => setUI({ previewId: null })}>×</button>
        <div className="row gap">
          <Preview id={id} />
          <div className="grow">
            <h2>{d.name}</h2>
            <ItemMeta d={d} />
            <p>{d.desc}</p>
            <table className="kv">
              <tbody>
                {d.drop && <tr><td>Ore value</td><td>{fmt(d.drop.value)} every {d.drop.every}s ({fmt(d.drop.value / d.drop.every)}/s)</td></tr>}
                {d.mult !== undefined && !d.rewind && <tr><td>Multiplier</td><td>×{fmt(d.mult)}</td></tr>}
                {d.tagGive && <tr><td>Adds tag</td><td>{d.tagGive}</td></tr>}
                {d.tagNeed && <tr><td>Combo</td><td>×{d.tagBonus} with {d.tagNeed}</td></tr>}
                {d.sell !== undefined && <tr><td>Sell multiplier</td><td>×{fmt(d.sell)}</td></tr>}
                {d.speed !== undefined && <tr><td>Belt speed</td><td>{d.speed} tiles/s</td></tr>}
                {d.cost !== undefined && <tr><td>Shop price</td><td>{money(g.shopCost(d))}{d.lifeReq ? ` · life ${d.lifeReq}+` : ""}</td></tr>}
                {d.source === "reborn" && <tr><td>Drops from</td><td>Rebirths at life {d.lifeReq}+</td></tr>}
                {d.pp && <tr><td>Price</td><td>{d.pp} Prestige Points</td></tr>}
                {d.shards && <tr><td>Price</td><td>{d.shards} Ascension Shards</td></tr>}
                {d.karma && <tr><td>Price</td><td>{d.karma} Karma</td></tr>}
                <tr><td>Owned</td><td>{g.owned(id)} ({placed} placed)</td></tr>
                {st && <>
                  <tr><td>Got / bought</td><td>{st.got} / {st.bought}</td></tr>
                  {d.kind === "dropper" && <tr><td>Ore dropped</td><td>{st.dropped.toLocaleString()}</td></tr>}
                  {d.kind === "upgrader" && <tr><td>Ore upgraded</td><td>{st.ups.toLocaleString()}</td></tr>}
                  {d.kind === "furnace" && <tr><td>Ore sold</td><td>{st.sold.toLocaleString()}</td></tr>}
                  {st.earnedLog > -999 && <tr><td>{d.kind === "dropper" ? "Cash from its ore" : "Cash through it"}</td><td>${fmtLog(st.earnedLog)}</td></tr>}
                  <tr><td>Most placed at once</td><td>{st.maxPlaced}</td></tr>
                </>}
                {g.save.discovered[id] && <tr><td>First found</td><td>{new Date(g.save.discovered[id]).toLocaleString()}</td></tr>}
              </tbody>
            </table>
            <div className="row gap">
              {(g.save.inv[id] ?? 0) > 0 || d.source === "shop" ? <button onClick={() => { setUI({ tool: { kind: "place", id }, previewId: null }); }}>Place</button> : null}
              {d.source === "shop" && (g.save.inv[id] ?? 0) > 0 && <button className="ghost" onClick={() => g.sellItem(id)}>Sell one back (50%)</button>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
import { ItemPreview3D } from "../render/ItemPreview3D";
const Preview = ({ id }: { id: string }) => <ItemPreview3D id={id} size={180} />;
export function fmtLog(l: number) { return l <= -999 ? "0" : fmt(pow10(l)); }
export const COLLECTION_TOTAL = ALL_ITEMS.length;
