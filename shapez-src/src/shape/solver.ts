// Recipe solver: turns any valid shape code into numbered build steps.
// Strategy (bottom-up, the way most shapez 2 factories are built):
//  1. Each layer is built flat on its own: every distinct part comes from a full extracted shape
//     (painted if needed), trimmed with cutters / rotators, and the pieces are merged with stackers.
//  2. Layers are stacked bottom to top.
//  3. Crystals are made by leaving pins (or gaps) where they go and running the Crystal Generator,
//     because crystals on the top input of a stacker always shatter.
// Every step is run through the physics model, and a recipe is only marked verified if the
// replay produces exactly the target code.

import { Shape, Part, EMPTY, PIN, isEmpty, isPin, isCrystal, isNormal, parse, toCode, partsOf, trim } from "./code";
import { ops, validate } from "./physics";
import { colorRecipe } from "../data/game";

export type OpName =
  | "extract" | "paint" | "rotateCW" | "rotateCCW" | "rotate180" | "halfDestroy" | "cutEast" | "cutWest"
  | "stack" | "pinPush" | "unstackRest" | "crystallize";

export interface RNode { id: number; op: OpName; inputs: RNode[]; arg?: string; out: Shape; code: string }

export const OP_INFO: Record<OpName, { building: string; verb: string }> = {
  extract: { building: "Extractor / Shape Miner", verb: "Mine" },
  paint: { building: "Painter", verb: "Paint the top layer" },
  rotateCW: { building: "Rotator (clockwise)", verb: "Rotate 90° clockwise" },
  rotateCCW: { building: "Rotator (counter-clockwise)", verb: "Rotate 90° counter-clockwise" },
  rotate180: { building: "Rotator (180°)", verb: "Rotate 180°" },
  halfDestroy: { building: "Half Destroyer", verb: "Destroy the west half" },
  cutEast: { building: "Cutter", verb: "Cut and keep the east half" },
  cutWest: { building: "Cutter", verb: "Cut and keep the west half" },
  stack: { building: "Stacker", verb: "Stack" },
  pinPush: { building: "Pin Pusher", verb: "Push pins under" },
  unstackRest: { building: "Unstacker", verb: "Unstack and keep the bottom" },
  crystallize: { building: "Crystal Generator", verb: "Fill gaps and pins with crystal" },
};

class Builder {
  nodes: RNode[] = [];
  memo = new Map<string, RNode>();
  constructor(public maxLayers: number) {}
  make(op: OpName, inputs: RNode[], arg?: string): RNode {
    const sig = `${op}|${arg ?? ""}|${inputs.map(i => i.id).join(",")}`;
    const hit = this.memo.get(sig);
    if (hit) return hit;
    const s = inputs.map(i => i.out);
    let out: Shape;
    switch (op) {
      case "extract": out = parse(arg!).shape!; break;
      case "paint": out = ops.paint(s[0], arg!); break;
      case "rotateCW": out = ops.rotateCW(s[0]); break;
      case "rotateCCW": out = ops.rotateCCW(s[0]); break;
      case "rotate180": out = ops.rotate180(s[0]); break;
      case "halfDestroy": out = ops.halfDestroy(s[0]); break;
      case "cutEast": out = ops.cut(s[0])[0]; break;
      case "cutWest": out = ops.cut(s[0])[1]; break;
      case "stack": out = ops.stack(s[0], s[1], this.maxLayers); break;
      case "pinPush": out = ops.pinPush(s[0], this.maxLayers); break;
      case "unstackRest": out = ops.unstack(s[0])[1]; break;
      case "crystallize": out = ops.crystallize(s[0], arg!); break;
    }
    const node: RNode = { id: this.nodes.length, op, inputs, arg, out: trim(out), code: toCode(trim(out)) };
    this.nodes.push(node);
    this.memo.set(sig, node);
    return node;
  }
}

