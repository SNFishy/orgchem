// Crystal Forge service worker. Scope is /orgchem/crystalforge/, separate from the other sites.
// The build fills in PRECACHE with every file of the game, so it all works offline from the first launch,
// and names the cache after the build so each update replaces the old files in one go.
const CACHE = "cf-6c8c73ff50";
const PRECACHE = ["./","apple-touch-icon.png","assets/App-DeXr71vD.js","assets/Cloud-DxxXDhsO.js","assets/Codex-mAsjpdSr.js","assets/Friends-DuT7z-bl.js","assets/Gallery-D8Zv6RLk.js","assets/Glossary-BqGIUsiH.js","assets/Goals-DGxQZ2wI.js","assets/Inspector-DPYEy3vw.js","assets/Lab-BBWhf0By.js","assets/Market-D68EqW9_.js","assets/Mine-BnIpYqSA.js","assets/Museum-B9DlMR-a.js","assets/PageHead-CxrnT4Yu.js","assets/Profile-3hkpyZIZ.js","assets/Quests-DrYqVLAj.js","assets/Settings-BiFSEcXM.js","assets/Sorting-CcjhAjHQ.js","assets/Stats-vAbBNfH6.js","assets/Vault-Crbeh3WD.js","assets/Workshop-D-Sw7d4U.js","assets/Worlds-CpANvIVT.js","assets/charts-DosMzxST.js","assets/cloud-gJ7MeDfH.js","assets/common-ChEN6KXo.js","assets/config-Bi09GDVF.js","assets/dist-BLm7Vzq0.js","assets/index-5UUn_eLM.js","assets/index-D0QQc4do.css","assets/online-CR6q-KCg.js","assets/react-BX9uPkIH.js","assets/rolldown-runtime-DRW34idl.js","assets/sfx-DUh1AUc2.js","assets/store-D-98na3-.js","assets/three-Bd6hcXfO.js","assets/world-abyss-ZVstJraA.js","assets/world-brass-D7Zuztxu.js","assets/world-cloud-DsyXBp-5.js","assets/world-core-rO-O01W9.js","assets/world-ember-Cbem7H2Y.js","assets/world-engine-CG41KrEh.js","assets/world-frost-B6XlK3Pa.js","assets/world-mercury-D3OzdlxW.js","assets/world-ruins-CP41y8aA.js","assets/world-stardust-CEwvce1x.js","assets/world-storm-CYMJdrXb.js","assets/xcommon-BGTiuflM.js","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest","maskable-512.png"];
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
  const isPage = req.mode === "navigate" || u.pathname.endsWith("/") || u.pathname.endsWith(".html");
  if (isPage) {
    // pages: fresh when online, the cached copy when not
    e.respondWith(fetch(req).then((r) => { const c = r.clone(); caches.open(CACHE).then((x) => x.put(req, c)); return r; }).catch(() => caches.match(req, { ignoreSearch: true }).then((h) => h || caches.match("./"))));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then((x) => x.put(req, c)); } return r; })));
});
