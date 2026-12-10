// Site search: chapters, reagents, molecules, mechanisms, definitions, Data Book, tools.  await dv.view("_Scripts/search")
if (typeof dv !== "undefined") {
  if (!window.ocEmojiObs) { try { await dv.view("_Scripts/icons"); } catch (e) {} }
  const ad = app.vault.adapter, rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const root = dv.container.createDiv({ cls: "oc-search" });
  root.innerHTML = `<div class="os-box"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg><input type="search" placeholder="Type a chapter, reagent, molecule, mechanism, definition or Data Book table…" autocomplete="off"></div>
    <div class="os-cats"></div><div class="os-res"><div class="os-hint">Start typing. Use ↑ ↓ to move and Enter to open.</div></div>`;
  const inp = root.querySelector("input"), res = root.querySelector(".os-res"), cats = root.querySelector(".os-cats");
  const [reag, glos, mech, chapters] = await Promise.all([rj("_Data/reagents.json", []), rj("_Data/glossary.json", []), rj("_Data/mechanisms.json", []), rj("_Data/chapters.json", {})]);
  const nn = n => String(n).padStart(2, "0");
  const items = [];
  const add = (cat, title, sub, go, extra) => items.push({ cat, title, sub, go, k: (title + " " + (extra || "")).toLowerCase() });
  for (const [n, c] of Object.entries(chapters)) for (const [pg, lab] of [["Simple Notes", "Simple Notes"], ["Source Notes", "Source Notes"], ["Mechanisms", "Mechanisms"], ["Flashcards", "Flashcards"], ["Practice Questions", "Questions"], ["Exam Paper", "Exam Paper"]])
    add("Chapters", `${n} · ${c.title}`, lab, { link: `${nn(n)} ${pg}` }, `chapter ${n} ch${n} ${lab}`);
  for (const r of reag) add("Reagents", r.name, [r.formula, r.category].filter(Boolean).join(" · "), { reagent: r.name }, [r.formula, ...(r.aka || [])].join(" "));
  for (const m of mech) add("Mechanisms", m.name, `Chapter ${m.chapter}${m.overall ? " · " + m.overall : ""}`, { link: `${m.page}#${m.name.replace(/[#^|\[\]]/g, " ")}` }, (m.reagents || []).join(" ") + " " + (m.type || []).join(" "));
  for (const g of glos) add("Definitions", g.term, `Chapter ${g.chapter}`, { link: `${nn(g.chapter)} Definitions#${g.term}` });
  for (const f of app.vault.getMarkdownFiles()) {
    const p = f.path;
    if (/^(_|01 Chapters|02 Definitions|03 Equations)/.test(p)) continue;
    const cat = p.startsWith("07 Molecules/") ? "Molecules" : p.startsWith("05 Data Book/") ? "Data Book" : p.startsWith("08 Study Tools/Spectra/") ? "Spectra" : p.startsWith("04 Mechanisms/") ? "Mechanisms" : "Pages";
    add(cat, f.basename, p.split("/").slice(0, -1).join(" › ") || "Home", { path: p });
  }
  const ORDER = ["Pages", "Chapters", "Reagents", "Molecules", "Mechanisms", "Definitions", "Data Book", "Spectra"];
  let cat = "All", sel = 0, shown = [];
  const score = (it, q, ws) => { const t = it.title.toLowerCase(); if (t === q) return 0; if (t.startsWith(q)) return 1; if (ws.every(w => t.includes(w))) return 2 + t.length / 1000; if (ws.every(w => it.k.includes(w))) return 4; return -1; };
  const open = (it, newTab) => {
    const g = it.go;
    if (g.reagent) { localStorage.setItem("oc-rg-q", g.reagent); app.workspace.openLinkText("Reagents", "", newTab); }
    else if (g.path) { const f = app.vault.getAbstractFileByPath(g.path); if (f) app.workspace.getLeaf(newTab).openFile(f); }
    else app.workspace.openLinkText(g.link, "", newTab);
  };
  const draw = () => {
    const q = inp.value.trim().toLowerCase(), ws = q.split(/\s+/).filter(Boolean);
    if (!q) { cats.innerHTML = ""; res.innerHTML = `<div class="os-hint">Start typing. Use ↑ ↓ to move and Enter to open. ${items.length.toLocaleString()} things to find.</div>`; shown = []; return; }
    const hits = items.map(it => [it, score(it, q, ws)]).filter(x => x[1] >= 0).sort((a, b) => a[1] - b[1]).map(x => x[0]);
    const count = c => hits.filter(h => h.cat === c).length;
    cats.innerHTML = ["All", ...ORDER].filter(c => c === "All" || count(c)).map(c => `<button class="os-cat ${c === cat ? "is-on" : ""}" data-c="${c}">${c}<span>${c === "All" ? hits.length : count(c)}</span></button>`).join("");
    cats.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { cat = b.dataset.c; sel = 0; draw(); inp.focus(); });
    shown = hits.filter(h => cat === "All" || h.cat === cat).slice(0, 60);
    if (sel >= shown.length) sel = 0;
    res.innerHTML = shown.length ? shown.map((h, i) => `<a class="os-row ${i === sel ? "is-sel" : ""}" data-i="${i}"><span class="os-c">${esc(h.cat)}</span><b>${esc(h.title)}</b><em>${esc(h.sub)}</em></a>`).join("") : `<div class="os-hint">Nothing found for “${esc(inp.value)}”.</div>`;
    res.querySelectorAll("[data-i]").forEach(a => a.onclick = e => { e.preventDefault(); open(shown[+a.dataset.i], e.ctrlKey || e.metaKey); });
  };
  let tm; inp.oninput = () => { clearTimeout(tm); tm = setTimeout(() => { sel = 0; draw(); }, 80); };
  inp.onkeydown = e => {
    if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(shown.length - 1, sel + 1); draw(); res.querySelector(".is-sel")?.scrollIntoView({ block: "nearest" }); }
    else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(0, sel - 1); draw(); res.querySelector(".is-sel")?.scrollIntoView({ block: "nearest" }); }
    else if (e.key === "Enter" && shown[sel]) { e.preventDefault(); open(shown[sel], e.ctrlKey || e.metaKey); }
  };
  setTimeout(() => inp.focus(), 60);
}
