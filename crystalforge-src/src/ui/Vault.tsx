import { useMemo, useState } from "react";
import { VARIANTS, crystal } from "../gen/catalog";
import { ITEMS, ITEM_BY_ID } from "../game/defs";
import { FUSE_NEED, crackGeode, derived, fuse, meltSpares, meltValue, store, useBoost, useGame, type Loot } from "../game/store";
import { useUI } from "../App";
import { ItemChip, Modal, Seg, Thumb, TierBadge, VariantTag, VirtualGrid, fmt } from "./common";
import { sfx } from "./sfx";
import { Shard, Icon } from "./icons";

export function Vault() {
  const s = useGame();
  const ui = useUI();
  const d = derived(s);
  const [filter, setFilter] = useState<"all" | "fuse" | "variants">("all");
  const [loot, setLoot] = useState<{ id: string; items: Loot[] } | null>(null);
  const [confirmMelt, setConfirmMelt] = useState(false);
  const rows = useMemo(() => {
    const out: { id: number; v: number; n: number }[] = [];
    for (const k in s.inv) {
      const id = +k;
      s.inv[id].forEach((n, v) => {
        if (!n) return;
        if (filter === "fuse" && (n < FUSE_NEED || (v & 3) === 3)) return;
        if (filter === "variants" && v === 0) return;
        out.push({ id, v, n });
      });
    }
    out.sort((a, b) => b.v - a.v || crystal(b.id).points - crystal(a.id).points || b.n - a.n);
    return out;
  }, [store.rev, filter]);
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
  const geodes = ITEMS.filter((i) => i.kind === "geode" && s.items[i.id]);
  const others = ITEMS.filter((i) => i.kind !== "geode" && s.items[i.id]);
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Vault</h1>
          <p>Every copy you keep lives here. Fuse {FUSE_NEED} copies into the next variant: Normal → Silver → Gold → Rainbow.</p>
        </div>
      </div>
      <div className="vault-sum">
        <span><b>{fmt(d.copies)}</b> copies</span>
        <span><b>{fmt(d.variantsOwned[1] + d.variantsOwned[5])}</b> Silver</span>
        <span><b>{fmt(d.variantsOwned[2] + d.variantsOwned[6])}</b> Gold</span>
        <span><b>{fmt(d.variantsOwned[3] + d.variantsOwned[7])}</b> Rainbow</span>
        <span><b>{fmt(d.shiny)}</b> Shiny</span>
        <span>Keeps {s.settings.keepCopies} normal copies of each, then melts the rest (change in Settings)</span>
      </div>
      {(geodes.length > 0 || others.length > 0) && (
        <div className="card">
          <div className="card-head"><h3>Items</h3><span className="small muted">Geodes come from ranks, commissions, the Market and lucky taps in the Mine.</span></div>
          <div className="row gap wrap">
            {geodes.map((g) => <ItemChip key={g.id} id={g.id} n={s.items[g.id]} active="Tap to crack" onClick={() => { const l = crackGeode(g.id); if (l) { sfx.crack(g.id === "g_royal" ? 4 : g.id === "g_fine" ? 2 : 1); setLoot({ id: g.id, items: l }); } }} />)}
            {others.map((i) => <ItemChip key={i.id} id={i.id} n={s.items[i.id]} active={i.kind === "boost" ? "Tap to use" : i.kind === "tool" ? "Use in the Forge or Inspector" : undefined} onClick={i.kind === "boost" ? () => useBoost(i.id) : undefined} />)}
          </div>
        </div>
      )}
      <div className="row between wrap gap" style={{ marginBottom: 14 }}>
        <Seg value={filter} onChange={setFilter} options={[{ id: "all", label: "All copies" }, { id: "fuse", label: `Ready to fuse${fusable ? ` (${fusable})` : ""}` }, { id: "variants", label: "Variants" }]} />
        <div className="row gap-s">
          <button className="btn sm" disabled={!fusable} onClick={fuseAll}>Fuse everything ({fusable})</button>
          <button className="btn sm" disabled={!spare.n} onClick={() => setConfirmMelt(true)}>Melt spares ({fmt(spare.n)})</button>
        </div>
      </div>
      {rows.length === 0 ? <div className="empty"><div className="empty-t">Nothing here yet</div><div className="empty-b">Copies of the crystals you forge collect here.</div></div> : (
        <VirtualGrid items={rows} minCol={150} rowH={226} render={(r) => {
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
        }} />
      )}
      {loot && <LootModal geode={loot.id} items={loot.items} onClose={() => setLoot(null)} onAgain={() => { const l = crackGeode(loot.id); if (l) { sfx.crack(1); setLoot({ id: loot.id, items: l }); } }} />}
      {confirmMelt && (
        <Modal onClose={() => setConfirmMelt(false)} title="Melt spare copies?">
          <p style={{ marginTop: 0 }}>This keeps one normal copy of every crystal and melts the other {fmt(spare.n)} into about <b className="gold"><Shard size={11} /> {fmt(spare.val)}</b> shards. Variants are never melted. Your Codex doesn't change.</p>
          <p className="small muted">Spare normal copies are what you fuse into Silver, so you may want to fuse first.</p>
          <div className="row gap" style={{ justifyContent: "flex-end" }}>
            <button className="btn" onClick={() => setConfirmMelt(false)}>Cancel</button>
            <button className="btn primary" onClick={() => { const r = meltSpares(1); sfx.coin(); store.toast({ kind: "good", title: `Melted ${fmt(r.n)} copies`, body: `+${fmt(r.shards)} shards` }); setConfirmMelt(false); }}>Melt them</button>
          </div>
        </Modal>
      )}
    </div>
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
