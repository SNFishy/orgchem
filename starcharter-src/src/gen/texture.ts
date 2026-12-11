// Planet surface generation: equirectangular colour, height, emissive and cloud maps, plus small
// lit-sphere portraits for cards. Pure functions so they can run in a worker or in tests.
import { Noise3 } from "./noise";
import { Rng, hash32 } from "./rng";
import { ARCH_BY_ID, STRAINS, morphOf, recolor, type Look, type ArchetypeId } from "./catalog";
import { mutationOf } from "./collect";

export interface TexRequest {
  seed: number;
  archetype: ArchetypeId;
  subtype: string;
  morph?: string;
  /** 0 normal, 1 silver, 2 gold, 3 rainbow; +4 shiny */
  variant?: number;
  aurora?: boolean;
  /** mutation id (1..50), 0 none */
  mut?: number;
  /** colour form (STRAINS) */
  strain?: number;
  w: number;
  h: number;
}

export interface TexResult {
  w: number;
  h: number;
  color: Uint8ClampedArray;
  height: Uint8ClampedArray;
  emissive: Uint8ClampedArray | null;
  clouds: Uint8ClampedArray | null;
}

type RGB = [number, number, number];
function hex(c: string): RGB {
  const n = parseInt(c.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function mix(a: RGB, b: RGB, t: number): RGB {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}
function grad(stops: RGB[], t: number): RGB {
  if (stops.length === 1) return stops[0];
  const x = Math.max(0, Math.min(0.9999, t)) * (stops.length - 1);
  const i = Math.floor(x);
  const f = x - i;
  const s = f * f * (3 - 2 * f);
  return mix(stops[i], stops[i + 1], s);
}
function clamp01(x: number) {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}
function hsl2rgb(h: number, s: number, l: number): RGB {
  const k = (n: number) => (n + h * 12) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0) * 255, f(8) * 255, f(4) * 255];
}

const lookCache = new Map<string, Look>();
export function lookFor(archetype: ArchetypeId, subtype: string, morph = "pristine", strain = 0): Look {
  const key = `${archetype}.${subtype}.${morph}.${strain}`;
  let l = lookCache.get(key);
  if (!l) {
    const a = ARCH_BY_ID[archetype];
    const base = (a.subtypes.find((s) => s.key === subtype) ?? a.subtypes[0]).look;
    l = morphOf(a.giant ? "gas" : "terrain", morph).apply(base);
    if (strain) l = recolor(l, STRAINS[strain]?.fn ?? ((c) => c));
    lookCache.set(key, l);
  }
  return l;
}

const SILVER: RGB[] = [[46, 52, 64], [120, 130, 146], [196, 204, 216], [246, 250, 255]];
const GOLD: RGB[] = [[70, 38, 6], [168, 108, 18], [242, 194, 64], [255, 244, 180]];

