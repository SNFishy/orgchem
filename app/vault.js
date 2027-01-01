// OrgChem web: the vault as a website. Files come from the published copy (v/), with your saved files layered on top.
(function () {
  "use strict";
  const Store = window.OCStore;
  const V = {
    man: null, files: [], set: new Set(), hash: {}, size: {}, fm: {}, md: [], byBase: new Map(), byName: new Map(), folders: new Set(),
    cache: new Map(), tfiles: new Map(),
  };
  const encPath = p => p.split("/").map(encodeURIComponent).join("/");
  V.url = p => "v/" + encPath(p) + (V.hash[p] ? "?h=" + V.hash[p] : "");

  // ---- a cache on this device for the site's file list and, in the desktop app, for the files themselves. (The desktop
  // app serves pages from app://, where there is no service worker, so without this every file is downloaded every time.)
  const DESKTOP = location.protocol === "app:";
  const disk = (() => {
    let opening = null;
    const open = () => opening || (opening = new Promise(res => {
      try {
        const r = indexedDB.open("site-cache:" + location.pathname.replace(/index\.html$/, ""), 1);
        r.onupgradeneeded = () => { for (const s of ["list", "files"]) r.result.createObjectStore(s); };
        r.onsuccess = () => res(r.result); r.onerror = r.onblocked = () => res(null);
      } catch (e) { res(null); }
    }));
    const run = async (store, mode, fn) => { const db = await open(); if (!db) return undefined; return new Promise(res => { try { const t = db.transaction(store, mode), r = fn(t.objectStore(store)); t.oncomplete = () => res(r && r.result); t.onerror = t.onabort = () => res(undefined); } catch (e) { res(undefined); } }); };
    return {
      get: (store, k) => run(store, "readonly", s => s.get(k)),
      put: (store, k, v) => run(store, "readwrite", s => s.put(v, k)),
      keys: store => run(store, "readonly", s => s.getAllKeys()),
      drop: (store, ks) => run(store, "readwrite", s => { for (const k of ks) s.delete(k); }),
    };
  })();
  const BUILD = ((document.currentScript && document.currentScript.src) || "").split("?")[1] || "";
  const use = m => {
    V.man = m; V.files = m.files; V.hash = {}; V.size = {};
    m.files.forEach((f, i) => { V.hash[f] = m.h[i]; if (m.s) V.size[f] = m.s[i]; });
    V.fm = m.fm || {};
    V.reindex();
  };
  const download = async () => {
    const r = await fetch("v/_manifest.json", { cache: "no-cache" }).catch(() => null) || (window.caches && await caches.match("v/_manifest.json"));
    if (!r || !r.ok) throw new Error("Could not load the site's file list");
    return r.json();
  };
  const keepList = m => { disk.put("list", "manifest", { build: BUILD, m }); if (DESKTOP) prune(); };
  const prune = async () => { const ks = await disk.keys("files") || []; const old = ks.filter(k => { const i = k.lastIndexOf("?"); return V.hash[k.slice(0, i)] !== k.slice(i + 1); }); if (old.length) disk.drop("files", old); };
  // The list kept from last time opens the app at once when it belongs to this version of the site. The live list is still
  // checked in the background, and takes over quietly if the notes have changed.
  const kept = disk.get("list", "manifest");
  V.load = async () => {
    const k = await kept;
    if (!(k && k.m && k.m.files && BUILD && k.build === BUILD)) { const m = await download().catch(e => { if (k && k.m) return k.m; throw e; }); use(m); keepList(m); return; }
    use(k.m);
    setTimeout(async () => {
      let m; try { m = await download(); } catch (e) { return; }
      const old = V.hash, now = new Map(m.files.map((f, i) => [f, m.h[i]]));
      if (m.files.length === V.files.length && m.files.every(f => old[f] === now.get(f))) return;
      for (const p of [...V.cache.keys()]) if (old[p] !== now.get(p)) V.cache.delete(p);
      use(m); keepList(m);
    }, 2500);
  };
  let links = new Map(); // answers V.resolve has already worked out
  const index = f => {
    const cut = f.lastIndexOf("/"), name = f.slice(cut + 1);
    for (let i = cut; i > 0; i = f.lastIndexOf("/", i - 1)) { const d = f.slice(0, i); if (V.folders.has(d)) break; V.folders.add(d); }
    const lname = name.toLowerCase(), a = V.byName.get(lname);
    if (a) a.push(f); else V.byName.set(lname, [f]);
    if (f.endsWith(".md")) {
      V.md.push(f);
      const b = lname.slice(0, -3), c = V.byBase.get(b);
      if (c) c.push(f); else V.byBase.set(b, [f]);
    }
  };
  const nearest = (a, b) => a.split("/").length - b.split("/").length || a.length - b.length;
  // The app is organic only. Pages from the old Inorganic, Physical, Analytical and Biochemistry sections are gone; anything
  // saved on them stays in storage but is not listed, so its flashcards don't come up for review.
  V.retired = p => /^(1[0-3] )?(Inorganic|Physical|Analytical|Biochemistry)(\.md$|\/)/.test(p);
  V.version = 0;
  V.reindex = () => {
    const files = new Set(V.files);
    for (const [p, rec] of Store.mem.files) if (rec && !rec.del && !V.retired(p)) files.add(p);
    V.set = files; links = new Map(); V.version++;
    V.byBase.clear(); V.byName.clear(); V.folders.clear(); V.md = [];
    for (const f of files) index(f);
    for (const arr of V.byBase.values()) if (arr.length > 1) arr.sort(nearest);
    for (const arr of V.byName.values()) if (arr.length > 1) arr.sort(nearest);
  };
  // one new file (a results file, say): add it to the index instead of rebuilding the index of the whole vault
  const addFile = p => {
    V.set.add(p); index(p); links = new Map(); V.version++;
    const n = p.split("/").pop().toLowerCase(); V.byName.get(n).sort(nearest); if (p.endsWith(".md")) V.byBase.get(n.slice(0, -3)).sort(nearest);
  };
  V.exists = p => V.set.has(p) || V.folders.has(p.replace(/\/$/, ""));
  V.isFolder = p => V.folders.has(p.replace(/\/$/, ""));

  // ---- link resolution (Obsidian rules: path, or the shortest file with that name)
  V.resolve = (link, from) => {
    if (!link) return null;
    const key = link + "\n" + (from ? from.slice(0, from.lastIndexOf("/") + 1) : "");
    let r = links.get(key);
    if (r === undefined) links.set(key, r = find(link, from));
    return r;
  };
  const find = (link, from) => {
    let l = link.trim().replace(/\\/g, "");
    try { l = decodeURIComponent(l); } catch (e) {}
    if (l.startsWith("/")) l = l.slice(1);
    const dir = from ? from.split("/").slice(0, -1).join("/") : "";
    const tryP = p => V.set.has(p) ? p : null;
    const hasExt = /\.[A-Za-z0-9]{1,5}$/.test(l) && !/\.md$/i.test(l) ? true : false;
    if (l.includes("/")) {
      const c = [l, l + ".md", dir ? dir + "/" + l : null, dir ? dir + "/" + l + ".md" : null].filter(Boolean);
      for (const x of c) if (tryP(x)) return x;
      // a partial path: match the end
      const want = "/" + l.toLowerCase(), want2 = want + ".md";
      for (const f of V.set) { const lf = "/" + f.toLowerCase(); if (lf.endsWith(want) || lf.endsWith(want2)) return f; }
      return null;
    }
    const lower = l.toLowerCase();
    let cands = !hasExt ? (V.byBase.get(lower.replace(/\.md$/, "")) || []) : [];
    if (!cands.length) cands = V.byName.get(lower) || [];
    if (!cands.length) return null;
    if (cands.length > 1 && dir) { const same = cands.find(c => c.startsWith(dir + "/") && c.split("/").length === dir.split("/").length + 1); if (same) return same; const near = cands.find(c => c.startsWith(dir + "/")); if (near) return near; }
    return cands[0];
  };

  // ---- reading
  const SR_RE = /<!--SR:[^>]*-->/g;
  const srMerge = (fresh, saved) => {
    // keep your flashcard schedules when the published card text is updated: card lines are matched by text
    const map = new Map();
    const L = saved.split("\n");
    for (let i = 0; i < L.length; i++) {
      const m = L[i].match(/<!--SR:[^>]*-->/);
      if (!m) continue;
      const bare = L[i].replace(SR_RE, "").trim();
      if (bare) map.set(bare, { sr: m[0], inline: true });
      else { // own line: the card is the block above
        let s = i - 1; const blk = []; while (s >= 0 && L[s].trim()) { blk.unshift(L[s]); s--; }
        map.set(blk.join("\n").replace(SR_RE, "").trim(), { sr: m[0], inline: false });
      }
    }
    if (!map.size) return fresh;
    const F = fresh.split("\n"), out = [];
    for (let i = 0; i < F.length; i++) {
      const line = F[i];
      const hit = map.get(line.replace(SR_RE, "").trim());
      if (hit && hit.inline && !SR_RE.test(line)) { out.push(line.replace(/\s*$/, "") + " " + hit.sr); continue; }
      SR_RE.lastIndex = 0;
      out.push(line);
      // end of a multi-line block
      if (line.trim() && (i + 1 >= F.length || !F[i + 1].trim())) {
        let s = out.length - 1; const blk = []; while (s >= 0 && out[s].trim()) { blk.unshift(out[s]); s--; }
        const k = blk.join("\n").replace(SR_RE, "").trim();
        const h = map.get(k); if (h && !h.inline && !/<!--SR:/.test(line)) out.push(h.sr);
      }
    }
    return out.join("\n");
  };
  const saved = async (p, net) => {
    const key = p + "?" + V.hash[p], hit = await disk.get("files", key);
    if (hit !== undefined) return hit;
    const t = await net(); disk.put("files", key, t); return t;
  };
  // fetch files that are about to be needed, so they are ready (or on their way) when a page asks for them
  V.prefetch = ps => { for (const p of ps) if (V.hash[p] && !V.cache.has(p) && !Store.getFile(p)) V.fetchText(p).catch(() => {}); };
  V.reads = null; // while a page is opening: the published files it reads
  V.fetchText = async p => {
    if (V.cache.has(p)) return V.cache.get(p);
    const net = () => fetch(V.url(p)).then(r => { if (!r.ok) throw new Error(`${p}: ${r.status}`); return r.text(); });
    const pr = (DESKTOP && V.hash[p] ? saved(p, net) : net())
      .then(t => /\.(md|js)$/.test(p) ? t.replace(/the Spaced Repetition plugin/g, "flashcard review (▶ Review this deck)") : t);
    V.cache.set(p, pr);
    pr.catch(() => V.cache.delete(p));
    return pr;
  };
  V.read = async p => {
    const o = Store.getFile(p);
    if (o) {
      if (o.base && V.hash[p] && o.base !== V.hash[p] && p.endsWith(".md")) {
        // the published note changed since you saved it: take the new text and keep your schedules
        try { const fresh = await V.fetchText(p); const merged = srMerge(fresh, o.text); await Store.putFile(p, merged, { base: V.hash[p] }); return merged; } catch (e) {}
      }
      return o.text;
    }
    if (!V.hash[p]) throw new Error("File not found: " + p);
    if (V.reads) V.reads.add(p);
    return V.fetchText(p);
  };
  V.write = async (p, text) => {
    const isNew = !V.set.has(p);
    await Store.putFile(p, String(text), V.hash[p] ? { base: V.hash[p] } : {});
    if (isNew) addFile(p);
  };
  V.srMerge = srMerge;

  // ---- resource URLs (images, models)
  V.resUrl = p => {
    if (!p) return "";
    const o = Store.getFile(p);
    if (o) { const ext = p.split(".").pop().toLowerCase(); if (ext === "svg") return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(o.text); }
    return V.url(p);
  };

  // ---- Obsidian-style file objects
  V.tfile = p => {
    if (V.tfiles.has(p)) return V.tfiles.get(p);
    const name = p.split("/").pop(), dot = name.lastIndexOf(".");
    const parentPath = p.split("/").slice(0, -1).join("/");
    const f = { path: p, name, basename: dot > 0 ? name.slice(0, dot) : name, extension: dot > 0 ? name.slice(dot + 1) : "", vault: null,
      stat: { mtime: Date.now(), ctime: Date.now(), size: V.size[p] || 0 } };
    Object.defineProperty(f, "parent", { get: () => V.tfolder(parentPath) });
    V.tfiles.set(p, f);
    return f;
  };
  V.tfolder = p => {
    const k = "dir:" + p;
    if (V.tfiles.has(k)) return V.tfiles.get(k);
    const f = { path: p || "/", name: p.split("/").pop() || "", isRoot: () => !p };
    Object.defineProperty(f, "children", { get: () => [...V.set].filter(x => x.split("/").slice(0, -1).join("/") === p).map(V.tfile) });
    Object.defineProperty(f, "parent", { get: () => p ? V.tfolder(p.split("/").slice(0, -1).join("/")) : null });
    V.tfiles.set(k, f);
    return f;
  };
  V.frontmatter = p => {
    const o = Store.getFile(p);
    if (o && p.endsWith(".md")) return V.parseFM(o.text) || {};
    return V.fm[p] || {};
  };
  V.parseFM = text => {
    if (!text.startsWith("---\n")) return null;
    const end = text.indexOf("\n---", 4); if (end < 0) return null;
    const out = {};
    for (const line of text.slice(4, end).split("\n")) {
      const m = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/); if (!m) continue;
      let v = m[2].trim(), val;
      if (v === "True" || v === "true") val = true; else if (v === "False" || v === "false") val = false; else if (v === "") val = null;
      else { try { val = JSON.parse(v); } catch (e) { val = v.replace(/^"|"$/g, ""); } }
      out[m[1]] = val;
    }
    return out;
  };
  window.OCVault = V;
})();
