// OrgChem service worker: the app works offline, and every page you open is kept for offline use.
// Vault files are fetched with ?h=<content hash>, so a cached copy is always the right version.
const VER = "d6dbf06051-f4c4f56d20";
const SHELL = "oc-shell-" + VER, VAULT = "oc-v", FONTS = "oc-fonts";
const SHELL_FILES = ["./", "index.html", "manifest.webmanifest", "app/config.js", "app/base.css", "app/vault.css", "app/web.css", "app/polish.css", "app/zen.css", "app/light-auto.css", "app/shell.css", "app/store.js", "app/vault.js", "app/obsidian.js", "app/render.js", "app/main.js", "app/review.js", "app/a11y.js", "app/sync.js", "app/pages.js", "app/offline.js", "app/bounce.js", "app/bounce.css", "app/extras.js", "app/friends.js", "app/nav.js", "app/shell.js", "app/dash.js",
  "app/vendor/markdown-it.min.js", "app/vendor/katex.min.js", "app/vendor/katex.min.css", "app/vendor/mhchem.min.js", "icons/icon.svg", "icons/icon-192.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(SHELL_FILES.map(f => f.endsWith("/") || f === "index.html" ? f : f + "?" + VER).concat(["index.html"])).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("oc-shell-") && k !== SHELL).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const put = (cache, req, res) => { if (res && res.ok) { const copy = res.clone(); caches.open(cache).then(c => c.put(req, copy)).catch(() => {}); } return res; };
// look in one named cache; searching all of them is slow once a few thousand files are saved
const from = (cache, req, o) => caches.open(cache).then(c => c.match(req, o));
// the page itself: the live copy, unless the connection is slow and there is a saved one
const freshPage = req => {
  const net = fetch(req).then(r => put(SHELL, "index.html", r)), saved = () => from(SHELL, "index.html").then(h => h || caches.match("index.html"));
  return Promise.race([net.catch(() => null), new Promise(r => setTimeout(r, 600))]).then(r => r || saved().then(h => h || net));
};
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.origin === location.origin) {
    const p = u.pathname.slice(self.registration.scope.replace(location.origin, "").length);
    if (p === "v/_manifest.json") { e.respondWith(fetch(req).then(r => put(VAULT, req, r)).catch(() => caches.match(req, { ignoreSearch: true }))); return; }
    if (p.startsWith("v/")) { e.respondWith(from(VAULT, req).then(hit => hit || fetch(req).then(r => put(VAULT, req, r)))); return; }
    if (p === "" || p === "index.html") { e.respondWith(freshPage(req)); e.waitUntil(new Promise(r => setTimeout(r, 1500))); return; }
    e.respondWith(from(SHELL, req).then(hit => hit || fetch(req).then(r => put(SHELL, req, r))));
    return;
  }
  if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(from(FONTS, req).then(hit => { const net = fetch(req).then(r => put(FONTS, req, r)).catch(() => hit); return hit || net; }));
  }
});
