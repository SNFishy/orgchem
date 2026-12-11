// Procedural crystal geometry. Every habit is built from a few primitives (faceted prisms, convex hulls,
// rock bases) with jitter from a seed, so each specimen has its own shape. Faces are flat-shaded.
import * as THREE from "three";
import { ConvexGeometry } from "three/examples/jsm/geometries/ConvexGeometry.js";
import { Rng, hash32 } from "../gen/rng";
import type { CrystalSystem, HabitKind } from "../gen/catalog";
import type { Warp } from "../gen/worlds";

export interface CrystalGeo {
  crystal: THREE.BufferGeometry;
  rock?: THREE.BufferGeometry;
  inner?: THREE.BufferGeometry;
  /** points on the crystal surface for sparkles */
  sparkles: THREE.Vector3[];
}

/** Collects triangles, then builds one flat-shaded BufferGeometry. */
class Tris {
  pos: number[] = [];
  add(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) {
    this.pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  }
  quad(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3) {
    this.add(a, b, c);
    this.add(a, c, d);
  }
  addGeo(g: THREE.BufferGeometry, m: THREE.Matrix4) {
    const ng = g.index ? g.toNonIndexed() : g;
    const p = ng.getAttribute("position");
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(m);
      this.pos.push(v.x, v.y, v.z);
    }
    if (ng !== g) ng.dispose();
  }
  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.computeVertexNormals();
    return g;
  }
  get empty() {
    return this.pos.length === 0;
  }
}

interface PrismOpts {
  sides: number;
  r: number;
  h: number; // body length
  tip: number; // termination height
  taper?: number; // top radius / bottom radius
  flat?: number; // 0 = sharp point, 1 = flat top
  bottom?: "flat" | "point" | "open";
  bottomTip?: number;
  jitter?: number;
  squash?: number; // x scale of the cross-section (bladed / rhombic)
  skew?: number; // monoclinic slant of the tip
}

/** A faceted prism along +Y from the origin, with a pyramidal termination. */
function prism(t: Tris, rng: Rng, o: PrismOpts, m: THREE.Matrix4) {
  const n = o.sides;
  const taper = o.taper ?? 1;
  const jit = o.jitter ?? 0.12;
  const sq = o.squash ?? 1;
  const rad: number[] = [];
  for (let i = 0; i < n; i++) rad.push(1 + (rng.next() - 0.5) * 2 * jit);
  const ring = (y: number, rs: number) => {
    const out: THREE.Vector3[] = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      out.push(new THREE.Vector3(Math.cos(a) * rs * rad[i] * sq, y, Math.sin(a) * rs * rad[i]).applyMatrix4(m));
    }
    return out;
  };
  const b = ring(0, o.r);
  const top = ring(o.h, o.r * taper);
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    t.quad(b[i], b[j], top[j], top[i]);
  }
  // termination
  const flat = o.flat ?? 0;
  const skew = o.skew ?? 0;
  const apex = new THREE.Vector3(skew * o.r, o.h + o.tip, 0).applyMatrix4(m);
  if (flat > 0.02) {
    const cap = ring(o.h + o.tip * (1 - flat * 0.6), o.r * taper * flat * 0.85).map((v, i) => (i >= 0 ? v : v));
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      t.quad(top[i], top[j], cap[j], cap[i]);
    }
    const c = cap.reduce((acc, v) => acc.add(v), new THREE.Vector3()).multiplyScalar(1 / n);
    for (let i = 0; i < n; i++) t.add(cap[i], cap[(i + 1) % n], c);
  } else {
    for (let i = 0; i < n; i++) t.add(top[i], top[(i + 1) % n], apex);
  }
  const bottom = o.bottom ?? "flat";
  if (bottom === "point") {
    const bapex = new THREE.Vector3(-skew * o.r, -(o.bottomTip ?? o.tip), 0).applyMatrix4(m);
    for (let i = 0; i < n; i++) t.add(b[(i + 1) % n], b[i], bapex);
  } else if (bottom === "flat") {
    const c = new THREE.Vector3(0, 0, 0).applyMatrix4(m);
    for (let i = 0; i < n; i++) t.add(b[(i + 1) % n], b[i], c);
  }
}

/** Matrix placing a +Y primitive at `pos`, pointing along `dir`, spun by `spin`. */
function place(pos: THREE.Vector3, dir: THREE.Vector3, spin = 0, scale = 1): THREE.Matrix4 {
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  const qs = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), spin);
  q.multiply(qs);
  return new THREE.Matrix4().compose(pos, q, new THREE.Vector3(scale, scale, scale));
}

/** Random direction within `cone` radians of `axis`. */
function coneDir(rng: Rng, axis: THREE.Vector3, cone: number): THREE.Vector3 {
  const a = rng.next() * Math.PI * 2;
  const c = Math.cos(cone * Math.sqrt(rng.next()));
  const s = Math.sqrt(1 - c * c);
  const local = new THREE.Vector3(Math.cos(a) * s, c, Math.sin(a) * s);
  return local.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), axis.clone().normalize()));
}

