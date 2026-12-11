// Turns a crystal (id, variant, specimen seed) into a three.js group with the right materials.
import * as THREE from "three";
import { crystal, type Lustre } from "../gen/catalog";
import { hash32 } from "../gen/rng";
import { buildCrystal, buildGem, rainbowColors, type CrystalGeo } from "./geometry";
import { CUTS, MUTATIONS } from "../game/extras-data";

export type Quality = "high" | "low";

const geoCache = new Map<string, CrystalGeo>();
export function geometryFor(id: number, salt: number, cut = -1): CrystalGeo {
  const key = `${id}:${salt}:${cut}`;
  let g = geoCache.get(key);
  if (g) {
    geoCache.delete(key);
    geoCache.set(key, g);
    return g;
  }
  const d = crystal(id);
  g = cut >= 0 ? buildGem(CUTS[cut]) : buildCrystal(d.habit.kind, d.mineral.system, hash32(id, salt), d.habit.warp);
  geoCache.set(key, g);
  if (geoCache.size > 80) {
    const first = geoCache.keys().next().value as string;
    const old = geoCache.get(first)!;
    geoCache.delete(first);
    old.crystal.dispose();
    old.rock?.dispose();
    old.inner?.dispose();
  }
  return g;
}

/** A dark photo studio with a few bright softboxes: crisp, contrasty reflections on every facet. */
function studioScene(): THREE.Scene {
  const sc = new THREE.Scene();
  const room = new THREE.Mesh(new THREE.SphereGeometry(20, 24, 12), new THREE.MeshBasicMaterial({ color: "#0d0f14", side: THREE.BackSide }));
  sc.add(room);
  const box = (w: number, h: number, pos: [number, number, number], color: string, k: number) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(...pos);
    m.lookAt(0, 0, 0);
    sc.add(m);
  };
  box(10, 6, [0, 12, 2], "#ffffff", 3.2); // overhead softbox
  box(2.5, 12, [-11, 2, 3], "#dfe8ff", 4); // left strip
  box(2.5, 12, [11, 1, -2], "#fff1e0", 3.2); // right strip
  box(14, 3, [0, 0, -13], "#9fb4ff", 1.6); // back rim
  box(6, 4, [4, -4, 12], "#ffffff", 1.4); // front fill
  box(30, 30, [0, -16, 0], "#1a1c22", 1); // floor bounce
  return sc;
}

/** The studio environment map for a renderer (each renderer needs its own PMREM texture). */
export function envForRenderer(renderer: THREE.WebGLRenderer): THREE.Texture {
  const map = renderer as unknown as { __cfEnv?: THREE.Texture };
  if (map.__cfEnv) return map.__cfEnv;
  const pm = new THREE.PMREMGenerator(renderer);
  const t = pm.fromScene(studioScene(), 0.02).texture;
  pm.dispose();
  map.__cfEnv = t;
  return t;
}

const LUSTRE: Record<Lustre, Partial<THREE.MeshPhysicalMaterialParameters>> = {
  vitreous: { roughness: 0.05, metalness: 0, transmission: 0.45, ior: 1.55, clearcoat: 0.6, clearcoatRoughness: 0.08, thickness: 0.9 },
  adamantine: { roughness: 0.02, metalness: 0, transmission: 0.6, ior: 2.4, dispersion: 3, clearcoat: 1, clearcoatRoughness: 0.02, thickness: 1.2 },
  metallic: { roughness: 0.26, metalness: 1, transmission: 0, envMapIntensity: 1.8 },
  pearly: { roughness: 0.22, metalness: 0, transmission: 0.25, sheen: 1, sheenColor: new THREE.Color("#ffffff"), sheenRoughness: 0.4, iridescence: 0.35, thickness: 0.6 },
  resinous: { roughness: 0.25, metalness: 0, transmission: 0.35, ior: 1.6, thickness: 0.9 },
  waxy: { roughness: 0.38, metalness: 0, transmission: 0.2, ior: 1.54, thickness: 0.7 },
  silky: { roughness: 0.42, metalness: 0, transmission: 0.1, sheen: 1, sheenColor: new THREE.Color("#ffffff"), sheenRoughness: 0.25 },
  opalescent: { roughness: 0.12, metalness: 0, transmission: 0.3, iridescence: 1, iridescenceIOR: 1.8, iridescenceThicknessRange: [180, 720], thickness: 0.7 },
};

