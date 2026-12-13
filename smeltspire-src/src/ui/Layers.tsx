import { useState } from "react";
import { ALL_ITEMS, ITEM, RARITY, RECIPES, REBORN_POOL } from "../game/items";
import { ECON, ascGain, headLife, ppFor, prestigeGain, priceStepOf, reincGain, rewardLuck, shardsFor } from "../game/econ";
import { fmt, fmtTime, lg, money, ordinal, pct, pow10 } from "../game/num";
import { rewardWeight } from "../game/pacing";
import { UPGRADES, upgCost, CUR_NAME, CUR_SHORT, type Currency } from "../game/tree";
import { useGame } from "./hooks";
import { Bar, ItemIcon, ItemMeta, Section, Chips } from "./common";
import { setUI } from "./uiState";
import { sfx } from "./sfx";

export function RebirthPanel() {
  const g = useGame();
  const s = g.save;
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
  return (
    <div className="panel-body">
      <Section title={<>Rebirth <span className="muted">· {ordinal(s.life + 1)} life</span></>}>
        <p className="muted">Sell your shop machines and start a new life with a new rebirth reward. Rewards survive rebirths. With extra cash you skip lives: every ×{fmt(Math.pow(10, priceStepOf(s.lv)))} over the price is one more life.</p>
        <div className="big-num">{money(g.price())}</div>
        <Bar value={prog} label={lives > 0 ? `Ready · +${lives} ${lives === 1 ? "life" : "lives"}` : `${pct(prog, 0)} of the way (in powers of ten)`} color={lives > 0 ? "var(--good)" : undefined} />
        <div className="row gap wrap">
          <button className="primary" disabled={lives <= 0} onClick={() => { if (g.rebirth()) { sfx("rebirth"); } }}>Rebirth{lives > 1 ? ` (+${lives} lives)` : ""}</button>
          {g.autoRebirthUnlocked() ? (
            <label className="toggle"><input type="checkbox" checked={s.settings.autoRebirth} onChange={(e) => { s.settings.autoRebirth = e.target.checked; g.emit(); }} /> Autorebirth at
              <input type="number" min={1} max={100000} value={s.settings.rebirthLives} onChange={(e) => { s.settings.rebirthLives = Math.max(1, +e.target.value || 1); g.emit(); }} /> lives</label>
          ) : <span className="muted small">Autorebirth unlocks after 50 lives ({s.c.all.lives}/50)</span>}
        </div>
        <div className="row gap wrap small">
          <label className="toggle"><input type="checkbox" checked={s.settings.autoBuild} onChange={(e) => { s.settings.autoBuild = e.target.checked; g.emit(); }} /> Rebuild my layout after each rebirth</label>
          <button className="ghost small" onClick={() => { g.saveBlueprint(); g.toast("Layout saved", "good"); }}>Save layout now ({s.placed.length})</button>
          <button className="ghost small" onClick={() => { s.blueprint = []; g.toast("Saved layout cleared", "info"); g.emit(); }}>Forget layout</button>
        </div>
      </Section>
      <Section title="Rebirth rewards" right={<span className="muted small">luck ×{luck.toFixed(2)} · {1 + (s.lv.bounty ?? 0)} roll{(s.lv.bounty ?? 0) ? "s" : ""} (+1 for 25+ lives)</span>}>
        {nextUnlock && <p className="muted small">Next new reward: <b>{nextUnlock.name}</b> at life {nextUnlock.lifeReq}.</p>}
        <div className="odds">
          {odds.slice(0, 12).map(([d, p]) => (
            <div key={d.id} className="odd" onClick={() => setUI({ previewId: d.id })}>
              <ItemIcon id={d.id} size={28} />
              <span className="grow" style={{ color: RARITY[d.rarity].color }}>{d.name}</span>
              <span className="muted">{(p * 100).toFixed(p < 0.01 ? 2 : 1)}%</span>
            </div>
          ))}
          {odds.length > 12 && <p className="muted small">…and {odds.length - 12} more.</p>}
        </div>
      </Section>
      <Section title={<>Prestige <span className="muted">· {s.prestiges.toLocaleString()} so far</span></>}>
        <p className="muted">Needs life {ECON.prestigeLives.toLocaleString()}. Resets lives, cash and rebirth rewards{(s.lv["a-keep"] ?? 0) ? " (Heirlooms keeps rewards)" : ""}; keeps Prestige upgrades, Foundry crafts and pod items. +1 prestige per {ECON.prestigeLives.toLocaleString()} lives. Each prestige adds ×{fmt(Math.pow(10, ECON.prestigeCountLog))} income.</p>
        <Bar value={s.life / ECON.prestigeLives} label={`Life ${s.life.toLocaleString()} / ${ECON.prestigeLives.toLocaleString()}`} color="var(--gold)" />
        <div className="row gap">
          <button className="gold" disabled={!pg} onClick={() => ask("p", () => { g.prestige(); sfx("prestige"); })}>{confirm === "p" ? "Tap again to confirm" : pg ? `Prestige: +${pg} (+${ppFor(pg, s.life, s.mode, s.lv)} PP)` : "Prestige"}</button>
          {(s.lv["a-auto"] ?? 0) > 0 && <label className="toggle"><input type="checkbox" checked={s.settings.autoPrestige} onChange={(e) => { s.settings.autoPrestige = e.target.checked; g.emit(); }} /> Auto at life <input type="number" min={1000} value={s.settings.prestigeAt} onChange={(e) => { s.settings.prestigeAt = Math.max(1000, +e.target.value || 1000); g.emit(); }} /></label>}
        </div>
        {headLife(s.lv) > 0 && <p className="muted small">Head Start: you'll begin at life {headLife(s.lv)}.</p>}
      </Section>
      <Section title={<>Ascension <span className="muted">· {s.ascensions.toLocaleString()} so far</span></>}>
        <p className="muted">Needs {ECON.ascPrestiges.toLocaleString()} prestiges. Resets prestiges, Prestige Points and upgrades, crafts and pod items; keeps Tempered items and Ascension upgrades. Each ascension adds ×1e{ECON.ascCountLog} income.</p>
        <Bar value={s.prestiges / ECON.ascPrestiges} label={`${s.prestiges.toLocaleString()} / ${ECON.ascPrestiges.toLocaleString()} prestiges`} color="var(--cyan)" />
        <button className="cyan" disabled={!ag} onClick={() => ask("a", () => { g.ascend(); sfx("prestige"); })}>{confirm === "a" ? "Tap again to confirm" : ag ? `Ascend: +${ag} (+${shardsFor(ag, s.prestiges, s.lv)} Shards)` : "Ascend"}</button>
      </Section>
      <Section title={<>Reincarnation <span className="muted">· {s.reincarnations.toLocaleString()} so far</span></>}>
        <p className="muted">Needs {ECON.reincAscensions} ascensions. Resets everything except Karma upgrades and Reincarnation items. Each reincarnation adds ×1e{ECON.reincCountLog} income.</p>
        <Bar value={s.ascensions / ECON.reincAscensions} label={`${s.ascensions} / ${ECON.reincAscensions} ascensions`} color="var(--pink)" />
        <button className="pink" disabled={!rg} onClick={() => ask("r", () => { g.reincarnate(); sfx("prestige"); })}>{confirm === "r" ? "Tap again to confirm" : rg ? `Reincarnate: +${rg} Karma` : "Reincarnate"}</button>
      </Section>
      <p className="muted small">This life: {fmtTime(Date.now() - s.starts.life)} · this prestige: {fmtTime(Date.now() - s.starts.prestige)}</p>
    </div>
  );
}

export function UpgradesPanel() {
  const g = useGame();
  const s = g.save;
  const [cur, setCur] = useState<Currency>("pp");
  const wallet = g.wallet(cur);
  const shopItems = ALL_ITEMS.filter((d) => (cur === "pp" ? d.pp : cur === "shards" ? d.shards : d.karma));
  return (
    <div className="panel-body">
      <Chips value={cur} options={[["pp", `Prestige (${fmt(s.pp)})`], ["shards", `Ascension (${fmt(s.shards)})`], ["karma", `Karma (${fmt(s.karma)})`]]} onChange={setCur} />
      <p className="muted">You have <b>{fmt(wallet)}</b> {CUR_NAME[cur]}.</p>
      <Section title="Upgrades">
        <div className="list">
          {UPGRADES.filter((u) => u.cur === cur).map((u) => {
            const lvl = s.lv[u.id] ?? 0, max = lvl >= u.max, c = upgCost(u, lvl);
            return (
              <div key={u.id} className="item-row">
                <div className="grow">
                  <div className="name">{u.name} <span className="count">{u.max > 1 ? `${lvl}/${u.max}` : lvl ? "owned" : ""}</span></div>
                  <div className="desc">{lvl ? u.desc(lvl) : "Not bought yet."}{!max && u.max > 1 ? <> → <b>{u.desc(lvl + 1)}</b></> : null}{!lvl && u.max === 1 ? " " + u.desc(1) : null}</div>
                </div>
                <button disabled={max || wallet < c} onClick={() => { if (g.buyUpgrade(u.id)) sfx("buy"); }}>{max ? "Max" : `${fmt(c)} ${CUR_SHORT[cur]}`}</button>
              </div>
            );
          })}
        </div>
      </Section>
      <Section title={cur === "pp" ? "Prestige shop" : cur === "shards" ? "Ascension shop" : "Reincarnation shop"}>
        <div className="list">
          {shopItems.map((d) => {
            const c = d.pp ?? d.shards ?? d.karma ?? 0;
            return (
              <div key={d.id} className="item-row">
                <ItemIcon id={d.id} size={36} />
                <div className="grow" onClick={() => setUI({ previewId: d.id })}><div className="name">{d.name} {g.owned(d.id) ? <span className="count">×{g.owned(d.id)}</span> : null}</div><ItemMeta d={d} /><div className="desc">{d.desc}</div></div>
                <button disabled={wallet < c} onClick={() => { if (g.buyLayerItem(d.id)) sfx("buy"); }}>{fmt(c)} {CUR_SHORT[cur]}</button>
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}

export function FoundryPanel() {
  const g = useGame();
  const s = g.save;
  const [sub, setSub] = useState<"craft" | "temper">("craft");
  const list = RECIPES.filter((r) => (sub === "temper") === (ITEM[r.out].source === "evolved"));
  const shown = sub === "temper" ? list.filter((r) => r.needs.some(([id]) => s.discovered[id])) : list;
  return (
    <div className="panel-body">
      <Chips value={sub} options={[["craft", "Crafting"], ["temper", "Tempering"]]} onChange={setSub} />
      <p className="muted">{sub === "craft" ? "Combine machines into stronger ones. Crafted machines survive Prestige." : "Fuse 3 copies of a rebirth reward into its Tempered form: ×1.8 stronger and it survives Ascension. Costs Prestige Points."}</p>
      {sub === "temper" && shown.length === 0 && <p className="muted">Find rebirth rewards first.</p>}
      <div className="list">
        {shown.map((r) => {
          const out = ITEM[r.out], c = g.recipeCost(r), ok = g.canCraft(r);
          return (
            <div key={r.id} className={"recipe" + (ok ? " ready" : "")}>
              <div className="row gap">
                <ItemIcon id={r.out} size={40} />
                <div className="grow" onClick={() => setUI({ previewId: r.out })}><div className="name">{out.name}</div><ItemMeta d={out} /><div className="desc">{out.desc}</div></div>
                <button disabled={!ok} onClick={() => { if (g.craft(r.id)) sfx("crate"); }}>{sub === "craft" ? "Craft" : "Temper"}</button>
              </div>
              <div className="needs">
                {r.needs.map(([id, n]) => {
                  const have = s.inv[id] ?? 0;
                  return <span key={id} className={have >= n ? "have" : "need"} onClick={() => setUI({ previewId: id })}><ItemIcon id={id} size={20} /> {ITEM[id]?.name} {Math.min(have, n)}/{n}</span>;
                })}
                {c.cash > 0 && <span className={g.cash.gte(c.cash) ? "have" : "need"}>{money(c.cash)}</span>}
                {c.pp > 0 && <span className={s.pp >= c.pp ? "have" : "need"}>{c.pp} PP</span>}
              </div>
            </div>
          );
        })}
      </div>
      <p className="muted small">Placed machines don't count: pick them up into your inventory first.</p>
    </div>
  );
}
export const _unused = pow10;
