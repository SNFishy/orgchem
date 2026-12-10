// "Continue where you left off" bar for Home.  await dv.view("_Scripts/continue")
if (typeof dv !== "undefined") {
  if (!window.ocEmojiObs) { try { await dv.view("_Scripts/icons"); } catch (e) {} }
  const ad = app.vault.adapter, esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const SKIP = /^(00 Home|Chapters|Practise|Trainers|University|Look Up|Progress|Search)\.md$|^_|\.(json|canvas)$/;
  const recent = (app.workspace.getLastOpenFiles ? app.workspace.getLastOpenFiles() : []).filter(p => !SKIP.test(p.split("/").pop()) && !p.startsWith("_") && app.vault.getAbstractFileByPath(p));
  const act = await rj("_Data/activity.json", []);
  const KIND = { qbank: ["Question Bank", "questions"], chq: ["Chapter Questions", "chapter questions"], redo: ["Redo Mistakes", "redo mistakes"], peri: ["Pericyclic Reactions", "pericyclic practice"], daily: ["Daily 10", "Daily 10"], m3d: ["3D Models", "3D models"], drills: ["Mechanism Drills", "mechanism drills"], errors: ["Arrow Error Spotter", "arrow errors"], predict: ["Predict the Product", "predict the product"],
    synth: ["Synthesis Puzzles", "synthesis puzzles"], stereo: ["Stereo Trainer", "stereo"], spectro: ["Spectroscopy Trainer", "spectroscopy"], tests: ["Chemical Tests", "chemical tests"], glossary: ["Glossary Quiz", "glossary"],
    mini: ["Mini Papers", "a mini-paper"], paper: ["Exam Prep", "exam papers"],
    usynth: ["Synthesis Problems", "synthesis problems"], uspec: ["Spectroscopy Problems", "spectroscopy problems"], mechwhy: ["Mechanism Why Questions", "mechanism why questions"] };
  const last = [...act].reverse().find(a => KIND[a.k]);
  const ago = t => { const m = Math.round((Date.now() - t) / 6e4); return m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} d ago`; };
  const left = app.workspace.leftSplit;
  const bar = dv.container.createDiv({ cls: "oc-cont" });
  const name = p => p.split("/").pop().replace(/\.md$/, "");
  const where = p => { const f = p.split("/"); return f.length > 1 ? f[f.length - 2].replace(/^\d+\s+/, "") : ""; };
  let h = `<div class="oc-cont-l"><span class="oc-cont-k">Continue</span>`;
  if (recent.length) h += `<a class="oc-cont-main" data-p="${esc(recent[0])}"><b>${esc(name(recent[0]))}</b><em>${esc(where(recent[0]))}</em></a>` + recent.slice(1, 4).map(p => `<a class="oc-cont-chip" data-p="${esc(p)}">${esc(name(p))}</a>`).join("");
  else h += `<span class="oc-cont-none">Nothing opened yet. Start with Chapter 1 or the Daily 10.</span>`;
  if (last) h += `<a class="oc-cont-chip is-act" data-l="${esc(KIND[last.k][0])}" data-c="${last.k === "qbank" && last.c ? last.c : ""}">Last practice: ${esc(KIND[last.k][1])}${last.c ? ` · ch ${esc(last.c)}` : ""} <small>${ago(last.t)}</small></a>`;
  h += `</div>`;
  if (left) h += `<button class="oc-cont-side" title="Show or hide the left sidebar. Obsidian remembers your choice. To use a key instead, set one for Toggle left sidebar in Settings, Hotkeys.">${left.collapsed ? "Show sidebar" : "Hide sidebar"}</button>`;
  bar.innerHTML = h;
  bar.querySelectorAll("[data-p]").forEach(a => a.onclick = e => { e.preventDefault(); const f = app.vault.getAbstractFileByPath(a.dataset.p); if (f) app.workspace.getLeaf(e.ctrlKey || e.metaKey).openFile(f); });
  bar.querySelectorAll("[data-l]").forEach(a => a.onclick = e => { e.preventDefault(); if (a.dataset.c) { const st = JSON.parse(localStorage.getItem("oc-qb") || "{}"); st.c = a.dataset.c; localStorage.setItem("oc-qb", JSON.stringify(st)); } app.workspace.openLinkText(a.dataset.l, "", false); });
  const sb = bar.querySelector(".oc-cont-side");
  const lab = () => { if (sb) sb.textContent = left.collapsed ? "Show sidebar" : "Hide sidebar"; };
  if (sb) sb.onclick = () => { left.toggle ? left.toggle() : (left.collapsed ? left.expand() : left.collapse()); setTimeout(lab, 50); };
  if (sb && app.workspace.on && dv.component && dv.component.registerEvent) dv.component.registerEvent(app.workspace.on("layout-change", lab));
}
