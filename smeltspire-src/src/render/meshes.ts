// three.js models for every machine, built from simple shapes and shared by the 3D floor and the item previews.
import * as THREE from "three";
import type { ItemDef } from "../game/items";
import { footprint } from "../game/store";

const geo = {
  box: new THREE.BoxGeometry(1, 1, 1),
  cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 20),
  cone: new THREE.ConeGeometry(0.5, 1, 20),
  torus: new THREE.TorusGeometry(0.36, 0.06, 10, 28, Math.PI),
  ring: new THREE.TorusGeometry(0.34, 0.06, 10, 32),
  prism: new THREE.CylinderGeometry(0.32, 0.32, 0.5, 3),
  sphere: new THREE.SphereGeometry(0.5, 14, 10),
  chevron: (() => { const s = new THREE.Shape(); s.moveTo(-0.12, -0.18); s.lineTo(0.08, 0); s.lineTo(-0.12, 0.18); s.lineTo(-0.04, 0.18); s.lineTo(0.16, 0); s.lineTo(-0.04, -0.18); s.closePath(); return new THREE.ShapeGeometry(s); })(),
};
const mats = new Map<string, THREE.Material>();
export function mat(color: string, emissive = 0, opts: { metal?: number; rough?: number } = {}) {
  const k = `${color}|${emissive}|${opts.metal ?? 0.3}|${opts.rough ?? 0.6}`;
  let m = mats.get(k);
  if (!m) {
    const c = new THREE.Color(color);
    m = new THREE.MeshStandardMaterial({ color: c, emissive: emissive ? c : new THREE.Color(0), emissiveIntensity: emissive, metalness: opts.metal ?? 0.3, roughness: opts.rough ?? 0.6 });
    mats.set(k, m);
  }
  return m;
}
const mesh = (g: THREE.BufferGeometry, m: THREE.Material, sx: number, sy: number, sz: number, x = 0, y = 0, z = 0) => {
  const o = new THREE.Mesh(g, m);
  o.scale.set(sx, sy, sz); o.position.set(x, y, z);
  o.castShadow = true; o.receiveShadow = true;
  return o;
};

