// The main 3D map: universe -> galaxy -> system, one renderer, one camera, HTML labels on top.
import { REALM } from "../gen/realms";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Rng, hash32 } from "../gen/rng";
import { STAR_BY_ID, TIERS } from "../gen/catalog";
import { getGalaxies, getPlanets, getSystems, shapePoint, type GalaxyDef, type PlanetDef, type SystemDef } from "../gen/universe";
import { planetTextures } from "../gen/texClient";
import { disposeObject, glowSprite, ringPointsMaterial, softPointsMaterial, starfield } from "./common";
import { buildPlanet, type PlanetObject } from "./planetMesh";

export type Layer = { kind: "universe" } | { kind: "galaxy"; g: number } | { kind: "system"; g: number; s: number };

export interface SystemMark {
  s: number;
  tier: number; // best tier, -1 none
  lead?: boolean;
  wish?: boolean;
  previewTier?: number | null;
}

export interface EngineHandlers {
  onPickGalaxy?: (g: number) => void;
  onPickSystem?: (s: number | null) => void;
  onPickPlanet?: (pid: string) => void;
  onHover?: (text: string | null, x: number, y: number) => void;
}

export interface SystemPlanetState {
  pid: string;
  revealed: boolean;
  tier: number;
  name: string;
  variant?: number;
}

const STAR_COLOR: Record<string, THREE.Color> = {};
const starCol = (id: string) => (STAR_COLOR[id] ??= new THREE.Color(STAR_BY_ID[id as keyof typeof STAR_BY_ID].color));

export class MapEngine {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera: THREE.PerspectiveCamera;
  controls: OrbitControls;
  layer: Layer = { kind: "universe" };
  root = new THREE.Group();
  labels: HTMLDivElement;
  handlers: EngineHandlers = {};
  useed: number;
  quality: "high" | "low";
  private clock = new THREE.Clock();
  private tickers: ((dt: number, t: number) => void)[] = [];
  private pickables: { pos: THREE.Vector3; id: number; r: number }[] = [];
  private labelEls: { el: HTMLDivElement; pos: THREE.Vector3; always: boolean }[] = [];
  private selectedMarker: THREE.Points | null = null;
  private systemsCache: SystemDef[] = [];
  private planetPicks: { obj: THREE.Object3D; pid: string }[] = [];
  private unlocked: number[] = [0];
  private camTween: { from: THREE.Vector3; to: THREE.Vector3; tFrom: THREE.Vector3; tTo: THREE.Vector3; t: number; dur: number } | null = null;
  private down: { x: number; y: number; t: number } | null = null;
  private disposed = false;
  private visible = true;
  private systemPlanets = new Map<string, PlanetObject>();
  private orbitT = 0;
  private reduced = false;

  constructor(private host: HTMLElement, useed: number, quality: "high" | "low") {
    this.useed = useed;
    this.quality = quality;
    this.renderer = new THREE.WebGLRenderer({ antialias: quality === "high", alpha: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, quality === "high" ? 1.5 : 1));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.domElement.className = "map-canvas";
    host.appendChild(this.renderer.domElement);
    this.labels = document.createElement("div");
    this.labels.className = "map-labels";
    host.appendChild(this.labels);
    this.camera = new THREE.PerspectiveCamera(50, 1, 0.05, 20000);
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.rotateSpeed = 0.6;
    this.controls.zoomSpeed = 0.9;
    this.scene.add(starfield(quality === "high" ? 4000 : 1800));
    this.scene.add(this.root);
    this.scene.add(new THREE.AmbientLight(0x8090b0, 0.35));
    this.resize();
    const ro = new ResizeObserver(() => this.resize());
    ro.observe(host);
    this.renderer.domElement.addEventListener("pointerdown", this.onDown);
    this.renderer.domElement.addEventListener("pointerup", this.onUp);
    this.renderer.domElement.addEventListener("pointermove", this.onMove);
    this.renderer.domElement.addEventListener("pointerleave", () => this.handlers.onHover?.(null, 0, 0));
    document.addEventListener("visibilitychange", this.onVis);
    this.renderer.setAnimationLoop(this.loop);
    (this as unknown as { _ro: ResizeObserver })._ro = ro;
  }

  private active = true;
  setActive(a: boolean) {
    this.active = a;
    this.renderer.setAnimationLoop(a && this.visible ? this.loop : null);
    this.labels.style.display = a ? "" : "none";
  }

  setReducedMotion(r: boolean) {
    this.reduced = r;
  }

