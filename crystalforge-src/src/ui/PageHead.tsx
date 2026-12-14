// The game-style banner at the top of every screen.
import type { ReactNode } from "react";
import { Icon } from "./icons";

export function PageHead({ icon, color, label, title, sub, children }: { icon: string; color: string; label?: string; title: ReactNode; sub?: ReactNode; children?: ReactNode }) {
  return (
    <div className="mine-hero page-hero" style={{ ["--mc" as string]: color }}>
      <span className="inv-emblem"><Icon name={icon} size={28} /></span>
      <div className="grow" style={{ minWidth: 0 }}>
        {label && <div className="label" style={{ marginBottom: 2 }}>{label}</div>}
        <h1 style={{ margin: 0 }}>{title}</h1>
        {sub && <p className="muted small" style={{ margin: "2px 0 0" }}>{sub}</p>}
      </div>
      {children && <div className="mine-hero-act row gap-s wrap">{children}</div>}
    </div>
  );
}
