// The Bag: one inventory for everything you hold. Potions, boosts, seeds, ingredients, caches,
// shards and garden supplies, with what's active right now at the top.
import { PageTour } from "./Tour";
import { useMemo, useState, type ReactNode } from "react";
import { BOOSTS, CRATES, ITEMS, ITEM_BY_ID } from "../game/defs";
import { activateBoost } from "../game/features";
import { drink, drinkFavourites, extrasPreview, sellExtras, toggleFav, SEED_KEEP, MAT_KEEP } from "../game/potionActions";
import { INGREDIENTS, POTIONS, POTION_BY_ID, STRENGTHS, ensurePot, matsHeld, parsePotKey, potionsHeld, type PotionType } from "../game/potions";
import { parseSeedKey, seedsHeld } from "../game/collect";
import { SEEDS, mutationOf, rarityColor, rarityName } from "../gen/collect";
import { useGame } from "../game/store";
import { Empty, Modal, Seg, VariantTag, fmt } from "./common";
import { Tap } from "./Detail";
import { Glyph, Ico } from "./icons";

type BTab = "all" | "potions" | "boosts" | "seeds" | "ings" | "caches" | "other";
type Go = (tab: string, sub?: string) => void;

const mmss = (ms: number) => { const m = Math.floor(ms / 60000), s = Math.floor((ms % 60000) / 1000); return `${m}:${String(s).padStart(2, "0")}`; };

/** Everything boosting you right now: potions (play-time minutes) and boosts (scans). */
export function ActiveEffects({ compact, onGo }: { compact?: boolean; onGo?: () => void }) {
  const s = useGame();
  const p = ensurePot(s);
  const pots = Object.entries(p.active) as [PotionType, { str: number; m: number; left: number }][];
  const boosts = Object.entries(s.boosts).filter(([, n]) => n > 0);
  if (compact) {
    const n = pots.length + boosts.length;
    if (!n) return null;
    return (
      <button className={`fx-pill ${pots.some(([, a]) => a.left < 60000) ? "low" : ""}`} onClick={onGo} title="Active potions and boosts">
        <Glyph name="flask" size={14} />
        <span>{n} active</span>
        {pots.slice(0, 3).map(([t, a]) => <span key={t} className="fx-dot" style={{ background: POTION_BY_ID[t].color }} title={`${POTION_BY_ID[t].name} · ${mmss(a.left)}`} />)}
      </button>
    );
  }
  if (!pots.length && !boosts.length) return <div className="card fx-card"><div className="label">Active now</div><div className="row between gap wrap"><span className="small muted">Nothing active. Drink a potion or use a boost to raise your odds.</span>{(p.fav ?? []).some((f) => [0, 1, 2].some((st) => p.inv[`${f}:${st}`])) && <button className="btn sm primary" onClick={() => drinkFavourites()}><Glyph name="heart" size={12} /> Drink favourites</button>}</div></div>;
  return (
    <div className="card fx-card">
      <div className="label">Active now</div>
      <div className="fx-list">
        {pots.map(([t, a]) => (
          <div key={t} className="fx-row" style={{ ["--c" as string]: POTION_BY_ID[t].color }}>
            <Ico i={`pot:${t}:${a.str}`} size={30} />
            <div className="grow" style={{ minWidth: 0 }}>
              <b className="ellipsis">{POTION_BY_ID[t].name}</b>
              <div className="small muted">×{a.m} {POTION_BY_ID[t].effect.toLowerCase()}</div>
              <div className="fx-bar"><i style={{ width: `${Math.min(100, (a.left / (STRENGTHS[a.str].min * 60000)) * 100)}%` }} /></div>
            </div>
            <span className="fx-time">{mmss(a.left)}</span>
          </div>
        ))}
        {boosts.map(([id, n]) => {
          const b = ITEM_BY_ID[id];
          return (
            <div key={id} className="fx-row" style={{ ["--c" as string]: b?.color }}>
              <Ico i={b?.icon} size={28} />
              <div className="grow" style={{ minWidth: 0 }}><b className="ellipsis">{b?.name ?? id}</b><div className="small muted">{b?.blurb}</div></div>
              <span className="fx-time">{n} scans</span>
            </div>
          );
        })}
      </div>
      <div className="row between gap wrap" style={{ marginTop: 6 }}>
        <span className="small faint">Potions count down only while the game is open. Boosts count scans.</span>
        {(p.fav ?? []).some((f) => [0, 1, 2].some((st) => p.inv[`${f}:${st}`])) && <button className="btn sm" onClick={() => drinkFavourites()}><Glyph name="heart" size={12} /> Drink favourites</button>}
      </div>
    </div>
  );
}

