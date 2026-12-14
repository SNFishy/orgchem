// The Inventory: copies, mutated specimens, gems, potions, seeds and items, each with search, sorting and grouping.
import { useEffect, useMemo, useState } from "react";
import { TIERS, VARIANTS, crystal } from "../gen/catalog";
import { ITEMS, ITEM_BY_ID } from "../game/defs";
import { CUTS, GRADES, MUTATIONS, SEEDS } from "../game/extras-data";
import { FORMS_PER, gemValue, seedsHeld, sellGem, sellGems, specialSeeds } from "../game/extras";
import { FUSE_NEED, crackGeode, derived, fuse, isLocked, isSpecLocked, meltMany, meltSpares, meltValue, setLock, setSpecLock, store, useBoost, useGame, type Loot } from "../game/store";
import type { MutSpec } from "../game/types";
import { useUI, useHist } from "../App";
import { Empty, Modal, Seg, Thumb, TierBadge, VariantTag, VirtualGrid, carats, dur, fmt } from "./common";
import { CardTags, GemLabel, SeedFormTag, SeedIcon } from "./xcommon";
import { sfx } from "./sfx";
import { Shard, Icon, MutIcon } from "./icons";
import { ActivePotions, OddsNow, PotionShelf } from "./Potions";
import { GROUP_LABEL, GroupSelect, Grouped, SavedViews, SortSelect, sectionOf, type GroupBy, type Section } from "./Sorting";

type ITab = "crystals" | "mutated" | "gems" | "potions" | "seeds" | "items";
const ITABS: ITab[] = ["crystals", "mutated", "gems", "potions", "seeds", "items"];

/** The Inventory: everything you hold, in one place. */
export function Vault({ initial }: { initial?: string }) {
  const s = useGame();
  const d = derived(s);
  const [tab, setTab] = useHist<ITab>("inv.tab", ITABS.includes(initial as ITab) ? (initial as ITab) : "crystals");
  useEffect(() => { if (ITABS.includes(initial as ITab)) setTab(initial as ITab); }, [initial]); // eslint-disable-line react-hooks/exhaustive-deps
  const potions = Object.entries(s.items).filter(([k, n]) => k.startsWith("p_") && n > 0).reduce((a, [, n]) => a + n, 0);
  const items = Object.entries(s.items).filter(([k, n]) => !k.startsWith("p_") && n > 0 && ITEM_BY_ID[k]).reduce((a, [, n]) => a + n, 0);
  const seeds = Object.values(s.x.seeds).reduce((a, b) => a + b, 0);
  return (
    <div className="page">
      <div className="mine-hero inv-hero" style={{ ["--mc" as string]: "#c9a86a" }}>
        <span className="inv-emblem"><Icon name="cart" size={30} /></span>
        <div className="grow" style={{ minWidth: 0 }}>
          <div className="label" style={{ marginBottom: 2 }}>Inventory</div>
          <h1 style={{ margin: 0 }}>{fmt(d.copies + s.x.mutSpecs.length + s.x.gems.length + potions + seeds + items)} things held</h1>
          <p className="muted small" style={{ margin: "2px 0 0" }}>Your Codex records what you've found, so using things here never takes anything out of it.</p>
        </div>
      </div>
      <div className="inv-tiles">
        {([
          ["crystals", "Crystals", d.copies, "cluster", "#8fb8ff"],
          ["mutated", "Mutated", s.x.mutSpecs.length, "mutation", "#c9a8ff"],
          ["gems", "Gems", s.x.gems.length, "gem", "#6fe0c8"],
          ["potions", "Potions", potions, "potion", "#ff9fc8"],
          ["seeds", "Seeds", seeds, "seed", "#a5d86a"],
          ["items", "Items", items, "token", "#ffc070"],
        ] as [ITab, string, number, string, string][]).map(([id, name, n, icon, c]) => (
          <button key={id} className={`inv-tile ${tab === id ? "on" : ""}`} style={{ ["--tc" as string]: c }} onClick={() => setTab(id)} aria-pressed={tab === id}>
            <span className="inv-tile-i"><Icon name={icon as "gem"} size={18} /></span>
            <span className="inv-tile-t"><b>{fmt(n)}</b><small>{name}</small></span>
          </button>
        ))}
      </div>
      {tab === "crystals" && <CopiesTab />}
      {tab === "mutated" && <MutatedTab />}
      {tab === "gems" && <GemsTab />}
      {tab === "potions" && <PotionsTab />}
      {tab === "seeds" && <SeedsTab />}
      {tab === "items" && <ItemsTab />}
    </div>
  );
}