  private onVis = () => {
    this.visible = !document.hidden;
    this.renderer.setAnimationLoop(this.visible && this.active ? this.loop : null);
  };

  dispose() {
    this.disposed = true;
    this.renderer.setAnimationLoop(null);
    document.removeEventListener("visibilitychange", this.onVis);
    (this as unknown as { _ro: ResizeObserver })._ro.disconnect();
    this.clearLayer();
    this.controls.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
    this.labels.remove();
  }

  private insetRight = 0;
  setInset(px: number) {
    this.insetRight = px;
    this.resize();
  }
  resize() {
    const w = this.host.clientWidth || 1;
    const h = this.host.clientHeight || 1;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    if (this.insetRight > 0 && w > 820) this.camera.setViewOffset(w, h, this.insetRight / 2, 0, w, h);
    else if (w <= 820) this.camera.setViewOffset(w, h, 0, h * 0.2, w, h);
    else this.camera.clearViewOffset();
    this.camera.updateProjectionMatrix();
  }

  private loop = () => {
    if (this.disposed) return;
    const dt = Math.min(0.05, this.clock.getDelta());
    const t = this.clock.elapsedTime;
    if (this.camTween) {
      const tw = this.camTween;
      tw.t += dt;
      const k = Math.min(1, tw.t / tw.dur);
      const e = 1 - Math.pow(1 - k, 3);
      this.camera.position.lerpVectors(tw.from, tw.to, e);
      this.controls.target.lerpVectors(tw.tFrom, tw.tTo, e);
      if (k >= 1) this.camTween = null;
    }
    for (const f of this.tickers) f(this.reduced ? dt * 0.3 : dt, t);
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    this.updateLabels();
  };

  private flyTo(pos: THREE.Vector3, target: THREE.Vector3, dur = 1.1) {
    if (this.reduced) {
      this.camera.position.copy(pos);
      this.controls.target.copy(target);
      return;
    }
    this.camTween = { from: this.camera.position.clone(), to: pos, tFrom: this.controls.target.clone(), tTo: target, t: 0, dur };
  }

  private clearLayer() {
    for (const c of [...this.root.children]) {
      this.root.remove(c);
      disposeObject(c);
    }
    this.tickers = [];
    this.pickables = [];
    this.planetPicks = [];
    this.systemPlanets.clear();
    this.selectedMarker = null;
    for (const l of this.labelEls) l.el.remove();
    this.labelEls = [];
  }

  private addLabel(text: string, pos: THREE.Vector3, cls: string, always = true, color?: string): HTMLDivElement {
    const el = document.createElement("div");
    el.className = `map-label ${cls}`;
    el.textContent = text;
    if (color) el.style.setProperty("--c", color);
    this.labels.appendChild(el);
    this.labelEls.push({ el, pos, always });
    return el;
  }

  private updateLabels() {
    const w = this.host.clientWidth, h = this.host.clientHeight;
    const v = new THREE.Vector3();
    // only touch the DOM when a label actually moves, so a still camera costs no style work
    for (const l of this.labelEls) {
      const ll = l as typeof l & { _tf?: string };
      v.copy(l.pos).project(this.camera);
      const tf = v.z > 1 || v.x < -1.2 || v.x > 1.2 || v.y < -1.2 || v.y > 1.2 ? "" : `translate(${Math.round(((v.x + 1) / 2) * w)}px, ${Math.round(((1 - v.y) / 2) * h)}px)`;
      if (tf === ll._tf) continue;
      if (!tf) l.el.style.display = "none";
      else {
        if (!ll._tf) l.el.style.display = "";
        l.el.style.transform = tf;
      }
      ll._tf = tf;
    }
  }

