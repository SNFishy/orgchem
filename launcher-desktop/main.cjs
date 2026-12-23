// Revision launcher: one window with a tile for each revision app (OrgChem, Physics, AstroPhys, Maths, EngRev, Materials, CompSci).
// Clicking a tile starts that app's own desktop app if it's installed on this computer; otherwise the app's website
// opens in a window of the launcher (each app keeps its own saved storage), or in the web browser if you pick that.
// The launcher page itself is the website's launcher/ folder, served from app://launcher/: each file comes from the
// live site first, so the launcher updates without reinstalling, and the last copy (or the bundled ./app) is used offline.
const { app, BrowserWindow, Menu, ipcMain, net, protocol, shell } = require("electron");
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const LIVE = process.env.RL_LIVE || "https://snfishy.github.io/orgchem/launcher"; // RL_LIVE: for testing against a local copy
const enc = (h) => { try { return encodeURI(decodeURI(h)); } catch { return encodeURI(h); } };
const REL = (repo, tag, name) => `https://github.com/SNFishy/${repo}/releases/download/${tag}/${name}`;

/** How to find, open and download each app. `pkg` is the folder name electron-builder installs it under on Windows. */
const APPS = {
  orgchem:   { name: "OrgChem",   pkg: "orgchem-desktop",   url: "https://snfishy.github.io/orgchem/",              repo: "orgchem",              tag: "orgchem-desktop" },
  physics:   { name: "Physics",   pkg: "physics-desktop",   url: "https://snfishy.github.io/orgchem/physics/",      repo: "orgchem",              tag: "physics-desktop" },
  astrophys: { name: "AstroPhys", pkg: "astrophys-desktop", url: "https://snfishy.github.io/astrophys/",            repo: "astrophys",            tag: "astrophys-desktop" },
  maths:     { name: "Maths",     pkg: "maths-desktop",     url: "https://snfishy.github.io/maths/",                repo: "maths",                tag: "maths-desktop" },
  engrev:    { name: "EngRev",    pkg: "engrev-desktop",    url: "https://snfishy.github.io/engineering-revision/", repo: "engineering-revision", tag: "desktop" },
  materials: { name: "Materials", pkg: "materials-desktop", url: "https://snfishy.github.io/materials/",            repo: "materials",            tag: "materials-desktop" },
  compsci:   { name: "CompSci",   pkg: "compsci-desktop",   url: "https://snfishy.github.io/compsci/",              repo: "compsci",              tag: "compsci-desktop" },
};

/** Where an installed copy of the app might be, most likely first. Returns the first that exists, or null. */
function findInstalled(a) {
  const home = os.homedir();
  let spots = [];
  if (process.platform === "win32") {
    const local = process.env.LOCALAPPDATA || path.join(home, "AppData", "Local");
    const roaming = process.env.APPDATA || path.join(home, "AppData", "Roaming");
    const pf = [process.env.ProgramFiles, process.env["ProgramFiles(x86)"]].filter(Boolean);
    const menu = (root) => path.join(root, "Microsoft", "Windows", "Start Menu", "Programs");
    spots = [
      path.join(local, "Programs", a.pkg, `${a.name}.exe`),
      path.join(local, "Programs", a.name, `${a.name}.exe`),
      ...pf.flatMap((p) => [path.join(p, a.name, `${a.name}.exe`), path.join(p, a.pkg, `${a.name}.exe`)]),
      path.join(menu(roaming), `${a.name}.lnk`),
      process.env.ProgramData && path.join(menu(process.env.ProgramData), `${a.name}.lnk`),
      path.join(home, "Desktop", `${a.name}.lnk`),
    ];
  } else if (process.platform === "darwin") {
    spots = [path.join("/Applications", `${a.name}.app`), path.join(home, "Applications", `${a.name}.app`)];
  }
  return spots.find((p) => p && fs.existsSync(p)) ?? null;
}

async function launchInstalled(where) {
  if (where.endsWith(".exe")) {
    const child = spawn(where, [], { detached: true, stdio: "ignore", cwd: path.dirname(where) });
    child.on("error", () => {});
    child.unref();
    return true;
  }
  return (await shell.openPath(where)) === ""; // .lnk shortcuts and Mac .app bundles
}

