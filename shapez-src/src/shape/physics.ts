// Shape gravity and the buildings that change shapes, modelled on the shapez 2 wiki
// ("Crystals", "Stacker", "Cutter" and "Simulated Buildings" pages).
//
// Gravity rules (wiki, Crystals page):
//  - A part is supported if it is on the bottom layer, directly above a supported part,
//    connected horizontally with a supported part, or a crystal directly under a supported crystal.
//  - Normal parts and crystals connect horizontally with adjacent non-pin parts. Pins never connect horizontally.
//  - Crystals also connect vertically with crystals directly above/below.
//  - An unsupported group falls; every crystal in it shatters. Groups fall until a part is directly above another part.
//  - When a crystal shatters, all connected crystals shatter too.

import { Shape, Layer, Part, EMPTY, PIN, isEmpty, isPin, isCrystal, isNormal, partsOf, emptyLayer, trim, clone } from "./code";

type Cell = [number, number]; // [layer, index]

const key = (l: number, i: number) => l * 16 + i;

function connectsH(a: Part, b: Part) {
  return !isEmpty(a) && !isEmpty(b) && !isPin(a) && !isPin(b);
}

/** Connected groups of parts (normal + crystal horizontally, crystal-crystal vertically, pins alone). */
export function groups(s: Shape): Cell[][] {
  const n = partsOf(s);
  const seen = new Set<number>();
  const out: Cell[][] = [];
  for (let l = 0; l < s.length; l++) for (let i = 0; i < n; i++) {
    if (isEmpty(s[l][i]) || seen.has(key(l, i))) continue;
    const g: Cell[] = [];
    const stack: Cell[] = [[l, i]];
    seen.add(key(l, i));
    while (stack.length) {
      const [cl, ci] = stack.pop()!;
      g.push([cl, ci]);
      const p = s[cl][ci];
      const nb: Cell[] = [];
      if (!isPin(p)) {
        for (const j of [(ci + 1) % n, (ci + n - 1) % n]) if (connectsH(p, s[cl][j])) nb.push([cl, j]);
      }
      if (isCrystal(p)) {
        if (cl > 0 && isCrystal(s[cl - 1][ci])) nb.push([cl - 1, ci]);
        if (cl + 1 < s.length && isCrystal(s[cl + 1][ci])) nb.push([cl + 1, ci]);
      }
      for (const [a, b] of nb) if (!seen.has(key(a, b))) { seen.add(key(a, b)); stack.push([a, b]); }
    }
    out.push(g);
  }
  return out;
}

/** Crystal-only connected groups (used for shattering). */
function crystalGroups(s: Shape): Cell[][] {
  const n = partsOf(s);
  const seen = new Set<number>();
  const out: Cell[][] = [];
  for (let l = 0; l < s.length; l++) for (let i = 0; i < n; i++) {
    if (!isCrystal(s[l][i]) || seen.has(key(l, i))) continue;
    const g: Cell[] = [];
    const st: Cell[] = [[l, i]];
    seen.add(key(l, i));
    while (st.length) {
      const [cl, ci] = st.pop()!;
      g.push([cl, ci]);
      const nb: Cell[] = [[cl, (ci + 1) % n], [cl, (ci + n - 1) % n], [cl - 1, ci], [cl + 1, ci]];
      for (const [a, b] of nb) {
        if (a < 0 || a >= s.length || !isCrystal(s[a][b]) || seen.has(key(a, b))) continue;
        seen.add(key(a, b));
        st.push([a, b]);
      }
    }
    out.push(g);
  }
  return out;
}

function supportedGroups(s: Shape, gs: Cell[][]): boolean[] {
  const owner = new Map<number, number>();
  gs.forEach((g, gi) => g.forEach(([l, i]) => owner.set(key(l, i), gi)));
  const sup = gs.map(g => g.some(([l]) => l === 0));
  let changed = true;
  while (changed) {
    changed = false;
    gs.forEach((g, gi) => {
      if (sup[gi]) return;
      for (const [l, i] of g) {
        if (l > 0 && !isEmpty(s[l - 1][i])) {
          const below = owner.get(key(l - 1, i))!;
          if (below !== gi && sup[below]) { sup[gi] = true; changed = true; return; }
        }
      }
    });
  }
  return sup;
}

export interface GravityReport { shattered: number; fell: number }