// ---- Which sets of positions can be cut out of a full layer, and how ----
type MaskOp = "rotateCW" | "rotateCCW" | "halfDestroy" | "cutWest";
const maskPaths = new Map<number, Map<number, MaskOp[]>>();

function pathsFor(n: number): Map<number, MaskOp[]> {
  const cached = maskPaths.get(n);
  if (cached) return cached;
  const full = (1 << n) - 1;
  const east = (1 << (n / 2)) - 1;
  const rot = (m: number, k: number) => {
    let r = 0;
    for (let i = 0; i < n; i++) if (m & (1 << i)) r |= 1 << ((i + k + n) % n);
    return r;
  };
  const step: Record<MaskOp, (m: number) => number> = {
    rotateCW: m => rot(m, 1), rotateCCW: m => rot(m, -1), halfDestroy: m => m & east, cutWest: m => m & ~east & full,
  };
  const paths = new Map<number, MaskOp[]>([[full, []]]);
  const q = [full];
  while (q.length) {
    const m = q.shift()!;
    for (const op of Object.keys(step) as MaskOp[]) {
      const nm = step[op](m);
      if (nm && !paths.has(nm)) { paths.set(nm, [...paths.get(m)!, op]); q.push(nm); }
    }
  }
  maskPaths.set(n, paths);
  return paths;
}

/** Split a set of positions into as few cut-out-able pieces as possible. */
function coverMask(mask: number, n: number): number[] {
  const paths = pathsFor(n);
  if (paths.has(mask)) return [mask];
  const cands = [...paths.keys()].filter(m => (m & mask) === m).sort((a, b) => popcount(b) - popcount(a));
  let best: number[] | null = null;
  const go = (left: number, acc: number[]) => {
    if (best && acc.length >= best.length) return;
    if (!left) { best = acc.slice(); return; }
    const low = left & -left;
    for (const c of cands) if (c & low && (c & left) === c) go(left & ~c, [...acc, c]);
  };
  go(mask, []);
  return best ?? [];
}
const popcount = (m: number) => { let c = 0; while (m) { c += m & 1; m >>= 1; } return c; };

function full(n: number, p: Part) { return Array(n).fill(p).join(""); }

function sourceFor(b: Builder, part: Part, n: number): RNode {
  if (isPin(part)) {
    // Pins on their own: push pins under a plain shape, then keep the bottom (pin) layer.
    const base = b.make("extract", [], full(n, n === 6 ? "Hu" : "Cu"));
    return b.make("unstackRest", [b.make("pinPush", [base])]);
  }
  const raw = b.make("extract", [], full(n, part[0] + "u"));
  return part[1] === "u" ? raw : b.make("paint", [raw], part[1]);
}

function piece(b: Builder, part: Part, mask: number, n: number): RNode {
  let node = sourceFor(b, part, n);
  for (const op of pathsFor(n).get(mask)!) node = b.make(op, [node]);
  return node;
}

/** Build one flat layer (no crystals) from its parts. */
function buildLayer(b: Builder, layer: Part[]): RNode | null {
  const n = layer.length;
  const byPart = new Map<Part, number>();
  layer.forEach((p, i) => { if (!isEmpty(p)) byPart.set(p, (byPart.get(p) ?? 0) | (1 << i)); });
  const pieces: RNode[] = [];
  // Pins first so they sit at the bottom input of each merge; order otherwise doesn't matter.
  const entries = [...byPart.entries()].sort(([a], [c]) => (isPin(a) ? -1 : isPin(c) ? 1 : 0));
  const rot = (m: number, k: number) => { let r = 0; for (let i = 0; i < n; i++) if (m & (1 << i)) r |= 1 << ((i + k) % n); return r; };
  for (const [part, mask] of entries) {
    const made: [number, RNode][] = [];
    for (const m of coverMask(mask, n)) {
      // Reuse a piece already made for this part by rotating it, instead of cutting a new one.
      let node: RNode | null = null;
      for (const [pm, pn] of made) for (let k = 1; k < n && !node; k++) if (rot(pm, k) === m) {
        node = pn;
        if (k === n / 2 && n === 4) node = b.make("rotate180", [node]);
        else if (k <= n / 2) for (let j = 0; j < k; j++) node = b.make("rotateCW", [node]);
        else for (let j = 0; j < n - k; j++) node = b.make("rotateCCW", [node]);
      }
      node ??= piece(b, part, m, n);
      made.push([m, node]);
      pieces.push(node);
    }
  }
  if (!pieces.length) return null;
  let acc = pieces[0];
  for (const p of pieces.slice(1)) acc = b.make("stack", [acc, p]);
  return acc;
}

