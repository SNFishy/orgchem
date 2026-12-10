// Teach it back: explain the chapter in your own words.  await dv.view("_Scripts/teachback", {chapter: 8})
// Saved in _Data/teachback.json. Shows which key terms you used and the chapter's one-sentence summary.
const TB_FILE = "_Data/teachback.json";
if (typeof dv !== "undefined") {
  const ch = String(input && input.chapter), ad = app.vault.adapter, NN = String(ch).padStart(2, "0");
  const load = async () => { try { if (await ad.exists(TB_FILE)) return JSON.parse(await ad.read(TB_FILE)); } catch (e) {} return {}; };
  const find = b => app.vault.getMarkdownFiles().find(f => f.basename === b);
  const simple = find(`${NN} Simple Notes`), defs = find(`${NN} Definitions`);
  const one = simple ? ((await app.vault.cachedRead(simple)).match(/> \[!oneline\][^\n]*\n> ([^\n]+)/) || [])[1] || "" : "";
  const terms = defs ? [...(await app.vault.cachedRead(defs)).matchAll(/^### (.+)$/gm)].map(m => m[1].trim()) : [];
  let d = await load();
  const box = dv.container.createDiv({ cls: "ot tb" });
  box.createDiv({ cls: "tb-t", text: "🗣️ Teach it back" });
  box.createDiv({ cls: "ot-muted", text: "Without looking: explain this chapter to a friend in 4–8 sentences. Name the key reactions or ideas, one mechanism, and one thing you are unsure about." });
  const ta = box.createEl("textarea", { cls: "tb-ta", attr: { rows: 7, placeholder: "In this chapter…" } });
  ta.value = (d[ch] || {}).text || "";
  const foot = box.createDiv({ cls: "ot-row" });
  const info = foot.createSpan({ cls: "ot-muted" });
  const cmp = foot.createEl("button", { cls: "ot-btn", text: "Compare with the notes" }); cmp.style.marginLeft = "auto";
  const out = box.createDiv({ cls: "tb-out" }); out.hidden = true;
  const words = () => (ta.value.trim().match(/\S+/g) || []).length;
  const setInfo = t => info.setText(`${words()} words${t ? " · saved " + new Date(t).toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : ""}`);
  setInfo((d[ch] || {}).t);
  let timer;
  ta.oninput = () => { clearTimeout(timer); timer = setTimeout(async () => { d = await load(); d[ch] = { text: ta.value, t: Date.now() }; if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(TB_FILE, JSON.stringify(d, null, 1)); setInfo(d[ch].t); }, 800); setInfo((d[ch] || {}).t); };
  cmp.onclick = () => {
    const low = ta.value.toLowerCase();
    const key = t => t.toLowerCase().replace(/\s*\(.*?\)\s*/g, " ").split(/[,;/]| or /)[0].trim();
    const used = terms.filter(t => key(t).length > 2 && low.includes(key(t)));
    out.hidden = false;
    out.innerHTML = `<div class="ot-k">The chapter in one sentence</div><div class="tb-one">${one.replace(/[<>&]/g, "")}</div>
      <div class="ot-k">Key terms you used: ${used.length} of ${terms.length}</div><div class="tb-terms">${terms.map(t => `<span class="${used.includes(t) ? "is-on" : ""}">${t.replace(/[<>&]/g, "")}</span>`).join("")}</div>`;
  };
}
