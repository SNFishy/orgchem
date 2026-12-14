import { useState, type ReactNode } from "react";
import { ALL_ITEMS, ITEM, RARITY, RECIPES, REBORN_POOL } from "../game/items";
import { ECON, ascGain, headLife, ppFor, prestigeGain, priceStepOf, reincGain, rewardLuck, shardsFor } from "../game/econ";
import { fmt, fmtTime, int, lg, money, ordinal, pct } from "../game/num";
import { modeOf } from "../game/modes";
import { rewardWeight } from "../game/pacing";
import { UPGRADES, upgCost, CUR_NAME, CUR_SHORT, type Currency } from "../game/tree";
import { useGame } from "./hooks";
import { Bar, Card, ItemMeta, PageHead, Seg, Stat, Thumb, Toggle, Empty } from "./common";
import { Icon } from "./icons";
import { setUI } from "./uiState";
import { sfx } from "./sfx";

export function RebirthPage() {
  const g = useGame();
  const s = g.save;
  const m = modeOf(s.mode);
  const pLog = g.priceLog();
  const cLog = lg(g.cash);
  const lives = g.livesNow();
  const prog = Math.max(0, Math.min(1, isFinite(cLog) ? cLog / pLog : 0));
  const pg = prestigeGain(s.life), ag = ascGain(s.prestiges), rg = reincGain(s.ascensions);
  const [confirm, setConfirm] = useState<string | null>(null);
  const ask = (k: string, f: () => void) => { if (confirm === k) { f(); setConfirm(null); } else { setConfirm(k); setTimeout(() => setConfirm((c) => (c === k ? null : c)), 4000); } };
  const pool = REBORN_POOL.filter((d) => (d.lifeReq ?? 0) <= s.life + Math.max(1, lives));
  const luck = rewardLuck(s.mode, s.lv);
  const w = pool.map((d) => rewardWeight(d, s.life + Math.max(1, lives), luck));
  const tw = w.reduce((a, b) => a + b, 0);
  const odds = pool.map((d, i) => [d, w[i] / tw] as const).sort((a, b) => b[1] - a[1]);
  const nextUnlock = REBORN_POOL.filter((d) => (d.lifeReq ?? 0) > s.life).sort((a, b) => (a.lifeReq ?? 0) - (b.lifeReq ?? 0))[0];
  const step = Math.pow(10, priceStepOf(s.lv));
  const rolls = 1 + (s.lv.bounty ?? 0);
  const ms = s.history.lifeMs;
  const avg = ms.length ? ms.slice(-50).reduce((a, b) => a + b, 0) / Math.min(50, ms.length) : 0;
  return (
    <>
      <PageHead icon="rebirth" color={m.color} label={`Rebirth · ${m.name}`} title={`${ordinal(s.life + 1)} life is next`} sub={`Sell your shop machines and start again with a new rebirth reward. Every ×${fmt(step)} over the price skips one more life.`}>
        <button className={"btn big" + (lives > 0 ? " good-btn" : "")} disabled={lives <= 0} onClick={() => { if (g.rebirth()) sfx("rebirth"); }}><Icon name="rebirth" size={16} />Rebirth{lives > 1 ? ` +${int(lives)} lives` : ""}</button>
      </PageHead>
      <div className="stats-row">
        <Stat c={m.color} label="Rebirth price" value={money(g.price())} sub={`life ${s.life.toLocaleString()} now`} />
        <Stat c="var(--good)" label="Lives if you rebirth now" value={int(lives)} sub={lives > 0 ? "ready" : `${pct(prog, 0)} of the way`} />
        <Stat c="var(--accent)" label="This life" value={fmtTime(Date.now() - s.starts.life)} sub={avg ? `average ${fmtTime(avg)}` : "first life"} />
        <Stat c="var(--gold)" label="Reward rolls" value={rolls} sub={`luck ×${luck.toFixed(2)} · +1 for 25+ lives`} />
        <Stat c="var(--cyan)" label="Rebirths" value={int(s.c.all.rebirths)} sub={`${int(s.c.all.skipped)} lives skipped`} />
      </div>
      <div className="grid2">
        <Card title="Progress to the next life" sub="Measured in powers of ten, so the bar moves steadily">
          <Bar value={prog} color={lives > 0 ? "var(--good)" : m.color} label={lives > 0 ? `Ready · +${int(lives)} ${lives === 1 ? "life" : "lives"}` : `${pct(prog, 0)}`} right={`${money(g.cash)} / ${money(g.price())}`} />
          <div style={{ marginTop: 10 }}>
            {g.autoRebirthUnlocked() ? (
              <Toggle label="Autorebirth" sub="Rebirths for you when enough lives are ready" checked={s.settings.autoRebirth} onChange={(v) => { s.settings.autoRebirth = v; g.emit(); }}>
                <span className="row gap-s small muted" onClick={(e) => e.preventDefault()}>at <input className="input sm num-in" type="number" min={1} max={100000} value={s.settings.rebirthLives} onChange={(e) => { s.settings.rebirthLives = Math.max(1, +e.target.value || 1); g.emit(); }} /> lives</span>
              </Toggle>
            ) : <div className="toggle"><div className="grow"><div>Autorebirth</div><div className="muted small">Unlocks after 50 lives on this mode ({Math.min(50, s.c.all.lives)}/50)</div></div><Icon name="lock" size={16} className="faint" /></div>}
            <Toggle label="Rebuild my layout after each rebirth" sub={`${s.blueprint.length} machines in the saved layout`} checked={s.settings.autoBuild} onChange={(v) => { s.settings.autoBuild = v; g.emit(); }} />
          </div>
          <div className="row gap-s wrap" style={{ marginTop: 10 }}>
            <button className="btn sm" onClick={() => { g.saveBlueprint(); g.toast("Layout saved", "good"); }}>Save layout now ({s.placed.length})</button>
            <button className="btn sm ghost" onClick={() => { s.blueprint = []; g.toast("Saved layout cleared", "info"); g.emit(); }}>Forget layout</button>
          </div>
        </Card>
        <Card title="Reward odds" sub={nextUnlock ? <>Next new reward: <b>{nextUnlock.name}</b> at life {nextUnlock.lifeReq}</> : "Every reward is in the pool"} right={<span className="pill">{pool.length} in pool</span>}>
          <div className="odds">
            {odds.slice(0, 10).map(([d, p]) => (
              <button key={d.id} className="odd" onClick={() => setUI({ previewId: d.id })}>
                <Thumb id={d.id} size={30} />
                <span className="grow"><span className="odd-n" style={{ color: RARITY[d.rarity].color }}>{d.name}</span><span className="odd-bar"><i style={{ width: `${Math.min(100, (p / odds[0][1]) * 100)}%`, background: RARITY[d.rarity].color }} /></span></span>
                <span className="num small">{(p * 100).toFixed(p < 0.01 ? 2 : 1)}%</span>
              </button>
            ))}
            {odds.length > 10 && <p className="muted small">…and {odds.length - 10} more.</p>}
          </div>
        </Card>
      </div>
      <h2 className="sec-title">Bigger resets</h2>
      <div className="grid3">
        <LayerCard icon="prestige" c="var(--gold)" name="Prestige" count={s.prestiges} value={s.life / ECON.prestigeLives} need={`Life ${s.life.toLocaleString()} / ${ECON.prestigeLives.toLocaleString()}`}
          desc={<>Resets lives, cash and rebirth rewards{(s.lv["a-keep"] ?? 0) ? " (Heirlooms keeps rewards)" : ""}. Keeps Prestige upgrades, Foundry crafts and pod items. Each prestige adds ×{fmt(Math.pow(10, ECON.prestigeCountLog))} income.</>}
          btn={<button className="btn block gold-btn" disabled={!pg} onClick={() => ask("p", () => { g.prestige(); sfx("prestige"); })}>{confirm === "p" ? "Tap again to confirm" : pg ? `Prestige +${pg} · +${ppFor(pg, s.life, s.mode, s.lv)} PP` : "Prestige"}</button>}
          extra={<>{(s.lv["a-auto"] ?? 0) > 0 && <Toggle label="Auto prestige" checked={s.settings.autoPrestige} onChange={(v) => { s.settings.autoPrestige = v; g.emit(); }}><span className="row gap-s small muted" onClick={(e) => e.preventDefault()}>at <input className="input sm num-in" type="number" min={1000} value={s.settings.prestigeAt} onChange={(e) => { s.settings.prestigeAt = Math.max(1000, +e.target.value || 1000); g.emit(); }} /></span></Toggle>}
            {headLife(s.lv) > 0 && <p className="muted small">Head Start: you begin at life {headLife(s.lv)}.</p>}</>} />
        <LayerCard icon="ascend" c="var(--cyan)" name="Ascension" count={s.ascensions} value={s.prestiges / ECON.ascPrestiges} need={`${s.prestiges.toLocaleString()} / ${ECON.ascPrestiges.toLocaleString()} prestiges`}
          desc={<>Resets prestiges, Prestige Points and upgrades, crafts and pod items. Keeps Tempered items and Ascension upgrades. Each ascension adds ×1e{ECON.ascCountLog} income.</>}
          btn={<button className="btn block cyan-btn" disabled={!ag} onClick={() => ask("a", () => { g.ascend(); sfx("prestige"); })}>{confirm === "a" ? "Tap again to confirm" : ag ? `Ascend +${ag} · +${shardsFor(ag, s.prestiges, s.lv)} Shards` : "Ascend"}</button>} />
        <LayerCard icon="reinc" c="var(--pink)" name="Reincarnation" count={s.reincarnations} value={s.ascensions / ECON.reincAscensions} need={`${s.ascensions} / ${ECON.reincAscensions} ascensions`}
          desc={<>Resets everything except Karma upgrades and Reincarnation items. Each reincarnation adds ×1e{ECON.reincCountLog} income.</>}
          btn={<button className="btn block pink-btn" disabled={!rg} onClick={() => ask("r", () => { g.reincarnate(); sfx("prestige"); })}>{confirm === "r" ? "Tap again to confirm" : rg ? `Reincarnate · +${rg} Karma` : "Reincarnate"}</button>} />
      </div>
    </>
  );
}