  // ---------- picking ----------
  private screenPos(p: THREE.Vector3): [number, number, boolean] {
    const v = p.clone().project(this.camera);
    return [((v.x + 1) / 2) * this.host.clientWidth, ((1 - v.y) / 2) * this.host.clientHeight, v.z < 1];
  }
  private nearest(x: number, y: number, maxPx: number): number | null {
    let best: number | null = null;
    let bd = maxPx * maxPx;
    for (const p of this.pickables) {
      const [sx, sy, ok] = this.screenPos(p.pos);
      if (!ok) continue;
      const d = (sx - x) ** 2 + (sy - y) ** 2;
      const lim = Math.max(maxPx, p.r) ** 2;
      if (d < bd && d < lim) {
        bd = d;
        best = p.id;
      }
    }
    return best;
  }
  private local(e: PointerEvent): [number, number] {
    const r = this.renderer.domElement.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }
  private onDown = (e: PointerEvent) => {
    this.down = { x: e.clientX, y: e.clientY, t: performance.now() };
  };
  private onUp = (e: PointerEvent) => {
    if (!this.down) return;
    const moved = Math.hypot(e.clientX - this.down.x, e.clientY - this.down.y);
    this.down = null;
    if (moved > 8) return;
    const [x, y] = this.local(e);
    const touch = e.pointerType === "touch";
    if (this.layer.kind === "universe") {
      const id = this.nearest(x, y, touch ? 60 : 44);
      if (id !== null) this.handlers.onPickGalaxy?.(id);
    } else if (this.layer.kind === "galaxy") {
      const id = this.nearest(x, y, touch ? 26 : 16);
      this.handlers.onPickSystem?.(id);
    } else {
      const id = this.pickPlanet(x, y, touch ? 34 : 22);
      if (id) this.handlers.onPickPlanet?.(id);
    }
  };
  private onMove = (e: PointerEvent) => {
    if (e.pointerType === "touch" || this.down) return;
    const [x, y] = this.local(e);
    if (this.layer.kind === "galaxy") {
      const id = this.nearest(x, y, 14);
      if (id === null) this.handlers.onHover?.(null, 0, 0);
      else {
        const s = this.systemsCache[id];
        this.handlers.onHover?.(`${s.name} · ${STAR_BY_ID[s.star].name}`, x, y);
      }
      this.renderer.domElement.style.cursor = id === null ? "grab" : "pointer";
    } else if (this.layer.kind === "universe") {
      const id = this.nearest(x, y, 44);
      this.renderer.domElement.style.cursor = id === null ? "grab" : "pointer";
    } else {
      const id = this.pickPlanet(x, y, 22);
      this.renderer.domElement.style.cursor = id ? "pointer" : "grab";
    }
  };
  private pickPlanet(x: number, y: number, maxPx: number): string | null {
    let best: string | null = null;
    let bd = Infinity;
    const wp = new THREE.Vector3();
    for (const p of this.planetPicks) {
      p.obj.getWorldPosition(wp);
      const [sx, sy, ok] = this.screenPos(wp);
      if (!ok) continue;
      // approximate on-screen radius
      const r = (p.obj.userData.radius as number) ?? 0.5;
      const edge = wp.clone().add(new THREE.Vector3(r, 0, 0).applyQuaternion(this.camera.quaternion));
      const [ex, ey] = this.screenPos(edge);
      const rp = Math.max(maxPx, Math.hypot(ex - sx, ey - sy) * 1.2);
      const d = Math.hypot(sx - x, sy - y);
      if (d < rp && d < bd) {
        bd = d;
        best = p.pid;
      }
    }
    return best;
  }

