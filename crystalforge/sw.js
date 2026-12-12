// Crystal Forge service worker. Scope is /orgchem/crystalforge/, separate from the other sites.
// The build fills in PRECACHE with every file of the game, so it all works offline from the first launch,
// and names the cache after the build so each update replaces the old files in one go.
const CACHE = "cf-606cde199b";
const PRECACHE = ["./","apple-touch-icon.png","assets/App-B5bsfw_z.js","assets/Cloud-RF7kFB5p.js","assets/Codex-CDkvEPB1.js","assets/Friends-Cbw_-_jn.js","assets/Gallery-3_tdIIY0.js","assets/Glossary-DBUgxAV-.js","assets/Goals-BIOlllZV.js","assets/Inspector-CPlKJF5d.js","assets/Lab-P7eI_PZS.js","assets/Market-BjyhiigD.js","assets/Mine-7RspmckO.js","assets/Museum-Dql6zBuF.js","assets/PageHead-Ww4bSXr8.js","assets/Profile-DBDUxWox.js","assets/Quests-D_Y4anKH.js","assets/Settings-C5Dnn0xf.js","assets/Sorting-BKyDmBtf.js","assets/Stats-D8rqSj3p.js","assets/Vault-B3Y8VZIf.js","assets/Workshop-DFkfBof1.js","assets/Worlds-D_QT2sFa.js","assets/cloud-BsSkFGwN.js","assets/common-yci2KN97.js","assets/dist-BLm7Vzq0.js","assets/index-D0RTbEKa.js","assets/index-DTncI_zP.css","assets/online-BcllTwBd.js","assets/react-BX9uPkIH.js","assets/rolldown-runtime-DRW34idl.js","assets/sfx-8elhMHVY.js","assets/three-Bd6hcXfO.js","assets/world-abyss-ZVstJraA.js","assets/world-brass-D7Zuztxu.js","assets/world-cloud-DsyXBp-5.js","assets/world-core-rO-O01W9.js","assets/world-ember-Cbem7H2Y.js","assets/world-engine-CG41KrEh.js","assets/world-frost-B6XlK3Pa.js","assets/world-mercury-D3OzdlxW.js","assets/world-ruins-CP41y8aA.js","assets/world-stardust-CEwvce1x.js","assets/world-storm-CYMJdrXb.js","assets/xcommon-DWFfe0Ce.js","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest","maskable-512.png"];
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
