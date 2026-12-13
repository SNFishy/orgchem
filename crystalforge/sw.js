// Crystal Forge service worker. Scope is /orgchem/crystalforge/, separate from the other sites.
// The build fills in PRECACHE with every file of the game, so it all works offline from the first launch,
// and names the cache after the build so each update replaces the old files in one go.
const CACHE = "cf-7531a0b773";
const PRECACHE = ["./","apple-touch-icon.png","assets/App-DISKF3zZ.js","assets/Cloud-CG1XGSy7.js","assets/Codex-oK7Lftmv.js","assets/Friends-CMfHRSy9.js","assets/Gallery-Bw1_Otdr.js","assets/Glossary-DJTDcu3Y.js","assets/Goals-BSWhI0sW.js","assets/Inspector-BBTeLawG.js","assets/Lab-BahNUSs6.js","assets/Market-da03PXXD.js","assets/Mine-Dkn4hUkb.js","assets/Museum-DmUQXGPr.js","assets/PageHead-Bn55gqvf.js","assets/Profile-IFdQd-pi.js","assets/Quests-D_DKX5l4.js","assets/Settings-ew0kYnDy.js","assets/Stats-WugajZlJ.js","assets/Vault-P7rhQwEm.js","assets/Workshop-BsO-wyOY.js","assets/Worlds-dIbX1o4l.js","assets/cloud-Bbz_OVtw.js","assets/common-dz3HUJnc.js","assets/dist-BLm7Vzq0.js","assets/index-DqYBjn6n.css","assets/index-EsT2J1HR.js","assets/online-CGtR2poN.js","assets/react-BX9uPkIH.js","assets/rolldown-runtime-DRW34idl.js","assets/sfx-B1vFAA0x.js","assets/three-Bd6hcXfO.js","assets/world-abyss-ZVstJraA.js","assets/world-brass-D7Zuztxu.js","assets/world-cloud-DsyXBp-5.js","assets/world-core-rO-O01W9.js","assets/world-ember-Cbem7H2Y.js","assets/world-engine-CG41KrEh.js","assets/world-frost-B6XlK3Pa.js","assets/world-mercury-D3OzdlxW.js","assets/world-ruins-CP41y8aA.js","assets/world-stardust-CEwvce1x.js","assets/world-storm-CYMJdrXb.js","assets/xcommon-BzaX8p7b.js","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest","maskable-512.png"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(PRECACHE.map((u) => c.add(new Request(u, { cache: "reload" })).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("cf-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.origin !== location.origin && !/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return;
  if (u.pathname.endsWith("/version.json")) return; // always asked of the network: it says whether an update is out
  const isPage = req.mode === "navigate" || u.pathname.endsWith("/") || u.pathname.endsWith(".html");
  if (isPage) {
    // pages: fresh when online, the cached copy when not
    e.respondWith(fetch(req).then((r) => { const c = r.clone(); caches.open(CACHE).then((x) => x.put(req, c)); return r; }).catch(() => caches.match(req, { ignoreSearch: true }).then((h) => h || caches.match("./"))));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then((x) => x.put(req, c)); } return r; })));
});