export interface Step { need: number; n: number; op: OpName; building: string; text: string; inputs: string[]; output: string; note?: string }
export interface Recipe { ok: boolean; verified: boolean; target: string; steps: Step[]; buildings: Record<string, number>; problems: string[]; colors: string[] }

/** Try a few strategies and keep the shortest recipe that checks out. */
export function solve(code: string, maxLayers = 4): Recipe {
  // Pin bases: bottom layers made only of pins sitting exactly under the layer above can be
  // added at the end with the Pin Pusher, which keeps crystals higher up away from them.
  const p = parse(code);
  if (p.ok && p.shape) {
    const t = trim(p.shape);
    let k = 0;
    while (k < t.length - 1 && t[k].every((x, i) => (isPin(x) ? !isEmpty(t[k + 1][i]) : isEmpty(x) && isEmpty(t[k + 1][i])))) k++;
    if (k > 0 && t.slice(k).some(l => l.some(isCrystal))) {
      const top = solveCore(toCode(t.slice(k)), maxLayers);
      if (top.ok) {
        let shape = parse(top.target).shape!;
        const extra: Step[] = [];
        for (let j = 0; j < k; j++) {
          const before = toCode(shape);
          shape = ops.pinPush(shape, maxLayers);
          extra.push({ need: 1, n: top.steps.length + j + 1, op: "pinPush", building: OP_INFO.pinPush.building, text: OP_INFO.pinPush.verb, inputs: [before], output: toCode(shape), note: "Pins go on last, so the Crystal Generator never touches them." });
        }
        const verified = top.verified && toCode(shape) === toCode(t);
        return { ...top, target: toCode(t), steps: [...top.steps, ...extra], verified, buildings: { ...top.buildings, [OP_INFO.pinPush.building]: (top.buildings[OP_INFO.pinPush.building] ?? 0) + k } };
      }
    }
  }
  return solveCore(code, maxLayers);
}

function solveCore(code: string, maxLayers: number): Recipe {
  const a = solveWith(code, maxLayers, false);
  if (!a.ok) return a;
  const b = solveWith(code, maxLayers, true);
  const score = (r: Recipe) => (r.ok && r.verified ? 0 : 1e6) + r.steps.length;
  return score(b) < score(a) ? b : a;
}

const uniformColor = (layer: Part[]) => {
  const cs = new Set(layer.filter(isNormal).map(p => p[1]));
  return cs.size === 1 && !cs.has("u") ? [...cs][0] : null;
};

