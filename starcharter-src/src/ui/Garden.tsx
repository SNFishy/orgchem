// The Garden: plant seeds in plots, water and fertilise them, harvest mini planets,
// and browse the 50,000-planet mini collection seed by seed.
import { useMemo, useState } from "react";
import { MINIS_PER_SEED, RARITIES, SEEDS, SIZES, miniBand, miniName, miniPlanet, miniTier, mutationOf, rarityColor, rarityName } from "../gen/collect";
import { VARIANTS } from "../gen/catalog";
import { MAX_PLOTS, PLOT_COST, buyPlot, fertilise, harvest, hasMini, miniCount, miniCountSeed, plant, water, type Harvest } from "../game/collect";
import { useGame } from "../game/store";
import { Empty, Modal, Portrait, Progress, Seg, VariantTag, countdown, fmt, useNow } from "./common";
import { sfx } from "./sfx";

type Tab = "plots" | "seeds" | "minis";

export function MiniArt({ seed, idx, size = 72, v = 0, mut = 0, known = true, scale = 1 }: { seed: number; idx: number; size?: number; v?: number; mut?: number; known?: boolean; scale?: number }) {
  const p = useMemo(() => miniPlanet(seed, idx), [seed, idx]);
  return <Portrait planet={p} size={size} silhouette={!known} variant={v} mut={mut} scale={scale} className="mini-art" />;
}

export function Garden({ initial }: { initial?: string }) {
  const s = useGame();
  const [tab, setTab] = useState<Tab>((initial as Tab) || "plots");
  const seedsHeld = Object.values(s.col.seeds).reduce((a, b) => a + b, 0) + Object.values(s.col.mseeds).reduce((a, b) => a + b, 0);
  return (
    <div className="page garden-page">
      <div className="page-head">
        <h1>Garden</h1>
        <Seg value={tab} onChange={setTab} options={[{ id: "plots", label: "Plots" }, { id: "seeds", label: `Seeds · ${seedsHeld}` }, { id: "minis", label: `Mini planets · ${fmt(miniCount(s.col))}` }]} />
      </div>
      {tab === "plots" && <Plots />}
      {tab === "seeds" && <SeedBag />}
      {tab === "minis" && <MiniCollection />}
    </div>
  );
}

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
      <p className="lead">Seeds drop while you scan new systems, and come from collectors, auctions and constellations. Plant one, wait, and harvest a mini planet. Each of the 50 seeds grows its own 1,000 mini planets, and the rarer the seed, the rarer the worlds.</p>
      {msg && <div className="banner warn" onClick={() => setMsg(null)}>{msg}</div>}
      <div className="row gap wrap" style={{ marginBottom: 14 }}>
        {ready > 1 && <button className="btn primary" onClick={harvestAll}>Harvest all ({ready})</button>}
        <span className="muted small">🧪 Fertiliser: <b>{s.items.fert ?? 0}</b> · Watering speeds a plot up by a quarter, once per seed.</span>
      </div>
      <div className="plot-grid">
        {s.col.plots.map((p, i) => {
          if (!p) return (
            <button key={i} className="plot empty" onClick={() => setPick(i)}>
              <div className="plot-soil" />
              <span>Plant a seed</span>
            </button>
          );
          const sd = SEEDS[p.seed];
          const left = p.end - now;
          const frac = Math.min(1, (now - p.start) / Math.max(1, p.end - p.start));
          const done = left <= 0;
          return (
            <div key={i} className={`plot ${done ? "ready" : ""}`} style={{ ["--c" as string]: rarityColor(sd.rarity) }}>
              <div className="plot-soil">
                <span className="plot-sprout" style={{ transform: `scale(${0.35 + frac * 0.65})` }}>{done ? "🪐" : frac < 0.3 ? "🌱" : frac < 0.75 ? "🌿" : sd.icon}</span>
              </div>
              <div className="plot-name">{p.mutated && <span className="mut-dot" title="Mutated seed">🧬</span>}{sd.name}</div>
              <div className="plot-rar" style={{ color: rarityColor(sd.rarity) }}>{rarityName(sd.rarity)}</div>
              {done ? (
                <button className="btn primary block" onClick={() => { const r = harvest(i); if (r) { sfx.crateOpen(r.isNew ? 2 : 1); setRes(r); } }}>Harvest</button>
              ) : (
                <>
                  <Progress value={frac} max={1} />
                  <div className="plot-time">{countdown(left)}</div>
                  <div className="row gap-s">
                    <button className="btn sm grow" disabled={p.watered} onClick={() => water(i)}>{p.watered ? "Watered" : "💧 Water"}</button>
                    <button className="btn sm grow" disabled={!s.items.fert} onClick={() => fertilise(i)}>🧪 Fertilise</button>
                  </div>
                </>
              )}
            </div>
          );
        })}
        {s.col.plots.length < MAX_PLOTS && (
          <button className="plot buy" onClick={() => { const e = buyPlot(); if (e) setMsg(e); else sfx.coin(); }}>
            <span className="plot-plus">+</span>
            <span>New plot</span>
            <small>✦ {fmt(PLOT_COST[s.col.plots.length])}</small>
          </button>
        )}
      </div>
      {pick !== null && <SeedPicker onClose={() => setPick(null)} onPick={(seed, m) => { const e = plant(pick, seed, m); if (e) setMsg(e); setPick(null); }} />}
      {res && <HarvestModal h={res} onClose={() => setRes(null)} />}
    </>
  );
}

