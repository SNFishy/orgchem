// The Vault (every copy you hold), the Forge (silver -> gold -> rainbow, plus the Shiny Infuser)
// and the Variant Index (collection tracks with permanent luck rewards).
import { Ico, Glyph } from "./icons";
import { useMemo, useState } from "react";
import { CODEX_BY_ID, TIERS, VARIANTS, VARIANT_ENTRIES } from "../gen/catalog";
import { getPlanet } from "../gen/universe";
import { FORGE_NEED, INDEX_MILESTONE_LUCK, INDEX_STEPS, indexCount, indexLuck, indexReward, recycleValue } from "../game/defs";
import { canForge, canInfuse, claimIndex, entryTier, forge, infuse, recycle, recycleExtras } from "../game/features";
import { useGame } from "../game/store";
import { Empty, Modal, Portrait, Progress, Seg, TierBadge, VariantTag, fmt } from "./common";
import { samplePlanet } from "./Atlas";
import { sfx } from "./sfx";
import type { SaveData } from "../game/types";
import { SIZES, mutationOf } from "../gen/collect";
import { specialName, specialTitle, specialValue } from "../game/collect";
import { MiniArt } from "./Garden";

function Specials({ onInspect }: { onInspect: (pid: string, v?: number, sp?: number) => void }) {
  const s = useGame();
  const [f, setF] = useState<"all" | "mut" | "size" | "fe" | "mint" | "mini">("all");
  const list = s.col.specials.filter((x) => f === "all" || (f === "mut" && x.mut) || (f === "size" && (x.size || x.void)) || (f === "fe" && x.fe) || (f === "mint" && x.mint) || (f === "mini" && x.kind === "mini"))
    .sort((a, b) => specialValue(b) - specialValue(a)).slice(0, 300);
  return (
    <>
      <p className="muted lead">One-of-a-kind copies: mutations, Tiny, Huge and Titanic sizes, Void planets, first editions (the first copy of every entry) and mint grades of {95}+. Put the best ones in your Museum.</p>
      <div className="filters">
        <Seg value={f} onChange={setF} options={[{ id: "all", label: "All" }, { id: "mut", label: "Mutated" }, { id: "size", label: "Sizes & Void" }, { id: "fe", label: "First editions" }, { id: "mint", label: "Mint" }, { id: "mini", label: "Minis" }]} />
      </div>
      {!list.length ? <Empty icon="g:dna:#7dffb5" title="No specials here yet" body="About 1 in 30 finds is mutated. Keep scanning and harvesting." /> : (
        <div className="vault-grid">
          {list.map((sp) => {
            const m = mutationOf(sp.mut);
            const p = sp.kind === "planet" && sp.pid ? getPlanet(s.seed, sp.pid) : null;
            const [sd, idx] = sp.kind === "mini" ? sp.ref.split("-").map(Number) : [0, 0];
            return (
              <button key={sp.id} className={`vault-card special ${sp.v ? `var vm${sp.v & 3}` : ""} ${sp.v >= 4 ? "shiny" : ""} ${sp.void ? "void" : ""}`} style={{ ["--mc" as string]: m?.color }} onClick={() => p && onInspect(p.id, sp.v, sp.id)}>
                {sp.shown && <span className="vc-n"><Glyph name="museum" size={12} /></span>}
                {sp.kind === "mini" ? <MiniArt seed={sd} idx={idx} size={72} v={sp.v} mut={sp.mut} scale={SIZES[sp.size].scale} /> : <Portrait planet={p} size={72} variant={sp.v} mut={sp.mut} />}
                <div className="vc-name">{specialName(sp)}</div>
                <div className="vc-foot">
                  {m && <span className="mut-tag" style={{ ["--mc" as string]: m.color }}><Ico i={`mut:${m.id}`} size={14} /> {m.name}</span>}
                  {sp.size > 0 && <span className="size-tag">{SIZES[sp.size].name}</span>}
                  {sp.void && <span className="size-tag void">Void</span>}
                  {sp.fe && <span className="size-tag">1st ed.</span>}
                  {sp.mint && <span className="size-tag">Mint</span>}
                  {sp.v > 0 && <VariantTag v={sp.v} small />}
                </div>
                <div className="muted small">{specialTitle(sp) ? "" : ""}Value {fmt(specialValue(sp))}</div>
              </button>
            );
          })}
        </div>
      )}
    </>
  );
}

