// Photo mode: pose any crystal, pick a backdrop and lighting, and save a picture.
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { crystal } from "../gen/catalog";
import { envForRenderer, lightRig, makeSpecimen } from "../three/specimen";
import { Modal, Seg } from "./common";

const BACKDROPS = [
  { id: "studio", name: "Studio", color: "#0d0f14", floor: "#14171e" },
  { id: "paper", name: "Paper", color: "#e9e6df", floor: "#d8d4cb" },
  { id: "velvet", name: "Velvet", color: "#2a0f22", floor: "#3a1430" },
  { id: "slate", name: "Slate", color: "#262b33", floor: "#323843" },
  { id: "night", name: "Night", color: "#060a1a", floor: "#0c1430" },
  { id: "sand", name: "Sand", color: "#8a6a48", floor: "#a8855c" },
];
const LIGHTS = [
  { id: "soft", name: "Soft" },
  { id: "drama", name: "Dramatic" },
  { id: "warm", name: "Golden hour" },
  { id: "cold", name: "Moonlight" },
];

export function PhotoMode({ id, variant, salt, mut = -1, cut = -1, clarity, onClose }: { id: number; variant: number; salt: number; mut?: number; cut?: number; clarity?: number; onClose: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<{ shoot: () => string; set: (bd: string, li: string, ped: boolean, spin: boolean) => void } | null>(null);
  const [bd, setBd] = useState("studio");
  const [li, setLi] = useState("soft");
  const [ped, setPed] = useState(true);
  const [spin, setSpin] = useState(false);
  useEffect(() => {
    const el = host.current!;
    const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    scene.environment = envForRenderer(renderer);
    const rig = lightRig();
    scene.add(rig);
    const extra = new THREE.DirectionalLight("#ffffff", 0);
    extra.position.set(-2, 6, 2);
    scene.add(extra);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(6, 64), new THREE.MeshStandardMaterial({ color: "#14171e", roughness: 0.6 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.25;
    scene.add(floor);
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1, 0.3, 48), new THREE.MeshStandardMaterial({ color: "#2a2f3c", roughness: 0.35, metalness: 0.3 }));
    pedestal.position.y = -1.1;
    scene.add(pedestal);
    const sp = makeSpecimen({ id, variant, salt, quality: "high", clarity, mut, cut });
    scene.add(sp.group);
    const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    cam.position.set(0, 0.8, 5);
    const controls = new OrbitControls(cam, renderer.domElement);
    controls.enableDamping = true;
    controls.minDistance = 2;
    controls.maxDistance = 10;
    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false);
      cam.aspect = w / Math.max(1, h);
      cam.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();
    const set = (b: string, l: string, p: boolean, s: boolean) => {
      const B = BACKDROPS.find((x) => x.id === b)!;
      renderer.setClearColor(B.color);
      (floor.material as THREE.MeshStandardMaterial).color.set(B.floor);
      pedestal.visible = p;
      controls.autoRotate = s;
      const [key, rim, fill] = rig.children as THREE.DirectionalLight[];
      key.color.set(l === "warm" ? "#ffc98a" : l === "cold" ? "#a8c4ff" : "#ffffff");
      key.intensity = l === "drama" ? 5 : 3.2;
      rim.intensity = l === "drama" ? 4 : 2.6;
      fill.intensity = l === "drama" ? 0.05 : 0.35;
      extra.intensity = l === "soft" ? 1 : 0;
      scene.environmentIntensity = l === "drama" ? 0.5 : l === "cold" ? 0.7 : 1;
    };
    set("studio", "soft", true, false);
    let raf = 0;
    const t0 = performance.now();
    const loop = () => {
      raf = requestAnimationFrame(loop);
      controls.update();
      sp.tick((performance.now() - t0) / 1000);
      renderer.render(scene, cam);
    };
    loop();
    api.current = { shoot: () => renderer.domElement.toDataURL("image/png"), set };
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      sp.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [id, variant, salt, mut, cut, clarity]);
  useEffect(() => api.current?.set(bd, li, ped, spin), [bd, li, ped, spin]);
  const save = () => {
    const url = api.current?.shoot();
    if (!url) return;
    const a = document.createElement("a");
    a.href = url;
    a.download = `${crystal(id).name.replace(/\s+/g, "-").toLowerCase()}.png`;
    a.click();
  };
  return (
    <Modal onClose={onClose} wide title={`Photo · ${crystal(id).name}`}>
      <div ref={host} className="photo-stage" />
      <div className="photo-tools">
        <div className="tabs-scroll"><Seg value={bd} onChange={setBd} options={BACKDROPS.map((b) => ({ id: b.id, label: b.name }))} /></div>
        <div className="tabs-scroll"><Seg value={li} onChange={setLi} options={LIGHTS.map((b) => ({ id: b.id, label: b.name }))} /></div>
        <div className="row gap-s wrap">
          <button className={`btn sm ${ped ? "on" : ""}`} onClick={() => setPed(!ped)}>Pedestal</button>
          <button className={`btn sm ${spin ? "on" : ""}`} onClick={() => setSpin(!spin)}>Turntable</button>
          <span className="small muted grow">Drag to pose, scroll or pinch to zoom.</span>
          <button className="btn primary" onClick={save}>Save picture</button>
        </div>
      </div>
    </Modal>
  );
}