/** The app's website in a launcher window; one window per app, reused if it's already open. */
const appWindows = new Map();
function openInWindow(id, hash) {
  const a = APPS[id];
  const url = a.url + "index.html" + (hash ? enc(hash) : "");
  const open = appWindows.get(id);
  if (open && !open.isDestroyed()) {
    if (hash) void open.loadURL(url);
    if (open.isMinimized()) open.restore();
    open.focus();
    return;
  }
  const win = new BrowserWindow({
    width: 1440, height: 920, minWidth: 380, minHeight: 600,
    backgroundColor: "#0f1117", title: a.name, show: false, autoHideMenuBar: true,
    icon: path.join(__dirname, "icon.png"),
    webPreferences: { contextIsolation: true, sandbox: true, partition: `persist:${id}` },
  });
  win.webContents.setUserAgent(`${win.webContents.getUserAgent()} RevisionLauncher/${app.getVersion()}`);
  // the revision sites and their sign-in stay in the window; anything else opens in the normal browser
  const stays = (u) => { try { const h = new URL(u).hostname; return h === "snfishy.github.io" || h.endsWith(".supabase.co"); } catch { return false; } };
  win.webContents.setWindowOpenHandler(({ url: u }) => { if (/^https?:/.test(u) && !stays(u)) void shell.openExternal(u); return { action: stays(u) ? "allow" : "deny" }; });
  win.webContents.on("will-navigate", (e, u) => { if (!stays(u)) { e.preventDefault(); if (/^https?:/.test(u)) void shell.openExternal(u); } });
  win.once("ready-to-show", () => win.show());
  win.on("closed", () => appWindows.delete(id));
  appWindows.set(id, win);
  void win.loadURL(url);
}

ipcMain.handle("status", () => Object.fromEntries(Object.entries(APPS).map(([id, a]) => [id, !!findInstalled(a)])));

ipcMain.handle("open", async (_e, id, hash, mode) => {
  const a = Object.hasOwn(APPS, id) ? APPS[id] : null;
  if (!a) throw new Error("Unknown app");
  hash = typeof hash === "string" && /^#[^\n]{0,200}$/.test(hash) ? hash : "";
  if (mode === "browser") { await shell.openExternal(a.url + (hash ? "index.html" + enc(hash) : "")); return "browser"; }
  if (mode !== "window") {
    const where = findInstalled(a);
    if (where && (await launchInstalled(where))) return "installed";
  }
  openInWindow(id, hash);
  return "window";
});

ipcMain.handle("download", (_e, id) => {
  const a = Object.hasOwn(APPS, id) ? APPS[id] : null;
  if (!a) return;
  const file = process.platform === "darwin" ? `${a.name}-Mac.dmg` : `${a.name}-Setup.exe`;
  void shell.openExternal(REL(a.repo, a.tag, file));
});

/* ---------- the launcher page, served live-first like the other desktop apps ---------- */
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".webmanifest": "application/manifest+json", ".ico": "image/x-icon" };
const typeOf = (f) => TYPES[path.extname(f).toLowerCase()] ?? "application/octet-stream";

async function fromLive(rel) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), rel === "/index.html" ? 4000 : 10000);
  try {
    const fresh = /\.(html|json|js|css|webmanifest)$/.test(rel) ? `?t=${Date.now()}` : "";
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

let launcher = null;
function createLauncher() {
  launcher = new BrowserWindow({
    width: 1180, height: 860, minWidth: 380, minHeight: 560,
    backgroundColor: "#0f1117", title: "Revision", show: false, autoHideMenuBar: true,
    icon: path.join(__dirname, "icon.png"),
    webPreferences: { contextIsolation: true, sandbox: true, preload: path.join(__dirname, "preload.cjs") },
  });
  launcher.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) void shell.openExternal(url); return { action: "deny" }; });
  launcher.webContents.on("will-navigate", (e, url) => { if (!url.startsWith("app://")) { e.preventDefault(); if (/^https?:/.test(url)) void shell.openExternal(url); } });
  launcher.once("ready-to-show", () => launcher.show());
  void launcher.loadURL("app://launcher/index.html");
}

if (!app.requestSingleInstanceLock()) app.quit();
app.on("second-instance", () => { if (launcher && !launcher.isDestroyed()) { if (launcher.isMinimized()) launcher.restore(); launcher.focus(); } else createLauncher(); });

app.whenReady().then(() => {
  CACHE = path.join(app.getPath("userData"), "live");
  protocol.handle("app", async (req) => {
    const { pathname } = new URL(req.url);
    let rel = decodeURIComponent(pathname);
    if (rel === "/" || rel === "") rel = "/index.html";
    const cached = inside(CACHE, rel), bundled = inside(ROOT, rel);
    if (!cached || !bundled) return new Response("Not found", { status: 404 });
    const live = await fromLive(rel);
    if (live) {
      fs.promises.mkdir(path.dirname(cached), { recursive: true }).then(() => fs.promises.writeFile(cached, live)).catch(() => {});
      return new Response(live, { headers: { "content-type": typeOf(rel), "cache-control": "no-cache" } });
    }
    for (const f of [cached, bundled]) if (fs.existsSync(f)) return net.fetch(pathToFileURL(f).toString());
    return new Response("Not found", { status: 404 });
  });
  if (process.platform !== "darwin") Menu.setApplicationMenu(null);
  createLauncher();
  app.on("activate", () => { if (!launcher || launcher.isDestroyed()) createLauncher(); });
});
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
