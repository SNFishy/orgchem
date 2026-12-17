// Automatic cloud sync for the OrgChem Obsidian vault: the same progress in Obsidian (PC, Mac, iPhone, Android),
// on the OrgChem website and in the OrgChem desktop app. Started on every page by the Back bar.
// Sign in once on this device (same account as the website and Crystal Forge). After that there's nothing to press:
// what you save (paper ticks and scores, results, flashcard state, drills, focus log...) goes up a few seconds later,
// and your other devices' progress comes down when Obsidian opens, when you come back to it, and every 30 s.
// Synced: your files in _Data (everything the vault didn't ship with) and this vault's saved settings ("oc-..." keys).
// They are the same rows the website uses (Supabase table "progress"), so Obsidian and the website stay in step.
(() => {
  if (window.OCSync || window.ocCloud || typeof app === "undefined") return;  // the website has its own sync
  const URL = "https://iptvwnhminvoeakzgpmk.supabase.co", KEY = "sb_publishable_NI0galbsXFzD0JV_918HWA_TfpnvCGQ";
  const AUTH = "occloud:auth", LAST = "occloud:last", ad = () => app.vault.adapter;
  const BASEF = () => (app.vault.configDir || ".obsidian") + "/oc-cloud-base.json";
  const SHIPPED = new Set(["book-spec", "chapters", "databook", "drills", "errors", "explore", "glossary", "home", "m3d-charges", "m3d-geo", "m3d-mols", "m3d-quiz", "mech-thumbs", "mechanim", "mechanisms", "mechwhy", "molcards", "molecules", "molindex", "named", "papers", "pericyclic", "predict", "qbank", "reactions", "reagents", "spec", "spectro", "stereo", "synth", "tests", "unipapers", "uspec", "usynth"]);
  const isProgFile = p => /^_Data\/[^/]+\.json$/.test(p) && !SHIPPED.has(p.slice(6, -5));
  const isProgKey = k => typeof k === "string" && (k.startsWith("oc-") || k.startsWith("rf:"));
  const LS = window.localStorage, rawSet = Storage.prototype.setItem, rawRemove = Storage.prototype.removeItem;
  const ls = { get: k => { try { return JSON.parse(LS.getItem(k) || "null"); } catch (e) { return null; } }, set: (k, v) => v == null ? LS.removeItem(k) : LS.setItem(k, JSON.stringify(v)) };
  const C = window.ocCloud = { state: "off", msg: "", subs: new Set(), dirty: new Set(), last: Number(LS.getItem(LAST)) || 0 };
  C.user = () => { const a = ls.get(AUTH); return a && a.user ? a.user : null; };
  C.on = f => { C.subs.add(f); return () => C.subs.delete(f); };
  const set = (state, msg) => { C.state = state; C.msg = msg || ""; for (const f of C.subs) { try { f(); } catch (e) {} } };

  // ---------- three-way merge of JSON values
  const canon = x => JSON.stringify(x, (k, v) => v && typeof v === "object" && !Array.isArray(v) ? Object.keys(v).sort().reduce((o, key) => (o[key] = v[key], o), {}) : v);
  const same = (a, b) => canon(a) === canon(b);
  const isObj = x => x && typeof x === "object" && !Array.isArray(x);
  const stamp = v => isObj(v) ? Math.max(Number(v.last) || 0, Number(v.t) || 0, Number(v.done) > 1e12 ? Number(v.done) : 0, Number(v.created) || 0, Number(v.at) || 0) : 0;
  // both devices changed the same thing: keep the one that moved forward
  const pick = (a, b, tA, tB, hasBase) => {
    if (typeof a === "number" && typeof b === "number") return Math.max(a, b);
    if (typeof a === "boolean" && typeof b === "boolean" && !hasBase) return a || b;
    if (isObj(a) && isObj(b)) { const sa = stamp(a), sb = stamp(b); if (sa !== sb) return sa > sb ? a : b; }
    if (a === null || a === undefined) return b; if (b === null || b === undefined) return a;
    if (!hasBase) return b;  // first meeting of two devices: the account's copy wins over a fresh device's defaults
    return tA > tB ? a : b;
  };
  const isLog = arr => Array.isArray(arr) && !arr.every(x => isObj(x) && "id" in x);
  const merge3 = (base, a, b, tA, tB) => {
    if (same(a, b)) return a;
    if (base !== undefined && same(base, a)) return b;
    if (base !== undefined && same(base, b)) return a;
    const hasBase = base !== undefined;
    // event logs: everything from both sides, in time order
    if (Array.isArray(a) && Array.isArray(b) && (isLog(a) || isLog(b))) {
      const seen = new Set(), out = [];
      for (const x of a.concat(b)) { const s = canon(x); if (!seen.has(s)) { seen.add(s); out.push(x); } }
      if (out.length && out.every(x => isObj(x) && "t" in x)) out.sort((x, y) => (x.t || 0) - (y.t || 0));
      return out;
    }
    // lists of things with an id: item by item, keeping the order
    if (Array.isArray(a) && Array.isArray(b)) {
      const m = x => Object.fromEntries((x || []).map(o => [o.id, o]));
      const r = merge3(Array.isArray(base) ? m(base) : undefined, m(a), m(b), tA, tB);
      return [...new Set(a.map(o => o.id).concat(b.map(o => o.id)))].filter(id => id in r).map(id => r[id]);
    }
    // objects (results, ticks, schedules, settings): key by key
    if (isObj(a) && isObj(b)) {
      const out = {}, bo = isObj(base) ? base : undefined;
      for (const k of new Set(Object.keys(a).concat(Object.keys(b)))) {
        const inA = k in a, inB = k in b, inBase = !!bo && k in bo;
        if (inA && inB) out[k] = merge3(inBase ? bo[k] : undefined, a[k], b[k], tA, tB);
        else if (inA) { if (!(inBase && same(bo[k], a[k]))) out[k] = a[k]; }  // removed on the other device and untouched here: stays removed
        else if (inB) { if (!(inBase && same(bo[k], b[k]))) out[k] = b[k]; }
      }
      return out;
    }
    return pick(a, b, tA, tB, hasBase);
  };
  const json = s => { if (typeof s !== "string") return { ok: false }; try { return { ok: true, v: JSON.parse(s) }; } catch (e) { return { ok: false }; } };
  // merge two saved texts (undefined = never existed here, null = deleted)
  const mergeText = (base, loc, rem, tL, tR) => {
    if (loc === rem) return loc;
    if (loc === undefined) return rem;
    if (rem === undefined) return loc;
    if (base !== undefined && base === loc) return rem;
    if (base !== undefined && base === rem) return loc;
    const L = json(loc), R = json(rem), B = json(base);
    if (L.ok && R.ok && L.v && R.v && typeof L.v === "object" && typeof R.v === "object") {
      if (same(L.v, R.v)) return tL >= tR ? loc : rem;
      const M = merge3(B.ok ? B.v : undefined, L.v, R.v, tL, tR);
      if (same(M, L.v)) return loc;
      if (same(M, R.v)) return rem;
      return JSON.stringify(M);
    }
    if (L.ok && R.ok && typeof L.v === "number" && typeof R.v === "number" && base === undefined) return L.v >= R.v ? loc : rem;
    if (loc === null) return base === undefined ? rem : (tL > tR ? loc : rem);
    if (rem === null) return base === undefined ? loc : (tR > tL ? rem : loc);
    if (base === undefined) return rem;
    return tL > tR ? loc : rem;
  };


  // ---------- Supabase REST (no library: works in desktop and mobile Obsidian)
  const req = async (path, opt = {}) => {
    const r = await fetch(URL + path, Object.assign({}, opt, { headers: Object.assign({ apikey: KEY, "Content-Type": "application/json" }, opt.headers || {}) }));
    const txt = await r.text(); let j = null; try { j = txt ? JSON.parse(txt) : null; } catch (e) {}
    if (!r.ok) { const m = j && (j.msg || j.message || j.error_description || j.error) || ("HTTP " + r.status); const e = new Error(m); e.status = r.status; throw e; }
    return j;
  };
  const keep = j => { if (!j || !j.access_token) return null; const a = { access_token: j.access_token, refresh_token: j.refresh_token, expires_at: Date.now() + (j.expires_in || 3600) * 1000, user: { id: j.user.id, email: j.user.email || "" } }; ls.set(AUTH, a); return a; };
  const token = async () => {
    let a = ls.get(AUTH); if (!a) return null;
    if (Date.now() > a.expires_at - 60000) {
      try { a = keep(await req("/auth/v1/token?grant_type=refresh_token", { method: "POST", body: JSON.stringify({ refresh_token: a.refresh_token }) })); }
      catch (e) { if (e.status === 400 || e.status === 401) { ls.set(AUTH, null); set("err", "Signed out: please sign in again"); return null; } throw e; }
    }
    return a;
  };
  C.signIn = async (email, password, create) => {
    if (create) { const j = await req("/auth/v1/signup", { method: "POST", body: JSON.stringify({ email, password }) }); if (!j || !j.access_token) return "check-email"; keep(j); }
    else keep(await req("/auth/v1/token?grant_type=password", { method: "POST", body: JSON.stringify({ email, password }) }));
    const u = C.user(); if (bases.user !== u.id) bases = { user: u.id, rows: {} };
    await C.sync(true);
    return "ok";
  };
  C.signOut = () => { ls.set(AUTH, null); set("off", "Signed out"); };

  // ---------- this device: files in _Data and saved settings
  let bases = { user: null, rows: {} };
  const loadBases = async () => { try { if (await ad().exists(BASEF())) bases = JSON.parse(await ad().read(BASEF())); } catch (e) {} if (!bases.rows) bases.rows = {}; };
  const saveBases = () => ad().write(BASEF(), JSON.stringify(bases)).catch(() => {});
  const local = async k => {
    if (k.startsWith("f:")) { const p = k.slice(2); if (!(await ad().exists(p))) return { v: undefined, t: 0 }; const st = await ad().stat(p); return { v: await ad().read(p), t: st ? st.mtime : 0 }; }
    const v = LS.getItem(k.slice(2)); return { v: v === null ? undefined : v, t: Number((ls.get("occloud:t") || {})[k]) || 0 };
  };
  let quiet = false;
  const apply = async (k, v) => {
    quiet = true;
    try {
      if (k.startsWith("f:")) { const p = k.slice(2); if (v === null) { if (await ad().exists(p)) await ad().remove(p); } else { if (!(await ad().exists("_Data"))) await ad().mkdir("_Data"); await ad().write(p, v); } }
      else { if (v === null) LS.removeItem(k.slice(2)); else LS.setItem(k.slice(2), v); }
    } finally { quiet = false; }
  };
  const wanted = k => (k.startsWith("f:") && isProgFile(k.slice(2))) || (k.startsWith("k:") && isProgKey(k.slice(2)));
  const allLocal = async () => {
    const out = [];
    try { const l = await ad().list("_Data"); for (const f of l.files || []) { const p = f.replace(/^\/+/, ""); if (isProgFile(p)) out.push("f:" + p); } } catch (e) {}
    for (let i = 0; i < LS.length; i++) { const k = LS.key(i); if (isProgKey(k)) out.push("k:" + k); }
    return out;
  };

  // ---------- sync
  const take = async (r, changed) => {
    const k = r.key; if (!wanted(k)) return;
    const L = await local(k), b = bases.rows[k], rem = r.value, tR = Number(r.t) || 0;
    if (b && b.v === rem && b.t === tR && L.v === rem) return;
    const m = mergeText(b ? b.v : undefined, L.v, rem, L.t, tR);
    if (m !== L.v) { await apply(k, m); changed.n++; }
    bases.rows[k] = { v: rem, t: tR };
    if (m === rem) C.dirty.delete(k); else C.dirty.add(k);
  };
  let running = null, again = false;
  C.sync = (first) => {
    if (running) { again = true; return running; }
    running = (async () => {
      try {
        const a = await token(); if (!a) { if (C.state !== "err") set("off"); return; }
        if (bases.user !== a.user.id) { bases = { user: a.user.id, rows: {} }; first = true; }
        if (C.state !== "ok") set("busy", "Syncing…");
        const H = { Authorization: "Bearer " + a.access_token };
        const changed = { n: 0 }, seen = new Set();
        const rows = await req(`/rest/v1/progress?select=key,value,t&or=(key.like.f:_Data/*,key.like.k:*)`, { headers: H });
        for (const r of rows || []) { seen.add(r.key); await take(r, changed); }
        for (const k of await allLocal()) if (!seen.has(k)) { const L = await local(k); const b = bases.rows[k]; if (!b || b.v !== L.v) C.dirty.add(k); }
        // send: new rows only if nobody made them meanwhile, known rows only if unchanged since we looked
        for (let round = 0; round < 4 && C.dirty.size; round++) {
          const keys = [...C.dirty].filter(wanted); C.dirty.clear(); const clash = [];
          for (const k of keys) {
            const L = await local(k); if (L.v === undefined) continue;
            const b = bases.rows[k];
            if (!b) {
              const t = L.t || Date.now();
              const made = await req("/rest/v1/progress?on_conflict=user_id,key&select=key", { method: "POST", headers: Object.assign({ Prefer: "resolution=ignore-duplicates,return=representation" }, H), body: JSON.stringify([{ user_id: a.user.id, key: k, value: L.v, t }]) });
              if (made && made.length) bases.rows[k] = { v: L.v, t }; else clash.push(k);
            } else {
              const t = Math.max(L.t || Date.now(), b.t + 1);
              const done = await req(`/rest/v1/progress?user_id=eq.${a.user.id}&key=eq.${encodeURIComponent(k)}&t=eq.${b.t}&select=key`, { method: "PATCH", headers: Object.assign({ Prefer: "return=representation" }, H), body: JSON.stringify({ value: L.v, t }) });
              if (done && done.length) bases.rows[k] = { v: L.v, t }; else clash.push(k);
            }
          }
          if (clash.length) {
            const back = await req(`/rest/v1/progress?select=key,value,t&key=in.(${clash.map(k => '"' + k.replace(/"/g, '\\"') + '"').map(encodeURIComponent).join(",")})`, { headers: H });
            const got = new Set();
            for (const r of back || []) { got.add(r.key); await take(r, changed); }
            for (const k of clash) if (!got.has(k)) { delete bases.rows[k]; C.dirty.add(k); }
          }
        }
        await saveBases();
        C.last = Date.now(); rawSet.call(LS, LAST, String(C.last));
        set("ok", "Synced " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
        if (changed.n && !first) redraw();
      } catch (e) {
        console.warn("OrgChem cloud", e);
        set("err", navigator.onLine === false ? "Offline: your progress is saved here and will sync later" : "Sync problem: " + (e.message || e));
      } finally { running = null; if (again) { again = false; setTimeout(() => C.sync(), 50); } }
    })();
    return running;
  };
  // progress from another device arrived: redraw open pages (unless you're typing)
  const redraw = () => {
    const busy = () => document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    const go = () => { try { app.workspace.iterateAllLeaves(l => { if (l.view && l.view.getViewType && l.view.getViewType() === "markdown" && l.view.previewMode) l.view.previewMode.rerender(true); }); } catch (e) {} try { new Notice("☁️ Progress from your other device is here.", 4000); } catch (e) {} };
    if (!busy()) go(); else setTimeout(redraw, 2000);
  };

  // ---------- automatic: soon after you save, on coming back to Obsidian, and every 30 s
  let timer = null;
  C.soon = (ms) => { if (!C.user()) return; clearTimeout(timer); timer = setTimeout(() => C.sync(), ms || 2500); };
  const stampKey = k => { const T = ls.get("occloud:t") || {}; T["k:" + k] = Date.now(); rawSet.call(LS, "occloud:t", JSON.stringify(T)); };
  Storage.prototype.setItem = function (k, v) { rawSet.call(this, k, v); if (this === LS && !quiet && isProgKey(k)) { stampKey(k); C.soon(); } };
  Storage.prototype.removeItem = function (k) { rawRemove.call(this, k); if (this === LS && !quiet && isProgKey(k)) { stampKey(k); C.soon(); } };
  const A = ad(), w = A.write.bind(A);
  A.write = async function (p, data, o) { const r = await w(p, data, o); if (!quiet && isProgFile(String(p).replace(/^\/+/, ""))) C.soon(); return r; };
  setInterval(() => { if (C.user() && !document.hidden) C.sync(); }, 30000);
  document.addEventListener("visibilitychange", () => { if (!C.user()) return; if (document.hidden) { clearTimeout(timer); C.sync(); } else C.sync(); });
  window.addEventListener("focus", () => { if (C.user() && Date.now() - C.last > 3000) C.sync(); });
  window.addEventListener("online", () => C.user() && C.sync());

  // ---------- a small status chip in the Back bar, and the sign-in box
  C.chip = (host) => {
    const el = host.createEl ? host.createEl("a", { cls: "oc-cloud-chip", attr: { href: "#" } }) : host.appendChild(document.createElement("a"));
    const paint = () => { const u = C.user(); el.className = "oc-cloud-chip " + (u ? (C.state === "err" ? "is-err" : "is-on") : "is-off"); el.textContent = u ? (C.state === "err" ? "☁ Sync problem" : C.state === "busy" ? "☁ Syncing…" : "☁ Synced") : "☁ Sign in to sync"; el.title = u ? (C.msg || "") + " · " + u.email + " · click to sign out" : "Sync your progress with your phone, the website and your other devices"; };
    paint(); const off = C.on(paint);
    el.onclick = e => { e.preventDefault(); C.user() ? (confirm("Sign out of sync on this device? Your progress stays here.") && C.signOut()) : C.dialog(); };
    return off;
  };
  C.dialog = () => {
    const bg = document.body.createDiv({ cls: "oc-cloud-bg" });
    bg.innerHTML = `<form class="oc-cloud-box"><h3>☁️ Sync across devices</h3><p>Sign in with the same account you use on the OrgChem website (or Crystal Forge). After this, your progress saves to the cloud by itself and appears on your phone, the website and the desktop app.</p>
      <input type="email" placeholder="Email" required autocomplete="username"><input type="password" placeholder="Password" required autocomplete="current-password"><div class="oc-cloud-msg"></div>
      <div class="oc-cloud-row"><button type="submit" class="mod-cta">Sign in</button><button type="button" class="oc-cloud-new">Create account</button><button type="button" class="oc-cloud-x">Cancel</button></div></form>`;
    const f = bg.querySelector("form"), [em, pw] = f.querySelectorAll("input"), msg = f.querySelector(".oc-cloud-msg");
    const go = async create => { msg.textContent = create ? "Creating your account…" : "Signing in…"; try { const r = await C.signIn(em.value.trim(), pw.value, create); if (r === "check-email") { msg.textContent = "Account made. Confirm it from the email, then sign in."; return; } bg.remove(); try { new Notice("☁️ Signed in. Your progress now syncs by itself.", 5000); } catch (e) {} } catch (e) { msg.textContent = e.message || String(e); } };
    f.onsubmit = e => { e.preventDefault(); go(false); };
    f.querySelector(".oc-cloud-new").onclick = () => f.reportValidity() && go(true);
    f.querySelector(".oc-cloud-x").onclick = () => bg.remove();
    bg.onclick = e => { if (e.target === bg) bg.remove(); };
    em.focus();
  };
  if (!document.getElementById("oc-cloud-css")) { const s = document.createElement("style"); s.id = "oc-cloud-css"; s.textContent = `.oc-cloud-chip{float:right;font-size:.8em;padding:1px 9px;border-radius:999px;text-decoration:none!important;border:1px solid var(--background-modifier-border);color:var(--text-muted)!important}.oc-cloud-chip.is-on{color:#34d399!important;border-color:#34d39966}.oc-cloud-chip.is-off{color:var(--text-accent)!important;border-color:var(--text-accent)}.oc-cloud-chip.is-err{color:#f87171!important;border-color:#f8717166}.oc-cloud-bg{position:fixed;inset:0;background:#0008;z-index:9999;display:flex;align-items:center;justify-content:center}.oc-cloud-box{background:var(--background-primary);padding:20px 22px;border-radius:14px;max-width:420px;width:92%;display:flex;flex-direction:column;gap:9px;box-shadow:0 10px 40px #0007}.oc-cloud-box h3{margin:0}.oc-cloud-box p{margin:0;color:var(--text-muted);font-size:.9em}.oc-cloud-row{display:flex;gap:8px;flex-wrap:wrap}.oc-cloud-msg{min-height:1.2em;font-size:.85em;color:var(--text-accent)}`; document.head.append(s); }

  loadBases().then(() => { if (C.user()) setTimeout(() => C.sync(), 1500); });
})();