/** A machine centred on its footprint, facing +x when rot = 0. `spin` holds parts that animate. */
export function buildItem(d: ItemDef, rot: number): THREE.Group {
  const g = new THREE.Group();
  const [w, h] = footprint(d, rot);
  const inner = new THREE.Group(); // modelled facing +x, then turned
  const L = rot % 2 ? h : w, S = rot % 2 ? w : h; // length along the flow, width across it
  const spin: THREE.Object3D[] = [];
  const body = mat(d.color, 0, { metal: 0.45, rough: 0.5 });
  const glow = mat(d.accent, 1.2, { metal: 0, rough: 0.4 });
  const trim = mat(d.accent, 0.25, { metal: 0.6, rough: 0.35 });
  if (d.kind === "conveyor" || d.kind === "upgrader") {
    inner.add(mesh(geo.box, mat(d.kind === "conveyor" ? d.color : "#2a303c", 0, { metal: 0.2, rough: 0.8 }), L * 0.98, 0.1, S * 0.9, 0, 0.05, 0));
    for (const side of [-1, 1]) inner.add(mesh(geo.box, trim, L * 0.98, 0.06, 0.05, 0, 0.11, side * S * 0.45));
    for (let i = 0; i < Math.max(1, Math.round(L)); i++) {
      const c = new THREE.Mesh(geo.chevron, mat(d.kind === "conveyor" ? d.accent : "#7d8698", 0.6));
      c.rotation.x = -Math.PI / 2; c.position.set(-L / 2 + 0.5 + i, 0.105, 0);
      inner.add(c);
    }
  }
  if (d.kind === "upgrader") {
    const s = d.shape;
    if (s === "ring") { const r = mesh(geo.ring, glow, 1, S, S, 0, 0.42 * S, 0); r.rotation.y = Math.PI / 2; inner.add(r); spin.push(r); }
    else if (s === "prism") { const p = mesh(geo.prism, glow, 1, 1.2, 1, 0, 0.55, 0); p.rotation.z = Math.PI / 2; inner.add(p); spin.push(p); inner.add(mesh(geo.box, body, 0.1, 0.6, 0.1, 0, 0.3, S * 0.4)); inner.add(mesh(geo.box, body, 0.1, 0.6, 0.1, 0, 0.3, -S * 0.4)); }
    else if (s === "lamp") { inner.add(mesh(geo.box, body, 0.1, 0.8, 0.1, 0, 0.4, S * 0.42)); const b = mesh(geo.sphere, glow, 0.28, 0.28, 0.28, 0, 0.75, S * 0.25); inner.add(b); inner.add(mesh(geo.cone, mat(d.accent, 0.5), 0.5, 0.4, 0.5, 0, 0.55, 0)); }
    else if (s === "press") { const top = mesh(geo.box, body, L * 0.8, 0.18, S * 0.85, 0, 0.62, 0); inner.add(top); spin.push(top); inner.add(mesh(geo.box, trim, 0.12, 0.7, 0.12, 0, 0.35, S * 0.44)); inner.add(mesh(geo.box, trim, 0.12, 0.7, 0.12, 0, 0.35, -S * 0.44)); inner.add(mesh(geo.box, glow, L * 0.7, 0.03, S * 0.7, 0, 0.52, 0)); }
    else { const a = mesh(geo.torus, glow, 1.1 * S, 1.1 * S, 1, 0, 0.1, 0); a.rotation.y = Math.PI / 2; inner.add(a); for (let i = 1; i < L; i++) { const b = a.clone(); b.position.x = -L / 2 + 0.5 + i; inner.add(b); } a.position.x = -L / 2 + 0.5; }
  } else if (d.kind === "dropper") {
    const tall = d.shape === "drill" ? 1.0 : d.shape === "pump" ? 0.8 : 0.9;
    inner.add(mesh(geo.box, body, L * 0.8, tall, S * 0.8, -0.04, tall / 2, 0));
    inner.add(mesh(geo.box, trim, L * 0.84, 0.08, S * 0.84, -0.04, tall, 0));
    const noz = mesh(geo.cyl, trim, 0.26, 0.4, 0.26, L * 0.42, 0.35, 0); noz.rotation.z = Math.PI / 2; inner.add(noz);
    inner.add(mesh(geo.sphere, mat(d.drop?.ore ?? d.accent, 0.9), 0.16, 0.16, 0.16, L * 0.6, 0.35, 0));
    const top = d.shape === "drill" ? mesh(geo.cone, glow, 0.4, 0.45, 0.4, -0.04, tall + 0.25, 0) : mesh(geo.ring, glow, 0.7, 0.7, 0.7, -0.04, tall + 0.12, 0);
    if (d.shape !== "drill") top.rotation.x = Math.PI / 2;
    inner.add(top); spin.push(top);
  } else if (d.kind === "furnace") {
    const hgt = d.shape === "pit" ? 0.45 : d.shape === "crucible" ? 0.75 : 0.95;
    inner.add(mesh(geo.box, body, L * 0.92, hgt, S * 0.92, 0, hgt / 2, 0));
    inner.add(mesh(geo.box, trim, L * 0.96, 0.08, S * 0.96, 0, hgt, 0));
    const mouth = mesh(geo.box, glow, L * 0.6, 0.04, S * 0.6, 0, hgt + 0.03, 0);
    inner.add(mouth); spin.push(mouth);
    if (d.shape === "kiln") { inner.add(mesh(geo.cyl, body, 0.22, 0.6, 0.22, -L * 0.3, hgt + 0.3, -S * 0.3)); inner.add(mesh(geo.cyl, glow, 0.16, 0.05, 0.16, -L * 0.3, hgt + 0.62, -S * 0.3)); }
  }
  inner.rotation.y = -rot * Math.PI / 2;
  g.add(inner);
  g.userData.spin = spin;
  g.userData.kind = d.kind;
  return g;
}

export function animateItem(g: THREE.Object3D, t: number) {
  const spin = g.userData.spin as THREE.Object3D[] | undefined;
  if (!spin) return;
  for (const s of spin) {
    if (g.userData.kind === "dropper") s.rotation.y = t * 2.5;
    else if (g.userData.kind === "furnace") { const m = (s as THREE.Mesh).material as THREE.MeshStandardMaterial; if (m) s.scale.y = 1 + 0.5 * Math.sin(t * 8); }
    else if (g.userData.kind === "upgrader") { if ((s as THREE.Mesh).geometry === geo.prism) s.rotation.y = t * 1.5; else if ((s as THREE.Mesh).geometry === geo.ring) s.rotation.x = t * 2; else s.position.y = 0.62 + 0.08 * Math.sin(t * 6); }
  }
}
export const oreGeometry = geo.sphere;
