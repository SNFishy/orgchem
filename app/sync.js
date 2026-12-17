// OrgChem web: automatic progress sync between devices (laptop, phone, desktop app) through one Supabase account,
// the same account as Crystal Forge and the other revision apps. Sign in once; after that there is nothing to press:
//   - every change you make (a ticked paper, a flashcard, a drill, a chapter) is sent a second or two later,
//     and straight away when you leave the page or close the app;
//   - your other devices' progress is fetched when the app opens, whenever you come back to it, and every 20 s
//     while it's open, and the page you're on redraws itself with it.
// Every saved file and setting is one row (key, value, time) in the "progress" table that only your account can read.
// Merging is three-way against the copy both devices last agreed on, item by item inside JSON (each paper, each card,
// each tick), so work done on two devices is all kept, and something you untick on one device stays unticked.
(function () {
  "use strict";
  const Store = window.OCStore, V = window.OCVault;
  const NS = "";              // this app's rows in the shared table (OrgChem's are the unprefixed f:/k: rows)
  const KV_OK = { test: k => !/^(phys:|astro:|engrev:|er:|cf[.:]|s2:|sc[.:]|ss:|sb-|supabase|px-cloud-)/.test(k) };  // other apps' settings on this address stay out
  const CFG_KEY = "ocapp:sb";
  const SQL = `create table if not exists public.progress (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  key text not null,
  value text,
  t bigint not null default 0,
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);
alter table public.progress enable row level security;
drop policy if exists "own rows" on public.progress;
create policy "own rows" on public.progress for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
create or replace function public.touch_progress() returns trigger
  language plpgsql as $$ begin new.updated_at = now(); return new; end $$;
drop trigger if exists progress_touch on public.progress;
create trigger progress_touch before insert or update on public.progress
  for each row execute function public.touch_progress();
create index if not exists progress_updated on public.progress (user_id, updated_at);
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.progress to authenticated;`;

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

  // ---------- this device's copy
  const isFile = k => k.startsWith("f:");
  const local = k => {
    if (isFile(k)) { const r = Store.mem.files.get(k.slice(2)); return r ? { v: r.del ? null : r.text, t: r.t || 0 } : { v: undefined, t: 0 }; }
    const r = Store.mem.kv.get(k.slice(2)); return r ? { v: r.v, t: r.t || 0 } : { v: undefined, t: 0 };
  };
  const apply = async (k, v, t) => {
    if (isFile(k)) {
      const p = k.slice(2), cur = Store.mem.files.get(p);
      const rec = v === null ? { text: "", t, del: true } : { text: v, t };
      if (cur && cur.base) rec.base = cur.base;
      await Store.fileApply(p, rec);
    } else await Store.kvApply(k.slice(2), { v, t });
  };
  const wanted = k => isFile(k) || (k.startsWith("k:") && KV_OK.test(k.slice(2)));
  // the base: the account's copy as this device last saw it, and its time stamp (a write only goes through if the
  // account's copy still has that stamp, so two devices saving at the same moment can't overwrite each other)
  const baseOf = k => { const b = Store.meta("sbBase:" + NS + k); return b && typeof b === "object" ? b.v : undefined; };
  const baseT = k => { const b = Store.meta("sbBase:" + NS + k); return b && typeof b === "object" ? b.t : undefined; };
  const setBase = (k, v, t) => { const b = Store.meta("sbBase:" + NS + k); if (!b || b.v !== v || b.t !== t) Store.meta("sbBase:" + NS + k, { v, t }); };

  const S = {
    SQL, NS, client: null, user: null, state: "off", msg: "", lastSync: 0, dirty: new Set(), timer: null, running: null, again: false, merge3, mergeText,
    config() {
      const baked = window.OC_CONFIG && window.OC_CONFIG.supabaseUrl ? { url: window.OC_CONFIG.supabaseUrl, key: window.OC_CONFIG.supabaseKey } : null;
      try { const c = JSON.parse(localStorage.getItem(CFG_KEY) || "null"); if (c && c.url && c.key) return c; } catch (e) {}
      return baked;
    },
    setConfig(c) { if (c) localStorage.setItem(CFG_KEY, JSON.stringify(c)); else localStorage.removeItem(CFG_KEY); this.client = null; this.user = null; },
    set(state, msg) { this.state = state; this.msg = msg || ""; this.paintDot(); Store.emit({ type: "sync", state }); },
    paintDot() {
      const map = { ok: "is-ok", busy: "is-busy", err: "is-err" };
      for (const d of document.querySelectorAll(".oc-syncdot")) { d.className = "oc-syncdot " + (map[this.state] || ""); d.title = this.msg || ""; }
    },
    async loadLib() {
      if (window.supabase) return;
      await new Promise((res, rej) => { const s = document.createElement("script"); s.src = "app/vendor/supabase.js"; s.onload = res; s.onerror = () => rej(new Error("Couldn't load the sync library")); document.head.append(s); });
    },
    async connect() {
      const c = this.config(); if (!c) { this.set("off"); return null; }
      if (this.client) return this.client;
      await this.loadLib();
      // requests made while the page is closing still get sent (keepalive), so a tick made just before you switch
      // to your phone isn't left behind
      const fetchKA = (url, opt) => { opt = opt || {}; if (document.visibilityState === "hidden" && (!opt.body || String(opt.body).length < 60000)) opt = Object.assign({}, opt, { keepalive: true }); return fetch(url, opt); };
      this.client = window.supabase.createClient(c.url, c.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: "sb-orgchem-auth" }, global: { fetch: fetchKA } });
      const { data } = await this.client.auth.getSession();
      this.user = data && data.session ? data.session.user : null;
      this.client.auth.onAuthStateChange((ev, session) => {
        const was = this.user && this.user.id; this.user = session ? session.user : null;
        if (ev === "SIGNED_IN" && (!was || was !== this.user.id)) this.syncNow(true);
        if (ev === "SIGNED_OUT") this.set("off", "Not signed in");
      });
      return this.client;
    },
    async signIn(email, password, create) {
      await this.connect();
      const fn = create ? this.client.auth.signUp({ email, password }) : this.client.auth.signInWithPassword({ email, password });
      const { data, error } = await fn;
      if (error) throw error;
      this.user = data.user || (data.session && data.session.user) || null;
      if (create && !data.session) return "check-email";
      await this.syncNow(true);
      return "ok";
    },
    async signOut() { if (this.client) await this.client.auth.signOut(); this.user = null; Store.meta("sbSince", null); Store.meta("sbFull", 0); this.set("off", "Signed out"); },
    query() {
      let q = this.client.from("progress").select("key,value,t,updated_at");
      return NS ? q.like("key", NS + "%") : q.or("key.like.f:*,key.like.k:*");
    },
    // one row from the account: merge it into this device; if this device has more, it goes back up
    async take(r, seen) {
      const k = r.key.slice(NS.length); if (!wanted(k)) return 0;
      if (seen) seen.add(k);
      const rem = r.value, tR = Number(r.t) || 0, L = local(k), base = baseOf(k);
      if (rem === base && baseT(k) === tR && L.v === base) return 0;
      const m = mergeText(base, L.v, rem, L.t, tR);
      let got = 0;
      if (m !== L.v) { await apply(k, m, m === rem ? Math.max(tR, 1) : Date.now()); got = isFile(k) ? 2 : 1; }
      setBase(k, rem, tR);
      if (m === rem) this.dirty.delete(k); else this.dirty.add(k);
      return got;
    },
    // ---- fetch rows changed since the last fetch (or all of them) and merge each into this device
    async pull(full) {
      const since = full ? null : Store.meta("sbSince");
      let newest = since, got = 0, files = 0, from = 0;
      const seen = new Set();
      while (true) {
        let q = this.query().order("updated_at", { ascending: true }).range(from, from + 499);
        if (since) q = q.gte("updated_at", new Date(new Date(since).getTime() - 30000).toISOString());
        const { data, error } = await q;
        if (error) throw error;
        for (const r of data) {
          if (!newest || r.updated_at > newest) newest = r.updated_at;
          const g = await this.take(r, seen); if (g) { got++; if (g === 2) files++; }
        }
        if (data.length < 500) break;
        from += 500;
      }
      if (full) {
        // anything saved here that the account doesn't have yet, or that changed here since it last matched
        for (const p of Store.mem.files.keys()) { const k = "f:" + p; if (!seen.has(k) && local(k).v !== baseOf(k)) this.dirty.add(k); }
        for (const n of Store.mem.kv.keys()) { const k = "k:" + n; if (wanted(k) && !seen.has(k) && local(k).v !== baseOf(k)) this.dirty.add(k); }
        Store.meta("sbFull", Date.now());
      }
      if (newest) Store.meta("sbSince", newest);
      if (files) V.reindex();
      return got;
    },
    // re-read a few rows that another device changed while this one was saving
    async pullKeys(keys) {
      let got = 0, files = 0;
      for (let i = 0; i < keys.length; i += 100) {
        const { data, error } = await this.client.from("progress").select("key,value,t").in("key", keys.slice(i, i + 100).map(k => NS + k));
        if (error) throw error;
        const back = new Set();
        for (const r of data) { back.add(r.key.slice(NS.length)); const g = await this.take(r); if (g) { got++; if (g === 2) files++; } }
        // not in the account at all (removed there): send it again as new
        for (const k of keys.slice(i, i + 100)) if (!back.has(k)) { Store.metaDel("sbBase:" + NS + k); this.dirty.add(k); }
      }
      if (files) V.reindex();
      return got;
    },
    // ---- send this device's changes. Rows the account already has are only overwritten if nobody else changed them
    // since this device last looked; otherwise they're merged again and re-sent.
    async push() {
      let got = 0;
      for (let round = 0; round < 4 && this.dirty.size; round++) {
        const keys = [...this.dirty].filter(wanted); this.dirty.clear();
        const fresh = [], known = [], clash = [];
        for (const k of keys) {
          const L = local(k); if (L.v === undefined) continue;
          const bt = baseT(k);
          if (bt === undefined) fresh.push({ k, row: { user_id: this.user.id, key: NS + k, value: L.v, t: L.t || Date.now() } });
          else known.push({ k, v: L.v, t: Math.max(L.t || Date.now(), bt + 1), bt });
        }
        try {
          for (let i = 0; i < fresh.length; i += 200) {
            const part = fresh.slice(i, i + 200);
            const { data, error } = await this.client.from("progress").upsert(part.map(x => x.row), { onConflict: "user_id,key", ignoreDuplicates: true }).select("key");
            if (error) throw error;
            const made = new Set((data || []).map(r => r.key));
            for (const x of part) { if (made.has(x.row.key)) setBase(x.k, x.row.value, x.row.t); else clash.push(x.k); }
          }
          for (let i = 0; i < known.length; i += 6) {
            await Promise.all(known.slice(i, i + 6).map(async x => {
              const { data, error } = await this.client.from("progress").update({ value: x.v, t: x.t }).eq("user_id", this.user.id).eq("key", NS + x.k).eq("t", x.bt).select("key");
              if (error) throw error;
              if (data && data.length) setBase(x.k, x.v, x.t); else clash.push(x.k);
            }));
          }
        } catch (e) { for (const k of keys) this.dirty.add(k); throw e; }
        if (clash.length) got += await this.pullKeys(clash);
      }
      return got;
    },
    // one sync at a time; a change made during a sync gets its own sync straight after
    syncNow(firstTime) {
      if (this.running) { this.again = true; if (firstTime) this.againFull = true; return this.running; }
      this.running = this.run(firstTime).finally(() => {
        this.running = null;
        if (this.again) { const f = this.againFull; this.again = false; this.againFull = false; this.syncNow(f); }
      });
      return this.running;
    },
    async run(firstTime) {
      try {
        if (!(await this.connect()) || !this.user) { this.set("off", this.config() ? "Not signed in" : ""); return; }
        if (Store.meta("sbUser") !== this.user.id) {
          // a different account (or the first sign-in) on this device: start the comparison afresh, losing nothing
          for (const k of [...Store.mem.meta.keys()]) if (k.startsWith("sbBase:")) Store.metaDel(k);
          Store.meta("sbSince", null); Store.meta("sbFull", 0); Store.meta("sbUser", this.user.id); firstTime = true;
        }
        if (this.state !== "ok") this.set("busy", "Syncing…");
        const full = firstTime || Date.now() - (Store.meta("sbFull") || 0) > 6 * 3600e3;
        let got = await this.pull(full);
        got += await this.push();
        this.lastSync = Date.now(); Store.meta("lastSync", this.lastSync);
        this.setup = false;
        this.set("ok", "Synced " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
        if (got) this.refresh(got);
      } catch (e) {
        console.warn("sync", e);
        this.setup = /permission denied|does not exist|schema cache|42501|42P01|PGRST205/i.test((e && (e.message + " " + (e.code || ""))) || "");
        this.set("err", navigator.onLine ? "Sync problem: " + (e.message || e) : "Offline: changes are saved here and will sync when you're back online");
      }
    },
    // progress from another device arrived: redraw the page you're on, unless you're typing or reviewing cards
    refresh(n) {
      Store.emit({ type: "remote", n });
      const busy = () => (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) || (document.activeElement && document.activeElement.isContentEditable) || document.body.classList.contains("oc-modal-open");
      const go = () => { if (window.OC && window.OC.current && window.OC.rerender) window.OC.rerender(); };
      if (!busy()) { go(); return; }
      clearTimeout(this.redraw);
      const wait = () => { this.redraw = setTimeout(() => busy() ? wait() : go(), 1500); };
      wait();
    },
    schedule(ms) { clearTimeout(this.timer); this.timer = setTimeout(() => this.syncNow(), ms == null ? 1200 : ms); },
    flush() { if (this.user && this.dirty.size) { clearTimeout(this.timer); this.syncNow(); } },
    start() {
      Store.on(ev => {
        if (ev.type === "kv") { const k = "k:" + ev.key; if (wanted(k)) { this.dirty.add(k); if (this.user) this.schedule(); } }
        if (ev.type === "file") { this.dirty.add("f:" + ev.path); if (this.user) this.schedule(); }
      });
      if (!this.config()) { this.set("off"); return; }
      this.syncNow();
      setInterval(() => { if (!document.hidden && this.user && navigator.onLine !== false) this.syncNow(); }, 20e3);
      document.addEventListener("visibilitychange", () => { if (!this.user) return; if (document.hidden) this.flush(); else this.syncNow(); });
      window.addEventListener("pagehide", () => this.flush());
      window.addEventListener("focus", () => { if (this.user && Date.now() - this.lastSync > 2000) this.syncNow(); });
      window.addEventListener("online", () => this.user && this.syncNow());
      window.addEventListener("hashchange", () => { this.lastNav = Date.now(); });
      // signed in or out in another tab or app on this address (OrgChem, Physics, Crystal Forge...)
      window.addEventListener("storage", e => { if (e.key === "sb-orgchem-auth" && !!e.newValue !== !!this.user) { this.client = null; this.user = null; this.connect().then(() => this.syncNow()).catch(() => {}); } });
    },
  };
  window.OCSync = S;
})();