export function generateTextures(req: TexRequest): TexResult {
  const { w, h } = req;
  const look = lookFor(req.archetype, req.subtype, req.morph, req.strain ?? 0);
  const mat = (req.variant ?? 0) & 3;
  const shiny = (req.variant ?? 0) >= 4;
  const noise = new Noise3(hash32(req.seed, "surface"));
  const warpN = new Noise3(hash32(req.seed, "warp"));
  const moistN = new Noise3(hash32(req.seed, "moist"));
  const detailN = new Noise3(hash32(req.seed, "detail"));
  const rng = new Rng(hash32(req.seed, "tex"));
  const metal = mat === 1 || mat === 2;
  const lumBuf = metal ? new Float32Array(w * h) : null;
  const sparkBuf = metal && shiny ? new Float32Array(w * h) : null;
  const color = new Uint8ClampedArray(w * h * 4);
  const height = new Uint8ClampedArray(w * h * 4);
  const mutation = mutationOf(req.mut);
  const needEm = !!(look.cracks || look.lights || look.glow || req.aurora || shiny || (mutation && [0, 4, 7].includes(mutation.pattern)));
  const emissive = needEm ? new Uint8ClampedArray(w * h * 4) : null;
  const clouds = look.clouds ? new Uint8ClampedArray(w * h * 4) : null;
  const freq = look.freq ?? 1.8;
  const octaves = w >= 512 ? 7 : w >= 256 ? 6 : 5;
  const sea = look.sea;
  const deep = hex(look.deep ?? "#000000");
  const shallow = hex(look.shallow ?? "#000000");
  const land = (look.land ?? ["#808080"]).map(hex);
  const wet = look.wet?.map(hex);
  const iceC = hex(look.iceColor ?? "#f4f8ff");
  const ridges = look.ridges ?? 0;
  const eyeball = req.archetype === "eyeball";
  const shattered = req.archetype === "shattered";
  const cloudC = hex(look.cloudColor ?? "#ffffff");
  const offset: [number, number, number] = [rng.range(-50, 50), rng.range(-50, 50), rng.range(-50, 50)];

  // craters: random centres on the sphere
  const craters: { x: number; y: number; z: number; r: number; d: number }[] = [];
  const nC = Math.round((look.craters ?? 0) * 70);
  for (let i = 0; i < nC; i++) {
    const u = rng.range(-1, 1);
    const th = rng.range(0, Math.PI * 2);
    const s = Math.sqrt(1 - u * u);
    const r = Math.pow(rng.next(), 2.2) * 0.32 + 0.025;
    craters.push({ x: s * Math.cos(th), y: u, z: s * Math.sin(th), r, d: rng.range(0.5, 1) });
  }

  // gas giant setup
  const bands = look.bands?.map(hex);
  const bandCount = rng.range(5, 11);
  const stormLat = rng.range(-0.45, 0.45);
  const stormLon = rng.range(0, Math.PI * 2);
  const stormSize = rng.range(0.16, 0.28);
  const stormC = look.storm ? hex(look.storm) : null;

  for (let j = 0; j < h; j++) {
    const lat = (0.5 - (j + 0.5) / h) * Math.PI;
    const cl = Math.cos(lat);
    const y = Math.sin(lat);
    for (let i = 0; i < w; i++) {
      const lon = ((i + 0.5) / w) * Math.PI * 2;
      const x = cl * Math.cos(lon);
      const z = cl * Math.sin(lon);
      const o = (j * w + i) * 4;
      let c: RGB;
      let hgt = 0.5;
      let em: RGB | null = null;
      let emA = 0;

      if (look.kind === "gas" && bands) {
        const turb = look.turb ?? 0.4;
        const wx = warpN.fbm(x * 1.5 + offset[0], y * 6, z * 1.5, 4) * turb;
        const wy = warpN.fbm(x * 3 + 10, y * 14, z * 3, 3) * turb * 0.35;
        let t = (y * 0.5 + 0.5) * bandCount + wx * 1.8 + wy;
        t += detailN.fbm(x * 8, y * 30, z * 8, 2) * 0.12 * turb;
        const idx = ((t % bands.length) + bands.length) % bands.length;
        const i0 = Math.floor(idx);
        const f = idx - i0;
        c = mix(bands[i0], bands[(i0 + 1) % bands.length], f * f * (3 - 2 * f));
        hgt = 0.5 + wx * 0.2;
        if (stormC) {
          let dl = lon - stormLon;
          if (dl > Math.PI) dl -= Math.PI * 2;
          if (dl < -Math.PI) dl += Math.PI * 2;
          const dx = dl / (stormSize * 1.8);
          const dy = (lat - stormLat) / stormSize;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 1) {
            const swirl = Math.sin(Math.atan2(dy, dx) * 2 + d * 9) * 0.5 + 0.5;
            const k = (1 - d) * (0.65 + swirl * 0.35);
            c = mix(c, stormC, clamp01(k * 1.3));
          }
        }
        if (look.glow) {
          const g = clamp01((detailN.fbm(x * 4, y * 10, z * 4, 3) + 0.2) * 1.4);
          em = hex(look.glow);
          emA = g * 0.55;
        }
      } else {
        // domain-warped terrain
        const wx = warpN.fbm(x * 1.1 + offset[0], y * 1.1, z * 1.1, 3) * 0.55;
        const wz = warpN.fbm(x * 1.1, y * 1.1 + offset[1], z * 1.1, 3) * 0.55;
        const px = (x + wx) * freq + offset[0];
        const py = (y + wz * 0.5) * freq + offset[1];
        const pz = (z + wz) * freq + offset[2];
        let n = noise.fbm(px, py, pz, octaves) * 0.5 + 0.5;
        n = clamp01((n - 0.5) * 1.75 + 0.5);
        if (ridges > 0) {
          const r = noise.ridged(px * 1.3 + 7, py * 1.3, pz * 1.3, 5);
          n = n * (1 - ridges * 0.55) + r * ridges * 0.55;
        }
        // craters
        for (let k = 0; k < craters.length; k++) {
          const cr = craters[k];
          const dot = x * cr.x + y * cr.y + z * cr.z;
          if (dot < 0.8) continue;
          const d = Math.acos(Math.min(1, dot)) / cr.r;
          if (d < 1.25) {
            if (d < 1) n -= (1 - d * d) * 0.22 * cr.d;
            else n += (1.25 - d) * 0.5 * cr.d;
          }
        }
        hgt = clamp01(n);
        const m = moistN.fbm(x * 1.6 + 3, y * 1.6, z * 1.6, 4) * 0.5 + 0.5;

        let seaHere = sea !== undefined && n < sea;
        let seaT = sea ? n / sea : 0;
        if (eyeball) {
          // substellar point at lon = 0, lat = 0: x = 1
          const ang = Math.acos(clamp01(x)) / (Math.PI / 2); // 0 at substellar, 1 at terminator
          seaHere = ang < 0.55 + (n - 0.5) * 0.5;
          seaT = clamp01(1 - ang / 0.6);
          hgt = seaHere ? 0.3 : hgt;
        }
        if (seaHere) {
          c = mix(deep, shallow, Math.pow(clamp01(seaT), 2.6));
          hgt = Math.min(hgt, sea ?? 0.3);
        } else {
          const t = sea !== undefined && !eyeball ? (n - sea) / Math.max(0.0001, 1 - sea) : n;
          c = grad(land, t);
          if (wet) c = mix(c, grad(wet, t), clamp01((m - 0.45) * 2.4));
          else c = mix(c, mix(c, [c[0] * 0.8, c[1] * 0.85, c[2] * 0.8], 1), clamp01((m - 0.6) * 1.5) * 0.4);
        }
        if (eyeball) {
          const night = clamp01((-x + 0.15) * 2);
          if (!seaHere) c = mix(c, iceC, clamp01(1 - x * 1.4));
          c = mix(c, [c[0] * 0.55, c[1] * 0.6, c[2] * 0.75], night * 0.6);
        }
        // ice caps
        if (look.ice) {
          const capEdge = 1 - look.ice + (n - 0.5) * 0.25 + detailN.noise(x * 6, y * 6, z * 6) * 0.04;
          const ay = Math.abs(y);
          if (ay > capEdge) c = mix(c, iceC, clamp01((ay - capEdge) * 18));
        }
        // fine detail grain
        const grain = detailN.noise(x * 40, y * 40, z * 40) * 0.06;
        c = [c[0] * (1 + grain), c[1] * (1 + grain), c[2] * (1 + grain)];

        if (look.cracks) {
          const v = 1 - Math.abs(detailN.fbm(x * 3.2 + 9, y * 3.2, z * 3.2, 4));
          const width = shattered ? 0.92 : 0.955;
          if (v > width && !seaHere) {
            const k = clamp01((v - width) / (1 - width));
            const cc = hex(look.cracks);
            c = mix(c, cc, k * 0.9);
            em = cc;
            emA = Math.max(emA, k);
            hgt *= 0.7;
          }
          if (seaHere && sea && req.archetype !== "ocean") {
            em = mix(deep, shallow, Math.pow(clamp01(seaT), 2));
            emA = 0.85;
          }
        }
        if (look.veins) {
          const v = 1 - Math.abs(detailN.fbm(x * 4.5 + 2, y * 4.5, z * 4.5, 3));
          if (v > 0.94) {
            const k = clamp01((v - 0.94) / 0.06);
            c = mix(c, hex(look.veins), k * 0.85);
            hgt = Math.min(1, hgt + k * 0.25);
          }
        }
        if (look.lights && !seaHere) {
          const v = detailN.noise(x * 60, y * 60, z * 60) * 0.5 + detailN.fbm(x * 9, y * 9, z * 9, 3) * 0.6;
          if (v > 0.12) {
            em = hex(look.lights);
            emA = Math.max(emA, clamp01((v - 0.12) * 4));
          }
          // grid streets
          const gx = Math.abs(Math.sin(lon * 160)) < 0.12 || Math.abs(Math.sin(lat * 160)) < 0.12;
          if (gx) c = mix(c, [40, 42, 48], 0.4);
        }
        if (look.glow) {
          const v = moistN.fbm(x * 5, y * 5, z * 5, 3);
          if (v > 0.05) {
            em = hex(look.glow);
            emA = Math.max(emA, clamp01((v - 0.05) * 2.2) * 0.8);
          }
        }
      }

      if (req.aurora && emissive) {
        const ay = Math.abs(y);
        if (ay > 0.82 && ay < 0.93) {
          const k = (1 - Math.abs(ay - 0.875) / 0.055) * (0.6 + 0.4 * Math.sin(lon * 7 + y * 30));
          if (k > 0) {
            em = [90, 255, 170];
            emA = Math.max(emA, clamp01(k) * 0.8);
          }
        }
      }

      if (lumBuf) {
        // metals are toned in a second pass, after the luminance range is known
        const sheen = 0.5 + 0.5 * Math.sin(lon * 3 + y * 5 + hgt * 6);
        lumBuf[o >> 2] = (c[0] * 0.3 + c[1] * 0.55 + c[2] * 0.15) / 255 + (sheen - 0.5) * 0.06;
      } else if (mat === 3) {
        const hue = (((lon / (Math.PI * 2) + y * 0.6 + hgt * 0.8) % 1) + 1) % 1;
        const rc = hsl2rgb(hue, 0.9, 0.6);
        c = mix(c, rc, 0.58);
      }
      if (shiny) {
        const sp = detailN.noise(x * 95 + 3, y * 95, z * 95);
        if (sp > 0.52) {
          const k = clamp01((sp - 0.52) * 7);
          if (sparkBuf) sparkBuf[o >> 2] = k;
          c = mix(c, [255, 255, 255], k * 0.8);
          em = [255, 250, 230];
          emA = Math.max(emA, k);
        }
      }

      color[o] = c[0];
      color[o + 1] = c[1];
      color[o + 2] = c[2];
      color[o + 3] = 255;
      const hb = hgt * 255;
      height[o] = hb;
      height[o + 1] = hb;
      height[o + 2] = hb;
      height[o + 3] = 255;
      if (emissive) {
        if (em) {
          emissive[o] = em[0] * emA;
          emissive[o + 1] = em[1] * emA;
          emissive[o + 2] = em[2] * emA;
        }
        emissive[o + 3] = 255;
      }
      if (clouds && look.clouds) {
        const cv = warpN.fbm(x * 2.2 + 40, y * 4.5, z * 2.2, 5) * 0.5 + 0.5;
        const band = 1 - Math.abs(Math.sin(lat * 3)) * 0.25;
        const thr = 1 - look.clouds;
        const a = clamp01(((cv * band - thr * 0.75) / 0.25)) * 0.95;
        clouds[o] = cloudC[0];
        clouds[o + 1] = cloudC[1];
        clouds[o + 2] = cloudC[2];
        clouds[o + 3] = a * 255;
      }
    }
  }
  if (lumBuf) {
    // stretch this world's own light and dark so Silver and Gold keep its bands, craters and coasts
    const hist = new Uint32Array(256);
    for (let i = 0; i < lumBuf.length; i++) hist[Math.max(0, Math.min(255, (lumBuf[i] * 255) | 0))]++;
    const pick = (q: number) => { let acc = 0; for (let b = 0; b < 256; b++) { acc += hist[b]; if (acc >= q * lumBuf.length) return b / 255; } return 1; };
    const lo = pick(0.03), hi = Math.max(lo + 0.08, pick(0.97));
    const ramp = mat === 1 ? SILVER : GOLD;
    for (let i = 0; i < lumBuf.length; i++) {
      const o = i * 4;
      const t = clamp01((lumBuf[i] - lo) / (hi - lo)) * 0.82 + 0.12;
      let c: RGB = mix([color[o], color[o + 1], color[o + 2]], grad(ramp, t), 0.88);
      if (sparkBuf && sparkBuf[i] > 0) c = mix(c, [255, 255, 255], sparkBuf[i] * 0.8);
      color[o] = c[0]; color[o + 1] = c[1]; color[o + 2] = c[2];
    }
  }
  if (mutation) applyMutation(mutation.pattern, hex(mutation.color), hash32(req.seed, "mut", mutation.id), w, h, color, emissive);
  return { w, h, color, height, emissive, clouds };
}