function solveWith(code: string, maxLayers: number, paintLate: boolean): Recipe {
  const res = parse(code);
  const empty = (problems: string[]): Recipe => ({ ok: false, verified: false, target: code, steps: [], buildings: {}, problems, colors: [] });
  if (!res.ok || !res.shape) return empty([res.error ?? "Invalid code"]);
  const target = trim(res.shape);
  if (!target.length) return empty(["The shape is empty."]);
  const issues = validate(target, maxLayers);
  if (issues.length) return empty(issues);
  const n = partsOf(target);
  const b = new Builder(maxLayers);

  // Plan crystal placeholders: a pin where something below can hold it, otherwise a gap.
  const slices: Part[][] = [];
  const crystalColor: (string | null)[] = [];
  for (let l = 0; l < target.length; l++) {
    const colors = new Set(target[l].filter(isCrystal).map(p => p[1]));
    if (colors.size > 1) return empty([`Layer ${l + 1} has crystals of more than one colour side by side. The solver can't plan that one yet.`]);
    crystalColor.push(colors.size ? [...colors][0] : null);
    slices.push(target[l].map((p, i) => {
      if (!isCrystal(p)) return p;
      const held = l === 0 || !isEmpty(slices[l - 1][i]);
      return held ? PIN : EMPTY;
    }));
  }

  let cur: RNode | null = null;
  let pending: string | null = null;
  let builtLayers = 0;
  const problems: string[] = [];
  const crystallizeNow = (color: string) => {
    // Crystal Generator fills every gap and pin, so nothing else may be empty or a pin right now.
    for (let l = 0; l < builtLayers; l++) for (let i = 0; i < n; i++) {
      const t = target[l][i];
      if (isEmpty(t) || isPin(t)) {
        problems.push(`Crystallizing at layer ${builtLayers} would also fill layer ${l + 1} part ${i + 1}, which should stay ${isPin(t) ? "a pin" : "empty"}. Build that bit separately (for example on the other half, then join with a Swapper).`);
        return;
      }
    }
    cur = b.make("crystallize", [cur!], color);
  };

  for (let l = 0; l < target.length; l++) {
    const c = crystalColor[l];
    if (pending && c && c !== pending) { crystallizeNow(pending); pending = null; }
    if (problems.length) break;
    // "Paint late": build the layer from plain parts, then paint it once it's on top of the stack.
    const single = paintLate ? uniformColor(slices[l]) : null;
    const src = single ? slices[l].map(p => (isNormal(p) ? p[0] + "u" : p)) : slices[l];
    const layer = buildLayer(b, src);
    if (layer) {
      cur = cur ? b.make("stack", [cur, layer]) : layer;
      if (single) cur = b.make("paint", [cur], single);
    }
    builtLayers = l + 1;
    if (c) pending = c;
  }
  if (pending && !problems.length) crystallizeNow(pending);
  if (!cur || problems.length) return { ...empty(problems.length ? problems : ["Couldn't build this shape."]) };

  const final: RNode = cur;
  const verified = final.code === toCode(target);
  // Flatten in build order.
  const order: RNode[] = [];
  const seen = new Set<number>();
  const visit = (nd: RNode) => { if (seen.has(nd.id)) return; seen.add(nd.id); nd.inputs.forEach(visit); order.push(nd); };
  visit(final);
  // How many of each intermediate are needed per finished shape (a Cutter gives both halves at once).
  const need = new Map<number, number>([[final.id, 1]]);
  const cutNeed = new Map<number, { e: number; w: number }>();
  for (const nd of [...order].reverse()) {
    const k = need.get(nd.id) ?? 0;
    for (const inp of nd.inputs) {
      if (nd.op === "cutEast" || nd.op === "cutWest") {
        const c = cutNeed.get(inp.id) ?? { e: 0, w: 0 };
        if (nd.op === "cutEast") c.e += k; else c.w += k;
        cutNeed.set(inp.id, c);
        need.set(inp.id, (need.get(inp.id) ?? 0) - Math.max(c.e - (nd.op === "cutEast" ? k : 0), c.w - (nd.op === "cutWest" ? k : 0)) + Math.max(c.e, c.w));
      } else need.set(inp.id, (need.get(inp.id) ?? 0) + k);
    }
  }
  const steps: Step[] = [];
  const buildings: Record<string, number> = {};
  const colors = new Set<string>();
  for (const nd of order) {
    const info = OP_INFO[nd.op];
    let text = info.verb;
    let note: string | undefined;
    if (nd.op === "extract") text = `Mine ${nd.code} from a shape patch`;
    if (nd.op === "paint") { text = `Paint it ${colorName(nd.arg!)}`; colors.add(nd.arg!); const mix = colorRecipe(nd.arg!); if (mix) note = `Mix the paint in a Color Mixer: ${mix}.`; }
    if (nd.op === "stack") {
      const top = nd.inputs[1].out, bottom = nd.inputs[0].out;
      text = top.length === 1 && trim(nd.out).length === bottom.length ? "Stack to merge the pieces into one layer" : "Stack the second shape on top of the first";
      note = text.startsWith("Stack to merge") ? "The top piece falls into the gaps of the bottom piece, so both end up on the same layer." : undefined;
    }
    if (nd.op === "pinPush") note = "The Pin Pusher adds a layer of pins under every part of the bottom layer.";
    if (nd.op === "crystallize") { text = `Fill every gap and pin with ${colorName(nd.arg!)} crystal`; colors.add(nd.arg!); note = "Crystals can't go on the top input of a Stacker (they'd shatter), so they are grown in place at the end."; }
    buildings[info.building] = (buildings[info.building] ?? 0) + 1;
    steps.push({ need: need.get(nd.id) ?? 1, n: steps.length + 1, op: nd.op, building: info.building, text, inputs: nd.inputs.map(i => i.code), output: nd.code, note });
  }
  return { ok: true, verified, target: toCode(target), steps, buildings, problems: verified ? [] : [`The replay made ${final.code} instead of the target. Treat these steps as a starting point.`], colors: [...colors] };
}

