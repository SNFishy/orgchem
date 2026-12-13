// Tilted 3D view of the same factory. Drag to orbit, wheel or pinch to zoom; tapping tiles builds just like the 2D view.
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { footprint, store } from "../game/store";
import { CRATES, ITEM } from "../game/items";
import { buildItem, animateItem, mat, oreGeometry } from "./meshes";
import { setUI, uiState } from "../ui/uiState";
import { canDragBuild, dragEnd, dragStart, dragTo, tapTile } from "../ui/interact";

export function Factory3D() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current!;
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    host.appendChild(renderer.domElement);
    renderer.domElement.className = "factory-canvas";
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#0b0d12");
    scene.fog = new THREE.Fog("#0b0d12", 40, 90);
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 200);
    scene.add(new THREE.HemisphereLight("#bcd4ff", "#2a1a10", 0.9));
    const sun = new THREE.DirectionalLight("#fff1d6", 1.6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    scene.add(sun, sun.target);
    const floorGroup = new THREE.Group(), itemGroup = new THREE.Group();
    scene.add(floorGroup, itemGroup);
    let orbit = JSON.parse(localStorage.getItem("ss:cam3d") ?? "null") ?? { yaw: 0.6, pitch: 0.95, dist: 0 };
    let n = 0, builtVersion = -1;
    const items = new Map<number, THREE.Group>();

    const buildFloor = () => {
      floorGroup.clear();
      n = store.n;
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(n, n), mat("#161a23", 0, { metal: 0.1, rough: 0.95 }));
      floor.rotation.x = -Math.PI / 2; floor.position.set(n / 2, 0, n / 2); floor.receiveShadow = true;
      floorGroup.add(floor);
      const grid = new THREE.GridHelper(n, n, "#2c3240", "#222733");
      grid.position.set(n / 2, 0.002, n / 2);
      floorGroup.add(grid);
      const rim = new THREE.Mesh(new THREE.BoxGeometry(n + 0.4, 0.3, n + 0.4), mat("#2a2018", 0, { metal: 0.5, rough: 0.6 }));
      rim.position.set(n / 2, -0.16, n / 2); rim.receiveShadow = true;
      floorGroup.add(rim);
      sun.position.set(n * 0.2, n * 1.2, n * 0.1); sun.target.position.set(n / 2, 0, n / 2);
      const sc = sun.shadow.camera as THREE.OrthographicCamera; sc.left = -n; sc.right = n; sc.top = n; sc.bottom = -n; sc.far = n * 3; sc.updateProjectionMatrix();
      if (!orbit.dist) orbit.dist = n * 1.25;
    };
    const syncItems = () => {
      if (builtVersion === store.version && n === store.n) return;
      if (n !== store.n) buildFloor();
      builtVersion = store.version;
      const live = new Set<number>();
      for (const p of store.save.placed) {
        live.add(p.uid);
        const key = `${p.id}|${p.x}|${p.y}|${p.rot}`;
        let g = items.get(p.uid);
        if (g && g.userData.key !== key) { itemGroup.remove(g); g = undefined; }
        if (!g) {
          const d = ITEM[p.id]; if (!d) continue;
          g = buildItem(d, p.rot);
          const [w, h] = footprint(d, p.rot);
          g.position.set(p.x + w / 2, 0, p.y + h / 2);
          g.userData.key = key;
          items.set(p.uid, g); itemGroup.add(g);
        }
      }
      for (const [uid, g] of items) if (!live.has(uid)) { itemGroup.remove(g); items.delete(uid); }
    };
    // ore
    const MAXO = 2000;
    const ores = new THREE.InstancedMesh(oreGeometry, new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.2, emissive: new THREE.Color("#222") }), MAXO);
    ores.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(MAXO * 3), 3);
    ores.castShadow = true;
    scene.add(ores);
    const crate = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.6), new THREE.MeshStandardMaterial({ color: "#fff", emissive: "#fff", emissiveIntensity: 0.4 }));
    scene.add(crate);
    let ghost: THREE.Group | null = null, ghostKey = "";
    const hoverBox = new THREE.Mesh(new THREE.BoxGeometry(1, 0.04, 1), new THREE.MeshBasicMaterial({ color: "#7be08a", transparent: true, opacity: 0.35 }));
    scene.add(hoverBox);

    // ----- input -----
    const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), v = new THREE.Vector2(), hit = new THREE.Vector3();
    const tileAt = (cx: number, cy: number): [number, number] | null => {
      const r = renderer.domElement.getBoundingClientRect();
      v.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(v, camera);
      return ray.ray.intersectPlane(plane, hit) ? [Math.floor(hit.x), Math.floor(hit.z)] : null;
    };
    const pts = new Map<number, { x: number; y: number }>();
    let mode: "none" | "orbit" | "build" | "maybe" | "pinch" = "none";
    let start = { x: 0, y: 0, yaw: 0, pitch: 0 };
    let pinch = { d: 0, dist: 0 };
    const el = renderer.domElement;
    const down = (e: PointerEvent) => {
      el.setPointerCapture(e.pointerId);
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), dist: orbit.dist }; if (mode === "build") dragEnd(); mode = "pinch"; return; }
      start = { x: e.clientX, y: e.clientY, yaw: orbit.yaw, pitch: orbit.pitch };
      if (e.button === 2 || e.button === 1) { mode = "orbit"; return; }
      const t = tileAt(e.clientX, e.clientY);
      if (canDragBuild() && t) { mode = "build"; dragStart(t[0], t[1]); } else mode = "maybe";
    };
    const move = (e: PointerEvent) => {
      const t = tileAt(e.clientX, e.clientY);
      const h = uiState().hover;
      if (t && (!h || h.x !== t[0] || h.y !== t[1])) setUI({ hover: { x: t[0], y: t[1] } });
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (mode === "pinch" && pts.size >= 2) { const [a, b] = [...pts.values()]; orbit.dist = Math.max(5, Math.min(80, pinch.dist * pinch.d / Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)))); return; }
      if (mode === "build" && t) dragTo(t[0], t[1]);
      if (mode === "maybe" && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 6) mode = "orbit";
      if (mode === "orbit") { orbit.yaw = start.yaw - (e.clientX - start.x) * 0.006; orbit.pitch = Math.max(0.25, Math.min(1.45, start.pitch + (e.clientY - start.y) * 0.005)); }
    };
    const up = (e: PointerEvent) => {
      if (mode === "maybe" && pts.size === 1) { const t = tileAt(e.clientX, e.clientY); if (t) tapTile(t[0], t[1]); }
      if (mode === "build") dragEnd();
      pts.delete(e.pointerId);
      if (!pts.size) { mode = "none"; localStorage.setItem("ss:cam3d", JSON.stringify(orbit)); }
    };
    const wheel = (e: WheelEvent) => { e.preventDefault(); orbit.dist = Math.max(5, Math.min(80, orbit.dist * Math.pow(1.0015, e.deltaY))); };
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    el.addEventListener("wheel", wheel, { passive: false }); el.addEventListener("contextmenu", (e) => e.preventDefault());
    const onFit = () => { orbit = { yaw: 0.6, pitch: 0.95, dist: store.n * 1.25 }; };
    window.addEventListener("ss:fit", onFit);

    // ----- frame -----
    const col = new THREE.Color(), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sv = new THREE.Vector3(), pv = new THREE.Vector3();
    let raf = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const r = host.getBoundingClientRect();
      if (el.width !== Math.round(r.width * renderer.getPixelRatio())) { renderer.setSize(r.width, r.height, false); camera.aspect = r.width / Math.max(1, r.height); camera.updateProjectionMatrix(); }
      syncItems();
      const t = now / 1000;
      const cx = n / 2, cz = n / 2;
      camera.position.set(cx + Math.sin(orbit.yaw) * Math.cos(orbit.pitch) * orbit.dist, Math.sin(orbit.pitch) * orbit.dist, cz + Math.cos(orbit.yaw) * Math.cos(orbit.pitch) * orbit.dist);
      camera.lookAt(cx, 0, cz);
      for (const g of items.values()) animateItem(g, t);
      const list = store.ores;
      const cnt = Math.min(MAXO, list.length);
      for (let i = 0; i < cnt; i++) {
        const o = list[i];
        const s = Math.min(0.48, 0.22 + o.ups * 0.018);
        pv.set(o.x, 0.12 + s / 2 + (o.idle > 0 ? 0 : 0.03), o.y); sv.set(s, s, s);
        m4.compose(pv, q, sv);
        ores.setMatrixAt(i, m4);
        ores.setColorAt(i, col.set(o.col));
      }
      ores.count = cnt;
      ores.instanceMatrix.needsUpdate = true;
      if (ores.instanceColor) ores.instanceColor.needsUpdate = true;
      const c = store.save.crate;
      crate.visible = !!c;
      if (c) { crate.position.set(c.x + 0.5, 0.45 + Math.sin(t * 3) * 0.08, c.y + 0.5); crate.rotation.y = t; const cm = crate.material as THREE.MeshStandardMaterial; cm.color.set(CRATES[c.tier].color); cm.emissive.set(CRATES[c.tier].color); }
      // ghost
      const ui = uiState(), h = ui.hover;
      const movingP = ui.moving != null ? store.save.placed.find((p) => p.uid === ui.moving) : undefined;
      const gid = movingP ? movingP.id : ui.tool.kind === "place" ? ui.tool.id : null;
      const grot = movingP ? movingP.rot : ui.rot;
      if (gid && h && ITEM[gid]) {
        const key = gid + "|" + grot;
        if (key !== ghostKey) {
          if (ghost) scene.remove(ghost);
          ghost = buildItem(ITEM[gid], grot);
          ghost.traverse((o) => { const mm = o as THREE.Mesh; if (mm.material) { mm.material = (mm.material as THREE.Material).clone(); (mm.material as THREE.Material).transparent = true; (mm.material as THREE.Material).opacity = 0.55; mm.castShadow = false; } });
          scene.add(ghost); ghostKey = key;
        }
        const [w, hh] = footprint(ITEM[gid], grot);
        ghost!.visible = true; ghost!.position.set(h.x + w / 2, 0.01, h.y + hh / 2);
        hoverBox.visible = true; hoverBox.scale.set(w, 1, hh); hoverBox.position.set(h.x + w / 2, 0.02, h.y + hh / 2);
        (hoverBox.material as THREE.MeshBasicMaterial).color.set(store.canPlace(ITEM[gid], h.x, h.y, grot, ui.moving ?? -1) || (ui.moving == null && store.beltsUnder(ITEM[gid], h.x, h.y, grot)?.length) ? "#7be08a" : "#ff5e5b");
      } else {
        if (ghost) ghost.visible = false;
        const sel = ui.selected != null ? store.save.placed.find((p) => p.uid === ui.selected) : undefined;
        if (sel) { const [w, hh] = footprint(ITEM[sel.id], sel.rot); hoverBox.visible = true; hoverBox.scale.set(w, 1, hh); hoverBox.position.set(sel.x + w / 2, 0.02, sel.y + hh / 2); (hoverBox.material as THREE.MeshBasicMaterial).color.set("#ffffff"); }
        else if (h && ui.tool.kind === "remove") { hoverBox.visible = true; hoverBox.scale.set(1, 1, 1); hoverBox.position.set(h.x + 0.5, 0.02, h.y + 0.5); (hoverBox.material as THREE.MeshBasicMaterial).color.set("#ff5e5b"); }
        else hoverBox.visible = false;
      }
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("ss:fit", onFit);
      renderer.dispose();
      host.removeChild(el);
    };
  }, []);
  return <div ref={ref} className="factory-host" />;
}