/** Paints a mutation's pattern over the finished maps. */
function applyMutation(pattern: number, mc: RGB, seed: number, w: number, h: number, color: Uint8ClampedArray, emissive: Uint8ClampedArray | null) {
  const n = new Noise3(seed);
  for (let j = 0; j < h; j++) {
    const lat = (0.5 - (j + 0.5) / h) * Math.PI;
    const cl = Math.cos(lat);
    const y = Math.sin(lat);
    for (let i = 0; i < w; i++) {
      const lon = ((i + 0.5) / w) * Math.PI * 2;
      const x = cl * Math.cos(lon);
      const z = cl * Math.sin(lon);
      const o = (j * w + i) * 4;
      let c: RGB = [color[o], color[o + 1], color[o + 2]];
      let glow = 0;
      switch (pattern) {
        case 0: { // glowing veins
          const v = 1 - Math.abs(n.fbm(x * 3, y * 3, z * 3, 4));
          const k = clamp01((v - 0.86) / 0.1);
          c = mix(c, mc, k * 0.9);
          glow = k;
          break;
        }
        case 1: { // spots
          const v = n.noise(x * 6, y * 6, z * 6);
          const k = clamp01((v - 0.32) * 8);
          c = mix(c, mc, k * 0.75);
          break;
        }
        case 2: { // frost
          const v = n.fbm(x * 4, y * 4, z * 4, 4) * 0.5 + 0.5 + Math.abs(y) * 0.35;
          c = mix(c, mc, clamp01((v - 0.45) * 2.2) * 0.8);
          break;
        }
        case 3: { // bands
          const v = Math.sin(y * 16 + n.noise(x * 2, y * 2, z * 2) * 3);
          c = mix(c, mc, clamp01((v - 0.35) * 3) * 0.6);
          break;
        }
        case 4: { // aura: brighten toward the colour, glow on the rim is done by the atmosphere
          c = mix(c, mc, 0.28);
          glow = 0.18;
          break;
        }
        case 5: { // facets
          const cell = (Math.floor(lon * 3) * 7 + Math.floor((y + 1) * 5) * 13) % 5;
          const edge = Math.min(Math.abs(((lon * 3) % 1) - 0.5), Math.abs((((y + 1) * 5) % 1) - 0.5));
          c = mix(mix(c, mc, 0.35 + cell * 0.08), [255, 255, 255], edge > 0.46 ? 0.6 : 0);
          break;
        }
        case 6: { // swirls
          const tw = lon + y * 3 + n.fbm(x * 1.5, y * 1.5, z * 1.5, 3) * 2.5;
          const v = Math.sin(tw * 3);
          c = mix(c, mc, clamp01(v) * 0.55);
          break;
        }
        case 7: { // speckle
          const v = n.noise(x * 70, y * 70, z * 70);
          const k = clamp01((v - 0.42) * 6);
          c = mix(c, mc, k * 0.85);
          glow = k * 0.7;
          break;
        }
        case 8: { // inverted
          c = mix([255 - c[0], 255 - c[1], 255 - c[2]], mc, 0.3);
          break;
        }
        default: { // hue shift
          c = mix([c[1], c[2], c[0]], mc, 0.3);
        }
      }
      color[o] = c[0]; color[o + 1] = c[1]; color[o + 2] = c[2];
      if (emissive && glow > 0) {
        emissive[o] = Math.max(emissive[o], mc[0] * glow);
        emissive[o + 1] = Math.max(emissive[o + 1], mc[1] * glow);
        emissive[o + 2] = Math.max(emissive[o + 2], mc[2] * glow);
      }
    }
  }
}

