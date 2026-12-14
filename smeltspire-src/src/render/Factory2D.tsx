// Top-down 2D view of the factory, drawn on a canvas. Pan by dragging empty floor (or with two fingers),
// zoom with the wheel or a pinch. Placing and removing work by tapping or dragging across tiles.
import { useEffect, useRef } from "react";
import { DIRS, footprint, store } from "../game/store";
import { CRATES, ITEM, RARITY, TAG_COLOR, type ItemDef } from "../game/items";
import { uiState, setUI } from "../ui/uiState";
import { canDragBuild, dragEnd, dragStart, dragTo, tapTile } from "../ui/interact";

interface Cam { x: number; y: number; z: number }

export function Factory2D() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    let cam: Cam = JSON.parse(localStorage.getItem("ss:cam2d") ?? "null") ?? { x: 0, y: 0, z: 0 };
    let raf = 0, last = performance.now(); void last;
    const T = () => 34 * Math.pow(2, cam.z);
    const fit = () => {
      const n = store.n, r = cv.getBoundingClientRect();
      // Keep the floor clear of the overlays: the life card (top left) and the toolbar (bottom).
      const phone = r.width <= 600;
      const top = phone ? 112 : 0, bot = phone ? 60 : 0, left = phone ? 0 : Math.min(330, r.width * 0.3);
      const t = Math.min(r.width - left, r.height - top - bot) / (n + 1.2);
      cam = { z: Math.log2(t / 34), x: left + (r.width - left) / 2 - (n * t) / 2, y: top + (r.height - top - bot) / 2 - (n * t) / 2 };
    };
    if (!localStorage.getItem("ss:cam2d")) setTimeout(fit, 0);
    const toTile = (px: number, py: number) => [Math.floor((px - cam.x) / T()), Math.floor((py - cam.y) / T())] as [number, number];

    // ----- input -----
    const pts = new Map<number, { x: number; y: number }>();
    let mode: "none" | "pan" | "build" | "maybe" = "none";
    let start = { x: 0, y: 0, cx: 0, cy: 0 };
    let pinch: { d: number; z: number; mx: number; my: number; cx: number; cy: number } | null = null;
    const local = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const down = (e: PointerEvent) => {
      cv.setPointerCapture(e.pointerId);
      const p = local(e);
      pts.set(e.pointerId, p);
      if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: cam.z, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, cx: cam.x, cy: cam.y };
        if (mode === "build") dragEnd();
        mode = "pan";
        return;
      }
      start = { x: p.x, y: p.y, cx: cam.x, cy: cam.y };
      if (e.button === 1 || e.button === 2) { mode = "pan"; return; }
      if (canDragBuild()) { mode = "build"; const [tx, ty] = toTile(p.x, p.y); dragStart(tx, ty); }
      else mode = "maybe";
    };
    const move = (e: PointerEvent) => {
      const p = local(e);
      const [tx, ty] = toTile(p.x, p.y);
      const h = uiState().hover;
      if (!h || h.x !== tx || h.y !== ty) setUI({ hover: { x: tx, y: ty } });
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, p);
      if (pinch && pts.size >= 2) {
        const [a, b] = [...pts.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        const nz = Math.max(-2, Math.min(2.5, pinch.z + Math.log2(d / pinch.d)));
        const k = Math.pow(2, nz - pinch.z);
        cam = { z: nz, x: mx - (pinch.mx - pinch.cx) * k, y: my - (pinch.my - pinch.cy) * k };
        return;
      }
      if (mode === "build") dragTo(tx, ty);
      else if (mode === "maybe" && Math.hypot(p.x - start.x, p.y - start.y) > 6) mode = "pan";
      if (mode === "pan") cam = { ...cam, x: start.cx + p.x - start.x, y: start.cy + p.y - start.y };
    };
    const up = (e: PointerEvent) => {
      const p = local(e);
      if (mode === "maybe" && pts.size === 1) { const [tx, ty] = toTile(p.x, p.y); tapTile(tx, ty); }
      if (mode === "build") dragEnd();
      pts.delete(e.pointerId);
      if (pts.size < 2) pinch = null;
      if (pts.size === 0) { mode = "none"; localStorage.setItem("ss:cam2d", JSON.stringify(cam)); }
    };
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const p = { x: e.offsetX, y: e.offsetY };
      const nz = Math.max(-2, Math.min(2.5, cam.z - e.deltaY * 0.0015));
      const k = Math.pow(2, nz - cam.z);
      cam = { z: nz, x: p.x - (p.x - cam.x) * k, y: p.y - (p.y - cam.y) * k };
      localStorage.setItem("ss:cam2d", JSON.stringify(cam));
    };
    const leave = () => setUI({ hover: null });
    cv.addEventListener("pointerdown", down);
    cv.addEventListener("pointermove", move);
    cv.addEventListener("pointerup", up);
    cv.addEventListener("pointercancel", up);
    cv.addEventListener("pointerleave", leave);
    cv.addEventListener("wheel", wheel, { passive: false });
    cv.addEventListener("contextmenu", (e) => e.preventDefault());
    const onFit = () => fit();
    window.addEventListener("ss:fit", onFit);

    // ----- drawing -----
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      last = now;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const r = cv.getBoundingClientRect();
      if (cv.width !== Math.round(r.width * dpr) || cv.height !== Math.round(r.height * dpr)) { cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#0b0d12";
      ctx.fillRect(0, 0, r.width, r.height);
      const t = T(), n = store.n, time = now / 1000;
      ctx.save();
      ctx.translate(cam.x, cam.y);
      // floor
      ctx.fillStyle = "#151922";
      ctx.fillRect(0, 0, n * t, n * t);
      ctx.strokeStyle = "rgba(255,255,255,0.045)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i <= n; i++) { ctx.moveTo(i * t, 0); ctx.lineTo(i * t, n * t); ctx.moveTo(0, i * t); ctx.lineTo(n * t, i * t); }
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,180,90,0.35)";
      ctx.lineWidth = 2;
      ctx.strokeRect(0, 0, n * t, n * t);
      // items
      const ui = uiState();
      for (const p of store.save.placed) {
        const d = ITEM[p.id];
        if (!d) continue;
        drawItem(ctx, d, p.x * t, p.y * t, t, p.rot, time, p.uid === ui.selected || p.uid === ui.moving);
      }
      // crate
      const c = store.save.crate;
      if (c) {
        const k = CRATES[c.tier], bob = Math.sin(time * 3) * t * 0.05;
        ctx.save();
        ctx.translate((c.x + 0.5) * t, (c.y + 0.5) * t + bob);
        ctx.shadowColor = k.color; ctx.shadowBlur = 16;
        ctx.fillStyle = k.color;
        roundRect(ctx, -t * 0.36, -t * 0.36, t * 0.72, t * 0.72, t * 0.12); ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = "rgba(0,0,0,0.45)"; ctx.lineWidth = Math.max(1, t * 0.06);
        ctx.beginPath(); ctx.moveTo(-t * 0.36, 0); ctx.lineTo(t * 0.36, 0); ctx.moveTo(0, -t * 0.36); ctx.lineTo(0, t * 0.36); ctx.stroke();
        ctx.restore();
      }
      // ore
      for (const o of store.ores) {
        const rad = t * Math.min(0.24, 0.11 + o.ups * 0.009);
        ctx.fillStyle = o.col;
        ctx.beginPath(); ctx.arc(o.x * t, o.y * t, rad, 0, Math.PI * 2); ctx.fill();
        if (o.tags) { ctx.strokeStyle = o.tags & 1 ? TAG_COLOR.heat : o.tags & 2 ? TAG_COLOR.frost : o.tags & 4 ? TAG_COLOR.charge : TAG_COLOR.polish; ctx.lineWidth = Math.max(1, t * 0.05); ctx.stroke(); }
        else if (o.ups > 0) { ctx.strokeStyle = "rgba(255,255,255,0.6)"; ctx.lineWidth = Math.max(0.5, t * 0.025); ctx.stroke(); }
      }
      // ghost of the item being placed
      const h = ui.hover;
      const ghostId = ui.moving != null ? store.save.placed.find((p) => p.uid === ui.moving)?.id : ui.tool.kind === "place" ? ui.tool.id : null;
      if (h && ghostId && ITEM[ghostId]) {
        const d = ITEM[ghostId], rot = ui.moving != null ? store.save.placed.find((p) => p.uid === ui.moving)!.rot : ui.rot;
        const ok = store.canPlace(d, h.x, h.y, rot, ui.moving ?? -1) || (ui.moving == null && !!store.beltsUnder(d, h.x, h.y, rot)?.length);
        ctx.globalAlpha = 0.55;
        drawItem(ctx, d, h.x * t, h.y * t, t, rot, time, false);
        ctx.globalAlpha = 1;
        const [w, hh] = footprint(d, rot);
        ctx.strokeStyle = ok ? "#7be08a" : "#ff5e5b"; ctx.lineWidth = 2;
        ctx.strokeRect(h.x * t + 1, h.y * t + 1, w * t - 2, hh * t - 2);
      } else if (h && ui.tool.kind === "remove") {
        ctx.strokeStyle = "#ff5e5b"; ctx.lineWidth = 2; ctx.strokeRect(h.x * t + 1, h.y * t + 1, t - 2, t - 2);
      }
      // sale pop-ups
      if (t > 18) {
        ctx.font = `600 ${Math.max(10, t * 0.32)}px Inter, system-ui, sans-serif`;
        ctx.textAlign = "center";
        for (const p of store.popups) {
          const a = (now - p.t) / 1200;
          ctx.globalAlpha = 1 - a;
          ctx.fillStyle = "#ffe9a8";
          ctx.fillText(p.text, p.x * t, p.y * t - a * t * 1.2);
        }
        ctx.globalAlpha = 1;
      }
      ctx.restore();
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("ss:fit", onFit);
      cv.removeEventListener("pointerdown", down); cv.removeEventListener("pointermove", move); cv.removeEventListener("pointerup", up);
      cv.removeEventListener("pointercancel", up); cv.removeEventListener("pointerleave", leave); cv.removeEventListener("wheel", wheel);
    };
  }, []);
  return <canvas ref={ref} className="factory-canvas" />;
}

