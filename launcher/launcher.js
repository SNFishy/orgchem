import { APPS } from "./apps.js";

const desk = window.revisionDesktop ?? null; // set by the desktop launcher's preload; null on the website
const $ = (id) => document.getElementById(id);
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem("launcher." + k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem("launcher." + k, JSON.stringify(v)); } catch {} },
};
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
let installed = {};
// a desktop launcher installed before an app was added to the list can't start it, so that app opens in the browser there
const known = (a) => !desk || !Object.keys(installed).length || a.id in installed;

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ---------- header and hero ---------- */
function tick() {
  const now = new Date();
  $("clock").textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  $("date").textContent = now.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" });
  const h = now.getHours();
  $("greeting").textContent = h < 5 ? "Burning the midnight oil." : h < 12 ? "Good morning." : h < 18 ? "Good afternoon." : "Good evening.";
}

function renderHero() {
  const last = APPS.find((a) => a.id === store.get("last", null));
  const box = $("continue");
  box.innerHTML = "";
  if (last) {
    const b = document.createElement("button");
    b.className = "btn primary";
    b.innerHTML = `Continue in ${esc(last.name)} ${ARROW}`;
    b.addEventListener("click", () => open(last));
    box.append(b);
  }
  const n = Object.values(installed).filter(Boolean).length;
  $("sub").textContent = desk
    ? `${APPS.length} revision apps. ${n ? `${n} of them ${n === 1 ? "is" : "are"} installed on this computer.` : "None of the desktop apps are installed yet, so they open here."}`
    : `${APPS.length} revision apps, one place. Pick one to start.`;
}

/* ---------- the app cards ---------- */
function statusHtml(a) {
  if (!desk) return `<span class="status" title="${esc(a.url)}"><span class="dot"></span>Website</span>`;
  if (!known(a)) return `<span class="status"><span class="dot"></span>Opens in your browser · <a href="#" data-get="${a.id}">Get the app</a></span>`;
  if (installed[a.id]) return `<span class="status on"><span class="dot"></span>Desktop app installed</span>`;
  return `<span class="status"><span class="dot"></span>Opens here · <a href="#" data-get="${a.id}">Get the app</a></span>`;
}

function renderCards() {
  const grid = $("grid");
  grid.innerHTML = APPS.map((a, i) => `
    <article class="card" tabindex="0" data-id="${a.id}" style="--a:${a.accent}" aria-label="Open ${esc(a.name)}">
      <kbd class="key">${i + 1}</kbd>
      <div class="head">
        <div class="icon"><svg viewBox="0 0 64 64" aria-hidden="true">${a.icon}</svg></div>
        <div><h2>${esc(a.name)}</h2><div class="subject">${esc(a.subject)}</div></div>
      </div>
      <p class="blurb">${esc(a.blurb)}</p>
      <div class="links">${a.links.map(([label, hash]) => `<button class="chip" data-hash="${esc(hash)}">${esc(label)}</button>`).join("")}</div>
      <div class="foot-row">${statusHtml(a)}<button class="open">Open ${ARROW}</button></div>
    </article>`).join("");
}

$("grid").addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;
  const app = APPS.find((a) => a.id === card.dataset.id);
  const get = e.target.closest("[data-get]");
  if (get && !known(app)) { e.preventDefault(); window.open(app.download, "_blank", "noopener"); return; }
  if (get) { e.preventDefault(); desk.download(app.id); toast(`Downloading the ${app.name} installer…`); return; }
  const chip = e.target.closest(".chip");
  open(app, chip ? chip.dataset.hash : "", card);
});
$("grid").addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("card")) { e.preventDefault(); e.target.click(); }
});
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || /input|textarea/i.test(e.target.tagName)) return;
  const n = Number(e.key);
  if (n >= 1 && n <= APPS.length) open(APPS[n - 1]);
});

/* ---------- opening an app ---------- */
async function open(app, hash = "", card = null) {
  store.set("last", app.id);
  renderHero();
  if (desk && known(app)) {
    card?.classList.add("busy");
    try {
      // quick links go to a page inside the app, which only a launcher window can do
      const how = await desk.open(app.id, hash, hash && store.get("mode", "auto") === "auto" ? "window" : store.get("mode", "auto"));
      toast(how === "installed" ? `Opening ${app.name}…` : how === "browser" ? `Opened ${app.name} in your browser` : `Opened ${app.name}`);
    } catch { toast(`Couldn't open ${app.name}`); }
    finally { setTimeout(() => card?.classList.remove("busy"), 800); }
    return;
  }
  const url = app.url + (hash ? "index.html" + hash.replace(/ /g, "%20") : "");
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  if (standalone || matchMedia("(pointer: coarse)").matches) location.href = url;
  else window.open(url, "_blank", "noopener");
}

/* ---------- desktop settings ---------- */
function renderMode() {
  const mode = store.get("mode", "auto");
  for (const b of $("mode").querySelectorAll("button")) b.setAttribute("aria-checked", String(b.dataset.mode === mode));
}
$("mode").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-mode]");
  if (!b) return;
  store.set("mode", b.dataset.mode);
  renderMode();
});

async function refreshInstalled() {
  if (!desk) return;
  try { installed = await desk.status(); } catch { installed = {}; }
  renderCards();
  renderHero();
}

tick();
setInterval(tick, 15000);
renderCards();
renderHero();
if (desk) {
  $("settings").hidden = false;
  renderMode();
  void refreshInstalled();
  // an app installed while the launcher is open shows up when you come back to it
  window.addEventListener("focus", refreshInstalled);
}
