// The signal-lock minigame: a radar sweep turns; tap as it crosses each blip.
import { sfx } from "./sfx";
import { useEffect, useRef, useState } from "react";
import { TIERS } from "../gen/catalog";
import { hash32 } from "../gen/rng";
import type { PlanetDef } from "../gen/universe";

export interface ScanResult {
  qualities: Record<string, number>;
  perfect: number;
  good: number;
  miss: number;
  seq: ("p" | "g" | "m")[];
  duration: number;
}

const REV = 2.3; // seconds per revolution
const MAX_REVS = 3;
const PERFECT = 0.075; // radians
const GOOD = 0.2;

interface Blip {
  p: PlanetDef;
  ang: number;
  rad: number;
  q: number | null;
  flash: number;
  tierHint: number;
}

export function ScanGame({ blips, tierOf, onDone, onCancel, reduced }: { blips: PlanetDef[]; tierOf: (p: PlanetDef, q: number) => number; onDone: (r: ScanResult) => void; onCancel: () => void; reduced: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const state = useRef({
    t0: performance.now(),
    blips: blips.map<Blip>((p, i) => ({
      p,
      ang: ((hash32(p.seed, "blip") % 6283) / 1000) % (Math.PI * 2),
      rad: 0.28 + (0.62 * (i + 1)) / (blips.length + 1),
      q: null,
      flash: 0,
      tierHint: 0,
    })),
    seq: [] as ("p" | "g" | "m")[],
    perfect: 0,
    good: 0,
    miss: 0,
    done: false,
    feedback: [] as { text: string; t: number; color: string }[],
  });
  const [, setTick] = useState(0);
  const [phase, setPhase] = useState<"play" | "done">("play");

  // spread blips that are too close in angle
  useEffect(() => {
    const bs = state.current.blips;
    bs.sort((a, b) => a.ang - b.ang);
    for (let k = 0; k < 4; k++)
      for (let i = 1; i < bs.length; i++) if (bs[i].ang - bs[i - 1].ang < 0.5) bs[i].ang = (bs[i - 1].ang + 0.5) % (Math.PI * 2);
  }, []);

  const finish = () => {
    const st = state.current;
    if (st.done) return;
    st.done = true;
    const qualities: Record<string, number> = {};
    for (const b of st.blips) {
      if (b.q === null) {
        st.miss++;
        st.seq.push("m");
        qualities[b.p.id] = 0.3;
      } else qualities[b.p.id] = b.q;
    }
    setPhase("done");
    setTimeout(() => onDone({ qualities, perfect: st.perfect, good: st.good, miss: st.miss, seq: st.seq, duration: performance.now() - st.t0 }), 650);
  };

  const sweepAngle = () => (((performance.now() - state.current.t0) / 1000 / REV) * Math.PI * 2) % (Math.PI * 2);

  const tap = () => {
    const st = state.current;
    if (st.done) return;
    const a = sweepAngle();
    let best: Blip | null = null;
    let bd = GOOD;
    for (const b of st.blips) {
      if (b.q !== null) continue;
      let d = a - b.ang;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      if (Math.abs(d) < bd) {
        bd = Math.abs(d);
        best = b;
      }
    }
    const now = performance.now();
    if (!best) {
      st.miss++;
      st.seq.push("m");
      sfx.lockMiss();
      st.feedback.push({ text: "Miss", t: now, color: "#ff6b81" });
      navigator.vibrate?.(20);
      return;
    }
    if (bd <= PERFECT) {
      best.q = 1;
      st.perfect++;
      st.seq.push("p");
      sfx.lockPerfect();
      st.feedback.push({ text: "Perfect!", t: now, color: "#7cf7c8" });
      navigator.vibrate?.([10, 30, 10]);
    } else {
      best.q = 0.55 + 0.35 * (1 - (bd - PERFECT) / (GOOD - PERFECT));
      st.good++;
      st.seq.push("g");
      sfx.lockGood();
      st.feedback.push({ text: "Good", t: now, color: "#9fd0ff" });
      navigator.vibrate?.(12);
    }
    best.flash = now;
    best.tierHint = tierOf(best.p, best.q);
    if (st.blips.every((b) => b.q !== null)) finish();
  };

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        tap();
      } else if (e.code === "Escape") onCancel();
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);

  useEffect(() => {
    if (blips.length === 0) {
      const t = setTimeout(finish, 900);
      return () => clearTimeout(t);
    }
    let raf = 0;
    const draw = () => {
      const c = canvas.current;
      if (!c) return;
      const st = state.current;
      const dpr = Math.min(2, devicePixelRatio || 1);
      const W = c.clientWidth, H = c.clientHeight;
      if (c.width !== W * dpr) {
        c.width = W * dpr;
        c.height = H * dpr;
      }
      const ctx = c.getContext("2d")!;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2, cy = H / 2, R = Math.min(W, H) / 2 - 8;
      const now = performance.now();
      const elapsed = (now - st.t0) / 1000;
      const a = sweepAngle();
      // grid
      ctx.strokeStyle = "rgba(120,200,255,0.16)";
      ctx.lineWidth = 1;
      for (let i = 1; i <= 4; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, (R * i) / 4, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let i = 0; i < 12; i++) {
        const t = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(t) * R, cy + Math.sin(t) * R);
        ctx.stroke();
      }
      // sweep trail
      const grad = (ctx as CanvasRenderingContext2D & { createConicGradient?: (a: number, x: number, y: number) => CanvasGradient }).createConicGradient?.(a - 1.2, cx, cy);
      if (grad) {
        grad.addColorStop(0, "rgba(90,220,255,0)");
        grad.addColorStop(1.2 / (Math.PI * 2), "rgba(90,220,255,0.32)");
        grad.addColorStop(1.2 / (Math.PI * 2) + 0.001, "rgba(90,220,255,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, R, a - 1.2, a);
        ctx.closePath();
        ctx.fill();
      }
      ctx.strokeStyle = "rgba(140,240,255,0.95)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
      ctx.stroke();
      // blips
      for (const b of st.blips) {
        const x = cx + Math.cos(b.ang) * b.rad * R;
        const y = cy + Math.sin(b.ang) * b.rad * R;
        let d = a - b.ang;
        while (d < 0) d += Math.PI * 2;
        const lit = b.q !== null ? 1 : Math.max(0, 1 - d / 2.2);
        if (b.q !== null) {
          const col = TIERS[b.tierHint].color;
          const f = Math.max(0, 1 - (now - b.flash) / 600);
          ctx.fillStyle = col;
          ctx.shadowColor = col;
          ctx.shadowBlur = 14 + f * 20;
          ctx.beginPath();
          ctx.arc(x, y, 7 + f * 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = col;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(x, y, 13, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(200,240,255,${0.25 + lit * 0.75})`;
          ctx.shadowColor = "#9ef";
          ctx.shadowBlur = lit * 18;
          ctx.beginPath();
          ctx.arc(x, y, 5 + lit * 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          // window hint
          ctx.strokeStyle = `rgba(160,230,255,${0.15 + lit * 0.25})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(cx, cy, b.rad * R, b.ang - GOOD, b.ang + GOOD);
          ctx.stroke();
        }
      }
      // feedback
      ctx.textAlign = "center";
      ctx.font = "700 20px Inter, system-ui, sans-serif";
      st.feedback = st.feedback.filter((f) => now - f.t < 700);
      for (const f of st.feedback) {
        const k = (now - f.t) / 700;
        ctx.fillStyle = f.color;
        ctx.globalAlpha = 1 - k;
        ctx.fillText(f.text, cx, cy - 20 - k * 30);
        ctx.globalAlpha = 1;
      }
      if (!st.done && elapsed > REV * MAX_REVS) finish();
      setTick((x) => (x + 1) % 1000);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  const st = state.current;
  const locked = st.blips.filter((b) => b.q !== null).length;
  const revLeft = Math.max(0, MAX_REVS - (performance.now() - st.t0) / 1000 / REV);
  return (
    <div className="scan-game" onPointerDown={(e) => { e.preventDefault(); tap(); }}>
      <div className="sg-head" onPointerDown={(e) => e.stopPropagation()}>
        <div>
          <div className="sg-title">Signal lock</div>
          <div className="sg-sub">{blips.length === 0 ? "Sweeping… no planetary signals" : `Tap or press Space as the sweep crosses each signal · ${locked}/${blips.length} locked`}</div>
        </div>
        <button className="btn ghost sm" onClick={onCancel}>Cancel</button>
      </div>
      <canvas ref={canvas} className="sg-canvas" />
      <div className="sg-foot" onPointerDown={(e) => e.stopPropagation()}>
        <div className="sg-legend"><span className="lg p">Perfect</span> grade bonus · <span className="lg g">Good</span> · missed signals scan weakly</div>
        <div className="sg-revs">{phase === "done" ? "Analysing…" : `${Math.ceil(revLeft)} sweep${Math.ceil(revLeft) === 1 ? "" : "s"} left`}</div>
        {phase === "play" && blips.length > 0 && <button className="btn sm" onClick={finish}>Finish now</button>}
      </div>
    </div>
  );
}