type Tab = "vault" | "specials" | "forge" | "index";

export function Vault({ onInspect, initial }: { onInspect: (pid: string, v?: number, sp?: number) => void; initial?: string }) {
  const s = useGame();
  const [tab, setTab] = useState<Tab>((initial as Tab) ?? "vault");
  const ready = useMemo(() => forgeReady(s).length, [s.updated]);
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <div className="eyebrow">Copies, forging and variants</div>
          <h1>Vault</h1>
        </div>
        <Seg value={tab} onChange={setTab} options={[{ id: "vault", label: "Vault" }, { id: "specials", label: `Specials · ${s.col.specials.length}` }, { id: "forge", label: `Forge${ready ? ` · ${ready}` : ""}` }, { id: "index", label: "Variant Index" }]} />
      </div>
      {tab === "vault" && <VaultList onInspect={onInspect} />}
      {tab === "specials" && <Specials onInspect={onInspect} />}
      {tab === "forge" && <Forge />}
      {tab === "index" && <Index />}
    </div>
  );
}

interface Stack {
  cid: string;
  v: number;
  n: number;
  tier: number;
}
function stacks(s: SaveData): Stack[] {
  const out: Stack[] = [];
  for (const [cid, inv] of Object.entries(s.inv)) inv.forEach((n, v) => n > 0 && out.push({ cid, v, n, tier: entryTier(s, cid) }));
  return out;
}
function forgeReady(s: SaveData) {
  return stacks(s).filter((x) => (x.v & 3) < 3 && canForge(s, x.cid, x.v).ok);
}

function StackArt({ cid, v, size }: { cid: string; v: number; size: number }) {
  const s = useGame();
  const spec = s.specimens[cid];
  const planet = spec ? getPlanet(s.seed, spec.pid) : samplePlanet(CODEX_BY_ID[cid]);
  return <Portrait planet={planet} size={size} variant={v} />;
}

function VaultList({ onInspect }: { onInspect: (pid: string, v?: number) => void }) {
  const s = useGame();
  const [q, setQ] = useState("");
  const [vf, setVf] = useState<"all" | "normal" | "special">("all");
  const [sort, setSort] = useState<"rare" | "count" | "name">("rare");
  const [open, setOpen] = useState<Stack | null>(null);
  const [bulk, setBulk] = useState(false);
  const all = useMemo(() => stacks(s), [s.updated]);
  let list = all.filter((x) => (vf === "all" || (vf === "normal" ? x.v === 0 : x.v > 0)) && (!q.trim() || CODEX_BY_ID[x.cid].name.toLowerCase().includes(q.trim().toLowerCase())));
  list = [...list].sort((a, b) => (sort === "rare" ? (b.v & 3) - (a.v & 3) || b.v - a.v || b.tier - a.tier || b.n - a.n : sort === "count" ? b.n - a.n : CODEX_BY_ID[a.cid].name.localeCompare(CODEX_BY_ID[b.cid].name)));
  const byV = [0, 1, 2, 3, 4, 5, 6, 7].map((v) => all.filter((x) => x.v === v).reduce((a, x) => a + x.n, 0));
  const total = byV.reduce((a, b) => a + b, 0);
  const shown = list.slice(0, 240);
  return (
    <>
      <div className="vault-line">
        <span className="vl-total"><b>{fmt(total)}</b> copies</span>
        {VARIANTS.map((v) => (byV[v.id] > 0 || v.id < 4) && (
          <span key={v.id} className={`vl-v vm${v.id & 3} ${v.id >= 4 ? "shiny" : ""}`}><i /><b>{fmt(byV[v.id])}</b> {v.name}</span>
        ))}
        <span className="vl-total"><b><Glyph name="fragment" size={14} color="#9ff3ff" /> {fmt(s.items.shard ?? 0)}</b> Shine Shards</span>
      </div>
      <div className="filters">
        <input className="input search-in" placeholder="Search the vault…" value={q} onChange={(e) => setQ(e.target.value)} />
        <Seg value={vf} onChange={setVf} options={[{ id: "all", label: "All" }, { id: "normal", label: "Normal" }, { id: "special", label: "Variants" }]} />
        <select className="input sel" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
          <option value="rare">Rarest first</option>
          <option value="count">Most copies</option>
          <option value="name">Name</option>
        </select>
        <button className="btn sm" onClick={() => setBulk(true)}><Glyph name="refresh" size={14} /> Bulk recycle</button>
        <span className="muted small">{list.length} stacks</span>
      </div>
      {list.length === 0 ? (
        <Empty icon="g:vault:#9fb3c8" title="Your vault is empty" body="Every planet you scan leaves a copy here. Collect five of one kind to forge a Silver." />
      ) : (
        <div className="vault-grid">
          {shown.map((x) => {
            const e = CODEX_BY_ID[x.cid];
            const fc = canForge(s, x.cid, x.v);
            return (
              <button key={`${x.cid}:${x.v}`} className={`vault-card vm${x.v & 3} ${x.v >= 4 ? "shiny" : ""} ${x.v ? "var" : ""}`} style={{ ["--c" as string]: TIERS[x.tier].color }} onClick={() => setOpen(x)}>
                <span className="vc-n">×{x.n}</span>
                {fc.ok && <span className="vc-forge" title="Ready to forge"><Glyph name="hammer" size={12} /></span>}
                <StackArt cid={x.cid} v={x.v} size={76} />
                <div className="vc-name">{e.name}</div>
                <div className="vc-foot"><TierBadge tier={x.tier} small />{x.v > 0 && <VariantTag v={x.v} small />}</div>
              </button>
            );
          })}
        </div>
      )}
      {list.length > shown.length && <div className="muted small center">Showing the first {shown.length}. Search or filter to see more.</div>}
      {open && <StackModal st={open} onClose={() => setOpen(null)} onInspect={onInspect} />}
      {bulk && <BulkRecycle onClose={() => setBulk(false)} />}
    </>
  );
}

