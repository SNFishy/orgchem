// Patched by gen_field_content.py: plain-text fallback so a question is never blank.
// Retrieval practice before reading.  await dv.view("_Scripts/recall", {chapter: 8})
// 5 cards from this chapter + 2 from earlier chapters, the same set all day. Marks saved in _Data/recall.json.
const RC_FILE = "_Data/recall.json";
const rcEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
if (typeof dv !== "undefined") {
  const ocAct = async (k, s, c) => { let a = []; try { if (await app.vault.adapter.exists("_Data/activity.json")) a = JSON.parse(await app.vault.adapter.read("_Data/activity.json")); } catch (e) {} a.push({ t: Date.now(), k, s, c }); await app.vault.adapter.write("_Data/activity.json", JSON.stringify(a.slice(-20000))); };
  const ch = Number(input && input.chapter), ad = app.vault.adapter, NN = n => String(n).padStart(2, "0");
  if (!window.ocDecks) { try { await dv.view("_Scripts/decks", { silent: true }); } catch (e) {} }
  const D = window.ocDecks;
  const cardsOf = async n => { const f = app.vault.getMarkdownFiles().find(x => x.basename === `${NN(n)} Flashcards`); return f && D ? D.parse(await app.vault.cachedRead(f)).filter(c => c.q && c.a) : []; };
  const today = new Date().toISOString().slice(0, 10);
  let seed = [...(today + ch)].reduce((s, c) => (s * 33 + c.charCodeAt(0)) >>> 0, 5381);
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const pickN = (arr, k) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, k); };
  const mine = pickN(await cardsOf(ch), 5).map(c => Object.assign(c, { from: ch }));
  const earlier = [];
  if (ch > 1) for (const n of pickN(Array.from({ length: ch - 1 }, (_, i) => i + 1), 2)) { const c = pickN(await cardsOf(n), 1)[0]; if (c) earlier.push(Object.assign(c, { from: n })); }
  const qs = mine.concat(earlier);
  const load = async () => { try { if (await ad.exists(RC_FILE)) return JSON.parse(await ad.read(RC_FILE)); } catch (e) {} return {}; };
  const box = dv.container.createDiv({ cls: "ot rc" });
  let open = localStorage.getItem("oc-rc-open") === "1";
  const draw = async () => {
    const d = await load(), day = ((d[ch] || {})[today]) || {};
    const done = Object.keys(day).length, ok = Object.values(day).filter(v => v).length;
    box.innerHTML = `<div class="rc-h" role="button" tabindex="0"><div><div class="rc-t">Warm-up · ${qs.length} quick questions</div><div class="ot-muted">Answer in your head first, then reveal.</div></div><div class="rc-right"><span class="rc-score">${done ? `${ok}/${done}` : ""}</span><span class="rc-tog">${open ? "Hide" : "Start"}</span></div></div>
      <div class="rc-list" ${open ? "" : "hidden"}>${qs.map((c, i) => { const m = day[i]; return `<div class="rc-q ${m === true ? "is-ok" : m === false ? "is-bad" : ""}"><div class="rc-n">${i + 1}</div><div class="rc-body"><div class="rc-qt"><span data-md="q${i}"></span>${c.from !== ch ? ` <span class="ot-badge is-violet">ch ${c.from}</span>` : ""}</div><div class="rc-a" data-md="a${i}" ${m === undefined ? "hidden" : ""}></div></div>
        <div class="rc-btns">${m === undefined ? `<button class="ot-btn rc-show" data-i="${i}">Show</button>` : ""}<button class="ot-chip rc-m" data-i="${i}" data-v="1" ${m === undefined ? "hidden" : ""}>✓</button><button class="ot-chip rc-m" data-i="${i}" data-v="0" ${m === undefined ? "hidden" : ""}>✗</button></div></div>`; }).join("")}</div>`;
    box.toggleClass("is-open", open);
    const hd = box.querySelector(".rc-h"); hd.onclick = () => { open = !open; localStorage.setItem("oc-rc-open", open ? "1" : "0"); draw(); }; hd.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hd.onclick(); } };
    box.querySelectorAll("[data-md]").forEach(el => { const k = el.dataset.md, c = qs[Number(k.slice(1))]; { const t = k[0] === "q" ? c.q : c.a; let sp = null; try { sp = dv.el("span", t); } catch (e) {} if (!sp || !sp.textContent.trim()) { if (sp) sp.remove(); sp = document.createElement("span"); sp.textContent = String(t); } el.appendChild(sp); } });
    box.querySelectorAll(".rc-show").forEach(b => b.onclick = () => { const q = b.closest(".rc-q"); q.querySelector(".rc-a").hidden = false; q.querySelectorAll(".rc-m").forEach(x => x.hidden = false); b.remove(); });
    box.querySelectorAll(".rc-m").forEach(b => b.onclick = async () => {
      const d2 = await load(); const c = (d2[ch] = d2[ch] || {}); const dd = (c[today] = c[today] || {}); dd[b.dataset.i] = b.dataset.v === "1";
      if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(RC_FILE, JSON.stringify(d2)); await ocAct("recall", b.dataset.v === "1" ? 1 : 0, Number(ch)); draw();
    });
  };
  if (qs.length) await draw();
}