  // ---------- universe ----------
  showUniverse(unlocked: number[], current: number) {
    this.clearLayer();
    this.unlocked = unlocked;
    this.layer = { kind: "universe" };
    const gals = getGalaxies(this.useed);
    const n = this.quality === "high" ? 3500 : 1600;
    for (const g of gals) {
      const open = unlocked.includes(g.index);
      const reachable = !open && g.links.some((l) => unlocked.includes(l));
      const grp = new THREE.Group();
      grp.position.set(...g.pos);
      grp.rotation.set(g.tilt[0], g.tilt[1], 0);
      const r = new Rng(hash32(g.seed, "uviz"));
      const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), size = new Float32Array(n);
      const core = new THREE.Color(g.core), arm = new THREE.Color(g.arm), dust = new THREE.Color(g.dust);
      const c = new THREE.Color();
      const sc = (g.scale / 100) * 2.3;
      for (let i = 0; i < n; i++) {
        const p = shapePoint(g, r, 1.2);
        pos.set([p[0] * sc, p[1] * sc, p[2] * sc], i * 3);
        const d = Math.hypot(p[0], p[2]) / 100;
        c.copy(core).lerp(r.chance(0.18) ? dust : arm, Math.min(1, d * 1.6));
        col.set([c.r, c.g, c.b], i * 3);
        size[i] = r.range(1.2, 3.2);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
      geo.setAttribute("size", new THREE.BufferAttribute(size, 1));
      const mat = softPointsMaterial({ alpha: open ? 0.9 : reachable ? 0.45 : 0.18, bright: open ? 1 : 0.55, scale: 900 });
      grp.add(new THREE.Points(geo, mat));
      grp.add(glowSprite(g.core, g.scale * 1.5, open ? 0.85 : 0.3));
      this.root.add(grp);
      const spin = 0.02 + (g.seed % 10) / 400;
      this.tickers.push((dt) => (grp.children[0].rotation.y += spin * dt));
      const p = new THREE.Vector3(...g.pos);
      this.pickables.push({ pos: p, id: g.index, r: 40 });
      const lbl = this.addLabel(g.name, p.clone().add(new THREE.Vector3(0, -g.scale * 1.15, 0)), `galaxy ${open ? "open" : reachable ? "reachable" : "locked"} ${g.index === current ? "current" : ""}`);
      lbl.dataset.tier = String(g.tier);
    }
    // warp routes
    for (const g of gals) {
      for (const l of g.links) {
        const a = new THREE.Vector3(...g.pos), b = new THREE.Vector3(...gals[l].pos);
        const bothOpen = unlocked.includes(g.index) && unlocked.includes(l);
        const half = unlocked.includes(l);
        const mid = a.clone().add(b).multiplyScalar(0.5).add(new THREE.Vector3(0, 40, 0));
        const curve = new THREE.QuadraticBezierCurve3(b, mid, a);
        const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(48));
        const mat = new THREE.LineDashedMaterial({ color: bothOpen ? 0x7fd4ff : half ? 0x6a7bb0 : 0x2a3350, dashSize: 10, gapSize: bothOpen ? 0.001 : 8, transparent: true, opacity: bothOpen ? 0.7 : 0.5 });
        const line = new THREE.Line(geo, mat);
        line.computeLineDistances();
        this.root.add(line);
      }
    }
    const cg = gals[current];
    const c = new THREE.Vector3(...cg.pos);
    this.controls.enablePan = true;
    this.controls.minDistance = 120;
    this.controls.maxDistance = 3800;
    this.controls.autoRotate = false;
    this.flyTo(c.clone().add(new THREE.Vector3(260, 620, 980)), c.clone(), 1.4);
  }

  // ---------- galaxy ----------
  showGalaxy(gi: number, marks: SystemMark[], selected: number | null) {
    this.clearLayer();
    this.layer = { kind: "galaxy", g: gi };
    const g = getGalaxies(this.useed)[gi];
    const systems = getSystems(this.useed, g);
    this.systemsCache = systems;
    // dust & unresolved stars
    const r = new Rng(hash32(g.seed, "dust"));
    const n = this.quality === "high" ? 26000 : 11000;
    const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), size = new Float32Array(n);
    const core = new THREE.Color(g.core), arm = new THREE.Color(g.arm), dust = new THREE.Color(g.dust);
    const c = new THREE.Color();
    for (let i = 0; i < n; i++) {
      const p = shapePoint(g, r, 1.35);
      pos.set(p, i * 3);
      const d = Math.hypot(p[0], p[2]) / 100;
      const neb = r.chance(0.12);
      c.copy(core).lerp(neb ? dust : arm, Math.min(1, d * 1.5));
      col.set([c.r, c.g, c.b], i * 3);
      size[i] = neb ? r.range(5, 12) : r.range(0.6, 1.8);
    }
    const dg = new THREE.BufferGeometry();
    dg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    dg.setAttribute("color", new THREE.BufferAttribute(col, 3));
    dg.setAttribute("size", new THREE.BufferAttribute(size, 1));
    const dustPts = new THREE.Points(dg, softPointsMaterial({ alpha: REALM === 3 ? 0.16 : 0.4, bright: REALM === 3 ? 0.5 : 0.7, scale: 260, maxSize: 40 }));
    this.root.add(dustPts);
    this.root.add(glowSprite(g.core, g.shape === "ring" ? 30 : 70, 0.9));
    this.root.add(glowSprite("#ffffff", 14, 0.8));

    // systems
    const sp = new Float32Array(systems.length * 3), sc = new Float32Array(systems.length * 3), ss = new Float32Array(systems.length);
    const scanned = new Map(marks.map((m) => [m.s, m]));
    for (const s of systems) {
      sp.set(s.pos, s.s * 3);
      const col = starCol(s.star);
      const m = scanned.get(s.s);
      const seen = m && m.tier >= -1 && !m.lead && m.tier !== undefined && m.previewTier === undefined;
      // Abyss: the map stays dark until you scan it
      const k = seen ? 1 : REALM === 3 ? 0.32 : 0.85;
      sc.set([col.r * k, col.g * k, col.b * k], s.s * 3);
      ss[s.s] = (2.6 + STAR_BY_ID[s.star].radius * 1.6 + (s.star === "BH" ? 1 : 0)) * (!seen && REALM === 3 ? 0.8 : 1);
      this.pickables.push({ pos: new THREE.Vector3(...s.pos), id: s.s, r: 0 });
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.BufferAttribute(sp, 3));
    sg.setAttribute("color", new THREE.BufferAttribute(sc, 3));
    sg.setAttribute("size", new THREE.BufferAttribute(ss, 1));
    this.root.add(new THREE.Points(sg, softPointsMaterial({ alpha: 1, bright: 1.7, scale: 260, maxSize: 34 })));

    this.setMarks(marks);
    this.select(selected);
    this.tickers.push((dt) => {
      dustPts.rotation.y += 0.004 * dt;
    });
    this.controls.enablePan = true;
    this.controls.minDistance = 6;
    this.controls.maxDistance = 420;
    const target = selected !== null ? new THREE.Vector3(...systems[selected].pos) : new THREE.Vector3();
    this.flyTo(target.clone().add(new THREE.Vector3(0, selected !== null ? 60 : 150, selected !== null ? 80 : 190)), target, 1.2);
  }

  private markGroup: THREE.Group | null = null;
  setMarks(marks: SystemMark[]) {
    if (this.layer.kind !== "galaxy") return;
    if (this.markGroup) {
      this.root.remove(this.markGroup);
      disposeObject(this.markGroup);
    }
    const grp = new THREE.Group();
    this.markGroup = grp;
    const systems = this.systemsCache;
    const build = (list: SystemMark[], color: (m: SystemMark) => string, sizeV: number, pulse: boolean) => {
      if (!list.length) return;
      const p = new Float32Array(list.length * 3), c = new Float32Array(list.length * 3), s = new Float32Array(list.length);
      const col = new THREE.Color();
      list.forEach((m, i) => {
        p.set(systems[m.s].pos, i * 3);
        col.set(color(m));
        c.set([col.r, col.g, col.b], i * 3);
        s[i] = sizeV;
      });
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(p, 3));
      g.setAttribute("color", new THREE.BufferAttribute(c, 3));
      g.setAttribute("size", new THREE.BufferAttribute(s, 1));
      const mat = ringPointsMaterial({ scale: 220, pulse });
      const pts = new THREE.Points(g, mat);
      grp.add(pts);
      if (pulse) this.tickers.push((_, t) => (mat.uniforms.uTime.value = t));
    };
    build(marks.filter((m) => m.tier >= 0 && !m.lead), (m) => TIERS[m.tier].color, 10, false);
    build(marks.filter((m) => m.tier === -1 && !m.lead && m.previewTier === undefined), () => "#5a6c94", 8, false);
    build(marks.filter((m) => m.previewTier !== undefined && m.previewTier !== null && m.previewTier >= 2 && !m.lead), (m) => TIERS[m.previewTier!].color + "", 5, false);
    build(marks.filter((m) => m.lead), () => "#ffffff", 12, true);
    build(marks.filter((m) => m.wish && !m.lead), () => "#ff7ae0", 12, true);
    for (const m of marks.filter((x) => x.wish && !x.lead)) this.addLabel("★ Wishlist", new THREE.Vector3(...systems[m.s].pos), "lead", true);
    for (const m of marks.filter((x) => x.lead)) this.addLabel("Lead", new THREE.Vector3(...systems[m.s].pos), "lead", true);
    this.root.add(grp);
  }

  select(s: number | null) {
    if (this.selectedMarker) {
      this.root.remove(this.selectedMarker);
      disposeObject(this.selectedMarker);
      this.selectedMarker = null;
    }
    if (s === null || this.layer.kind !== "galaxy") return;
    const sys = this.systemsCache[s];
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(sys.pos), 3));
    g.setAttribute("color", new THREE.BufferAttribute(new Float32Array([0.55, 0.9, 1]), 3));
    g.setAttribute("size", new THREE.BufferAttribute(new Float32Array([16]), 1));
    const mat = ringPointsMaterial({ scale: 220, pulse: true });
    this.selectedMarker = new THREE.Points(g, mat);
    this.tickers.push((_, t) => (mat.uniforms.uTime.value = t));
    this.root.add(this.selectedMarker);
  }

  focusSystem(s: number) {
    if (this.layer.kind !== "galaxy") return;
    const p = new THREE.Vector3(...this.systemsCache[s].pos);
    const dir = this.camera.position.clone().sub(this.controls.target);
    const dist = Math.min(dir.length(), 90);
    dir.setLength(dist);
    this.flyTo(p.clone().add(dir), p, 0.8);
  }

  // ---------- system ----------
  showSystem(gi: number, si: number, planets: SystemPlanetState[], showOrbits: boolean, phenomena: string[] = []) {
    this.clearLayer();
    this.layer = { kind: "system", g: gi, s: si };
    const sys = getSystems(this.useed, getGalaxies(this.useed)[gi])[si];
    const star = STAR_BY_ID[sys.star];
    const light = new THREE.PointLight(star.id === "BH" ? 0xffd0a0 : star.color, 3.2, 0, 0);
    this.root.add(light);
    this.root.add(new THREE.HemisphereLight(0x6070a0, 0x101018, 0.25));
    const sr = 1.2 + star.radius * 1.4;
    if (sys.star === "BH") {
      const hole = new THREE.Mesh(new THREE.SphereGeometry(sr * 0.7, 48, 32), new THREE.MeshBasicMaterial({ color: 0x000000 }));
      this.root.add(hole);
      const discGeo = new THREE.RingGeometry(sr * 0.9, sr * 3, 128, 1);
      const c = document.createElement("canvas");
      c.width = 256;
      c.height = 4;
      const ctx = c.getContext("2d")!;
      const gr = ctx.createLinearGradient(0, 0, 256, 0);
      gr.addColorStop(0, "rgba(255,240,200,1)");
      gr.addColorStop(0.3, "rgba(255,170,80,0.9)");
      gr.addColorStop(0.7, "rgba(200,60,40,0.4)");
      gr.addColorStop(1, "rgba(120,20,40,0)");
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, 256, 4);
      const tex = new THREE.CanvasTexture(c);
      const pos = discGeo.attributes.position, uv = discGeo.attributes.uv, v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        uv.setXY(i, (v.length() - sr * 0.9) / (sr * 2.1), 0.5);
      }
      const disc = new THREE.Mesh(discGeo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
      disc.rotation.x = -Math.PI / 2 + 0.35;
      this.root.add(disc);
      this.root.add(glowSprite("#ffb36b", sr * 6, 0.6));
      this.tickers.push((dt) => (disc.rotation.z += dt * 0.6));
    } else {
      const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(star.color).multiplyScalar(1.4) });
      const ball = new THREE.Mesh(new THREE.SphereGeometry(sr, 48, 32), mat);
      this.root.add(ball);
      this.root.add(glowSprite(star.color, sr * 5, 0.95));
      this.root.add(glowSprite(star.color, sr * 12, 0.35));
      if (sys.star === "PSR" || sys.star === "NS" || sys.star === "MAG") {
        const beamGeo = new THREE.ConeGeometry(sr * 0.8, 40, 24, 1, true);
        const bm = new THREE.MeshBasicMaterial({ color: star.color, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
        const beams = new THREE.Group();
        const b1 = new THREE.Mesh(beamGeo, bm);
        b1.position.y = 20;
        b1.rotation.x = Math.PI;
        const b2 = new THREE.Mesh(beamGeo, bm);
        b2.position.y = -20;
        beams.add(b1, b2);
        beams.rotation.z = 0.5;
        this.root.add(beams);
        const sp = sys.star === "PSR" ? 3 : sys.star === "MAG" ? 1.6 : 0.6;
        this.tickers.push((dt) => (beams.rotation.y += dt * sp));
      }
    }
    if (sys.companion) {
      const cs = STAR_BY_ID[sys.companion];
      const comp = new THREE.Group();
      const cb = new THREE.Mesh(new THREE.SphereGeometry(0.6 + cs.radius, 32, 24), new THREE.MeshBasicMaterial({ color: new THREE.Color(cs.color).multiplyScalar(1.3) }));
      comp.add(cb, glowSprite(cs.color, 5, 0.8));
      const piv = new THREE.Object3D();
      comp.position.x = sr * 2.6;
      piv.add(comp);
      this.root.add(piv);
      this.tickers.push((dt) => (piv.rotation.y += dt * 0.4));
    }

    // planets
    const defs = getPlanets(this.useed, sys);
    const states = new Map(planets.map((p) => [p.pid, p]));
    let maxR = 0;
    defs.forEach((p, i) => {
      const st = states.get(p.id);
      const orbitR = sr * 2.4 + 3 + i * 3.1;
      maxR = orbitR;
      if (!st) return; // undetected
      if (showOrbits) {
        const curve = new THREE.EllipseCurve(0, 0, orbitR, orbitR, 0, Math.PI * 2, false, 0);
        const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(128).map((v) => new THREE.Vector3(v.x, 0, v.y)));
        const col = st.revealed ? TIERS[st.tier].color : "#566690";
        const line = new THREE.LineLoop(geo, new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: st.revealed ? 0.4 : 0.22 }));
        this.root.add(line);
      }
      const pivot = new THREE.Object3D();
      pivot.rotation.y = (hash32(p.seed, "phase") % 628) / 100;
      const holder = new THREE.Group();
      holder.position.x = orbitR;
      pivot.add(holder);
      this.root.add(pivot);
      const vr = visualRadius(p);
      holder.userData.radius = vr;
      if (st.revealed) {
        this.attachPlanet(p, holder, vr, st.variant ?? 0);
        this.addLabel(st.name, new THREE.Vector3(), "planet", true, TIERS[st.tier].color);
        const lbl = this.labelEls[this.labelEls.length - 1];
        this.tickers.push(() => {
          holder.getWorldPosition(lbl.pos);
          lbl.pos.y -= vr * 1.6 + 0.4;
        });
      } else {
        const ghost = new THREE.Mesh(new THREE.SphereGeometry(vr * 0.6, 24, 16), new THREE.MeshBasicMaterial({ color: 0x6f86c0, transparent: true, opacity: 0.5 }));
        holder.add(ghost, glowSprite("#7fa6ff", vr * 3, 0.5));
      }
      this.planetPicks.push({ obj: holder, pid: p.id });
      const speed = 0.5 / Math.pow(1 + i, 1.2);
      this.tickers.push((dt) => {
        pivot.rotation.y += speed * dt * 0.35;
      });
    });
    this.addPhenomena(phenomena, sr, maxR, star.color);
    this.controls.enablePan = false;
    this.controls.minDistance = 4;
    this.controls.maxDistance = Math.max(60, maxR * 3.5);
    const d = Math.max(22, maxR * 1.55) * (this.camera.aspect < 1 ? Math.min(2.2, 1 / this.camera.aspect) : 1);
    this.camera.position.set(0, d * 2, d * 3.2);
    this.controls.target.set(0, 0, 0);
    this.flyTo(new THREE.Vector3(0, d * 0.6, d * 1.15), new THREE.Vector3(0, 0, 0), 1.3);
  }

  private addPhenomena(list: string[], sr: number, maxR: number, starColor: string) {
    const ring = (r0: number, r1: number, n: number, color: string, size: number, thick: number) => {
      const pos = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, r = r0 + Math.random() * (r1 - r0);
        pos.set([Math.cos(a) * r, (Math.random() - 0.5) * thick, Math.sin(a) * r], i * 3);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const pts = new THREE.Points(g, new THREE.PointsMaterial({ color, size, sizeAttenuation: true, transparent: true, opacity: 0.75, depthWrite: false }));
      this.root.add(pts);
      this.tickers.push((dt) => (pts.rotation.y += dt * 0.02));
      return pts;
    };
    const has = (id: string) => list.includes(id);
    if (has("belt")) ring(maxR * 0.45, maxR * 0.55, 1400, "#a89a88", 0.18, 0.6);
    if (has("debris")) ring(sr * 1.6, sr * 2.3, 900, "#c8b8a0", 0.1, 0.15);
    if (has("kuiper")) ring(maxR * 1.15, maxR * 1.5, 1600, "#9fb8d8", 0.16, 3);
    if (has("trojans")) ring(maxR * 0.7, maxR * 0.74, 500, "#b8a890", 0.14, 0.4);
    if (has("proto")) {
      const d = ring(sr * 1.5, maxR * 0.9, 3500, "#ffc89a", 0.22, 0.5);
      (d.material as THREE.PointsMaterial).opacity = 0.5;
    }
    if (has("icefall")) ring(maxR * 0.2, maxR * 1.2, 160, "#dff4ff", 0.35, 8);
    const haze = (color: string, size: number, op: number, y = 0) => {
      const sp = glowSprite(color, size, op);
      sp.position.y = y;
      this.root.add(sp);
      return sp;
    };
    if (has("nebula")) { haze("#6a5cff", maxR * 5, 0.22, -maxR * 0.4); haze("#ff5ca8", maxR * 3.4, 0.16, maxR * 0.3); }
    if (has("pneb")) { haze("#5cffd0", sr * 14, 0.35); haze("#ff6a9a", sr * 9, 0.3); }
    if (has("remnant")) { haze("#ff9a5c", maxR * 2.6, 0.2); haze("#7ab8ff", maxR * 1.8, 0.18); }
    if (has("cluster")) {
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2, r = maxR * (1.8 + (i % 3) * 0.3);
        const sp = glowSprite(["#bcd4ff", "#fff1c8", "#ffd2a8"][i % 3], 5, 0.9);
        sp.position.set(Math.cos(a) * r, (i % 4) * 2 - 3, Math.sin(a) * r);
        this.root.add(sp);
      }
    }
    if (has("comet")) {
      const piv = new THREE.Object3D();
      const head = glowSprite("#e8f6ff", 2.4, 1);
      head.position.x = maxR * 0.9;
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.9, maxR * 0.5, 16, 1, true), new THREE.MeshBasicMaterial({ color: "#9fd8ff", transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false }));
      tail.rotation.z = Math.PI / 2;
      tail.position.x = maxR * 0.9 + maxR * 0.25;
      piv.add(head, tail);
      piv.rotation.z = 0.25;
      this.root.add(piv);
      this.tickers.push((dt) => (piv.rotation.y += dt * 0.08));
    }
    if (has("jets")) {
      const g = new THREE.Group();
      for (const sgn of [1, -1]) {
        const m = new THREE.Mesh(new THREE.CylinderGeometry(0.2, sr * 0.9, maxR * 1.2, 16, 1, true), new THREE.MeshBasicMaterial({ color: starColor, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
        m.position.y = (sgn * maxR * 1.2) / 2;
        if (sgn < 0) m.rotation.x = Math.PI;
        g.add(m);
      }
      this.root.add(g);
    }
    if (has("lens")) {
      const m = new THREE.Mesh(new THREE.RingGeometry(maxR * 1.6, maxR * 1.64, 128), new THREE.MeshBasicMaterial({ color: "#bcd8ff", transparent: true, opacity: 0.35, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
      m.lookAt(this.camera.position);
      this.root.add(m);
    }
    if (has("dswarm")) ring(sr * 1.25, sr * 1.45, 2200, "#ffd88a", 0.08, sr * 2.4);
    if (has("halo")) {
      const m = new THREE.Mesh(new THREE.TorusGeometry(sr * 2.1, 0.08, 8, 160), new THREE.MeshStandardMaterial({ color: "#b8c4d8", metalness: 0.7, roughness: 0.3, emissive: "#3a4a6a" }));
      m.rotation.x = Math.PI / 2 + 0.2;
      this.root.add(m);
    }
  }

  private attachPlanet(p: PlanetDef, holder: THREE.Group, vr: number, variant = 0) {
    const placeholder = buildPlanet(p, null, vr, { moons: false, detail: 24 });
    holder.add(placeholder.group);
    this.systemPlanets.set(p.id, placeholder);
    const size = this.quality === "high" ? 256 : 128;
    planetTextures(p, size, true, variant).then((tex) => {
      if (this.disposed || !holder.parent || placeholder.group.parent !== holder) return;
      holder.remove(placeholder.group);
      disposeObject(placeholder.group);
      const real = buildPlanet(p, tex, vr, { moons: true, detail: 40, variant });
      holder.add(real.group);
      this.systemPlanets.set(p.id, real);
      this.tickers.push((dt) => real.update(dt));
    });
  }

  /** Reveal a planet in the current system view (after a scan). */
  revealPlanet(pid: string, tier: number, name: string, variant = 0) {
    if (this.layer.kind !== "system") return;
    const pick = this.planetPicks.find((p) => p.pid === pid);
    if (!pick) return;
    const holder = pick.obj as THREE.Group;
    for (const c of [...holder.children]) {
      holder.remove(c);
      disposeObject(c);
    }
    const sys = getSystems(this.useed, getGalaxies(this.useed)[this.layer.g])[this.layer.s];
    const p = getPlanets(this.useed, sys).find((x) => x.id === pid)!;
    const vr = visualRadius(p);
    this.attachPlanet(p, holder, vr, variant);
    const flare = glowSprite(TIERS[tier].glow, vr * 10, 1);
    holder.add(flare);
    let life = 0;
    this.tickers.push((dt) => {
      if (!flare.parent) return;
      life += dt;
      (flare.material as THREE.SpriteMaterial).opacity = Math.max(0, 1 - life / 1.4);
      flare.scale.setScalar(vr * (10 + life * 8));
      if (life > 1.4) holder.remove(flare);
    });
    this.addLabel(name, new THREE.Vector3(), "planet", true, TIERS[tier].color);
    const lbl = this.labelEls[this.labelEls.length - 1];
    this.tickers.push(() => {
      holder.getWorldPosition(lbl.pos);
      lbl.pos.y -= vr * 1.6 + 0.4;
    });
  }
}

export function visualRadius(p: PlanetDef) {
  return 0.32 + Math.log2(1 + p.radius) * 0.38;
}
export type { GalaxyDef };