function LayerCard({ icon, c, name, count, value, need, desc, btn, extra }: { icon: string; c: string; name: string; count: number; value: number; need: string; desc: ReactNode; btn: ReactNode; extra?: ReactNode }) {
  return (
    <section className="card layer-card" style={{ ["--mc" as string]: c }}>
      <div className="row gap">
        <span className="emblem sm"><Icon name={icon} size={20} /></span>
        <div className="grow"><div className="label" style={{ margin: 0 }}>{name}</div><div className="lc-count">{count.toLocaleString()}</div></div>
      </div>
      <Bar value={value} color={c} label={need} right={pct(Math.min(1, value), 0)} />
      <p className="muted small">{desc}</p>
      {extra}
      {btn}
    </section>
  );
}

export function UpgradesPage() {
  const g = useGame();
  const s = g.save;
  const [cur, setCur] = useState<Currency>(s.karma > 0 ? "karma" : s.shards > 0 || s.ascensions > 0 ? "shards" : "pp");
  const wallet = g.wallet(cur);
  const shopItems = ALL_ITEMS.filter((d) => (cur === "pp" ? d.pp : cur === "shards" ? d.shards : d.karma));
  const color = cur === "pp" ? "var(--gold)" : cur === "shards" ? "var(--cyan)" : "var(--pink)";
  const ups = UPGRADES.filter((u) => u.cur === cur);
  const levels = ups.reduce((a, u) => a + (s.lv[u.id] ?? 0), 0);
  return (
    <>
      <PageHead icon="star" color={color} label="Upgrades" title={CUR_NAME[cur]} sub={cur === "pp" ? "Earned by prestiging. Kept through Prestige, lost on Ascension." : cur === "shards" ? "Earned by ascending. Kept through Ascension." : "Earned by reincarnating. Never lost."}>
        <Seg value={cur} options={[["pp", "Prestige"], ["shards", "Ascension"], ["karma", "Karma"]]} onChange={setCur} />
      </PageHead>
      <div className="stats-row">
        <Stat c="var(--gold)" label="Prestige Points" value={fmt(s.pp)} sub={`${int(s.prestiges)} prestiges`} onClick={() => setCur("pp")} />
        <Stat c="var(--cyan)" label="Ascension Shards" value={fmt(s.shards)} sub={`${int(s.ascensions)} ascensions`} onClick={() => setCur("shards")} />
        <Stat c="var(--pink)" label="Karma" value={fmt(s.karma)} sub={`${int(s.reincarnations)} reincarnations`} onClick={() => setCur("karma")} />
        <Stat c={color} label="Levels bought here" value={int(levels)} sub={`${ups.filter((u) => (s.lv[u.id] ?? 0) >= u.max).length} of ${ups.length} maxed`} />
      </div>
      <Card title="Upgrades" right={<span className="pill">{fmt(wallet)} {CUR_SHORT[cur]}</span>}>
        <div className="upg-grid">
          {ups.map((u) => {
            const lvl = s.lv[u.id] ?? 0, max = lvl >= u.max, c = upgCost(u, lvl);
            return (
              <div key={u.id} className={"upg" + (max ? " maxed" : "")} style={{ ["--c" as string]: color }}>
                <div className="row between"><b>{u.name}</b><span className="small muted num">{u.max > 1 ? `${lvl} / ${u.max}` : lvl ? "owned" : ""}</span></div>
                {u.max > 1 && <div className="progress thin"><span style={{ width: `${(lvl / u.max) * 100}%` }} /></div>}
                <div className="small muted grow">{lvl ? u.desc(lvl) : u.max === 1 ? u.desc(1) : "Not bought yet."}{!max && u.max > 1 ? <> <Icon name="chev-right" size={10} /> <span className="upg-next">{u.desc(lvl + 1)}</span></> : null}</div>
                <button className="btn sm block" disabled={max || wallet < c} onClick={() => { if (g.buyUpgrade(u.id)) sfx("buy"); }}>{max ? "Maxed" : `${fmt(c)} ${CUR_SHORT[cur]}`}</button>
              </div>
            );
          })}
        </div>
      </Card>
      <Card title={cur === "pp" ? "Prestige shop" : cur === "shards" ? "Ascension shop" : "Reincarnation shop"} sub="Machines that go straight into your storage">
        <div className="cgrid">
          {shopItems.map((d) => {
            const c = d.pp ?? d.shards ?? d.karma ?? 0;
            return (
              <div key={d.id} className="ccard" style={{ ["--c" as string]: RARITY[d.rarity].color }}>
                {g.owned(d.id) > 0 && <span className="cc-count">×{g.owned(d.id)}</span>}
                <button className="cc-pic" onClick={() => setUI({ previewId: d.id })}><Thumb id={d.id} size={64} /></button>
                <div className="cc-name">{d.name}</div>
                <ItemMeta d={d} />
                <div className="small muted clamp2">{d.desc}</div>
                <button className="btn sm block" disabled={wallet < c} onClick={() => { if (g.buyLayerItem(d.id)) sfx("buy"); }}>{fmt(c)} {CUR_SHORT[cur]}</button>
              </div>
            );
          })}
        </div>
      </Card>
    </>
  );
}