const words = (q: string) => q.toLowerCase().split(/\s+/).filter(Boolean);
const matches = (name: string, w: string[]) => { const n = name.toLowerCase(); return w.every((x) => n.includes(x)); };

type CopySort = "rarity" | "count" | "value" | "name" | "newest";
function CopiesTab() {
  const s = useGame();
  const ui = useUI();
  const d = derived(s);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | "variants" | "shiny" | "fuse" | "spare" | "locked">("all");
  const [selecting, setSelecting] = useState(false);
  const [sel, setSel] = useState<Set<string>>(new Set());
  const [bulkMelt, setBulkMelt] = useState(false);
  const [sort, setSort] = useState<CopySort>("rarity");
  const [group, setGroup] = useState<GroupBy>("variant");
  const [confirmMelt, setConfirmMelt] = useState(false);
  const rows = useMemo(() => {
    const w = words(q);
    const out: { id: number; v: number; n: number }[] = [];
    for (const k in s.inv) {
      const id = +k;
      if (w.length && !matches(crystal(id).name, w)) continue;
      s.inv[id].forEach((n, v) => {
        if (!n) return;
        if (filter === "fuse" && (n < FUSE_NEED || (v & 3) === 3)) return;
        if (filter === "variants" && (v & 3) === 0) return;
        if (filter === "shiny" && v < 4) return;
        if (filter === "spare" && (v !== 0 || n < 2)) return;
        if (filter === "locked" && !isLocked(s, id, v)) return;
        out.push({ id, v, n });
      });
    }
    const val = (r: { id: number; v: number; n: number }) => meltValue(s, r.id, r.v) * r.n;
    if (sort === "rarity") out.sort((a, b) => b.v - a.v || crystal(b.id).points - crystal(a.id).points || b.n - a.n);
    else if (sort === "count") out.sort((a, b) => b.n - a.n || a.id - b.id);
    else if (sort === "value") out.sort((a, b) => val(b) - val(a));
    else if (sort === "name") out.sort((a, b) => crystal(a.id).name.localeCompare(crystal(b.id).name) || a.v - b.v);
    else out.sort((a, b) => (s.x.first[b.id] ?? 0) - (s.x.first[a.id] ?? 0));
    return out;
  }, [store.rev, filter, sort, q]);
  const fusable = useMemo(() => {
    let n = 0;
    for (const k in s.inv) s.inv[+k].forEach((c, v) => { if ((v & 3) < 3 && !isLocked(s, +k, v)) n += Math.floor(c / FUSE_NEED); });
    return n;
  }, [store.rev]);
  const spare = useMemo(() => {
    let n = 0, val = 0;
    for (const k in s.inv) {
      const extra = isLocked(s, +k, 0) ? 0 : s.inv[+k][0] - 1;
      if (extra > 0) { n += extra; val += meltValue(s, +k, 0) * extra; }
    }
    return { n, val };
  }, [store.rev]);
  const key = (r: { id: number; v: number }) => `${r.id}:${r.v}`;
  const picked = rows.filter((r) => sel.has(key(r)));
  const toggle = (r: { id: number; v: number }) => { const n = new Set(sel); if (n.has(key(r))) n.delete(key(r)); else n.add(key(r)); setSel(n); };
  const pickedMelt = picked.filter((r) => !isLocked(s, r.id, r.v));
  const meltVal = pickedMelt.reduce((a, r) => a + meltValue(s, r.id, r.v) * r.n, 0);
  const pickedFuse = picked.filter((r) => !isLocked(s, r.id, r.v) && (r.v & 3) < 3 && r.n >= FUSE_NEED);
  const stopSel = () => { setSelecting(false); setSel(new Set()); };
  const fuseAll = () => {
    let done = 0;
    for (const k in s.inv) {
      const id = +k;
      for (let v = 0; v < 8; v++) {
        if ((v & 3) === 3 || isLocked(s, id, v)) continue;
        const times = Math.floor((s.inv[id]?.[v] ?? 0) / FUSE_NEED);
        if (times && fuse(id, v, times)) done += times;
      }
    }
    if (done) sfx.fuse();
  };
  const card = (r: { id: number; v: number; n: number }) => {
    const c = crystal(r.id);
    const lk = isLocked(s, r.id, r.v);
    const can = r.n >= FUSE_NEED && (r.v & 3) < 3 && !lk;
    const on = selecting && sel.has(key(r));
    return (
      <div className={`ccard tiered ${on ? "picked" : ""}`} style={{ ["--tc" as string]: TIERS[c.tier].color }} onClick={() => (selecting ? toggle(r) : ui.inspect(r.id, r.v))}>
        <span className="cc-count">{lk && <Icon name="lock" size={11} />}×{r.n}</span>
        {selecting && <span className={`cc-check ${on ? "on" : ""}`}>{on && <Icon name="check" size={12} />}</span>}
        <Thumb id={r.id} variant={r.v} salt={s.best[r.id]?.[2] ?? 1} size={120} />
        <span className="cc-name">{c.name}</span>
        <CardTags id={r.id} v={r.v} />
        <span className="cc-meta">
          <TierBadge tier={c.tier} />
          {can && !selecting && <button className="btn sm" style={{ padding: "2px 8px" }} onClick={(e) => { e.stopPropagation(); if (fuse(r.id, r.v)) sfx.fuse(); }}>Fuse to {VARIANTS[r.v + 1].name}</button>}
        </span>
      </div>
    );
  };
  return (
    <>
      <div className="inv-vars">
        {([["Silver", d.variantsOwned[1] + d.variantsOwned[5], VARIANTS[1].color], ["Gold", d.variantsOwned[2] + d.variantsOwned[6], VARIANTS[2].color], ["Rainbow", d.variantsOwned[3] + d.variantsOwned[7], VARIANTS[3].color], ["Shiny", d.shiny, VARIANTS[4].color]] as [string, number, string][]).map(([n, v, c]) => (
          <span key={n} className="inv-var" style={{ ["--tc" as string]: c }}><i /><b>{fmt(v)}</b> {n}</span>
        ))}
      </div>
      {s.x.mutSpecs.length > 0 && (
        <div className="inv-note">
          <MutIcon mut={s.x.mutSpecs[s.x.mutSpecs.length - 1][3]} size={18} />
          <span className="grow small">You have <b>{fmt(s.x.mutSpecs.length)} mutated crystal{s.x.mutSpecs.length === 1 ? "" : "s"}</b>. They're kept separately so you can't melt them by mistake.</span>
          <button className="btn sm" onClick={() => ui.nav("vault", "mutated")}>Show mutated</button>
        </div>
      )}
      <div className="inv-sum">
        <span>Fuse {FUSE_NEED} copies into the next variant. Keeps {s.settings.keepCopies} normal copies of each, then melts the rest (change in Settings).</span>
      </div>
      <div className="inv-bar">
        <input className="input sm grow-in" placeholder="Search copies" value={q} onChange={(e) => setQ(e.target.value)} />
        <SortSelect value={sort} onChange={setSort} options={[["rarity", "Rarest first"], ["count", "Most copies"], ["value", "Melt value"], ["name", "Name"], ["newest", "Newest found"]]} />
        <GroupSelect value={group} onChange={setGroup} options={["none", "variant", "rarity", "family", "mineral", "colour", "shape"]} />
        <SavedViews where="inv" state={{ q, filter, sort, group }} apply={(v) => { setQ((v.q as string) ?? ""); setFilter((v.filter as "all") ?? "all"); setSort((v.sort as CopySort) ?? "rarity"); setGroup((v.group as GroupBy) ?? "variant"); }} />
        <button className={`btn sm ${selecting ? "on" : ""}`} onClick={() => (selecting ? stopSel() : setSelecting(true))}>{selecting ? "Done selecting" : "Select"}</button>
      </div>
      <div className="row between wrap gap" style={{ marginBottom: 14 }}>
        <div className="tabs-scroll inv-filter" style={{ marginBottom: 0 }}>
          <Seg value={filter} onChange={setFilter} options={[{ id: "all", label: "All" }, { id: "variants", label: "Silver and up" }, { id: "shiny", label: "Shiny" }, { id: "spare", label: "Spares" }, { id: "fuse", label: `Ready to fuse${fusable ? ` (${fusable})` : ""}` }, { id: "locked", label: "Locked" }]} />
        </div>
        <div className="row gap-s wrap">
          <button className="btn sm" disabled={!fusable} onClick={fuseAll}>Fuse everything ({fusable})</button>
          <button className="btn sm" disabled={!spare.n} onClick={() => setConfirmMelt(true)}>Melt spares ({fmt(spare.n)})</button>
        </div>
      </div>
      {rows.length === 0 ? <Empty title="Nothing here" body={q || filter !== "all" ? "Try another search or filter." : "Copies of the crystals you forge collect here."} /> : group === "none" ? (
        <VirtualGrid items={rows} minCol={150} rowH={252} render={card} />
      ) : (
        <Grouped items={rows} sectionFor={(r) => sectionOf(group, r.id, r.v)} render={card} extra={(l) => <span className="small muted">{fmt(l.reduce((a, r) => a + r.n, 0))} copies</span>} />
      )}
      {selecting && (
        <div className="bulk-bar">
          <span className="grow"><b>{picked.length}</b> selected</span>
          <button className="btn sm ghost" onClick={() => setSel(new Set(rows.slice(0, 2000).map(key)))}>All shown</button>
          <button className="btn sm ghost" disabled={!picked.length} onClick={() => setSel(new Set())}>None</button>
          <button className="btn sm" disabled={!picked.length} onClick={() => { picked.forEach((r) => setLock(r.id, r.v, true)); }}><Icon name="lock" size={12} /> Lock</button>
          <button className="btn sm" disabled={!picked.length} onClick={() => { picked.forEach((r) => setLock(r.id, r.v, false)); }}>Unlock</button>
          <button className="btn sm" disabled={!pickedFuse.length} onClick={() => { let n = 0; for (const r of pickedFuse) if (fuse(r.id, r.v, Math.floor(r.n / FUSE_NEED))) n++; if (n) sfx.fuse(); setSel(new Set()); }}>Fuse</button>
          <button className="btn sm" disabled={!pickedMelt.length} onClick={() => setBulkMelt(true)}>Melt</button>
        </div>
      )}
      {bulkMelt && (
        <Modal onClose={() => setBulkMelt(false)} title={`Melt ${fmt(pickedMelt.reduce((a, r) => a + r.n, 0))} copies?`}>
          <p style={{ marginTop: 0 }}>Every copy in the {pickedMelt.length} selected stack{pickedMelt.length === 1 ? "" : "s"} melts into about <b className="gold"><Shard size={11} /> {fmt(meltVal)}</b> shards.{picked.length > pickedMelt.length ? ` ${picked.length - pickedMelt.length} locked stack${picked.length - pickedMelt.length === 1 ? " is" : "s are"} left alone.` : ""} Your Codex doesn't change.</p>
          <div className="row gap" style={{ justifyContent: "flex-end" }}>
            <button className="btn" onClick={() => setBulkMelt(false)}>Cancel</button>
            <button className="btn primary" onClick={() => { const r = meltMany(pickedMelt.map((x) => [x.id, x.v, x.n])); sfx.coin(); store.toast({ kind: "good", title: `Melted ${fmt(r.n)} copies`, body: `+${fmt(r.shards)} shards` }); setBulkMelt(false); setSel(new Set()); }}>Melt them</button>
          </div>
        </Modal>
      )}
      {confirmMelt && (
        <Modal onClose={() => setConfirmMelt(false)} title="Melt spare copies?">
          <p style={{ marginTop: 0 }}>This keeps one normal copy of every crystal, and every locked one, and melts the other {fmt(spare.n)} into about <b className="gold"><Shard size={11} /> {fmt(spare.val)}</b> shards. Variants are never melted. Your Codex doesn't change.</p>
          <p className="small muted">Spare normal copies are what you fuse into Silver and brew potions from, so you may want to do those first.</p>
          <div className="row gap" style={{ justifyContent: "flex-end" }}>
            <button className="btn" onClick={() => setConfirmMelt(false)}>Cancel</button>
            <button className="btn primary" onClick={() => { const r = meltSpares(1); sfx.coin(); store.toast({ kind: "good", title: `Melted ${fmt(r.n)} copies`, body: `+${fmt(r.shards)} shards` }); setConfirmMelt(false); }}>Melt them</button>
          </div>
        </Modal>
      )}
    </>
  );
}

