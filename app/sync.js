// OrgChem web: progress sync between devices through your own free Supabase project.
// Every saved file and setting is one row (key, value, time) that only your account can read or write.
// Logs are merged, never overwritten, so using the laptop and phone on the same day loses nothing.
(function () {
  "use strict";
  const Store = window.OCStore, V = window.OCVault;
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

  const S = {
    SQL, client: null, user: null, state: "off", msg: "", lastSync: 0, dirty: new Set(), timer: null, pulling: null,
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
      this.client = window.supabase.createClient(c.url, c.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: "sb-orgchem-auth" } });
      const { data } = await this.client.auth.getSession();
      this.user = data && data.session ? data.session.user : null;
      this.client.auth.onAuthStateChange((ev, session) => { this.user = session ? session.user : null; if (ev === "SIGNED_IN") this.syncNow(); });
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
    async signOut() { if (this.client) await this.client.auth.signOut(); this.user = null; this.set("off", "Signed out"); },
    keyOf(kind, k) { return (kind === "f" ? "f:" : "k:") + k; },
    // ---- pull rows changed since the last pull and merge them in
    async pull(full) {
      if (!this.client || !this.user) return 0;
      if (this.pulling) return this.pulling;
      this.pulling = (async () => {
        const since = full ? null : Store.meta("sbSince");
        const files = {}, kv = {};
        let from = 0, newest = since, n = 0;
        while (true) {
          let q = this.client.from("progress").select("key,value,t,updated_at").order("updated_at", { ascending: true }).range(from, from + 499);
          if (since) q = q.gte("updated_at", new Date(new Date(since).getTime() - 5000).toISOString());
          const { data, error } = await q;
          if (error) throw error;
          for (const r of data) {
            if (r.key.startsWith("f:")) files[r.key.slice(2)] = r.value === null ? { text: "", t: r.t, del: true } : { text: r.value, t: Number(r.t) };
            else if (r.key.startsWith("k:")) kv[r.key.slice(2)] = { v: r.value, t: Number(r.t) };
            if (!newest || r.updated_at > newest) newest = r.updated_at;
            n++;
          }
          if (data.length < 500) break;
          from += 500;
        }
        // merge; anything where the merged result differs from what came down goes back up (e.g. joined logs)
        const before = new Map(); for (const p of Object.keys(files)) before.set(p, files[p].text);
        const res = await Store.merge({ files, kv });
        for (const [p, txt] of before) { const cur = Store.mem.files.get(p); if (cur && cur.text !== txt) this.dirty.add(this.keyOf("f", p)); }
        if (newest) Store.meta("sbSince", newest);
        if (res.files) V.reindex();
        return res.files + res.kv;
      })();
      try { return await this.pulling; } finally { this.pulling = null; }
    },
    async push() {
      if (!this.client || !this.user || !this.dirty.size) return 0;
      const keys = [...this.dirty]; this.dirty.clear();
      const rows = [];
      for (const k of keys) {
        if (k.startsWith("f:")) { const r = Store.mem.files.get(k.slice(2)); if (r) rows.push({ key: k, value: r.del ? null : r.text, t: r.t || Date.now() }); }
        else { const r = Store.mem.kv.get(k.slice(2)); if (r) rows.push({ key: k, value: r.v, t: r.t || Date.now() }); }
      }
      for (let i = 0; i < rows.length; i += 200) {
        const { error } = await this.client.from("progress").upsert(rows.slice(i, i + 200).map(r => Object.assign({ user_id: this.user.id }, r)), { onConflict: "user_id,key" });
        if (error) { for (const k of keys) this.dirty.add(k); throw error; }
      }
      return rows.length;
    },
    async syncNow(firstTime) {
      try {
        if (!(await this.connect()) || !this.user) { this.set(this.config() ? "off" : "off", this.config() ? "Not signed in" : ""); return; }
        this.set("busy", "Syncing…");
        if (firstTime || !Store.meta("sbEver")) {
          // first sync on this device: send everything that's saved here
          for (const k of Store.mem.files.keys()) this.dirty.add(this.keyOf("f", k));
          for (const k of Store.mem.kv.keys()) this.dirty.add(this.keyOf("k", k));
        }
        const got = await this.pull(!Store.meta("sbEver"));
        await this.push();
        Store.meta("sbEver", 1);
        this.lastSync = Date.now(); Store.meta("lastSync", this.lastSync);
        this.setup = false;
        this.set("ok", "Synced " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
        if (got && !firstTime) this.offerRefresh(got);
      } catch (e) {
        console.warn("sync", e);
        this.setup = /permission denied|does not exist|schema cache|42501|42P01|PGRST205/i.test((e && (e.message + " " + (e.code || ""))) || "");
        this.set("err", navigator.onLine ? "Sync problem: " + (e.message || e) : "Offline: changes are saved here and will sync later");
      }
    },
    offerRefresh(n) {
      const busy = document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
      if (!busy && window.OC && window.OC.current && Date.now() - (this.lastNav || 0) < 15000) { window.OC.rerender(); return; }
      const box = document.createElement("span");
      box.append("Progress from your other device arrived. ");
      const b = document.createElement("a"); b.href = "#"; b.textContent = "Refresh page"; b.style.fontWeight = "700"; b.onclick = e => { e.preventDefault(); window.OC.rerender(); };
      box.append(b); new Notice(box, 9000);
    },
    schedule() { clearTimeout(this.timer); this.timer = setTimeout(() => this.syncNow(), 2500); },
    start() {
      Store.on(ev => {
        if (ev.type === "kv") { this.dirty.add(this.keyOf("k", ev.key)); if (this.user) this.schedule(); }
        if (ev.type === "file") { this.dirty.add(this.keyOf("f", ev.path)); if (this.user) this.schedule(); }
      });
      if (!this.config()) { this.set("off"); return; }
      this.syncNow();
      setInterval(() => { if (!document.hidden && this.user) this.syncNow(); }, 90e3);
      document.addEventListener("visibilitychange", () => { if (this.user) { if (document.hidden) this.push().catch(() => {}); else this.syncNow(); } });
      window.addEventListener("online", () => this.user && this.syncNow());
      window.addEventListener("hashchange", () => { this.lastNav = Date.now(); });
    },
  };
  window.OCSync = S;
})();
