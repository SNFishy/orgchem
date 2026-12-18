// OrgChem web: the app's own pages: More (phone menu) and Settings (sync, backups, import, install).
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
      <a class="internal-link" data-href="00 Home" href="#/00 Home">⌬ OrgChem</a>
      <a class="internal-link" data-href="Search" href="#/Search">Search chapters, reagents, molecules…</a>
      <a class="internal-link" data-href="Chapters" href="#/Chapters">Chapters</a>
      <a class="internal-link" data-href="Trainers" href="#/Trainers">Trainers</a>
      <a class="internal-link" data-href="Look Up" href="#/Look Up">Look Up</a>
      <a class="internal-link" data-href="3D Models" href="#/3D Models">3D</a>
      <a class="internal-link" data-href="Explore" href="#/Explore">Explore</a>
      <a class="internal-link" data-href="Exam Prep" href="#/Exam Prep">Exams</a>
      <a class="internal-link" data-href="Progress" href="#/Progress">Progress</a></p></div></div></div>
      <div class="el-h1"><h1>${esc(title)}</h1></div>`;
  };

  // ---------- importing
  const importText = async (text) => {
    let j; try { j = JSON.parse(text); } catch (e) { throw new Error("That file isn't a backup or an Obsidian export."); }
    if (j && j.app === "orgchem-web") { await Store.backup("before import"); const r = await Store.merge(j); V.reindex(); return `Backup merged in: ${r.files} files and ${r.kv} settings updated.`; }
    if (j && j.app === "orgchem-obsidian") {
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
    throw new Error("That file isn't a backup or an Obsidian export.");
  };

  const settings = {
    title: "Settings",
    async render(el, comp) {
      header(el, "Settings");
      const wrap = el.createDiv({ cls: "oc-set" });
      const c = Store.counts();
      const card = (title, cls) => { const s = wrap.createDiv({ cls: "oc-set-card " + (cls || "") }); s.createEl("h2", { text: title }); return s; };

      // --- install
      const ins = card("Install the app", "oc-set-install");
      if (isStandalone()) ins.createEl("p", { text: "You're using the installed app. It opens in its own window and works offline for every page you've visited." });
      else {
        ins.createEl("p", { text: "Install OrgChem so it opens in its own window from your desktop, Start menu or home screen, like a normal app." });
        const row = ins.createDiv({ cls: "oc-set-row" });
        const b = row.createEl("button", { cls: "oc-btn", text: "Install app" });
        b.onclick = async () => {
          if (installEvt) { installEvt.prompt(); const r = await installEvt.userChoice; if (r.outcome === "accepted") { installEvt = null; b.textContent = "Installed ✓"; b.disabled = true; } }
          else new Notice(/iPhone|iPad/.test(navigator.userAgent) ? "On iPhone: tap the Share button in Safari, then Add to Home Screen." : "Use your browser's menu: Install OrgChem (Chrome/Edge: the install icon at the right of the address bar). On iPhone: Share, then Add to Home Screen.", 9000);
        };
        row.createSpan({ cls: "oc-set-hint", text: /iPhone|iPad/.test(navigator.userAgent) ? "iPhone: Share → Add to Home Screen" : "Chrome or Edge on Windows, Android and Mac" });
      }
      const off = ins.createDiv({ cls: "oc-set-row" });
      const ob = off.createEl("button", { cls: "oc-btn is-quiet", text: "Save every page for offline" });
      const os = off.createSpan({ cls: "oc-set-hint", text: "Downloads the whole site (about 200 MB) so it all works with no internet." });
      ob.onclick = () => window.OCOffline ? window.OCOffline.all(ob, os) : new Notice("Offline saving needs the installed site (https).");

      // --- sync
      const sy = card("Sync between devices", "oc-set-sync");
      const cfg = Sync.config();
      const st = sy.createEl("p", { cls: "oc-set-status" });
      const paint = () => { st.innerHTML = `<i class="oc-syncdot ${Sync.state === "ok" ? "is-ok" : Sync.state === "err" ? "is-err" : Sync.state === "busy" ? "is-busy" : ""}"></i> ${esc(!cfg ? "Not set up yet. Progress is saved on this device." : !Sync.user ? "Set up. Sign in to sync this device." : (Sync.msg || "Signed in") + " · " + (Sync.user.email || ""))}`; };
      // a one-time database fix, shown when sync is refused (e.g. "permission denied for table progress")
      const fix = sy.createDiv({ cls: "oc-set-fix" });
      const paintFix = () => {
        fix.empty(); if (!Sync.setup) return;
        fix.createEl("p", { text: "Sync can't reach your progress table yet. Run this once in Supabase → SQL Editor → New query (press Run), then press Sync now. It's safe to run again." });
        const r = fix.createDiv({ cls: "oc-set-row" });
        r.createEl("button", { cls: "oc-btn", text: "Copy the fix" }).onclick = () => navigator.clipboard.writeText(Sync.SQL).then(() => new Notice("SQL copied"));
        r.createEl("a", { cls: "oc-btn is-quiet", text: "Open the SQL Editor", href: "https://supabase.com/dashboard/project/_/sql/new", attr: { target: "_blank", rel: "noopener" } });
        r.createEl("button", { cls: "oc-btn is-quiet", text: "Sync now" }).onclick = async () => { await Sync.syncNow(true); paint(); paintFix(); };
      };
      paint(); paintFix(); comp.register(Store.on(ev => { if (ev.type === "sync") { paint(); paintFix(); } }));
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
          const pw = f.createEl("input", { type: "password", placeholder: "Password (6+ characters)", attr: { required: true, minlength: 6, autocomplete: "current-password", "aria-label": "Password" } });
          const bi = f.createEl("button", { cls: "oc-btn", text: "Sign in", type: "submit" });
          const bu = f.createEl("button", { cls: "oc-btn is-quiet", text: "Create account", type: "button" });
          const msg = sy.createEl("p", { cls: "oc-set-hint" });
          const go = async create => {
            if (!em.value || pw.value.length < 6) { msg.textContent = "Enter your email and a password of 6 or more characters."; return; }
            bi.disabled = bu.disabled = true; msg.textContent = create ? "Creating your account…" : "Signing in…";
            try { const r = await Sync.signIn(em.value.trim(), pw.value, create); if (r === "check-email") msg.textContent = "Account made. Open the confirmation email Supabase sent, then sign in here."; else window.OC.rerender(); }
            catch (e) { msg.textContent = e.message || String(e); }
            bi.disabled = bu.disabled = false;
          };
          f.onsubmit = e => { e.preventDefault(); go(false); };
          bu.onclick = () => go(true);
          sy.createEl("p", { cls: "oc-set-hint", text: "Sign in with the same account on every device: laptop, phone and the desktop app. It's the same account as Crystal Forge and the other apps on this site. Your progress is only readable by you." });
        } else {
          const row = sy.createDiv({ cls: "oc-set-row" });
          row.createEl("button", { cls: "oc-btn", text: "Sync now" }).onclick = async () => { await Sync.syncNow(); paint(); };
          row.createEl("button", { cls: "oc-btn is-quiet", text: "Sign out" }).onclick = async () => { await Sync.signOut(); window.OC.rerender(); };
          sy.createEl("p", { cls: "oc-set-hint", text: `Last synced ${fmtTime(Store.meta("lastSync"))}. Changes upload a few seconds after you make them; other devices pick them up when you open or come back to the app, and every 90 seconds while it's open. Progress from two devices is merged, so nothing is lost.` });
        }
        const d = sy.createEl("details", { cls: "oc-set-sql" });
        d.createEl("summary", { text: "Change sync project" });
        d.createEl("button", { cls: "oc-btn is-quiet", text: "Forget this Supabase project on this device" }).onclick = () => { Sync.setConfig(null); window.OC.rerender(); };
      }

      // --- backups
      const bk = card("Backups", "oc-set-backups");
      bk.createEl("p", { text: `This device holds ${c.files} progress files and ${c.kv} saved settings. ${Store.persisted ? "The browser has agreed to keep them permanently." : "A copy is kept every day below; download one now and then to be extra safe."}` });
      const row = bk.createDiv({ cls: "oc-set-row" });
      row.createEl("button", { cls: "oc-btn", text: "Download backup" }).onclick = () => { download(`OrgChem backup ${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(Store.snapshot())); Store.backup("download"); };
      const fi = row.createEl("input", { type: "file", attr: { accept: ".json,application/json", hidden: true } });
      row.createEl("button", { cls: "oc-btn is-quiet", text: "Import a backup or Obsidian export" }).onclick = () => fi.click();
      const im = bk.createEl("p", { cls: "oc-set-hint" });
      fi.onchange = async () => { const f = fi.files[0]; if (!f) return; im.textContent = "Importing…"; try { im.textContent = await importText(await f.text()); new Notice(im.textContent); Sync.schedule && Sync.user && Sync.schedule(); } catch (e) { im.textContent = e.message; } fi.value = ""; };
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

      // --- from Obsidian
      const obs = card("Bring your Obsidian progress", "oc-set-obs");
      obs.createEl("p", { text: "In your Obsidian vault, open the page “Export progress for the website” and press Export. It saves a file called OrgChem progress export.json in the vault folder. Import that file above, once on any device (sync carries it to the rest)." });

      // --- desktop app
      const dk = card("Get the app", "oc-set-app");
      if (/OrgChemDesktop/.test(navigator.userAgent)) dk.createEl("p", { text: "You're using the OrgChem desktop app. It updates itself from the website every time it starts." });
      else {
        dk.createEl("p", { text: "Download OrgChem for Windows or Mac. It runs in its own window, works offline and uses the same cloud sync as the website." });
        const dr = dk.createDiv({ cls: "oc-set-row" });
        dr.createEl("a", { cls: "oc-btn", text: "Windows and Mac downloads", href: "https://github.com/SNFishy/orgchem/releases/tag/orgchem-desktop", attr: { target: "_blank", rel: "noreferrer" } });
        dk.createEl("p", { cls: "oc-set-hint", text: "iPhone and iPad: open this site in Safari, tap Share, then Add to Home Screen. Android: open the browser menu and choose Install app." });
      }

      // --- about
      const ab = card("About", "oc-set-about");
      ab.createEl("p", { cls: "oc-set-hint", text: `Site built ${V.man.built} · content ${V.man.v} · app ${V.man.app}. Chapter text and figures: OpenStax Organic Chemistry (McMurry), © Rice University, CC BY-NC-SA 4.0. Your progress is never part of a site update, so updates can't remove it.` });
    },
  };

  const more = {
    title: "More",
    async render(el, comp) {
      header(el, "More");
      const items = [["!friends", "🏆", "Share progress, friends and leaderboards", "Friends & leaderboards"], ["!bookmarks", "⭐", "Pages you starred and your own notes", "Bookmarks & notes"], ["Inorganic", "🧲", "Groups, transition metals, complexes"], ["Physical", "⚡", "Energetics, kinetics, equilibria, pH"], ["Analytical", "🔬", "Spectroscopy, chromatography, tests"], ["Biochemistry", "🧬", "Proteins, enzymes, DNA"], ["Question Bank Plus", "❓", "Thousands of questions and calculators"], ["Look Up", "🔎", "Reference pages and the Data Book"], ["3D Models", "🧊", "Molecules, orbitals, reactions in 3D"], ["Explore", "🔭", "Periodic table, pKa ladder, mind maps"], ["Exam Prep", "📝", "Papers, spec, plan"], ["Practise", "✍️", "Every practice tool"], ["Study Plan", "🗓️", "Your plan to the exam"], ["Badges", "🏅", "Badges and trophies"], ["Look and Feel", "🎨", "Colours, fonts and width"]];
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