/** Apply shapez 2 gravity until the shape is stable. */
export function gravity(input: Shape, report?: GravityReport): Shape {
  let s = clone(input);
  const n = partsOf(s);
  for (let guard = 0; guard < 500; guard++) {
    const gs = groups(s);
    const sup = supportedGroups(s, gs);
    const falling = gs.filter((_, gi) => !sup[gi]);
    if (!falling.length) break;
    // Crystals in a falling group shatter (with every crystal connected to them).
    const doomed = new Set<number>();
    for (const g of falling) for (const [l, i] of g) if (isCrystal(s[l][i])) doomed.add(key(l, i));
    if (doomed.size) {
      for (const cg of crystalGroups(s)) if (cg.some(([l, i]) => doomed.has(key(l, i)))) cg.forEach(([l, i]) => doomed.add(key(l, i)));
      for (let l = 0; l < s.length; l++) for (let i = 0; i < n; i++) if (doomed.has(key(l, i))) { s[l][i] = EMPTY; if (report) report.shattered++; }
      continue;
    }
    // Drop the lowest falling group by one layer at a time until it rests on something.
    falling.sort((a, b) => Math.min(...a.map(c => c[0])) - Math.min(...b.map(c => c[0])));
    const g = falling[0];
    const members = new Set(g.map(([l, i]) => key(l, i)));
    const canDrop = () => g.every(([l, i]) => l > 0 && (isEmpty(s[l - 1][i]) || members.has(key(l - 1, i))));
    if (!canDrop()) break; // should not happen: it would be supported
    let moved = false;
    while (canDrop()) {
      const parts = g.map(([l, i]) => s[l][i]);
      g.forEach(([l, i]) => (s[l][i] = EMPTY));
      g.forEach((c, k) => { c[0] -= 1; s[c[0]][c[1]] = parts[k]; });
      members.clear();
      g.forEach(([l, i]) => members.add(key(l, i)));
      moved = true;
      // Land as soon as any part is directly above a non-member part.
      if (g.some(([l, i]) => l === 0 || (!isEmpty(s[l - 1][i]) && !members.has(key(l - 1, i))))) break;
    }
    if (moved && report) report.fell++;
    s = trim(s);
  }
  return trim(s);
}

/** Remove layers above the scenario limit, shattering crystals that were attached below. */
export function limitLayers(s: Shape, max: number): Shape {
  if (s.length <= max) return s;
  const out = clone(s);
  const n = partsOf(s);
  for (const cg of crystalGroups(out)) {
    if (cg.some(([l]) => l >= max) && cg.some(([l]) => l < max)) cg.forEach(([l, i]) => (out[l][i] = EMPTY));
  }
  return gravity(out.slice(0, max));
}

export const eastIdx = (n: number) => Array.from({ length: n / 2 }, (_, i) => i);
export const westIdx = (n: number) => Array.from({ length: n / 2 }, (_, i) => i + n / 2);

/** Shatter crystal groups that would be split between the two halves. */
function shatterAcrossCut(s: Shape): Shape {
  const n = partsOf(s);
  const out = clone(s);
  for (const cg of crystalGroups(out)) {
    const east = cg.some(([, i]) => i < n / 2), west = cg.some(([, i]) => i >= n / 2);
    if (east && west) cg.forEach(([l, i]) => (out[l][i] = EMPTY));
  }
  return out;
}

function keepIdx(s: Shape, idx: number[]): Shape {
  const n = partsOf(s);
  return s.map(l => l.map((p, i) => (idx.includes(i) ? p : EMPTY)));
}

