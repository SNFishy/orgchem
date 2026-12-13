// A small turntable showing one machine in 3D.
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { ITEM } from "../game/items";
import { footprint } from "../game/store";
import { buildItem, animateItem } from "./meshes";

let shared: { renderer: THREE.WebGLRenderer; scene: THREE.Scene; camera: THREE.PerspectiveCamera } | null = null;
function getShared() {
  if (shared) return shared;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight("#cfe0ff", "#3a2412", 1.1));
  const d = new THREE.DirectionalLight("#fff", 1.5); d.position.set(2, 4, 3); scene.add(d);
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
  shared = { renderer, scene, camera };
  return shared;
}

export function ItemPreview3D({ id, size = 160 }: { id: string; size?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const d = ITEM[id];
    if (!d) return;
    const { renderer, scene, camera } = getShared();
    const g = buildItem(d, 0);
    const [w, h] = footprint(d, 0);
    const pivot = new THREE.Group();
    pivot.add(g);
    pivot.userData.preview = true;
    scene.add(pivot);
    const ctx = ref.current!.getContext("2d")!;
    let raf = 0;
    const r = Math.max(w, h);
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const t = now / 1000;
      pivot.rotation.y = t * 0.6;
      animateItem(g, t);
      camera.position.set(0, 1.9 * r + 0.4, 2.9 * r + 0.6); camera.lookAt(0, 0.4, 0);
      for (const c of scene.children) if (c.userData.preview) c.visible = c === pivot;
      renderer.setSize(size, size, false);
      renderer.render(scene, camera);
      ctx.clearRect(0, 0, size * 2, size * 2);
      ctx.drawImage(renderer.domElement, 0, 0, size * 2, size * 2);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); scene.remove(pivot); };
  }, [id, size]);
  return <canvas ref={ref} width={size * 2} height={size * 2} style={{ width: size, height: size }} className="preview3d" />;
}
