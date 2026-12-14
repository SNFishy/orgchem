// The Garden: plant seeds in plots, water and fertilise them, harvest mini planets,
// and browse the 1,000,000-planet mini collection seed by seed.
import { Companions } from "./Multiverse";
import { useMemo, useState } from "react";
import { MINIS_PER_SEED, MINI_TOTAL, SEEDS, SIZES, miniBand, miniName, miniPlanet, miniTier, mutationOf, rarityColor, rarityName } from "../gen/collect";
import { VARIANTS } from "../gen/catalog";
import { MAX_PLOTS, PLOT_COST, VM_PER, buyPlot, fertilise, harvest, hasMini, miniCount, miniCountSeed, parseSeedKey, plant, seedsHeld, water, type Harvest } from "../game/collect";
import { CatalogGrid } from "./Catalog";
import { Tap } from "./Detail";
import { useGame } from "../game/store";
import { Empty, Modal, Portrait, Progress, Seg, VariantTag, countdown, fmt, useNow } from "./common";
import { Glyph, Ico } from "./icons";
import { sfx } from "./sfx";

type Tab = "plots" | "seeds" | "minis" | "pets";

export function MiniArt({ seed, idx, size = 72, v = 0, mut = 0, known = true, scale = 1 }: { seed: number; idx: number; size?: number; v?: number; mut?: number; known?: boolean; scale?: number }) {
  const p = useMemo(() => miniPlanet(seed, idx), [seed, idx]);
  return <Portrait planet={p} size={size} silhouette={!known} variant={v} mut={mut} scale={scale} className="mini-art" />;
}

export function Garden({ initial }: { initial?: string }) {
  const s = useGame();
  const [tab, setTab] = useState<Tab>(initial === "seeds" ? "seeds" : initial === "pets" ? "pets" : "plots");
  return (
    <div className="page garden-page">
      <div className="page-head">
        <h1>Garden</h1>
        <Seg value={tab} onChange={setTab} options={[{ id: "plots", label: "Plots" }, { id: "seeds", label: <>Seed bag <small>{seedsHeld(s.col)}</small></> }, { id: "pets", label: <>Companions <small>{Object.keys(s.mv?.pets ?? {}).length}</small></> }]} />
      </div>
      {tab === "plots" && <Plots />}
      {tab === "seeds" && <SeedBag />}
      {tab === "pets" && <Companions />}
      <p className="small faint" style={{ marginTop: 14 }}>Every seed and mini planet you've found is listed in the Codex, under Seeds and minis.</p>
    </div>
  );
}

const growLabel = (m: number) => (m >= 60 ? `${m / 60}h` : `${m}m`);

