import { useState } from "react";
import { ALL_ITEMS, ITEM, RARITY, SHOP, SOURCE_NAME, kindLabel, type ItemDef, type Kind, type Source } from "../game/items";
import { store } from "../game/store";
import { fmt, int, money, pow10 } from "../game/num";
import { useGame, useUI } from "./hooks";
import { setUI } from "./uiState";
import { Chips, ItemMeta, Kv, Seg, Thumb, Empty } from "./common";
import { Icon, KIND_ICON } from "./icons";
import { sfx } from "./sfx";

type Filter = "all" | Kind;
const FILTERS: [Filter, string][] = [["all", "All"], ["dropper", "Droppers"], ["upgrader", "Upgraders"], ["furnace", "Furnaces"], ["conveyor", "Belts"]];

/** The build menu docked beside the factory: the shop and your storage. */
export function BuildPanel() {
  const g = useGame();
  const ui = useUI();
  const [sub, setSub] = useState<"shop" | "inv">("shop");
  const [filter, setFilter] = useState<Filter>("all");
  const [showLocked, setShowLocked] = useState(false);
  const life = g.save.life;
  const pick = (id: string) => { setUI({ tool: { kind: "place", id }, selected: null, moving: null }); sfx("click"); if (window.innerWidth <= 820) setUI({ dock: false }); };
  const shop = SHOP.filter((d) => filter === "all" || d.kind === filter);
  const unlocked = shop.filter((d) => (d.lifeReq ?? 0) <= life);
  const locked = shop.filter((d) => (d.lifeReq ?? 0) > life);
  const nextLocked = locked.slice(0, showLocked ? 999 : 3);
  const invIds = Object.keys(g.save.inv).filter((id) => ITEM[id] && g.save.inv[id] > 0 && (filter === "all" || ITEM[id].kind === filter));
  const bySource = new Map<Source, string[]>();
  for (const id of invIds) { const s = ITEM[id].source; bySource.set(s, [...(bySource.get(s) ?? []), id]); }
  const invCount = Object.values(g.save.inv).reduce((a, b) => a + b, 0);
  const placing = (id: string) => ui.tool.kind === "place" && ui.tool.id === id;
  return (
    <div className="build">
      <div className="build-head">
        <div className="row between">
          <Seg value={sub} options={[["shop", <><Icon name="shop" size={14} /> Shop</>], ["inv", <><Icon name="bag" size={14} /> Storage <span className="seg-n">{invCount}</span></>]]} onChange={setSub} />
          <span className="small muted">{g.save.placed.length} placed</span>
        </div>
        <Chips value={filter} options={FILTERS} onChange={setFilter} />
      </div>
      <div className="build-list">
        {sub === "shop" ? <>
          {unlocked.map((d) => <ShopRow key={d.id} d={d} active={placing(d.id)} onPick={() => pick(d.id)} />)}
          {nextLocked.length > 0 && <div className="label" style={{ marginTop: 10 }}>Coming up</div>}
          {nextLocked.map((d) => (
            <div key={d.id} className="shop-row locked">
              <Thumb id={d.id} size={42} dim />
              <div className="grow"><div className="sr-name">{d.name}</div><div className="sr-desc"><Icon name="lock" size={11} /> Unlocks at life {d.lifeReq}</div></div>
              <div className="sr-cost dim">{money(store.shopCost(d))}</div>
            </div>
          ))}
          {locked.length > 3 && <button className="link-btn" onClick={() => setShowLocked(!showLocked)}>{showLocked ? "Show fewer" : `Show all ${locked.length} locked`}</button>}
        </> : <>
          {invIds.length === 0 && <Empty title="Storage is empty">Rebirth rewards, supply pods, crafts and layer shops put machines here.</Empty>}
          {[...bySource.entries()].map(([src, ids]) => (
            <div key={src}>
              <div className="label" style={{ marginTop: 6 }}>{SOURCE_NAME[src]}</div>
              {ids.sort((a, b) => ITEM[b].rarity - ITEM[a].rarity).map((id) => {
                const d = ITEM[id];
                return (
                  <div key={id} className={"shop-row" + (placing(id) ? " active" : "")} onClick={() => pick(id)} style={{ ["--c" as string]: RARITY[d.rarity].color }}>
                    <Thumb id={id} size={42} />
                    <div className="grow"><div className="sr-name">{d.name} <span className="sr-n">×{g.save.inv[id]}</span></div><div className="sr-desc">{d.desc}</div></div>
                    <button className="icon-btn" title="Details" onClick={(e) => { e.stopPropagation(); setUI({ previewId: id }); }}><Icon name="info" size={16} /></button>
                  </div>
                );
              })}
            </div>
          ))}
        </>}
      </div>
    </div>
  );
}

