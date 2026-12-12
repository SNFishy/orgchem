// Crystal Forge service worker. Scope is /orgchem/crystalforge/, separate from the other sites.
// The build fills in PRECACHE with every file of the game, so it all works offline from the first launch,
// and names the cache after the build so each update replaces the old files in one go.
const CACHE = "cf-56a4808a36";
const PRECACHE = ["./","apple-touch-icon.png","assets/App-DWSGiXs4.js","assets/Cloud-CA-pBFIt.js","assets/Codex-B2XKY-1l.js","assets/Friends-wk17ahod.js","assets/Gallery-DjNYWTaz.js","assets/Glossary-B1rctyxm.js","assets/Goals-7NEL5IrD.js","assets/Inspector-DXNTlS0N.js","assets/Lab-vdaROQoO.js","assets/Market-B2TCZ8HS.js","assets/Mine-vwcvgxFh.js","assets/Museum-BX9tILmu.js","assets/PageHead-cd90Zlte.js","assets/Profile-DoHvfy7X.js","assets/Quests-CDWMlM0j.js","assets/Settings-DYRASJZP.js","assets/Sorting-Bl-_mSEv.js","assets/Stats-Cqv0pBZT.js","assets/Vault-ck40KTQb.js","assets/Workshop-BfGbSDiW.js","assets/Worlds-Cw8OjylO.js","assets/charts-DbKU6h8t.js","assets/cloud-CUCX-VLX.js","assets/common-BxQEw_PZ.js","assets/config-uAQikdtt.js","assets/dist-BLm7Vzq0.js","assets/index-D0QQc4do.css","assets/index-F8VchZys.js","assets/online-7MRyhboe.js","assets/react-BX9uPkIH.js","assets/rolldown-runtime-DRW34idl.js","assets/sfx-CeSeDf67.js","assets/store-BITMcSBO.js","assets/three-Bd6hcXfO.js","assets/world-abyss-ZVstJraA.js","assets/world-brass-D7Zuztxu.js","assets/world-cloud-DsyXBp-5.js","assets/world-core-rO-O01W9.js","assets/world-ember-Cbem7H2Y.js","assets/world-engine-CG41KrEh.js","assets/world-frost-B6XlK3Pa.js","assets/world-mercury-D3OzdlxW.js","assets/world-ruins-CP41y8aA.js","assets/world-stardust-CEwvce1x.js","assets/world-storm-CYMJdrXb.js","assets/xcommon-CczkAHbG.js","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest","maskable-512.png"];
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