function Plots() {
  const s = useGame();
  const now = useNow(1000);
  const [pick, setPick] = useState<number | null>(null);
  const [res, setRes] = useState<Harvest | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const ready = s.col.plots.filter((p) => p && now >= p.end).length;
  const harvestAll = () => {
    let last: Harvest | null = null;
    s.col.plots.forEach((p, i) => { if (p && now >= p.end) last = harvest(i) ?? last; });
    if (last) { sfx.crateOpen(2); setRes(last); }
  };
  return (
    <>
      <p className="lead">Plant a seed, wait, and harvest a mini planet. {fmt(SEEDS.length)} seeds each grow 1,000 minis. A Silver, Gold or Rainbow seed passes its variant on, and a mutated seed passes its mutation on.</p>
      {msg && <div className="banner warn" onClick={() => setMsg(null)}>{msg}</div>}
      <div className="row gap wrap" style={{ marginBottom: 14 }}>
        {ready > 1 && <button className="btn primary" onClick={harvestAll}>Harvest all ({ready})</button>}
        <span className="muted small row gap-s"><Glyph name="flask" size={14} color="#a8ff3a" /> Fertiliser <b>{s.items.fert ?? 0}</b></span>
      </div>
      <div className="plot-grid">
        {s.col.plots.map((p, i) => {
          if (!p) return (
            <button key={i} className="plot empty" onClick={() => setPick(i)}>
              <div className="plot-soil"><Glyph name="plus" size={26} /></div>
              <span>Plant a seed</span>
            </button>
          );
          const sd = SEEDS[p.seed];
          const left = p.end - now;
          const frac = Math.min(1, (now - p.start) / Math.max(1, p.end - p.start));
          const done = left <= 0;
          return (
            <div key={i} className={`plot ${done ? "ready" : ""}`} style={{ ["--c" as string]: rarityColor(sd.rarity) }}>
              <Tap r={`seed:${p.seed}`} className="plot-soil">
                <span className="plot-sprout" style={{ transform: `scale(${0.45 + frac * 0.55})` }}>{done ? <Glyph name="ringed" size={40} color="#a8c8ff" /> : frac < 0.5 ? <Glyph name="sprout" size={40} color="#5fd39a" /> : <Ico i={`seed:${p.seed}${p.mut ? ":" + p.mut : ""}`} size={42} />}</span>
              </Tap>
              <div className="plot-name">{sd.name}</div>
              <div className="plot-tags">{p.v ? <VariantTag v={p.v} small /> : null}{p.mut ? <span className="mut-tag sm" style={{ ["--mc" as string]: mutationOf(p.mut)?.color }}>{mutationOf(p.mut)?.name}</span> : null}<span style={{ color: rarityColor(sd.rarity) }}>{rarityName(sd.rarity)}</span></div>
              {done ? (
                <button className="btn primary block" onClick={() => { const r = harvest(i); if (r) { sfx.crateOpen(r.isNew ? 2 : 1); setRes(r); } }}>Harvest</button>
              ) : (
                <>
                  <Progress value={frac} max={1} />
                  <div className="plot-time">{countdown(left)}</div>
                  <div className="row gap-s">
                    <button className="btn sm grow" disabled={p.watered} onClick={() => water(i)} title="25% faster, once"><Glyph name="drop" size={14} /> {p.watered ? "Done" : "Water"}</button>
                    <button className="btn sm grow" disabled={!s.items.fert} onClick={() => fertilise(i)} title="Halves the time left"><Glyph name="flask" size={14} /> Feed</button>
                  </div>
                </>
              )}
            </div>
          );
        })}
        {s.col.plots.length < MAX_PLOTS && (
          <button className="plot buy" onClick={() => { const e = buyPlot(); if (e) setMsg(e); else sfx.coin(); }}>
            <span className="plot-plus"><Glyph name="plus" size={26} /></span>
            <span>New plot</span>
            <small>✦ {fmt(PLOT_COST[s.col.plots.length])}</small>
          </button>
        )}
      </div>
      {pick !== null && <SeedPicker onClose={() => setPick(null)} onPick={(key) => { const e = plant(pick, key); if (e) setMsg(e); setPick(null); }} />}
      {res && <HarvestModal h={res} onClose={() => setRes(null)} />}
    </>
  );
}

function SeedPicker({ onClose, onPick }: { onClose: () => void; onPick: (key: string) => void }) {
  const s = useGame();
  const rows = Object.entries(s.col.sbag).filter(([, n]) => n > 0).map(([key, n]) => ({ key, n, ...parseSeedKey(key) }))
    .sort((a, b) => SEEDS[b.id].rarity - SEEDS[a.id].rarity || (b.v & 3) - (a.v & 3) || b.mut - a.mut);
  return (
    <Modal onClose={onClose} title="Choose a seed">
      {!rows.length ? <Empty icon="g:seed:#a0703a" title="No seeds yet" body="Scan new star systems: about one in five drops a seed." /> : (
        <div className="seed-pick">
          {rows.map(({ key, n, id, v, mut }) => {
            const sd = SEEDS[id];
            const m = mutationOf(mut);
            return (
              <button key={key} className="seed-row" onClick={() => onPick(key)} style={{ ["--c" as string]: rarityColor(sd.rarity) }}>
                <span className="seed-icon"><Ico i={`seed:${id}${mut ? ":" + mut : ""}`} size={40} /></span>
                <span className="grow">
                  <b>{sd.name}</b>
                  <small>{rarityName(sd.rarity)} · {growLabel(sd.grow)}{v ? ` · ${VARIANTS[v].name}` : ""}{m ? ` · ${m.name}` : ""}</small>
                </span>
                <span className="muted">×{n}</span>
              </button>
            );
          })}
        </div>
      )}
    </Modal>
  );
}

