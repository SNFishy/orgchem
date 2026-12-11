// The Workshop: tools that make things, rather than things to collect.
// The Forge (variants), the Potion Lab, the Fusion lab (hybrids) and your own solar system.
import { useState } from "react";
import { useGame } from "../game/store";
import { Seg } from "./common";
import { Forge } from "./Vault";
import { PotionLab } from "./PotionLab";
import { Fusion, MySystem } from "./Collections";

type WTab = "forge" | "potions" | "fusion" | "system";
export function Workshop({ initial }: { initial?: string }) {
  const s = useGame();
  const [tab, setTab] = useState<WTab>((initial as WTab) || "forge");
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <div className="eyebrow">Tools for making new things</div>
          <h1>Workshop</h1>
        </div>
      </div>
      <div className="tabs-scroll" style={{ marginBottom: 14 }}>
        <Seg value={tab} onChange={setTab} options={[{ id: "forge", label: "Forge" }, { id: "potions", label: "Potion Lab" }, { id: "fusion", label: <>Fusion lab <small className="muted">{Object.keys(s.col.hybrids).length}</small></> }, { id: "system", label: "My solar system" }]} />
      </div>
      {tab === "forge" && <Forge />}
      {tab === "potions" && <PotionLab />}
      {tab === "fusion" && <Fusion />}
      {tab === "system" && <MySystem />}
    </div>
  );
}
