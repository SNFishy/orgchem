// OrgChem web: the Zen home header: a greeting, today's focus card, today's plan with progress rings, and four stat tiles.
// Drawn at the top of the Home note when the Zen look is on.
(function () {
  "use strict";
  const OC = window.OC, Store = window.OCStore;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ad = () => window.app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad().exists(p)) return JSON.parse(await ad().read(p)); } catch (e) {} return d; };
  const href = p => OC.hrefFor(p);
  const GOAL = 30;

  const ring = (pct, col) => {
    const r = 19, c = 2 * Math.PI * r, v = Math.max(0, Math.min(1, pct));
    return `<span class="oc-zh-ring"><svg viewBox="0 0 46 46" width="46" height="46"><circle cx="23" cy="23" r="${r}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="5"/><circle cx="23" cy="23" r="${r}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - v)}"/></svg><em>${Math.round(v * 100)}%</em></span>`;
  };
  const item = (url, icon, bg, title, sub, pct, col) =>
    `<a class="oc-zh-item" href="${url}"><span class="oc-zh-ic" style="background:${bg}">${icon}</span><span class="t"><b>${esc(title)}</b><small>${esc(sub)}</small></span>${ring(pct, col)}</a>`;

  const lastTopic = () => {
    const r = (Store && Store.meta && Store.meta("recent")) || [];
    return r.find(p => /^(01 Chapters|1[0-3] [A-Z])/.test(p) && !/Exam Paper|Mark Scheme/.test(p));
  };
  const titleOf = p => String(p).split("/").pop().replace(/\.md$/, "").replace(/^\d+\s+/, "");

  let drawing = false;
  const draw = async () => {
    if (drawing || !document.body.classList.contains("oc-zen") || OC.current !== "00 Home.md") return;
    const page = document.querySelector("#oc-page .markdown-preview-sizer");
    if (!page || page.querySelector(".oc-zh")) return;
    drawing = true;
    try {
      const [act, due, G] = await Promise.all([rj("_Data/activity.json", []), OC.dueCount ? OC.dueCount() : 0, OC.gameData ? OC.gameData() : null]);
      if (OC.current !== "00 Home.md" || page.querySelector(".oc-zh") || !page.isConnected) return;
      const t0 = new Date(); t0.setHours(0, 0, 0, 0);
      const today = act.filter(a => a.t >= +t0), n = k => today.filter(a => a.k === k).length;
      const done = today.length, srs = n("srs") + n("cards"), qx = n("qx"), mini = n("mini") + n("paper") + n("mock");
      const h = new Date().getHours(), hi = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
      const name = localStorage.getItem("ocapp:myname");
      const last = lastTopic();
      const L = G && G.lv ? G.lv : { L: 0, title: "Apprentice", pct: 0 };
      const heroGo = due ? ["08 Study Tools/Spaced Review.md", `Review ${due} card${due > 1 ? "s" : ""}`] : ["08 Study Tools/Question Bank Plus.md", done ? "Keep going" : "Start revising"];
      const heroTxt = done >= GOAL ? `Goal done: ${done} answers today. Anything more is a bonus.` : due ? `${due} flashcard${due > 1 ? "s are" : " is"} due, then aim for ${GOAL} answers today.` : `Aim for ${GOAL} answers today. You've done ${done} so far.`;
      const plan = [
        item(href("08 Study Tools/Spaced Review.md"), "🧠", "linear-gradient(135deg,#8b7bff,#b69cff)", "Spaced review", due ? `${due} due now` : srs ? `${srs} reviewed today` : "Nothing due right now", due + srs ? srs / (srs + due) : 1, "#b69cff"),
        item(href("08 Study Tools/Question Bank Plus.md"), "❓", "linear-gradient(135deg,#5b8cff,#7aa7ff)", "10 bank questions", `${Math.min(qx, 10)} of 10 done`, qx / 10, "#7aa7ff"),
        item(href("08 Study Tools/Mini Papers.md"), "📝", "linear-gradient(135deg,#ff9a6b,#ffb38a)", "A 30-mark mini paper", mini ? "Done today" : "About 35 minutes", mini ? 1 : 0, "#ffb38a"),
        last ? item(href(last), "📖", "linear-gradient(135deg,#3fcf9a,#5fe0b0)", `Continue: ${titleOf(last)}`, "Pick up where you left off", 0.5, "#5fe0b0")
             : item(href("Chapters.md"), "📖", "linear-gradient(135deg,#3fcf9a,#5fe0b0)", "Start a topic", "Choose a chapter or field", 0, "#5fe0b0")
      ].join("");
      const el = document.createElement("div"); el.className = "oc-zh";
      el.innerHTML = `<div class="oc-zh-top"><span class="oc-zh-av">⌬</span><span><small>${hi} 👋</small><b>${name ? esc(name) : "Let's do some chemistry"}</b></span></div>
        <div class="oc-zh-grid">
          <div class="oc-zh-hero"><h3>Today's focus</h3><p>${esc(heroTxt)}</p><div class="oc-zh-bar"><div style="width:${Math.min(100, done / GOAL * 100)}%"></div></div><a href="${href(heroGo[0])}">${esc(heroGo[1])} →</a></div>
          <div class="oc-zh-plan"><div class="oc-zh-plan-h"><b>Today's plan</b><a href="${href("Trainers.md")}">All trainers</a></div>${plan}</div>
        </div>
        <div class="oc-zh-stats">
          <div class="oc-zh-st c1"><i>🔥</i><b>${G && G.cur ? G.cur : 0}</b><small>day streak</small></div>
          <div class="oc-zh-st c2"><i>⭐</i><b>Lv ${L.L}</b><small>${esc(L.title)} · ${(G ? G.xp : 0).toLocaleString("en-GB")} XP</small></div>
          <div class="oc-zh-st c3"><i>✅</i><b>${done}</b><small>answers today</small></div>
          <div class="oc-zh-st c4"><i>⏱️</i><b>${G && G.hours ? (G.hours < 10 ? G.hours.toFixed(1) : Math.round(G.hours)) : 0} h</b><small>focused study</small></div>
        </div>`;
      const site = page.querySelector('.callout[data-callout="site"]');
      let anchor = site; while (anchor && anchor.parentNode !== page) anchor = anchor.parentNode;
      if (anchor) anchor.after(el); else page.prepend(el);
    } finally { drawing = false; }
  };

  const orig = OC.chrome; OC.chrome = function () { const r = orig.apply(this, arguments); setTimeout(draw, 0); return r; };
  const mo = new MutationObserver(() => { if (mo.t) return; mo.t = setTimeout(() => { mo.t = 0; draw(); }, 300); });
  const start = () => { const p = document.getElementById("oc-page"); if (p) mo.observe(p, { childList: true, subtree: false }); draw(); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  Store && Store.on && Store.on(ev => { if (ev.type === "sync" && ev.state === "ok") { const z = document.querySelector(".oc-zh"); if (z) { z.remove(); draw(); } } });
  OC.drawHome = draw;
})();
