// Listing shapes: every single layer (up to rotation), and random valid shapes.
import { Shape, Part, QUAD_TYPES, HEX_TYPES, PAINT_COLORS, toCode, canonicalRotation, trim } from "./code";
import { gravity, validate } from "./physics";

export interface LayerFilter { parts: 4 | 6; types: string[]; colors: string[]; pins: boolean; crystals: boolean; crystalColors?: string[] }

export function partValues(f: LayerFilter): Part[] {
  const v: Part[] = ["--"];
  for (const t of f.types) for (const c of f.colors) v.push(t + c);
  if (f.pins) v.push("P-");
  if (f.crystals) for (const c of f.crystalColors ?? f.colors.filter(c => c !== "u")) v.push("c" + c);
  return v;
}

/** How many different layers there are up to rotation (Burnside's lemma), not counting the empty layer. */
export function countLayers(f: LayerFilter): number {
  const k = partValues(f).length;
  const n = f.parts;
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
  let sum = 0;
  for (let r = 0; r < n; r++) sum += Math.pow(k, gcd(r, n));
  return sum / n - 1;
}

/** Walk every layer in order, yielding only one representative per rotation. */
export function* layers(f: LayerFilter): Generator<string> {
  const vals = partValues(f);
  const n = f.parts;
  const idx = Array(n).fill(0);
  const total = Math.pow(vals.length, n);
  for (let k = 1; k < total; k++) {
    let x = k;
    for (let i = 0; i < n; i++) { idx[i] = x % vals.length; x = Math.floor(x / vals.length); }
    const layer = idx.map(i => vals[i]);
    const code = layer.join("");
    if (canonicalRotation([layer]) === code) yield code;
  }
}

export function rng(seed: number) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const hashStr = (s: string) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };

export function randomShape(o: { layers: number; colors: boolean; pins: boolean; crystals: boolean; parts: number; maxLayers: number; random?: () => number }): Shape {
  const Math_random = o.random ?? Math.random;
  const types: readonly string[] = o.parts === 6 ? HEX_TYPES : QUAD_TYPES;
  const cols = o.colors ? ["u", ...PAINT_COLORS] : ["u"];
  const pick = <T,>(a: readonly T[]) => a[Math.floor(Math_random() * a.length)];
  for (let attempt = 0; attempt < 200; attempt++) {
    const s: Shape = [];
    for (let l = 0; l < o.layers; l++) {
      const layer: Part[] = [];
      for (let i = 0; i < o.parts; i++) {
        const r = Math_random();
        if (l > 0 && r < 0.18) layer.push("--");
        else if (o.pins && r < 0.28) layer.push("P-");
        else if (o.crystals && r < 0.38) layer.push("c" + pick(PAINT_COLORS));
        else layer.push(pick(types) + pick(cols));
      }
      s.push(layer);
    }
    const g = trim(gravity(s));
    if (g.length === o.layers && !validate(g, o.maxLayers).length && toCode(g).length) return g;
  }
  return [Array(o.parts).fill(types[0] + "u")];
}
