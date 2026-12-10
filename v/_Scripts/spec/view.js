// Spec checklist with two tabs: the OCR H432 spec and the Book spec (every section of the textbook).  await dv.view("_Scripts/spec")
// Ratings: _Data/spec-ratings.json (OCR, unchanged ids) and _Data/book-spec-ratings.json (book).
const SC_COL = { 1: "#ff6b78", 2: "#f5c542", 3: "#2dd4bf" };
const SC_LAB = { 1: "Red", 2: "Yellow", 3: "Green" };
const scEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const scBold = s => { const e = scEsc(s), m = e.match(/^([^:.]{2,58}[A-Za-z)]):\s(.*)$/); return m ? `<b>${m[1]}:</b> ${m[2]}` : e; };
if (typeof dv !== "undefined") {
  if (!window.ocEmojiObs) { try { await dv.view("_Scripts/icons"); } catch (e) {} }
  const ad = app.vault.adapter;
  const readJ = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const OCR = await readJ("_Data/spec.json", { modules: [] }), BOOK = await readJ("_Data/book-spec.json", { chapters: [] });
  const FILES = { ocr: "_Data/spec-ratings.json", book: "_Data/book-spec-ratings.json" };
  const R = { ocr: await readJ(FILES.ocr, {}), book: await readJ(FILES.book, {}) };
  const ls = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  let tab = ls("oc-sc-tab", "ocr"), filt = ls("oc-sc-f", "all"), q = "";
  const open = { ocr: new Set(ls("oc-sc-open", [])), book: new Set(ls("oc-sc-open-b", [])) };
  const saveOpen = () => { localStorage.setItem("oc-sc-open", JSON.stringify([...open.ocr])); localStorage.setItem("oc-sc-open-b", JSON.stringify([...open.book])); };
  // normalise both trees to groups -> sections -> items
  const T = {
    ocr: OCR.modules.map(m => ({ id: m.id, num: m.id, t: m.title, secs: [{ id: m.id, t: "", items: m.points.map(p => ({ id: p.id, code: p.id, t: p.text, links: p.links || [] })) }] })),
    book: BOOK.chapters.map(c => ({ id: "c" + c.n, num: String(c.n), t: c.t, ch: c.n, simple: c.simple, secs: c.secs.map(s => ({ id: s.id, t: s.t, src: c.src, items: s.items.map(i => ({ id: i.id, t: i.d || i.t, we: i.we, sec: i.sec })) })) }))
  };
  const itemsOf = g => g.secs.flatMap(s => s.items);
  const root = dv.container.createDiv({ cls: "sc2" });
  const keep = it => { const r = (R[tab][it.id] || {}).r; if (filt === "todo" && r) return false; if (filt === "weak" && !(r && r < 3)) return false; if (q && !it.t.toLowerCase().includes(q)) return false; return true; };
  const bar = (items, h) => { const n = items.length || 1, c = k => items.filter(i => (R[tab][i.id] || {}).r === k).length; return `<div class="sc2-bar" style="height:${h || 8}px">${[3, 2, 1].map(k => `<i style="width:${100 * c(k) / n}%;background:${SC_COL[k]}"></i>`).join("")}</div>`; };
  const rag = it => { const r = (R[tab][it.id] || {}).r; return `<div class="sc2-rag">${[1, 2, 3].map(k => `<button class="sc2-r k${k} ${r === k ? "is-on" : ""}" data-i="${scEsc(it.id)}" data-r="${k}" title="${SC_LAB[k]}" aria-label="${SC_LAB[k]}"></button>`).join("")}</div>`; };
  const draw = () => {
    const groups = T[tab], all = groups.flatMap(itemsOf), cnt = k => all.filter(i => (R[tab][i.id] || {}).r === k).length, un = all.length - cnt(1) - cnt(2) - cnt(3);
    const pct = Math.round(100 * cnt(3) / (all.length || 1));
    let h = `<div class="sc2-tabs">${[["ocr", "OCR spec", T.ocr.flatMap(itemsOf).length], ["book", "Book spec", T.book.flatMap(itemsOf).length]].map(([k, t, n]) => `<button class="sc2-tab ${tab === k ? "is-on" : ""}" data-t="${k}">${t}<span>${n}</span></button>`).join("")}</div>`;
    h += `<div class="sc2-sum"><div class="sc2-ring" style="--p:${pct}"><b>${pct}%</b><span>green</span></div><div class="sc2-sumr">${bar(all, 10)}
      <div class="sc2-legend"><span><i style="background:${SC_COL[3]}"></i>${cnt(3)} green</span><span><i style="background:${SC_COL[2]}"></i>${cnt(2)} yellow</span><span><i style="background:${SC_COL[1]}"></i>${cnt(1)} red</span><span><i class="o"></i>${un} unrated</span></div>
      <div class="sc2-tools"><input class="sc2-q" type="search" placeholder="Search ${tab === "ocr" ? "spec points" : "topics"}…" value="${scEsc(q)}">${[["all", "All"], ["todo", "Unrated"], ["weak", "Red + yellow"]].map(([k, t]) => `<button class="sc2-chip ${filt === k ? "is-on" : ""}" data-f="${k}">${t}</button>`).join("")}<button class="sc2-chip sc2-x">${open[tab].size ? "Collapse all" : "Expand all"}</button></div></div></div>`;
    h += `<div class="sc2-list">`;
    for (const g of groups) {
      const its = itemsOf(g), shown = its.filter(keep); if (!shown.length) continue;
      const isO = open[tab].has(g.id) || !!q, got = its.filter(i => (R[tab][i.id] || {}).r === 3).length;
      h += `<div class="sc2-g ${isO ? "is-open" : ""}"><div class="sc2-gh" data-g="${scEsc(g.id)}"><span class="sc2-chev">›</span><b class="sc2-num">${scEsc(g.num)}</b><span class="sc2-gt">${scEsc(g.t)}</span>${bar(its, 6)}<em>${got}/${its.length}</em></div>`;
      if (isO) {
        h += `<div class="sc2-body">`;
        if (g.ch) h += `<div class="sc2-glinks"><a class="sc2-a" data-l="${scEsc(g.simple)}">Simple Notes</a><a class="sc2-a" data-l="${scEsc(g.secs[0].src)}">Source Notes</a><a class="sc2-pr" data-c="${g.ch}">practise ▶</a></div>`;
        for (const s of g.secs) {
          const si = s.items.filter(keep); if (!si.length) continue;
          if (s.t) h += `<div class="sc2-sh"><span class="sc2-sn">${scEsc(s.id)}</span><span>${scEsc(s.t)}</span><a class="sc2-a sc2-read" data-l="${scEsc(s.src + "#" + s.id + " " + s.t)}">read ›</a></div>`;
          for (const it of si) {
            const r = (R[tab][it.id] || {}).r;
            const links = it.links ? `<div class="sc2-l">${it.links.map(l => `<a class="sc2-a" data-l="${String(l.ch).padStart(2, "0")} Simple Notes" title="${scEsc(l.t)}">ch ${l.ch}</a>`).join("")}${it.links.length ? `<a class="sc2-pr" data-c="${it.links[0].ch}">practise ▶</a>` : `<span class="sc2-m">not in the book</span>`}</div>` : "";
            h += `<div class="sc2-p r${r || 0}${it.code ? "" : " nc"}">${it.code ? `<code>${scEsc(it.code)}</code>` : ""}<div class="sc2-t">${it.we ? `<span class="sc2-we">worked example</span> ` : ""}${it.we ? scEsc(it.t.replace(/^Worked example: /, "")) : scBold(it.t)}${links}</div>${rag(it)}</div>`;
          }
        }
        h += `</div>`;
      }
      h += `</div>`;
    }
    h += `</div>`;
    h += tab === "ocr" ? (!OCR.verified ? `<div class="sc2-note">Paraphrased from the OCR H432 specification. Check the exact wording against the official document.</div>` : "")
      : `<div class="sc2-note">Every numbered section of the textbook, with its key points taken from the Simple Notes and the book's worked examples. Sections with no separate points are rated as a whole.</div>`;
    root.innerHTML = h;
    root.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { tab = b.dataset.t; localStorage.setItem("oc-sc-tab", JSON.stringify(tab)); q = ""; draw(); });
    root.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { filt = b.dataset.f; localStorage.setItem("oc-sc-f", JSON.stringify(filt)); draw(); });
    const qi = root.querySelector(".sc2-q"); let tmr; qi.oninput = () => { clearTimeout(tmr); tmr = setTimeout(() => { q = qi.value.trim().toLowerCase(); draw(); const n = root.querySelector(".sc2-q"); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 250); };
    root.querySelector(".sc2-x").onclick = () => { open[tab] = open[tab].size ? new Set() : new Set(T[tab].map(g => g.id)); saveOpen(); draw(); };
    root.querySelectorAll(".sc2-gh").forEach(b => b.onclick = () => { const k = b.dataset.g; open[tab].has(k) ? open[tab].delete(k) : open[tab].add(k); saveOpen(); draw(); });
    root.querySelectorAll(".sc2-r").forEach(b => b.onclick = async () => { const f = FILES[tab]; R[tab] = await readJ(f, {}); const p = b.dataset.i, k = Number(b.dataset.r); if ((R[tab][p] || {}).r === k) delete R[tab][p]; else R[tab][p] = { r: k, t: Date.now() }; if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(f, JSON.stringify(R[tab])); const y = root.closest(".view-content, .markdown-preview-view")?.scrollTop; draw(); });
    root.querySelectorAll(".sc2-a").forEach(a => a.onclick = e => { e.stopPropagation(); app.workspace.openLinkText(a.dataset.l, dv.currentFilePath || "", true); });
    root.querySelectorAll(".sc2-pr").forEach(a => a.onclick = e => { e.stopPropagation(); const st = JSON.parse(localStorage.getItem("oc-qb") || "{}"); st.c = a.dataset.c; st.t = "all"; localStorage.setItem("oc-qb", JSON.stringify(st)); app.workspace.openLinkText("Question Bank", "", true); });
  };
  draw();
}
