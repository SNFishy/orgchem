// Crystal Forge service worker. Scope is /orgchem/crystalforge/, separate from the other sites.
// The build fills in PRECACHE with every file of the game, so it all works offline from the first launch,
// and names the cache after the build so each update replaces the old files in one go.
const CACHE = "cf-6edef80c83";
const PRECACHE = ["./","apple-touch-icon.png","assets/App-xzqJxF1R.js","assets/Cloud-CXCBEm4_.js","assets/Codex-C2I6p_hA.js","assets/Friends--8qj3hVD.js","assets/Gallery-DWv2I6M5.js","assets/Glossary-BBAuxeyf.js","assets/Goals-BcukbWai.js","assets/Inspector-CwAe_7Fv.js","assets/Lab-CqLTdKu2.js","assets/Market-BZqwudv7.js","assets/Mine-DGYv94lZ.js","assets/Museum-Pp7wxjMx.js","assets/PageHead-Cd74i_OX.js","assets/Profile-C5MjxQQ3.js","assets/Quests-Cby3WIBi.js","assets/Settings-D40skgyb.js","assets/Sorting-Cx9R18AR.js","assets/Stats-CFXOXR9w.js","assets/Vault-A_LzTpEf.js","assets/Workshop-weAMcweb.js","assets/Worlds-DBFKVa8V.js","assets/cloud-Dc_r6W0A.js","assets/common-Cw_crI-n.js","assets/dist-BLm7Vzq0.js","assets/index-BEXfUphY.js","assets/index-CM97M8tG.css","assets/online-G8-RwH7H.js","assets/react-BX9uPkIH.js","assets/rolldown-runtime-DRW34idl.js","assets/sfx-B--4ZNmz.js","assets/three-Bd6hcXfO.js","assets/world-abyss-ZVstJraA.js","assets/world-brass-D7Zuztxu.js","assets/world-cloud-DsyXBp-5.js","assets/world-core-rO-O01W9.js","assets/world-ember-Cbem7H2Y.js","assets/world-engine-CG41KrEh.js","assets/world-frost-B6XlK3Pa.js","assets/world-mercury-D3OzdlxW.js","assets/world-ruins-CP41y8aA.js","assets/world-stardust-CEwvce1x.js","assets/world-storm-CYMJdrXb.js","assets/xcommon-w27Kh-VY.js","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest","maskable-512.png"];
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
