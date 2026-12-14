// Sync across devices.  await dv.view("_Scripts/cloud")  ·  {strip: true} for the small status bar on Home and Progress
if (typeof dv !== "undefined") {
  if (!window.PX) await dv.view("_Scripts/core");
  const PX = window.PX, esc = PX.esc, o = input || {};
  const web = !!window.OCSync;
  const root = dv.container.createDiv({ cls: "px-cl" + (o.strip ? " px-cl-strip" : "") });
  // the engine loads a moment after core; wait for it here
  if (!web) for (let i = 0; i < 40 && !PX.cloud; i++) await new Promise(r => setTimeout(r, 100));
  if (!web && !PX.cloud) { try { new Function("app", await app.vault.adapter.read("_Scripts/cloud/engine.js"))(app); } catch (e) {} }
  const C = PX.cloud;
  const ago = t => { if (!t) return "never"; const m = Math.round((Date.now() - t) / 60000); return m < 1 ? "just now" : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : new Date(t).toLocaleDateString(); };

  if (o.strip) {
    const paint = () => {
      if (web) { const S = window.OCSync, on = !!S.user; root.className = "px-cl px-cl-strip " + (on ? (S.state === "err" ? "is-err" : "is-on") : "is-off");
        root.innerHTML = `<i></i><span><b>${on ? (S.state === "err" ? "Sync problem" : "Progress syncs across your devices") : "Progress is only on this device"}</b><small>${on ? esc((S.msg ? S.msg + " · " : "") + (S.user.email || "")) : "Sign in once on each device and everything follows you."}</small></span><a href="#!settings" class="${on ? "" : "is-main"}">${on ? "Settings" : "Sign in to sync"}</a>`; return; }
      if (!C) { root.innerHTML = ""; return; }
      const u = C.user(), on = !!u;
      root.className = "px-cl px-cl-strip " + (on ? (C.state === "err" ? "is-err" : "is-on") : "is-off");
      root.innerHTML = `<i></i><span><b>${on ? (C.state === "err" ? "Sync problem" : C.state === "busy" ? "Syncing…" : "Progress syncs across your devices") : "Progress is only on this device"}</b><small>${on ? esc(C.state === "err" ? C.msg : `Last synced ${ago(C.last)} · ${u.email}`) : "Sign in once on your phone and your PC and your progress follows you."}</small></span><a class="${on ? "" : "is-main"}" data-l="Sync">${on ? "Sync" : "Set up sync"}</a>`;
      root.querySelector("a").onclick = e => { e.preventDefault(); PX.open("Sync"); };
    };
    paint();
    if (C) { const off = C.on(paint); if (dv.component) dv.component.register(off); }
    return;
  }

  if (web) {
    root.innerHTML = `<div class="px-cl-card"><h3>☁️ In the app, sync lives in Settings</h3><p>Sign in there with the same email as in Obsidian and your phone, PC and the app all share one set of progress.</p><a class="px-cl-btn" href="#!settings">Open Settings</a></div>`;
    return;
  }
  const draw = () => {
    const u = C.user();
    root.innerHTML = "";
    if (!u) {
      const c = root.createDiv({ cls: "px-cl-card" });
      c.innerHTML = `<h3>Sign in to sync</h3>
        <p>Use the same email and password on your iPhone, your PC and the Physics web app. Your answers, ticks, to-dos, mistakes, focus time and working sync between them. It's the same account as OrgChem and Crystal Forge, if you have one.</p>
        <div class="px-cl-form"><input type="email" placeholder="Email" autocomplete="email"><input type="password" placeholder="Password (8+ characters)" autocomplete="current-password">
        <div class="px-cl-row"><button class="px-cl-btn" data-a="in">Sign in</button><button class="px-cl-btn is-quiet" data-a="new">Create account</button></div></div>
        <p class="px-cl-msg"></p>
        <p class="px-cl-small">The first sync only adds: anything on this device and anything already online are put together, nothing is replaced. A copy of your files is kept in _Backups/data every day anyway.</p>`;
      const [em, pw] = c.querySelectorAll("input"), msg = c.querySelector(".px-cl-msg");
      const go = async create => {
        if (!em.value.includes("@") || pw.value.length < 8) { msg.textContent = "Enter your email and a password of 8 or more characters."; return; }
        msg.textContent = create ? "Creating your account…" : "Signing in and syncing…";
        try {
          const r = await C.signIn(em.value.trim(), pw.value, create);
          if (r === "check-email") { msg.textContent = "Account made. Open the confirmation email, then come back and press Sign in."; return; }
          new Notice("☁️ Sync is on for this device", 4000); draw();
        } catch (e) { msg.textContent = /invalid login/i.test(e.message) ? "Wrong email or password." : /confirm/i.test(e.message) ? "Confirm your email first (check your inbox), then sign in." : e.message; }
      };
      c.querySelector("[data-a=in]").onclick = () => go(false);
      c.querySelector("[data-a=new]").onclick = () => go(true);
      pw.onkeydown = e => { if (e.key === "Enter") go(false); };
      return;
    }
    const c = root.createDiv({ cls: "px-cl-card is-on" });
    const paint = () => { const s = c.querySelector(".px-cl-st"); if (s) s.innerHTML = `<i class="px-cl-dot ${C.state === "err" ? "is-err" : C.state === "busy" ? "is-busy" : "is-ok"}"></i> ${esc(C.state === "err" ? C.msg : C.state === "busy" ? "Syncing…" : "Last synced " + ago(C.last))}`; };
    c.innerHTML = `<h3>☁️ Sync is on</h3><p class="px-cl-st"></p><p>Signed in as <b>${esc(u.email)}</b>. This device syncs a few seconds after you answer or tick something, every 2 minutes while Obsidian is open, and when you come back to it.</p>
      <div class="px-cl-row"><button class="px-cl-btn" data-a="now">Sync now</button><button class="px-cl-btn is-quiet" data-a="out">Sign out on this device</button></div>
      <p class="px-cl-small">Signing out stops syncing here. Your progress stays on this device and online.</p>`;
    paint();
    const off = C.on(paint); if (dv.component) dv.component.register(off);
    c.querySelector("[data-a=now]").onclick = () => C.sync();
    c.querySelector("[data-a=out]").onclick = () => { C.signOut(); draw(); };
    const h = root.createDiv({ cls: "px-cl-card" });
    h.innerHTML = `<h3>Set up your other devices</h3><ol>
      <li><b>iPhone</b>: open this Sync page in Obsidian on the phone and sign in with the same email.</li>
      <li><b>PC</b>: same on the PC's Obsidian.</li>
      <li><b>Web app</b>: open <a href="https://snfishy.github.io/orgchem/physics/">snfishy.github.io/orgchem/physics</a>, go to Settings and sign in. Add it to your home screen to use it like an app.</li></ol>
      <p class="px-cl-small">Notes you write in the vault (your own pages) don't sync; only your progress in _My Data does.</p>`;
  };
  draw();
}
