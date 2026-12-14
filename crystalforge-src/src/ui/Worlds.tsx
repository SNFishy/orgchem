// The Worlds tab: the three worlds and their mines, Skyreach airships and bridges, the Clockwork research
// tree, and the seven little collections (with rune stones you can equip).
import { useState } from "react";
import { WORLD } from "../gen/catalog";
import { REALMS, WORLDS } from "../gen/worlds";
import { ALL_FORMS, useGame } from "../game/store";
import { isOpen, mineSummaries, openBlock, openWorld, switchWorld } from "../game/mines";
import {
  BONUS_NAME, BRIDGES, COLLECTIONS, COLL_TOTAL, PARTS, RAR, RESEARCH, RUNE_BONUS, SHIP_MAX, SKY_SITES, VOYAGES,
  collTier, realmBonus, runeSlots, shipCost, type BonusKey, type CollectionDef,
} from "../game/realms-data";
import {
  bridgeBlock, buildBridge, buyShip, claimShip, doResearch, launchShip, realmOf, researchBlock, siteOpen, toggleRune, voyageEnds, type VoyageLoot,
} from "../game/realms";
import { PageHead } from "./PageHead";
import { MineEmblem, Meter } from "./MineArt";
import { Modal, Seg, ago, countdown, fmt, useNow } from "./common";
import { useHist } from "../App";
import { Icon, Shard } from "./icons";
import { sfx } from "./sfx";

type View = "worlds" | "sky" | "clock" | "coll";

export function Worlds({ initial }: { initial?: string }) {
  useGame();
  const [view, setView] = useHist<View>("wl.view", (["worlds", "sky", "clock", "coll"].includes(initial ?? "") ? initial : "worlds") as View);
  return (
    <div className="page worlds">
      <PageHead icon="map" color="#9fe3ff" title="Worlds" sub="Three worlds of four mines each. Each world opens its mines a different way.">
      </PageHead>
      <div className="tabs-scroll" style={{ marginBottom: 12 }}>
        <Seg value={view} onChange={setView} options={[
          { id: "worlds", label: "Worlds" }, { id: "sky", label: "Skyreach" }, { id: "clock", label: "Clockwork" }, { id: "coll", label: "Collections" },
        ]} />
      </div>
      {view === "worlds" && <Overview go={setView} />}
      {view === "sky" && <Skyreach />}
      {view === "clock" && <Clockwork />}
      {view === "coll" && <Collections />}
    </div>
  );
}