function HarvestModal({ h, onClose }: { h: Harvest; onClose: () => void }) {
  const sd = SEEDS[h.seed];
  const t = miniTier(h.seed, h.idx);
  const m = mutationOf(h.mut);
  return (
    <Modal onClose={onClose} title="Harvested" className="harvest-modal">
      <div className={`harvest ${t === 6 ? "secret" : ""}`} style={{ ["--c" as string]: rarityColor(t) }}>
        <div className="harvest-rays" />
        <MiniArt seed={h.seed} idx={h.idx} size={180} v={h.v} mut={h.mut} scale={SIZES[h.size].scale} />
        <div className="harvest-tags">
          {h.isNew && <span className="new-tag">NEW</span>}
          {!h.isNew && h.newCombo && <span className="new-tag">NEW COMBO</span>}
          <span className="h-rar" style={{ color: rarityColor(t) }}>{rarityName(t)}</span>
          {h.v > 0 && <VariantTag v={h.v} />}
          {h.size > 0 && <span className="size-tag">{SIZES[h.size].name}</span>}
          {m && <Tap r={`mut:${h.mut}`} className="mut-tag" ><Ico i={`mut:${h.mut}`} size={16} /> {m.name}</Tap>}
        </div>
        <h2>{miniName(h.seed, h.idx)}</h2>
        <div className="muted small">Mini #{h.idx + 1} of {MINIS_PER_SEED} from the {sd.name}</div>
      </div>
      <div className="row gap">
        <Tap r={`mini:${h.seed}-${h.idx}`} className="btn grow">See its combos</Tap>
        <button className="btn primary grow" onClick={onClose}>Nice</button>
      </div>
    </Modal>
  );
}

function SeedBag() {
  const s = useGame();
  const held = Object.entries(s.col.sbag).filter(([, n]) => n > 0).map(([key, n]) => ({ key, n, ...parseSeedKey(key) }));
  return (
    <>
      {(!held.length ? <Empty icon="g:seed:#a0703a" title="Your seed bag is empty" body="Scan new star systems: about one in five drops a seed." /> : (
        <div className="seed-grid">
          {held.sort((a, b) => SEEDS[b.id].rarity - SEEDS[a.id].rarity).map(({ key, n, id, v, mut }) => {
            const sd = SEEDS[id];
            return (
              <Tap key={key} r={`seed:${id}`} className="seed-card" >
                <div className="seed-big"><Ico i={`seed:${id}${mut ? ":" + mut : ""}`} size={64} /></div>
                <div className="seed-name">{sd.name}</div>
                <div className="plot-tags">{v ? <VariantTag v={v} small /> : null}{mut ? <span className="mut-tag sm" style={{ ["--mc" as string]: mutationOf(mut)?.color }}>{mutationOf(mut)?.name}</span> : null}</div>
                <div className="seed-foot"><span style={{ color: rarityColor(sd.rarity) }}>{rarityName(sd.rarity)}</span><span>×{n}</span></div>
              </Tap>
            );
          })}
        </div>
      ))}
    </>
  );
}

export function SeedIndex() {
  const s = useGame();
  const items = useMemo(() => SEEDS.map((sd) => {
    const have = (s.col.combos[`s:${sd.id}`]?.length ?? 0) + miniCountSeed(s.col, sd.id);
    return { ref: `seed:${sd.id}`, name: sd.name, base: sd.baseName, form: sd.formWord, rarity: sd.rarity, have, secret: sd.rarity === 6, blurb: sd.blurb, color: sd.color, group: sd.rarity === 6 ? "Secret seeds" : `${SEEDS[sd.base]?.name ?? "Other"} family`, progress: miniCountSeed(s.col, sd.id) / MINIS_PER_SEED, sub: `${fmt(miniCountSeed(s.col, sd.id))}/1,000 minis` };
  }), [s.col.combos, s.col.minis]);
  return <CatalogGrid items={items} unit="seeds" />;
}

