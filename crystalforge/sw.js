// Crystal Forge service worker. Scope is /orgchem/crystalforge/, separate from the other sites.
// The build fills in PRECACHE with every file of the game, so it all works offline from the first launch,
// and names the cache after the build so each update replaces the old files in one go.
const CACHE = "cf-1cb205247c";
const PRECACHE = ["./","apple-touch-icon.png","assets/App-BXo0IeRf.js","assets/Cloud-DUdxQqZL.js","assets/Codex-DPrdoXKC.js","assets/Friends-ZXUpjpLy.js","assets/Gallery-CaiRbGVe.js","assets/Glossary-DPov0NiP.js","assets/Goals-CxETLAlM.js","assets/Inspector-Hn16P6My.js","assets/Lab-Bof7ZAbw.js","assets/Market-BAIeSZLN.js","assets/Mine-CskCSGep.js","assets/Museum-BHVCBg1z.js","assets/PageHead-BdOUZrjF.js","assets/Profile-D7cO4tlo.js","assets/Quests-BobrurFu.js","assets/Settings-B4z4y-La.js","assets/Sorting-C_aOctFv.js","assets/Stats-Bjn-IUGK.js","assets/Vault-CVldsc_m.js","assets/Workshop-Br15XlYt.js","assets/Worlds-Ch9eGw_3.js","assets/cloud-BRmdt8BH.js","assets/common-C5rskqBt.js","assets/dist-BLm7Vzq0.js","assets/index-BQZ0Bi7n.js","assets/index-CNnTjunp.css","assets/online-BAbektFX.js","assets/react-BX9uPkIH.js","assets/rolldown-runtime-DRW34idl.js","assets/sfx-BP4npBiv.js","assets/three-Bd6hcXfO.js","assets/world-abyss-ZVstJraA.js","assets/world-brass-D7Zuztxu.js","assets/world-cloud-DsyXBp-5.js","assets/world-core-rO-O01W9.js","assets/world-ember-Cbem7H2Y.js","assets/world-engine-CG41KrEh.js","assets/world-frost-B6XlK3Pa.js","assets/world-mercury-D3OzdlxW.js","assets/world-ruins-CP41y8aA.js","assets/world-stardust-CEwvce1x.js","assets/world-storm-CYMJdrXb.js","assets/xcommon-DictOCu_.js","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest","maskable-512.png"];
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
