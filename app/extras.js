// OrgChem web extras: bookmarks and notes, review reminders, swipe navigation, quick text size,
// a shareable progress card and a camera ("on your desk") mode for the 3D viewer.
(function () {
  "use strict";
  const OC = window.OC, $ = s => document.querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ad = () => window.app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad().exists(p)) return JSON.parse(await ad().read(p)); } catch (e) {} return d; };
  const wj = async (p, x) => { try { if (!(await ad().exists("_Data"))) await ad().mkdir("_Data"); } catch (e) {} await ad().write(p, JSON.stringify(x)); };
  const BM = "_Data/web-bookmarks.json", NT = "_Data/web-notes.json";
  const titleOf = p => String(p || "").split("/").pop().replace(/\.md$/, "");
  const isPhone = () => matchMedia("(max-width: 700px)").matches;
  const toast = m => { try { new Notice(m); } catch (e) {} };

  // ================================================================ bookmarks and notes
  const SVG = {
    star: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
    note: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h12l4 4v12H4z"/><path d="M8 12h8M8 16h5"/></svg>'
  };
  let bmCache = null, ntCache = null;
  const bms = async () => bmCache || (bmCache = await rj(BM, []));
  const nts = async () => ntCache || (ntCache = await rj(NT, {}));
  window.addEventListener("oc-store-change", () => { bmCache = ntCache = null; });
  const paintBtns = async () => {
    const box = $("#oc-page .oc-appbtns"); if (!box || !OC.current) return;
    let b = box.querySelector(".oc-bmbtn"), n = box.querySelector(".oc-ntbtn");
    if (!b) {
      b = document.createElement("button"); b.className = "oc-iconbtn oc-bmbtn"; b.innerHTML = SVG.star; b.title = "Bookmark this page"; b.setAttribute("aria-label", "Bookmark this page");
      n = document.createElement("button"); n.className = "oc-iconbtn oc-ntbtn"; n.innerHTML = SVG.note; n.title = "Your notes on this page"; n.setAttribute("aria-label", "Your notes on this page");
      box.prepend(n); box.prepend(b);
      b.onclick = async e => { e.preventDefault(); const L = await bms(), p = OC.current, i = L.findIndex(x => x.p === p);
        if (i >= 0) { L.splice(i, 1); toast("Bookmark removed"); } else { L.unshift({ p, t: titleOf(p), at: Date.now() }); toast("Bookmarked. Find it under More → Bookmarks & notes."); }
        await wj(BM, L); paintBtns(); };
      n.onclick = e => { e.preventDefault(); openNote(OC.current); };
    }
    const L = await bms(), N = await nts();
    b.classList.toggle("is-on", L.some(x => x.p === OC.current));
    n.classList.toggle("is-on", !!(N[OC.current] && N[OC.current].text));
    paintNoteCard();
  };
  const paintNoteCard = async () => {
    const page = $("#oc-page .markdown-preview-sizer"); if (!page || !OC.current) return;
    const N = await nts(), x = N[OC.current]; let c = page.querySelector(".oc-mynote");
    if (!x || !x.text) { if (c) c.remove(); return; }
    if (!c) { c = document.createElement("div"); c.className = "oc-mynote"; const after = page.querySelector('.callout[data-callout="lede"]') || page.querySelector("h1"); if (after && after.parentNode) after.parentNode.insertBefore(c, after.nextSibling); else page.prepend(c); }
    c.innerHTML = `<div class="oc-mynote-h"><b>${SVG.note} Your note</b><button class="oc-mynote-e">Edit</button></div><div class="oc-mynote-t">${esc(x.text).replace(/\n/g, "<br>")}</div>`;
    c.querySelector(".oc-mynote-e").onclick = () => openNote(OC.current);
  };
  const openNote = async p => {
    if (!p) return; const N = await nts(), cur = (N[p] && N[p].text) || "";
    let sh = $(".oc-sheet"); if (sh) sh.remove();
    sh = document.createElement("div"); sh.className = "oc-sheet";
    sh.innerHTML = `<div class="oc-sheet-in" role="dialog" aria-label="Your note"><div class="oc-sheet-h"><b>Your note · ${esc(titleOf(p))}</b><button class="oc-sheet-x" aria-label="Close">✕</button></div>
      <textarea class="oc-sheet-ta" placeholder="Anything you want to remember about this page: a mnemonic, a mistake you made, a question for your teacher…">${esc(cur)}</textarea>
      <div class="oc-sheet-f"><span class="oc-sheet-s">Saved on this device and synced if you're signed in.</span><button class="oc-btn is-quiet oc-sheet-del">Delete note</button><button class="oc-btn oc-sheet-ok">Done</button></div></div>`;
    document.body.append(sh); requestAnimationFrame(() => sh.classList.add("is-open"));
    const ta = sh.querySelector("textarea"); setTimeout(() => ta.focus(), 120);
    let tm; const save = async () => { const N2 = await rj(NT, {}); const v = ta.value.trim(); if (v) N2[p] = { text: v, t: titleOf(p), at: Date.now() }; else delete N2[p]; ntCache = N2; await wj(NT, N2); sh.querySelector(".oc-sheet-s").textContent = "Saved"; };
    ta.oninput = () => { clearTimeout(tm); tm = setTimeout(save, 500); };
    const close = async () => { clearTimeout(tm); await save(); sh.classList.remove("is-open"); setTimeout(() => sh.remove(), 200); paintBtns(); };
    sh.querySelector(".oc-sheet-x").onclick = close; sh.querySelector(".oc-sheet-ok").onclick = close;
    sh.querySelector(".oc-sheet-del").onclick = async () => { ta.value = ""; await close(); };
    sh.onclick = e => { if (e.target === sh) close(); };
  };
  OC.pages.bookmarks = {
    title: "Bookmarks & notes",
    async render(el) {
      el.innerHTML = `<div class="oc-apphead"><a class="oc-btn is-quiet" href="#!more">← More</a></div><h1>Bookmarks &amp; notes</h1><p class="oc-muted">Tap the ☆ on any page to bookmark it, and the note button to write your own notes on it.</p><div class="oc-bmlist"></div><h2>Your notes</h2><div class="oc-ntlist"></div>`;
      const draw = async () => {
        bmCache = ntCache = null; const L = await bms(), N = await nts();
        const bl = el.querySelector(".oc-bmlist"), nl = el.querySelector(".oc-ntlist");
        bl.innerHTML = L.length ? L.map((x, i) => `<div class="oc-bmrow"><a href="${OC.hrefFor(x.p)}">☆ ${esc(x.t)}</a><small>${esc(x.p.split("/").slice(0, -1).join(" › ").replace(/^\d+ /, ""))}</small><button class="oc-x" data-i="${i}" aria-label="Remove">✕</button></div>`).join("") : `<div class="oc-empty">No bookmarks yet.</div>`;
        const ent = Object.entries(N).sort((a, b) => b[1].at - a[1].at);
        nl.innerHTML = ent.length ? ent.map(([p, x]) => `<div class="oc-ntrow"><a href="${OC.hrefFor(p)}"><b>${esc(x.t || titleOf(p))}</b></a><div>${esc(x.text).replace(/\n/g, "<br>")}</div><small>${new Date(x.at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</small></div>`).join("") : `<div class="oc-empty">No notes yet.</div>`;
        bl.querySelectorAll(".oc-x").forEach(b => b.onclick = async () => { const L2 = await rj(BM, []); L2.splice(+b.dataset.i, 1); await wj(BM, L2); draw(); });
      };
      await draw();
    }
  };

  // ================================================================ review reminders
  const dueCount = async () => { const s = await rj("_Data/srs.json", {}); const now = Date.now(); let n = 0;
    const old = new Set((await rj("_Data/auto-mistakes.json", [])).filter(x => x && x.q && x.c > 31).map(x => { let h = 5381; for (let i = 0; i < x.q.length; i++) h = ((h << 5) + h + x.q.charCodeAt(i)) | 0; return "x:" + (h >>> 0).toString(36); })); // old non-organic sections
    for (const k in s) if (s[k] && s[k].d && s[k].d <= now && !old.has(k)) n++; return n; };
  const REM = () => { try { return JSON.parse(localStorage.getItem("oc-remind") || "{}"); } catch (e) { return {}; } };
  const setREM = o => localStorage.setItem("oc-remind", JSON.stringify(Object.assign(REM(), o)));
  const reminders = async () => {
    const n = await dueCount();
    try { if (navigator.setAppBadge) n ? navigator.setAppBadge(n) : navigator.clearAppBadge(); } catch (e) {}
    const r = REM(), today = new Date().toISOString().slice(0, 10);
    if (n && r.notify && "Notification" in window && Notification.permission === "granted" && r.lastNote !== today) {
      setREM({ lastNote: today });
      try { const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration(); const o = { body: `${n} card${n > 1 ? "s" : ""} due in Spaced Review`, icon: "icons/icon-192.png", tag: "oc-due" }; reg ? reg.showNotification("OrgChem", o) : new Notification("OrgChem", o); } catch (e) {}
    }
    return n;
  };
  // sync nudge on Home: sign in on this device, or fix a refused sync
  const syncBanner = async () => {
    const S = window.OCSync; if (OC.current !== "00 Home.md" || !S || !S.config()) return;
    const page = $("#oc-page .markdown-preview-sizer"); if (!page || page.querySelector(".oc-syncbar")) return;
    try { await S.connect(); } catch (e) { return; }
    let txt;
    if (!S.user) { if (Date.now() - (+localStorage.getItem("ocapp:syncnudge") || 0) < 5 * 864e5) return; txt = ["Sign in to sync your progress", "Keep this device in step with your other devices. Same account as Crystal Forge."]; }
    else if (S.state === "err" && S.setup) txt = ["Sync needs a one-time fix", "Your progress isn't reaching your other devices. Tap for the fix."];
    else return;
    if (OC.current !== "00 Home.md" || page.querySelector(".oc-syncbar")) return;
    const d = document.createElement("a"); d.className = "oc-duebar oc-syncbar"; d.href = "#!settings";
    d.innerHTML = `<span class="oc-duebar-n">☁️</span><span><b>${txt[0]}</b><small>${txt[1]}</small></span><span class="oc-duebar-go">Settings →</span>${S.user ? "" : '<button class="oc-x" aria-label="Not now">✕</button>'}`;
    const x = d.querySelector(".oc-x"); if (x) x.onclick = e => { e.preventDefault(); e.stopPropagation(); localStorage.setItem("ocapp:syncnudge", String(Date.now())); d.remove(); };
    const site = page.querySelector('.callout[data-callout="site"]'); const after = page.querySelector(".block-language-dataviewjs") || site;
    if (after && after.parentNode) after.parentNode.insertBefore(d, after.nextSibling); else page.prepend(d);
  };
  window.OCStore && window.OCStore.on(ev => { if (ev.type === "sync" && ev.state === "err") syncBanner(); if (ev.type === "sync" && ev.state === "ok") { const b = $(".oc-syncbar"); if (b && window.OCSync.user) b.remove(); } });
  const homeBanner = async () => {
    syncBanner();
    if (OC.current !== "00 Home.md") return; const page = $("#oc-page .markdown-preview-sizer"); if (!page || page.querySelector(".oc-duebar:not(.oc-syncbar)")) return;
    const n = await reminders(); if (!n || OC.current !== "00 Home.md" || document.body.classList.contains("oc-zen")) return;
    const d = document.createElement("a"); d.className = "oc-duebar"; d.href = OC.hrefFor("08 Study Tools/Spaced Review.md");
    d.innerHTML = `<span class="oc-duebar-n">${n}</span><span><b>card${n > 1 ? "s" : ""} due for review</b><small>A few minutes now keeps them from slipping.</small></span><span class="oc-duebar-go">Review →</span>`;
    const site = page.querySelector('.callout[data-callout="site"]'); const after = page.querySelector(".block-language-dataviewjs") || site;
    if (after && after.parentNode) after.parentNode.insertBefore(d, after.nextSibling); else page.prepend(d);
  };
  const ics = (hh, mm) => {
    const d = new Date(); d.setHours(hh, mm, 0, 0); if (d < new Date()) d.setDate(d.getDate() + 1);
    const p = n => String(n).padStart(2, "0"), dt = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}T${p(hh)}${p(mm)}00`, url = location.origin + location.pathname + "#/08 Study Tools/Spaced Review";
    return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//OrgChem//Revision//EN", "BEGIN:VEVENT", "UID:orgchem-daily-review@orgchem", `DTSTAMP:${dt}`, `DTSTART:${dt}`, "DURATION:PT15M", "RRULE:FREQ=DAILY", "SUMMARY:OrgChem: 15 minutes of review", `DESCRIPTION:Spaced Review and the Daily 10. ${url}`, `URL:${url}`,
      "BEGIN:VALARM", "TRIGGER:PT0M", "ACTION:DISPLAY", "DESCRIPTION:Time for OrgChem review", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  };
  const download = (name, data, type) => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([data], { type })); a.download = name; document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); };

  // ================================================================ settings additions
  const card = (el, title) => { const c = document.createElement("div"); c.className = "oc-set-card"; c.innerHTML = `<h2>${title}</h2>`; el.append(c); return c; };
  const looks = () => { try { return JSON.parse(localStorage.getItem("oc-looks") || "{}") || {}; } catch (e) { return {}; } };
  const setSize = v => { const s = looks(); if (v === 16) delete s.size; else s.size = v; localStorage.setItem("oc-looks", JSON.stringify(s)); window.ocLooksApply && window.ocLooksApply(); };
  const addSettings = async el => {
    const host = el.querySelector(".oc-set") || el;
    // text size
    const lk = card(host, "Look");
    const curLook = () => !document.body.classList.contains("oc-zen") ? "classic" : document.documentElement.classList.contains("oc-light") ? "light" : "dark";
    const paintLook = () => { lk.querySelectorAll("button[data-look]").forEach(b => b.classList.toggle("is-quiet", b.dataset.look !== curLook())); };
    lk.insertAdjacentHTML("beforeend", `<p class="oc-muted">Light and Dark are the new app look; the moon button at the top switches between them. Classic is the original gold look.</p><div class="oc-set-row"><button class="oc-btn" data-look="light">☀️ Light</button><button class="oc-btn" data-look="dark">🌙 Dark</button><button class="oc-btn" data-look="classic">Classic</button></div>`);
    lk.querySelectorAll("button[data-look]").forEach(b => b.onclick = () => { const v = b.dataset.look, z = v !== "classic";
      localStorage.setItem("ocapp:theme", z ? "zen" : "classic"); document.body.classList.toggle("oc-zen", z); document.documentElement.classList.toggle("oc-zen", z);
      if (z) OC.setMode ? OC.setMode(v) : localStorage.setItem("ocapp:mode", v); else document.documentElement.classList.remove("oc-light");
      paintLook(); });
    paintLook();
    const ts = card(host, "Text size"); const cur = () => looks().size || 16;
    ts.insertAdjacentHTML("beforeend", `<div class="oc-ts"><button class="oc-btn is-quiet" data-d="-1" aria-label="Smaller text">A−</button><b class="oc-ts-v">${cur()} px</b><button class="oc-btn is-quiet" data-d="1" aria-label="Bigger text">A+</button><button class="oc-btn is-quiet" data-d="0">Reset</button></div><p class="oc-muted">More in <a href="#/09 Explore/Look and Feel">Look and Feel</a>: font, colours and page width.</p>`);
    ts.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { const d = +b.dataset.d; setSize(d ? Math.max(13, Math.min(22, cur() + d)) : 16); ts.querySelector(".oc-ts-v").textContent = cur() + " px"; });
    // reminders
    const rm = card(host, "Review reminders"), r = REM(), n = await dueCount();
    rm.insertAdjacentHTML("beforeend", `<p class="oc-muted">${n ? `<b>${n}</b> spaced-review card${n > 1 ? "s are" : " is"} due now. ` : "Nothing due right now. "}The app icon shows a badge with the number due (when installed on your home screen).</p>
      <div class="oc-set-row"><label>Daily reminder at <input type="time" class="oc-rm-t" value="${r.time || "18:00"}"></label><button class="oc-btn oc-rm-ics">Add to my calendar</button></div>
      <p class="oc-muted">This adds a repeating 15-minute event with an alert to your phone's calendar, so you get reminded even when the app is closed.</p>
      <div class="oc-set-row"><button class="oc-btn is-quiet oc-rm-n">${r.notify && "Notification" in window && Notification.permission === "granted" ? "✓ Notifications on" : "Also notify me when I open the app"}</button></div>`);
    rm.querySelector(".oc-rm-t").onchange = e => setREM({ time: e.target.value });
    rm.querySelector(".oc-rm-ics").onclick = () => { const [h, m] = (rm.querySelector(".oc-rm-t").value || "18:00").split(":").map(Number); setREM({ time: rm.querySelector(".oc-rm-t").value }); download("OrgChem daily review.ics", ics(h, m), "text/calendar"); };
    rm.querySelector(".oc-rm-n").onclick = async e => { if (!("Notification" in window)) { toast("This browser can't show notifications. On iPhone, add OrgChem to your home screen first."); return; } const p = await Notification.requestPermission(); setREM({ notify: p === "granted" }); e.target.textContent = p === "granted" ? "✓ Notifications on" : "Notifications blocked in your browser settings"; };
    // progress card
    const pc = card(host, "Share your progress");
    pc.insertAdjacentHTML("beforeend", `<p class="oc-muted">Make an image of your level, streak and stats to share with friends.</p><div class="oc-set-row"><button class="oc-btn oc-pc-go">Make my progress card</button><a class="oc-btn is-quiet" href="#!friends">🏆 Friends &amp; leaderboards</a></div>`);
    pc.querySelector(".oc-pc-go").onclick = () => progressCard();
  };
  const wrapPage = (name, after) => { const pg = OC.pages[name]; if (!pg || pg.__x) return; const orig = pg.render; pg.render = async function (el, comp) { await orig.call(this, el, comp); try { await after(el); } catch (e) { console.warn(e); } }; pg.__x = 1; };

  // ================================================================ progress card
  const gameData = async () => {
    if (!window.ocGame) { try { const AF = Object.getPrototypeOf(async function () {}).constructor; await new AF("dv", "input", await ad().read("_Scripts/game/view.js"))(undefined, {}); } catch (e) { console.warn(e); } }
    try { return window.ocGame ? await window.ocGame.compute() : null; } catch (e) { console.warn(e); return null; }
  };
  const progressCard = async () => {
    const G = await gameData(); const act = await rj("_Data/activity.json", []), days = new Set(act.map(a => new Date(a.t).toDateString())).size;
    const W = 1080, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
    const acc = (looks().acc) || "#f5c542";
    const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#151a26"); g.addColorStop(1, "#0b0d14"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = acc; x.lineWidth = 3; x.globalAlpha = 0.12; for (let i = 0; i < 7; i++) { const cx = 860 + (i % 3) * 70, cy = 180 + i * 60, r = 46; x.beginPath(); for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; x.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); } x.closePath(); x.stroke(); } x.globalAlpha = 1;
    const font = (w, s) => `${w} ${s}px Inter, system-ui, sans-serif`;
    x.fillStyle = acc; x.font = font(900, 54); x.fillText("⌬ OrgChem", 80, 130);
    x.fillStyle = "#8b93a7"; x.font = font(600, 30); x.fillText("Organic chemistry revision", 80, 178);
    const L = G ? G.lv : { L: 0, title: "Apprentice", pct: 0 }, xp = G ? G.xp : 0;
    x.fillStyle = acc; x.beginPath(); x.roundRect ? x.roundRect(80, 250, 220, 220, 36) : x.rect(80, 250, 220, 220); x.fill();
    x.fillStyle = "#14171f"; x.textAlign = "center"; x.font = font(900, 120); x.fillText(String(L.L), 190, 395); x.font = font(800, 26); x.fillText("LEVEL", 190, 440);
    x.textAlign = "left"; x.fillStyle = "#fff"; x.font = font(800, 64); x.fillText(L.title || "", 340, 330);
    x.fillStyle = "#c3c8d4"; x.font = font(600, 34); x.fillText(`${xp.toLocaleString("en-GB")} XP`, 340, 385);
    x.fillStyle = "#222733"; x.fillRect(340, 420, 640, 22); x.fillStyle = acc; x.fillRect(340, 420, 640 * Math.max(0, Math.min(1, L.pct || 0)), 22);
    const stats = [["🔥", G && G.cur ? `${G.cur} day${G.cur > 1 ? "s" : ""}` : "–", "current streak"], ["📆", String(days), "days studied"], ["✍️", act.length.toLocaleString("en-GB"), "answers and reviews"], ["⏱️", G && G.hours ? `${Math.round(G.hours)} h` : "–", "focused study"]];
    stats.forEach(([ic, v, l], i) => { const cx = 80 + (i % 2) * 470, cy = 540 + Math.floor(i / 2) * 250; x.fillStyle = "#1a1f2b"; x.beginPath(); x.roundRect ? x.roundRect(cx, cy, 450, 220, 30) : x.rect(cx, cy, 450, 220); x.fill();
      x.font = font(400, 54); x.fillText(ic, cx + 34, cy + 80); x.fillStyle = "#fff"; x.font = font(900, 64); x.fillText(v, cx + 34, cy + 160); x.fillStyle = "#8b93a7"; x.font = font(600, 28); x.fillText(l, cx + 34, cy + 200); });
    const pb = G && G.pbs ? G.pbs.filter(p => p[2] && p[2] !== "–" && p[2] !== "0" && !/^0\b/.test(p[2])).slice(0, 3) : [];
    x.fillStyle = "#8b93a7"; x.font = font(800, 26); x.fillText("PERSONAL BESTS", 80, 1090);
    pb.forEach((p, i) => { x.fillStyle = "#fff"; x.font = font(700, 32); x.fillText(`${p[0]} ${p[1]}: ${p[2]}`, 80, 1145 + i * 50); });
    if (!pb.length) { x.fillStyle = "#c3c8d4"; x.font = font(600, 30); x.fillText("Just getting started. Watch this space!", 80, 1145); }
    x.fillStyle = "#64748b"; x.font = font(600, 26); x.fillText(new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }), 80, 1290);
    const blob = await new Promise(r => c.toBlob(r, "image/png")); const url = URL.createObjectURL(blob);
    let sh = $(".oc-sheet"); if (sh) sh.remove(); sh = document.createElement("div"); sh.className = "oc-sheet";
    sh.innerHTML = `<div class="oc-sheet-in oc-pc" role="dialog" aria-label="Progress card"><div class="oc-sheet-h"><b>Your progress card</b><button class="oc-sheet-x" aria-label="Close">✕</button></div><img src="${url}" alt="Progress card"><div class="oc-sheet-f"><button class="oc-btn is-quiet oc-pc-dl">Save image</button><button class="oc-btn oc-pc-sh">Share</button></div></div>`;
    document.body.append(sh); requestAnimationFrame(() => sh.classList.add("is-open"));
    const close = () => { sh.classList.remove("is-open"); setTimeout(() => { sh.remove(); URL.revokeObjectURL(url); }, 200); };
    sh.querySelector(".oc-sheet-x").onclick = close; sh.onclick = e => { if (e.target === sh) close(); };
    sh.querySelector(".oc-pc-dl").onclick = () => download("OrgChem progress.png", blob, "image/png");
    const file = new File([blob], "OrgChem progress.png", { type: "image/png" }), shb = sh.querySelector(".oc-pc-sh");
    if (!(navigator.canShare && navigator.canShare({ files: [file] }))) shb.style.display = "none";
    shb.onclick = async () => { try { await navigator.share({ files: [file], title: "My OrgChem progress" }); } catch (e) {} };
  };
  OC.progressCard = progressCard; OC.gameData = gameData; OC.dueCount = dueCount;
  const progressBtn = () => {
    if (OC.current !== "Progress.md") return; const card1 = $("#oc-page .gm-card"); if (!card1 || $("#oc-page .oc-pcbtn")) return;
    const b = document.createElement("button"); b.className = "oc-btn oc-pcbtn"; b.textContent = "📸 Share my progress card"; b.onclick = progressCard;
    const f = document.createElement("a"); f.className = "oc-btn is-quiet oc-pcbtn"; f.href = "#!friends"; f.textContent = "🏆 Friends & leaderboards";
    card1.parentNode.insertBefore(f, card1.nextSibling); card1.parentNode.insertBefore(b, card1.nextSibling);
  };

  // ================================================================ swipe from the screen edge: back / forward
  let sw = null;
  document.addEventListener("touchstart", e => { if (e.touches.length !== 1 || $(".oc-sheet")) return; const t = e.touches[0], W = innerWidth; if (t.clientX < 24 || t.clientX > W - 24) sw = { x: t.clientX, y: t.clientY, dir: t.clientX < 24 ? 1 : -1, t: Date.now() }; else sw = null; }, { passive: true });
  document.addEventListener("touchmove", e => { if (!sw) return; const t = e.touches[0], dx = (t.clientX - sw.x) * sw.dir, dy = Math.abs(t.clientY - sw.y); if (dy > 60) { sw = null; edge(0); return; } edge(Math.max(0, Math.min(1, dx / 120)), sw.dir); }, { passive: true });
  document.addEventListener("touchend", e => { if (!sw) return; const t = e.changedTouches[0], dx = (t.clientX - sw.x) * sw.dir, dy = Math.abs(t.clientY - sw.y), dir = sw.dir; sw = null; edge(0);
    if (dx > 90 && dy < 60) { if (dir > 0) OC.command("app:go-back"); else history.forward(); } }, { passive: true });
  const edge = (f, dir) => { let h = $(".oc-swipehint"); if (!h) { h = document.createElement("div"); h.className = "oc-swipehint"; h.textContent = "‹"; document.body.append(h); }
    h.style.opacity = f; h.classList.toggle("is-r", dir < 0); h.textContent = dir < 0 ? "›" : "‹"; h.style.transform = `translateY(-50%) translateX(${dir < 0 ? -f * 40 : f * 40}px) scale(${0.7 + f * 0.5})`; h.classList.toggle("is-go", f >= 0.75); };

  // ================================================================ 3D viewer: camera mode ("on your desk")
  let camStream = null;
  const camBtn = () => {
    document.querySelectorAll(".px-m3-tools").forEach(tools => {
      if (tools.querySelector(".oc-cam")) return; if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) return;
      const b = document.createElement("button"); b.className = "oc-cam"; b.title = "Show the model on your desk (camera)"; b.setAttribute("aria-label", "Camera view");
      b.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 7h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
      tools.prepend(b);
      b.onclick = async () => {
        const stage = tools.closest(".px-m3-stage"); if (!stage) return;
        if (stage.classList.contains("oc-ar")) { stopCam(stage); return; }
        try { camStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false }); }
        catch (e) { toast("Couldn't open the camera. Allow camera access for this site to use desk view."); return; }
        const v = document.createElement("video"); v.className = "oc-ar-video"; v.playsInline = true; v.muted = true; v.autoplay = true; v.srcObject = camStream; stage.prepend(v); v.play().catch(() => {});
        stage.classList.add("oc-ar"); b.classList.add("is-on");
        if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === "function") { try { await DeviceOrientationEvent.requestPermission(); } catch (e) {} }
      };
    });
  };
  const stopCam = stage => { if (camStream) { camStream.getTracks().forEach(t => t.stop()); camStream = null; } document.querySelectorAll(".oc-ar").forEach(s => { s.classList.remove("oc-ar"); const v = s.querySelector(".oc-ar-video"); if (v) v.remove(); const b = s.querySelector(".oc-cam"); if (b) b.classList.remove("is-on"); }); };
  window.addEventListener("hashchange", () => stopCam());

  // ================================================================ hooks
  const after = () => { bmCache = ntCache = null; paintBtns(); homeBanner(); progressBtn(); camBtn(); };
  const origChrome = OC.chrome; OC.chrome = function () { const r = origChrome.apply(this, arguments); setTimeout(after, 0); return r; };
  const mo = new MutationObserver(() => { if (mo.t) return; mo.t = setTimeout(() => { mo.t = 0; camBtn(); progressBtn(); homeBanner(); if (OC.current && !$("#oc-page .oc-bmbtn")) paintBtns(); }, 250); });
  const boot = () => { mo.observe($("#oc-page"), { childList: true, subtree: true }); wrapPage("settings", addSettings); reminders(); };
  if ($("#oc-page")) boot(); else document.addEventListener("DOMContentLoaded", boot);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) reminders(); });
})();