export function Bag({ onGo, initial }: { onGo: Go; initial?: string }) {
  const s = useGame();
  const p = ensurePot(s);
  const [tab, setTab] = useState<BTab>((initial as BTab) || "all");
  const [sort, setSortRaw] = useState<"rarity" | "count" | "name">(() => (localStorage.getItem("sc.bag.sort") as "rarity") || "rarity");
  const setSort = (v: typeof sort) => { setSortRaw(v); try { localStorage.setItem("sc.bag.sort", v); } catch { /* private mode */ } };
  const [selling, setSelling] = useState(false);
  const fav = p.fav ?? [];
  const boostsN = BOOSTS.reduce((a, b) => a + (s.items[b.id] ?? 0), 0);
  const cratesN = CRATES.reduce((a, b) => a + (s.items[b.id] ?? 0), 0);
  const otherN = (s.items.shard ?? 0) + (s.items.fert ?? 0);
  const show = (t: BTab) => tab === "all" || tab === t;
  const pots = useMemo(() => {
    const l = Object.entries(p.inv).filter(([, n]) => n > 0).map(([k, n]) => ({ k, n, ...parsePotKey(k) }));
    return l.sort((a, b) => Number(fav.includes(b.type)) - Number(fav.includes(a.type)) || (sort === "count" ? b.n - a.n : sort === "name" ? POTION_BY_ID[a.type].name.localeCompare(POTION_BY_ID[b.type].name) : b.str - a.str || POTIONS.findIndex((x) => x.id === a.type) - POTIONS.findIndex((x) => x.id === b.type)));
  }, [p.inv, sort, s.updated, fav.join()]);
  const seeds = useMemo(() => {
    const l = Object.entries(s.col.sbag).filter(([, n]) => n > 0).map(([key, n]) => ({ key, n, ...parseSeedKey(key) }));
    return l.sort((a, b) => sort === "count" ? b.n - a.n : sort === "name" ? SEEDS[a.id].name.localeCompare(SEEDS[b.id].name) : SEEDS[b.id].rarity - SEEDS[a.id].rarity || b.v - a.v);
  }, [s.col.sbag, sort, s.updated]);
  const total = potionsHeld(s) + boostsN + seedsHeld(s.col) + matsHeld(s) + cratesN + otherN;
  return (
    <div className="page bag-page">
      <div className="page-head">
        <div>
          <div className="eyebrow">Everything you're carrying · {fmt(total)} items</div>
          <h1>Bag</h1>
        </div>
        <div className="row gap-s wrap">
        <button className="btn sm" onClick={() => setSelling(true)}><Glyph name="coin" size={13} /> Sell extras</button>
        <label className="cat-sort"><Glyph name="layers" size={14} />
          <select className="input" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
            <option value="rarity">Strongest / rarest first</option>
            <option value="count">Most held</option>
            <option value="name">A to Z</option>
          </select>
        </label>
        </div>
      </div>
      <PageTour id="bag" steps={[
        { t: "Everything you carry", b: "Potions, boosts, seeds, ingredients, caches and shards all live here, with what's active right now at the top." },
        { t: "Favourites", b: "Star the potions you use most, then drink them all at once with Drink favourites." },
        { t: "Tidy up", b: "Sell extras turns spare seeds, surplus ingredients and spare planet copies into Stardust in one go." },
      ]} />
      <ActiveEffects />
      <div className="tabs-scroll" style={{ margin: "12px 0" }}>
        <Seg value={tab} onChange={setTab} options={[
          { id: "all", label: "Everything" },
          { id: "potions", label: <>Potions <small className="muted">{potionsHeld(s)}</small></> },
          { id: "boosts", label: <>Boosts <small className="muted">{boostsN}</small></> },
          { id: "seeds", label: <>Seeds <small className="muted">{seedsHeld(s.col)}</small></> },
          { id: "ings", label: <>Ingredients <small className="muted">{matsHeld(s)}</small></> },
          { id: "caches", label: <>Caches <small className="muted">{cratesN}</small></> },
          { id: "other", label: <>Shards and supplies <small className="muted">{otherN}</small></> },
        ]} />
      </div>

      {show("potions") && (
        <BagSection title="Potions" n={potionsHeld(s)} action={<span className="row gap-s">{fav.length > 0 && <button className="btn sm primary" onClick={() => drinkFavourites()} title={fav.map((f) => POTION_BY_ID[f].name).join(", ")}><Glyph name="heart" size={13} /> Drink favourites</button>}<button className="btn sm" onClick={() => onGo("workshop", "potions")}><Glyph name="flask" size={13} /> Potion Lab</button></span>}>
          {!pots.length ? <Empty icon="g:flask:#ff9fe0" title="No potions yet" body="Brew them in the Workshop's Potion Lab, or buy Minor ones in the Market." /> : (
            <div className="bag-grid">
              {pots.map(({ k, n, type, str }) => {
                const d = POTION_BY_ID[type];
                const act = p.active[type];
                return (
                  <div key={k} className="bag-card" style={{ ["--c" as string]: d.color }}>
                    <span className="bag-n">×{n}</span>
                    <button className={`bag-fav ${fav.includes(type) ? "on" : ""}`} onClick={() => toggleFav(type)} title={fav.includes(type) ? "Remove from favourites" : "Add to favourites"} aria-label="Favourite"><Glyph name="heart" size={14} /></button>
                    <Ico i={`pot:${type}:${str}`} size={52} />
                    <b>{d.name}</b>
                    <span className="small" style={{ color: STRENGTHS[str].color }}>{STRENGTHS[str].name} · ×{STRENGTHS[str].mult}{type === "elixir" ? " (all, halved)" : ""}</span>
                    <span className="small muted">{d.effect} for {STRENGTHS[str].min} min</span>
                    <button className="btn primary sm" onClick={() => drink(type, str)}>{act ? `Drink (+${STRENGTHS[str].min} min)` : "Drink"}</button>
                  </div>
                );
              })}
            </div>
          )}
        </BagSection>
      )}

      {show("boosts") && (
        <BagSection title="Boosts" n={boostsN} action={<button className="btn sm" onClick={() => onGo("market", "boosts")}>Market</button>}>
          {!boostsN ? <Empty icon="g:bolt:#7fd0ff" title="No boosts" body="Boosts come from caches, daily rewards, sets and the Trader." /> : (
            <div className="bag-grid">
              {BOOSTS.filter((b) => s.items[b.id]).map((b) => (
                <div key={b.id} className="bag-card" style={{ ["--c" as string]: b.color }}>
                  <span className="bag-n">×{s.items[b.id]}</span>
                  <Ico i={b.icon} size={44} />
                  <b>{b.name}</b>
                  <span className="small muted">{b.blurb}</span>
                  {s.boosts[b.id] ? <span className="pill sm">{s.boosts[b.id]} scans left</span> : null}
                  <button className="btn primary sm" onClick={() => activateBoost(b.id)}>Use</button>
                </div>
              ))}
            </div>
          )}
        </BagSection>
      )}

      {show("seeds") && (
        <BagSection title="Seeds" n={seedsHeld(s.col)} action={<button className="btn sm" onClick={() => onGo("garden")}><Glyph name="sprout" size={13} /> Garden</button>}>
          {!seeds.length ? <Empty icon="g:seed:#a0703a" title="No seeds" body="About one in five new star systems drops a seed." /> : (
            <div className="bag-grid">
              {(tab === "all" ? seeds.slice(0, 12) : seeds).map(({ key, n, id, v, mut }) => {
                const sd = SEEDS[id];
                return (
                  <div key={key} className="bag-card" style={{ ["--c" as string]: rarityColor(sd.rarity) }}>
                    <span className="bag-n">×{n}</span>
                    <Tap r={`seed:${id}`} className="plain"><Ico i={`seed:${id}${mut ? ":" + mut : ""}`} size={48} /></Tap>
                    <b>{sd.name}</b>
                    <span className="row gap-s wrap center">{v ? <VariantTag v={v} small /> : null}{mut ? <span className="mut-tag sm" style={{ ["--mc" as string]: mutationOf(mut)?.color }}>{mutationOf(mut)?.name}</span> : null}<span className="small" style={{ color: rarityColor(sd.rarity) }}>{rarityName(sd.rarity)}</span></span>
                    <button className="btn sm" onClick={() => onGo("garden")}>Plant</button>
                  </div>
                );
              })}
            </div>
          )}
          {tab === "all" && seeds.length > 12 && <button className="btn sm" style={{ marginTop: 8 }} onClick={() => setTab("seeds")}>All {seeds.length} kinds of seed</button>}
        </BagSection>
      )}

      {show("ings") && (
        <BagSection title="Ingredients" n={matsHeld(s)} action={<button className="btn sm" onClick={() => onGo("workshop", "potions")}>Brew</button>}>
          <div className="bag-grid">
            {INGREDIENTS.map((g) => (
              <div key={g.id} className={`bag-card ${p.mats[g.id] ? "" : "none"}`} style={{ ["--c" as string]: g.color }}>
                <span className="bag-n">×{fmt(p.mats[g.id] ?? 0)}</span>
                <Ico i={`ing:${g.id}`} size={44} />
                <b>{g.name}</b>
                <span className="small" style={{ color: rarityColor(g.rarity) }}>{rarityName(g.rarity)}</span>
                <span className="small muted">From: {g.from.toLowerCase()}.</span>
              </div>
            ))}
          </div>
        </BagSection>
      )}

      {show("caches") && (
        <BagSection title="Caches" n={cratesN} action={<button className="btn sm" onClick={() => onGo("market", "caches")}>Open in Market</button>}>
          {!cratesN ? <Empty icon="g:crate:#5fd39a" title="No caches" body="Earn them from rank-ups, sets and daily rewards, or buy them in the Market." /> : (
            <div className="bag-grid">
              {CRATES.filter((c) => s.items[c.id]).map((c) => (
                <div key={c.id} className="bag-card" style={{ ["--c" as string]: c.color }}>
                  <span className="bag-n">×{s.items[c.id]}</span>
                  <Ico i={c.icon} size={44} />
                  <b>{c.name}</b>
                  <span className="small muted">{c.blurb}</span>
                  <button className="btn primary sm" onClick={() => onGo("market", "caches")}>Open</button>
                </div>
              ))}
            </div>
          )}
        </BagSection>
      )}

      {show("other") && (
        <BagSection title="Shards and supplies" n={otherN}>
          <div className="bag-grid">
            {ITEMS.filter((i) => i.kind === "shard" || i.kind === "garden").map((i) => (
              <div key={i.id} className={`bag-card ${s.items[i.id] ? "" : "none"}`} style={{ ["--c" as string]: i.color }}>
                <span className="bag-n">×{s.items[i.id] ?? 0}</span>
                <Ico i={i.icon} size={44} />
                <b>{i.name}</b>
                <span className="small muted">{i.blurb}</span>
                <button className="btn sm" onClick={() => onGo(i.kind === "shard" ? "workshop" : "garden", i.kind === "shard" ? "forge" : undefined)}>{i.kind === "shard" ? "Use in the Forge" : "Use in the Garden"}</button>
              </div>
            ))}
          </div>
        </BagSection>
      )}
      {selling && <SellExtras onClose={() => setSelling(false)} />}
    </div>
  );
}