export function FoundryPage() {
  const g = useGame();
  const s = g.save;
  const [sub, setSub] = useState<"craft" | "temper">("craft");
  const list = RECIPES.filter((r) => (sub === "temper") === (ITEM[r.out].source === "evolved"));
  const shown = sub === "temper" ? list.filter((r) => r.needs.some(([id]) => s.discovered[id])) : list;
  const ready = shown.filter((r) => g.canCraft(r)).length;
  return (
    <>
      <PageHead icon="anvil" color="#ff9f43" label="Foundry" title={sub === "craft" ? "Crafting" : "Tempering"} sub={sub === "craft" ? "Combine machines into stronger ones. Crafted machines survive Prestige." : "Fuse 3 copies of a rebirth reward into its Tempered form: ×1.8 stronger, and it survives Ascension. Costs Prestige Points."}>
        <Seg value={sub} options={[["craft", "Crafting"], ["temper", "Tempering"]]} onChange={setSub} />
      </PageHead>
      <div className="stats-row">
        <Stat c="var(--good)" label="Ready to make" value={ready} sub={`of ${shown.length} shown`} />
        <Stat c="#ff9f43" label="Crafts" value={int(s.c.all.crafts)} sub="all time" />
        <Stat c="var(--cyan)" label="Tempered" value={int(s.c.all.tempers)} sub="all time" />
        <Stat c="var(--gold)" label="Prestige Points" value={fmt(s.pp)} />
      </div>
      {sub === "temper" && shown.length === 0 && <Card><Empty title="Nothing to temper yet">Find rebirth rewards first.</Empty></Card>}
      <div className="recipe-grid">
        {shown.map((r) => {
          const out = ITEM[r.out], c = g.recipeCost(r), ok = g.canCraft(r);
          return (
            <section key={r.id} className={"card recipe" + (ok ? " ready" : "")}>
              <div className="row gap">
                <button className="cc-pic" onClick={() => setUI({ previewId: r.out })}><Thumb id={r.out} size={54} /></button>
                <div className="grow"><div className="sr-name">{out.name}</div><ItemMeta d={out} /><div className="small muted clamp2">{out.desc}</div></div>
              </div>
              <div className="needs">
                {r.needs.map(([id, n]) => {
                  const have = s.inv[id] ?? 0;
                  return <button key={id} className={"need " + (have >= n ? "have" : "")} onClick={() => setUI({ previewId: id })}><Thumb id={id} size={22} /> <span className="grow">{ITEM[id]?.name}</span> <b className="num">{Math.min(have, n)}/{n}</b></button>;
                })}
                {c.cash > 0 && <span className={"need " + (g.cash.gte(c.cash) ? "have" : "")}><Icon name="coin" size={16} /> <span className="grow">Cash</span> <b>{money(c.cash)}</b></span>}
                {c.pp > 0 && <span className={"need " + (s.pp >= c.pp ? "have" : "")}><Icon name="prestige" size={16} /> <span className="grow">Prestige Points</span> <b>{c.pp}</b></span>}
              </div>
              <button className={"btn block" + (ok ? " primary" : "")} disabled={!ok} onClick={() => { if (g.craft(r.id)) sfx("crate"); }}>{sub === "craft" ? "Craft" : "Temper"}</button>
            </section>
          );
        })}
      </div>
      <p className="muted small">Placed machines don't count: pick them up into storage first.</p>
    </>
  );
}
