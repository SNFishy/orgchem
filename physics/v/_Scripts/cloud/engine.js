// Cloud sync for the Obsidian vault: the same progress on your phone, your PC and the Physics web app.
// Started by _Scripts/core. Each file in "_My Data" is one row in the shared Supabase "progress" table
// (key "phys/f:_My Data/<name>.json"), readable only by your account. The web app uses the same rows.
// Merging is three-way against the last synced copy, so answers, ticks and logs from both devices are kept,
// and something you deleted on one device stays deleted. Nothing is ever lost on the first sync: it only adds.
// Signing in is stored in this device's Obsidian settings, never in the vault folder.
(() => {
  const PX = window.PX;
  if (!PX || PX.cloud || window.OCSync) return; // the web app has its own sync
  const URL = "https://iptvwnhminvoeakzgpmk.supabase.co", KEY = "sb_publishable_NI0galbsXFzD0JV_918HWA_TfpnvCGQ";
  const NS = "phys/f:", DIR = "_My Data", AUTH = "px-cloud-auth", BASE = "px-cloud-base", ad = () => app.vault.adapter;
  const FILES = ["results", "ticks", "mistakes", "settings", "specrag", "activity", "todo", "focus", "working", "mocks", "plan"];
  const ls = { get: k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }, set: (k, v) => v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)) };
  const C = { state: "off", msg: "", last: Number(localStorage.getItem("px-cloud-last")) || 0, subs: new Set(), busy: null };
  C.user = () => { const a = ls.get(AUTH); return a && a.user ? a.user : null; };
  C.on = f => { C.subs.add(f); return () => C.subs.delete(f); };
  const set = (state, msg) => { C.state = state; C.msg = msg || ""; for (const f of C.subs) { try { f(); } catch (e) {} } };

  // ---------- auth (Supabase REST, no library needed; works on desktop and mobile Obsidian)
  const req = async (path, opt = {}) => {
    const r = await fetch(URL + path, Object.assign({}, opt, { headers: Object.assign({ apikey: KEY, "Content-Type": "application/json" }, opt.headers || {}) }));
    const txt = await r.text(); let j = null; try { j = txt ? JSON.parse(txt) : null; } catch (e) {}
    if (!r.ok) { const m = j && (j.msg || j.message || j.error_description || j.error) || ("HTTP " + r.status); const e = new Error(m); e.status = r.status; throw e; }
    return j;
  };
  const keep = j => { if (!j || !j.access_token) return null; const a = { access_token: j.access_token, refresh_token: j.refresh_token, expires_at: Date.now() + (j.expires_in || 3600) * 1000, user: { id: j.user.id, email: j.user.email || "" } }; ls.set(AUTH, a); return a; };
  C.signIn = async (email, password, create) => {
    if (create) {
      const j = await req("/auth/v1/signup", { method: "POST", body: JSON.stringify({ email, password }) });
      if (!j || !j.access_token) return "check-email";
      keep(j);
    } else keep(await req("/auth/v1/token?grant_type=password", { method: "POST", body: JSON.stringify({ email, password }) }));
    ls.set(BASE, null); // first sync on this device only adds, never removes
    await C.sync(true);
    return "ok";
  };
  C.signOut = () => { ls.set(AUTH, null); ls.set(BASE, null); set("off", "Signed out"); };
  const token = async () => {
    let a = ls.get(AUTH); if (!a) return null;
    if (Date.now() > a.expires_at - 60000) {
      try { a = keep(await req("/auth/v1/token?grant_type=refresh_token", { method: "POST", body: JSON.stringify({ refresh_token: a.refresh_token }) })); }
      catch (e) { if (e.status === 400 || e.status === 401) { ls.set(AUTH, null); set("err", "Signed out: please sign in again"); return null; } throw e; }
    }
    return a;
  };

  // ---------- merging
  const J = x => JSON.stringify(x), same = (a, b) => J(a) === J(b);
  const stamp = v => v && typeof v === "object" ? Math.max(Number(v.last) || 0, Number(v.t) || 0, Number(v.done) > 1e12 ? Number(v.done) : 0, Number(v.created) || 0) : 0;
  // both sides changed the same thing: keep the later one (results/mistakes by time, numbers by size)
  const pick = (a, b, tA, tB) => {
    if (typeof a === "number" && typeof b === "number") return Math.max(a, b);
    if (a && b && typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) { const sa = stamp(a), sb = stamp(b); if (sa !== sb) return sa > sb ? a : b; }
    return tA >= tB ? a : b;
  };
  const isLog = arr => Array.isArray(arr) && !arr.every(x => x && typeof x === "object" && "id" in x);
  const merge3 = (base, a, b, tA, tB) => {
    if (same(a, b)) return a;
    if (base !== undefined && same(base, a)) return b;
    if (base !== undefined && same(base, b)) return a;
    // event logs (activity, focus, mocks): everything from both sides, in time order
    if (Array.isArray(a) && Array.isArray(b) && (isLog(a) || isLog(b))) {
      const seen = new Set(), out = [];
      for (const x of a.concat(b)) { const s = J(x); if (!seen.has(s)) { seen.add(s); out.push(x); } }
      if (out.every(x => x && typeof x === "object" && "t" in x)) out.sort((x, y) => (x.t || 0) - (y.t || 0));
      return out;
    }
    // lists of things with an id (to-dos): merge item by item, keep the order
    if (Array.isArray(a) && Array.isArray(b)) {
      const m = x => Object.fromEntries((x || []).map(o => [o.id, o]));
      const B = Array.isArray(base) ? m(base) : undefined, A = m(a), Bb = m(b);
      const r = merge3(B, A, Bb, tA, tB), ids = [...new Set(a.map(o => o.id).concat(b.map(o => o.id)))];
      return ids.filter(id => id in r).map(id => r[id]);
    }
    // objects (results, ticks, settings, working...): key by key
    if (a && b && typeof a === "object" && typeof b === "object") {
      const out = {}, bo = base && typeof base === "object" && !Array.isArray(base) ? base : undefined;
      for (const k of new Set(Object.keys(a).concat(Object.keys(b)))) {
        const inA = k in a, inB = k in b, inBase = !!bo && k in bo;
        if (inA && inB) out[k] = merge3(inBase ? bo[k] : undefined, a[k], b[k], tA, tB);
        else if (inA) { if (!(inBase && same(bo[k], a[k]))) out[k] = a[k]; }   // the other side deleted it and this side didn't change it: stays deleted
        else if (inB) { if (!(inBase && same(bo[k], b[k]))) out[k] = b[k]; }
      }
      return out;
    }
    return pick(a, b, tA, tB);
  };

  // ---------- sync
  const parse = s => { try { return s == null || s === "" ? undefined : JSON.parse(s); } catch (e) { return undefined; } };
  C.sync = (first) => C.busy || (C.busy = (async () => {
    try {
      const a = await token(); if (!a) { if (C.state !== "err") set("off"); return; }
      set("busy", "Syncing…");
      const H = { Authorization: "Bearer " + a.access_token };
      const rows = await req(`/rest/v1/progress?select=key,value,t&key=like.${encodeURIComponent(NS + DIR + "/%")}`, { headers: H });
      const remote = {}; for (const r of rows || []) remote[r.key.slice(NS.length)] = r;
      const bases = ls.get(BASE) || {}, up = [];
      let got = 0;
      await PX.lock(async () => {
        if (!(await ad().exists(DIR))) await ad().mkdir(DIR);
        for (const f of FILES) {
          const p = `${DIR}/${f}.json`, R = remote[p];
          const ex = await ad().exists(p);
          const lt = ex ? await ad().read(p) : null, st = ex ? await ad().stat(p) : null;
          const L = parse(lt), Rv = R ? parse(R.value) : undefined;
          const tL = st ? st.mtime : 0, tR = R ? Number(R.t) || 0 : 0;
          let M;
          if (L === undefined && Rv === undefined) continue;
          else if (Rv === undefined) M = L;
          else if (L === undefined) M = Rv;
          else M = merge3(first ? undefined : parse(bases[p]), L, Rv, tL, tR);
          const txt = J(M);
          if (L === undefined || !same(L, M)) { await ad().write(p, txt); got++; }
          if (Rv === undefined || !same(Rv, M)) up.push({ user_id: a.user.id, key: NS + p, value: txt, t: Date.now() });
          bases[p] = txt;
        }
      });
      if (up.length) await req("/rest/v1/progress?on_conflict=user_id,key", { method: "POST", headers: Object.assign({ Prefer: "resolution=merge-duplicates,return=minimal" }, H), body: J(up) });
      ls.set(BASE, bases);
      C.last = Date.now(); localStorage.setItem("px-cloud-last", String(C.last));
      if (got) { PX.dirty = Date.now(); if (!first) { try { new Notice("☁️ Progress from your other device arrived. Pages update when you open them.", 6000); } catch (e) {} } }
      set("ok", "Synced " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    } catch (e) {
      console.warn("PX cloud", e);
      set("err", navigator.onLine === false ? "Offline: your progress is saved here and will sync later" : "Sync problem: " + (e.message || e));
    } finally { C.busy = null; }
  })());

  // sync a few seconds after you save something, every 2 minutes, and when you come back to Obsidian
  let timer = null;
  C.soon = () => { if (!C.user()) return; clearTimeout(timer); timer = setTimeout(() => C.sync(), 6000); };
  const wj = PX.wj; PX.wj = async (p, o) => { const r = await wj(p, o); if (/^_Data\/(results|ticks|mistakes|settings|specrag|activity|todo|focus|working|mocks|plan)\.json$/.test(p)) C.soon(); return r; };
  setInterval(() => { if (C.user() && !document.hidden) C.sync(); }, 120000);
  document.addEventListener("visibilitychange", () => { if (C.user() && !document.hidden) C.sync(); });
  PX.cloud = C;
  if (C.user()) setTimeout(() => C.sync(), 2500);
})();
