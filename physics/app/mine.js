// Physics web: your own copies of the vault's files, kept on this device only.
// Lecture slides, sheets, answers and past papers are UCL's, so the public site never carries them. You import them
// once per device from your Obsidian vault (the folder, a zip of it, or single files). They are stored in this
// browser's IndexedDB ("physics-mine") and the service worker serves them at their normal v/<path> address, so every
// link and embed in the notes just works. The same import brings in your progress (_My Data), merged with what is
// already here (nothing here is removed), and your working photos and pages (_My Work, 8 My Working).
(function () {
  "use strict";
  const Store = window.OCStore, V = window.OCVault, OC = window.OC;
  const DBN = "physics-mine", ST = "f";
  const MINE = ["results", "ticks", "mistakes", "settings", "specrag", "activity", "todo", "focus", "working", "mocks", "plan"];
  const IMG = /\.(png|jpe?g|gif|webp|heic|heif|bmp|svg)$/i;
  const TYPES = { pdf: "application/pdf", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", heic: "image/heic", heif: "image/heif", bmp: "image/bmp", svg: "image/svg+xml" };
  const typeOf = p => TYPES[p.split(".").pop().toLowerCase()] || "application/octet-stream";
  let db = null;
  const M = window.PhMine = { keys: new Map(), ready: null };

  const openDB = () => new Promise(res => {
    if (!("indexedDB" in window)) return res(null);
    const r = indexedDB.open(DBN, 1);
    r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains(ST)) r.result.createObjectStore(ST); };
    r.onsuccess = () => res(r.result); r.onerror = () => res(null); r.onblocked = () => res(null);
  });
  const req = (mode, fn) => new Promise((res, rej) => {
    if (!db) return rej(new Error("This browser can't store files (private browsing?)"));
    const t = db.transaction(ST, mode), r = fn(t.objectStore(ST)); let out;
    if (r) r.onsuccess = () => { out = r.result; };
    t.oncomplete = () => res(out); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error || new Error("Storage is full"));
  });
  M.ready = (async () => {
    db = await openDB(); if (!db) return;
    // keys with sizes, without loading the files themselves
    await new Promise(res => {
      const t = db.transaction(ST, "readonly"), c = t.objectStore(ST).openCursor();
      c.onsuccess = () => { const cur = c.result; if (cur) { M.keys.set(cur.key, cur.value && cur.value.size || 0); cur.continue(); } };
      t.oncomplete = res; t.onerror = res;
    });
  })();
  M.has = p => M.keys.has(p);
  M.get = p => req("readonly", s => s.get(p));
  M.put = async (p, blob) => { await req("readwrite", s => s.put(blob, p)); M.keys.set(p, blob.size); };
  M.clearPdfs = async () => { for (const p of [...M.keys.keys()]) if (/\.pdf$/i.test(p) && !/^(_My Work|8 My Working)\//.test(p)) { await req("readwrite", s => s.delete(p)); M.keys.delete(p); } };
  M.pdfCount = () => { let n = 0, b = 0; for (const [p, s] of M.keys) if (/\.pdf$/i.test(p)) { n++; b += s; } return { n, b }; };
  const known = () => (V.man && V.man.pdfs) || [];

  // ---- the vault index also lists the PDFs (so links resolve) and your imported files
  const reindex = V.reindex;
  V.reindex = () => {
    const keep = V.files;
    V.files = keep.concat(known(), [...M.keys.keys()].filter(p => !keep.includes(p)));
    try { reindex(); } finally { V.files = keep; }
  };
  // ---- pictures and other binary files the vault's tools save (working photos): kept here, shown from memory
  // (blob addresses), so they work in the desktop app and offline too
  M.urls = new Map();
  const urlFor = (p, blob) => { const old = M.urls.get(p); if (old) URL.revokeObjectURL(old); const u = URL.createObjectURL(blob); M.urls.set(p, u); return u; };
  const saveBin = async (p, data) => {
    p = String(p).replace(/^\/+/, "");
    const blob = data instanceof Blob ? data : new Blob([data], { type: typeOf(p) });
    await M.put(p, blob.type ? blob : new Blob([blob], { type: typeOf(p) }));
    if (IMG.test(p)) urlFor(p, blob);
    V.reindex(); V.cache && V.cache.clear();
  };
  const vlt = window.app && window.app.vault;
  if (vlt) {
    vlt.createBinary = async (p, data) => { await saveBin(p, data); return V.tfile(String(p).replace(/^\/+/, "")); };
    vlt.modifyBinary = async (f, data) => saveBin(typeof f === "string" ? f : f.path, data);
    const ad = vlt.adapter, rb = ad.readBinary, rm = ad.remove, gr = ad.getResourcePath;
    ad.writeBinary = async (p, data) => saveBin(p, data);
    ad.readBinary = async p => { p = String(p).replace(/^\/+/, ""); if (M.has(p)) return (await M.get(p)).arrayBuffer(); return rb(p); };
    ad.remove = async p => { p = String(p).replace(/^\/+/, ""); if (M.has(p)) { await req("readwrite", s => s.delete(p)); M.keys.delete(p); const u = M.urls.get(p); if (u) { URL.revokeObjectURL(u); M.urls.delete(p); } V.reindex(); return; } return rm(p); };
    // moving a file (the working page "removes" a photo by moving it to _Backups/_removed-photos)
    const rn = ad.rename;
    ad.rename = async (from, to) => {
      from = String(from).replace(/^\/+/, ""); to = String(to).replace(/^\/+/, "");
      if (M.has(from)) { const b = await M.get(from); await M.put(to, b); await req("readwrite", s => s.delete(from)); M.keys.delete(from); const u = M.urls.get(from); if (u) { M.urls.delete(from); if (IMG.test(to)) M.urls.set(to, u); } V.reindex(); return; }
      const f = Store.getFile(from); if (f) { await Store.putFile(to, f.text); await Store.putFile(from, "", { del: true }); V.reindex(); return; }
      if (rn) return rn(from, to);
      throw new Error("Can't move " + from);
    };
    if (!vlt.rename) vlt.rename = async (f, to) => ad.rename(typeof f === "string" ? f : f.path, to);
    const res = p => { p = String(p || "").replace(/^\/+/, ""); return M.urls.get(p) || null; };
    ad.getResourcePath = p => res(p) || gr(p);
    const vr = vlt.getResourcePath; vlt.getResourcePath = f => res(typeof f === "string" ? f : f && f.path) || vr(f);
    const ru = V.resUrl; V.resUrl = p => res(p) || ru(p);
  }
  // load the photos you already have into memory addresses (PDFs are opened on demand instead)
  M.photos = M.ready.then(async () => { for (const p of M.keys.keys()) if (IMG.test(p) && !M.urls.has(p)) { try { const b = await M.get(p); if (b) urlFor(p, b); } catch (e) {} } });

  M.photos.then(() => { try { V.reindex(); V.cache && V.cache.clear(); OC.rerender && OC.rerender(); } catch (e) {} });

  // ---- opening a file: from this device, or a pointer to the import
  const isPhone = () => window.matchMedia("(max-width: 700px)").matches || /iPhone|iPod/.test(navigator.userAgent);
  const sw = () => !!(navigator.serviceWorker && navigator.serviceWorker.controller);
  M.missing = p => { new Notice(`📄 ${p.split("/").pop()} isn't on this device yet. Settings → "Slides, sheets and papers" imports them from your Obsidian vault.`, 7000); };
  M.open = async p => {
    if (!M.has(p)) { if (/\.pdf$/i.test(p) || known().includes(p)) return M.missing(p); return window.open(V.url(p), "_blank", "noopener"); }
    if (/\.pdf$/i.test(p) || IMG.test(p)) return M.view(p);
    if (sw()) return window.open(V.url(p), "_blank", "noopener");
    const b = await M.get(p), a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = p.split("/").pop(); a.click();
  };

  // ---- the PDF viewer: pdf.js draws the pages inside the app (no browser plugin, no new window), so it works the
  // same in the Windows/Mac app, on iPhone and in any browser
  const ver = (() => { const sc = [...document.scripts].find(x => /app\/mine\.js/.test(x.src)); return sc ? sc.src.split("?")[1] || "" : ""; })();
  const asset = f => new URL("app/vendor/pdfjs/" + f + (ver ? "?" + ver : ""), location.href).href;
  let lib = null;
  const pdfjs = () => lib || (lib = import(asset("pdf.min.js")).then(m => { m.GlobalWorkerOptions.workerSrc = asset("pdf.worker.min.js"); return m; }).catch(e => { lib = null; throw e; }));
  const docs = new Map(); // path -> loading task promise (kept while the page is open)
  const loadDoc = async p => {
    if (docs.has(p)) return docs.get(p);
    const pr = (async () => { const P = await pdfjs(); const data = new Uint8Array(await (await M.get(p)).arrayBuffer()); return P.getDocument({ data, standardFontDataUrl: new URL("app/vendor/pdfjs/standard_fonts/", location.href).href, isEvalSupported: false }).promise; })();
    docs.set(p, pr); pr.catch(() => docs.delete(p));
    if (docs.size > 3) { const [k, v] = docs.entries().next().value; docs.delete(k); v.then(d => d.destroy()).catch(() => {}); }
    return pr;
  };
  // draws every page of a PDF into host, a scrolling box; pages render as they come into view
  M.renderPdf = async (p, host, o) => {
    o = o || {};
    host.classList.add("ph-pv-pages");
    host.innerHTML = `<div class="ph-pv-wait">Opening…</div>`;
    let doc; try { doc = await loadDoc(p); } catch (e) { host.innerHTML = `<div class="ph-pv-wait">This PDF couldn't be opened (${esc(e && e.message || e)}).</div>`; return null; }
    host.innerHTML = "";
    const st = { zoom: 1, doc, pages: [], host };
    const first = await doc.getPage(1), base = first.getViewport({ scale: 1 });
    const io = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) draw(e.target); }, { root: host, rootMargin: "800px 0px" });
    const width = () => Math.max(200, Math.min(host.clientWidth - 16, o.maxWidth || 1100));
    const layout = () => { const w = width() * st.zoom; for (const d of st.pages) { const r = d._r || base.height / base.width; d.style.width = w + "px"; d.style.height = Math.round(w * r) + "px"; if (d._w !== w) { d._w = w; d._done = false; if (d._near) draw(d); } } };
    const draw = async d => {
      d._near = true; if (d._done || d._busy) return; d._busy = true;
      try {
        const pg = await doc.getPage(d._n), v1 = pg.getViewport({ scale: 1 }); d._r = v1.height / v1.width;
        const w = d._w || width(), scale = w / v1.width, dpr = Math.min(window.devicePixelRatio || 1, 2);
        const vp = pg.getViewport({ scale: scale * dpr });
        const c = document.createElement("canvas"); c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
        await pg.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
        d.style.height = Math.round(w * d._r) + "px"; d.replaceChildren(c); d._done = d._w === w || !d._w;
      } catch (e) { d.textContent = "Page " + d._n + " couldn't be drawn."; } finally { d._busy = false; }
    };
    for (let n = 1; n <= doc.numPages; n++) { const d = document.createElement("div"); d.className = "ph-pv-page"; d._n = n; d.dataset.n = n; host.appendChild(d); st.pages.push(d); io.observe(d); }
    layout();
    st.setZoom = z => { const top = host.scrollTop / Math.max(1, host.scrollHeight); st.zoom = Math.min(4, Math.max(.4, z)); layout(); host.scrollTop = top * host.scrollHeight; };
    st.current = () => { const y = host.scrollTop + host.clientHeight / 3; let n = 1; for (const d of st.pages) { if (d.offsetTop <= y) n = d._n; else break; } return n; };
    st.relayout = layout;
    return st;
  };
  M.view = async p => {
    const old = document.querySelector(".ph-pv"); if (old) old.remove();
    const name = p.split("/").pop().replace(/\.[^.]+$/, "");
    const ov = document.createElement("div"); ov.className = "ph-pv";
    ov.innerHTML = `<div class="ph-pv-bar"><button class="ph-pv-x" title="Close (Esc)">✕</button><b title="${esc(name)}">${esc(name)}</b><span class="ph-pv-n"></span><span class="ph-pv-tools"><button data-z="-" title="Zoom out">−</button><button data-z="0" title="Fit width">Fit</button><button data-z="+" title="Zoom in">+</button><button data-dl title="Save a copy">⤓</button></span></div><div class="ph-pv-body"></div>`;
    document.body.appendChild(ov); document.body.classList.add("ph-pv-open");
    const body = ov.querySelector(".ph-pv-body"), num = ov.querySelector(".ph-pv-n");
    const close = () => { ov.remove(); document.body.classList.remove("ph-pv-open"); document.removeEventListener("keydown", key, true); window.removeEventListener("resize", rs); window.removeEventListener("hashchange", close); };
    const key = e => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); } else if (st && (e.key === "+" || e.key === "=")) st.setZoom(st.zoom * 1.2); else if (st && e.key === "-") st.setZoom(st.zoom / 1.2); };
    let st = null;
    const rs = () => st && st.relayout();
    document.addEventListener("keydown", key, true); window.addEventListener("resize", rs); window.addEventListener("hashchange", close);
    ov.querySelector(".ph-pv-x").onclick = close;
    ov.querySelector("[data-dl]").onclick = async () => { const a = document.createElement("a"); a.href = URL.createObjectURL(await M.get(p)); a.download = p.split("/").pop(); document.body.appendChild(a); a.click(); a.remove(); };
    if (IMG.test(p)) {
      ov.querySelector(".ph-pv-tools").querySelectorAll("[data-z]").forEach(b => b.remove());
      const img = document.createElement("img"); img.className = "ph-pv-img"; img.src = URL.createObjectURL(await M.get(p)); body.appendChild(img); return;
    }
    st = await M.renderPdf(p, body);
    if (!st) return;
    const upd = () => { num.textContent = `${st.current()} / ${st.doc.numPages}`; };
    body.addEventListener("scroll", upd, { passive: true }); upd();
    ov.querySelectorAll("[data-z]").forEach(b => b.onclick = () => st.setZoom(b.dataset.z === "+" ? st.zoom * 1.25 : b.dataset.z === "-" ? st.zoom / 1.25 : 1));
  };
  const openLink = OC.openLink;
  OC.openLink = (link, from, newTab) => {
    const file = String(link).split("#")[0], p = file ? V.resolve(file, from) : null;
    if (p && !p.endsWith(".md")) return M.open(p);
    return openLink(link, from, newTab);
  };
  const openPath = OC.openPath;
  OC.openPath = (path, o) => (path && !/\.md$/i.test(path) && V.set.has(path)) ? M.open(path) : openPath(path, o);
  window.addEventListener("click", e => {
    if (e.button !== 0 || e.ctrlKey || e.metaKey) return;
    const a = e.target.closest && e.target.closest("a.oc-filelink"); if (!a) return;
    const p = V.resolve((a.getAttribute("data-href") || "").split("#")[0].split("|")[0], OC.current || "");
    if (!p) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); M.open(p);
  }, true);

  // ---- PDF embeds in notes (the Slides pages): the PDF itself when it's here, otherwise a pointer to the import
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fill = async el => {
    el.classList.add("is-done");
    const p = el.dataset.p, name = p.split("/").pop().replace(/\.pdf$/i, "");
    await M.ready;
    if (!M.has(p)) {
      el.innerHTML = `<div class="ph-pdf-miss"><b>📄 ${esc(name)}</b><span>Not on this device yet. Slides and papers are UCL's, so they aren't online: import them once from your Obsidian vault.</span><a class="oc-btn" href="#!settings">Import from vault</a></div>`;
      return;
    }
    el.innerHTML = `<div class="ph-pdf-bar"><b>📄 ${esc(name)}</b><button class="oc-btn">Open full screen</button></div>`;
    el.querySelector("button").onclick = () => M.view(p);
    if (isPhone()) return;
    const box = document.createElement("div"); box.className = "ph-pdf-frame"; el.appendChild(box);
    await M.renderPdf(p, box, { maxWidth: 1000 });
  };
  new MutationObserver(() => { for (const el of document.querySelectorAll(".ph-pdf:not(.is-done)")) fill(el); }).observe(document.documentElement, { childList: true, subtree: true });

  // ---- importing from the vault
  const tops = () => { const s = new Set(["_My Data", "_Data", "_My Work", "8 My Working"]); for (const f of V.man ? V.man.files : []) s.add(f.split("/")[0]); for (const f of known()) s.add(f.split("/")[0]); return s; };
  // vault-relative path of a picked file, or null to skip it
  const place = (raw, T) => {
    const segs = raw.replace(/\\/g, "/").replace(/^\.?\//, "").split("/").filter(Boolean);
    if (segs.some(s => s === ".obsidian" || s === ".trash" || s === "_Backups" || s === "__MACOSX" || s.startsWith("._"))) return null;
    let i = segs.findIndex((s, k) => T.has(s) && k < segs.length - 1);
    const name = segs[segs.length - 1];
    let p = i >= 0 ? segs.slice(i).join("/") : null;
    if (/\.pdf$/i.test(name)) {
      const K = known();
      if (p && K.includes(p)) return p;
      for (let k = 0; k < segs.length; k++) { const q = segs.slice(k).join("/"); if (K.includes(q)) return q; }
      const same = K.filter(x => x.split("/").pop() === name);
      if (same.length === 1) return same[0];
      return p && !/^(_My Data|_Data)\//.test(p) ? p : "Imported/" + name;
    }
    if (/\.json$/i.test(name) && MINE.includes(name.slice(0, -5).toLowerCase())) {
      if (p && /^_Data\//.test(p) && segs.length - i === 2) return "_Data/" + name.toLowerCase();
      return "_My Data/" + name.toLowerCase();
    }
    if (p && /^(_My Work|8 My Working)\//.test(p) && (IMG.test(name) || /\.md$/i.test(name))) return p;
    if (!p && IMG.test(name)) return "_My Work/Imported/" + name;
    return null;
  };

  M.importEntries = async (entries, say) => {
    // entries: [{ path, size, lastModified, data: () => Promise<Blob> }]
    await M.ready;
    const T = tops(), jobs = [];
    for (const e of entries) { const p = place(e.path, T); if (p) jobs.push(Object.assign({ to: p }, e)); }
    const hasMy = new Set(jobs.filter(j => j.to.startsWith("_My Data/")).map(j => j.to.slice(9)));
    let pdf = 0, pic = 0, page = 0, prog = 0, same = 0, bytes = 0, fail = 0;
    const progress = [];
    for (const [i, j] of jobs.entries()) {
      say(`Importing ${i + 1} of ${jobs.length}… ${j.to.split("/").pop()}`);
      try {
        if (j.to.startsWith("_Data/")) { const n = j.to.slice(6); if (hasMy.has(n)) continue; j.to = "_My Data/" + n; }
        if (j.to.startsWith("_My Data/")) { progress.push(j); continue; }
        if (/\.md$/i.test(j.to)) { if (!Store.getFile(j.to) && !(V.man && V.man.files.includes(j.to))) { await Store.putFile(j.to, await (await j.data()).text()); page++; } continue; }
        if (M.has(j.to) && M.keys.get(j.to) === j.size) { same++; continue; }
        const b = await j.data();
        await M.put(j.to, b.type === typeOf(j.to) ? b : new Blob([b], { type: typeOf(j.to) }));
        bytes += b.size; if (/\.pdf$/i.test(j.to)) pdf++; else pic++;
      } catch (e) { fail++; if (/quota|full/i.test(String(e && (e.name + e.message)))) { say("This device ran out of space for the files. Free some space and import again; files already imported are kept."); break; } }
    }
    if (progress.length) {
      await Store.backup("before vault import");
      for (const j of progress) {
        let text; try { text = await (await j.data()).text(); JSON.parse(text); } catch (e) { fail++; continue; }
        const cur = Store.mem.files.get(j.to), inc = { text, t: j.lastModified || Date.now() };
        const m = cur && !cur.del ? Store.mergeFile(j.to, cur, inc) : inc;
        if (m !== cur) { await Store.fileApply(j.to, m); Store.emit({ type: "file", path: j.to }); prog++; }
      }
      const S = window.OCSync; if (S && S.user && S.schedule) S.schedule();
    }
    try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
    V.reindex(); V.cache && V.cache.clear();
    const bits = [];
    if (pdf) bits.push(`${pdf} PDFs (${(bytes / 1e6).toFixed(0)} MB)`);
    if (same) bits.push(`${same} already here`);
    if (prog) bits.push(`${prog} progress files merged`);
    else if (progress.length) bits.push("progress already up to date");
    if (pic) bits.push(`${pic} working photos`);
    if (page) bits.push(`${page} working pages`);
    if (fail) bits.push(`${fail} couldn't be read`);
    return jobs.length ? "Done: " + bits.join(", ") + "." : "Nothing to import there: pick your Physics vault folder, a zip of it, or PDFs and _My Data files.";
  };

  // a zip, read as a stream so a big vault never has to fit in memory at once
  M.unzip = async (file, say) => {
    const F = window.fflate; if (!F) throw new Error("The unzip tool didn't load. Reload the page and try again.");
    const T = tops(), out = [], pend = [], later = [];
    const isProg = n => /\.json$/i.test(n);
    const uz = new F.Unzip(); uz.register(F.UnzipInflate);
    uz.onfile = f => {
      if (!place(f.name, T)) return;
      const chunks = [];
      f.ondata = (err, d, fin) => { if (err) return; chunks.push(d); if (fin) pend.push({ path: f.name, size: chunks.reduce((a, c) => a + c.length, 0), lastModified: file.lastModified, blob: new Blob(chunks) }); };
      f.start();
    };
    const rd = file.stream().getReader(); let got = 0;
    for (;;) {
      const { done, value } = await rd.read();
      if (done) { uz.push(new Uint8Array(0), true); break; }
      uz.push(value); got += value.length;
      say(`Reading the zip… ${(got / 1e6).toFixed(0)} of ${(file.size / 1e6).toFixed(0)} MB`);
      // hand finished files over a batch at a time so memory stays small
      for (let k = pend.length - 1; k >= 0; k--) if (isProg(pend[k].path)) later.push(...pend.splice(k, 1));
      if (pend.length) { const b = pend.splice(0); await M.importEntries(b.map(x => ({ path: x.path, size: x.size, lastModified: x.lastModified, data: async () => x.blob })), () => {}).then(r => out.push(r)); }
    }
    pend.push(...later);
    if (pend.length) out.push(await M.importEntries(pend.map(x => ({ path: x.path, size: x.size, lastModified: x.lastModified, data: async () => x.blob })), say));
    return out;
  };

  M.importFiles = async (list, say) => {
    const before = M.pdfCount().b, plain = [], zips = [];
    for (const f of list) (/\.zip$/i.test(f.name) ? zips : plain).push(f);
    const res = [];
    if (plain.length) res.push(await M.importEntries(plain.map(f => ({ path: f.webkitRelativePath || f.name, size: f.size, lastModified: f.lastModified, data: async () => f })), say));
    for (const z of zips) res.push(...await M.unzip(z, say));
    // totals for the whole import
    const sum = { pdf: 0, mb: 0, same: 0, prog: 0, pic: 0, page: 0, fail: 0 };
    for (const r of res) {
      const g = (re) => { const m = r.match(re); return m ? Number(m[1]) : 0; };
      sum.pdf += g(/(\d+) PDFs/); sum.mb += g(/\((\d+) MB\)/); sum.same += g(/(\d+) already here/); sum.prog += g(/(\d+) progress files/); sum.pic += g(/(\d+) working photos/); sum.page += g(/(\d+) working pages/); sum.fail += g(/(\d+) couldn't/);
    }
    if (!res.length || res.every(r => r.startsWith("Nothing"))) return res[0] || "Nothing picked.";
    const bits = [];
    if (sum.pdf) bits.push(`${sum.pdf} PDFs added (${Math.max(0, (M.pdfCount().b - before) / 1e6).toFixed(0)} MB)`);
    if (sum.same) bits.push(`${sum.same} already here`);
    bits.push(sum.prog ? `${sum.prog} progress files merged (nothing here was removed)` : "progress already up to date");
    if (sum.pic) bits.push(`${sum.pic} working photo${sum.pic > 1 ? "s" : ""}`);
    if (sum.page) bits.push(`${sum.page} working page${sum.page > 1 ? "s" : ""}`);
    if (sum.fail) bits.push(`${sum.fail} files couldn't be read`);
    return "Done: " + bits.join(", ") + ".";
  };

  // ---- the Settings card
  M.card = (card) => {
    const c = card("Slides, sheets and papers", "ph-mine");
    const st = c.createEl("p");
    let rmRow = null;
    const paint = () => { const { n, b } = M.pdfCount(); if (rmRow) rmRow.style.display = n ? "" : "none"; const all = known().length; st.textContent = n ? `${n} of the vault's ${all} PDFs are on this device (${(b / 1e6).toFixed(0)} MB). Lecture slides, problem sheets, answers and past papers open right here, also offline.` : `Lecture slides, problem sheets, answers and past papers (${all} PDFs) are UCL's, so they aren't put online. Import them from your Obsidian vault once on each device and they open right here, also offline.`; };
    M.ready.then(paint); paint();
    c.createEl("p", { cls: "oc-set-hint", text: "The same import brings in your progress from the vault (_My Data), merged with your progress here: anything newer here is kept and nothing is removed. A backup is saved first. Working photos and pages come in too." });
    const row = c.createDiv({ cls: "oc-set-row" });
    const fd = row.createEl("input", { type: "file", attr: { hidden: true, webkitdirectory: "", directory: "", multiple: true } });
    const ff = row.createEl("input", { type: "file", attr: { hidden: true, multiple: true, accept: ".zip,.pdf,.json,image/*,application/zip,application/pdf,application/json" } });
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    if (!ios && "webkitdirectory" in fd) row.createEl("button", { cls: "oc-btn", text: "Choose your vault folder" }).onclick = () => fd.click();
    row.createEl("button", { cls: ios ? "oc-btn" : "oc-btn is-quiet", text: ios ? "Choose a zip of your vault or files" : "Or a zip / single files" }).onclick = () => ff.click();
    const msg = c.createEl("p", { cls: "oc-set-hint ph-mine-msg", text: M.last || "" });
    c.createEl("p", { cls: "oc-set-hint", text: ios
      ? "iPhone: in the Files app, long-press your Physics vault folder → Compress, then pick the zip here. Or pick the Physics.zip download, plus the files in _My Data."
      : "Pick the Physics folder your Obsidian vault lives in. Only PDFs, _My Data, _My Work and 8 My Working are read; nothing on your computer is changed." });
    const run = async list => {
      if (!list.length) return;
      const say = t => { M.last = t; const live = document.querySelector(".ph-mine-msg"); (live || msg).textContent = t; };
      say("Starting…");
      try { const r = await M.importFiles(list, say); say(r); new Notice(r, 8000); } catch (e) { say("Import stopped: " + (e.message || e)); }
      paint(); fd.value = ""; ff.value = "";
      try { OC.rerender && OC.rerender(); } catch (e) {}
    };
    fd.onchange = () => run([...fd.files]);
    setTimeout(paint);
    ff.onchange = () => run([...ff.files]);
    rmRow = c.createDiv({ cls: "oc-set-row" });
    const rm = rmRow.createEl("button", { cls: "oc-btn is-quiet", text: "Remove the PDFs from this device" });
    rm.onclick = async () => { if (rm.dataset.sure !== "1") { rm.dataset.sure = "1"; rm.textContent = "Tap again to remove the PDFs (progress stays)"; return; } await M.clearPdfs(); V.reindex(); paint(); rm.dataset.sure = ""; rm.textContent = "Remove the PDFs from this device"; new Notice("PDFs removed from this device. Your progress is untouched."); };
    return c;
  };
})();