function MutatedTab() {
  const s = useGame();
  const ui = useUI();
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"newest" | "mutation" | "rarity" | "carats" | "clarity">("newest");
  const [group, setGroup] = useState<GroupBy | "mutation">("mutation");
  const list = useMemo(() => {
    const w = words(q);
    const out = s.x.mutSpecs.filter((sp) => !w.length || matches(`${MUTATIONS[sp[3]].name} ${crystal(sp[1]).name}`, w));
    if (sort === "newest") out.sort((a, b) => b[0] - a[0]);
    else if (sort === "mutation") out.sort((a, b) => MUTATIONS[b[3]].tier - MUTATIONS[a[3]].tier || a[3] - b[3]);
    else if (sort === "rarity") out.sort((a, b) => crystal(b[1]).points - crystal(a[1]).points || (b[2] & 3) - (a[2] & 3));
    else if (sort === "carats") out.sort((a, b) => b[5] - a[5]);
    else out.sort((a, b) => b[4] - a[4]);
    return out;
  }, [store.rev, q, sort]);
  const [selecting, setSelecting] = useState(false);
  const [sel, setSel] = useState<Set<MutSpec>>(new Set());
  const toggle = (sp: MutSpec) => { const n = new Set(sel); if (n.has(sp)) n.delete(sp); else n.add(sp); setSel(n); };
  const card = (sp: MutSpec) => (
    <div className={`ccard ${selecting && sel.has(sp) ? "picked" : ""}`} onClick={() => (selecting ? toggle(sp) : ui.inspect(sp[1], sp[2]))}>
      {isSpecLocked(s, sp) && <span className="cc-count"><Icon name="lock" size={11} /></span>}
      {selecting && <span className={`cc-check ${sel.has(sp) ? "on" : ""}`}>{sel.has(sp) && <Icon name="check" size={12} />}</span>}
      <Thumb id={sp[1]} variant={sp[2]} mut={sp[3]} salt={sp[6]} size={120} />
      <span className="cc-name">{crystal(sp[1]).name}</span>
      <CardTags id={sp[1]} v={sp[2]} mut={sp[3]} />
      <span className="cc-meta"><TierBadge tier={crystal(sp[1]).tier} /><span className="small muted">{carats(sp[5])}</span></span>
    </div>
  );
  const sectionFor = (sp: MutSpec): Section => {
    if (group === "mutation") { const m = MUTATIONS[sp[3]]; return { key: -m.tier * 1000 + m.id, label: m.name, color: m.color, icon: <MutIcon mut={m.id} size={15} /> }; }
    return sectionOf(group, sp[1], sp[2]);
  };
  if (!s.x.mutSpecs.length) return <Empty title="No mutated specimens yet" body="Mutations turn up now and then when you forge, grow seeds or break boulders. Each one is kept here as its own specimen." />;
  return (
    <>
      <div className="inv-bar">
        <input className="input sm grow-in" placeholder="Search mutations or crystals" value={q} onChange={(e) => setQ(e.target.value)} />
        <SortSelect value={sort} onChange={setSort} options={[["newest", "Newest"], ["mutation", "Rarest mutation"], ["rarity", "Rarest crystal"], ["carats", "Biggest"], ["clarity", "Clearest"]]} />
        <select className="input sm auto" value={group} onChange={(e) => setGroup(e.target.value as GroupBy)} aria-label="Group by">
          <option value="mutation">Group: Mutation</option>
          {(["none", "rarity", "variant", "family", "colour", "shape"] as GroupBy[]).map((g) => <option key={g} value={g}>{g === "none" ? "No groups" : `Group: ${GROUP_LABEL[g]}`}</option>)}
        </select>
        <button className={`btn sm ${selecting ? "on" : ""}`} onClick={() => { setSelecting(!selecting); setSel(new Set()); }}>{selecting ? "Done selecting" : "Select"}</button>
      </div>
      {list.length === 0 ? <Empty title="Nothing matches" body="Try another search." /> : group === "none" ? <VirtualGrid items={list} minCol={150} rowH={252} render={card} /> : <Grouped items={list} sectionFor={sectionFor} render={card} />}
      {selecting && (
        <div className="bulk-bar">
          <span className="grow"><b>{sel.size}</b> selected</span>
          <button className="btn sm ghost" onClick={() => setSel(new Set(list.slice(0, 2000)))}>All shown</button>
          <button className="btn sm" disabled={!sel.size} onClick={() => sel.forEach((sp) => setSpecLock(sp, true))}><Icon name="lock" size={12} /> Lock</button>
          <button className="btn sm" disabled={!sel.size} onClick={() => sel.forEach((sp) => setSpecLock(sp, false))}>Unlock</button>
        </div>
      )}
    </>
  );
}

