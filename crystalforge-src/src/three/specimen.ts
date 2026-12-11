// Turns a crystal (id, variant, specimen seed) into a three.js group with the right materials.
import * as THREE from "three";
import { crystal, type Lustre } from "../gen/catalog";
import { hash32 } from "../gen/rng";
import { buildCrystal, rainbowColors, type CrystalGeo } from "./geometry";

export type Quality = "high" | "low";

const geoCache = new Map<string, CrystalGeo>();
export function geometryFor(id: number, salt: number): CrystalGeo {
  const key = `${id}:${salt}`;
  let g = geoCache.get(key);
  if (g) {
    geoCache.delete(key);
    geoCache.set(key, g);
    return g;
  }
  const d = crystal(id);
  g = buildCrystal(d.habit.kind, d.mineral.system, hash32(id, salt));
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
  const geo = geometryFor(o.id, o.salt);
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
      if (sm) sm.opacity = 0.55 + 0.45 * Math.sin(t * 3.1 + o.salt);
      if (sparkles) sparkles.rotation.y = Math.sin(t * 0.4) * 0.05;
      if (tint.glow) cm.emissiveIntensity = 0.45 + 0.2 * Math.sin(t * 1.6);
    },
    dispose: () => {
      for (const m of materials) m.dispose();
      sparkles?.geometry.dispose();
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