function StackModal({ st, onClose, onInspect }: { st: Stack; onClose: () => void; onInspect: (pid: string, v?: number) => void }) {
  const s = useGame();
  const e = CODEX_BY_ID[st.cid];
  const n = s.inv[st.cid]?.[st.v] ?? 0;
  const fc = canForge(s, st.cid, st.v);
  const ic = canInfuse(s, st.cid, st.v);
  const [rn, setRn] = useState(1);
  const spec = s.specimens[st.cid];
  const value = recycleValue(st.tier, st.v, s.up.cargo);
  const [flash, setFlash] = useState(0);
  const doForge = (times: number) => {
    if (forge(st.cid, st.v, times)) {
      sfx.forge();
      setFlash((x) => x + 1);
    } else sfx.error();
  };
  return (
    <Modal onClose={onClose} title={<><VariantTag v={st.v} /> {e.name}</>} className="stack-modal">
      <div className="stack">
        <div className={`stack-art vm${st.v & 3} ${st.v >= 4 ? "shiny" : ""}`} key={flash}>
          <StackArt cid={st.cid} v={st.v} size={170} />
          {flash > 0 && <div className="forge-burst" />}
        </div>
        <div className="stack-info">
          <div className="kv-grid three">
            <div><span>Copies</span><b>{n}</b></div>
            <div><span>Rarity</span><b><TierBadge tier={st.tier} small /></b></div>
            <div><span>Recycle value</span><b>✦ {fmt(value)}</b></div>
          </div>
          {spec && <button className="btn sm" onClick={() => onInspect(spec.pid, st.v)}>Inspect in 3D</button>}
        </div>
      </div>
      {(st.v & 3) < 3 && (
        <div className="forge-box">
          <div className="fb-recipe">
            <span className="fb-in"><b>{FORGE_NEED[(st.v & 3) + 1]}×</b> <VariantTag v={st.v || 0} /> {st.v === 0 && "Normal"}</span>
            <span className="fb-arrow">⟶</span>
            <span className="fb-out"><b>1×</b> <VariantTag v={fc.to} /></span>
            <span className="muted small">+ ✦ {fmt(fc.cost)}</span>
          </div>
          {!fc.rankOk && <div className="muted small">The Rainbow press opens at Charter Rank 8.</div>}
          <Progress value={Math.min(n, fc.need)} max={fc.need} />
          <div className="row gap wrap">
            <button className="btn primary" disabled={!fc.ok} onClick={() => doForge(1)}><Glyph name="hammer" size={16} /> Forge {VARIANTS[fc.to].name}</button>
            {fc.ok && Math.floor(n / fc.need) > 1 && <button className="btn" onClick={() => doForge(Math.floor(n / fc.need))}>Forge all ({Math.floor(n / fc.need)})</button>}
          </div>
        </div>
      )}
      {st.v < 4 && (
        <div className="forge-box infuse">
          <div className="fb-recipe">
            <span className="fb-in"><b>1×</b> <VariantTag v={st.v} /> {st.v === 0 && "Normal"} + <b>{ic.shards}</b> <Glyph name="fragment" size={13} color="#9ff3ff" /></span>
            <span className="fb-arrow">⟶</span>
            <span className="fb-out"><VariantTag v={st.v + 4} /></span>
            <span className="muted small">+ ✦ {fmt(ic.cost)} · you have {s.items.shard ?? 0} <Glyph name="fragment" size={13} color="#9ff3ff" /></span>
          </div>
          <button className="btn shiny-btn" disabled={!ic.ok} onClick={() => { if (infuse(st.cid, st.v)) { sfx.variant(st.v + 4); setFlash((x) => x + 1); } }}><Glyph name="sparkle" size={16} /> Infuse Shiny</button>
        </div>
      )}
      <div className="forge-box recycle">
        <div className="row gap wrap">
          <span>Recycle</span>
          <input className="input sm num" type="number" min={1} max={n} value={rn} onChange={(ev) => setRn(Math.max(1, Math.min(n, Number(ev.target.value) || 1)))} />
          <span className="muted small">for ✦ {fmt(value * Math.min(rn, n))}{st.v >= 4 ? ` and ${rn * 2} Shine Shards` : ""}</span>
          <button className="btn sm danger" disabled={n < 1} onClick={() => { recycle(st.cid, st.v, rn); sfx.coin(); if (n - rn <= 0) onClose(); }}><Glyph name="refresh" size={14} /> Recycle</button>
        </div>
      </div>
    </Modal>
  );
}