export function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Draws one machine with its top-left corner at (x, y) in pixels. Used by the floor, the ghost and the shop icons. */
export function drawItem(ctx: CanvasRenderingContext2D, d: ItemDef, x: number, y: number, t: number, rot: number, time: number, selected: boolean) {
  const [w, h] = footprint(d, rot);
  const W = w * t, H = h * t;
  const [dx, dy] = DIRS[rot];
  const cx = x + W / 2, cy = y + H / 2;
  const pad = t * 0.06;
  ctx.save();
  if (d.kind === "conveyor" || d.kind === "upgrader") {
    // belt with moving chevrons
    ctx.fillStyle = d.kind === "conveyor" ? d.color : "#2a303c";
    ctx.fillRect(x + pad * 0.5, y + pad * 0.5, W - pad, H - pad);
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, W, H); ctx.clip();
    ctx.strokeStyle = d.kind === "conveyor" ? d.accent : "rgba(255,255,255,0.25)";
    ctx.globalAlpha *= 0.7;
    ctx.lineWidth = Math.max(1, t * 0.07);
    const sp = (d.speed ?? 2) * 0.5;
    const off = ((time * sp) % 0.5) * t;
    ctx.translate(cx, cy);
    ctx.rotate(rot * Math.PI / 2);
    const len = (rot % 2 ? H : W) / 2 + t;
    for (let i = -len; i < len; i += t * 0.5) {
      const px = i + off;
      ctx.beginPath(); ctx.moveTo(px - t * 0.12, -t * 0.2); ctx.lineTo(px + t * 0.06, 0); ctx.lineTo(px - t * 0.12, t * 0.2); ctx.stroke();
    }
    ctx.restore();
  }
  if (d.kind === "upgrader") {
    ctx.translate(cx, cy);
    ctx.rotate(rot * Math.PI / 2);
    const L = (rot % 2 ? H : W), S = (rot % 2 ? W : H);
    ctx.shadowColor = d.accent; ctx.shadowBlur = t * 0.3;
    ctx.strokeStyle = d.accent;
    ctx.lineWidth = Math.max(2, t * 0.12);
    if (d.shape === "ring") { ctx.beginPath(); ctx.ellipse(0, 0, L * 0.18, S * 0.36, 0, 0, Math.PI * 2); ctx.stroke(); }
    else if (d.shape === "prism") { ctx.beginPath(); ctx.moveTo(-L * 0.3, -S * 0.38); ctx.lineTo(L * 0.3, 0); ctx.lineTo(-L * 0.3, S * 0.38); ctx.closePath(); ctx.stroke(); }
    else if (d.shape === "lamp") { ctx.fillStyle = d.accent; ctx.globalAlpha *= 0.25; ctx.fillRect(-L * 0.4, -S * 0.4, L * 0.8, S * 0.8); ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(0, 0, t * 0.16, 0, Math.PI * 2); ctx.stroke(); }
    else if (d.shape === "press") { ctx.fillStyle = d.color; ctx.fillRect(-L * 0.42, -S * 0.46, L * 0.84, S * 0.22); ctx.fillRect(-L * 0.42, S * 0.24, L * 0.84, S * 0.22); ctx.strokeRect(-L * 0.42, -S * 0.46, L * 0.84, S * 0.92); }
    else { ctx.beginPath(); ctx.moveTo(-L * 0.36, S * 0.44); ctx.lineTo(-L * 0.36, -S * 0.1); ctx.quadraticCurveTo(0, -S * 0.62, L * 0.36, -S * 0.1); ctx.lineTo(L * 0.36, S * 0.44); ctx.stroke(); }
    ctx.shadowBlur = 0;
  } else if (d.kind === "dropper") {
    ctx.fillStyle = d.color;
    roundRect(ctx, x + pad, y + pad, W - pad * 2, H - pad * 2, t * 0.14); ctx.fill();
    ctx.strokeStyle = d.accent; ctx.lineWidth = Math.max(1, t * 0.06); ctx.stroke();
    // nozzle
    ctx.fillStyle = d.accent;
    ctx.beginPath();
    const nx = cx + dx * W * 0.42, ny = cy + dy * H * 0.42;
    ctx.moveTo(nx + dx * t * 0.14, ny + dy * t * 0.14);
    ctx.lineTo(nx - dy * t * 0.2, ny + dx * t * 0.2);
    ctx.lineTo(nx + dy * t * 0.2, ny - dx * t * 0.2);
    ctx.fill();
    // spinning core
    ctx.translate(cx - dx * t * 0.08, cy - dy * t * 0.08);
    ctx.rotate(time * (d.shape === "drill" ? 6 : 2));
    ctx.strokeStyle = d.drop?.ore ?? d.accent;
    ctx.lineWidth = Math.max(1, t * 0.07);
    if (d.shape === "drill") { for (let k = 0; k < 3; k++) { ctx.rotate((Math.PI * 2) / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(t * 0.2, 0); ctx.stroke(); } }
    else { ctx.beginPath(); ctx.arc(0, 0, t * 0.16, 0, Math.PI * 1.5); ctx.stroke(); }
  } else if (d.kind === "furnace") {
    ctx.fillStyle = d.color;
    roundRect(ctx, x + pad, y + pad, W - pad * 2, H - pad * 2, t * 0.18); ctx.fill();
    const flick = 0.75 + 0.25 * Math.sin(time * 9 + x * 0.1);
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(W, H) * 0.42);
    g.addColorStop(0, "#fff3c4"); g.addColorStop(0.35, d.accent); g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalAlpha *= flick;
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, Math.min(W, H) * (d.shape === "pit" ? 0.36 : 0.3), 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = d.accent; ctx.lineWidth = Math.max(1, t * 0.06);
    roundRect(ctx, x + pad, y + pad, W - pad * 2, H - pad * 2, t * 0.18); ctx.stroke();
  }
  ctx.restore();
  // rarity pip for anything that isn't a plain shop item
  if (d.source !== "shop" && t > 14) { ctx.fillStyle = RARITY[d.rarity].color; ctx.beginPath(); ctx.arc(x + t * 0.16, y + t * 0.16, t * 0.07, 0, Math.PI * 2); ctx.fill(); }
  if (selected) { ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.strokeRect(x + 1, y + 1, W - 2, H - 2); ctx.setLineDash([]); }
}
