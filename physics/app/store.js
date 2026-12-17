// Physics web: durable progress storage.
// Everything the vault's tools save lives in two places on this device: localStorage (which the tools use
// directly) and IndexedDB (the durable copy). Written vault files (results, decks, flashcard schedules) are kept
// in IndexedDB as an overlay on top of the published content, so a site update never touches your progress.
(function () {
  "use strict";
  const DBN = "physics", VER = 1;
  const INTERNAL = /^(ocapp:|sb-|supabase)/;
  let db = null;
  const mem = { files: new Map(), kv: new Map(), meta: new Map() };
  const listeners = new Set();
  const openDB = () => new Promise((res, rej) => {
    if (!("indexedDB" in window)) return res(null);
    const r = indexedDB.open(DBN, VER);
    r.onupgradeneeded = () => {
      const d = r.result;
      for (const s of ["files", "kv", "meta", "backups"]) if (!d.objectStoreNames.contains(s)) d.createObjectStore(s);
    };
    r.onsuccess = () => res(r.result);
    r.onerror = () => res(null);
    r.onblocked = () => res(null);
  });
  const tx = (store, mode, fn) => new Promise((res, rej) => {
    if (!db) return res(null);
    try {
      const t = db.transaction(store, mode), s = t.objectStore(store);
      let out; const r = fn(s);
      if (r) r.onsuccess = () => { out = r.result; };
      t.oncomplete = () => res(out); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error);
    } catch (e) { rej(e); }
  });
  const all = store => new Promise(res => {
    if (!db) return res([]);
    const out = []; const t = db.transaction(store, "readonly"); const c = t.objectStore(store).openCursor();
    c.onsuccess = () => { const cur = c.result; if (cur) { out.push([cur.key, cur.value]); cur.continue(); } };
    t.oncomplete = () => res(out); t.onerror = () => res(out);
  });

  // ---- this site shares its web address with other revision sites, so every key it keeps in localStorage is
  // stored under its own prefix. The vault's tools see plain keys; other sites' keys are invisible here.
  (function () {
    // the sign-in (sb-orgchem-auth) is the one exception: it's shared with OrgChem, Crystal Forge and the other
    // apps on this address, so signing in to any of them signs you in here too
    const NS = "phys:", SHARED = /^sb-orgchem-auth/, P = Storage.prototype, L = window.localStorage;
    const g = P.getItem, s = P.setItem, r = P.removeItem, k = P.key, c = P.clear;
    const lenDesc = Object.getOwnPropertyDescriptor(P, "length");
    const mine = () => { const out = []; const n = lenDesc.get.call(L); for (let i = 0; i < n; i++) { const x = k.call(L, i); if (x && x.startsWith(NS)) out.push(x.slice(NS.length)); } return out; };
    const ns = key => SHARED.test(String(key)) ? String(key) : NS + key;
    P.getItem = function (key) { return this === L ? g.call(this, ns(key)) : g.call(this, key); };
    P.setItem = function (key, v) { return this === L ? s.call(this, ns(key), v) : s.call(this, key, v); };
    P.removeItem = function (key) { return this === L ? r.call(this, ns(key)) : r.call(this, key); };
    // carry over a sign-in made before the sign-in was shared
    try { const old = g.call(L, NS + "sb-astrophys-auth"); if (old && !g.call(L, "sb-orgchem-auth")) s.call(L, "sb-orgchem-auth", old); } catch (e) {}
    P.key = function (i) { return this === L ? (mine()[i] ?? null) : k.call(this, i); };
    P.clear = function () { if (this !== L) return c.call(this); for (const x of mine()) r.call(this, NS + x); };
    Object.defineProperty(P, "length", { configurable: true, get() { return this === L ? mine().length : lenDesc.get.call(this); } });
  })();
  // ---- localStorage hook: every write by a tool is timestamped and mirrored to IndexedDB
  const LS = window.localStorage;
  const rawSet = Storage.prototype.setItem, rawRemove = Storage.prototype.removeItem;
  let hooking = true;
  Storage.prototype.setItem = function (k, v) {
    rawSet.call(this, k, v);
    if (hooking && this === LS && !INTERNAL.test(k)) Store.kvChanged(String(k), String(v));
  };
  Storage.prototype.removeItem = function (k) {
    rawRemove.call(this, k);
    if (hooking && this === LS && !INTERNAL.test(k)) Store.kvChanged(String(k), null);
  };

  const Store = {
    ready: null,
    mem,
    persisted: false,
    on(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    emit(ev) { for (const fn of listeners) { try { fn(ev); } catch (e) { console.error(e); } } },
    async init() {
      db = await openDB();
      for (const [k, v] of await all("files")) mem.files.set(k, v);
      for (const [k, v] of await all("kv")) mem.kv.set(k, v);
      for (const [k, v] of await all("meta")) mem.meta.set(k, v);
      // restore anything localStorage lost (cleared site data, private mode) from the durable copy, and adopt
      // anything localStorage has that the durable copy lacks (first run, or written before this hook existed)
      hooking = false;
      try {
        for (const [k, rec] of mem.kv) {
          if (rec.v === null) continue;
          if (LS.getItem(k) !== rec.v) LS.setItem(k, rec.v);
        }
        for (let i = 0; i < LS.length; i++) {
          const k = LS.key(i); if (!k || INTERNAL.test(k)) continue;
          if (!mem.kv.has(k)) { const rec = { v: LS.getItem(k), t: Date.now() }; mem.kv.set(k, rec); tx("kv", "readwrite", s => s.put(rec, k)).catch(() => {}); }
        }
      } catch (e) { console.warn(e); }
      hooking = true;
      try { if (navigator.storage && navigator.storage.persist) this.persisted = await navigator.storage.persist(); } catch (e) {}
    },
    kvChanged(k, v) {
      const rec = { v, t: Date.now() };
      mem.kv.set(k, rec);
      tx("kv", "readwrite", s => s.put(rec, k)).catch(e => console.warn(e));
      this.emit({ type: "kv", key: k });
    },
    // apply a value from a backup or another device without re-stamping it
    kvApply(k, rec) {
      hooking = false;
      try { if (rec.v === null) LS.removeItem(k); else LS.setItem(k, rec.v); } catch (e) {}
      hooking = true;
      mem.kv.set(k, rec);
      return tx("kv", "readwrite", s => s.put(rec, k)).catch(() => {});
    },
    getFile(p) { const r = mem.files.get(p); return r && !r.del ? r : null; },
    async putFile(p, text, extra) {
      const rec = Object.assign({ text, t: Date.now() }, extra || {});
      mem.files.set(p, rec);
      await tx("files", "readwrite", s => s.put(rec, p)).catch(e => console.warn(e));
      this.emit({ type: "file", path: p });
      return rec;
    },
    async fileApply(p, rec) { mem.files.set(p, rec); await tx("files", "readwrite", s => s.put(rec, p)).catch(() => {}); },
    meta(k, v) {
      if (v === undefined) return mem.meta.get(k);
      mem.meta.set(k, v); tx("meta", "readwrite", s => s.put(v, k)).catch(() => {});
    },
    metaDel(k) { mem.meta.delete(k); tx("meta", "readwrite", s => s.delete(k)).catch(() => {}); },
    // ---- snapshots: the whole of your progress as one object
    snapshot() {
      const files = {}, kv = {};
      for (const [k, v] of mem.files) files[k] = v;
      for (const [k, v] of mem.kv) kv[k] = v;
      return { app: "physics-web", format: 1, at: Date.now(), files, kv };
    },
    // merge a snapshot in: newer wins per item, logs (JSON arrays of events) are unioned so nothing is lost
    async merge(snap, opts) {
      opts = opts || {};
      let nf = 0, nk = 0;
      for (const [p, rec] of Object.entries(snap.files || {})) {
        const cur = mem.files.get(p);
        const merged = Store.mergeFile(p, cur, rec, opts.force);
        if (merged && merged !== cur) { await this.fileApply(p, merged); nf++; }
      }
      for (const [k, rec] of Object.entries(snap.kv || {})) {
        const cur = mem.kv.get(k);
        if (!cur || opts.force || (rec.t || 0) > (cur.t || 0)) { if (!cur || cur.v !== rec.v) { await this.kvApply(k, rec); nk++; } }
      }
      if (nf || nk) this.emit({ type: "merged", files: nf, kv: nk });
      return { files: nf, kv: nk };
    },
    mergeFile(p, cur, inc, force) {
      if (!inc) return cur;
      if (!cur) return inc;
      if (force) return inc;
      if (cur.text === inc.text) return (inc.t || 0) > (cur.t || 0) ? cur : cur;
      // event logs: union by content, sorted by time
      if (/\.json$/.test(p)) {
        let a, b; try { a = JSON.parse(cur.text); b = JSON.parse(inc.text); } catch (e) { a = b = null; }
        const stamp = v => v && typeof v === "object" ? Math.max(Number(v.last) || 0, Number(v.t) || 0, Number(v.created) || 0) : 0;
        if (Array.isArray(a) && Array.isArray(b) && a.concat(b).length && a.concat(b).every(x => x && typeof x === "object" && "id" in x)) {
          const newer = (inc.t || 0) > (cur.t || 0) ? b : a, older = newer === b ? a : b, m = new Map();
          for (const x of older) m.set(x.id, x); for (const x of newer) m.set(x.id, x);
          return { text: JSON.stringify([...m.values()]), t: Math.max(cur.t || 0, inc.t || 0) };
        }
        if (Array.isArray(a) && Array.isArray(b)) {
          const seen = new Set(), out = [];
          for (const x of a.concat(b)) { const s = JSON.stringify(x); if (!seen.has(s)) { seen.add(s); out.push(x); } }
          if (out.every(x => x && typeof x === "object" && "t" in x)) out.sort((x, y) => (x.t || 0) - (y.t || 0));
          return { text: JSON.stringify(out), t: Math.max(cur.t || 0, inc.t || 0) };
        }
        // per-key records (results files): take each key from whichever side changed it last when both are objects
        if (a && b && typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) {
          const newer = (inc.t || 0) > (cur.t || 0) ? b : a, older = newer === b ? a : b;
          const out = Object.assign({}, older, newer);
          for (const k of Object.keys(older)) if (k in newer) { const x = older[k], y = newer[k];
            if (typeof x === "number" && typeof y === "number") out[k] = Math.max(x, y);
            else if (x && y && typeof x === "object" && typeof y === "object" && stamp(x) > stamp(y)) out[k] = x; }
          return { text: JSON.stringify(out), t: Math.max(cur.t || 0, inc.t || 0) };
        }
      }
      return (inc.t || 0) > (cur.t || 0) ? inc : cur;
    },
    async backup(reason) {
      const snap = this.snapshot();
      const key = new Date().toISOString().slice(0, 10);
      await tx("backups", "readwrite", s => s.put({ snap, reason: reason || "auto", at: Date.now() }, key)).catch(() => {});
      // keep the last 21 days
      const keys = (await all("backups")).map(x => x[0]).sort();
      for (const k of keys.slice(0, Math.max(0, keys.length - 21))) await tx("backups", "readwrite", s => s.delete(k)).catch(() => {});
      this.meta("lastBackup", Date.now());
    },
    async backups() { return (await all("backups")).map(([k, v]) => ({ key: k, at: v.at, reason: v.reason, size: JSON.stringify(v.snap).length, snap: v.snap })).sort((a, b) => b.at - a.at); },
    counts() {
      let f = 0, k = 0; for (const v of mem.files.values()) if (!v.del) f++; for (const v of mem.kv.values()) if (v.v !== null) k++;
      return { files: f, kv: k };
    }
  };
  window.OCStore = Store;
})();
