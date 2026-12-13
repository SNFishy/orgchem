// Crystal Forge service worker. Scope is /orgchem/crystalforge/, separate from the other sites.
// The build fills in PRECACHE with every file of the game, so it all works offline from the first launch,
// and names the cache after the build so each update replaces the old files in one go.
const CACHE = "cf-d67697f1ec";
const PRECACHE = ["./","apple-touch-icon.png","assets/App-Caz3F2Uo.js","assets/Cloud-DRPmYZbK.js","assets/Codex-BVohgnwY.js","assets/Friends-45FXKsOh.js","assets/Gallery-BddTHQJu.js","assets/Glossary-DFSqsHHG.js","assets/Goals-CnADunz1.js","assets/Inspector-BUYBZHcs.js","assets/Lab-DkF8jhNg.js","assets/Market-Du_DATb4.js","assets/Mine-BVbkLmkx.js","assets/Museum-DZfPHgvt.js","assets/PageHead-tmnD9rdc.js","assets/Profile-DT-0Qn2K.js","assets/Quests-CoCPAXqu.js","assets/Settings-hrq6ba2P.js","assets/Sorting-BuMk0aUM.js","assets/Stats-DB4uK-sS.js","assets/Vault-D4aWr4Tb.js","assets/Workshop-CdIj7Lx9.js","assets/Worlds-VyZ3copi.js","assets/cloud-C4rSKUSg.js","assets/common-DA0Pr-fN.js","assets/dist-BLm7Vzq0.js","assets/index-CLV6gP1j.js","assets/index-CM97M8tG.css","assets/online-Be91Wm-J.js","assets/react-BX9uPkIH.js","assets/rolldown-runtime-DRW34idl.js","assets/sfx-CGN4GWkf.js","assets/three-Bd6hcXfO.js","assets/world-abyss-ZVstJraA.js","assets/world-brass-D7Zuztxu.js","assets/world-cloud-DsyXBp-5.js","assets/world-core-rO-O01W9.js","assets/world-ember-Cbem7H2Y.js","assets/world-engine-CG41KrEh.js","assets/world-frost-B6XlK3Pa.js","assets/world-mercury-D3OzdlxW.js","assets/world-ruins-CP41y8aA.js","assets/world-stardust-CEwvce1x.js","assets/world-storm-CYMJdrXb.js","assets/xcommon-Bybxf-d0.js","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest","maskable-512.png"];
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