export interface SpecimenOpts {
  id: number;
  variant: number;
  salt: number;
  quality: Quality;
  /** clarity 0..100 (cloudier crystals are rougher) */
  clarity?: number;
  /** mutation id, -1 for none */
  mut?: number;
  /** gem cut id, -1 for an uncut crystal */
  cut?: number;
}

export interface Specimen {
  group: THREE.Group;
  sparkles?: THREE.Points;
  materials: THREE.Material[];
  glow: boolean;
  dispose: () => void;
  tick: (t: number) => void;
}

let sparkTex: THREE.Texture | null = null;
function sparkleTexture(): THREE.Texture {
  if (sparkTex) return sparkTex;
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const x = c.getContext("2d")!;
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.15, "rgba(255,255,255,0.9)");
  g.addColorStop(0.4, "rgba(255,255,255,0.15)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  x.fillStyle = "rgba(255,255,255,0.9)";
  x.fillRect(31, 4, 2, 56);
  x.fillRect(4, 31, 56, 2);
  sparkTex = new THREE.CanvasTexture(c);
  return sparkTex;
}

export function makeSpecimen(o: SpecimenOpts): Specimen {
  const d = crystal(o.id);
  const geo = geometryFor(o.id, o.salt, o.cut ?? -1);
  const mu = o.mut !== undefined && o.mut >= 0 ? MUTATIONS[o.mut] : null;
  const mat = o.variant & 3;
  const shiny = o.variant >= 4;
  const tint = d.tint;
  const base = new THREE.Color(tint.hex);
  const clarity = (o.clarity ?? 80) / 100;
  const params: THREE.MeshPhysicalMaterialParameters = {
    color: base,
    flatShading: true,
    envMapIntensity: 1.0,
    side: THREE.DoubleSide,
    ...LUSTRE[d.mineral.lustre],
  };
  if (tint.opaque) {
    params.transmission = 0;
    params.roughness = Math.max(params.roughness ?? 0, 0.28);
  }
  if (params.transmission) {
    params.attenuationColor = base.clone();
    params.attenuationDistance = 0.7;
  }
  if (params.transmission) params.roughness = (params.roughness ?? 0) + (1 - clarity) * 0.12;
  // a metallic mineral keeps its tint but looks like polished metal
  if (d.mineral.lustre === "metallic") params.color = base.clone().lerp(new THREE.Color("#9aa3ad"), 0.35);
  if (tint.shift) {
    params.sheen = 1;
    params.sheenColor = new THREE.Color(tint.shift);
    params.sheenRoughness = 0.3;
  }
  if (tint.glow) {
    params.emissive = new THREE.Color(tint.glow);
    params.emissiveIntensity = 0.55;
  }
  if (mat === 1) {
    Object.assign(params, { color: base.clone().lerp(new THREE.Color("#eef2f8"), 0.6), metalness: 0.95, roughness: 0.26, envMapIntensity: 1.9, transmission: 0, clearcoat: 1, clearcoatRoughness: 0.05, iridescence: 0, sheen: 0, dispersion: 0 });
  } else if (mat === 2) {
    Object.assign(params, { color: base.clone().lerp(new THREE.Color("#ffc93a"), 0.72), metalness: 1, roughness: 0.26, envMapIntensity: 1.9, transmission: 0, clearcoat: 1, clearcoatRoughness: 0.05, iridescence: 0, sheen: 0, dispersion: 0 });
  } else if (mat === 3) {
    rainbowColors(geo.crystal, o.salt + o.id);
    Object.assign(params, { color: new THREE.Color("#ffffff"), vertexColors: true, metalness: 0.55, roughness: 0.1, transmission: 0, iridescence: 0.7, iridescenceIOR: 2.0, iridescenceThicknessRange: [200, 900], clearcoat: 1, dispersion: 4, thickness: 1 });
  }
  if (o.quality === "low") {
    params.transmission = 0;
    params.dispersion = 0;
    if (!mat) {
      params.transparent = !tint.opaque && d.mineral.lustre !== "metallic";
      params.opacity = 0.9;
    }
  }
  if (o.cut !== undefined && o.cut >= 0 && !mat) {
    // a polished gem: brighter and clearer than the rough crystal
    params.roughness = Math.min(params.roughness ?? 0.05, 0.04);
    params.clearcoat = 1;
    params.clearcoatRoughness = 0.02;
    if (o.cut !== 7 && !tint.opaque && d.mineral.lustre !== "metallic") {
      params.transmission = Math.max(params.transmission ?? 0, 0.55);
      params.ior = Math.max(params.ior ?? 1.5, 1.9);
      params.dispersion = 2;
    }
  }
  if (mu) applyMutParams(params, mu.fx, new THREE.Color(mu.color), base);
  const cm = new THREE.MeshPhysicalMaterial(params);
  const group = new THREE.Group();
  const mesh = new THREE.Mesh(geo.crystal, cm);
  group.add(mesh);
  const materials: THREE.Material[] = [cm];
  if (geo.rock) {
    const rm = new THREE.MeshStandardMaterial({ color: rockColor(d.mineral.family), roughness: 0.95, metalness: 0, flatShading: true, envMapIntensity: 0.6 });
    group.add(new THREE.Mesh(geo.rock, rm));
    materials.push(rm);
  }
  if (geo.inner) {
    const im = new THREE.MeshPhysicalMaterial({ color: base.clone().lerp(new THREE.Color("#ffffff"), 0.55), flatShading: true, transparent: true, opacity: 0.45, roughness: 0.5, depthWrite: false, side: THREE.DoubleSide });
    const inner = new THREE.Mesh(geo.inner, im);
    inner.renderOrder = -1;
    group.add(inner);
    materials.push(im);
  }
  const extra = mu ? addMutExtras(group, geo, mu.fx, new THREE.Color(mu.color), base, o.salt + o.id, cm) : null;
  if (extra) materials.push(...extra.materials);
  let sparkles: THREE.Points | undefined;
  let sm: THREE.PointsMaterial | undefined;
  if (shiny && geo.sparkles.length) {
    const sg = new THREE.BufferGeometry().setFromPoints(geo.sparkles);
    sm = new THREE.PointsMaterial({ size: 0.42, map: sparkleTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: mat === 2 ? "#ffe9a8" : mat === 3 ? "#ffd8ff" : "#ffffff", sizeAttenuation: true });
    sparkles = new THREE.Points(sg, sm);
    group.add(sparkles);
    materials.push(sm);
  }
  return {
    group,
    sparkles,
    materials,
    glow: !!tint.glow,
    tick: (t: number) => {
      extra?.tick(t);
      if (sm) sm.opacity = 0.55 + 0.45 * Math.sin(t * 3.1 + o.salt);
      if (sparkles) sparkles.rotation.y = Math.sin(t * 0.4) * 0.05;
      if (tint.glow) cm.emissiveIntensity = 0.45 + 0.2 * Math.sin(t * 1.6);
    },
    dispose: () => {
      for (const m of materials) m.dispose();
      sparkles?.geometry.dispose();
      extra?.dispose();
    },
  };
}

