// Physics web: the app's own pages: More (phone menu) and Settings (sync, backups, import, install).
(function () {
  "use strict";
  const Store = window.OCStore, V = window.OCVault, Sync = window.OCSync, R = window.OCRender;
  const esc = R.esc;
  let installEvt = null;
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; });
  const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const fmtTime = t => t ? new Date(t).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "never";
  const fmtSize = n => n > 1e6 ? (n / 1e6).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1e3)) + " KB";

  const download = (name, text) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "application/json" }));
    a.download = name; document.body.append(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  };
  const header = (el, title, crumb) => {
    el.innerHTML = `<div class="el-div"><div class="callout" data-callout="site"><div class="callout-content"><p>
      <a class="internal-link" data-href="00 Home" href="#/00 Home">⚛ Physics</a>
      <a class="internal-link" data-href="Search" href="#/Search">Search notes, definitions, equations…</a>
      <a class="internal-link" data-href="Modules" href="#/Modules">Modules</a>
      <a class="internal-link" data-href="Specification" href="#/Specification">Spec</a>
      <a class="internal-link" data-href="Trainers" href="#/Trainers">Trainers</a>
      <a class="internal-link" data-href="Look Up" href="#/Look Up">Look Up</a>
      <a class="internal-link" data-href="Exams" href="#/Exams">Exams</a>
      <a class="internal-link" data-href="3D Models" href="#/3D Models">3D</a>
      <a class="internal-link" data-href="To-Do" href="#/To-Do">To-Do</a>
      <a class="internal-link" data-href="Progress" href="#/Progress">Progress</a></p></div></div></div>
      <div class="el-h1"><h1>${esc(title)}</h1></div>`;
  };

  // ---------- importing
  const MINE = ["results", "ticks", "mistakes", "settings", "specrag", "activity", "todo", "focus", "working", "mocks", "plan"];
  const importText = async (text, fname) => {
    let j; try { j = JSON.parse(text); } catch (e) { throw new Error("That file isn't a backup or an Obsidian export."); }
    if (j && j.app === "physics-web") { await Store.backup("before import"); const r = await Store.merge(j); V.reindex(); return `Backup merged in: ${r.files} files and ${r.kv} settings updated.`; }
    if (j && j.app === "physics-obsidian") {
      await Store.backup("before Obsidian import");
      const now = Date.now(); let nf = 0, nk = 0;
      for (const [k, v] of Object.entries(j.ls || {})) { await Store.kvApply(k, { v: String(v), t: now }); Store.emit({ type: "kv", key: k }); nk++; }
      for (const [p, text] of Object.entries(j.files || {})) {
        const cur = Store.mem.files.get(p);
        const inc = { text: String(text), t: now };
        if (p.endsWith(".md")) inc.base = "obsidian";
        const merged = p.endsWith(".md") ? inc : Store.mergeFile(p, cur, inc, false);
        await Store.fileApply(p, merged); Store.emit({ type: "file", path: p }); nf++;
      }
      V.reindex(); V.cache.clear();
      return `Imported from Obsidian: ${nf} progress files and ${nk} saved settings.`;
    }
    const base = String(fname || "").replace(/\.json$/i, "").toLowerCase();
    if (MINE.includes(base)) {
      await Store.backup("before Obsidian import");
      const p = "_My Data/" + base + ".json";
      const cur = Store.mem.files.get(p), inc = { text: JSON.stringify(j), t: Date.now() - 1 };
      const m = cur && !cur.del ? Store.mergeFile(p, cur, inc) : inc;
      if (m !== cur) { await Store.fileApply(p, m); Store.emit({ type: "file", path: p }); }
      V.reindex(); V.cache.clear();
      return `Merged ${base}.json from Obsidian (nothing here was removed).`;
    }
    throw new Error("That file isn't a backup or an Obsidian export.");
  };

  const settings = {
    title: "Settings",
    async render(el, comp) {
      header(el, "Settings");
      const wrap = el.createDiv({ cls: "oc-set" });
      const c = Store.counts();
      const card = (title, cls) => { const s = wrap.createDiv({ cls: "oc-set-card " + (cls || "") }); s.createEl("h2", { text: title }); return s; };

      // --- sync
      const sy = card("Sync across devices", "oc-set-sync");
      const cfg = Sync.config();
      const st = sy.createEl("p", { cls: "oc-set-status" });
      const paint = () => { st.innerHTML = `<i class="oc-syncdot ${Sync.state === "ok" ? "is-ok" : Sync.state === "err" ? "is-err" : Sync.state === "busy" ? "is-busy" : ""}"></i> ${esc(!cfg ? "Not set up yet. Progress is saved on this device." : !Sync.user ? "Set up. Sign in to sync this device." : (Sync.msg || "Signed in") + " · " + (Sync.user.email || ""))}`; };
      paint(); comp.register(Store.on(ev => { if (ev.type === "sync") paint(); }));
      if (!cfg) {
        sy.createEl("p", { cls: "oc-set-hint", text: "Paste your Supabase project's URL and anon (publishable) key. They're in Supabase under Project Settings → API." });
        const f = sy.createEl("form", { cls: "oc-set-form" });
        const u = f.createEl("input", { type: "url", placeholder: "https://xxxx.supabase.co", attr: { required: true, "aria-label": "Supabase URL" } });
        const k = f.createEl("input", { type: "text", placeholder: "anon / publishable key", attr: { required: true, "aria-label": "Supabase anon key", autocomplete: "off" } });
        f.createEl("button", { cls: "oc-btn", text: "Save", type: "submit" });
        f.onsubmit = e => { e.preventDefault(); Sync.setConfig({ url: u.value.trim().replace(/\/$/, ""), key: k.value.trim() }); window.OC.rerender(); };
        const d = sy.createEl("details", { cls: "oc-set-sql" });
        d.createEl("summary", { text: "Database setup (run once in Supabase → SQL Editor)" });
        const pre = d.createEl("pre"); pre.createEl("code", { text: Sync.SQL });
        const cb = d.createEl("button", { cls: "oc-btn is-quiet", text: "Copy SQL" }); cb.onclick = () => navigator.clipboard.writeText(Sync.SQL).then(() => new Notice("SQL copied"));
      } else {
        await Sync.connect().catch(() => {});
        if (!Sync.user) {
          const f = sy.createEl("form", { cls: "oc-set-form" });
          const em = f.createEl("input", { type: "email", placeholder: "Email", attr: { required: true, autocomplete: "email", "aria-label": "Email" } });
          const pw = f.createEl("input", { type: "password", placeholder: "Password (8+ characters)", attr: { required: true, minlength: 8, autocomplete: "current-password", "aria-label": "Password" } });
          const bi = f.createEl("button", { cls: "oc-btn", text: "Sign in", type: "submit" });
          const bu = f.createEl("button", { cls: "oc-btn is-quiet", text: "Create account", type: "button" });
          const msg = sy.createEl("p", { cls: "oc-set-hint" });
          const go = async create => {
            if (!em.value || pw.value.length < 8) { msg.textContent = "Enter your email and a password of 8 or more characters."; return; }
            bi.disabled = bu.disabled = true; msg.textContent = create ? "Creating your account…" : "Signing in…";
            try { const r = await Sync.signIn(em.value.trim(), pw.value, create); if (r === "check-email") msg.textContent = "Account made. Open the confirmation email Supabase sent, then sign in here."; else window.OC.rerender(); }
            catch (e) { msg.textContent = e.message || String(e); }
            bi.disabled = bu.disabled = false;
          };
          f.onsubmit = e => { e.preventDefault(); go(false); };
          bu.onclick = () => go(true);
          sy.createEl("p", { cls: "oc-set-hint", text: "Sign in with the same account on your laptop, phone and the desktop app and your progress follows you. It is the same account as OrgChem and Crystal Forge, so if you are signed in there you are signed in here. Your progress is only readable by you." });
        } else {
          const row = sy.createDiv({ cls: "oc-set-row" });
          row.createEl("button", { cls: "oc-btn", text: "Sync now" }).onclick = async () => { await Sync.syncNow(); paint(); };
          row.createEl("button", { cls: "oc-btn is-quiet", text: "Sign out" }).onclick = async () => { await Sync.signOut(); window.OC.rerender(); };
          sy.createEl("p", { cls: "oc-set-hint", text: `Last synced ${fmtTime(Store.meta("lastSync"))}. Changes sync a few seconds after you make them, and when you come back to the app.` });
        }
        const d = sy.createEl("details", { cls: "oc-set-sql" });
        d.createEl("summary", { text: "Change sync project" });
        d.createEl("button", { cls: "oc-btn is-quiet", text: "Forget this Supabase project on this device" }).onclick = () => { Sync.setConfig(null); window.OC.rerender(); };
      }

      // --- install
      const ins = card("Install the app", "oc-set-install");
      if (isStandalone()) ins.createEl("p", { text: "You're using the installed app. It opens in its own window and works offline for every page you've visited." });
      else {
        ins.createEl("p", { text: "Install Physics so it opens in its own window from your desktop, Start menu or home screen, like a normal app." });
        const row = ins.createDiv({ cls: "oc-set-row" });
        const b = row.createEl("button", { cls: "oc-btn", text: "Install app" });
        b.onclick = async () => {
          if (installEvt) { installEvt.prompt(); const r = await installEvt.userChoice; if (r.outcome === "accepted") { installEvt = null; b.textContent = "Installed ✓"; b.disabled = true; } }
          else new Notice(/iPhone|iPad/.test(navigator.userAgent) ? "On iPhone: tap the Share button in Safari, then Add to Home Screen." : "Use your browser's menu: Install Physics (Chrome/Edge: the install icon at the right of the address bar). On iPhone: Share, then Add to Home Screen.", 9000);
        };
        row.createSpan({ cls: "oc-set-hint", text: /iPhone|iPad/.test(navigator.userAgent) ? "iPhone: Share → Add to Home Screen" : "Chrome or Edge on Windows, Android and Mac" });
      }
      const off = ins.createDiv({ cls: "oc-set-row" });
      const ob = off.createEl("button", { cls: "oc-btn is-quiet", text: "Save every page for offline" });
      const os = off.createSpan({ cls: "oc-set-hint", text: "Downloads the whole site (about 15 MB) so it all works with no internet." });
      ob.onclick = () => window.OCOffline ? window.OCOffline.all(ob, os) : new Notice("Offline saving needs the installed site (https).");

      // --- backups
      const bk = card("Backups", "oc-set-backups");
      bk.createEl("p", { text: `This device holds ${c.files} progress files and ${c.kv} saved settings. ${Store.persisted ? "The browser has agreed to keep them permanently." : "A copy is kept every day below; download one now and then to be extra safe."}` });
      const row = bk.createDiv({ cls: "oc-set-row" });
      row.createEl("button", { cls: "oc-btn", text: "Download backup" }).onclick = () => { download(`Physics backup ${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(Store.snapshot())); Store.backup("download"); };
      const fi = row.createEl("input", { type: "file", attr: { accept: ".json,application/json", hidden: true, multiple: true } });
      row.createEl("button", { cls: "oc-btn is-quiet", text: "Import a backup or Obsidian export" }).onclick = () => fi.click();
      const im = bk.createEl("p", { cls: "oc-set-hint" });
      fi.onchange = async () => { const fl = [...fi.files]; if (!fl.length) return; im.textContent = "Importing…"; const out = []; for (const f of fl) { try { out.push(await importText(await f.text(), f.name)); } catch (e) { out.push(f.name + ": " + e.message); } } im.textContent = out.join(" "); new Notice(im.textContent); Sync.schedule && Sync.user && Sync.schedule(); fi.value = ""; };
      const list = await Store.backups();
      if (list.length) {
        const t = bk.createEl("table", { cls: "oc-set-table" });
        t.createEl("thead").createEl("tr").innerHTML = "<th>Saved on this device</th><th>Size</th><th></th>";
        const tb = t.createEl("tbody");
        for (const b of list.slice(0, 10)) {
          const tr = tb.createEl("tr");
          tr.createEl("td", { text: fmtTime(b.at) + (b.reason && b.reason !== "daily" ? ` (${b.reason})` : "") });
          tr.createEl("td", { text: fmtSize(b.size) });
          const td = tr.createEl("td");
          const rb = td.createEl("button", { cls: "oc-btn is-quiet", text: "Restore" });
          rb.onclick = async () => {
            if (rb.dataset.sure !== "1") { rb.dataset.sure = "1"; rb.textContent = "Tap again to restore"; return; }
            await Store.backup("before restore"); const r = await Store.merge(b.snap, { force: true }); V.reindex(); V.cache.clear(); new Notice(`Restored: ${r.files} files, ${r.kv} settings.`); window.OC.rerender();
          };
        }
      }

      // --- the vault's PDFs and progress, imported onto this device
      if (window.PhMine) window.PhMine.card(card);

      // --- from Obsidian
      const obs = card("Bring your Obsidian progress", "oc-set-obs");
      obs.createEl("p", { text: "Easiest: in Obsidian, open the Sync page and sign in with the same email as here. Your phone, PC and this app then share one set of progress automatically." });
      obs.createEl("p", { cls: "oc-set-hint", text: "Or copy files by hand: your Obsidian progress lives in the vault folder _My Data. To bring it here, choose Import above and pick any of these files from _My Data: results.json, ticks.json, mistakes.json, specrag.json, activity.json, todo.json, focus.json, settings.json, plan.json, mocks.json, working.json. You can pick several at once." });

      // --- desktop and phone apps
      const dk = card("Get the app", "oc-set-app");
      if (/PhysicsDesktop/.test(navigator.userAgent)) dk.createEl("p", { text: "You're using the Physics desktop app. It updates itself from the website every time it starts." });
      else {
        dk.createEl("p", { text: "Download Physics for Windows or Mac. It runs in its own window, works offline and uses the same cloud sync as the website." });
        const dr = dk.createDiv({ cls: "oc-set-row" });
        dr.createEl("a", { cls: "oc-btn", text: "Windows and Mac downloads", href: "https://github.com/SNFishy/orgchem/releases/tag/physics-desktop", attr: { target: "_blank", rel: "noreferrer" } });
        dk.createEl("p", { cls: "oc-set-hint", text: "iPhone and iPad: open this site in Safari, tap Share, then Add to Home Screen. Android: open the browser menu and choose Install app." });
      }

      // --- about
      const ab = card("About", "oc-set-about");
      ab.createEl("p", { cls: "oc-set-hint", text: `Site built ${(V.man || {}).built || "…"} · content ${(V.man || {}).v || "…"} · app ${(V.man || {}).app || "…"}. Built from the Physics Obsidian vault: notes, definitions, equations, derivations, flashcards, questions and trainers for PS, EM, QP and MM3. Lecture slides, sheets and past-paper PDFs are not put online: import them from your vault in Settings and they open here on that device. Your progress is never part of a site update, so updates can't remove it.` });
    },
  };

  const more = {
    title: "More",
    async render(el, comp) {
      header(el, "More");
      const items = [["!settings", "☁️", "Same progress on iPhone, PC and the app", "Sync across devices"], ["!bookmarks", "⭐", "Pages you starred and your own notes", "Bookmarks & notes"], ["Exams", "📝", "Past papers, mock exams, open-book redos"], ["Specification", "🚦", "Red, yellow, green for every topic"], ["3D Models", "🧊", "95 interactive models"], ["To-Do", "✅", "Your tasks and suggestions"], ["Revision Plan", "🗓️", "Your timetable to the exams"], ["Weekly Review", "🗞", "This week against last week"], ["Mistake Log", "🩹", "Mistakes that come back"], ["Help - Start Here", "❓", "How everything works"]];
      const g = el.createDiv({ cls: "oc-more-grid" });
      for (const [p, ic, d, nm] of items) {
        const isApp = p.startsWith("!"), a = g.createEl("a", { cls: "oc-more-item" + (isApp ? "" : " internal-link"), href: isApp ? "#" + p : "#/" + p, attr: isApp ? {} : { "data-href": p } });
        a.createSpan({ cls: "oc-more-ic", text: ic }); const t = a.createDiv(); t.createEl("b", { text: nm || p }); t.createEl("small", { text: d });
      }
      await settings.render(el.createDiv({ cls: "oc-more-settings" }), comp);
      const h = el.querySelector(".oc-more-settings .el-div"); if (h) h.remove();
      const h1 = el.querySelector(".oc-more-settings h1"); if (h1) h1.textContent = "Settings";
    },
  };
  window.OC.pages.settings = settings;
  window.OC.pages.more = more;
  window.OC.importText = importText;
})();