function GemsTab() {
  const s = useGame();
  const ui = useUI();
  const [sort, setSort] = useState<"newest" | "value" | "carats" | "grade">("value");
  const [group, setGroup] = useState<"none" | "cut" | "grade" | "rarity">("cut");
  const [selecting, setSelecting] = useState(false);
  const [sel, setSel] = useState<Set<number>>(new Set());
  const gems = useMemo(() => {
    const out = s.x.gems.map((g, i) => ({ g, i, val: gemValue(s, g) }));
    if (sort === "newest") out.sort((a, b) => b.g[0] - a.g[0]);
    else if (sort === "value") out.sort((a, b) => b.val - a.val);
    else if (sort === "carats") out.sort((a, b) => b.g[5] - a.g[5]);
    else out.sort((a, b) => b.g[4] - a.g[4] || b.val - a.val);
    return out;
  }, [store.rev, sort]);
  const total = gems.reduce((a, x) => a + x.val, 0);
  const selVal = gems.filter((x) => sel.has(x.i)).reduce((a, x) => a + x.val, 0);
  const card = ({ g, i, val }: (typeof gems)[number]) => (
    <div className={`ccard ${selecting && sel.has(i) ? "picked" : ""}`} onClick={() => { if (!selecting) return ui.inspect(g[1], g[2]); const n = new Set(sel); if (n.has(i)) n.delete(i); else n.add(i); setSel(n); }}>
      {selecting && <span className={`cc-check ${sel.has(i) ? "on" : ""}`}>{sel.has(i) && <Icon name="check" size={12} />}</span>}
      {g[2] > 0 && <span className="cc-corner"><VariantTag v={g[2]} /></span>}
      <Thumb id={g[1]} variant={g[2]} mut={g[6]} cut={g[3]} salt={g[7]} size={120} />
      <span className="cc-name">{crystal(g[1]).name}</span>
      <span className="cc-meta"><GemLabel cut={g[3]} grade={g[4]} /></span>
      {!selecting && <button className="btn sm" onClick={(e) => { e.stopPropagation(); const v = sellGem(i); if (v) { sfx.coin(); store.toast({ kind: "good", title: "Sold", body: `+${fmt(v)} shards` }); } }}>Sell <Shard size={10} /> {fmt(val)}</button>}
    </div>
  );
  if (!gems.length) return <Empty title="No gems yet" body={<>Cut crystals into gems in the Lab. <button className="link" onClick={() => ui.nav("lab", "cutting")}>Open the cutting bench</button></>} />;
  return (
    <>
      <div className="inv-sum"><span><b>{fmt(gems.length)}</b> gems</span><span>worth about <b><Shard size={11} /> {fmt(total)}</b></span><button className="link small" onClick={() => ui.nav("lab", "cutting")}>Cut more in the Lab</button></div>
      <div className="inv-bar">
        <SortSelect value={sort} onChange={setSort} options={[["value", "Most valuable"], ["newest", "Newest"], ["carats", "Biggest"], ["grade", "Best grade"]]} />
        <SortSelect value={group} onChange={setGroup} options={[["cut", "Group: Cut"], ["grade", "Group: Grade"], ["rarity", "Group: Rarity"], ["none", "No groups"]]} />
        <button className={`btn sm ${selecting ? "on" : ""}`} onClick={() => { setSelecting(!selecting); setSel(new Set()); }}>{selecting ? "Done selecting" : "Select"}</button>
      </div>
      {selecting && (
        <div className="bulk-bar">
          <span className="grow"><b>{sel.size}</b> selected · <Shard size={10} /> {fmt(selVal)}</span>
          <button className="btn sm ghost" onClick={() => setSel(new Set(gems.map((x) => x.i)))}>All</button>
          <button className="btn sm primary" disabled={!sel.size} onClick={() => { const v = sellGems([...sel]); if (v) { sfx.coin(); store.toast({ kind: "good", title: `Sold ${sel.size} gems`, body: `+${fmt(v)} shards` }); } setSel(new Set()); }}>Sell selected</button>
        </div>
      )}
      {group === "none" ? <VirtualGrid items={gems} minCol={150} rowH={260} render={card} /> : (
        <Grouped items={gems} render={card} sectionFor={({ g }) => group === "cut" ? { key: g[3], label: CUTS[g[3]].name } : group === "grade" ? { key: -g[4], label: GRADES[g[4]] } : sectionOf("rarity", g[1])}
          extra={(l) => <span className="small muted"><Shard size={10} /> {fmt(l.reduce((a, x) => a + x.val, 0))}</span>} />
      )}
    </>
  );
}

