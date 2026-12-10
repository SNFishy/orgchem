// Spinnable 3D view of a shape (three.js, loaded only when opened).
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Shape, COLOR_HEX, isEmpty, isPin, isCrystal, partsOf } from "./code";

const SCALES = [1, 0.78, 0.58, 0.41, 0.27, 0.16];
const LAYER_H = 0.22;

function polygon(type: string, r: number, a0: number, a1: number): [number, number][] {
  const P = (rr: number, a: number): [number, number] => [rr * Math.cos(a), -rr * Math.sin(a)];
  const mid = (a0 + a1) / 2, span = a1 - a0;
  const arc = (rr: number, from: number, to: number, n = 14) => Array.from({ length: n + 1 }, (_, i) => P(rr, from + ((to - from) * i) / n));
  switch (type) {
    case "C": return [[0, 0], ...arc(r, a0, a1)];
    case "R": return [[0, 0], P(r, a0), P(r / Math.cos(span / 2), mid), P(r, a1)];
    case "S": return [[0, 0], P(r * 0.52, a0), P(r * 1.12, mid), P(r * 0.52, a1)];
    case "W": return [[0, 0], P(r * 0.62, a0), P(r * 1.12, a1 - span * 0.1), P(r, a1)];
    case "H": return [[0, 0], P(r, a0), P(r, a1)];
    case "F": return [[0, 0], ...arc(r * 0.5, a0, a0 + span * 0.15, 2), ...arc(r, a0 + span * 0.25, a1 - span * 0.25, 8), ...arc(r * 0.5, a1 - span * 0.15, a1, 2)];
    case "G": { const d = span * 0.22; return [[0, 0], P(r * 0.82, a0), P(r * 0.82, a0 + d), P(r * 1.04, a0 + d), P(r * 1.04, a1 - d), P(r * 0.82, a1 - d), P(r * 0.82, a1)]; }
    default: return [[0, 0], P(r * 0.7, a0), P(r * 0.95, a0 + span * 0.3), P(r * 0.95, a1 - span * 0.3), P(r * 0.7, a1)];
  }
}

export default function Shape3D({ shape, size = 320 }: { shape: Shape; size?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const w = el.clientWidth || size, h = size;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    renderer.setSize(w, h);
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, w / h, 0.1, 100);
    camera.position.set(2.6, 2.9, 2.6);
    scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x20243a, 1.6));
    const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(3, 6, 2); scene.add(sun);
    const rim = new THREE.DirectionalLight(0x9a6bff, 0.8); rim.position.set(-4, 2, -3); scene.add(rim);

    const group = new THREE.Group();
    const n = partsOf(shape), step = (Math.PI * 2) / n;
    shape.forEach((layer, li) => {
      const r = SCALES[li] ?? 0.12;
      layer.forEach((p, i) => {
        if (isEmpty(p)) return;
        const a0 = -Math.PI / 2 + i * step, a1 = a0 + step;
        const y = li * LAYER_H;
        if (isPin(p)) {
          const [px, pz] = polygon("C", r * 0.55, (a0 + a1) / 2, (a0 + a1) / 2)[1];
          const m = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, LAYER_H * 0.9, 16), new THREE.MeshStandardMaterial({ color: 0x5a6070, metalness: 0.6, roughness: 0.4 }));
          m.position.set(px, y + LAYER_H * 0.45, -pz);
          group.add(m);
          return;
        }
        const pts = polygon(isCrystal(p) ? "c" : p[0], r * 0.97, a0 + 0.015, a1 - 0.015).map(([x, z]) => new THREE.Vector2(x, z));
        const geo = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: LAYER_H * 0.82, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2 });
        geo.rotateX(-Math.PI / 2);
        const color = new THREE.Color(COLOR_HEX[p[1]] ?? "#999");
        const mat = isCrystal(p)
          ? new THREE.MeshPhysicalMaterial({ color, transparent: true, opacity: 0.72, roughness: 0.05, metalness: 0.1, transmission: 0.3, clearcoat: 1 })
          : new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.05 });
        const m = new THREE.Mesh(geo, mat);
        m.position.y = y;
        group.add(m);
      });
    });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.04, 64), new THREE.MeshStandardMaterial({ color: 0x141a36, roughness: 0.9 }));
    base.position.y = -0.03;
    group.add(base);
    group.position.y = -(shape.length * LAYER_H) / 2 + 0.1;
    scene.add(group);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; controls.autoRotate = true; controls.autoRotateSpeed = 1.6; controls.enablePan = false;
    controls.minDistance = 2; controls.maxDistance = 8;
    let raf = 0;
    const tick = () => { controls.update(); renderer.render(scene, camera); raf = requestAnimationFrame(tick); };
    tick();
    const onResize = () => { const ww = el.clientWidth || size; renderer.setSize(ww, h); camera.aspect = ww / h; camera.updateProjectionMatrix(); };
    addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf); removeEventListener("resize", onResize); controls.dispose();
      scene.traverse(o => { const m = o as THREE.Mesh; m.geometry?.dispose(); (m.material as THREE.Material | undefined)?.dispose?.(); });
      renderer.dispose(); el.removeChild(renderer.domElement);
    };
  }, [JSON.stringify(shape), size]);
  return <div ref={ref} className="shape3d" style={{ height: size }} aria-label="3D view of the shape. Drag to spin." />;
}