const ROCK = ["#5b5650", "#6a5a52", "#5a564c", "#4a3a34", "#4e4a55", "#4f4a38", "#3f4a48", "#5a4a3c", "#4a4e44", "#3a3a40", "#2e2840"];
const rockColor = (fam: number) => ROCK[fam] ?? "#4a4a4a";

/** Standard three-point light rig for crystals. */
export function lightRig(): THREE.Group {
  const g = new THREE.Group();
  const key = new THREE.DirectionalLight("#ffffff", 3.2);
  key.position.set(3, 5, 4);
  const rim = new THREE.DirectionalLight("#c8d4ff", 2.6);
  rim.position.set(-4, 3, -3);
  const fill = new THREE.DirectionalLight("#ffe8d0", 0.35);
  fill.position.set(-3, -2, 3);
  g.add(key, rim, fill);
  return g;
}

/** Quality for this device ("auto" picks low on small touch screens). */
export function pickQuality(q: "auto" | "high" | "low"): Quality {
  if (q !== "auto") return q;
  const touch = typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches;
  return touch && Math.min(screen.width, screen.height) < 500 ? "low" : "high";
}

// ---------- mutations ----------
type Params = THREE.MeshPhysicalMaterialParameters;
function applyMutParams(p: Params, fx: string, c: THREE.Color, base: THREE.Color) {
  switch (fx) {
    case "glow": p.emissive = c.clone(); p.emissiveIntensity = 0.9; break;
    case "smoke": p.color = base.clone().lerp(c, 0.65); p.attenuationColor = c.clone(); p.attenuationDistance = 0.35; break;
    case "frost": p.color = base.clone().lerp(c, 0.55); p.roughness = 0.6; p.transmission = 0.1; p.sheen = 1; p.sheenColor = c.clone(); p.sheenRoughness = 0.6; break;
    case "hue": { const hsl = { h: 0, s: 0, l: 0 }; base.getHSL(hsl); const t = { h: 0, s: 0, l: 0 }; c.getHSL(t); p.color = new THREE.Color().setHSL((hsl.h * 0.4 + t.h * 0.6) % 1, Math.max(hsl.s, 0.5), Math.min(0.7, Math.max(0.35, hsl.l))); break; }
    case "opal": p.iridescence = 1; p.iridescenceIOR = 2.2; p.iridescenceThicknessRange = [150, 900]; p.sheen = 1; p.sheenColor = c.clone(); break;
    case "chrome": p.metalness = 1; p.roughness = 0.04; p.transmission = 0; p.color = base.clone().lerp(c, 0.6); p.envMapIntensity = 2.2; break;
    case "ghost": p.transparent = true; p.opacity = 0.32; p.transmission = 0; p.emissive = c.clone(); p.emissiveIntensity = 0.25; p.depthWrite = false; break;
    case "void": p.color = new THREE.Color("#07060b"); p.transmission = 0; p.metalness = 0.2; p.roughness = 0.15; p.sheen = 1; p.sheenColor = c.clone(); p.sheenRoughness = 0.15; p.emissive = c.clone(); p.emissiveIntensity = 0.12; break;
    case "zoned": p.vertexColors = true; p.color = new THREE.Color("#ffffff"); break;
    default: break;
  }
}
const pointTex = (() => {
  let t: THREE.Texture | null = null;
  return () => {
    if (t) return t;
    const cv = document.createElement("canvas");
    cv.width = cv.height = 32;
    const x = cv.getContext("2d")!;
    const g = x.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.5, "rgba(255,255,255,0.5)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 32, 32);
    t = new THREE.CanvasTexture(cv);
    return t;
  };
})();
/** Points scattered inside the crystal's volume (rejection-sampled in its bounding sphere). */
function insidePoints(geo: THREE.BufferGeometry, n: number, seed: number, shrink = 0.7): THREE.Vector3[] {
  const p = geo.getAttribute("position");
  const out: THREE.Vector3[] = [];
  let s = seed >>> 0;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < n; i++) {
    // blend a few surface vertices towards the centre: always ends up inside a convex shape
    const a = new THREE.Vector3().fromBufferAttribute(p, Math.floor(rnd() * p.count));
    const b = new THREE.Vector3().fromBufferAttribute(p, Math.floor(rnd() * p.count));
    out.push(a.lerp(b, rnd()).multiplyScalar(shrink * (0.3 + rnd() * 0.7)));
  }
  return out;
}
function zoneColors(geo: THREE.BufferGeometry, a: THREE.Color, b: THREE.Color, rainbow: boolean) {
  const p = geo.getAttribute("position");
  const cols = new Float32Array(p.count * 3);
  const col = new THREE.Color();
  geo.computeBoundingBox();
  const y0 = geo.boundingBox!.min.y, y1 = geo.boundingBox!.max.y;
  for (let i = 0; i < p.count; i++) {
    const t = (p.getY(i) - y0) / Math.max(0.001, y1 - y0);
    if (rainbow) col.setHSL((t * 0.85) % 1, 0.75, 0.6);
    else col.copy(a).lerp(b, Math.min(1, Math.max(0, (t - 0.35) * 2.2)));
    cols.set([col.r, col.g, col.b], i * 3);
  }
  geo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
}
function addMutExtras(group: THREE.Group, geo: CrystalGeo, fx: string, c: THREE.Color, base: THREE.Color, seed: number, cm: THREE.MeshPhysicalMaterial) {
  const materials: THREE.Material[] = [];
  const geos: THREE.BufferGeometry[] = [];
  let tick: (t: number) => void = () => {};
  const crystalMesh = group.children[0] as THREE.Mesh;
  const pts = (n: number, size: number, color: THREE.Color, additive: boolean, shrink = 0.7) => {
    const g = new THREE.BufferGeometry().setFromPoints(insidePoints(geo.crystal, n, seed, shrink));
    const m = new THREE.PointsMaterial({ size, map: pointTex(), transparent: true, depthWrite: false, color, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, sizeAttenuation: true, opacity: additive ? 0.9 : 0.85 });
    const o = new THREE.Points(g, m);
    group.add(o);
    materials.push(m);
    geos.push(g);
    return m;
  };
  switch (fx) {
    case "phantom": {
      const m = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide });
      const inner = new THREE.Mesh(geo.crystal, m);
      inner.scale.setScalar(0.62);
      group.add(inner);
      materials.push(m);
      break;
    }
    case "twin": {
      const twin = new THREE.Mesh(geo.crystal, cm);
      twin.scale.set(-0.85, 0.85, 0.85);
      twin.rotation.set(0, Math.PI * 0.6, 0.55);
      twin.position.set(0.25, -0.1, 0);
      group.add(twin);
      crystalMesh.position.x -= 0.2;
      crystalMesh.rotation.z = -0.25;
      group.scale.setScalar(0.85);
      break;
    }
    case "inclusion": pts(70, 0.07, c, false); break;
    case "bubble": pts(36, 0.09, new THREE.Color("#ffffff"), false, 0.6); break;
    case "flecks": { const m = pts(90, 0.08, c, true, 0.95); tick = (t) => (m.opacity = 0.6 + 0.35 * Math.sin(t * 2.3 + seed)); break; }
    case "star": { const m = pts(14, 0.4, c, true, 0.9); tick = (t) => (m.opacity = 0.45 + 0.5 * Math.abs(Math.sin(t * 1.4 + seed))); break; }
    case "rutile": {
      const v = insidePoints(geo.crystal, 36, seed, 0.75);
      const arr: number[] = [];
      for (let i = 0; i + 1 < v.length; i += 2) {
        const d = v[i + 1].clone().sub(v[i]).setLength(0.9);
        arr.push(v[i].x, v[i].y, v[i].z, v[i].x + d.x, v[i].y + d.y, v[i].z + d.z);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3));
      const m = new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: 0.9 });
      group.add(new THREE.LineSegments(g, m));
      materials.push(m);
      geos.push(g);
      break;
    }
    case "edges": {
      const g = new THREE.EdgesGeometry(geo.crystal, 25);
      const m = new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: 0.85 });
      group.add(new THREE.LineSegments(g, m));
      materials.push(m);
      geos.push(g);
      tick = (t) => (m.opacity = 0.6 + 0.3 * Math.sin(t * 1.8));
      break;
    }
    case "aura": {
      const m = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending });
      const shell = new THREE.Mesh(geo.crystal, m);
      shell.scale.setScalar(1.14);
      group.add(shell);
      materials.push(m);
      group.scale.setScalar(0.88);
      tick = (t) => (m.opacity = 0.12 + 0.08 * Math.sin(t * 1.5 + seed));
      break;
    }
    case "void": {
      const m = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending });
      const shell = new THREE.Mesh(geo.crystal, m);
      shell.scale.setScalar(1.07);
      group.add(shell);
      materials.push(m);
      break;
    }
    case "zoned": {
      // colour the crystal's own geometry; a copy keeps the shared cache clean
      const g = geo.crystal.clone();
      zoneColors(g, base, c, c.getHex() === 0xff9ad0);
      crystalMesh.geometry = g;
      geos.push(g);
      break;
    }
    case "giant": group.scale.setScalar(1.12); break;
    case "tiny": group.scale.setScalar(0.62); break;
    case "glow": tick = (t) => (cm.emissiveIntensity = 0.7 + 0.35 * Math.sin(t * 1.7 + seed)); break;
    default: break;
  }
  return { materials, tick, dispose: () => geos.forEach((g) => g.dispose()) };
}
