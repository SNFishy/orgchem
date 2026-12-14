// Mine quests and the weekly mine boss.
import { useState } from "react";
import { WORLD, crystal } from "../gen/catalog";
import { ITEM_BY_ID, tapPower } from "../game/defs";
import { chestReady, claimQuest, ensureBoss, ensureQuests, openChest, strikeBoss, takeBossLoot, theme, type BossLoot } from "../game/quests";
import { useGame } from "../game/store";
import { Modal, Thumb, TierBadge, VariantTag, countdown, dateStr, fmt, useNow } from "./common";
import { Meter } from "./MineArt";
import { Shard, Icon } from "./icons";
import { sfx } from "./sfx";
import { SEEDS } from "../game/extras-data";

const nextMonday = () => {
  const d = new Date();
  d.setHours(24, 0, 0, 0);
  while (d.getDay() !== 1) d.setDate(d.getDate() + 1);
  return d.getTime();
};
const midnight = () => { const d = new Date(); d.setHours(24, 0, 0, 0); return d.getTime(); };

/** A craggy boss silhouette, tinted per mine. */
export function BossArt({ world = WORLD, size = 120, hurt = 0 }: { world?: number; size?: number; hurt?: number }) {
  const c = theme(world).color;
  const peaks = [
    "M10 92 L22 48 L34 58 L46 20 L60 40 L72 14 L86 44 L98 36 L110 92 Z",
    "M10 92 L18 56 L30 62 L40 26 L52 44 L62 10 L74 40 L88 22 L110 92 Z",
    "M10 92 L24 60 L36 34 L48 50 L60 12 L72 46 L84 30 L98 58 L110 92 Z",
    "M10 92 L20 64 L32 40 L44 58 L58 24 L70 50 L84 20 L100 60 L110 92 Z",
  ][world % 4];
  return (
    <svg className={`boss-art ${hurt ? "hurt" : ""}`} key={hurt} width={size} height={size * 0.8} viewBox="0 0 120 96" aria-hidden>
      <path d={peaks} fill={`color-mix(in srgb, ${c} 32%, #151821)`} stroke={c} strokeWidth="2" strokeLinejoin="round" />
      <path d="M30 92 L44 64 L60 72 L76 60 L90 92 Z" fill={`color-mix(in srgb, ${c} 18%, #11141b)`} />
      <rect x="44" y="52" width="9" height="5" rx="2" fill={c} />
      <rect x="67" y="52" width="9" height="5" rx="2" fill={c} />
      <path d="M48 70 L72 70" stroke={c} strokeWidth="2" strokeLinecap="round" opacity=".6" />
    </svg>
  );
}

