// The 3D gallery hall: a ring of lit pedestals holding your chosen crystals. Drag to orbit,
// tap a pedestal to walk up to it.
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { crystal } from "../gen/catalog";
import { envForRenderer, makeSpecimen, type Quality, type Specimen } from "./specimen";

export interface GallerySlot {
  id: number;
  v: number;
  salt: number;
  mut?: number;
  cut?: number;
  /** pedestal colour (museum tiers) */
  ped?: string;
}

export function Gallery3D({ slots, quality, focus, onPick, onHover, hallColor = "#8a7cff", pedColor = "#3a4150" }: {
  slots: (GallerySlot | null)[];
  quality: Quality;
  focus: number | null;
  onPick: (i: number) => void;
  onHover: (i: number | null, x: number, y: number) => void;
  hallColor?: string;
  pedColor?: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<{ setSlots: (s: (GallerySlot | null)[]) => void; focus: (i: number | null) => void } | null>(null);
  const cb = useRef({ onPick, onHover });
  cb.current = { onPick, onHover };

  useEffect(() => {
    const el = host.current!;
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(quality === "low" ? 1.25 : 2, devicePixelRatio));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.setClearColor("#0b0d12");
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    scene.environment = envForRenderer(renderer);
    scene.environmentIntensity = 0.8;
    scene.fog = new THREE.Fog("#0b0d12", 14, 34);

    const N = 12, R = 6.2;
    // floor and walls
    const floor = new THREE.Mesh(new THREE.CircleGeometry(16, 64), new THREE.MeshStandardMaterial({ color: "#12141b", roughness: 0.35, metalness: 0.2 }));
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);
    const ring = new THREE.Mesh(new THREE.RingGeometry(R - 0.9, R - 0.86, 96), new THREE.MeshBasicMaterial({ color: "#2a2f3c" }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.002;
    scene.add(ring);
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(15, 15, 9, 64, 1, true), new THREE.MeshStandardMaterial({ color: "#14161e", roughness: 0.9, side: THREE.BackSide }));
    wall.position.y = 4.5;
    scene.add(wall);
    const accent = new THREE.Mesh(new THREE.TorusGeometry(15 - 0.05, 0.03, 6, 128), new THREE.MeshBasicMaterial({ color: hallColor }));
    accent.rotation.x = Math.PI / 2;
    accent.position.y = 3.2;
    scene.add(accent);
    scene.add(new THREE.HemisphereLight("#cfd8ff", "#1a1a20", 0.6));
    const key = new THREE.DirectionalLight("#ffffff", 1.2);
    key.position.set(4, 10, 6);
    scene.add(key);

    // pedestals
    const pedGeo = new THREE.CylinderGeometry(0.55, 0.65, 1.1, 8);
    const pedMats: THREE.MeshStandardMaterial[] = [];
    const capGeo = new THREE.CylinderGeometry(0.62, 0.62, 0.06, 8);
    const capMat = new THREE.MeshStandardMaterial({ color: "#2a2f3c", roughness: 0.3, metalness: 0.4 });
    const pedestals: THREE.Group[] = [];
    const hit: THREE.Object3D[] = [];
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2;
      const g = new THREE.Group();
      g.position.set(Math.sin(a) * R, 0, Math.cos(a) * R);
      const pm = new THREE.MeshStandardMaterial({ color: pedColor, roughness: 0.45, metalness: 0.15 });
      pedMats.push(pm);
      const p = new THREE.Mesh(pedGeo, pm);
      p.position.y = 0.55;
      const c = new THREE.Mesh(capGeo, capMat);
      c.position.y = 1.13;
      const spot = new THREE.SpotLight("#ffffff", 0, 6, 0.42, 0.6, 1.2);
      spot.position.set(0, 4.6, 0);
      spot.target.position.set(0, 1.2, 0);
      g.add(spot, spot.target);
      p.userData.slot = i;
      c.userData.slot = i;
      g.add(p, c);
      g.userData.spot = spot;
      scene.add(g);
      pedestals.push(g);
      hit.push(p, c);
    }
    const specs: (Specimen | null)[] = new Array(N).fill(null);
    const keys: string[] = new Array(N).fill("");
    const setSlots = (sl: (GallerySlot | null)[]) => {
      for (let i = 0; i < N; i++) {
        const s = sl[i] ?? null;
        const k = s ? `${s.id}:${s.v}:${s.salt}:${s.mut ?? -1}:${s.cut ?? -1}:${s.ped ?? ""}` : "";
        if (k === keys[i]) continue;
        keys[i] = k;
        const old = specs[i];
        if (old) {
          pedestals[i].remove(old.group);
          old.dispose();
          specs[i] = null;
        }
        const spot = pedestals[i].userData.spot as THREE.SpotLight;
        const ped = s?.ped ?? pedColor;
        pedMats[i].color.set(ped);
        const shiny = !!s?.ped && /^#(ff|df|bf|ea)/i.test(ped);
        pedMats[i].metalness = shiny ? 0.85 : 0.15;
        pedMats[i].roughness = shiny ? 0.25 : 0.45;
        if (!s) {
          spot.intensity = 0;
          continue;
        }
        const sp = makeSpecimen({ id: s.id, variant: s.v, salt: s.salt, quality, mut: s.mut, cut: s.cut });
        sp.group.scale.setScalar(0.62);
        sp.group.position.y = 1.95;
        sp.group.traverse((o) => (o.userData.slot = i));
        pedestals[i].add(sp.group);
        specs[i] = sp;
        spot.intensity = 26;
        spot.color.set(crystal(s.id).tint.hex).lerp(new THREE.Color("#ffffff"), 0.75);
      }
      hit.length = 0;
      for (const g of pedestals) hit.push(g.children[2], g.children[3]);
      for (const sp of specs) if (sp) hit.push(...sp.group.children);
    };
    setSlots(slots);

    const cam = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
    cam.position.set(0, 5.2, 13.5);
    const controls = new OrbitControls(cam, renderer.domElement);
    controls.target.set(0, 1.4, 0);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.minDistance = 2;
    controls.maxDistance = 16;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.35;

    // camera flights to a pedestal
    let fly: { from: THREE.Vector3; to: THREE.Vector3; tf: THREE.Vector3; tt: THREE.Vector3; t: number } | null = null;
    const focusOn = (i: number | null) => {
      if (i === null) {
        fly = { from: cam.position.clone(), to: new THREE.Vector3(0, 5.2, 13.5), tf: controls.target.clone(), tt: new THREE.Vector3(0, 1.4, 0), t: 0 };
        controls.autoRotate = true;
        return;
      }
      const p = pedestals[i].position;
      const dir = p.clone().setY(0).normalize();
      fly = { from: cam.position.clone(), to: p.clone().sub(dir.multiplyScalar(3.1)).setY(2.6), tf: controls.target.clone(), tt: p.clone().setY(1.85), t: 0 };
      controls.autoRotate = false;
    };
    api.current = { setSlots, focus: focusOn };

    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const pick = (e: PointerEvent): number | null => {
      const r = renderer.domElement.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, cam);
      const h = ray.intersectObjects(hit, false)[0];
      return h ? (h.object.userData.slot as number) ?? null : null;
    };
    let down: { x: number; y: number } | null = null;
    const onDown = (e: PointerEvent) => (down = { x: e.clientX, y: e.clientY });
    const onUp = (e: PointerEvent) => {
      if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6) {
        const i = pick(e);
        if (i !== null) cb.current.onPick(i);
      }
      down = null;
    };
    let lastHover: number | null = null;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const i = pick(e);
      renderer.domElement.style.cursor = i !== null ? "pointer" : "grab";
      if (i !== lastHover || i !== null) {
        lastHover = i;
        const r = el.getBoundingClientRect();
        cb.current.onHover(i, e.clientX - r.left, e.clientY - r.top);
      }
    };
    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointerup", onUp);
    renderer.domElement.addEventListener("pointermove", onMove);

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false);
      cam.aspect = w / Math.max(1, h);
      cam.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();
    let raf = 0;
    const t0 = performance.now();
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const t = (performance.now() - t0) / 1000;
      if (fly) {
        fly.t = Math.min(1, fly.t + 0.025);
        const k = 1 - Math.pow(1 - fly.t, 3);
        cam.position.lerpVectors(fly.from, fly.to, k);
        controls.target.lerpVectors(fly.tf, fly.tt, k);
        if (fly.t >= 1) fly = null;
      }
      controls.update();
      for (let i = 0; i < N; i++) {
        const sp = specs[i];
        if (!sp) continue;
        sp.group.rotation.y = t * 0.45 + i;
        sp.group.position.y = 1.95 + Math.sin(t * 1.2 + i) * 0.05;
        sp.tick(t);
      }
      renderer.render(scene, cam);
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      for (const s of specs) s?.dispose();
      (renderer as unknown as { __cfEnv?: THREE.Texture }).__cfEnv?.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
      api.current = null;
    };
  }, [quality, hallColor]);

  useEffect(() => {
    api.current?.setSlots(slots);
  }, [slots]);
  useEffect(() => {
    api.current?.focus(focus);
  }, [focus]);

  return <div ref={host} className="gallery3d" />;
}
