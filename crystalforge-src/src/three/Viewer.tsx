// Interactive 3D view of one crystal: drag to spin, scroll or pinch to zoom.
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { envForRenderer, lightRig, makeSpecimen, type Quality } from "./specimen";

export function Viewer({ id, variant, salt, clarity, quality, autoRotate = true, className = "", mut = -1, cut = -1 }: { id: number; variant: number; salt: number; clarity?: number; quality: Quality; autoRotate?: boolean; className?: string; mut?: number; cut?: number }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current!;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    scene.environment = envForRenderer(renderer);
    scene.add(lightRig());
    // soft contact shadow
    const sh = document.createElement("canvas");
    sh.width = sh.height = 128;
    const sx = sh.getContext("2d")!;
    const g = sx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(0,0,0,0.55)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    sx.fillStyle = g;
    sx.fillRect(0, 0, 128, 128);
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sh), transparent: true, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -1.2;
    scene.add(shadow);
    const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    cam.position.set(0, 0.7, 4.8);
    const controls = new OrbitControls(cam, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.minDistance = 2.4;
    controls.maxDistance = 9;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 1.6;
    const sp = makeSpecimen({ id, variant, salt, quality, clarity, mut, cut });
    scene.add(sp.group);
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
      controls.update();
      sp.tick((performance.now() - t0) / 1000);
      renderer.render(scene, cam);
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      sp.dispose();
      (renderer as unknown as { __cfEnv?: THREE.Texture }).__cfEnv?.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [id, variant, salt, quality, clarity, autoRotate, mut, cut]);
  return <div ref={host} className={`viewer ${className}`} />;
}
