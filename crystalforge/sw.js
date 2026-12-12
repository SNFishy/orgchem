// Crystal Forge service worker. Scope is /orgchem/crystalforge/, separate from the other sites.
// The build fills in PRECACHE with every file of the game, so it all works offline from the first launch,
// and names the cache after the build so each update replaces the old files in one go.
const CACHE = "cf-fdbd82c812";
const PRECACHE = ["./","apple-touch-icon.png","assets/App-CVMnHio6.js","assets/Cloud-ByvIIrjY.js","assets/Codex-DH70TIQt.js","assets/Friends-CrysoVpk.js","assets/Gallery-CHBinv8-.js","assets/Glossary-98jiubkU.js","assets/Goals-DuGKm9Cd.js","assets/Inspector-BhXS6d0y.js","assets/Lab-DFtSC37J.js","assets/Market-C0-YYmEa.js","assets/Mine-CjY0MVwo.js","assets/Museum-DdG2uO2W.js","assets/PageHead-BSQmOxRF.js","assets/Profile-Br7aCubQ.js","assets/Quests-Chz9JA97.js","assets/Settings-CsgsJdFX.js","assets/Sorting-Dc1ATKqr.js","assets/Stats-BtwvXMlL.js","assets/Vault-B3kpDyoN.js","assets/Workshop-0jw4e_9w.js","assets/Worlds-DUlKJoCV.js","assets/charts-DhdQbcoa.js","assets/cloud-CWUT8bE9.js","assets/common-Ct-reNlj.js","assets/config-CcpgvpPq.js","assets/dist-BLm7Vzq0.js","assets/index-Bjb0VGhX.js","assets/index-cfAC9jbP.css","assets/online-UqQ3PyP7.js","assets/react-BX9uPkIH.js","assets/rolldown-runtime-DRW34idl.js","assets/sfx-BnE7DR9H.js","assets/store-CN03UgOP.js","assets/three-Bd6hcXfO.js","assets/world-abyss-ZVstJraA.js","assets/world-brass-D7Zuztxu.js","assets/world-cloud-DsyXBp-5.js","assets/world-core-rO-O01W9.js","assets/world-ember-Cbem7H2Y.js","assets/world-engine-CG41KrEh.js","assets/world-frost-B6XlK3Pa.js","assets/world-mercury-D3OzdlxW.js","assets/world-ruins-CP41y8aA.js","assets/world-stardust-CEwvce1x.js","assets/world-storm-CYMJdrXb.js","assets/xcommon-C2V7c_7j.js","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest","maskable-512.png"];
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
