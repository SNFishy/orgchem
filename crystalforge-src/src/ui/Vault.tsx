// The Inventory: copies, mutated specimens, gems, potions, seeds and items, each with search, sorting and grouping.
import { useMemo, useState } from "react";
import { TIERS, VARIANTS, crystal } from "../gen/catalog";
import { ITEMS, ITEM_BY_ID } from "../game/defs";
import { CUTS, GRADES, MUTATIONS, SEEDS } from "../game/extras-data";
import { FORMS_PER, gemValue, sellGem } from "../game/extras";
import { FUSE_NEED, crackGeode, derived, fuse, meltSpares, meltValue, store, useBoost, useGame, type Loot } from "../game/store";
import type { MutSpec } from "../game/types";
import { useUI, useHist } from "../App";
import { Empty, Modal, Seg, Thumb, TierBadge, VariantTag, VirtualGrid, carats, dur, fmt } from "./common";
import { GemLabel, MutTag, SeedIcon } from "./xcommon";
import { sfx } from "./sfx";
import { Shard, Icon, MutIcon } from "./icons";
import { ActivePotions, OddsNow, PotionShelf } from "./Potions";
import { GROUP_LABEL, GroupSelect, Grouped, SortSelect, sectionOf, type GroupBy, type Section } from "./Sorting";

type ITab = "crystals" | "mutated" | "gems" | "potions" | "seeds" | "items";
const ITABS: ITab[] = ["crystals", "mutated", "gems", "potions", "seeds", "items"];

