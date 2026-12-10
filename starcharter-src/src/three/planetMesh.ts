import * as THREE from "three";
import type { PlanetDef } from "../gen/universe";
import type { TexResult } from "../gen/texture";
import { lookFor } from "../gen/texture";
import { Rng, hash32 } from "../gen/rng";

function dataTex(data: Uint8ClampedArray, w: number, h: number, srgb: boolean) {
  const t = new THREE.DataTexture(new Uint8Array(data.buffer.slice(0)), w, h, THREE.RGBAFormat);
  t.flipY = true;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

export function atmosphereMaterial(color: string, strength: number) {
  return new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(color) }, uStrength: { value: strength }, uLight: { value: new THREE.Vector3(1, 0.3, 0.6).normalize() } },
    vertexShader: /* glsl */ `
      varying vec3 vN; varying vec3 vView; varying vec3 vWorldN;
      void main() {
        vN = normalize(normalMatrix * normal);
        vWorldN = normalize(mat3(modelMatrix) * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor; uniform float uStrength; uniform vec3 uLight;
      varying vec3 vN; varying vec3 vView; varying vec3 vWorldN;
      void main() {
        float rim = 1.0 - max(dot(vN, vView), 0.0);
        float lit = clamp(dot(vWorldN, uLight) * 0.7 + 0.45, 0.0, 1.0);
        float a = pow(rim, 3.0) * uStrength * lit * 1.6;
        gl_FragColor = vec4(uColor * (0.6 + lit), a);
      }`,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.FrontSide,
  });
}

function ringTexture(seed: number, color: string): THREE.Texture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 8;
  const ctx = c.getContext("2d")!;
  const r = new Rng(hash32(seed, "rings"));
  const base = new THREE.Color(color);
  for (let x = 0; x < 512; x++) {
    const t = x / 512;
    let a = 0.35 + 0.65 * Math.abs(Math.sin(t * r.range(20, 40) + r.range(0, 0.5)));
    a *= 0.55 + 0.45 * Math.sin(t * 7 + 1);
    if (Math.abs(t - 0.62) < 0.03) a *= 0.08; // Cassini-like gap
    if (t < 0.04 || t > 0.97) a *= 0.3;
    const shade = 0.75 + r.next() * 0.35;
    ctx.fillStyle = `rgba(${Math.round(base.r * 255 * shade)},${Math.round(base.g * 255 * shade)},${Math.round(base.b * 255 * shade)},${Math.max(0, Math.min(1, a))})`;
    ctx.fillRect(x, 0, 1, 8);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function ringMesh(p: PlanetDef, radius: number): THREE.Mesh | null {
  if (!p.rings) return null;
  const inner = radius * p.rings.inner;
  const outer = radius * p.rings.outer;
  const geo = new THREE.RingGeometry(inner, outer, 128, 1);
  // map u along radius
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    uv.setXY(i, (v.length() - inner) / (outer - inner), 0.5);
  }
  const mat = new THREE.MeshStandardMaterial({ map: ringTexture(p.seed, p.rings.color), transparent: true, opacity: p.rings.opacity, side: THREE.DoubleSide, depthWrite: false, roughness: 1, metalness: 0 });
  const m = new THREE.Mesh(geo, mat);
  m.rotation.x = -Math.PI / 2 + 0.12;
  m.rotation.y = p.rings.tilt;
  return m;
}

export interface PlanetObject {
  group: THREE.Group;
  body: THREE.Mesh;
  clouds: THREE.Mesh | null;
  moons: { pivot: THREE.Object3D; speed: number }[];
  spin: number;
  update: (dt: number) => void;
}

export function buildPlanet(p: PlanetDef, tex: TexResult | null, radius: number, opts: { moons?: boolean; detail?: number; traits?: string[] } = {}): PlanetObject {
  const look = lookFor(p.archetype, p.subtype);
  const group = new THREE.Group();
  const seg = opts.detail ?? 96;
  const geo = new THREE.SphereGeometry(radius, seg, Math.round(seg * 0.75));
  const mat = new THREE.MeshStandardMaterial({ roughness: look.kind === "gas" ? 0.9 : 0.85, metalness: p.archetype === "iron" || p.archetype === "crystal" ? 0.35 : 0.02 });
  if (tex) {
    mat.map = dataTex(tex.color, tex.w, tex.h, true);
    if (look.kind !== "gas") {
      mat.bumpMap = dataTex(tex.height, tex.w, tex.h, false);
      mat.bumpScale = p.archetype === "crystal" ? 2.5 : 1.6;
    }
    if (tex.emissive) {
      mat.emissiveMap = dataTex(tex.emissive, tex.w, tex.h, true);
      mat.emissive = new THREE.Color("#ffffff");
      mat.emissiveIntensity = 1.1;
    }
  } else {
    mat.color = new THREE.Color((look.land ?? look.bands ?? ["#888"])[1] ?? "#888");
  }
  const body = new THREE.Mesh(geo, mat);
  const tiltGroup = new THREE.Group();
  tiltGroup.rotation.z = p.tilt;
  tiltGroup.add(body);
  group.add(tiltGroup);

  let clouds: THREE.Mesh | null = null;
  if (tex?.clouds) {
    const cm = new THREE.MeshStandardMaterial({ map: dataTex(tex.clouds, tex.w, tex.h, true), transparent: true, depthWrite: false, roughness: 1 });
    clouds = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.012, seg, Math.round(seg * 0.75)), cm);
    tiltGroup.add(clouds);
  }
  if (look.atmo) {
    const atm = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.045, 64, 48), atmosphereMaterial(look.atmo, look.atmoStrength ?? 0.6));
    group.add(atm);
  }
  const ring = ringMesh(p, radius);
  if (ring) tiltGroup.add(ring);

  const moons: PlanetObject["moons"] = [];
  if (opts.moons !== false) {
    for (const m of p.moons) {
      const pivot = new THREE.Object3D();
      pivot.rotation.y = m.phase;
      pivot.rotation.z = (hash32(p.seed, m.dist) % 100) / 600 - 0.08;
      const mm = new THREE.Mesh(new THREE.SphereGeometry(radius * m.size, 32, 24), new THREE.MeshStandardMaterial({ color: m.color, roughness: 1 }));
      mm.position.x = radius * m.dist;
      pivot.add(mm);
      group.add(pivot);
      moons.push({ pivot, speed: m.speed });
    }
  }
  const spin = (2 * Math.PI) / Math.max(6, p.day) * 0.9;
  return {
    group, body, clouds, moons, spin,
    update(dt) {
      body.rotation.y += spin * dt * 0.25;
      if (clouds) clouds.rotation.y += spin * dt * 0.32;
      for (const m of moons) m.pivot.rotation.y += m.speed * dt;
    },
  };
}