/** Lumpy rock from a convex hull of jittered points. */
function rock(t: Tris, rng: Rng, sx: number, sy: number, sz: number, m: THREE.Matrix4, flatTop = true, pts = 26) {
  const ps: THREE.Vector3[] = [];
  for (let i = 0; i < pts; i++) {
    const u = rng.next() * 2 - 1, a = rng.next() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    const r = 0.75 + rng.next() * 0.3;
    let y = u * r * sy;
    if (flatTop && y > sy * 0.35) y = sy * 0.35 + (y - sy * 0.35) * 0.25;
    ps.push(new THREE.Vector3(Math.cos(a) * s * r * sx, y, Math.sin(a) * s * r * sz));
  }
  const g = new ConvexGeometry(ps);
  t.addGeo(g, m);
  g.dispose();
}

function hull(t: Tris, ps: THREE.Vector3[], m: THREE.Matrix4) {
  const g = new ConvexGeometry(ps);
  t.addGeo(g, m);
  g.dispose();
}

const SIDES: Record<CrystalSystem, number> = { cubic: 4, hexagonal: 6, trigonal: 6, tetragonal: 4, orthorhombic: 4, monoclinic: 4, triclinic: 5, amorphous: 7 };

export function buildCrystal(kind: HabitKind, system: CrystalSystem, seed: number, warp?: Warp): CrystalGeo {
  const rng = new Rng(hash32(seed, kind));
  const c = new Tris();
  const r = new Tris();
  const inner = new Tris();
  const I = new THREE.Matrix4();
  const up = new THREE.Vector3(0, 1, 0);
  const sides = SIDES[system];
  const squash = system === "orthorhombic" ? 0.62 : system === "monoclinic" ? 0.75 : 1;
  const skew = system === "monoclinic" || system === "triclinic" ? 0.35 : 0;
  const flatTip = system === "cubic" ? 0.7 : system === "tetragonal" ? 0.15 : 0;
  const tipK = system === "tetragonal" ? 0.9 : system === "orthorhombic" ? 0.7 : 0.55;
  const base = (rr: number, h: number, extra: Partial<PrismOpts> = {}): PrismOpts => ({
    sides, r: rr, h, tip: rr * 2 * tipK, flat: flatTip, squash, skew, jitter: system === "triclinic" ? 0.2 : 0.12, ...extra,
  });
  const spin = () => rng.next() * Math.PI * 2;

  switch (kind) {
    case "prism":
      prism(c, rng, base(0.34, 1.3 + rng.next() * 0.5), place(new THREE.Vector3(0, 0, 0), coneDir(rng, up, 0.12), spin()));
      break;
    case "point":
      prism(c, rng, base(0.42, 1.5 + rng.next() * 0.6, { taper: 0.55, tip: 0.9, flat: 0, bottom: "flat" }), place(new THREE.Vector3(), up, spin()));
      break;
    case "double":
      prism(c, rng, base(0.3, 1.1 + rng.next() * 0.4, { bottom: "point", flat: Math.min(flatTip, 0.3) }), place(new THREE.Vector3(), coneDir(rng, up, 0.3), spin()));
      break;
    case "tablet":
      prism(c, rng, { sides: sides === 4 ? 4 : 6, r: 0.95, h: 0.22 + rng.next() * 0.12, tip: 0.12, flat: 0.75, jitter: 0.08, squash: system === "orthorhombic" ? 0.7 : 1, bottom: "point", bottomTip: 0.12 }, place(new THREE.Vector3(), coneDir(rng, up, 0.25), spin()));
      break;
    case "cluster": {
      rock(r, rng, 1.0, 0.35, 0.8, place(new THREE.Vector3(0, -0.1, 0), up));
      const n = 5 + rng.int(0, 6);
      for (let i = 0; i < n; i++) {
        const a = rng.next() * Math.PI * 2, d = Math.sqrt(rng.next()) * 0.55;
        const pos = new THREE.Vector3(Math.cos(a) * d, 0.05, Math.sin(a) * d * 0.8);
        const dir = coneDir(rng, new THREE.Vector3(pos.x * 0.9, 1, pos.z * 0.9), 0.35);
        const big = i === 0 ? 1.4 : 0.55 + rng.next() * 0.8;
        prism(c, rng, base(0.13 * (0.7 + big * 0.4), 0.55 * big, { bottom: "open" }), place(pos, dir, spin()));
      }
      break;
    }
    case "druze": {
      rock(r, rng, 1.15, 0.28, 0.9, place(new THREE.Vector3(0, -0.15, 0), up), true, 30);
      const n = 70 + rng.int(0, 40);
      for (let i = 0; i < n; i++) {
        const a = rng.next() * Math.PI * 2, d = Math.sqrt(rng.next()) * 0.85;
        const pos = new THREE.Vector3(Math.cos(a) * d, -0.02 - d * d * 0.12, Math.sin(a) * d * 0.72);
        const s = 0.04 + rng.next() * 0.05;
        prism(c, rng, base(s, s * (0.8 + rng.next()), { tip: s * 1.8, bottom: "open", jitter: 0.25 }), place(pos, coneDir(rng, up, 0.6), spin()));
      }
      break;
    }
    case "geode": {
      // outer shell (rock) as a cut-open bowl, crystals pointing inward
      const segs = 18, rings = 7, R = 1, R2 = 0.8;
      const ptOuter = (i: number, j: number) => {
        const th = (i / segs) * Math.PI * 2, ph = (j / rings) * (Math.PI / 2);
        const k = 1 + (hash32(seed, i % segs, j) % 100) / 900;
        return new THREE.Vector3(Math.cos(th) * Math.sin(ph) * R * k, -Math.cos(ph) * R * 0.85 * k, Math.sin(th) * Math.sin(ph) * R * k);
      };
      const ptInner = (i: number, j: number) => {
        const th = (i / segs) * Math.PI * 2, ph = (j / rings) * (Math.PI / 2);
        return new THREE.Vector3(Math.cos(th) * Math.sin(ph) * R2, -Math.cos(ph) * R2 * 0.85, Math.sin(th) * Math.sin(ph) * R2);
      };
      for (let i = 0; i < segs; i++)
        for (let j = 0; j < rings; j++) {
          r.quad(ptOuter(i, j), ptOuter(i + 1, j), ptOuter(i + 1, j + 1), ptOuter(i, j + 1));
          r.quad(ptInner(i, j + 1), ptInner(i + 1, j + 1), ptInner(i + 1, j), ptInner(i, j));
        }
      for (let i = 0; i < segs; i++) r.quad(ptOuter(i, rings), ptOuter(i + 1, rings), ptInner(i + 1, rings), ptInner(i, rings));
      const n = 120;
      for (let i = 0; i < n; i++) {
        const th = rng.next() * Math.PI * 2, ph = 0.15 + rng.next() * (Math.PI / 2 - 0.25);
        const p = new THREE.Vector3(Math.cos(th) * Math.sin(ph) * R2, -Math.cos(ph) * R2 * 0.85, Math.sin(th) * Math.sin(ph) * R2);
        const dir = p.clone().multiplyScalar(-1).normalize();
        const s = 0.05 + rng.next() * 0.06;
        prism(c, rng, base(s, s * (1 + rng.next() * 1.5), { tip: s * 1.8, bottom: "open", jitter: 0.25 }), place(p.multiplyScalar(1.01), coneDir(rng, dir, 0.3), spin()));
      }
      break;
    }
    case "cube": {
      const s = 0.55;
      const ps: THREE.Vector3[] = [];
      for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) ps.push(new THREE.Vector3(x * s * (1 + rng.range(-0.04, 0.04)), y * s, z * s * (1 + rng.range(-0.04, 0.04))));
      // a small cube grown on the corner for interest
      hull(c, ps, place(new THREE.Vector3(0, 0, 0), coneDir(rng, up, 0.25), spin()));
      if (rng.chance(0.7)) {
        const s2 = s * (0.35 + rng.next() * 0.2);
        const ps2 = ps.map((p) => p.clone().multiplyScalar(s2 / s));
        hull(c, ps2, place(new THREE.Vector3(s * 0.75, s * 0.55, s * 0.4), coneDir(rng, up, 0.5), spin()));
      }
      break;
    }
    case "octa": {
      const ps = [new THREE.Vector3(1, 0, 0), new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 1.05, 0), new THREE.Vector3(0, -1.05, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 0, -1)].map((p) =>
        p.multiplyScalar(0.8 * (1 + rng.range(-0.06, 0.06))),
      );
      // slight truncation on the corners
      const trunc = ps.flatMap((p) => {
        const out: THREE.Vector3[] = [];
        for (const q of ps) if (q !== p && q.distanceTo(p) < 1.5) out.push(p.clone().lerp(q, 0.08));
        return out;
      });
      hull(c, trunc, place(new THREE.Vector3(), coneDir(rng, up, 0.3), spin()));
      break;
    }
    case "dodeca": {
      const ps: THREE.Vector3[] = [];
      for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) ps.push(new THREE.Vector3(x, y, z));
      for (const a of [0, 1, 2]) for (const sgn of [-2, 2]) {
        const v = new THREE.Vector3();
        v.setComponent(a, sgn);
        ps.push(v);
      }
      hull(c, ps.map((p) => p.multiplyScalar(0.42 * (1 + rng.range(-0.03, 0.03)))), place(new THREE.Vector3(), coneDir(rng, up, 0.4), spin()));
      break;
    }
    case "hopper": {
      // stepped square frames getting smaller towards the middle: the classic hollow hopper
      const steps = 5;
      const sx = 0.85;
      for (let k = 0; k < steps; k++) {
        const outer = sx * (1 - k * 0.16), w = sx * 0.13, y = -k * 0.12, h = 0.12;
        const bars: [number, number, number, number][] = [
          [0, outer - w / 2, outer * 2, w], [0, -(outer - w / 2), outer * 2, w],
          [outer - w / 2, 0, w, outer * 2 - w * 2], [-(outer - w / 2), 0, w, outer * 2 - w * 2],
        ];
        for (const [bx, bz, bw, bd] of bars) {
          const g = new THREE.BoxGeometry(bw, h, bd);
          c.addGeo(g, new THREE.Matrix4().makeTranslation(bx, y, bz));
          g.dispose();
        }
      }
      // base
      const g = new THREE.BoxGeometry(sx * 0.6, 0.1, sx * 0.6);
      c.addGeo(g, new THREE.Matrix4().makeTranslation(0, -steps * 0.12, 0));
      g.dispose();
      break;
    }
    case "needles": {
      rock(r, rng, 0.45, 0.3, 0.4, place(new THREE.Vector3(0, -0.35, 0), up));
      const n = 40 + rng.int(0, 30);
      for (let i = 0; i < n; i++) {
        const dir = coneDir(rng, up, 1.1);
        const len = 0.8 + rng.next() * 0.7;
        prism(c, rng, { sides: 4, r: 0.018 + rng.next() * 0.015, h: len, tip: 0.05, bottom: "open", jitter: 0.1 }, place(new THREE.Vector3(0, -0.2, 0), dir, spin()));
      }
      break;
    }
    case "blades": {
      rock(r, rng, 0.6, 0.25, 0.45, place(new THREE.Vector3(0, -0.3, 0), up));
      const n = 5 + rng.int(0, 4);
      for (let i = 0; i < n; i++) {
        const a = (i / n - 0.5) * 1.8 + rng.range(-0.1, 0.1);
        const dir = new THREE.Vector3(Math.sin(a), Math.cos(a), rng.range(-0.25, 0.25));
        prism(c, rng, { sides: 4, r: 0.22, h: 0.9 + rng.next() * 0.6, tip: 0.18, flat: 0.25, squash: 0.18, jitter: 0.05, bottom: "open", skew: 0.4 }, place(new THREE.Vector3(rng.range(-0.15, 0.15), -0.2, rng.range(-0.1, 0.1)), dir, Math.PI / 2 + rng.range(-0.3, 0.3)));
      }
      break;
    }
    case "sceptre": {
      const stemH = 1.0 + rng.next() * 0.3;
      prism(c, rng, base(0.12, stemH, { tip: 0.1, flat: 0.5 }), place(new THREE.Vector3(0, -0.9, 0), up, spin()));
      prism(c, rng, base(0.3, 0.5, { bottom: "flat" }), place(new THREE.Vector3(0, -0.9 + stemH - 0.05, 0), coneDir(rng, up, 0.05), spin()));
      break;
    }
    case "twin": {
      const ang = 0.73; // ~84° between the two individuals
      const tw = spin();
      prism(c, rng, base(0.22, 1.1, { bottom: "flat" }), place(new THREE.Vector3(0, -0.6, 0), new THREE.Vector3(Math.sin(ang), Math.cos(ang), 0), tw));
      prism(c, rng, base(0.22, 1.1, { bottom: "flat" }), place(new THREE.Vector3(0, -0.6, 0), new THREE.Vector3(-Math.sin(ang), Math.cos(ang), 0), tw + 0.5));
      break;
    }
    case "star": {
      const arms = 6;
      const tilt = rng.range(-0.15, 0.15);
      for (let i = 0; i < arms; i++) {
        const a = (i / arms) * Math.PI * 2 + tilt;
        const dir = new THREE.Vector3(Math.cos(a), rng.range(-0.08, 0.08), Math.sin(a));
        prism(c, rng, base(0.13, 0.65 + rng.next() * 0.15, { bottom: "open", flat: Math.min(flatTip, 0.2) }), place(new THREE.Vector3(), dir, spin()));
      }
      const core: THREE.Vector3[] = [];
      for (let i = 0; i < 14; i++) core.push(coneDir(rng, up, Math.PI).multiplyScalar(0.18));
      hull(c, core, I);
      break;
    }
    case "botryoid": {
      rock(r, rng, 0.95, 0.28, 0.8, place(new THREE.Vector3(0, -0.3, 0), up));
      const n = 14 + rng.int(0, 10);
      for (let i = 0; i < n; i++) {
        const a = rng.next() * Math.PI * 2, d = Math.sqrt(rng.next()) * 0.6;
        const rad = 0.16 + rng.next() * 0.2 * (1 - d);
        const g = new THREE.IcosahedronGeometry(rad, 1);
        c.addGeo(g, new THREE.Matrix4().makeTranslation(Math.cos(a) * d, -0.15 + rad * 0.6 + (0.6 - d) * 0.25, Math.sin(a) * d * 0.8));
        g.dispose();
      }
      break;
    }
    case "phantom": {
      const h = 1.3 + rng.next() * 0.3, sp = spin();
      const m = place(new THREE.Vector3(0, -0.9, 0), up, sp);
      prism(c, rng, base(0.38, h), m);
      // ghost crystals trapped inside: two smaller, nested terminations
      const r2 = new Rng(hash32(seed, "ph"));
      prism(inner, r2, base(0.25, h * 0.7, { bottom: "flat", jitter: 0.02 }), place(new THREE.Vector3(0, -0.85, 0), up, sp));
      prism(inner, r2, base(0.15, h * 0.45, { bottom: "flat", jitter: 0.02 }), place(new THREE.Vector3(0, -0.8, 0), up, sp));
      break;
    }
    case "cathedral": {
      const sp = spin();
      prism(c, rng, base(0.3, 1.5, { bottom: "flat" }), place(new THREE.Vector3(0, -1, 0), up, sp));
      const n = 6 + rng.int(0, 4);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rng.range(-0.2, 0.2);
        const y = -1 + rng.next() * 0.6;
        const h = 0.6 + rng.next() * 0.9;
        const off = 0.2 + rng.next() * 0.06;
        prism(c, rng, base(0.13 + rng.next() * 0.07, h, { bottom: "flat" }), place(new THREE.Vector3(Math.cos(a) * off, y, Math.sin(a) * off), coneDir(rng, up, 0.08), sp));
      }
      break;
    }
    case "crown": {
      rock(r, rng, 0.8, 0.22, 0.8, place(new THREE.Vector3(0, -0.75, 0), up));
      prism(c, rng, base(0.28, 1.2, { bottom: "open" }), place(new THREE.Vector3(0, -0.65, 0), up, spin()));
      const n = 9 + rng.int(0, 4);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const pos = new THREE.Vector3(Math.cos(a) * 0.55, -0.65, Math.sin(a) * 0.55);
        const dir = new THREE.Vector3(Math.cos(a) * 0.5, 1, Math.sin(a) * 0.5);
        prism(c, rng, base(0.11, 0.35 + rng.next() * 0.35, { bottom: "open" }), place(pos, dir, spin()));
      }
      break;
    }
    case "column":
      prism(c, rng, base(0.5, 0.9 + rng.next() * 0.3, { tip: 0.05, flat: 0.95 }), place(new THREE.Vector3(0, -0.5, 0), coneDir(rng, up, 0.06), spin()));
      break;
    case "pyramid":
      prism(c, rng, { sides: 4, r: 0.85, h: 0.05, tip: 1.3 + rng.next() * 0.3, jitter: 0.05 }, place(new THREE.Vector3(0, -0.6, 0), up, spin()));
      break;
    case "spindle":
      prism(c, rng, base(0.3, 0.6, { tip: 0.9, flat: 0, bottom: "point", bottomTip: 0.9, taper: 1 }), place(new THREE.Vector3(0, -0.3, 0), coneDir(rng, up, 0.35), spin()));
      break;
    case "plates": {
      const n = 5 + rng.int(0, 3);
      for (let i = 0; i < n; i++) {
        const rr = 0.65 + rng.next() * 0.25;
        prism(c, rng, { sides: sides === 4 ? 4 : 6, r: rr, h: 0.07, tip: 0.04, flat: 0.85, jitter: 0.06, bottom: "flat" }, place(new THREE.Vector3(rng.range(-0.15, 0.15), -0.5 + i * 0.15, rng.range(-0.15, 0.15)), coneDir(rng, up, 0.12), spin()));
      }
      break;
    }
    case "rhombo": {
      // a cube sheared along its body diagonal
      const ps: THREE.Vector3[] = [];
      const sh = new THREE.Matrix4().makeShear(0.35, 0, 0.35, 0, 0, 0);
      for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) ps.push(new THREE.Vector3(x * 0.5, y * 0.5, z * 0.5).applyMatrix4(sh));
      hull(c, ps, place(new THREE.Vector3(), coneDir(rng, up, 0.3), spin()));
      break;
    }
    case "bipyramid":
      prism(c, rng, { sides: sides === 6 ? 6 : 4, r: 0.6, h: 0.08, tip: 0.95, bottom: "point", bottomTip: 0.95, jitter: 0.05 }, place(new THREE.Vector3(0, -0.04, 0), coneDir(rng, up, 0.2), spin()));
      break;
    case "barrel": {
      const sp = spin(), dir = coneDir(rng, up, 0.15);
      const ps: THREE.Vector3[] = [];
      const n = sides === 4 ? 8 : 12;
      for (let j = 0; j <= 4; j++) {
        const y = -0.55 + j * 0.275;
        const rr = 0.42 + Math.sin((j / 4) * Math.PI) * 0.16;
        for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; ps.push(new THREE.Vector3(Math.cos(a) * rr, y, Math.sin(a) * rr)); }
      }
      hull(c, ps, place(new THREE.Vector3(), dir, sp));
      break;
    }
    case "fan": {
      rock(r, rng, 0.45, 0.22, 0.35, place(new THREE.Vector3(0, -0.6, 0), up));
      const n = 9 + rng.int(0, 4);
      for (let i = 0; i < n; i++) {
        const a = (i / (n - 1) - 0.5) * 2.3;
        const dir = new THREE.Vector3(Math.sin(a), Math.cos(a), rng.range(-0.05, 0.05));
        prism(c, rng, { sides: 4, r: 0.08, h: 0.9 + rng.next() * 0.35, tip: 0.1, squash: 0.35, jitter: 0.04, bottom: "open" }, place(new THREE.Vector3(0, -0.5, 0), dir, spin()));
      }
      break;
    }
    case "radiating": {
      const n = 26 + rng.int(0, 12);
      for (let i = 0; i < n; i++) {
        const dir = coneDir(rng, up, Math.PI);
        prism(c, rng, { sides: 4, r: 0.04 + rng.next() * 0.02, h: 0.6 + rng.next() * 0.35, tip: 0.08, jitter: 0.06, bottom: "open" }, place(new THREE.Vector3(), dir, spin()));
      }
      const core: THREE.Vector3[] = [];
      for (let i = 0; i < 12; i++) core.push(coneDir(rng, up, Math.PI).multiplyScalar(0.15));
      hull(c, core, I);
      break;
    }
    case "scaleno": {
      // dogtooth: two steep six-sided pyramids with twisted, alternating radii
      const ps: THREE.Vector3[] = [];
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2, rr = i % 2 ? 0.32 : 0.42;
        ps.push(new THREE.Vector3(Math.cos(a) * rr, (i % 2 ? 0.08 : -0.08), Math.sin(a) * rr));
      }
      ps.push(new THREE.Vector3(0, 1.1, 0), new THREE.Vector3(0, -0.45, 0));
      hull(c, ps, place(new THREE.Vector3(0, -0.2, 0), coneDir(rng, up, 0.15), spin()));
      break;
    }
    case "rosette": {
      const n = 8 + rng.int(0, 4);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rng.range(-0.15, 0.15);
        const tilt = 0.5 + rng.next() * 0.6;
        const dir = new THREE.Vector3(Math.cos(a) * Math.sin(tilt), Math.cos(tilt), Math.sin(a) * Math.sin(tilt));
        prism(c, rng, { sides: 6, r: 0.42, h: 0.05, tip: 0.04, flat: 0.8, squash: 1, jitter: 0.1, bottom: "flat" }, place(new THREE.Vector3(Math.cos(a) * 0.12, -0.1 + rng.range(-0.05, 0.1), Math.sin(a) * 0.12), new THREE.Vector3().crossVectors(dir, new THREE.Vector3(-Math.sin(a), 0, Math.cos(a))).normalize(), spin()));
      }
      break;
    }
    case "stalactite": {
      rock(r, rng, 1.0, 0.22, 0.75, place(new THREE.Vector3(0, 0.8, 0), new THREE.Vector3(0, -1, 0)), true);
      const n = 6 + rng.int(0, 5);
      const down = new THREE.Vector3(0, -1, 0);
      for (let i = 0; i < n; i++) {
        const a = rng.next() * Math.PI * 2, d = Math.sqrt(rng.next()) * 0.6;
        prism(c, rng, base(0.08 + rng.next() * 0.08, 0.4 + rng.next() * 1.0, { taper: 0.45, tip: 0.25, flat: 0, bottom: "open" }), place(new THREE.Vector3(Math.cos(a) * d, 0.72, Math.sin(a) * d * 0.8), coneDir(rng, down, 0.1), spin()));
      }
      break;
    }
    case "trapezo": {
      const g = new THREE.IcosahedronGeometry(0.75, 0);
      const pts: THREE.Vector3[] = [];
      const pos = g.getAttribute("position");
      for (let i = 0; i < pos.count; i++) pts.push(new THREE.Vector3().fromBufferAttribute(pos, i));
      // add face centres pushed out a little to make kite faces
      for (let i = 0; i < pos.count; i += 3) {
        const cc = new THREE.Vector3().fromBufferAttribute(pos, i).add(new THREE.Vector3().fromBufferAttribute(pos, i + 1)).add(new THREE.Vector3().fromBufferAttribute(pos, i + 2)).multiplyScalar(1 / 3);
        pts.push(cc.setLength(0.8 * (1 + rng.range(-0.02, 0.02))));
      }
      g.dispose();
      hull(c, pts, place(new THREE.Vector3(), coneDir(rng, up, 0.5), spin()));
      break;
    }
    case "fishtail": {
      const sp = spin();
      for (const sgn of [-1, 1]) prism(c, rng, { sides: 4, r: 0.3, h: 1.1, tip: 0.25, squash: 0.3, flat: 0.2, jitter: 0.05, bottom: "flat", skew: 0.3 * sgn }, place(new THREE.Vector3(0, -0.6, 0), new THREE.Vector3(sgn * 0.42, 1, 0), sp));
      break;
    }
    case "tower": {
      const sp = spin();
      const tiers = 4 + rng.int(0, 2);
      let y = -0.9;
      for (let i = 0; i < tiers; i++) {
        const rr = 0.5 * (1 - i / (tiers + 1));
        const h = 0.32;
        prism(c, rng, base(rr, h, { tip: rr * 0.5, flat: i === tiers - 1 ? 0 : 0.6, bottom: "flat" }), place(new THREE.Vector3(0, y, 0), up, sp + i * 0.3));
        y += h + rr * 0.15;
      }
      break;
    }
    case "obelisk":
      prism(c, rng, { sides: 4, r: 0.3, h: 1.6, tip: 0.3, taper: 0.62, jitter: 0.02 }, place(new THREE.Vector3(0, -1, 0), up, spin()));
      break;
    case "skeletal": {
      // the edges of an octahedron, as thin glassy struts
      const vs = [new THREE.Vector3(0.85, 0, 0), new THREE.Vector3(-0.85, 0, 0), new THREE.Vector3(0, 0.95, 0), new THREE.Vector3(0, -0.95, 0), new THREE.Vector3(0, 0, 0.85), new THREE.Vector3(0, 0, -0.85)];
      const m = place(new THREE.Vector3(), coneDir(rng, up, 0.25), spin());
      for (let i = 0; i < vs.length; i++) for (let j = i + 1; j < vs.length; j++) {
        if (vs[i].distanceTo(vs[j]) > 1.5) continue;
        const dir = vs[j].clone().sub(vs[i]);
        prism(c, rng, { sides: 4, r: 0.05, h: dir.length(), tip: 0.001, flat: 1, jitter: 0, bottom: "flat" }, new THREE.Matrix4().multiplyMatrices(m, place(vs[i], dir)));
      }
      // a smaller inner frame
      for (let i = 0; i < vs.length; i++) for (let j = i + 1; j < vs.length; j++) {
        if (vs[i].distanceTo(vs[j]) > 1.5) continue;
        const a = vs[i].clone().multiplyScalar(0.5), b = vs[j].clone().multiplyScalar(0.5);
        prism(inner, rng, { sides: 4, r: 0.03, h: b.clone().sub(a).length(), tip: 0.001, flat: 1, jitter: 0, bottom: "flat" }, new THREE.Matrix4().multiplyMatrices(m, place(a, b.clone().sub(a))));
      }
      break;
    }
    case "japan": {
      const sp = spin();
      const ang = 0.735; // 84.5°
      for (const sgn of [-1, 1]) prism(c, rng, { sides: 6, r: 0.3, h: 0.95, tip: 0.3, squash: 0.28, jitter: 0.04, bottom: "flat" }, place(new THREE.Vector3(0, -0.55, 0), new THREE.Vector3(Math.sin(ang) * sgn, Math.cos(ang), 0), sp));
      break;
    }
    case "dendrite": {
      const grow = (pos: THREE.Vector3, dir: THREE.Vector3, len: number, depth: number) => {
        prism(c, rng, { sides: 4, r: 0.035 * (1 + depth * 0.4), h: len, tip: 0.05, jitter: 0.05, bottom: "open" }, place(pos, dir));
        if (depth <= 0) return;
        const steps = 3;
        for (let k = 1; k <= steps; k++) {
          const p = pos.clone().add(dir.clone().normalize().multiplyScalar((len * k) / (steps + 1)));
          for (const sgn of [-1, 1]) {
            const d2 = dir.clone().applyAxisAngle(new THREE.Vector3(0, 0, 1), sgn * (0.9 + rng.range(-0.15, 0.15)));
            grow(p, d2, len * (0.45 - k * 0.06), depth - 1);
          }
        }
      };
      grow(new THREE.Vector3(0, -1, 0), new THREE.Vector3(rng.range(-0.1, 0.1), 1, 0), 1.9, 2);
      break;
    }
    case "halo": {
      const n = 14 + rng.int(0, 6);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const pos = new THREE.Vector3(Math.cos(a) * 0.65, rng.range(-0.06, 0.06), Math.sin(a) * 0.65);
        const dir = new THREE.Vector3(Math.cos(a), 0.5 + rng.next() * 0.5, Math.sin(a));
        prism(c, rng, base(0.08, 0.25 + rng.next() * 0.25, { bottom: "point", bottomTip: 0.1, flat: 0 }), place(pos, dir, spin()));
      }
      break;
    }
  }

  if (warp) applyWarp([c, r, inner], warp);
  const out: CrystalGeo = { crystal: c.build(), sparkles: [] };
  if (!r.empty) out.rock = r.build();
  if (!inner.empty) out.inner = inner.build();
  normalize(out);
  // sparkle anchor points sampled from crystal vertices
  const p = out.crystal.getAttribute("position");
  const sr = new Rng(hash32(seed, "sp"));
  for (let i = 0; i < 14 && p.count; i++) out.sparkles.push(new THREE.Vector3().fromBufferAttribute(p, Math.floor(sr.next() * p.count)));
  return out;
}