function ShopRow({ d, active, onPick }: { d: ItemDef; active: boolean; onPick: () => void }) {
  const g = useGame();
  const cost = g.shopCost(d);
  const can = g.cash.gte(cost);
  const owned = g.owned(d.id);
  return (
    <div className={"shop-row" + (active ? " active" : "")} onClick={onPick}>
      <Thumb id={d.id} size={42} />
      <div className="grow">
        <div className="sr-name"><Icon name={KIND_ICON[d.kind]} size={12} className="faint" /> {d.name} {owned ? <span className="sr-n">×{owned}</span> : null}</div>
        <div className="sr-desc">{d.desc}</div>
      </div>
      <div className="sr-right">
        <div className={"sr-cost" + (can ? "" : " dim")}>{cost === 0 ? "Free" : money(cost)}</div>
        <div className="row gap-s">
          <button className="btn sm" disabled={!can} onClick={(e) => { e.stopPropagation(); if (g.buy(d.id)) sfx("buy"); }}>Buy</button>
          <button className="icon-btn sm" title="Details" onClick={(e) => { e.stopPropagation(); setUI({ previewId: d.id }); }}><Icon name="info" size={15} /></button>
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
  const close = () => setUI({ previewId: null });
  const rows: [string, string][] = [];
  if (d.drop) rows.push(["Ore value", `${fmt(d.drop.value)} every ${d.drop.every}s (${fmt(d.drop.value / d.drop.every)}/s)`]);
  if (d.mult !== undefined && !d.rewind) rows.push(["Multiplier", "×" + fmt(d.mult)]);
  if (d.rewind) rows.push(["Effect", "Resets the ore's upgrade history once"]);
  if (d.tagGive) rows.push(["Adds tag", d.tagGive]);
  if (d.tagNeed) rows.push(["Combo", `×${d.tagBonus} with ${d.tagNeed}`]);
  if (d.sell !== undefined) rows.push(["Sell multiplier", "×" + fmt(d.sell)]);
  if (d.speed !== undefined) rows.push(["Belt speed", `${d.speed} tiles/s`]);
  if (d.cost !== undefined) rows.push(["Shop price", money(g.shopCost(d)) + (d.lifeReq ? ` · life ${d.lifeReq}+` : "")]);
  if (d.source === "reborn") rows.push(["Drops from", `Rebirths at life ${d.lifeReq}+`]);
  if (d.pp) rows.push(["Price", `${d.pp} Prestige Points`]);
  if (d.shards) rows.push(["Price", `${d.shards} Ascension Shards`]);
  if (d.karma) rows.push(["Price", `${d.karma} Karma`]);
  rows.push(["Owned", `${g.owned(id)} (${placed} placed)`]);
  if (st) {
    rows.push(["Got / bought", `${st.got} / ${st.bought}`]);
    if (d.kind === "dropper") rows.push(["Ore dropped", int(st.dropped)]);
    if (d.kind === "upgrader") rows.push(["Ore upgraded", int(st.ups)]);
    if (d.kind === "furnace") rows.push(["Ore sold", int(st.sold)]);
    if (st.earnedLog > -999) rows.push([d.kind === "dropper" ? "Cash from its ore" : "Cash through it", "$" + fmtLog(st.earnedLog)]);
    rows.push(["Most placed at once", String(st.maxPlaced)]);
  }
  if (g.save.discovered[id]) rows.push(["First found", new Date(g.save.discovered[id]).toLocaleString()]);
  return (
    <div className="modal-back" onClick={close}>
      <div className="modal wide-ish" onClick={(e) => e.stopPropagation()} style={{ ["--mc" as string]: RARITY[d.rarity].color }}>
        <div className="modal-head"><span className="modal-title row gap-s"><Icon name={KIND_ICON[d.kind]} size={15} /> {kindLabel[d.kind]}</span><button className="icon-btn" aria-label="Close" onClick={close}><Icon name="close" size={16} /></button></div>
        <div className="modal-body">
          <div className="info-grid">
            <div className="viewer"><Preview id={id} /></div>
            <div className="col gap">
              <div><h2>{d.name}</h2><ItemMeta d={d} /></div>
              <p className="muted" style={{ margin: 0 }}>{d.desc}</p>
              <Kv rows={rows} />
              <div className="row gap-s wrap">
                {(g.save.inv[id] ?? 0) > 0 || d.source === "shop" ? <button className="btn primary" onClick={() => setUI({ tool: { kind: "place", id }, previewId: null, tab: "factory" })}>Place</button> : null}
                {d.source === "shop" && <button className="btn" disabled={!g.cash.gte(g.shopCost(d))} onClick={() => { if (g.buy(id)) sfx("buy"); }}>Buy one</button>}
                {d.source === "shop" && (g.save.inv[id] ?? 0) > 0 && <button className="btn ghost" onClick={() => g.sellItem(id)}>Sell one back (50%)</button>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
import { ItemPreview3D } from "../render/ItemPreview3D";
const Preview = ({ id }: { id: string }) => <ItemPreview3D id={id} size={220} />;
export function fmtLog(l: number) { return l <= -999 ? "0" : fmt(pow10(l)); }
export const COLLECTION_TOTAL = ALL_ITEMS.length;
