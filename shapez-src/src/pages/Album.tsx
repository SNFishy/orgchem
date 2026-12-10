import { useMemo } from "react";
import { useStore, setState } from "../store";
import { collection } from "../collection";
import { album, SET_XP, eventProgress } from "../album";
import { ShapeIcon } from "../shape/ShapeIcon";
import { Card, Shape, Bar, toast } from "../ui/common";

export function EventBanner({ compact }: { compact?: boolean }) {
  const s = useStore(x => x);
  const cards = useMemo(() => collection(s), [s]);
  const { ev, got, done } = eventProgress(cards);
  const claimed = !!s.claimed?.[`event:${ev.id}`];
  const days = Math.max(0, Math.ceil((ev.end - Date.now()) / 864e5));
  const claim = () => { setState(x => ({ ...x, bonusXp: (x.bonusXp ?? 0) + ev.xp, claimed: { ...x.claimed, [`event:${ev.id}`]: true } })); toast(`+${ev.xp} XP: ${ev.name} complete!`); };
  return (
    <section className={`event-banner card ${compact ? "compact" : ""}`} style={{ ["--accent" as string]: ev.color } as React.CSSProperties}>
      <div className="ev-art"><ShapeIcon code={ev.icon} size={compact ? 64 : 96} /></div>
      <div className="grow">
        <div className="eyebrow">Event · {days} day{days === 1 ? "" : "s"} left</div>
        <h2>{ev.name}</h2>
        <p className="small muted">{ev.desc}: {ev.goal} new cards this month for <b>+{ev.xp} XP</b> and a {ev.name} stamp on every card that counts.</p>
        <Bar value={got.length / ev.goal} tone="gold" />
        <div className="row between center top-s">
          <span className="small">{Math.min(got.length, ev.goal)} / {ev.goal}</span>
          {done && !claimed && <button className="btn primary" onClick={claim}>Claim reward</button>}
          {claimed && <span className="pill good">Claimed</span>}
        </div>
        {!compact && got.length > 0 && <div className="row wrap gap-s top-s">{got.map(c => <Shape key={c.code} code={c.code} size={40} />)}</div>}
      </div>
    </section>
  );
}

export function Album() {
  const s = useStore(x => x);
  const cards = useMemo(() => collection(s), [s]);
  const sets = useMemo(() => album(cards), [cards]);
  const done = sets.reduce((a, x) => a + x.tier, 0);
  return (
    <div className="page">
      <div className="page-h"><div><h1>Card album</h1><p className="muted">Sets of cards that have something in common. Each set has bronze, silver and gold pages worth {SET_XP.join(", ")} XP.</p></div><span className="pill">{done} / {sets.length * 3} pages filled</span></div>
      <EventBanner />
      <div className="album-grid">
        {sets.map(({ set, members, tier, next }) => (
          <section key={set.id} className={`album-set card t${tier}`}>
            <header className="row gap center">
              <ShapeIcon code={set.icon} size={52} />
              <div className="grow"><b>{set.name}</b><div className="small muted">{set.desc}</div></div>
              <div className="medals">{[0, 1, 2].map(i => <i key={i} className={`m m${i} ${tier > i ? "on" : ""}`} title={`${["Bronze", "Silver", "Gold"][i]}: ${set.tiers[i]} cards`} />)}</div>
            </header>
            <Bar value={next ? members.length / next : 1} tone={tier >= 2 ? "gold" : "cyan"} />
            <div className="small muted">{members.length} card{members.length === 1 ? "" : "s"}{next ? ` · ${next - members.length} more for ${["bronze", "silver", "gold"][tier]}` : " · complete"}</div>
            <div className="album-slots">
              {Array.from({ length: Math.max(set.tiers[Math.min(tier, 2)], 1) }, (_, i) => members[i]
                ? <span key={i} className="slot full" style={{ ["--accent" as string]: members[i].rarity.color } as React.CSSProperties}><Shape code={members[i].code} size={40} /></span>
                : <span key={i} className="slot">?</span>).slice(0, 12)}
              {members.length > 12 && <span className="slot more">+{members.length - 12}</span>}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
