import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import type { PlanetDef } from "../gen/universe";
import { planetTextures } from "../gen/texClient";
import { buildPlanet } from "./planetMesh";
import { disposeObject, glowSprite, starfield } from "./common";
import { TIERS } from "../gen/catalog";
import { renderToStaticMarkup } from "react-dom/server";
import { CreatureArt } from "../ui/icons";

/** Billboards of the world's native life, circling just above the surface. */
function lifeSwarm(id: number, R: number, seed: number) {
  const g = new THREE.Group();
  const svg = renderToStaticMarkup(<CreatureArt id={id} size={128} />).replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
  const img = new Image();
  const tex = new THREE.Texture(img);
  tex.colorSpace = THREE.SRGBColorSpace;
  img.onload = () => { tex.needsUpdate = true; };
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
  const n = 3;
  const pivots: { p: THREE.Object3D; v: number }[] = [];
  for (let i = 0; i < n; i++) {
    const pv = new THREE.Object3D();
    pv.rotation.set(((seed >> (i * 3)) % 7) / 7 - 0.5, (i / n) * Math.PI * 2, ((seed >> (i * 5)) % 5) / 6 - 0.4);
    const sp = new THREE.Sprite(mat);
    sp.scale.setScalar(R * (i === 0 ? 0.3 : 0.22));
    sp.position.x = R * (1.22 + i * 0.07);
    pv.add(sp);
    g.add(pv);
    pivots.push({ p: pv, v: 0.25 + i * 0.08 });
  }
  return { group: g, update: (dt: number) => { for (const x of pivots) x.p.rotation.y += x.v * dt; }, dispose: () => { tex.dispose(); mat.dispose(); } };
}

export function PlanetViewer({ planet, tier, quality, showAurora = true, reduced = false, variant = 0, mut = 0, scale = 1, life = null, photo, stars = true, spin = true }: { life?: number | null; planet: PlanetDef; tier: number; quality: "high" | "low"; showAurora?: boolean; reduced?: boolean; variant?: number; mut?: number; scale?: number; photo?: (c: HTMLCanvasElement) => void; stars?: boolean; spin?: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const el = host.current!;
    let disposed = false;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: !!photo });
    photo?.(renderer.domElement);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, quality === "high" ? 2 : 1.25));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(35, 1, 0.1, 5000);
    const controls = new OrbitControls(cam, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.autoRotate = !reduced && spin;
    controls.autoRotateSpeed = 0.35;
    const R = (planet.colossal ? 2.3 : 2) * Math.min(1.15, Math.max(0.7, scale));
    const hasRings = !!planet.rings;
    const span = R * Math.max(hasRings ? planet.rings!.outer : 1, planet.moons.length ? Math.min(4.5, planet.moons[planet.moons.length - 1].dist * 0.8) : 1);
    controls.minDistance = R * 1.6;
    controls.maxDistance = R * 14;
    cam.position.set(span * 0.6, span * 0.5, span * 2.6 + 3);
    if (stars) scene.add(starfield(1500, 1500));
    const sun = new THREE.DirectionalLight(0xffffff, 3.2);
    sun.position.set(-6, 3, 5);
    scene.add(sun);
    scene.add(new THREE.AmbientLight(0x404a66, 0.35));
    const back = glowSprite(TIERS[tier].glow, R * 9, 0.12);
    back.position.z = -R * 2;
    scene.add(back);
    let obj = buildPlanet(planet, null, R, { moons: false, detail: 48 });
    let swarm: ReturnType<typeof lifeSwarm> | null = null;
    scene.add(obj.group);
    planetTextures(planet, quality === "high" ? 1024 : 512, showAurora, variant, mut).then((tex) => {
      if (disposed) return;
      scene.remove(obj.group);
      disposeObject(obj.group);
      obj = buildPlanet(planet, tex, R, { moons: true, detail: quality === "high" ? 128 : 72, variant });
      scene.add(obj.group);
      if (life !== null && life !== undefined) { swarm = lifeSwarm(life, R, planet.seed); scene.add(swarm.group); }
      setLoading(false);
    });
    const resize = () => {
      const w = el.clientWidth || 1, h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();
    const clock = new THREE.Clock();
    renderer.setAnimationLoop(() => {
      const dt = Math.min(0.05, clock.getDelta());
      obj.update(reduced ? dt * 0.2 : dt);
      swarm?.update(reduced ? dt * 0.2 : dt);
      controls.update();
      renderer.render(scene, cam);
    });
    return () => {
      disposed = true;
      renderer.setAnimationLoop(null);
      swarm?.dispose();
      ro.disconnect();
      controls.dispose();
      scene.traverse(() => {});
      disposeObject(scene);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [planet.id, variant, mut, scale, tier, quality, showAurora, reduced, life, stars, spin]);
  return (
    <div className="planet-viewer" ref={host}>
      {loading && <div className="pv-loading"><span className="spinner" /> Rendering surface…</div>}
    </div>
  );
}