function SeedPicker({ onClose, onPick }: { onClose: () => void; onPick: (seed: number, mutated: boolean) => void }) {
  const s = useGame();
  const rows = [
    ...SEEDS.filter((x) => s.col.mseeds[x.id]).map((x) => ({ sd: x, m: true, n: s.col.mseeds[x.id] })),
    ...SEEDS.filter((x) => s.col.seeds[x.id]).map((x) => ({ sd: x, m: false, n: s.col.seeds[x.id] })),
  ].sort((a, b) => b.sd.rarity - a.sd.rarity);
  return (
    <Modal onClose={onClose} title="Choose a seed">
      {!rows.length ? <Empty icon="🌰" title="No seeds yet" body="Scan new star systems: about one in five drops a seed." /> : (
        <div className="seed-pick">
          {rows.map(({ sd, m, n }) => (
            <button key={`${sd.id}${m}`} className="seed-row" onClick={() => onPick(sd.id, m)} style={{ ["--c" as string]: rarityColor(sd.rarity) }}>
              <span className="seed-icon">{sd.icon}</span>
              <span className="grow">
                <b>{m && "🧬 Mutated "}{sd.name}</b>
                <small>{rarityName(sd.rarity)} · grows in {sd.grow >= 60 ? `${sd.grow / 60}h` : `${sd.grow}m`}{m ? " · guaranteed mutation" : ""}</small>
              </span>
              <span className="muted">×{n}</span>
            </button>
          ))}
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
    <Modal onClose={onClose} title={`${sd.icon} Harvested`} className="harvest-modal">
      <div className={`harvest ${t === 6 ? "secret" : ""}`} style={{ ["--c" as string]: rarityColor(t) }}>
        <div className="harvest-rays" />
        <MiniArt seed={h.seed} idx={h.idx} size={180} v={h.v} mut={h.mut} scale={SIZES[h.size].scale} />
        <div className="harvest-tags">
          {h.isNew && <span className="new-tag">NEW</span>}
          <span className="h-rar" style={{ color: rarityColor(t) }}>{rarityName(t)}</span>
          {h.v > 0 && <VariantTag v={h.v} />}
          {h.size > 0 && <span className="size-tag">{SIZES[h.size].name}</span>}
          {m && <span className="mut-tag" style={{ ["--mc" as string]: m.color }}>{m.icon} {m.name}</span>}
        </div>
        <h2>{miniName(h.seed, h.idx)}</h2>
        <div className="muted small">Mini #{h.idx + 1} of {MINIS_PER_SEED} from the {sd.name}</div>
      </div>
      <button className="btn primary block big" onClick={onClose}>Nice</button>
    </Modal>
  );
}

function SeedBag() {
  const s = useGame();
  return (
    <>
      <p className="lead">Every seed type, from common Pebble Seeds to the three Secret seeds that grow secret mini planets. Mutated seeds always grow a mutated mini.</p>
      {RARITIES.map((r) => {
        const list = SEEDS.filter((x) => x.rarity === r.id);
        return (
          <div key={r.id} className="seed-group">
            <div className="sg-h" style={{ color: r.color }}>{r.name} seeds</div>
            <div className="seed-grid">
              {list.map((sd) => {
                const n = s.col.seeds[sd.id] ?? 0, mn = s.col.mseeds[sd.id] ?? 0;
                const grown = miniCountSeed(s.col, sd.id);
                const known = n + mn + grown > 0;
                const secret = sd.rarity === 6 && !known;
                return (
                  <div key={sd.id} className={`seed-card ${known ? "" : "unknown"}`} style={{ ["--c" as string]: r.color }}>
                    <div className="seed-big">{secret ? "❔" : sd.icon}</div>
                    <div className="seed-name">{secret ? "???" : sd.name}</div>
                    <div className="muted small">{secret ? "A secret seed" : sd.blurb}</div>
                    <div className="seed-foot">
                      <span>×{n}{mn ? ` · 🧬×${mn}` : ""}</span>
                      <span>{grown}/{MINIS_PER_SEED}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </>
  );
}

function MiniCollection() {
  const s = useGame();
  const [seed, setSeed] = useState<number | null>(null);
  const [page, setPage] = useState(0);
  const total = miniCount(s.col);
  if (seed === null) {
    return (
      <>
        <div className="mini-total">
          <b>{fmt(total)}</b><span> / 50,000 mini planets</span>
          <Progress value={total} max={50000} />
        </div>
        <div className="seed-grid">
          {SEEDS.map((sd) => {
            const n = miniCountSeed(s.col, sd.id);
            const secret = sd.rarity === 6 && !n;
            return (
              <button key={sd.id} className={`seed-card btnlike ${n ? "" : "unknown"}`} onClick={() => { setSeed(sd.id); setPage(0); }} style={{ ["--c" as string]: rarityColor(sd.rarity) }}>
                <div className="seed-big">{secret ? "❔" : sd.icon}</div>
                <div className="seed-name">{secret ? "???" : sd.name}</div>
                <div className="seed-foot"><span style={{ color: rarityColor(sd.rarity) }}>{rarityName(sd.rarity)}</span><span>{n}/{MINIS_PER_SEED}</span></div>
                <Progress value={n} max={MINIS_PER_SEED} />
              </button>
            );
          })}
        </div>
      </>
    );
  }
  const sd = SEEDS[seed];
  const PER = 60;
  const start = page * PER;
  const ids = Array.from({ length: PER }, (_, i) => start + i).filter((i) => i < MINIS_PER_SEED);
  const tiers = sd.rarity === 6 ? [6] : [0, 1, 2, 3, 4, 5];
  return (
    <>
      <div className="row between wrap gap" style={{ marginBottom: 12 }}>
        <button className="btn sm" onClick={() => setSeed(null)}>← All seeds</button>
        <b>{sd.icon} {sd.name} · {miniCountSeed(s.col, seed)}/{MINIS_PER_SEED}</b>
        <div className="row gap-s">
          <button className="btn sm" disabled={page === 0} onClick={() => setPage(page - 1)}>‹</button>
          <span className="muted small">{start + 1}–{Math.min(MINIS_PER_SEED, start + PER)}</span>
          <button className="btn sm" disabled={start + PER >= MINIS_PER_SEED} onClick={() => setPage(page + 1)}>›</button>
        </div>
      </div>
      <div className="row gap wrap small muted" style={{ marginBottom: 12 }}>
        {tiers.map((t) => { const b = miniBand(seed, t); return <button key={t} className="link" style={{ color: rarityColor(t) }} onClick={() => setPage(Math.floor(b[0] / PER))}>{rarityName(t)} #{b[0] + 1}–{b[1]}</button>; })}
      </div>
      <div className="mini-grid">
        {ids.map((i) => {
          const has = hasMini(s.col, seed, i);
          const t = miniTier(seed, i);
          const n = s.col.miniInv[`${seed}-${i}`] ?? 0;
          return (
            <div key={i} className={`mini-cell ${has ? "has" : ""}`} style={{ ["--c" as string]: rarityColor(t) }} title={has ? miniName(seed, i) : `#${i + 1} · ${rarityName(t)}`}>
              <MiniArt seed={seed} idx={i} size={56} known={has} />
              <div className="mc-n">{has ? miniName(seed, i) : `#${i + 1}`}</div>
              {n > 1 && <span className="mc-c">×{n}</span>}
            </div>
          );
        })}
      </div>
      <p className="muted small">Variants of minis you've grown live in Vault · Specials. {VARIANTS.length - 1} variants and every mutation can appear on minis.</p>
    </>
  );
}
