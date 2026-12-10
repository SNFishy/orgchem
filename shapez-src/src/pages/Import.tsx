import { useEffect, useRef, useState } from "react";
import { readSave, ParsedSave, MAPPING, folderSupported, pickFolder, savedFolder, listSaves } from "../save/parse";
import { useStore, setState, setStats, latest, LineState, Snapshot } from "../store";
import { STATS } from "../data/stats";
import { SCENARIOS } from "../data/game";
import { Card, Shape, fmt, ago, toast } from "../ui/common";
import { autoImport, undoImport, ImportSummary } from "../live";
import { MS_STAT } from "./Difficulty";

export function Import() {
  const s = useStore(x => x);
  const [busy, setBusy] = useState("");
  const [res, setRes] = useState<{ sum: ImportSummary; parsed: ParsedSave } | null>(null);
  const [err, setErr] = useState("");
  const [folderFiles, setFolderFiles] = useState<File[] | null>(null);
  const [drag, setDrag] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => { savedFolder().then(async d => { if (!d) return; try { setFolderFiles(await listSaves(d)); } catch { /* needs a click to re-grant */ } }); }, []);

  const open = async (f: File) => {
    setBusy(f.name); setErr(""); setRes(null);
    try { const parsed = await readSave(f); const sum = autoImport(parsed); setRes({ sum, parsed }); toast(`Loaded ${f.name}`); }
    catch (e) { setErr(`Couldn't read ${f.name}: ${(e as Error).message}`); }
    setBusy("");
  };

  const connect = async () => {
    try {
      const d = (await savedFolder()) ?? (await pickFolder());
      const files = await listSaves(d, true);
      setFolderFiles(files);
      const main = files.find(f => f.name === s.mainSave) ?? files[0];
      if (main) open(main);
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
      try { const d = await pickFolder(); const files = await listSaves(d, true); setFolderFiles(files); } catch { setErr("Folder access was not granted."); }
    }
  };

  const last = latest(s);

  return (
    <div className="page imp">
      <div className="imp-head">
        <h1>Load your save</h1>
        <p className="muted">Drop a save and your progress updates straight away. The file is read on this device and never uploaded.</p>
      </div>

      <div className={`imp-drop ${drag ? "over" : ""} ${busy ? "busy" : ""}`} onDragOver={e => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
        onDrop={e => { e.preventDefault(); setDrag(false); const f = e.dataTransfer.files[0]; if (f) open(f); }} onClick={() => input.current?.click()}
        onKeyDown={e => { if (e.key === "Enter" || e.key === " ") input.current?.click(); }} role="button" tabIndex={0}>
        <div className="imp-ico"><Shape code="CuCuCuCu:RcRcRcRc" size={56} /></div>
        <b className="imp-title">{busy ? `Reading ${busy}…` : "Drop your .spz2 save here"}</b>
        <span className="muted">{busy ? "This takes a second or two." : "or click to choose a file"}</span>
        <input ref={input} type="file" accept=".spz2,.zip,application/zip" hidden onChange={e => { const f = e.target.files?.[0]; if (f) open(f); e.target.value = ""; }} />
      </div>
      {err && <div className="imp-err"><b>That didn't work.</b> {err}<div className="small muted">Pick a .spz2 file from the savegames folder (see “Where are my saves?” below).</div></div>}

      {res && <Result sum={res.sum} parsed={res.parsed} onUndo={() => { undoImport(res.sum.snapshotId); setRes(null); toast("Import undone"); }} />}

      {!res && last && (
        <p className="muted small imp-last">Last loaded: <b>{last.saveName ?? "manual entry"}</b> · {ago(last.t)}</p>
      )}

      <div className="imp-grid">
        <section className="card">
          <h3>Update automatically</h3>
          {folderSupported() ? (
            <>
              <p className="muted small">In Chrome or Edge on your PC, connect the savegames folder once. After that, one click reads your newest save, and Live mode in Settings checks every minute.</p>
              <button className="btn primary" onClick={connect}>{folderFiles ? "Load newest save" : "Connect savegames folder"}</button>
              {folderFiles && folderFiles.length > 0 && (
                <ul className="imp-files">
                  {folderFiles.slice(0, 8).map(f => (
                    <li key={f.name}>
                      <button className="linkbtn" onClick={() => open(f)}>{f.name.replace(/\.spz2$/i, "")}</button>
                      <span className="muted small">{ago(f.lastModified)}</span>
                      {s.mainSave === f.name ? <span className="pill">Main</span> : <button className="linkbtn small" onClick={() => setState(st => ({ ...st, mainSave: f.name }))}>Make main</button>}
                    </li>
                  ))}
                </ul>
              )}
            </>
          ) : <p className="muted small">This browser can't keep folder access (that needs Chrome or Edge on a computer). Drop the file above instead. On a phone, sign in under Settings to see what your PC loaded.</p>}
        </section>
        <section className="card">
          <h3>Where are my saves?</h3>
          <ul className="small imp-where">
            <li>In game: <b>Play → Show Folder</b></li>
            <li>Windows: <code>%USERPROFILE%\AppData\LocalLow\tobspr Games\shapez 2\savegames</code></li>
            <li>macOS: <code>~/Library/Application Support/tobspr Games/shapez 2/savegames</code></li>
            <li>Linux: <code>~/.config/unity3d/tobspr Games/shapez 2/savegames</code></li>
          </ul>
          <p className="muted small">No save handy? <a href="#/operator">Enter goal lines by hand</a>.</p>
        </section>
      </div>
    </div>
  );
}

function Result({ sum, parsed, onUndo }: { sum: ImportSummary; parsed: ParsedSave; onUndo: () => void }) {
  const s = useStore(x => x);
  const scn = sum.scenario;
  const snap = s.snapshots.find(x => x.id === sum.snapshotId);
  const [lvl, setLvl] = useState("");
  const [ms, setMs] = useState("");
  const [adv, setAdv] = useState(false);
  const patchSnap = (p: Partial<Snapshot>) => setState(st => ({ ...st, snapshots: st.snapshots.map(x => x.id === sum.snapshotId ? { ...x, ...p } : x) }));
  const saveLvl = () => { const n = parseInt(lvl, 10); if (!Number.isFinite(n) || n < 0) return; patchSnap({ operatorLevel: n }); setStats({ operatorLevel: n }, "manual"); toast("Operator level saved"); setLvl(""); };
  const saveMs = () => { const n = parseInt(ms, 10); if (!Number.isFinite(n) || n < 0) return; patchSnap({ milestone: n }); setState(st => ({ ...st, stats: { ...st.stats, [MS_STAT[scn]]: { v: n, t: Date.now(), src: "manual" } } })); toast("Milestone saved"); setMs(""); };
  const opLevel = snap?.operatorLevel;
  const milestone = snap?.milestone ?? s.stats?.[MS_STAT[scn]]?.v;
  const found = [
    { k: "Difficulty", v: SCENARIOS[scn].name, ok: true },
    { k: "Operator level", v: opLevel !== undefined ? fmt(opLevel) : "Not in save", ok: opLevel !== undefined },
    { k: "Milestone", v: milestone !== undefined ? `#${milestone}` : "Not in save", ok: milestone !== undefined },
    { k: "Goal lines", v: sum.linesFromSave ? `${sum.linesFromSave} from save` : sum.linesKept ? "Kept from before" : "None", ok: sum.linesFromSave > 0 },
    { k: "Shape counts", v: sum.counts ? fmt(sum.counts) : "None", ok: sum.counts > 0 },
    { k: "Shapes spotted", v: fmt(sum.shapesSeen), ok: sum.shapesSeen > 0 },
  ];
  const missing = opLevel === undefined || milestone === undefined || sum.linesFromSave === 0;
  return (
    <section className="imp-res">
      <div className="imp-res-h">
        <div className="imp-check">✓</div>
        <div>
          <h2>{sum.saveName.replace(/\.spz2$/i, "")} loaded</h2>
          <p className="muted small">{SCENARIOS[scn].name} · {fmt(parsed.files.length)} files read{parsed.version ? ` · game ${parsed.version}` : ""}</p>
        </div>
        <div className="imp-actions">
          <a className="btn primary" href="#/progress">See progress</a>
          <button className="btn ghost" onClick={onUndo}>Undo</button>
        </div>
      </div>
      <div className="imp-found">
        {found.map(f => <div key={f.k} className={`if ${f.ok ? "ok" : "no"}`}><span className="muted small">{f.k}</span><b>{f.v}</b></div>)}
      </div>
      {missing && (
        <div className="imp-fix">
          <p className="small"><b>Fill in what the save didn't include.</b> shapez 2 keeps most progress in binary island data, so some numbers have to come from you. It only takes a few seconds and they stick until your next load.</p>
          <div className="imp-fix-row">
            {opLevel === undefined && (
              <label>Operator level<span><input inputMode="numeric" placeholder="e.g. 42" value={lvl} onChange={e => setLvl(e.target.value)} onKeyDown={e => e.key === "Enter" && saveLvl()} /><button className="btn" onClick={saveLvl} disabled={!lvl}>Save</button></span></label>
            )}
            {milestone === undefined && (
              <label>Last finished milestone<span><input inputMode="numeric" placeholder="e.g. 6" value={ms} onChange={e => setMs(e.target.value)} onKeyDown={e => e.key === "Enter" && saveMs()} /><button className="btn" onClick={saveMs} disabled={!ms}>Save</button></span></label>
            )}
            {sum.linesFromSave === 0 && <a className="btn" href="#/operator">Set goal lines →</a>}
          </div>
        </div>
      )}
      {sum.stats.length > 0 && <p className="small muted">Updated stats: {sum.stats.map(k => STATS.find(x => x.id === k)?.name ?? k).join(", ")}</p>}
      <button className="disclose" onClick={() => setAdv(a => !a)}>{adv ? "▾" : "▸"} Advanced: look inside the save</button>
      {adv && <Inspector parsed={parsed} />}
    </section>
  );
}

function Inspector({ parsed }: { parsed: ParsedSave }) {
  const [file, setFile] = useState(parsed.files.find(f => f.kind === "json")?.path ?? parsed.files[0]?.path);
  const [q, setQ] = useState("");
  const f = parsed.files.find(x => x.path === file);
  return (
    <div className="inspector">
      <Card title="Files">
        <ul className="files">
          {parsed.files.map(x => <li key={x.path}><button className={`linkbtn ${x.path === file ? "on" : ""}`} onClick={() => setFile(x.path)}>{x.path}</button><span className="muted small">{x.kind}{x.gz ? " (gzip)" : ""} · {fmt(x.size)} B</span></li>)}
        </ul>
      </Card>
      <Card title="Likely progress fields">
        {parsed.interesting.length ? (
          <div className="table-wrap"><table className="mini"><tbody>{parsed.interesting.filter(x => !q || x.path.toLowerCase().includes(q.toLowerCase())).slice(0, 200).map((x, i) => <tr key={i}><td><code className="wrapcode">{x.path}</code></td><td><b>{String(x.value)}</b></td></tr>)}</tbody></table></div>
        ) : <p className="muted small">No keys with names like level, progress, delivered, seed or version were found.</p>}
        <input className="filter" placeholder="Filter paths" value={q} onChange={e => setQ(e.target.value)} />
      </Card>
      <Card title="Shape codes found">
        <div className="table-wrap"><table className="mini"><tbody>
          {parsed.shapeHits.slice(0, 200).map((h, i) => <tr key={i}><td><Shape code={h.code} size={28} /></td><td><code>{h.code}</code></td><td className="small"><code className="wrapcode">{h.path}</code></td><td className="small">{Object.entries(h.numbers).map(([k, v]) => `${k}=${v}`).join(", ")}</td></tr>)}
        </tbody></table></div>
      </Card>
      {f && (
        <Card title={f.path}>
          {f.kind === "json" ? <pre className="json">{JSON.stringify(f.json, null, 1).slice(0, 60000)}</pre>
            : f.kind === "text" ? <pre className="json">{f.text?.slice(0, 60000)}</pre>
            : <p className="muted">Binary data ({fmt(f.size)} bytes). Island and building data is stored this way and isn't read.</p>}
        </Card>
      )}
    </div>
  );
}

/** If the save lists a goal line's shape next to level/progress numbers, use them. */
export function fromSave(p: ParsedSave, shape?: string): LineState | undefined {
  if (!shape) return undefined;
  for (const h of p.shapeHits) {
    if (h.code !== shape) continue;
    const ks = Object.keys(h.numbers);
    const lk = ks.find(k => MAPPING.level.some(r => r.test(k)));
    const pk = ks.find(k => MAPPING.progress.some(r => r.test(k)));
    if (lk !== undefined) return { level: h.numbers[lk], progress: pk ? h.numbers[pk] : 0 };
  }
  return undefined;
}