function PotionsTab() {
  const ui = useUI();
  return (
    <div className="grid2">
      <div className="card" style={{ marginBottom: 0 }}>
        <div className="card-head"><h3>Your potions</h3><button className="btn sm" onClick={() => ui.nav("lab", "potions")}>Brew in the Lab</button></div>
        <PotionShelf />
      </div>
      <div className="col gap">
        <div className="card" style={{ marginBottom: 0 }}>
          <div className="card-head"><h3>Working now</h3></div>
          <ActivePotions empty="Nothing working. Drink a potion and it boosts every forge until it runs out." />
        </div>
        <div className="card" style={{ marginBottom: 0 }}>
          <div className="card-head"><h3>Odds per crystal</h3><span className="small muted">with every boost counted</span></div>
          <OddsNow />
        </div>
      </div>
    </div>
  );
}

function SeedsTab() {
  const s = useGame();
  const ui = useUI();
  const [sort, setSort] = useState<"tier" | "count" | "name" | "grow">("tier");
  const [group, setGroup] = useState<"kind" | "none">("kind");
  const owned = SEEDS.filter((x) => seedsHeld(s, x.id) > 0);
  const list = [...owned].sort((a, b) =>
    sort === "tier" ? b.tier - a.tier || a.id - b.id : sort === "count" ? seedsHeld(s, b.id) - seedsHeld(s, a.id) : sort === "name" ? a.name.localeCompare(b.name) : a.grow - b.grow);
  const free = s.x.chambers.filter((c) => !c).length;
  const KIND: Record<string, [number, string]> = { family: [0, "Mineral seeds"], trace: [1, "Colour seeds"], habit: [2, "Shape seeds"], fusion: [3, "Fusion seeds"], special: [4, "Special seeds"] };
  const card = (x: (typeof SEEDS)[number]) => (
    <div className="item-card">
      <span className="ic-big"><SeedIcon seed={x.id} size={34} /></span>
      <div className="grow" style={{ minWidth: 0 }}>
        <div className="row between gap-s"><b className="ellipsis">{x.name}</b><span className="pill">×{seedsHeld(s, x.id)}</span></div>
        {specialSeeds(s, x.id).length > 0 && <div className="row gap-s wrap" style={{ margin: "3px 0" }}>{specialSeeds(s, x.id).slice(0, 8).map((f) => <SeedFormTag key={`${f.mut}:${f.v}`} v={f.v} mut={f.mut} n={f.n} />)}{specialSeeds(s, x.id).length > 8 && <span className="small faint">+{specialSeeds(s, x.id).length - 8} more</span>}</div>}
        <div className="small muted">{dur(x.grow * 60_000)} to grow · <span style={{ color: TIERS[Math.min(5, x.tier)].color }}>{TIERS[Math.min(5, x.tier)].name}</span> · {s.x.sf[x.id]?.length ?? 0} / {FORMS_PER} forms</div>
        <div className="small muted">{x.blurb}</div>
        <button className="btn sm" style={{ marginTop: 8 }} onClick={() => ui.nav("lab", "chamber")}>Plant in the Lab</button>
      </div>
    </div>
  );
  if (!owned.length) return <Empty title="No seeds in your bag" body="Seeds come from boulders, expeditions, customers, geodes and the Market. Grow them in the Lab's growth chamber." />;
  return (
    <>
      <div className="inv-sum"><span><b>{fmt(owned.reduce((a, x) => a + seedsHeld(s, x.id), 0))}</b> seeds of <b>{owned.length}</b> kinds</span><span>{free ? `${free} growth chamber${free === 1 ? "" : "s"} free` : "Every growth chamber is busy"}</span></div>
      <div className="inv-bar">
        <SortSelect value={sort} onChange={setSort} options={[["tier", "Rarest first"], ["count", "Most held"], ["grow", "Quickest to grow"], ["name", "Name"]]} />
        <SortSelect value={group} onChange={setGroup} options={[["kind", "Group: Kind"], ["none", "No groups"]]} />
      </div>
      {group === "none" ? <div className="seed-inv">{list.map((x) => <div key={x.id}>{card(x)}</div>)}</div> : (
        <Grouped items={list} minCol={260} render={card} sectionFor={(x) => ({ key: KIND[x.kind]?.[0] ?? 9, label: KIND[x.kind]?.[1] ?? "Other seeds" })} />
      )}
    </>
  );
}