export function MiniCollection() {
  const s = useGame();
  const [seed, setSeed] = useState<number | null>(null);
  const [page, setPage] = useState(0);
  const [only, setOnly] = useState(true);
  const total = miniCount(s.col);
  if (seed === null) {
    const items = SEEDS.map((sd) => ({ sd, n: miniCountSeed(s.col, sd.id) })).filter((x) => !only || x.n > 0);
    return (
      <>
        <div className="mini-total">
          <b>{fmt(total)}</b><span> / {fmt(MINI_TOTAL)} mini planets</span>
          <Progress value={total} max={MINI_TOTAL} />
        </div>
        <div className="row gap wrap" style={{ marginBottom: 12 }}>
          <Seg value={only ? "grown" : "all"} onChange={(x) => setOnly(x === "grown")} options={[{ id: "grown", label: "Seeds you've grown" }, { id: "all", label: `All ${fmt(SEEDS.length)} seeds` }]} />
        </div>
        {!items.length ? <Empty icon="g:sprout:#5fd39a" title="No minis yet" body="Plant a seed in a plot to grow your first mini planet." /> : (
          <div className="seed-grid">
            {items.slice(0, only ? 400 : 120).map(({ sd, n }) => {
              const secret = sd.rarity === 6 && !n;
              return (
                <button key={sd.id} className={`seed-card btnlike ${n ? "" : "unknown"}`} onClick={() => { setSeed(sd.id); setPage(0); }} style={{ ["--c" as string]: rarityColor(sd.rarity) }}>
                  <div className="seed-big">{secret ? <span className="cat-q">?</span> : <Ico i={`seed:${sd.id}`} size={56} />}</div>
                  <div className="seed-name">{secret ? "???" : sd.name}</div>
                  <div className="seed-foot"><span style={{ color: rarityColor(sd.rarity) }}>{rarityName(sd.rarity)}</span><span>{n}/{MINIS_PER_SEED}</span></div>
                  <Progress value={n} max={MINIS_PER_SEED} />
                </button>
              );
            })}
          </div>
        )}
        {!only && <p className="muted small">Showing the first 120 seeds. The Seed index in the Seeds tab lists all {fmt(SEEDS.length)}.</p>}
      </>
    );
  }
  const sd = SEEDS[seed];
  const PER = 60;
  const owned = Array.from({ length: MINIS_PER_SEED }, (_, i) => i).filter((i) => hasMini(s.col, seed, i));
  const pool = only ? owned : Array.from({ length: MINIS_PER_SEED }, (_, i) => i);
  const start = page * PER;
  const ids = pool.slice(start, start + PER);
  const tiers = sd.rarity === 6 ? [6] : [0, 1, 2, 3, 4, 5];
  return (
    <>
      <div className="row between wrap gap" style={{ marginBottom: 12 }}>
        <button className="btn sm" onClick={() => setSeed(null)}><Glyph name="left" size={14} /> All seeds</button>
        <Tap r={`seed:${seed}`} className="row gap-s link"><Ico i={`seed:${seed}`} size={22} /> <b>{sd.name}</b> · {owned.length}/{MINIS_PER_SEED}</Tap>
      </div>
      <div className="row gap wrap" style={{ marginBottom: 12 }}>
        <Seg value={only ? "grown" : "all"} onChange={(x) => { setOnly(x === "grown"); setPage(0); }} options={[{ id: "grown", label: `Grown · ${owned.length}` }, { id: "all", label: "All 1,000" }]} />
        {!only && <div className="chips-scroll">{tiers.map((t) => { const b = miniBand(seed, t); return <button key={t} className="fchip" style={{ ["--c" as string]: rarityColor(t) }} onClick={() => setPage(Math.floor(b[0] / PER))}>{rarityName(t)} #{b[0] + 1}–{b[1]}</button>; })}</div>}
      </div>
      {!ids.length ? <Empty icon="g:sprout:#5fd39a" title="None grown yet" body="Plant this seed to grow its minis." /> : (
        <div className="mini-grid">
          {ids.map((i) => {
            const has = hasMini(s.col, seed, i);
            const t = miniTier(seed, i);
            const n = s.col.miniInv[`${seed}-${i}`] ?? 0;
            const combos = s.col.combos[`m:${seed}-${i}`]?.length ?? 0;
            return has ? (
              <Tap key={i} r={`mini:${seed}-${i}`} className="mini-cell has" >
                <span style={{ ["--c" as string]: rarityColor(t) }} className="mc-art"><MiniArt seed={seed} idx={i} size={56} /></span>
                <div className="mc-n">{miniName(seed, i)}</div>
                <div className="mc-s" style={{ color: rarityColor(t) }}>{combos} combo{combos === 1 ? "" : "s"}</div>
                {n > 1 && <span className="mc-c">×{n}</span>}
              </Tap>
            ) : (
              <div key={i} className="mini-cell" style={{ ["--c" as string]: rarityColor(t) }}>
                <span className="mini-unknown">#{i + 1}</span>
                <div className="mc-s" style={{ color: rarityColor(t) }}>{rarityName(t)}</div>
              </div>
            );
          })}
        </div>
      )}
      {pool.length > PER && (
        <div className="pager">
          <button className="btn sm" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</button>
          <span className="muted small">{start + 1}–{Math.min(pool.length, start + PER)} of {pool.length}</span>
          <button className="btn sm" disabled={start + PER >= pool.length} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      )}
    </>
  );
}