function BulkRecycle({ onClose }: { onClose: () => void }) {
  const s = useGame();
  const [keep, setKeep] = useState(5);
  let copies = 0, dust = 0;
  for (const [cid, inv] of Object.entries(s.inv)) {
    if (inv[0] > keep) {
      copies += inv[0] - keep;
      dust += (inv[0] - keep) * recycleValue(entryTier(s, cid), 0, s.up.cargo);
    }
  }
  return (
    <Modal onClose={onClose} title="Bulk recycle Normal copies">
      <p className="muted">Recycle every Normal copy beyond a number you choose. Variants are never touched. Keep five if you want to forge Silvers later.</p>
      <div className="row gap wrap">
        <span>Keep</span>
        <Seg value={String(keep)} onChange={(v) => setKeep(Number(v))} options={[0, 1, 5, 10].map((n) => ({ id: String(n), label: String(n) }))} />
        <span>of each</span>
      </div>
      <p><b>{fmt(copies)}</b> copies → <b>✦ {fmt(dust)}</b></p>
      <div className="row gap">
        <button className="btn primary" disabled={!copies} onClick={() => { recycleExtras(keep); sfx.coin(); onClose(); }}>Recycle {fmt(copies)}</button>
        <button className="btn ghost" onClick={onClose}>Cancel</button>
      </div>
    </Modal>
  );
}

