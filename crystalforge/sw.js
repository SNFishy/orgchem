// Crystal Forge service worker. Scope is /orgchem/crystalforge/, separate from the other sites.
// The build fills in PRECACHE with every file of the game, so it all works offline from the first launch,
// and names the cache after the build so each update replaces the old files in one go.
const CACHE = "cf-85202fb092";
const PRECACHE = ["./","apple-touch-icon.png","assets/App-dNOgKpAs.js","assets/Cloud-B30aFuJ3.js","assets/Codex-BkWtWmkY.js","assets/Friends-BFSvUt2W.js","assets/Gallery-M6eseZTp.js","assets/Glossary-C1ZIIbfw.js","assets/Goals-DM9nlMGn.js","assets/Inspector-Cf3udzzn.js","assets/Lab-SmB9dCew.js","assets/Market-gHlyRxMs.js","assets/Mine-8FXdokic.js","assets/Museum-DP4Py2G2.js","assets/PageHead-C_fgcpk3.js","assets/Profile-Be9DPaec.js","assets/Quests-DSVfhup0.js","assets/Settings-ClZTJDep.js","assets/Sorting-CHndc3-Y.js","assets/Stats-Bl9m1ueY.js","assets/Vault-Df5dCYlL.js","assets/Workshop-Bkp0z1nT.js","assets/Worlds-77YjqFz4.js","assets/charts-CWYJTXS7.js","assets/cloud-mHQifm_k.js","assets/common-DXjXw6jq.js","assets/config-BHoYwc_3.js","assets/dist-BLm7Vzq0.js","assets/index--0cjpXWc.js","assets/index-BGEQ418L.css","assets/online-D0jyXZy2.js","assets/react-BX9uPkIH.js","assets/rolldown-runtime-DRW34idl.js","assets/sfx-P2joyCiT.js","assets/store-DrFSbv8_.js","assets/three-Bd6hcXfO.js","assets/world-abyss-ZVstJraA.js","assets/world-brass-D7Zuztxu.js","assets/world-cloud-DsyXBp-5.js","assets/world-core-rO-O01W9.js","assets/world-ember-Cbem7H2Y.js","assets/world-engine-CG41KrEh.js","assets/world-frost-B6XlK3Pa.js","assets/world-mercury-D3OzdlxW.js","assets/world-ruins-CP41y8aA.js","assets/world-stardust-CEwvce1x.js","assets/world-storm-CYMJdrXb.js","assets/xcommon-CwfvAXra.js","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest","maskable-512.png"];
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
