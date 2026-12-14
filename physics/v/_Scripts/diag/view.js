// Tracking check.  await dv.view("_Scripts/diag")   Shows where your progress is saved and proves a save works.
if (typeof dv !== "undefined") {
  await dv.view("_Scripts/core");
  const PX = window.PX, ad = app.vault.adapter, root = dv.container.createDiv({ cls: "ot px-diag" });
  const files = ["results", "activity", "ticks", "mistakes", "specrag", "todo", "focus", "working", "mocks", "plan", "settings"];
  const draw = async (msg) => {
    const rows = []; for (const f of files) { const a = `_My Data/${f}.json`, b = `_Data/${f}.json`; let where = "", n = 0, when = 0; for (const p of [a, b]) { try { if (await ad.exists(p)) { const s = await ad.read(p); const o = JSON.parse(s); n = Array.isArray(o) ? o.length : Object.keys(o).length; where = p; try { const st = await ad.stat(p); when = st && st.mtime; } catch (e) {} break; } } catch (e) { where = p + " (unreadable: " + e.message + ")"; break; } } rows.push([f, where || "not created yet", n, when]); }
    const R = await PX.results(), A = await PX.rj("_Data/activity.json", []); const d0 = new Date(); d0.setHours(0, 0, 0, 0);
    root.innerHTML = `<div class="px-w2-card"><header><b>🩺 Tracking check</b><i></i><small>core v${PX.v}</small></header>
      <p><b>${Object.keys(R).length}</b> items have a result · <b>${A.filter(e => e.s != null).length}</b> answers logged · <b>${A.filter(e => e.t >= +d0 && e.s != null).length}</b> today${PX.saveErr ? ` · <b style="color:#fb7185">last save failed: ${PX.esc(PX.saveErr)}</b>` : ""}</p>
      <table class="px-numtab"><tbody>${rows.map(r => `<tr><td>${r[0]}</td><td>${PX.esc(r[1])}</td><td>${r[2]} entries</td><td>${r[3] ? new Date(r[3]).toLocaleString() : ""}</td></tr>`).join("")}</tbody></table>
      <div class="ot-row"><button class="ot-btn is-main px-diag-t">Run a test save</button><button class="ot-btn px-diag-r">Refresh</button><span class="px-diag-m">${msg || ""}</span></div></div>`;
    root.querySelector(".px-diag-r").onclick = () => draw();
    root.querySelector(".px-diag-t").onclick = async () => { let m; try { const k = "diag:test"; const stamp = Date.now(); await PX.tick(k, stamp); const T = await PX.ticks(); m = T[k] === stamp ? "✓ Saving works. Written to _My Data/ticks.json and read back." : "✗ The save did not read back. Tell Claude exactly this line."; await PX.tick(k, null); } catch (e) { m = "✗ Save failed: " + PX.esc(e.message || e); } draw(m); };
  };
  await draw();
}
