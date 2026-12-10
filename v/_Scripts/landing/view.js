// Website-style hero for Home: greeting, level and XP, main actions, trophy shelf, this week's quests, seasonal challenge.
//   await dv.view("_Scripts/game", {silent: true}); await dv.view("_Scripts/landing")
if (typeof dv !== "undefined" && !window.__ocLooks) { window.__ocLooks = 1; try { new Function(await app.vault.adapter.read("_Scripts/looks/apply.js"))(); } catch (e) { console.warn(e); } }
if (typeof dv !== "undefined") {
  await dv.view("_Scripts/game", { silent: true }); // also loads the shared medal CSS
  const G = await window.ocGame.compute(), esc = window.ocGame.esc, TI = window.ocGame.tiers;
  const ad = app.vault.adapter, rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const daily = await rj("_Data/daily.json", {}), now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const dDone = (daily[today] || {}).done, h = now.getHours();
  const greet = h < 5 ? "Burning the midnight oil" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  const qd = G.quests.filter(q => q.done).length, s = G.season;
  if (!window.ocIconData) { try { window.ocIconData = JSON.parse(await app.vault.adapter.read("_Scripts/icons/icons.json")); } catch (e) { window.ocIconData = { icons: {}, pages: {} }; } }
  const ico = n => `<svg class="oc-ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${window.ocIconData.icons[n] || ""}</svg>`;
  const root = dv.container.createDiv({ cls: "ld" });
  root.innerHTML = `<section class="ld-hero">
    <div class="ld-l"><div class="ld-eyebrow">OCR A-level · Organic Chemistry</div><h1>${greet}.</h1>
      <p>${G.cur ? `You're on a ${G.cur}-day streak. ` : ""}${dDone ? "Today's Daily 10 is done. " : "Today's Daily 10 is waiting. "}${qd}/3 weekly quests complete${G.toExam != null && G.toExam >= 0 ? `, ${G.toExam} days to your exam` : ""}.</p>
      <div class="ld-cta"><a class="ld-btn is-main" data-l="Daily 10">${dDone ? ico("check") + " Daily 10 done" : ico("star") + " Start Daily 10"}</a><a class="ld-btn" data-l="Chapters">${ico("library")} Chapters</a><a class="ld-btn" data-l="Search">${ico("search")} Search</a><a class="ld-btn" data-l="Focus Timer">${ico("clock")} Focus</a></div></div>
    <div class="ld-r" data-l="Quests and Records"><div class="ld-lv"><b>${G.lv.L}</b><span>level</span></div><div class="ld-lvt"><b>${esc(G.lv.title)}</b><span>${G.xp.toLocaleString()} XP · ${(G.lv.hi - G.xp).toLocaleString()} to next</span><div class="ld-xpb"><i style="width:${Math.round(100 * G.lv.pct)}%"></i></div></div></div>
  </section>
  <section class="ld-row">
    <div class="ld-card" data-l="Badges"><div class="ld-k">Trophy shelf</div><div class="ld-shelf">${G.trophies.length ? G.trophies.map(b => { const t = TI[b.tier - 1]; return `<div class="ld-tr" title="${esc(b.name)} · ${t[0]}${b.stars ? " · " + b.stars + "★" : ""}"><div class="gm-m" style="--a:${t[1]};--b:${t[2]}"><span>${b.icon}</span></div><small>${esc(b.name)}</small></div>`; }).join("") : `<span class="ld-muted">Your best five badges will sit here. Earn your first by studying for an hour.</span>`}</div></div>
    <div class="ld-card" data-l="Quests and Records"><div class="ld-k">Weekly quests · ${qd}/3</div>${G.quests.map(q => `<div class="ld-q ${q.done ? "is-done" : ""}"><span>${q.done ? "✓" : q.icon}</span><em>${esc(q.text)}</em><small>${Math.round(q.v)}/${q.goal}</small></div>`).join("")}</div>
    <div class="ld-card" data-l="Quests and Records"><div class="ld-k">Seasonal challenge</div><div class="ld-s"><span>${s.icon}</span><div><b>${esc(s.name)}</b><em>${esc(s.text)}</em></div></div><div class="ld-xpb"><i style="width:${Math.min(100, 100 * s.v / s.goal)}%"></i></div><small class="ld-muted">${s.v}/${s.goal}${s.done ? " · won" : ` · ends ${s.ends}`}</small></div>
  </section>`;
  root.querySelectorAll("[data-l]").forEach(a => a.onclick = e => { e.preventDefault(); e.stopPropagation(); app.workspace.openLinkText(a.dataset.l, "", false); });
}