function Forge() {
  const s = useGame();
  const ready = forgeReady(s);
  const [busy, setBusy] = useState<string | null>(null);
  const near = stacks(s).filter((x) => (x.v & 3) < 3 && !canForge(s, x.cid, x.v).ok && x.n >= FORGE_NEED[(x.v & 3) + 1] - 2).slice(0, 12);
  return (
    <>
      <div className="forge-hero">
        <div className="fh-anvil"><Glyph name="hammer" size={34} /></div>
        <div>
          <h2>The Forge</h2>
          <p className="muted">Five Normal copies of an entry make a <b className="vtext vm1">Silver</b>. Five Silvers make a <b className="vtext vm2">Gold</b>. Four Golds make a <b className="vtext vm3">Rainbow</b> (from Charter Rank 8). Shine Shards in the Shiny Infuser make any copy <b className="vtext shiny">Shiny</b>, and Shiny copies forge up the same way.</p>
          <div className="recipes">
            <span className="rc"><VariantTag v={0} />Normal ×5 → <VariantTag v={1} /></span>
            <span className="rc"><VariantTag v={1} />×5 → <VariantTag v={2} /></span>
            <span className="rc"><VariantTag v={2} />×4 → <VariantTag v={3} /></span>
            <span className="rc">any + <Glyph name="fragment" size={13} color="#9ff3ff" /> → <VariantTag v={4} /></span>
          </div>
        </div>
      </div>
      <h3>Ready to forge ({ready.length})</h3>
      {ready.length === 0 ? <Empty icon="g:hammer:#c0a060" title="Nothing is ready yet" body="Keep scanning: every find adds a copy to your vault. Your auto-recycle setting keeps a few Normal copies of each entry." /> : (
        <div className="forge-list">
          {ready.slice(0, 60).map((x) => {
            const fc = canForge(s, x.cid, x.v);
            const key = `${x.cid}:${x.v}`;
            return (
              <div key={key} className={`forge-row ${busy === key ? "busy" : ""}`}>
                <StackArt cid={x.cid} v={x.v} size={52} />
                <div className="grow">
                  <div><b>{CODEX_BY_ID[x.cid].name}</b></div>
                  <div className="muted small">{x.n} × {VARIANTS[x.v].name} → {VARIANTS[fc.to].name} · ✦ {fmt(fc.cost)}</div>
                </div>
                <span className="fr-arrow">⟶</span>
                <StackArt cid={x.cid} v={fc.to} size={52} />
                <button className="btn primary sm" onClick={() => { setBusy(key); forge(x.cid, x.v, 1); sfx.forge(); setTimeout(() => setBusy(null), 600); }}>Forge</button>
              </div>
            );
          })}
        </div>
      )}
      {near.length > 0 && (
        <>
          <h3>Almost there</h3>
          <div className="forge-list">
            {near.map((x) => {
              const fc = canForge(s, x.cid, x.v);
              return (
                <div key={`${x.cid}:${x.v}`} className="forge-row dim">
                  <StackArt cid={x.cid} v={x.v} size={44} />
                  <div className="grow">
                    <div><b>{CODEX_BY_ID[x.cid].name}</b> <VariantTag v={x.v} small /></div>
                    <Progress value={x.n} max={fc.need} />
                  </div>
                  <span className="muted small">{x.n}/{fc.need}{s.stardust < fc.cost ? ` · needs ✦ ${fmt(fc.cost)}` : ""}</span>
                </div>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}

function Index() {
  const s = useGame();
  const total = VARIANT_ENTRIES.length;
  return (
    <>
      <p className="muted lead">Every planet and colossal entry can be owned in eight variants. Each milestone you claim pays out and adds +{Math.round(INDEX_MILESTONE_LUCK * 100)}% variant luck for good. Your index luck now: <b>+{Math.round(indexLuck(s) * 100)}%</b>.</p>
      <div className="index-list">
        {VARIANTS.slice(1).map((v) => {
          const n = indexCount(s, v.id);
          return (
            <div key={v.id} className={`index-track vm${v.id & 3} ${v.id >= 4 ? "shiny" : ""}`}>
              <div className="it-head">
                <span className="it-swatch"><i /></span>
                <div className="grow">
                  <div className="it-name">{v.name} Index</div>
                  <div className="muted small">{n} / {total} entries · base odds 1 in {fmt(v.odds)}</div>
                </div>
                <b className="it-pct">{((n / total) * 100).toFixed(1)}%</b>
              </div>
              <Progress value={n} max={total} />
              <div className="it-steps">
                {INDEX_STEPS.map((st, i) => {
                  const claimed = !!s.index[`${v.id}:${i}`];
                  const can = !claimed && n >= st;
                  const rw = indexReward(v.id, i);
                  return (
                    <button key={i} className={`it-step ${claimed ? "done" : ""} ${can ? "ready" : ""}`} disabled={!can} onClick={() => claimIndex(v.id, i)} title={`✦ ${fmt(rw.dust)} · ${rw.shards} 💠 · +2% luck`}>
                      <b>{st === total ? "All" : st}</b>
                      <small>{claimed ? "✓" : can ? "Claim" : `✦ ${fmt(rw.dust)}`}</small>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