const colorName = (c: string) => ({ u: "uncolored", r: "red", g: "green", b: "blue", c: "cyan", m: "magenta", y: "yellow", w: "white", k: "black" }[c] ?? c);

/** Normal-part count, handy for sorting. */
export const complexity = (s: Shape) => s.flat().filter(p => isNormal(p) || isCrystal(p) || isPin(p)).length;

/** Machines a line needs per 1 shape/min of output: the sum of each step's share (lower is more compact). */
export const lineWeight = (r: Recipe) => r.steps.reduce((a, s) => a + s.need, 0);

/**
 * Recipe optimiser: also tries building every rotation of the shape and turning it at the end,
 * and keeps whichever verified line needs the fewest machines.
 */
export function optimise(code: string, maxLayers = 4): { best: Recipe; standard: Recipe; tried: number } {
  const standard = solve(code, maxLayers);
  const p = parse(code);
  if (!p.ok || !p.shape) return { best: standard, standard, tried: 1 };
  const target = trim(p.shape);
  const n = partsOf(target);
  let best = standard, tried = 1;
  const good = (r: Recipe) => r.ok && r.verified;
  for (let k = 1; k < n; k++) {
    // Build the shape turned k steps counter-clockwise, then rotate it k steps clockwise at the end.
    const pre = ops.rotateCW(target, -k);
    const r = solve(toCode(pre), maxLayers);
    tried++;
    if (!r.ok) continue;
    const ops2: OpName[] = k === n / 2 ? ["rotate180"] : k < n / 2 ? Array(k).fill("rotateCW") : Array(n - k).fill("rotateCCW");
    let shape = parse(r.target).shape!;
    const extra: Step[] = ops2.map((op, j) => {
      const before = toCode(shape);
      shape = op === "rotate180" ? ops.rotate180(shape) : op === "rotateCW" ? ops.rotateCW(shape) : ops.rotateCCW(shape);
      return { need: 1, n: r.steps.length + j + 1, op, building: OP_INFO[op].building, text: OP_INFO[op].verb, inputs: [before], output: toCode(shape), note: j === 0 ? "Turn the finished shape into place." : undefined };
    });
    const cand: Recipe = { ...r, target: toCode(target), steps: [...r.steps, ...extra], verified: r.verified && toCode(shape) === toCode(target),
      buildings: extra.reduce((b, s) => ({ ...b, [s.building]: (b[s.building] ?? 0) + 1 }), { ...r.buildings }) };
    const better = (good(cand) && !good(best)) || (good(cand) === good(best) && (lineWeight(cand) < lineWeight(best) - 1e-9 || (Math.abs(lineWeight(cand) - lineWeight(best)) < 1e-9 && cand.steps.length < best.steps.length)));
    if (better) best = cand;
  }
  return { best, standard, tried };
}
