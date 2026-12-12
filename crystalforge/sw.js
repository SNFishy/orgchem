// Crystal Forge service worker. Scope is /orgchem/crystalforge/, separate from the other sites.
// The build fills in PRECACHE with every file of the game, so it all works offline from the first launch,
// and names the cache after the build so each update replaces the old files in one go.
const CACHE = "cf-308a550296";
const PRECACHE = ["./","apple-touch-icon.png","assets/App-CBPkXc7E.js","assets/Cloud-CCU2zAUf.js","assets/Codex-jdDx1SVI.js","assets/Friends-B6bwD-AJ.js","assets/Gallery-lOx6kpE8.js","assets/Glossary-4LNegq3x.js","assets/Goals-DwdXTaej.js","assets/Inspector-DxUXjp9w.js","assets/Lab-BcQA_pHD.js","assets/Market-DMS3YjNu.js","assets/Mine-U0cpjcuf.js","assets/Museum-od1ENDAk.js","assets/PageHead-BbulioMc.js","assets/Profile-26ZeiGz5.js","assets/Quests-DTp6D522.js","assets/Settings-DZ6hRABL.js","assets/Sorting-DPm_zFef.js","assets/Stats-BuQ3A9Y8.js","assets/Vault-B_JmzUqE.js","assets/Workshop-DHOrGkie.js","assets/Worlds-CsNcpWWN.js","assets/cloud-Pi8H4Pgk.js","assets/common-DASET6ot.js","assets/dist-BLm7Vzq0.js","assets/index-CceQ4OB6.js","assets/index-DLagiYI5.css","assets/online-BJKm78Wp.js","assets/react-BX9uPkIH.js","assets/rolldown-runtime-DRW34idl.js","assets/sfx-CD1wFW2s.js","assets/three-Bd6hcXfO.js","assets/world-abyss-ZVstJraA.js","assets/world-brass-D7Zuztxu.js","assets/world-cloud-DsyXBp-5.js","assets/world-core-rO-O01W9.js","assets/world-ember-Cbem7H2Y.js","assets/world-engine-CG41KrEh.js","assets/world-frost-B6XlK3Pa.js","assets/world-mercury-D3OzdlxW.js","assets/world-ruins-CP41y8aA.js","assets/world-stardust-CEwvce1x.js","assets/world-storm-CYMJdrXb.js","assets/xcommon-BVRfdA0-.js","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest","maskable-512.png"];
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
