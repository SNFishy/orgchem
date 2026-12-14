// Physics desktop app: the same site as the website, in its own window.
// Everything is served from app://physics/, a private origin of its own, so saves (IndexedDB) stay put
// whatever happens. Each file comes from the live website first, so the app is always the latest version
// without reinstalling; every file it gets is kept on disk, and when offline the app runs from that copy
// (or, on a first launch with no internet, from the copy of the site bundled in ./app).
const { app, BrowserWindow, Menu, net, protocol, shell } = require("electron");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const LIVE = process.env.PH_LIVE || "https://snfishy.github.io/orgchem/physics"; // PH_LIVE: for testing against a local copy
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".webmanifest": "application/manifest+json", ".woff2": "font/woff2", ".ico": "image/x-icon", ".jpg": "image/jpeg", ".webp": "image/webp", ".md": "text/markdown; charset=utf-8", ".txt": "text/plain; charset=utf-8" };
const typeOf = (f) => TYPES[path.extname(f).toLowerCase()] ?? "application/octet-stream";

/** One file from the live site, with a time limit so a slow connection falls back quickly. */
async function fromLive(rel) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), rel === "/index.html" ? 4000 : 15000);
  try {
    // pages and version.json change in place, so skip any HTTP cache for them; hashed files never change
    const fresh = /\.(html|json|md|js|css|webmanifest)$/.test(rel) ? `?t=${Date.now()}` : "";
    const r = await net.fetch(LIVE + encodeURI(rel) + fresh, { signal: ctrl.signal });
    if (!r.ok) return null;
    return Buffer.from(await r.arrayBuffer());
  } catch { return null; } finally { clearTimeout(timer); }
}

protocol.registerSchemesAsPrivileged([
  { scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true } },
]);

const ROOT = path.join(__dirname, "app");
let CACHE = "";
const inside = (root, rel) => { const f = path.normalize(path.join(root, rel)); return f.startsWith(root) ? f : null; };

function createWindow() {
  const win = new BrowserWindow({
    width: 1440, height: 920, minWidth: 380, minHeight: 600,
    backgroundColor: "#0f1117", title: "Physics", show: false, autoHideMenuBar: true,
    icon: path.join(__dirname, "icon.png"),
    webPreferences: { contextIsolation: true, sandbox: true },
  });
  win.webContents.setUserAgent(`${win.webContents.getUserAgent()} PhysicsDesktop/${app.getVersion()}`);
  // links to other sites open in the normal browser
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) void shell.openExternal(url); return { action: "deny" }; });
  win.webContents.on("will-navigate", (e, url) => { if (!url.startsWith("app://")) { e.preventDefault(); void shell.openExternal(url); } });
  win.once("ready-to-show", () => win.show());
  void win.loadURL("app://physics/index.html#/00 Home");
}

app.whenReady().then(() => {
  CACHE = path.join(app.getPath("userData"), "live");
  protocol.handle("app", async (req) => {
    const { pathname } = new URL(req.url);
    let rel = decodeURIComponent(pathname);
    if (rel === "/" || rel === "") rel = "/index.html";
    const cached = inside(CACHE, rel), bundled = inside(ROOT, rel);
    if (!cached || !bundled) return new Response("Not found", { status: 404 });
    const headers = { "content-type": typeOf(rel), "cache-control": "no-cache" };
    // 1. the live website (always the latest game), saved for next time
    const live = await fromLive(rel);
    if (live) {
      fs.promises.mkdir(path.dirname(cached), { recursive: true }).then(() => fs.promises.writeFile(cached, live)).catch(() => {});
      return new Response(live, { headers });
    }
    // 2. offline: the last copy we got from the website, 3. the copy bundled with the app
    for (const f of [cached, bundled]) if (fs.existsSync(f)) return net.fetch(pathToFileURL(f).toString());
    return new Response("Not found", { status: 404 });
  });
  if (process.platform !== "darwin") Menu.setApplicationMenu(null);
  createWindow();
  app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