/** Render a lit sphere portrait (RGBA, size x size) from equirect maps. */
export function renderPortrait(tex: TexResult, size: number, atmo: string | undefined, spin = 0.6): Uint8ClampedArray {
  const out = new Uint8ClampedArray(size * size * 4);
  const R = size * 0.5 - 1;
  const cx = size / 2;
  const L = norm([-0.55, 0.45, 0.7]);
  const at = atmo ? hex(atmo) : null;
  for (let j = 0; j < size; j++) {
    for (let i = 0; i < size; i++) {
      const dx = (i + 0.5 - cx) / R;
      const dy = (cx - j - 0.5) / R;
      const d2 = dx * dx + dy * dy;
      const o = (j * size + i) * 4;
      if (d2 > 1) {
        // atmosphere halo
        if (at && d2 < 1.12) {
          const k = 1 - (Math.sqrt(d2) - 1) / 0.058;
          const lit = clamp01((dx * L[0] + dy * L[1]) * 0.8 + 0.6);
          out[o] = at[0];
          out[o + 1] = at[1];
          out[o + 2] = at[2];
          out[o + 3] = clamp01(k) * 160 * lit;
        }
        continue;
      }
      const dz = Math.sqrt(1 - d2);
      // sample on sphere (rotate around y by spin)
      const sx = dx * Math.cos(spin) + dz * Math.sin(spin);
      const sz = -dx * Math.sin(spin) + dz * Math.cos(spin);
      const lat = Math.asin(dy);
      let lon = Math.atan2(sz, sx);
      if (lon < 0) lon += Math.PI * 2;
      const u = Math.min(tex.w - 1, Math.floor((lon / (Math.PI * 2)) * tex.w));
      const v = Math.min(tex.h - 1, Math.floor((0.5 - lat / Math.PI) * tex.h));
      const t = (v * tex.w + u) * 4;
      let r = tex.color[t], g = tex.color[t + 1], b = tex.color[t + 2];
      if (tex.clouds) {
        const a = tex.clouds[t + 3] / 255;
        r += (tex.clouds[t] - r) * a;
        g += (tex.clouds[t + 1] - g) * a;
        b += (tex.clouds[t + 2] - b) * a;
      }
      const ndl = dx * L[0] + dy * L[1] + dz * L[2];
      const diff = clamp01(ndl * 1.05 + 0.08);
      let lr = r * (0.06 + diff), lg = g * (0.06 + diff), lb = b * (0.07 + diff);
      if (tex.emissive) {
        const night = clamp01(1 - diff * 2.5);
        lr += tex.emissive[t] * (0.35 + night * 0.65);
        lg += tex.emissive[t + 1] * (0.35 + night * 0.65);
        lb += tex.emissive[t + 2] * (0.35 + night * 0.65);
      }
      if (at) {
        const rim = Math.pow(1 - dz, 2.5) * clamp01(ndl + 0.5);
        lr += (at[0] - lr) * rim * 0.8;
        lg += (at[1] - lg) * rim * 0.8;
        lb += (at[2] - lb) * rim * 0.8;
      }
      // soft edge antialias
      const edge = clamp01((1 - Math.sqrt(d2)) * R * 1.2);
      out[o] = lr;
      out[o + 1] = lg;
      out[o + 2] = lb;
      out[o + 3] = 255 * edge;
    }
  }
  return out;
}

function norm(v: number[]): [number, number, number] {
  const l = Math.hypot(v[0], v[1], v[2]);
  return [v[0] / l, v[1] / l, v[2] / l];
}