export function BossPanel({ compact = false }: { compact?: boolean }) {
  const s = useGame();
  const now = useNow(1000);
  const b = ensureBoss(s);
  const th = theme();
  const [hurt, setHurt] = useState(0);
  const [pop, setPop] = useState<{ n: number; crit: boolean; k: number } | null>(null);
  const [loot, setLoot] = useState<BossLoot | null>(null);
  const strike = () => {
    const d = strikeBoss();
    if (!d) return;
    sfx.tap();
    setHurt((x) => x + 1);
    setPop({ n: Math.abs(d), crit: d < 0, k: Date.now() });
    const l = takeBossLoot();
    if (l) { sfx.fuse(); setLoot(l); }
  };
  const wins = s.x.bossWins?.[WORLD] ?? 0;
  const left = nextMonday() - now;
  return (
    <div className={`boss ${compact ? "compact" : ""} ${b.won ? "won" : ""}`} style={{ ["--bc" as string]: th.color }}>
      <div className="boss-top">
        <div className="boss-art-w">
          <BossArt size={compact ? 92 : 130} hurt={hurt} />
          {pop && <span key={pop.k} className={`boss-pop ${pop.crit ? "crit" : ""}`}>{pop.crit ? "Crit! " : "−"}{fmt(pop.n)}</span>}
        </div>
        <div className="grow" style={{ minWidth: 0 }}>
          <div className="label" style={{ marginBottom: 2 }}>Weekly boss</div>
          <h3 className="boss-n">{th.boss}</h3>
          {!compact && <p className="small muted" style={{ margin: "2px 0 8px" }}>{th.bossBlurb}</p>}
          <Meter label={b.won ? "Defeated" : "Health"} value={b.won ? 0 : b.hp} max={b.max} right={b.won ? `Back in ${countdown(left)}` : `${fmt(b.hp)} / ${fmt(b.max)}`} color={th.color} />
          <div className="boss-act">
            <button className="btn primary" disabled={b.won} onClick={strike}><Icon name="hammer" size={14} /> Strike · {fmt(tapPower(s.up.hammer) * 4)}</button>
            <span className="small muted">{b.won ? `Defeated ${wins} time${wins === 1 ? "" : "s"}` : `${countdown(left)} left this week`}</span>
          </div>
        </div>
      </div>
      {!compact && (
        <>
          <div className="boss-how">
            <div><b>Forging</b><span>Every crystal hits it, harder for rarer ones</span></div>
            <div><b>New entries</b><span>5 damage each</span></div>
            <div><b>Silver or better</b><span>12 damage each</span></div>
            <div><b>Quests</b><span>6% of its health each, 12% for the chest</span></div>
          </div>
          <div className="boss-stats">
            <span>This week <b>{fmt(b.dmg)}</b> damage</span>
            <span>Strikes <b>{fmt(b.strikes)}</b></span>
            <span>Wins here <b>{fmt(wins)}</b></span>
            <span>Reward <b><Shard size={11} /> {fmt(Math.round(b.max * 1.5))}</b>, an Epic or better Silver+ crystal, a Royal Geode, a potion, a seed and the "{th.badge}" badge</span>
          </div>
          {b.log.length > 0 && (
            <div className="boss-log">
              <div className="label">Past wins</div>
              {[...b.log].reverse().slice(0, 6).map(([at, max, name], i) => (
                <div key={i} className="row between small"><span>{dateStr(at)} · {name}</span><span className="muted">{fmt(max)} health</span></div>
              ))}
            </div>
          )}
        </>
      )}
      {loot && (
        <Modal onClose={() => setLoot(null)} title={`${th.boss} defeated!`}>
          <div className="row gap" style={{ alignItems: "center" }}>
            <Thumb id={loot.id} variant={loot.v} size={96} />
            <div className="col gap-s">
              <b>{crystal(loot.id).name}</b>
              <div className="row gap-s"><TierBadge tier={crystal(loot.id).tier} /><VariantTag v={loot.v} /></div>
              <span className="small muted">+{fmt(loot.shards)} shards · Royal Geode · {ITEM_BY_ID[loot.potion]?.name ?? "Potion"} · {SEEDS[loot.seed]?.name ?? "Seed"}</span>
              <span className="small">New badge: <b>{th.badge}</b></span>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

export function QuestsPanel({ compact = false }: { compact?: boolean }) {
  const s = useGame();
  const now = useNow(1000);
  const q = ensureQuests(s);
  const th = theme();
  const ready = chestReady(q);
  const claimed = q.list.filter((c) => c.claimed).length;
  return (
    <div className={`quests ${compact ? "compact" : ""}`} style={{ ["--bc" as string]: th.color }}>
      <div className="row between wrap gap-s" style={{ marginBottom: 10 }}>
        <div>
          <div className="label" style={{ marginBottom: 2 }}>Mine quests</div>
          <h3 style={{ margin: 0 }}>From {th.giver}, {th.giverRole}</h3>
        </div>
        <span className="small muted">New quests in {countdown(midnight() - now)}</span>
      </div>
      <div className="qlist">
        {q.list.map((c) => (
          <div key={c.id} className={`qrow ${c.done ? "done" : ""} ${c.claimed ? "claimed" : ""}`}>
            <span className="qcheck">{c.done ? <Icon name="check" size={13} /> : null}</span>
            <div className="grow" style={{ minWidth: 0 }}>
              <div className="qlabel">{c.label}</div>
              <Meter label={<span className="small muted">{fmt(c.progress)} / {fmt(c.target)}</span>} value={c.progress} max={c.target} right={<span className="small"><Shard size={10} /> {fmt(c.shards)}</span>} color={th.color} />
            </div>
            {c.claimed ? <span className="small muted">Claimed</span> : <button className="btn sm primary" disabled={!c.done} onClick={() => { claimQuest(c.id); sfx.coin(); }}>Claim</button>}
          </div>
        ))}
      </div>
      <div className={`qchest ${ready ? "ready" : ""} ${q.chest ? "open" : ""}`}>
        <span className="qchest-i"><Icon name="token" size={18} /></span>
        <div className="grow">
          <b>{q.chest ? "Chest opened" : "Quest chest"}</b>
          <span className="small muted">{q.chest ? "Come back tomorrow for three more." : `Claim all three to open it: shards, a potion, a geode and a big hit on the boss. ${claimed}/3 claimed.`}</span>
        </div>
        {!q.chest && <button className="btn sm primary" disabled={!ready} onClick={() => { if (openChest()) sfx.achievement(); }}>Open</button>}
      </div>
      {!compact && <p className="small faint" style={{ marginBottom: 0 }}>{fmt(q.done)} quests done and {fmt(q.chests)} chests opened in this mine.</p>}
    </div>
  );
}