/** Bends, twists, stretches or repeats a finished shape: how the newer mines get their own forms. */
function applyWarp(sets: Tris[], w: Warp) {
  const all = sets.filter((t) => !t.empty);
  const box = new THREE.Box3();
  const v = new THREE.Vector3();
  for (const t of all) for (let i = 0; i < t.pos.length; i += 3) box.expandByPoint(v.set(t.pos[i], t.pos[i + 1], t.pos[i + 2]));
  const ctr = box.getCenter(new THREE.Vector3());
  const H = Math.max(0.01, box.max.y - box.min.y);
  const W = Math.max(box.max.x - box.min.x, box.max.z - box.min.z, 0.01);
  // move the shape so it stands on the origin
  for (const t of all) for (let i = 0; i < t.pos.length; i += 3) { t.pos[i] -= ctr.x; t.pos[i + 1] -= box.min.y; t.pos[i + 2] -= ctr.z; }
  if (w.arr) {
    const mats: THREE.Matrix4[] = [];
    const M = (pos: [number, number, number], rot: [number, number, number], k: number, flip = false) =>
      new THREE.Matrix4().compose(new THREE.Vector3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), new THREE.Vector3(k, flip ? -k : k, k));
    const n = w.n ?? ({ ring: 6, spiral: 5, stack: 3, mirror: 2, pair: 2, cross: 2 } as const)[w.arr];
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2;
      if (w.arr === "ring") mats.push(M([Math.cos(a) * W * 0.7, 0, Math.sin(a) * W * 0.7], [0, -a, 0], 0.55));
      else if (w.arr === "spiral") mats.push(M([Math.cos(a * 1.3) * W * 0.55, k * H * 0.3, Math.sin(a * 1.3) * W * 0.55], [0, -a * 1.3, 0], 0.55 * (1 - k * 0.07)));
      else if (w.arr === "stack") mats.push(M([0, k * H * 0.62, 0], [0, k * 0.6, 0], Math.pow(0.78, k)));
      else if (w.arr === "mirror") mats.push(M([0, 0, 0], [0, 0, 0], 1, k === 1));
      else if (w.arr === "pair") mats.push(M([(k ? 1 : -1) * W * 0.22, 0, 0], [0, 0, (k ? -1 : 1) * 0.38], 0.85));
      else mats.push(M([0, 0, 0], [0, k * Math.PI / 2, (k ? -1 : 1) * 0.55], 0.9));
    }
    for (const t of all) {
      const src = t.pos;
      const out: number[] = [];
      for (const m of mats) {
        const flip = m.determinant() < 0;
        for (let i = 0; i < src.length; i += 9) {
          const tri = [0, 3, 6].map((o) => v.set(src[i + o], src[i + o + 1], src[i + o + 2]).applyMatrix4(m).toArray());
          if (flip) tri.reverse();
          for (const p of tri) out.push(p[0], p[1], p[2]);
        }
      }
      t.pos = out;
    }
  }
  // per-vertex bends: height t runs 0 at the base to 1 at the top
  let y0 = Infinity, y1 = -Infinity;
  for (const t of all) for (let i = 1; i < t.pos.length; i += 3) { y0 = Math.min(y0, t.pos[i]); y1 = Math.max(y1, t.pos[i]); }
  const h = Math.max(0.01, y1 - y0);
  const [sx, sy, sz] = w.sc ?? [1, 1, 1];
  for (const t of all) {
    const p = t.pos;
    for (let i = 0; i < p.length; i += 3) {
      let x = p[i], y = p[i + 1], z = p[i + 2];
      const f = (y - y0) / h;
      if (w.tp !== undefined) { const k = 1 + (w.tp - 1) * f; x *= k; z *= k; }
      if (w.wv) { const k = 1 + w.wv * Math.sin(f * Math.PI * 6); x *= k; z *= k; }
      if (w.tw) { const a = w.tw * f, ca = Math.cos(a), sa = Math.sin(a); [x, z] = [x * ca - z * sa, x * sa + z * ca]; }
      if (w.sh) x += w.sh * h * f;
      if (w.bd) x += w.bd * h * f * f;
      p[i] = x * sx; p[i + 1] = y * sy; p[i + 2] = z * sz;
    }
  }
}

