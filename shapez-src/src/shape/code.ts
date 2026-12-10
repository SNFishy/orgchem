// Shape codes, as used by shapez 2.
// A shape is layers joined by ":" (bottom first). Each layer is N parts of 2 characters: type then colour.
// Normal scenarios have 4 parts per layer (clockwise from north-east), Hexagonal has 6.

export type Part = string; // two characters, e.g. "Cr", "P-", "cw", "--"
export type Layer = Part[];
export type Shape = Layer[];

export const EMPTY: Part = "--";
export const PIN: Part = "P-";

export const QUAD_TYPES = ["C", "R", "S", "W"] as const;
export const HEX_TYPES = ["H", "F", "G"] as const;
export const COLORS = ["u", "r", "g", "b", "c", "m", "y", "w", "k"] as const;
export const PAINT_COLORS = ["r", "g", "b", "c", "m", "y", "w"] as const;

export const TYPE_NAMES: Record<string, string> = {
  C: "Circle", R: "Square", S: "Star", W: "Fan", H: "Hexagon", F: "Flower", G: "Gear", P: "Pin", c: "Crystal",
};
export const COLOR_NAMES: Record<string, string> = {
  u: "Uncolored", r: "Red", g: "Green", b: "Blue", c: "Cyan", m: "Magenta", y: "Yellow", w: "White", k: "Black",
};
export const COLOR_HEX: Record<string, string> = {
  u: "#b8bcc6", r: "#ff4a5a", g: "#3ee07a", b: "#3d8bff", c: "#3fe6f0", m: "#e64cff", y: "#ffd83d", w: "#f4f6fb", k: "#3a3d46",
};

export const isEmpty = (p: Part) => p === EMPTY;
export const isPin = (p: Part) => p === PIN;
export const isCrystal = (p: Part) => p[0] === "c";
export const isNormal = (p: Part) => !isEmpty(p) && !isPin(p) && !isCrystal(p);
export const partColor = (p: Part) => (isNormal(p) || isCrystal(p) ? p[1] : null);

export interface ParseResult { ok: boolean; shape?: Shape; parts?: number; error?: string }

const PART_RE = /^(--|P-|c[urgbcmywk]|[CRSWHFG][urgbcmywk])$/;

export function parse(code: string): ParseResult {
  const clean = code.trim().replace(/\s+/g, "");
  if (!clean) return { ok: false, error: "Type a shape code, like CuCuCuCu" };
  const layers = clean.split(":");
  let n = 0;
  const shape: Shape = [];
  for (let li = 0; li < layers.length; li++) {
    const s = layers[li];
    if (s.length % 2) return { ok: false, error: `Layer ${li + 1} has an odd number of characters` };
    const parts: Part[] = [];
    for (let i = 0; i < s.length; i += 2) {
      const p = s.slice(i, i + 2);
      if (!PART_RE.test(p)) return { ok: false, error: `"${p}" in layer ${li + 1} isn't a valid part` };
      parts.push(p);
    }
    if (n === 0) n = parts.length;
    if (parts.length !== n) return { ok: false, error: `Layer ${li + 1} has ${parts.length} parts, but layer 1 has ${n}` };
    shape.push(parts);
  }
  if (n !== 4 && n !== 6) return { ok: false, error: `Layers need 4 parts (or 6 in Hexagonal), not ${n}` };
  const hex = n === 6;
  for (const l of shape) for (const p of l) {
    if (isNormal(p) && (hex ? !HEX_TYPES.includes(p[0] as never) : !QUAD_TYPES.includes(p[0] as never)))
      return { ok: false, error: `${TYPE_NAMES[p[0]]} parts only exist in ${hex ? "4-part" : "Hexagonal"} shapes` };
  }
  return { ok: true, shape, parts: n };
}

export function toCode(shape: Shape): string {
  return shape.map(l => l.join("")).join(":");
}

export function partsOf(shape: Shape): number {
  return shape[0]?.length ?? 4;
}

export function emptyLayer(n: number): Layer {
  return Array.from({ length: n }, () => EMPTY);
}

export function isLayerEmpty(l: Layer) {
  return l.every(isEmpty);
}

export function trim(shape: Shape): Shape {
  const s = shape.map(l => l.slice());
  while (s.length && isLayerEmpty(s[s.length - 1])) s.pop();
  return s;
}

export function clone(shape: Shape): Shape {
  return shape.map(l => l.slice());
}

/** Rotate the code so equivalent rotations compare equal (smallest code wins). */
export function canonicalRotation(shape: Shape): string {
  const n = partsOf(shape);
  let best = "";
  for (let r = 0; r < n; r++) {
    const c = toCode(shape.map(l => l.map((_, i) => l[(i - r + n) % n])));
    if (!best || c < best) best = c;
  }
  return best;
}

export function describePart(p: Part): string {
  if (isEmpty(p)) return "Empty";
  if (isPin(p)) return "Pin";
  if (isCrystal(p)) return `${COLOR_NAMES[p[1]]} crystal`;
  return `${p[1] === "u" ? "" : COLOR_NAMES[p[1]] + " "}${TYPE_NAMES[p[0]].toLowerCase()}`.replace(/^./, c => c.toUpperCase());
}

export const QUAD_POS = ["north-east", "south-east", "south-west", "north-west"];
export const HEX_POS = ["north-east", "east", "south-east", "south-west", "west", "north-west"];
export const posName = (i: number, n: number) => (n === 6 ? HEX_POS : QUAD_POS)[i];

/** Find every shape code inside free text (used by the save inspector). */
export const SHAPE_CODE_RE = /(?:(?:--|P-|c[urgbcmywk]|[CRSWHFG][urgbcmywk]){4}(?:(?:--|P-|c[urgbcmywk]|[CRSWHFG][urgbcmywk]){2})?)(?::(?:(?:--|P-|c[urgbcmywk]|[CRSWHFG][urgbcmywk]){4}(?:(?:--|P-|c[urgbcmywk]|[CRSWHFG][urgbcmywk]){2})?))*/g;
