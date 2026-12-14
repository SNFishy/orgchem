// Lecture flashcards as a grid of flip cards.  dv.view("_Scripts/cardlist", {mod:"PS", lec:9})
if (!window.PX || window.PX.v !== 10) await dv.view("_Scripts/core");
{
  const PX = window.PX, esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const all = (await PX.data("cards")).filter(c => c.m === input.mod && c.l === input.lec);
  const root = dv.container.createDiv({ cls: "ot px-cl" });
  let q = "", open = new Set(), showAll = false;
  root.innerHTML = `<div class="px-cl-bar"><input type="search" placeholder="Search these ${all.length} cards…"><button class="px-chip" data-a="all">👁 Show all answers</button><a class="px-chip is-on" data-l="${esc(input.mod)} Flashcards">🃏 Test me on these</a></div><div class="px-cl-grid"></div>`;
  const grid = root.querySelector(".px-cl-grid"), btn = root.querySelector('[data-a="all"]');
  const draw = () => {
    const list = all.filter(c => !q || (c.q + " " + c.a).toLowerCase().includes(q));
    grid.innerHTML = list.map(c => { const on = showAll || open.has(c.id); return `<button class="px-cl-c${on ? " is-open" : ""}" data-id="${esc(c.id)}"><small>${all.indexOf(c) + 1}</small><b>${esc(c.q)}</b><span>${on ? esc(c.a) : "tap to show the answer"}</span></button>`; }).join("") || `<p class="ot-muted">No cards match.</p>`;
    grid.querySelectorAll(".px-cl-c").forEach(b => b.onclick = () => { const id = b.dataset.id; open.has(id) ? open.delete(id) : open.add(id); draw(); });
    PX.renderMath(grid);
  };
  root.querySelector("input").oninput = e => { q = e.target.value.trim().toLowerCase(); draw(); };
  btn.onclick = () => { showAll = !showAll; if (!showAll) open.clear(); btn.textContent = showAll ? "🙈 Hide all answers" : "👁 Show all answers"; draw(); };
  PX.link(root); draw();
}