export const ops = {
  rotateCW(s: Shape, steps = 1): Shape {
    const n = partsOf(s);
    return s.map(l => l.map((_, i) => l[(i - steps + n * 4) % n]));
  },
  rotateCCW(s: Shape): Shape { return ops.rotateCW(s, -1); },
  rotate180(s: Shape): Shape { return ops.rotateCW(s, partsOf(s) / 2); },
  /** Cutter: [east half, west half] */
  cut(s: Shape): [Shape, Shape] {
    const n = partsOf(s);
    const c = shatterAcrossCut(s);
    return [gravity(keepIdx(c, eastIdx(n))), gravity(keepIdx(c, westIdx(n)))];
  },
  halfDestroy(s: Shape): Shape { return ops.cut(s)[0]; },
  /** Swapper: swaps the west halves. */
  swap(a: Shape, b: Shape): [Shape, Shape] {
    const n = partsOf(a);
    const ca = shatterAcrossCut(a), cb = shatterAcrossCut(b);
    const h = Math.max(ca.length, cb.length);
    const pad = (s: Shape) => s.concat(Array.from({ length: h - s.length }, () => emptyLayer(n)));
    const pa = pad(ca), pb = pad(cb);
    const mix = (e: Shape, w: Shape) => e.map((l, li) => l.map((p, i) => (i < n / 2 ? p : w[li][i])));
    return [gravity(mix(pa, pb)), gravity(mix(pb, pa))];
  },
  /** Stacker: top shape starts one layer above, falls as far as it can; its crystals shatter when it falls. */
  stack(bottom: Shape, top: Shape, max = 4): Shape {
    const n = partsOf(bottom);
    const t = top.map(l => l.map(p => (isCrystal(p) ? EMPTY : p))); // it always falls at least one layer
    const tt = trim(gravity(t));
    if (!tt.length) return clone(bottom);
    // Falls as one piece until any of its parts is directly above a part of the bottom shape.
    const touching = (b: number) => tt.some((l, li) => l.some((p, i) => {
      const below = b + li - 1;
      return !isEmpty(p) && below >= 0 && below < bottom.length && !isEmpty(bottom[below][i]);
    }));
    let base = bottom.length;
    while (base > 0 && !touching(base)) base--;
    const h = Math.max(bottom.length, base + tt.length);
    const out: Shape = Array.from({ length: h }, (_, li) => (li < bottom.length ? bottom[li].slice() : emptyLayer(n)));
    tt.forEach((l, li) => l.forEach((p, i) => { if (!isEmpty(p)) out[base + li][i] = p; }));
    return limitLayers(gravity(out), max);
  },
  /** Unstacker: [top layer, the rest] */
  unstack(s: Shape): [Shape, Shape] {
    if (s.length <= 1) return [clone(s), []];
    const out = clone(s);
    const top = out.length - 1;
    for (const cg of crystalGroups(out)) if (cg.some(([l]) => l === top) && cg.some(([l]) => l < top)) cg.forEach(([l, i]) => (out[l][i] = EMPTY));
    return [gravity([out[top]]), gravity(out.slice(0, top))];
  },
  /** Painter: paints the normal parts of the top layer. */
  paint(s: Shape, color: string): Shape {
    const out = clone(s);
    const top = out.length - 1;
    if (top >= 0) out[top] = out[top].map(p => (isNormal(p) ? p[0] + color : p));
    return out;
  },
  /** Pin Pusher: adds pins under every bottom-layer part; extra layers are discarded. */
  pinPush(s: Shape, max = 4): Shape {
    if (!s.length) return s;
    const n = partsOf(s);
    const pins: Layer = s[0].map(p => (isEmpty(p) ? EMPTY : PIN));
    return limitLayers([pins, ...clone(s)], max);
  },
  /** Crystal Generator: fills pins and empty parts with crystals of one colour. */
  crystallize(s: Shape, color: string): Shape {
    return s.map(l => l.map(p => (isEmpty(p) || isPin(p) ? "c" + color : p)));
  },
};

/** Problems that stop a code from existing as a stable shape. */
export function validate(s: Shape, maxLayers: number): string[] {
  const issues: string[] = [];
  const n = partsOf(s);
  if (s.length > maxLayers) issues.push(`It has ${s.length} layers, but this scenario allows ${maxLayers}. The extra layers are deleted by any machine.`);
  for (let l = 0; l < s.length; l++) if (s[l].every(isEmpty) && l < s.length - 1) issues.push(`Layer ${l + 1} is empty, so everything above it would fall.`);
  const gs = groups(s);
  const sup = supportedGroups(s, gs);
  gs.forEach((g, gi) => {
    if (sup[gi]) return;
    const names = g.map(([l, i]) => `layer ${l + 1} part ${i + 1}`);
    const cr = g.some(([l, i]) => isCrystal(s[l][i]));
    issues.push(`${names.join(", ")} ${g.length > 1 ? "have" : "has"} nothing holding ${g.length > 1 ? "them" : "it"} up, so ${g.length > 1 ? "they" : "it"} would ${cr ? "fall and shatter" : "fall"}.`);
  });
  return issues;
}

export const sameShape = (a: Shape, b: Shape) => JSON.stringify(trim(a)) === JSON.stringify(trim(b));