function SellExtras({ onClose }: { onClose: () => void }) {
  useGame();
  const pv = extrasPreview();
  const [w, setW] = useState({ seeds: true, mats: true, copies: false });
  const total = (w.seeds ? pv.seedDust : 0) + (w.mats ? pv.matDust : 0) + (w.copies ? pv.copyDust : 0);
  const Row = ({ k, label, n, d, note }: { k: keyof typeof w; label: string; n: number; d: number; note: string }) => (
    <label className={`sell-row ${n ? "" : "none"}`}>
      <input type="checkbox" checked={w[k] && n > 0} disabled={!n} onChange={(e) => setW({ ...w, [k]: e.target.checked })} />
      <div className="grow"><b>{label}</b><div className="small muted">{note}</div></div>
      <span className="small">{n ? <>{fmt(n)} · <b>✦ {fmt(d)}</b></> : "Nothing extra"}</span>
    </label>
  );
  return (
    <Modal onClose={onClose} title="Sell extras">
      <p className="small muted">Turns what you have too much of into Stardust. Silver, Gold, Rainbow, Shiny and mutated things are never sold.</p>
      <Row k="seeds" label="Spare seeds" n={pv.seeds} d={pv.seedDust} note={`Plain seeds beyond ${SEED_KEEP} of each kind`} />
      <Row k="mats" label="Surplus ingredients" n={pv.mats} d={pv.matDust} note={`Common ingredients beyond ${MAT_KEEP} each. Stardrops and Void Ink are kept.`} />
      <Row k="copies" label="Spare planet copies" n={pv.copies} d={pv.copyDust} note={`Normal copies beyond ${pv.keep} of each planet (5 are needed to forge a Silver)`} />
      <div className="row between gap" style={{ marginTop: 12 }}>
        <span>Total <b>✦ {fmt(total)}</b></span>
        <button className="btn primary" disabled={!total} onClick={() => { sellExtras(w); onClose(); }}>Sell</button>
      </div>
    </Modal>
  );
}

function BagSection({ title, n, action, children }: { title: string; n: number; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="bag-sec">
      <div className="row between wrap gap-s" style={{ marginBottom: 8 }}>
        <div className="disc-group" style={{ margin: 0 }}>{title} · {fmt(n)}</div>
        {action}
      </div>
      {children}
    </section>
  );
}
