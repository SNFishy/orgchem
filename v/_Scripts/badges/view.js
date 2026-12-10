// Badges: bronze → diamond tiers from real progress, with prestige stars. Logic lives in _Scripts/game (window.ocGame).
//   await dv.view("_Scripts/decks", {silent: true}); await dv.view("_Scripts/badges")
if (typeof dv !== "undefined") {
  await dv.view("_Scripts/game", { silent: true }); // also loads the shared medal CSS
  const GM = window.ocGame, esc = GM.esc, TI = GM.tiers;
  const root = dv.container.createDiv({ cls: "ot bg" });
  let tab = localStorage.getItem("oc-bg") || "Overview", G = await GM.compute();
  const isNew = k => G.H[k] && Date.now() - G.H[k].t < 3 * 864e5;
  const medal = (b, big) => GM.medal(b, big).replace("</b>", `</b>${isNew(b.key) ? '<em class="bg-new">New!</em>' : ""}`);
  const draw = () => {
    const B = G.B, A = G.A, tiers = TI.map((t, i) => B.filter(b => b.tier >= i + 1).length), stars = B.reduce((s, b) => s + (b.stars || 0), 0);
    let h = `<div class="bg-tabs">${["Overview", "Time", "Chapters", "Skills", "Exams", "Quests", "Achievements"].map(t => `<button class="ot-chip ${tab === t ? "is-on" : ""}" data-t="${t}">${t}</button>`).join("")}</div>`;
    if (tab === "Overview") {
      const near = B.filter(b => b.next != null && !b.chapter && b.key !== "time" && b.key !== "streak").map(b => [b, (b.v - (b.th[b.tier - 1] || 0)) / (b.next - (b.th[b.tier - 1] || 0))]).sort((a, c) => c[1] - a[1]).slice(0, 4).map(x => x[0]);
      const recent = Object.entries(G.H).filter(([k]) => !k.startsWith("__")).sort((a, c) => c[1].t - a[1].t).slice(0, 6).map(([k, v]) => { const b = B.find(x => x.key === k), a = A.find(x => "a-" + x.k === k); return b && v.tier ? `${b.icon} ${esc(b.name)} <b style="color:${TI[v.tier - 1][1]}">${TI[v.tier - 1][0]}</b>` : a ? `${a.icon} ${esc(a.name)}` : ""; }).filter(Boolean);
      h += `<div class="bg-sum">${TI.map((t, i) => `<div class="bg-tc"><div class="gm-m" style="--a:${t[1]};--b:${t[2]}"><span>${tiers[i]}</span></div><em>${t[0]}</em></div>`).join("")}<div class="bg-tc"><div class="gm-m bg-star"><span>${stars}</span></div><em>Prestige ★</em></div><div class="bg-tc"><div class="gm-m bg-ach"><span>${A.filter(a => a.ok).length}</span></div><em>Achievements</em></div></div>
        <div class="bg-help ot-muted">Reach Diamond on most badges and a ✦ Prestige button appears: it resets that badge to zero and adds a permanent gold star (+250 XP each).</div>
        <div class="bg-grid">${medal(B.find(b => b.key === "time"), true)}${medal(B.find(b => b.key === "streak"), true)}</div>
        <div class="ot-k">Closest to the next tier</div><div class="bg-grid">${near.map(b => medal(b)).join("")}</div>
        ${recent.length ? `<div class="ot-k">Recently earned</div><div class="ot-row">${recent.map(r => `<span class="ot-chip">${r}</span>`).join("")}</div>` : ""}`;
    } else if (tab === "Chapters") {
      h += `<div class="ot-muted bg-help">Each chapter earns one tier per goal met: paper ≥ 60%, flashcards ≥ 60% learned, recall ≥ 70%, practice questions ≥ 50% done, trainers ≥ 70%. All five = Diamond.</div>${medal(B.find(b => b.key === "mastery"), true)}<div class="bg-chs">${G.CH.map(c => { const t = c.met ? TI[c.met - 1] : null; return `<div class="bg-ch ${t ? "" : "is-locked"}" data-c="${c.n}"><div class="gm-m" style="${t ? `--a:${t[1]};--b:${t[2]}` : ""}"><span>${c.n}</span>${c.met === 5 ? '<i class="gm-sp">✦</i>' : ""}</div><div class="bg-t"><b>${esc(c.title)}</b><span>${t ? t[0] : "Not started"}</span><ul>${c.crit.map(([n, ok, d]) => `<li class="${ok ? "is-ok" : ""}">${ok ? "✓" : "○"} ${n} <small>${esc(d)}</small></li>`).join("")}</ul></div></div>`; }).join("")}</div>`;
    } else if (tab === "Achievements") {
      h += `<div class="bg-grid">${A.map(a => `<div class="gm-b ${a.ok ? "" : "is-locked"}"><div class="gm-m bg-ach"><span>${a.icon}</span></div><div class="gm-bt"><div class="gm-bn"><b>${esc(a.name)}</b>${isNew("a-" + a.k) ? '<em class="bg-new">New!</em>' : ""}</div><span>${esc(a.desc)}</span></div></div>`).join("")}</div>`;
    } else {
      if (tab === "Time") h += `<div class="ot-muted bg-help">Time studied = focus sessions + timed papers + about 45 s per trainer answer (${G.hours.toFixed(1)} h so far). Tiers: 1 h, 5 h, 15 h, 40 h, 100 h.</div>`;
      if (tab === "Quests") h += `<div class="ot-muted bg-help">A quest week counts when you finish all three of that week's quests. Seasonal challenges change each month. See <a data-l="Quests and Records">Quests and Records</a>.</div>`;
      h += `<div class="bg-grid">${B.filter(b => b.group === tab && !b.chapter).map(b => medal(b, tab === "Time")).join("")}</div>`;
    }
    root.innerHTML = h;
    root.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { tab = b.dataset.t; localStorage.setItem("oc-bg", tab); draw(); });
    root.querySelectorAll("[data-l]").forEach(a => a.onclick = () => app.workspace.openLinkText(a.dataset.l, "", false));
    root.querySelectorAll(".bg-ch").forEach(c => c.onclick = () => app.workspace.openLinkText(`${String(c.dataset.c).padStart(2, "0")} Simple Notes`, "", false));
    root.querySelectorAll("[data-p]").forEach(b => b.onclick = async e => { e.stopPropagation();
      if (b.dataset.armed !== "1") { b.dataset.armed = "1"; b.textContent = "Click again to reset this badge for a ★"; return; }
      if (await GM.prestige(b.dataset.p)) { try { new Notice("✦ Prestige! A new star has been added."); } catch (x) {} G = await GM.compute(); draw(); } });
  };
  draw();
  window.ocBadges = { tiers: () => TI.map((t, i) => G.B.filter(b => b.tier >= i + 1).length) };
}