/** The Inventory: everything you hold, in one place. */
export function Vault({ initial }: { initial?: string }) {
  const s = useGame();
  const d = derived(s);
  const [tab, setTab] = useHist<ITab>("inv.tab", ITABS.includes(initial as ITab) ? (initial as ITab) : "crystals");
  const potions = Object.entries(s.items).filter(([k, n]) => k.startsWith("p_") && n > 0).reduce((a, [, n]) => a + n, 0);
  const items = Object.entries(s.items).filter(([k, n]) => !k.startsWith("p_") && n > 0 && ITEM_BY_ID[k]).reduce((a, [, n]) => a + n, 0);
  const seeds = Object.values(s.x.seeds).reduce((a, b) => a + b, 0);
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Inventory</h1>
          <p>Everything you hold: copies, mutated specimens, gems, potions, seeds and items. Your Codex records what you've found, so using things here never takes anything out of it.</p>
        </div>
      </div>
      <div className="tabs-scroll inv-tabs">
        <Seg value={tab} onChange={setTab} options={[
          { id: "crystals", label: `Crystals ${fmt(d.copies)}` },
          { id: "mutated", label: `Mutated ${fmt(s.x.mutSpecs.length)}` },
          { id: "gems", label: `Gems ${fmt(s.x.gems.length)}` },
          { id: "potions", label: `Potions ${fmt(potions)}` },
          { id: "seeds", label: `Seeds ${fmt(seeds)}` },
          { id: "items", label: `Items ${fmt(items)}` },
        ]} />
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
  const [filter, setFilter] = useState<"all" | "variants" | "shiny" | "fuse" | "spare">("all");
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
    for (const k in s.inv) s.inv[+k].forEach((c, v) => { if ((v & 3) < 3) n += Math.floor(c / FUSE_NEED); });
    return n;
  }, [store.rev]);
  const spare = useMemo(() => {
    let n = 0, val = 0;
    for (const k in s.inv) {
      const extra = s.inv[+k][0] - 1;
      if (extra > 0) { n += extra; val += meltValue(s, +k, 0) * extra; }
    }
    return { n, val };
  }, [store.rev]);
  const fuseAll = () => {
    let done = 0;
    for (const k in s.inv) {
      const id = +k;
      for (let v = 0; v < 8; v++) {
        if ((v & 3) === 3) continue;
        const times = Math.floor((s.inv[id]?.[v] ?? 0) / FUSE_NEED);
        if (times && fuse(id, v, times)) done += times;
      }
    }
    if (done) sfx.fuse();
  };
  const card = (r: { id: number; v: number; n: number }) => {
    const c = crystal(r.id);
    const can = r.n >= FUSE_NEED && (r.v & 3) < 3;
    return (
      <div className="ccard" onClick={() => ui.inspect(r.id, r.v)}>
        <span className="cc-count">×{r.n}</span>
        {r.v > 0 && <span className="cc-corner"><VariantTag v={r.v} /></span>}
        <Thumb id={r.id} variant={r.v} salt={s.best[r.id]?.[2] ?? 1} size={120} />
        <span className="cc-name">{c.name}</span>
        <span className="cc-meta">
          <TierBadge tier={c.tier} />
          {can && <button className="btn sm" style={{ padding: "2px 8px" }} onClick={(e) => { e.stopPropagation(); if (fuse(r.id, r.v)) sfx.fuse(); }}>Fuse to {VARIANTS[r.v + 1].name}</button>}
        </span>
      </div>
    );
  };
  return (
    <>
      <div className="inv-sum">
        <span><b>{fmt(d.copies)}</b> copies</span>
        <span><b>{fmt(d.variantsOwned[1] + d.variantsOwned[5])}</b> Silver</span>
        <span><b>{fmt(d.variantsOwned[2] + d.variantsOwned[6])}</b> Gold</span>
        <span><b>{fmt(d.variantsOwned[3] + d.variantsOwned[7])}</b> Rainbow</span>
        <span><b>{fmt(d.shiny)}</b> Shiny</span>
        <span>Fuse {FUSE_NEED} copies into the next variant. Keeps {s.settings.keepCopies} normal copies of each, then melts the rest (change in Settings).</span>
      </div>
      <div className="inv-bar">
        <input className="input sm grow-in" placeholder="Search copies" value={q} onChange={(e) => setQ(e.target.value)} />
        <SortSelect value={sort} onChange={setSort} options={[["rarity", "Rarest first"], ["count", "Most copies"], ["value", "Melt value"], ["name", "Name"], ["newest", "Newest found"]]} />
        <GroupSelect value={group} onChange={setGroup} options={["none", "variant", "rarity", "family", "mineral", "colour", "shape"]} />
      </div>
      <div className="row between wrap gap" style={{ marginBottom: 14 }}>
        <div className="tabs-scroll" style={{ marginBottom: 0 }}>
          <Seg value={filter} onChange={setFilter} options={[{ id: "all", label: "All" }, { id: "variants", label: "Silver and up" }, { id: "shiny", label: "Shiny" }, { id: "spare", label: "Spares" }, { id: "fuse", label: `Ready to fuse${fusable ? ` (${fusable})` : ""}` }]} />
        </div>
        <div className="row gap-s wrap">
          <button className="btn sm" disabled={!fusable} onClick={fuseAll}>Fuse everything ({fusable})</button>
          <button className="btn sm" disabled={!spare.n} onClick={() => setConfirmMelt(true)}>Melt spares ({fmt(spare.n)})</button>
        </div>
      </div>
      {rows.length === 0 ? <Empty title="Nothing here" body={q || filter !== "all" ? "Try another search or filter." : "Copies of the crystals you forge collect here."} /> : group === "none" ? (
        <VirtualGrid items={rows} minCol={150} rowH={226} render={card} />
      ) : (
        <Grouped items={rows} sectionFor={(r) => sectionOf(group, r.id, r.v)} render={card} extra={(l) => <span className="small muted">{fmt(l.reduce((a, r) => a + r.n, 0))} copies</span>} />
      )}
      {confirmMelt && (
        <Modal onClose={() => setConfirmMelt(false)} title="Melt spare copies?">
          <p style={{ marginTop: 0 }}>This keeps one normal copy of every crystal and melts the other {fmt(spare.n)} into about <b className="gold"><Shard size={11} /> {fmt(spare.val)}</b> shards. Variants are never melted. Your Codex doesn't change.</p>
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
  const card = (sp: MutSpec) => (
    <div className="ccard" onClick={() => ui.inspect(sp[1], sp[2])}>
      {sp[2] > 0 && <span className="cc-corner"><VariantTag v={sp[2]} /></span>}
      <Thumb id={sp[1]} variant={sp[2]} mut={sp[3]} salt={sp[6]} size={120} />
      <span className="cc-name">{crystal(sp[1]).name}</span>
      <span className="cc-meta"><MutTag mut={sp[3]} /><span className="small muted">{carats(sp[5])}</span></span>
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
      </div>
      {list.length === 0 ? <Empty title="Nothing matches" body="Try another search." /> : group === "none" ? <VirtualGrid items={list} minCol={150} rowH={226} render={card} /> : <Grouped items={list} sectionFor={sectionFor} render={card} />}
    </>
  );
}

function GemsTab() {
  const s = useGame();
  const ui = useUI();
  const [sort, setSort] = useState<"newest" | "value" | "carats" | "grade">("value");
  const [group, setGroup] = useState<"none" | "cut" | "grade" | "rarity">("cut");
  const gems = useMemo(() => {
    const out = s.x.gems.map((g, i) => ({ g, i, val: gemValue(s, g) }));
    if (sort === "newest") out.sort((a, b) => b.g[0] - a.g[0]);
    else if (sort === "value") out.sort((a, b) => b.val - a.val);
    else if (sort === "carats") out.sort((a, b) => b.g[5] - a.g[5]);
    else out.sort((a, b) => b.g[4] - a.g[4] || b.val - a.val);
    return out;
  }, [store.rev, sort]);
  const total = gems.reduce((a, x) => a + x.val, 0);
  const card = ({ g, i, val }: (typeof gems)[number]) => (
    <div className="ccard" onClick={() => ui.inspect(g[1], g[2])}>
      {g[2] > 0 && <span className="cc-corner"><VariantTag v={g[2]} /></span>}
      <Thumb id={g[1]} variant={g[2]} mut={g[6]} cut={g[3]} salt={g[7]} size={120} />
      <span className="cc-name">{crystal(g[1]).name}</span>
      <span className="cc-meta"><GemLabel cut={g[3]} grade={g[4]} /></span>
      <button className="btn sm" onClick={(e) => { e.stopPropagation(); const v = sellGem(i); if (v) { sfx.coin(); store.toast({ kind: "good", title: "Sold", body: `+${fmt(v)} shards` }); } }}>Sell <Shard size={10} /> {fmt(val)}</button>
    </div>
  );
  if (!gems.length) return <Empty title="No gems yet" body={<>Cut crystals into gems in the Lab. <button className="link" onClick={() => ui.nav("lab", "cutting")}>Open the cutting bench</button></>} />;
  return (
    <>
      <div className="inv-sum"><span><b>{fmt(gems.length)}</b> gems</span><span>worth about <b><Shard size={11} /> {fmt(total)}</b></span><button className="link small" onClick={() => ui.nav("lab", "cutting")}>Cut more in the Lab</button></div>
      <div className="inv-bar">
        <SortSelect value={sort} onChange={setSort} options={[["value", "Most valuable"], ["newest", "Newest"], ["carats", "Biggest"], ["grade", "Best grade"]]} />
        <SortSelect value={group} onChange={setGroup} options={[["cut", "Group: Cut"], ["grade", "Group: Grade"], ["rarity", "Group: Rarity"], ["none", "No groups"]]} />
      </div>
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
  const owned = SEEDS.filter((x) => (s.x.seeds[x.id] ?? 0) > 0);
  const list = [...owned].sort((a, b) =>
    sort === "tier" ? b.tier - a.tier || a.id - b.id : sort === "count" ? (s.x.seeds[b.id] ?? 0) - (s.x.seeds[a.id] ?? 0) : sort === "name" ? a.name.localeCompare(b.name) : a.grow - b.grow);
  const free = s.x.chambers.filter((c) => !c).length;
  const KIND: Record<string, [number, string]> = { family: [0, "Mineral seeds"], trace: [1, "Colour seeds"], habit: [2, "Shape seeds"], fusion: [3, "Fusion seeds"], special: [4, "Special seeds"] };
  const card = (x: (typeof SEEDS)[number]) => (
    <div className="item-card">
      <span className="ic-big"><SeedIcon seed={x.id} size={34} /></span>
      <div className="grow" style={{ minWidth: 0 }}>
        <div className="row between gap-s"><b className="ellipsis">{x.name}</b><span className="pill">×{s.x.seeds[x.id]}</span></div>
        <div className="small muted">{dur(x.grow * 60_000)} to grow · <span style={{ color: TIERS[Math.min(5, x.tier)].color }}>{TIERS[Math.min(5, x.tier)].name}</span> · {s.x.sf[x.id]?.length ?? 0} / {FORMS_PER} forms</div>
        <div className="small muted">{x.blurb}</div>
        <button className="btn sm" style={{ marginTop: 8 }} onClick={() => ui.nav("lab", "chamber")}>Plant in the Lab</button>
      </div>
    </div>
  );
  if (!owned.length) return <Empty title="No seeds in your bag" body="Seeds come from boulders, expeditions, customers, geodes and the Market. Grow them in the Lab's growth chamber." />;
  return (
    <>
      <div className="inv-sum"><span><b>{fmt(owned.reduce((a, x) => a + (s.x.seeds[x.id] ?? 0), 0))}</b> seeds of <b>{owned.length}</b> kinds</span><span>{free ? `${free} growth chamber${free === 1 ? "" : "s"} free` : "Every growth chamber is busy"}</span></div>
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
