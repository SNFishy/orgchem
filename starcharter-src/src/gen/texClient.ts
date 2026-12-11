// Runs texture generation on a small pool of workers, with caches for full maps and card portraits.
import { generateTextures, renderPortrait, lookFor, type TexRequest, type TexResult } from "./texture";
import type { PlanetDef } from "./universe";
import { mutationOf } from "./collect";
const mutAtmo = (m: number) => { const x = mutationOf(m); return x && [4, 0].includes(x.pattern) ? x.color : undefined; };

type Job = { id: number; req: TexRequest; portrait?: { size: number; atmo?: string; spin?: number }; resolve: (v: any) => void; prio: number };

const POOL = typeof navigator !== "undefined" ? Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 4) - 1)) : 1;
const workers: { w: Worker; busy: boolean }[] = [];
const queue: Job[] = [];
const inflight = new Map<number, Job>();
let nextId = 1;
let workerOk = typeof Worker !== "undefined";

function spawn() {
  if (!workerOk || workers.length >= POOL) return;
  try {
    const w = new Worker(new URL("./tex.worker.ts", import.meta.url), { type: "module" });
    const slot = { w, busy: false };
    w.onmessage = (e) => {
      const job = inflight.get(e.data.id);
      inflight.delete(e.data.id);
      slot.busy = false;
      job?.resolve(e.data.portrait ?? e.data.tex);
      pump();
    };
    w.onerror = () => {
      workerOk = false;
    };
    workers.push(slot);
  } catch {
    workerOk = false;
  }
}

function pump() {
  if (!workerOk) {
    // main-thread fallback, one job per frame
    const job = queue.shift();
    if (!job) return;
    const tex = generateTextures(job.req);
    job.resolve(job.portrait ? renderPortrait(tex, job.portrait.size, job.portrait.atmo, job.portrait.spin) : tex);
    setTimeout(pump, 0);
    return;
  }
  while (workers.length < POOL && queue.length > workers.length) spawn();
  for (const slot of workers) {
    if (slot.busy) continue;
    queue.sort((a, b) => b.prio - a.prio);
    const job = queue.shift();
    if (!job) return;
    slot.busy = true;
    inflight.set(job.id, job);
    slot.w.postMessage({ id: job.id, req: job.req, portrait: job.portrait });
  }
}

function enqueue<T>(req: TexRequest, prio: number, portrait?: Job["portrait"]): Promise<T> {
  return new Promise((resolve) => {
    queue.push({ id: nextId++, req, portrait, resolve, prio });
    if (workerOk && workers.length === 0) spawn();
    pump();
  });
}

export function texRequestFor(p: PlanetDef, w: number, traits?: string[], variant = 0, mut = 0): TexRequest {
  return { seed: p.seed, archetype: p.archetype, subtype: p.subtype, morph: p.morph, strain: p.strain ?? 0, variant, mut, aurora: (traits ?? p.traits.map((t) => t.id)).includes("aurora"), w, h: w / 2 };
}

const texCache = new Map<string, Promise<TexResult>>();
export function planetTextures(p: PlanetDef, w = 512, showAurora = true, variant = 0, mut = 0): Promise<TexResult> {
  const key = `${p.seed}:${p.morph}:${p.strain ?? 0}:${w}:${variant}:${showAurora}:${mut}`;
  let hit = texCache.get(key);
  if (!hit) {
    hit = enqueue<TexResult>(texRequestFor(p, w, showAurora ? undefined : [], variant, mut), w >= 512 ? 10 : 5);
    texCache.set(key, hit);
    if (texCache.size > 80) texCache.delete(texCache.keys().next().value!);
  }
  return hit;
}

const portraitCache = new Map<string, Promise<string>>();
export function planetPortrait(p: PlanetDef, size = 96, variant = 0, mut = 0): Promise<string> {
  const key = `${p.seed}:${p.morph}:${p.strain ?? 0}:${size}:${variant}:${mut}`;
  let hit = portraitCache.get(key);
  if (!hit) {
    const look = lookFor(p.archetype, p.subtype, p.morph, p.strain ?? 0);
    const req = texRequestFor(p, size >= 128 ? 256 : 192, [], variant, mut);
    const ps = Math.round(size * 1.0);
    hit = enqueue<Uint8ClampedArray>(req, 1, { size: ps, atmo: mutAtmo(mut) ?? look.atmo, spin: (p.seed % 628) / 100 }).then((px) => {
      const c = document.createElement("canvas");
      const pad = p.rings ? Math.round(ps * 0.5) : 0;
      c.width = ps + pad * 2;
      c.height = ps + pad * 2;
      const ctx = c.getContext("2d")!;
      const img = new ImageData(new Uint8ClampedArray(px), ps, ps);
      const tmp = document.createElement("canvas");
      tmp.width = ps;
      tmp.height = ps;
      tmp.getContext("2d")!.putImageData(img, 0, 0);
      const cx = c.width / 2, cy = c.height / 2;
      const ring = p.rings;
      const drawRing = (front: boolean) => {
        if (!ring) return;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.35 + ring.tilt * 0.5);
        ctx.scale(1, 0.28);
        ctx.beginPath();
        const r0 = (ps / 2) * ring.inner, r1 = (ps / 2) * Math.min(ring.outer, 2.0);
        ctx.arc(0, 0, r1, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2);
        ctx.arc(0, 0, r0, front ? Math.PI : Math.PI * 2, front ? 0 : Math.PI, true);
        ctx.closePath();
        const g = ctx.createRadialGradient(0, 0, r0, 0, 0, r1);
        g.addColorStop(0, ring.color + "00");
        g.addColorStop(0.15, ring.color + "cc");
        g.addColorStop(0.55, ring.color + "88");
        g.addColorStop(0.62, ring.color + "22");
        g.addColorStop(0.7, ring.color + "aa");
        g.addColorStop(1, ring.color + "00");
        ctx.globalAlpha = ring.opacity;
        ctx.fillStyle = g;
        ctx.fill();
        ctx.restore();
      };
      drawRing(false);
      ctx.drawImage(tmp, pad, pad);
      drawRing(true);
      return c.toDataURL("image/png");
    });
    portraitCache.set(key, hit);
    if (portraitCache.size > 700) portraitCache.delete(portraitCache.keys().next().value!);
  }
  return hit;
}
