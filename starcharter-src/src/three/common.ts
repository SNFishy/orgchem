import * as THREE from "three";

let glowTex: THREE.Texture | null = null;
export function glowTexture(): THREE.Texture {
  if (glowTex) return glowTex;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.15, "rgba(255,255,255,0.7)");
  g.addColorStop(0.4, "rgba(255,255,255,0.18)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  glowTex = new THREE.CanvasTexture(c);
  glowTex.colorSpace = THREE.SRGBColorSpace;
  return glowTex;
}

export function glowSprite(color: string, scale: number, opacity = 1): THREE.Sprite {
  const m = new THREE.SpriteMaterial({ map: glowTexture(), color: new THREE.Color(color), transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false });
  const s = new THREE.Sprite(m);
  s.scale.setScalar(scale);
  return s;
}

/** Soft additive points with per-vertex size and colour. */
export function softPointsMaterial(opts: { alpha?: number; bright?: number; scale?: number; maxSize?: number } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uAlpha: { value: opts.alpha ?? 1 },
      uBright: { value: opts.bright ?? 1 },
      uScale: { value: opts.scale ?? 300 },
      uPixel: { value: Math.min(2, window.devicePixelRatio || 1) },
      uMax: { value: opts.maxSize ?? 64 },
    },
    vertexShader: /* glsl */ `
      attribute float size;
      attribute vec3 color;
      varying vec3 vColor;
      uniform float uScale; uniform float uPixel; uniform float uMax;
      void main() {
        vColor = color;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = min(uMax, size * uPixel * (uScale / -mv.z));
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      uniform float uAlpha; uniform float uBright;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d);
        a = a * a;
        float core = smoothstep(0.16, 0.0, d);
        gl_FragColor = vec4(vColor * uBright * (a + core * 0.8), a * uAlpha);
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: false,
  });
}

/** Ring markers (scanned systems, leads, selection). */
export function ringPointsMaterial(opts: { scale?: number; pulse?: boolean } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uScale: { value: opts.scale ?? 300 },
      uPixel: { value: Math.min(2, window.devicePixelRatio || 1) },
      uTime: { value: 0 },
      uPulse: { value: opts.pulse ? 1 : 0 },
    },
    vertexShader: /* glsl */ `
      attribute float size;
      attribute vec3 color;
      varying vec3 vColor;
      uniform float uScale; uniform float uPixel; uniform float uTime; uniform float uPulse;
      void main() {
        vColor = color;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float p = 1.0 + uPulse * 0.25 * sin(uTime * 4.0);
        gl_PointSize = clamp(size * p * uPixel * (uScale / -mv.z), 9.0 * uPixel, 30.0 * uPixel);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float a = smoothstep(0.14, 0.02, abs(d - 0.78));
        if (a < 0.01) discard;
        gl_FragColor = vec4(vColor, a * 0.95);
      }`,
    transparent: true,
    depthWrite: false,
  });
}

export function starfield(count = 3500, radius = 4000): THREE.Points {
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const size = new Float32Array(count);
  const c = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const u = Math.random() * 2 - 1;
    const th = Math.random() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    const r = radius * (0.8 + Math.random() * 0.2);
    pos.set([s * Math.cos(th) * r, u * r, s * Math.sin(th) * r], i * 3);
    c.setHSL(0.55 + Math.random() * 0.2 - (Math.random() < 0.2 ? 0.5 : 0), 0.4, 0.7 + Math.random() * 0.3);
    col.set([c.r, c.g, c.b], i * 3);
    size[i] = Math.random() < 0.03 ? 3.5 : 1 + Math.random() * 1.4;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  g.setAttribute("size", new THREE.BufferAttribute(size, 1));
  const m = new THREE.ShaderMaterial({
    uniforms: { uPixel: { value: Math.min(2, window.devicePixelRatio || 1) } },
    vertexShader: `attribute float size; attribute vec3 color; varying vec3 vColor; uniform float uPixel;
      void main(){ vColor=color; gl_PointSize=size*uPixel; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `varying vec3 vColor; void main(){ float d=length(gl_PointCoord-0.5); float a=smoothstep(0.5,0.0,d); gl_FragColor=vec4(vColor, a*0.8); }`,
    transparent: true,
    depthWrite: false,
  });
  const p = new THREE.Points(g, m);
  p.frustumCulled = false;
  return p;
}

export function disposeObject(o: THREE.Object3D) {
  o.traverse((x) => {
    const m = x as THREE.Mesh;
    if (m.geometry) m.geometry.dispose();
    const mat = m.material as THREE.Material | THREE.Material[] | undefined;
    if (Array.isArray(mat)) mat.forEach((mm) => mm.dispose());
    else if (mat) {
      for (const k of ["map", "bumpMap", "emissiveMap", "alphaMap"] as const) {
        const t = (mat as unknown as Record<string, THREE.Texture | null>)[k];
        if (t && t !== glowTex) t.dispose();
      }
      mat.dispose();
    }
  });
}

export function pickQuality(setting: "auto" | "high" | "low"): "high" | "low" {
  if (setting !== "auto") return setting;
  const mem = (navigator as unknown as { deviceMemory?: number }).deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 4;
  const small = Math.min(screen.width, screen.height) < 500;
  return mem <= 3 || cores <= 3 || (small && cores <= 4) ? "low" : "high";
}