/** Centre and scale so the whole specimen fits a radius-1.15 sphere around the origin, whatever its rotation. */
function normalize(g: CrystalGeo) {
  const box = new THREE.Box3();
  const geos = [g.crystal, g.rock, g.inner].filter(Boolean) as THREE.BufferGeometry[];
  for (const geo of geos) {
    geo.computeBoundingBox();
    box.union(geo.boundingBox!);
  }
  const ctr = box.getCenter(new THREE.Vector3());
  let rad = 0;
  const v = new THREE.Vector3();
  for (const geo of geos) {
    const p = geo.getAttribute("position");
    for (let i = 0; i < p.count; i++) rad = Math.max(rad, v.fromBufferAttribute(p, i).sub(ctr).length());
  }
  const k = 1.15 / Math.max(rad, 0.001);
  for (const geo of geos) {
    geo.translate(-ctr.x, -ctr.y, -ctr.z);
    geo.scale(k, k, k);
    geo.computeBoundingSphere();
  }
}

/** Rainbow vertex colours by facet position, used by the Rainbow variant. */
export function rainbowColors(geo: THREE.BufferGeometry, seed: number) {
  const p = geo.getAttribute("position");
  const cols = new Float32Array(p.count * 3);
  const col = new THREE.Color();
  const off = (seed % 360) / 360;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 3) {
    v.fromBufferAttribute(p, i);
    const h = (off + v.y * 0.22 + Math.atan2(v.z, v.x) / (Math.PI * 2)) % 1;
    col.setHSL((h + 1) % 1, 0.9, 0.56);
    for (let k = 0; k < 3; k++) cols.set([col.r, col.g, col.b], (i + k) * 3);
  }
  geo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
}