// ---------- overview ----------
function Overview({ go }: { go: (v: View) => void }) {
  const s = useGame();
  const sums = mineSummaries(s);
  const r = realmOf(s);
  const [busy, setBusy] = useState(-1);
  const travel = (w: number) => { setBusy(w); sfx.tap(); void switchWorld(w); };
  const totalForms = sums.reduce((a, m) => a + m.forms, 0);
  const totalMinerals = sums.reduce((a, m) => a + m.minerals, 0);
  const collU = COLLECTIONS.reduce((a, c) => a + Object.keys(r.coll[c.key] ?? {}).length, 0);
  return (
    <>
      <div className="wl-totals">
        <Tile label="Mines open" value={`${sums.filter((m) => m.open).length} / ${WORLDS.length}`} />
        <Tile label="Codex forms, all mines" value={fmt(totalForms)} sub={`of ${fmt(ALL_FORMS * WORLDS.length)}`} />
        <Tile label="Minerals found" value={`${fmt(totalMinerals)} / ${fmt(250 * WORLDS.length)}`} />
        <Tile label="Crystals grown" value={fmt(sums.reduce((a, m) => a + m.crystals, 0))} />
        <Tile label="Collectibles" value={`${collU} / ${COLL_TOTAL}`} />
        <Tile label="Insight" value={fmt(r.insight)} sub={`${fmt(r.insightEarned)} earned`} />
      </div>
      {REALMS.map((rm) => {
        const ms = rm.mines.map((w) => sums[w]);
        const open = ms.filter((m) => m.open).length;
        const forms = ms.reduce((a, m) => a + m.forms, 0);
        const minerals = ms.reduce((a, m) => a + m.minerals, 0);
        const extra = rm.id === 1 ? `${r.bridges.length} of 4 bridges built · ${fmt(r.voyages)} voyages`
          : rm.id === 2 ? `${RESEARCH.filter((n) => r.research.includes(n.id)).length} of ${RESEARCH.length} research done`
          : `${open} of 4 mines opened with rank and shards`;
        return (
          <section key={rm.id} className="card wl-realm" style={{ ["--c" as string]: rm.color }}>
            <div className="wl-realm-h">
              <div className="grow" style={{ minWidth: 0 }}>
                <div className="label" style={{ margin: 0, color: rm.color }}>World {rm.id + 1}</div>
                <h2 style={{ margin: "2px 0" }}>{rm.name}</h2>
                <div className="small muted">{rm.blurb}</div>
                <div className="small wl-how"><Icon name={rm.id === 1 ? "expedition" : rm.id === 2 ? "lens" : "pickaxe"} size={13} /> {rm.how}</div>
              </div>
              {rm.id > 0 && <button className="btn sm" onClick={() => go(rm.id === 1 ? "sky" : "clock")}>{rm.id === 1 ? "Airships and bridges" : "Research tree"}</button>}
            </div>
            <div className="wl-realm-stats">
              <span><b>{open}/4</b> mines</span>
              <span><b>{fmt(forms)}</b> forms</span>
              <span><b>{minerals}/1,000</b> minerals</span>
              <span><b>{fmt(ms.reduce((a, m) => a + m.crystals, 0))}</b> crystals</span>
              <span className="faint">{extra}</span>
            </div>
            <div className="wl-mines">
              {rm.mines.map((w) => {
                const m = WORLDS[w];
                const sm = sums[w];
                const ok = isOpen(s, w);
                const block = openBlock(s, w);
                const here = w === WORLD;
                return (
                  <div key={w} className={`wl-mine ${ok ? "" : "shut"} ${here ? "here" : ""}`} style={{ ["--c" as string]: m.color }}>
                    <div className="row gap-s" style={{ alignItems: "flex-start" }}>
                      <MineEmblem world={w} size={40} dim={!ok} />
                      <div className="grow" style={{ minWidth: 0 }}>
                        <div className="row between gap-s"><b>{m.name}</b>{here ? <span className="here-tag">Here</span> : !ok && <Icon name="lock" size={12} />}</div>
                        <div className="small muted clamp2">{m.blurb}</div>
                      </div>
                    </div>
                    {ok ? (
                      <>
                        <Meter label="Codex" value={sm.forms} max={ALL_FORMS} right={`${((sm.forms / ALL_FORMS) * 100).toFixed(3)}%`} color={m.color} />
                        <Meter label="Minerals" value={sm.minerals} max={250} right={`${sm.minerals}/250`} color={m.color} />
                        <div className="small faint">{fmt(sm.crystals)} crystals · {sm.mutations}/50 mutations · {sm.seeds}/50 seeds · {sm.layers}/6 layers</div>
                        {!here && <button className="btn sm primary" disabled={busy >= 0} onClick={() => travel(w)}>{busy === w ? "Travelling" : `Travel to ${m.short}`}</button>}
                      </>
                    ) : m.realm === 0 ? (
                      <button className="btn sm primary" disabled={!!block} onClick={() => { if (openWorld(w)) { sfx.rankUp(); travel(w); } }}>
                        {block ?? <>Open for <Shard size={11} /> {fmt(m.cost)}</>}
                      </button>
                    ) : (
                      <div className="small faint">{block}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
      <BonusCard />
    </>
  );
}

function Tile({ label, value, sub }: { label: string; value: React.ReactNode; sub?: React.ReactNode }) {
  return <div className="etile"><span className="etile-l">{label}</span><b className="etile-v">{value}</b>{sub !== undefined && <span className="etile-s">{sub}</span>}</div>;
}

function BonusCard() {
  const s = useGame();
  const b = realmBonus(realmOf(s));
  const on = (Object.keys(b) as BonusKey[]).filter((k) => b[k] > 0);
  return (
    <div className="card">
      <div className="label">Bonuses from research, collections and runes</div>
      {on.length ? <div className="wl-bonus">{on.map((k) => <span key={k} className="chip">+{b[k]}% {BONUS_NAME[k]}</span>)}</div>
        : <div className="small muted">None yet. Research in the Clockwork Depths, finish collection sets and equip rune stones to get bonuses that work in every mine.</div>}
    </div>
  );
}

// ---------- Skyreach ----------
function Skyreach() {
  const s = useGame();
  const now = useNow(1000);
  const r = realmOf(s);
  const [site, setSite] = useState(0);
  const [len, setLen] = useState(0);
  const [loot, setLoot] = useState<VoyageLoot | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const unlocked = siteOpen(s, 0);
  return (
    <>
      <div className="card wl-intro" style={{ ["--c" as string]: REALMS[1].color }}>
        <b>How Skyreach works</b>
        <div className="small muted">Send airships to the cloud sites. They bring back bridge parts. Build a bridge to an island and its mine opens. Airships are shared by every mine, so they keep flying wherever you are.</div>
        {!unlocked && <div className="small" style={{ marginTop: 6 }}><Icon name="lock" size={12} /> Open the Abyssal Trench first. Its cliffs are where the first bridge starts.</div>}
      </div>
      <div className="wl-parts">
        {PARTS.map((p) => (
          <div key={p.key} className="wl-part" style={{ ["--c" as string]: p.color }} title={p.blurb}>
            <PartGlyph k={p.key} /><div><b>{fmt(r.parts[p.key])}</b><div className="small muted">{p.name}</div></div>
          </div>
        ))}
      </div>
      <div className="label" style={{ marginTop: 14 }}>Airships ({r.ships.length}/{SHIP_MAX})</div>
      <div className="wl-ships">
        {r.ships.map((sh, i) => {
          const ends = sh ? voyageEnds(sh) : 0;
          const done = sh && now >= ends;
          return (
            <div key={i} className={`card wl-ship ${sh ? "away" : ""}`}>
              <div className="row between"><b>Airship {i + 1}</b><span className="small faint">{sh ? (done ? "Back" : "Flying") : "Docked"}</span></div>
              {sh ? (
                <>
                  <div className="small muted">{VOYAGES[sh.len].name} to {SKY_SITES[sh.site].name}</div>
                  <div className="meter-b" style={{ marginTop: 6 }}><span style={{ width: `${Math.min(100, ((now - sh.at) / (ends - sh.at)) * 100)}%`, background: REALMS[1].color }} /></div>
                  {done ? <button className="btn sm primary" onClick={() => { const l = claimShip(i); if (l) { sfx.rankUp(); setLoot(l); } }}>Unload</button>
                    : <div className="small faint">Back in {countdown(ends - now)}</div>}
                </>
              ) : (
                <button className="btn sm primary" disabled={!siteOpen(s, site)} onClick={() => { const e = launchShip(i, site, len); setErr(e); if (!e) sfx.tap(); }}>
                  Send to {SKY_SITES[site].name}
                </button>
              )}
            </div>
          );
        })}
        {r.ships.length < SHIP_MAX && (
          <div className="card wl-ship add">
            <b>Another airship</b>
            <button className="btn sm" disabled={s.shards < shipCost(r.ships.length)} onClick={() => setErr(buyShip())}><Shard size={11} /> {fmt(shipCost(r.ships.length))}</button>
          </div>
        )}
      </div>
      {err && <div className="small warn-t">{err}</div>}
      <div className="label" style={{ marginTop: 14 }}>Where to send them</div>
      <div className="wl-sites">
        {SKY_SITES.map((st) => {
          const ok = siteOpen(s, st.id);
          return (
            <button key={st.id} className={`card wl-site ${site === st.id ? "on" : ""} ${ok ? "" : "shut"}`} disabled={!ok} onClick={() => setSite(st.id)}>
              <b>{st.name}</b>
              <span className="small muted">{st.blurb}</span>
              <span className="small">{st.parts.map((p) => PARTS.find((x) => x.key === p)!.name).join(" and ")}{st.extra ? `, plus ${st.extra === "runes" ? "rune stones" : st.extra}` : ""}</span>
              {!ok && <span className="small faint"><Icon name="lock" size={11} /> Open {WORLDS[st.after].name} first</span>}
            </button>
          );
        })}
      </div>
      <div className="row gap-s wrap" style={{ marginTop: 8 }}>
        <Seg value={len} onChange={setLen} options={VOYAGES.map((v) => ({ id: v.id, label: `${v.name} · ${v.minutes < 60 ? `${v.minutes} min` : `${v.minutes / 60} h`}` }))} />
        <span className="small faint">Longer trips bring back more for the time.</span>
      </div>
      <div className="label" style={{ marginTop: 16 }}>Bridges</div>
      <div className="wl-bridges">
        {REALMS[1].mines.map((w) => {
          const b = BRIDGES[w];
          const built = r.bridges.includes(w) || isOpen(s, w);
          const block = bridgeBlock(s, w);
          return (
            <div key={w} className={`card wl-bridge ${built ? "built" : ""}`} style={{ ["--c" as string]: WORLDS[w].color }}>
              <div className="row gap-s"><MineEmblem world={w} size={36} dim={!built} /><div className="grow"><b>{b.name}</b><div className="small muted">to {WORLDS[w].name}</div></div></div>
              <div className="small muted">{b.blurb}</div>
              {!built && (Object.entries(b.cost) as [keyof typeof r.parts, number][]).map(([k, n]) => (
                <Meter key={k} label={PARTS.find((p) => p.key === k)!.name} value={r.parts[k]} max={n} right={`${fmt(Math.min(r.parts[k], n))} / ${fmt(n)}`} color={PARTS.find((p) => p.key === k)!.color} />
              ))}
              {built ? <div className="small good"><Icon name="check" size={12} /> Built</div>
                : <button className="btn sm primary" disabled={!!block} onClick={() => { const e = buildBridge(w); setErr(e); if (!e) sfx.rankUp(); }}>{block ?? "Build bridge"}</button>}
            </div>
          );
        })}
      </div>
      {r.voyageLog.length > 0 && (
        <div className="card" style={{ marginTop: 12 }}>
          <div className="label">Recent voyages</div>
          {r.voyageLog.slice(-8).reverse().map(([t, st, l, sum], i) => <div key={i} className="small row between gap-s"><span>{VOYAGES[l].name} to {SKY_SITES[st].name}: {sum}</span><span className="faint">{ago(t)}</span></div>)}
        </div>
      )}
      {loot && (
        <Modal title="Airship back" onClose={() => setLoot(null)}>
          {loot.parts.map(([k, n]) => <div key={k} className="row gap-s"><PartGlyph k={k} /> <b>+{fmt(n)}</b> {PARTS.find((p) => p.key === k)!.name}</div>)}
          {loot.extra && loot.extra.items.map((it, i) => { const c = COLLECTIONS.find((x) => x.key === loot.extra!.key)!; return <div key={i} className="row gap-s"><CollGlyph c={c} i={it} size={22} /> {c.items[it].name} <span className="small" style={{ color: RAR[c.items[it].rar].color }}>{RAR[c.items[it].rar].name}</span></div>; })}
          <div className="row gap-s"><Shard size={14} /> +{fmt(loot.shards)} shards</div>
        </Modal>
      )}
    </>
  );
}

function PartGlyph({ k }: { k: string }) {
  const c = PARTS.find((p) => p.key === k)?.color ?? "#fff";
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      {k === "plank" && <><rect x="3" y="6" width="18" height="5" rx="1" fill={c} /><rect x="3" y="13" width="18" height="5" rx="1" fill={c} opacity=".75" /></>}
      {k === "rope" && <path d="M5 6c4 0 4 4 7 4s3-4 7-4M5 12c4 0 4 4 7 4s3-4 7-4M5 18c4 0 4 0 7 0" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" />}
      {k === "silk" && <path d="M4 15a4 4 0 0 1 4-6 5 5 0 0 1 9 0 4 4 0 0 1 3 7H6a3 3 0 0 1-2-1Z" fill={c} />}
      {k === "stone" && <><path d="M6 14l3-6h7l3 6-4 4H9Z" fill={c} /><path d="M9 21h6M10 3l2-1 2 1" stroke={c} strokeWidth="1.6" strokeLinecap="round" /></>}
    </svg>
  );
}

// ---------- Clockwork ----------
function Clockwork() {
  const s = useGame();
  const r = realmOf(s);
  const [msg, setMsg] = useState<string | null>(null);
  const rows = Math.max(...RESEARCH.map((n) => n.row)) + 1;
  return (
    <>
      <div className="card wl-intro" style={{ ["--c" as string]: REALMS[2].color }}>
        <div className="row between wrap gap-s">
          <div className="grow"><b>How the Clockwork Depths work</b>
            <div className="small muted">Every discovery gives you Insight: 1 for each new Codex entry, 10 for each new mineral and 3 for each new collectible, in any mine. Spend it here. Some research opens the next mine, the rest gives bonuses that work everywhere.</div>
          </div>
          <div className="wl-insight"><Icon name="lens" size={18} /><b>{fmt(r.insight)}</b><span className="small muted">Insight</span></div>
        </div>
      </div>
      {msg && <div className="small warn-t">{msg}</div>}
      <div className="wl-tree" style={{ gridTemplateRows: `repeat(${rows}, auto)` }}>
        {RESEARCH.map((n) => {
          const done = r.research.includes(n.id);
          const block = researchBlock(s, n.id);
          const ready = !done && !block;
          return (
            <div key={n.id} className={`wl-node ${done ? "done" : ready ? "ready" : "shut"} ${n.mine !== undefined ? "gate" : ""}`} style={{ gridRow: n.row + 1, gridColumn: n.col + 1, ["--c" as string]: n.mine !== undefined ? WORLDS[n.mine].color : REALMS[2].color }}>
              {n.mine !== undefined && <MineEmblem world={n.mine} size={28} dim={!done} />}
              <b>{n.name}</b>
              <span className="small muted">{n.blurb}</span>
              {done ? <span className="small good"><Icon name="check" size={11} /> Done</span>
                : <button className="btn sm primary" disabled={!ready} title={block ?? undefined} onClick={() => { const e = doResearch(n.id); setMsg(e); if (!e) sfx.rankUp(); }}>
                    {ready ? <>Research · {fmt(n.cost)}</> : <span className="small">{block?.startsWith("Needs") ? `${fmt(n.cost)} Insight` : block}</span>}
                  </button>}
            </div>
          );
        })}
      </div>
    </>
  );
}

// ---------- collections ----------
function Collections() {
  const s = useGame();
  const r = realmOf(s);
  const [open, setOpen] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const slots = runeSlots(r);
  const c = open ? COLLECTIONS.find((x) => x.key === open)! : null;
  return (
    <>
      <div className="card">
        <div className="row between wrap gap-s">
          <div><div className="label" style={{ margin: 0 }}>Rune slots ({r.runes.length}/{slots})</div><div className="small muted">Equip rune stones for their bonus. More slots come from research.</div></div>
          <div className="row gap-s">
            {Array.from({ length: 3 }, (_, i) => {
              const ru = r.runes[i];
              const rc = COLLECTIONS.find((x) => x.key === "runes")!;
              return <span key={i} className={`wl-slot ${i < slots ? "" : "shut"}`} title={ru !== undefined ? rc.items[ru].name : i < slots ? "Empty" : "Locked"}>{ru !== undefined ? <CollGlyph c={rc} i={ru} size={30} /> : i < slots ? "" : <Icon name="lock" size={12} />}</span>;
            })}
          </div>
        </div>
      </div>
      <div className="wl-colls">
        {COLLECTIONS.map((cd) => {
          const u = Object.keys(r.coll[cd.key] ?? {}).length;
          const n = Object.values(r.coll[cd.key] ?? {}).reduce((a, b) => a + b, 0);
          const t = collTier(r, cd.key);
          return (
            <button key={cd.key} className="card wl-coll" style={{ ["--c" as string]: cd.color }} onClick={() => setOpen(cd.key)}>
              <div className="row gap-s"><CollGlyph c={cd} i={11} size={34} dim={!u} /><div className="grow" style={{ textAlign: "left" }}><b>{cd.name}</b><div className="small muted">{cd.from}</div></div></div>
              <Meter label={`${u} / ${cd.items.length} found`} value={u} max={cd.items.length} right={`${fmt(n)} total`} color={cd.color} />
              <div className="small">{t ? <>Set bonus: <b>+{cd.tiers[t - 1]}% {BONUS_NAME[cd.bonus]}</b></> : <span className="faint">Find 4 for +{cd.tiers[0]}% {BONUS_NAME[cd.bonus]}</span>}</div>
            </button>
          );
        })}
      </div>
      {c && (
        <Modal title={c.name} wide onClose={() => { setOpen(null); setMsg(null); }}>
          <p className="small muted" style={{ marginTop: 0 }}>{c.blurb} <b>Found by:</b> {c.from}</p>
          <div className="wl-tiers">
            {c.tiers.map((p, i) => <span key={i} className={`chip ${collTier(r, c.key) > i ? "on" : ""}`}>{[4, 8, 12][i]} found: +{p}% {BONUS_NAME[c.bonus]}</span>)}
          </div>
          {msg && <div className="small warn-t">{msg}</div>}
          <div className="wl-items">
            {c.items.map((it, i) => {
              const n = r.coll[c.key]?.[i] ?? 0;
              const first = r.collFirst[`${c.key}:${i}`];
              const eq = c.key === "runes" && r.runes.includes(i);
              return (
                <div key={i} className={`wl-item ${n ? "" : "shut"} ${eq ? "eq" : ""}`} style={{ ["--c" as string]: RAR[it.rar].color }}>
                  <CollGlyph c={c} i={i} size={44} dim={!n} />
                  <b className="small">{n ? it.name : "???"}</b>
                  <span className="small" style={{ color: RAR[it.rar].color }}>{RAR[it.rar].name}</span>
                  {n > 0 && <span className="small muted">{c.key === "runes" ? it.blurb : it.blurb}</span>}
                  {n > 0 && <span className="small faint">×{fmt(n)}{first ? ` · first ${ago(first)}` : ""}</span>}
                  {c.key === "runes" && n > 0 && <button className={`btn sm ${eq ? "" : "primary"}`} onClick={() => setMsg(toggleRune(i))}>{eq ? "Take off" : "Equip"}</button>}
                </div>
              );
            })}
          </div>
          {c.key === "runes" && <div className="small faint" style={{ marginTop: 8 }}>{RUNE_BONUS.length} runes. Each one's bonus only counts while it's in a slot.</div>}
        </Modal>
      )}
    </>
  );
}

/** A small drawing for each collectible, tinted by rarity and varied by item. */
export function CollGlyph({ c, i, size = 32, dim }: { c: CollectionDef; i: number; size?: number; dim?: boolean }) {
  const it = c.items[i];
  const col = dim ? "#4a505e" : RAR[it.rar].color;
  const hue = (i * 47) % 360;
  const acc = dim ? "#3a3f4a" : `hsl(${hue} 70% 65%)`;
  const k = c.key;
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" className="coll-glyph">
      {k === "fossils" && <><ellipse cx="16" cy="17" rx="12" ry="10" fill={col} opacity=".3" /><path d="M16 17m-1 0a1 1 0 1 1 2 0a3 3 0 1 1-6 0a5 5 0 1 1 10 0a7 7 0 1 1-14 0" fill="none" stroke={col} strokeWidth="1.8" strokeLinecap="round" /></>}
      {k === "geodes" && <><circle cx="16" cy="16" r="12" fill="#5d5448" opacity={dim ? 0.4 : 1} /><circle cx="16" cy="16" r="8.5" fill={acc} opacity=".85" />{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M16 8.5 L17.5 12 L14.5 12 Z" fill="#fff" opacity=".7" transform={`rotate(${a} 16 16)`} />)}</>}
      {k === "meteorites" && <><path d="M6 18c0-6 5-11 11-11 5 0 9 4 9 9 0 6-5 10-11 10-5 0-9-3-9-8Z" fill={col} opacity=".9" /><circle cx="13" cy="15" r="2.2" fill="#000" opacity=".3" /><circle cx="20" cy="19" r="3" fill="#000" opacity=".25" /><circle cx="19" cy="12" r="1.4" fill="#000" opacity=".3" /><path d="M4 6l5 5M2 11l4 3" stroke={acc} strokeWidth="1.5" strokeLinecap="round" /></>}
      {k === "runes" && <><path d="M8 4h16l3 10-3 14H8L5 14Z" fill="#6a6458" opacity={dim ? 0.4 : 1} /><path d={["M16 8v16M11 12l5 4 5-4", "M11 9l10 14M21 9L11 23", "M16 8l6 8-6 8-6-8Z", "M11 8v16M11 16h10M21 8v16"][i % 4]} fill="none" stroke={col} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></>}
      {k === "feathers" && <><path d="M8 27C8 16 14 6 25 4c-1 11-8 19-17 23Z" fill={acc} opacity=".85" /><path d="M8 27L22 8" stroke={col} strokeWidth="1.6" strokeLinecap="round" /></>}
      {k === "clockwork" && <><g fill={col}>{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <rect key={a} x="14.5" y="3" width="3" height="5" rx=".6" transform={`rotate(${a} 16 16)`} />)}</g><circle cx="16" cy="16" r="9" fill={col} opacity=".55" /><circle cx="16" cy="16" r="3" fill="#0b0d12" /></>}
      {k === "marbles" && <><circle cx="16" cy="16" r="12" fill={acc} opacity=".55" /><path d="M8 14c4-4 8 4 16-2M9 20c5-3 8 3 14-1" fill="none" stroke={col} strokeWidth="2" strokeLinecap="round" /><circle cx="12" cy="11" r="2.5" fill="#fff" opacity=".7" /></>}
    </svg>
  );
}
