// Shared helpers for the Explore pages.  await dv.view("_Scripts/exlib")  then window.ocEx:
//   ocEx.data()            -> _Data/explore.json (cached)
//   ocEx.esc(s)            -> HTML-escaped text
//   ocEx.open(link, e)     -> open a note (ctrl/cmd-click = new tab)
//   ocEx.ch(n)             -> "Ch. n" link html (opens that chapter's simple notes)
//   ocEx.wire(el)          -> makes every [data-l] inside el open its note
//   ocEx.day()             -> whole days since 1 Jan 2025 (local), for "of the day" picks
//   ocEx.stage(el, h)      -> one reusable 3D viewer: returns {show(sdfPath, opts)}
(() => {
  if (window.ocEx && window.ocEx.v === 2) return;
  const X = window.ocEx = { v: 2 };
  X.esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  X.data = async () => { if (!X._d) X._d = JSON.parse(await app.vault.adapter.read("_Data/explore.json")); return X._d; };
  // Opens a note by exact path (never creates a new, empty note). "path#Heading" scrolls to that heading.
  X.open = async (l, e) => {
    const k = l.indexOf("#"), path = k < 0 ? l : l.slice(0, k), sub = k < 0 ? "" : l.slice(k + 1);
    let f = app.vault.getAbstractFileByPath(path.endsWith(".md") ? path : path + ".md");
    if (!f) f = app.metadataCache.getFirstLinkpathDest(path, "");
    if (!f) { try { new (require("obsidian").Notice)("Could not find " + path); } catch (err) {} return; }
    const leaf = app.workspace.getLeaf(e && (e.ctrlKey || e.metaKey) ? "tab" : false);
    await leaf.openFile(f, sub ? { eState: { subpath: "#" + sub } } : {});
  };
  X.chPage = n => `${String(n).padStart(2, "0")} Simple Notes`;
  X.ch = (n, lab) => n ? `<a class="ex-ch" data-l="${X.chPage(n)}">${lab || "Ch. " + n}</a>` : "";
  X.wire = el => el.querySelectorAll("[data-l]").forEach(a => { if (a.__w) return; a.__w = 1; a.onclick = e => { e.preventDefault(); e.stopPropagation(); X.open(a.dataset.l, e); }; });
  X.day = () => { const d = new Date(); return Math.floor((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(2025, 0, 1)) / 864e5); };
  X.stage = (el, h = 320) => {
    el.innerHTML = ""; const box = document.createElement("div"); box.className = "ex-stage"; box.style.height = h + "px"; el.appendChild(box);
    const hint = document.createElement("div"); hint.className = "m3-mini-hint"; hint.textContent = "drag to turn · scroll to zoom";
    let v = null, cur = null, spin = false;
    return {
      async show(path, o = {}) {
        try {
          if (!v) { v = await window.ocM3.viewer(box); box.appendChild(hint); }
          cur = path; await window.ocM3.show(v, await window.ocM3.sdf(path), Object.assign({ style: "ball", z: 1.0 }, o));
          if (o.spin !== undefined) { spin = o.spin; v.spin(spin ? "y" : false); }
          return v;
        } catch (e) { box.textContent = "3D viewer could not start: " + e.message; }
      },
      viewer: () => v, box,
    };
  };
})();
