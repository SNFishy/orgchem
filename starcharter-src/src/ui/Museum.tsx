// The Museum: pedestals of rising rarity unlock as your collection level grows. Anything you
// put on display earns Stardust from visitors, and rarer pedestals multiply it.
import { Ico, Glyph } from "./icons";
import { useMemo, useState } from "react";
import { MUSEUM_CAP_H, PEDESTALS, MYTHS, SEASONAL, HYBRIDS, mutationOf, rarityColor, specialPlanet } from "../gen/collect";
import { TIERS } from "../gen/catalog";
import { colStats, collectMuseum, museumItem, museumOptions, museumPending, museumRate, pedestalOf, placeInMuseum, slotRate, type MuseumItem } from "../game/collect";
import { useGame } from "../game/store";
import { Empty, Modal, Portrait, Progress, VariantTag, fmt, useNow } from "./common";
import { MiniArt } from "./Garden";
import { sfx } from "./sfx";

export function ItemArt({ it, size }: { it: MuseumItem; size: number }) {
  const [k, a] = it.ref.split(":");
  if (it.icon) { const [sd, idx] = it.icon.split("-").map(Number); return <MiniArt seed={sd} idx={idx} size={size} v={it.v} mut={it.mut} />; }
  if (k === "myth") return <Portrait planet={specialPlanet("myth", MYTHS[+a])} size={size} variant={it.v} mut={it.mut} />;
  if (k === "season") return <Portrait planet={specialPlanet("season", SEASONAL[+a])} size={size} variant={it.v} mut={it.mut} />;
  if (k === "hybrid") return <Portrait planet={specialPlanet("hybrid", HYBRIDS[+a])} size={size} variant={it.v} mut={it.mut} />;
  return <Portrait planet={it.planet} size={size} variant={it.v} mut={it.mut} />;
}

export function Museum() {
  const s = useGame();
  const now = useNow(1000);
  const st = colStats(s);
  const [pick, setPick] = useState<number | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const rate = museumRate(s);
  const pending = museumPending(s, now);
  const nextPed = PEDESTALS.find((p) => p.need > st.level);
  const prevNeed = [...PEDESTALS].reverse().find((p) => p.need <= st.level)?.need ?? 0;
  const capped = (now - s.col.museumLast) / 3600000 >= MUSEUM_CAP_H;
  let slot = 0;
  return (
    <div className="page museum-page">
      <div className="page-head"><h1>Museum</h1></div>
      <div className="museum-hero">
        <div>
          <div className="label">Collection level</div>
          <div className="mh-level">{fmt(st.level)}</div>
          {nextPed ? (
            <>
              <Progress value={st.level - prevNeed} max={nextPed.need - prevNeed} />
              <div className="muted small">{fmt(nextPed.need - st.level)} more to unlock <b style={{ color: nextPed.color }}>{nextPed.name}</b> pedestals</div>
            </>
          ) : <div className="muted small">Every pedestal unlocked.</div>}
        </div>
        <div>
          <div className="label">Visitors</div>
          <div className="mh-level">{fmt(rate * 3)}<small>/h</small></div>
          <div className="muted small">earning ✦ {fmt(rate)} an hour · {fmt(s.col.museumEarned)} so far</div>
        </div>
        <div className="mh-collect">
          <div className="label">Ticket sales</div>
          <div className="mh-level gold">✦ {fmt(pending)}</div>
          <button className="btn primary" disabled={!pending} onClick={() => { const n = collectMuseum(); if (n) sfx.coin(); }}>Collect</button>
          {capped && <div className="muted small">Full. The till holds {MUSEUM_CAP_H} hours.</div>}
        </div>
      </div>
      <p className="lead">Your collection level goes up with everything you collect: Codex entries, mini planets, mutations, moons, creatures, myths and more. Higher levels open rarer pedestals, and a rarer pedestal multiplies what its item earns.</p>
      {msg && <div className="banner warn" onClick={() => setMsg(null)}>{msg}</div>}
      {PEDESTALS.map((ped) => {
        const locked = st.level < ped.need;
        const first = slot;
        slot += ped.slots;
        return (
          <section key={ped.tier} className={`hall ${locked ? "locked" : ""}`} style={{ ["--pc" as string]: ped.color }}>
            <div className="hall-h">
              <span className="hall-name">{ped.name} hall</span>
              <span className="muted small">×{ped.mult} earnings{locked ? ` · unlocks at level ${fmt(ped.need)}` : ""}</span>
            </div>
            <div className="pedestals">
              {Array.from({ length: ped.slots }, (_, k) => first + k).map((i) => {
                const ref = s.col.museum[i];
                const it = ref ? museumItem(s, ref) : null;
                return (
                  <button key={i} className={`pedestal t${ped.tier} ${it ? "full" : ""}`} disabled={locked} onClick={() => setPick(i)}>
                    <div className="ped-item">
                      {locked ? <span className="ped-lock"><Glyph name="lock" size={26} /></span> : it ? <ItemArt it={it} size={92} /> : <span className="ped-empty">+</span>}
                    </div>
                    <div className="ped-top" />
                    <div className="ped-col" />
                    <div className="ped-base" />
                    <div className="ped-label">
                      {it ? <><b>{it.name}</b><small>{it.sub} · ✦ {fmt(slotRate(s, i))}/h</small></> : <small>{locked ? `Level ${fmt(ped.need)}` : "Empty pedestal"}</small>}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
      {pick !== null && <PickItem slot={pick} onClose={() => setPick(null)} onErr={setMsg} />}
    </div>
  );
}

function PickItem({ slot, onClose, onErr }: { slot: number; onClose: () => void; onErr: (m: string) => void }) {
  const s = useGame();
  const [q, setQ] = useState("");
  const opts = useMemo(() => museumOptions(s), [s.updated, s.col.specials.length]);
  const ped = pedestalOf(slot);
  const cur = s.col.museum[slot];
  const list = opts.filter((o) => !q || `${o.name} ${o.sub}`.toLowerCase().includes(q.toLowerCase())).slice(0, 120);
  const put = (ref: string | null) => { const e = placeInMuseum(slot, ref); if (e) onErr(e); else sfx.coin(); onClose(); };
  return (
    <Modal onClose={onClose} wide title={`${ped.name} pedestal · ×${ped.mult}`}>
      <div className="filters">
        <input className="input" placeholder="Search your collection…" value={q} onChange={(e) => setQ(e.target.value)} />
        {cur && <button className="btn" onClick={() => put(null)}>Take down</button>}
      </div>
      {!list.length ? <Empty icon="g:card:#e8d8b0" title="Nothing to show yet" body="Scan planets and grow minis to fill your museum." /> : (
        <div className="pick-grid">
          {list.map((o) => (
            <button key={o.ref} className="pick-item" onClick={() => put(o.ref)} style={{ ["--c" as string]: TIERS[Math.min(5, o.tier)].color }}>
              <ItemArt it={o} size={64} />
              <b>{o.name}</b>
              <small>{o.v ? <VariantTag v={o.v} small /> : null} {o.mut ? <Ico i={`mut:${o.mut}`} size={14} /> : null} {o.sub}</small>
              <span className="pi-v" style={{ color: rarityColor(Math.min(5, o.tier)) }}>✦ {fmt(o.value * ped.mult * 0.25)}/h</span>
            </button>
          ))}
        </div>
      )}
    </Modal>
  );
}
