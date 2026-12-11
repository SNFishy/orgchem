// The Workshop: tools that make things, rather than things to collect.
// The Forge (variants), the Potion Lab, the Fusion lab (hybrids) and your own solar system.
import { PageTour } from "./Tour";
import { useState } from "react";
import { useGame } from "../game/store";
import { Seg } from "./common";
import { labRequests } from "../game/potions";
import { dayKey } from "../game/economy";
import { Forge } from "./Vault";
import { PotionLab } from "./PotionLab";
import { Fusion, MySystem } from "./Collections";
import { Terraform } from "./Frontier";

type WTab = "forge" | "potions" | "fusion" | "terraform" | "system";
export function Workshop({ initial }: { initial?: string }) {
  const s = useGame();
  const [tab, setTab] = useState<WTab>((initial as WTab) || (labRequests(s, dayKey()).items.some((r) => r.progress >= r.target && !r.claimed) ? "potions" : "forge"));
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <div className="eyebrow">Tools for making new things</div>
          <h1>Workshop</h1>
        </div>
      </div>
      <PageTour id="workshop" steps={[
        { t: "Tools, not trophies", b: "The Workshop is where you make things: forge copies up to Silver, Gold and Rainbow, brew potions, fuse hybrids and build your own solar system." },
        { t: "Potion Lab", b: "Brew potions to boost Silver, Gold, Rainbow, Shiny, mutation and seed odds. Find new recipes by experimenting." },
      ]} />
      <div className="tabs-scroll" style={{ marginBottom: 14 }}>
        <Seg value={tab} onChange={setTab} options={[{ id: "forge", label: "Forge" }, { id: "potions", label: "Potion Lab" }, { id: "fusion", label: <>Fusion lab <small className="muted">{Object.keys(s.col.hybrids).length}</small></> }, { id: "terraform", label: <>Terraform{s.ops?.terra.job && s.ops.terra.job.end <= Date.now() ? " •" : ""}</> }, { id: "system", label: "My solar system" }]} />
      </div>
      {tab === "forge" && <Forge />}
      {tab === "potions" && <PotionLab />}
      {tab === "fusion" && <Fusion />}
      {tab === "terraform" && <Terraform />}
      {tab === "system" && <MySystem />}
    </div>
  );
}
