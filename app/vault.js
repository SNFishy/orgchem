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
  V.load = async () => {
    const r = await fetch("v/_manifest.json", { cache: "no-cache" }).catch(() => null) || await caches.match("v/_manifest.json");
    if (!r || !r.ok) throw new Error("Could not load the site's file list");
    const m = await r.json();
    V.man = m; V.files = m.files;
    m.files.forEach((f, i) => { V.hash[f] = m.h[i]; if (m.s) V.size[f] = m.s[i]; });
    V.fm = m.fm || {};
    V.reindex();
  };
  V.reindex = () => {
    const files = new Set(V.files);
    for (const [p, rec] of Store.mem.files) if (rec && !rec.del) files.add(p);
    V.set = files;
    V.byBase.clear(); V.byName.clear(); V.folders.clear(); V.md = [];
    for (const f of files) {
      const name = f.split("/").pop();
      const parts = f.split("/"); for (let i = 1; i < parts.length; i++) V.folders.add(parts.slice(0, i).join("/"));
      const lname = name.toLowerCase();
      if (!V.byName.has(lname)) V.byName.set(lname, []);
      V.byName.get(lname).push(f);
      if (f.endsWith(".md")) {
        V.md.push(f);
        const b = name.slice(0, -3).toLowerCase();
        if (!V.byBase.has(b)) V.byBase.set(b, []);
        V.byBase.get(b).push(f);
      }
    }
    for (const arr of V.byBase.values()) arr.sort((a, b) => a.split("/").length - b.split("/").length || a.length - b.length);
    for (const arr of V.byName.values()) arr.sort((a, b) => a.split("/").length - b.split("/").length || a.length - b.length);
  };
  V.exists = p => V.set.has(p) || V.folders.has(p.replace(/\/$/, ""));
  V.isFolder = p => V.folders.has(p.replace(/\/$/, ""));

  // ---- link resolution (Obsidian rules: path, or the shortest file with that name)
  V.resolve = (link, from) => {
    if (!link) return null;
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
  V.fetchText = async p => {
    if (V.cache.has(p)) return V.cache.get(p);
    const pr = fetch(V.url(p)).then(r => { if (!r.ok) throw new Error(`${p}: ${r.status}`); return r.text(); })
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
    return V.fetchText(p);
  };
  V.write = async (p, text) => {
    const isNew = !V.set.has(p);
    await Store.putFile(p, String(text), V.hash[p] ? { base: V.hash[p] } : {});
    if (isNew) V.reindex();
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