function ItemsTab() {
  const s = useGame();
  const ui = useUI();
  const [loot, setLoot] = useState<{ id: string; items: Loot[] } | null>(null);
  const crack = (id: string) => { const l = crackGeode(id); if (l) { sfx.crack(id === "g_royal" ? 4 : id === "g_fine" ? 2 : 1); setLoot({ id, items: l }); } };
  const groups: [string, string, typeof ITEMS][] = [
    ["Geodes", "Crack them open for crystals, ore, items and potions.", ITEMS.filter((i) => i.kind === "geode")],
    ["Boosts", "Each lasts for a number of forges, or 30 minutes for Overdrive Oil.", ITEMS.filter((i) => i.kind === "boost")],
    ["Tools", "Used from the Forge or a crystal's page.", ITEMS.filter((i) => i.kind === "tool")],
  ];
  const where: Record<string, [string, () => void]> = {
    t_mould: ["Use in the Forge", () => ui.nav("forge")],
    t_lens: ["Use in the Forge", () => ui.nav("forge")],
    t_radar: ["Open the Radar", () => ui.nav("forge", "radar")],
    t_star: ["Use on a crystal's page", () => ui.nav("vault", "crystals")],
  };
  const any = groups.some(([, , l]) => l.some((i) => s.items[i.id] > 0));
  return (
    <>
      {!any && <Empty title="No items right now" body="Geodes, boosts and tools come from ranks, commissions, customers, the Market and lucky taps in the Mine." />}
      {groups.map(([title, note, list]) => {
        const held = list.filter((i) => s.items[i.id] > 0);
        if (!held.length) return null;
        return (
          <div key={title} className="card">
            <div className="card-head"><h3>{title}</h3><span className="small muted">{note}</span></div>
            <div className="item-grid">
              {held.map((i) => (
                <div key={i.id} className="item-card">
                  <span className="ic-big" style={{ color: i.color }}><Icon name={i.icon} size={30} /></span>
                  <div className="grow" style={{ minWidth: 0 }}>
                    <div className="row between gap-s"><b className="ellipsis">{i.name}</b><span className="pill">×{s.items[i.id]}</span></div>
                    <div className="small muted">{i.blurb}</div>
                    {i.kind === "geode" && <button className="btn sm primary" style={{ marginTop: 8 }} onClick={() => crack(i.id)}>Crack one</button>}
                    {i.kind === "boost" && <button className="btn sm" style={{ marginTop: 8 }} onClick={() => useBoost(i.id)}>{s.boosts[i.id] && i.id !== "b_drill" ? `Use (${s.boosts[i.id]} forges left)` : "Use"}</button>}
                    {where[i.id] && <button className="btn sm" style={{ marginTop: 8 }} onClick={where[i.id][1]}>{where[i.id][0]}</button>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
      {loot && <LootModal geode={loot.id} items={loot.items} onClose={() => setLoot(null)} onAgain={() => crack(loot.id)} />}
    </>
  );
}

export function LootModal({ geode, items, onClose, onAgain }: { geode: string; items: Loot[]; onClose: () => void; onAgain: () => void }) {
  const s = useGame();
  const ui = useUI();
  return (
    <Modal onClose={onClose} title={`${ITEM_BY_ID[geode].name} cracked open`} wide>
      <div className="loot">
        {items.map((l, i) => (
          <div key={i} className="loot-item" style={{ animationDelay: `${i * 110}ms`, cursor: l.kind === "crystal" ? "pointer" : "default" }} onClick={() => l.kind === "crystal" && ui.inspect(l.id!, l.variant)}>
            {l.kind === "crystal" ? <Thumb id={l.id!} variant={l.variant} size={110} /> : <span className="big" style={{ color: l.color }}><Icon name={l.icon} size={56} /></span>}
            <b className="small">{l.kind === "crystal" ? l.label : `${fmt(l.amount)} ${l.label}`}</b>
            <span className="row gap-s">{l.kind === "crystal" && <TierBadge tier={crystal(l.id!).tier} />}{l.variant ? <VariantTag v={l.variant} /> : null}{l.isNew && <span className="new-tag">New</span>}</span>
          </div>
        ))}
      </div>
      <div className="row gap" style={{ justifyContent: "flex-end", marginTop: 16 }}>
        <button className="btn" onClick={onClose}>Done</button>
        {(s.items[geode] ?? 0) > 0 && <button className="btn primary" onClick={onAgain}>Crack another ({s.items[geode]})</button>}
      </div>
    </Modal>
  );
}
