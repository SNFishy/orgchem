// The Stardust tech tree: four branches of upgrades with many levels each.
import { BRANCHES, TECH, techSpent, techState } from "../game/tech";
import { buyTech } from "../game/ops";
import { useGame } from "../game/store";
import { fmt } from "./common";
import { Ico } from "./icons";
import { sfx } from "./sfx";

const BRANCH_C: Record<string, string> = { Scanning: "#7fd0ff", Yield: "#ffd28a", Luck: "#c89bff", Empire: "#5fd39a" };

export function TechTree() {
  const s = useGame();
  return (
    <div className="tech fit-body">
      <div className="tech-bar">
        <span className="tech-dust">✦ <b>{fmt(s.stardust)}</b> Stardust</span>
        <span className="muted small">Spent on tech so far: ✦ {fmt(techSpent(s))}. Every level is permanent and works in every galaxy.</span>
      </div>
      <div className="tech-branches">
        {BRANCHES.map((b) => (
          <div key={b} className="tech-branch" style={{ ["--c" as string]: BRANCH_C[b] }}>
            <div className="tech-bh">{b}</div>
            {TECH.filter((t) => t.branch === b).map((t, i) => {
              const st = techState(s, t.id);
              const afford = st.cost !== null && s.stardust >= st.cost;
              return (
                <div key={t.id} className={`tech-node ${st.lvl ? "has" : ""} ${st.cost === null ? "max" : ""} ${st.locked ? "locked" : ""}`}>
                  {i > 0 && <span className="tech-link" />}
                  <div className="tn-top">
                    <span className="tn-ic"><Ico i={t.icon} size={26} /></span>
                    <div className="grow" style={{ minWidth: 0 }}>
                      <b className="tn-name">{t.name}</b>
                      <div className="tn-pips" title={`Level ${st.lvl} of ${t.max}`}>
                        {Array.from({ length: t.max }, (_, k) => <i key={k} className={k < st.lvl ? "on" : ""} />)}
                      </div>
                    </div>
                    <span className="tn-lvl">{st.lvl}<small>/{t.max}</small></span>
                  </div>
                  <div className="tn-blurb">{t.blurb}</div>
                  <div className="tn-eff"><span>{t.per(st.lvl)}</span>{st.cost !== null && <span className="tn-next">→ {t.per(st.lvl + 1)}</span>}</div>
                  {st.cost === null ? <div className="tn-max">Maxed</div>
                    : st.locked ? <div className="tn-lock">{st.locked}</div>
                    : <button className={`btn sm ${afford ? "primary" : ""} tn-buy`} disabled={!afford} onClick={() => (buyTech(t.id) ? sfx.forge() : sfx.error())}>Upgrade · ✦ {fmt(st.cost)}</button>}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