/** A cut gemstone. Profiles are [radius, height] pairs from the culet (bottom point) to the table. */
const GEM_PROFILES: Record<string, [number, number][]> = {
  brilliant: [[0, -0.86], [0.5, -0.3], [1, 0], [1, 0.04], [0.78, 0.3], [0.55, 0.38], [0, 0.38]],
  step: [[0, -0.6], [0.45, -0.42], [0.85, -0.12], [1, 0], [1, 0.08], [0.85, 0.26], [0.68, 0.34], [0, 0.34]],
  cushion: [[0, -0.7], [0.6, -0.28], [1, 0], [1, 0.06], [0.82, 0.28], [0.6, 0.36], [0, 0.36]],
  cabochon: [[0, -0.12], [1, -0.12], [0.98, 0.12], [0.88, 0.34], [0.68, 0.52], [0.4, 0.62], [0, 0.66]],
};
export function buildGem(cut: { key: string; segs: number; sx: number }): CrystalGeo {
  const prof = cut.key === "emerald" || cut.key === "princess" ? GEM_PROFILES.step : cut.key === "cushion" ? GEM_PROFILES.cushion : cut.key === "cabochon" ? GEM_PROFILES.cabochon : GEM_PROFILES.brilliant;
  const pts = prof.map(([r, h]) => new THREE.Vector2(Math.max(0.0001, r), h));
  let g: THREE.BufferGeometry = new THREE.LatheGeometry(pts, cut.segs, cut.segs === 4 ? Math.PI / 4 : 0);
  g = g.toNonIndexed();
  const p = g.getAttribute("position");
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    let x = v.x * cut.sx;
    if (cut.key === "pear" && v.x > 0) x *= 1 + v.x * 0.6; // one end draws out to a point
    if (cut.key === "marquise") v.z *= 1 - Math.abs(v.x) * 0.35;
    p.setXYZ(i, x, v.y, v.z);
  }
  g.rotateX(-0.35);
  g.computeVertexNormals();
  const sparkles: THREE.Vector3[] = [];
  for (let i = 0; i < p.count; i += Math.max(3, Math.floor(p.count / 24))) sparkles.push(new THREE.Vector3().fromBufferAttribute(p, i));
  const out: CrystalGeo = { crystal: g, sparkles };
  normalize(out);
  return out;
}
