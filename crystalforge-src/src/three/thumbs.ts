// Renders crystal thumbnails with one shared offscreen WebGL renderer, a queue and an LRU cache of blob URLs.
import * as THREE from "three";
import { envForRenderer, lightRig, makeSpecimen, type Quality } from "./specimen";
import { WORLD } from "../gen/catalog";

// Rendered thumbnails are also kept in IndexedDB, so each crystal is drawn once ever, not on every visit.
const TDB_VER = 1;
let tdb: Promise<IDBDatabase | null> | null = null;
function thumbDB(): Promise<IDBDatabase | null> {
  if (!tdb) tdb = new Promise((res) => {
    try {
      const r = indexedDB.open("crystalforge-thumbs", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("t");
      r.onsuccess = () => res(r.result);
      r.onerror = () => res(null);
    } catch { res(null); }
  });
  return tdb;
}
const dbKey = (key: string, q: Quality) => `${TDB_VER}:${WORLD}:${q}:${key}`;
async function dbGet(k: string): Promise<Blob | null> {
  const db = await thumbDB();
  if (!db) return null;
  return new Promise((res) => {
    try { const g = db.transaction("t").objectStore("t").get(k); g.onsuccess = () => res((g.result as Blob) ?? null); g.onerror = () => res(null); } catch { res(null); }
  });
}
function dbPut(k: string, b: Blob) {
  void thumbDB().then((db) => { try { db?.transaction("t", "readwrite").objectStore("t").put(b, k); } catch { /* full or blocked: skip */ } });
}

interface Job {
  key: string;
  id: number;
  variant: number;
  salt: number;
  size: number;
  quality: Quality;
  mut: number;
  cut: number;
  resolve: (url: string) => void;
}

let renderer: THREE.WebGLRenderer | null = null;
let scene: THREE.Scene;
let camera: THREE.PerspectiveCamera;
const cache = new Map<string, string>();
const pending = new Map<string, Promise<string>>();
const queue: Job[] = [];
let running = false;
const MAX = 600;

function setup() {
  if (renderer) return renderer;
  const canvas = document.createElement("canvas");
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  scene = new THREE.Scene();
  scene.environment = envForRenderer(renderer);
  scene.add(lightRig());
  // a soft dark backdrop for transmissive crystals to refract
  const bd = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.MeshBasicMaterial({ color: "#161a22", toneMapped: false }));
  bd.position.z = -3;
  scene.add(bd);
  camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0.8, 4.9);
  camera.lookAt(0, 0, 0);
  return renderer;
}

function pump() {
  if (running) return;
  running = true;
  const step = () => {
    const t0 = performance.now();
    while (queue.length && performance.now() - t0 < 8) {
      const j = queue.shift()!;
      renderJob(j);
    }
    if (queue.length) requestAnimationFrame(step);
    else running = false;
  };
  requestAnimationFrame(step);
}

function renderJob(j: Job) {
  const r = setup();
  const px = j.size;
  if (r.domElement.width !== px) r.setSize(px, px, false);
  const sp = makeSpecimen({ id: j.id, variant: j.variant, salt: j.salt, quality: j.quality, mut: j.mut, cut: j.cut });
  sp.group.rotation.y = 0.6 + (j.salt % 7) * 0.1;
  sp.group.rotation.x = 0.12;
  sp.tick(0.6);
  scene.add(sp.group);
  r.render(scene, camera);
  scene.remove(sp.group);
  sp.dispose();
  // toBlob snapshots the canvas now and encodes off the main thread (toDataURL encoded synchronously and stalled scrolling)
  const done = (url: string) => {
    cache.set(j.key, url);
    pending.delete(j.key);
    if (cache.size > MAX) cache.delete(cache.keys().next().value as string);
    j.resolve(url);
  };
  r.domElement.toBlob((b) => {
    if (!b) return done("");
    dbPut(dbKey(j.key, j.quality), b);
    done(URL.createObjectURL(b));
  }, "image/webp", 0.86);
}

const keyOf = (id: number, variant: number, salt: number, size: number, mut: number, cut: number) => `${id}:${variant}:${salt}:${size}:${mut}:${cut}`;
export function thumbCached(id: number, variant: number, salt: number, size: number, mut = -1, cut = -1): string | undefined {
  return cache.get(keyOf(id, variant, salt, size, mut, cut));
}

export function thumb(id: number, variant: number, salt: number, size: number, quality: Quality, mut = -1, cut = -1): Promise<string> {
  const key = keyOf(id, variant, salt, size, mut, cut);
  const hit = cache.get(key);
  if (hit) return Promise.resolve(hit);
  const p = pending.get(key);
  if (p) return p;
  const pr = new Promise<string>((resolve) => {
    void dbGet(dbKey(key, quality)).then((b) => {
      if (b) {
        const url = URL.createObjectURL(b);
        cache.set(key, url);
        pending.delete(key);
        if (cache.size > MAX) cache.delete(cache.keys().next().value as string);
        resolve(url);
        return;
      }
      if (!pending.has(key)) return; // cancelled while we looked
      queue.push({ key, id, variant, salt, size, quality, mut, cut, resolve });
      pump();
    });
  });
  pending.set(key, pr);
  return pr;
}

/** Drop queued jobs nobody is waiting for any more (e.g. after a fast scroll). */
export function cancelThumb(id: number, variant: number, salt: number, size: number, mut = -1, cut = -1) {
  const key = keyOf(id, variant, salt, size, mut, cut);
  const i = queue.findIndex((j) => j.key === key);
  if (i >= 0) {
    queue.splice(i, 1);
    pending.delete(key);
  }
}
