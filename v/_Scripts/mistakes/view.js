// Mistake log: a form + list. Saved in _Data/mistakes.json; feeds "Missed Topics Deck".
//   await dv.view("_Scripts/mistakes")
const MK_FILE = "_Data/mistakes.json";
const mkEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const load = async () => { try { if (await ad.exists(MK_FILE)) return JSON.parse(await ad.read(MK_FILE)); } catch (e) {} return []; };
  const save = async d => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(MK_FILE, JSON.stringify(d, null, 1)); };
  if (!window.ocDecks) { try { await dv.view("_Scripts/decks", { silent: true }); } catch (e) {} }
  let papers = []; try { papers = JSON.parse(await ad.read("_Data/papers.json")); } catch (e) {}
  const root = dv.container.createDiv({ cls: "mk" });
  const form = root.createDiv({ cls: "mk-form" });
  const f = {};
  const field = (k, label, el) => { const w = form.createDiv({ cls: "mk-f mk-" + k }); w.createEl("label", { text: label }); f[k] = el(w); };
  field("paper", "Paper", w => { const s = w.createEl("select", { cls: "dropdown" }); s.createEl("option", { text: "(other / practice question)", value: "" }); for (const p of papers) s.createEl("option", { text: `${p.code} · ${p.title}`, value: p.code }); return s; });
  field("q", "Question", w => w.createEl("input", { attr: { placeholder: "e.g. 18(c)" } }));
  field("chapter", "Chapter", w => w.createEl("input", { attr: { type: "number", min: 1, max: 31, placeholder: "1–31" } }));
  field("topic", "Topic", w => w.createEl("input", { attr: { placeholder: "e.g. E2 anti-periplanar" } }));
  field("wrong", "What went wrong", w => w.createEl("textarea", { attr: { rows: 2, placeholder: "What I wrote / forgot" } }));
  field("right", "Correct point (becomes the card's answer)", w => w.createEl("textarea", { attr: { rows: 2, placeholder: "What the mark scheme wanted" } }));
  f.paper.onchange = () => { const p = papers.find(x => x.code === f.paper.value); if (p && p.chapter) f.chapter.value = p.chapter; };
  const btn = form.createEl("button", { cls: "mk-add mod-cta", text: "＋ Add mistake" });
  const list = root.createDiv({ cls: "mk-list" });
  const draw = async () => {
    const d = await load();
    list.innerHTML = d.length ? `<div class="mk-n">${d.length} mistake${d.length === 1 ? "" : "s"} logged · they feed the <a data-link="Missed Topics Deck">Missed Topics Deck</a></div>` + d.slice().reverse().map(m => `<div class="mk-item"><div class="mk-h"><b>${mkEsc(m.paper || "practice")}${m.q ? " Q" + mkEsc(m.q) : ""}</b>${m.chapter ? `<span>ch ${mkEsc(m.chapter)}</span>` : ""}<em>${mkEsc(m.topic || "")}</em><small>${new Date(m.t).toLocaleDateString()}</small><button data-del="${m.id}">✕</button></div><div class="mk-w">✗ ${mkEsc(m.wrong)}</div><div class="mk-r">✓ ${mkEsc(m.right)}</div></div>`).join("") : `<div class="mk-n">No mistakes logged yet.</div>`;
    list.querySelectorAll("[data-del]").forEach(b => b.onclick = async () => { const d2 = (await load()).filter(x => String(x.id) !== b.dataset.del); await save(d2); if (window.ocDecks) await window.ocDecks.missed(); draw(); });
    list.querySelectorAll("[data-link]").forEach(a => a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.link, "", false); });
  };
  btn.onclick = async () => {
    if (!f.wrong.value.trim() && !f.right.value.trim()) return new Notice("Write what went wrong or the correct point first.");
    const d = await load();
    d.push({ id: Date.now(), t: Date.now(), paper: f.paper.value, q: f.q.value.trim(), chapter: f.chapter.value ? Number(f.chapter.value) : null, topic: f.topic.value.trim(), wrong: f.wrong.value.trim(), right: f.right.value.trim() });
    await save(d);
    for (const k of ["q", "topic", "wrong", "right"]) f[k].value = "";
    if (window.ocDecks) { const n = await window.ocDecks.missed(); new Notice(`Saved. Missed Topics Deck now has ${n} cards.`); }
    draw();
  };
  await draw();
}
