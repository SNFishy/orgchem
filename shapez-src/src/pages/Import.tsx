import { useEffect, useRef, useState } from "react";
import { readSave, ParsedSave, guessCounts, guessStats, MAPPING, folderSupported, pickFolder, savedFolder, listSaves } from "../save/parse";
import { useStore, setState, setStats, uid, latest, LineState, currentDifficulty, switchDifficulty } from "../store";
import { STATS } from "../data/stats";
import { SCENARIOS, ScenarioId } from "../data/game";
import { Card, Shape, fmt, ago, toast, go } from "../ui/common";

export function Import() {
  const s = useStore(x => x);
  const [busy, setBusy] = useState(false);
  const [parsed, setParsed] = useState<ParsedSave | null>(null);
  const [err, setErr] = useState("");
  const [folderFiles, setFolderFiles] = useState<File[] | null>(null);
  const [drag, setDrag] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => { savedFolder().then(async d => { if (!d) return; try { setFolderFiles(await listSaves(d)); } catch { /* needs a click to re-grant */ } }); }, []);

  const open = async (f: File) => {
    setBusy(true); setErr("");
    try { setParsed(await readSave(f)); }
    catch (e) { setErr(`Couldn't open ${f.name}: ${(e as Error).message}. Make sure it's a .spz2 file from the savegames folder.`); }
    setBusy(false);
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

  return (
    <div className="page">
      <div className="page-h"><div><h1>Import progress</h1><p className="muted">Your save is read on this device and never uploaded. Only the numbers you confirm are saved and synced.</p></div></div>

      {!parsed && (
        <>
          <div className={`drop ${drag ? "over" : ""}`} onDragOver={e => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
            onDrop={e => { e.preventDefault(); setDrag(false); const f = e.dataTransfer.files[0]; if (f) open(f); }} onClick={() => input.current?.click()} role="button" tabIndex={0}>
            <div className="drop-ico">⬆</div>
            <b>{busy ? "Reading…" : "Drop a .spz2 save here, or tap to choose"}</b>
            <span className="muted small">Windows: %USERPROFILE%\AppData\LocalLow\tobspr Games\shapez 2\savegames</span>
            <input ref={input} type="file" hidden onChange={e => { const f = e.target.files?.[0]; if (f) open(f); e.target.value = ""; }} />
          </div>
          {err && <p className="err">{err}</p>}

          <Card title="Auto-refresh from your saves folder">
            {folderSupported() ? (
              <>
                <p>In Chrome or Edge on your PC, give this page read access to the savegames folder once. After that, one tap reads your newest save.</p>
                <button className="btn primary" onClick={connect}>{folderFiles ? "Refresh from folder" : "Connect savegames folder"}</button>
                {folderFiles && (
                  <ul className="files">
                    {folderFiles.map(f => (
                      <li key={f.name}>
                        <button className="linkbtn" onClick={() => open(f)}>{f.name}</button>
                        <span className="muted small">{ago(f.lastModified)} · {fmt(f.size / 1024)} KB</span>
                        {s.mainSave === f.name ? <span className="pill">Main</span> : <button className="linkbtn small" onClick={() => setState(st => ({ ...st, mainSave: f.name }))}>Set as main</button>}
                      </li>
                    ))}
                  </ul>
                )}
              </>
            ) : <p className="muted">This browser can't keep folder access (that needs Chrome or Edge on a computer). Drop the file in above instead. On a phone, use the sync on the Settings page to see what your PC imported.</p>}
            <details>
              <summary>Where are my saves?</summary>
              <ul className="small">
                <li>In game: Play → <b>Show Folder</b>.</li>
                <li>Windows: <code>%USERPROFILE%\AppData\LocalLow\tobspr Games\shapez 2\savegames</code></li>
                <li>macOS: <code>~/Library/Application Support/tobspr Games/shapez 2/savegames</code></li>
                <li>Linux: <code>~/.config/unity3d/tobspr Games/shapez 2/savegames</code></li>
              </ul>
            </details>
          </Card>
        </>
      )}

      {parsed && <Review parsed={parsed} onDone={() => { setParsed(null); go(""); }} onCancel={() => setParsed(null)} />}
    </div>
  );
}

function Review({ parsed, onDone, onCancel }: { parsed: ParsedSave; onDone: () => void; onCancel: () => void }) {
  const s = useStore(x => x);
  const guessScn = (): ScenarioId => {
    const t = (parsed.scenario ?? "").toLowerCase();
    return t.includes("insane") ? "insane" : t.includes("hex") ? "hexagonal" : t.includes("hard") ? "hard" : t.includes("regular") || t.includes("normal") ? "regular" : s.scenario;
  };
  const [scn, setScn] = useState<ScenarioId>(guessScn);
  const counts = guessCounts(parsed);
  const [useCounts, setUseCounts] = useState(true);
  const prev = latest(s);
  const [lines, setLines] = useState<Record<string, LineState>>(() => Object.fromEntries(SCENARIOS[scn].lines.map(l => [l.id, fromSave(parsed, l.shape) ?? prev?.lines[l.id] ?? { level: 0, progress: 0 }])));
  const [opLevel, setOpLevel] = useState<string>(parsed.operatorLevel !== undefined ? String(parsed.operatorLevel) : "");
  const [tab, setTab] = useState<"review" | "inspect">("review");
  const statGuess = guessStats(parsed, STATS);
  const [useStats, setUseStats] = useState<Record<string, boolean>>(() => Object.fromEntries(Object.keys(statGuess).map(k => [k, true])));

  const save = () => {
    if (scn !== currentDifficulty()) { switchDifficulty(scn); toast(`Switched to ${SCENARIOS[scn].name}`); }
    setState(st => ({
      ...st, scenario: scn, mainSave: st.mainSave ?? parsed.name,
      snapshots: [...st.snapshots, { id: uid(), t: Date.now(), source: "save", saveName: parsed.name, gameVersion: parsed.version, scenario: scn,
        operatorLevel: opLevel === "" ? undefined : Number(opLevel), milestone: parsed.milestone, lines, shapeCounts: useCounts ? counts : {} }],
    }));
    const picked = Object.fromEntries(Object.entries(statGuess).filter(([k]) => useStats[k]).map(([k, v]) => [k, v.value]));
    if (opLevel !== "") picked.operatorLevel = Number(opLevel);
    if (parsed.milestone !== undefined) picked.milestone = parsed.milestone;
    setStats(picked, "save");
    toast("Progress imported");
    onDone();
  };

  return (
    <>
      <Card title={parsed.name} action={<div className="seg small"><button className={tab === "review" ? "on" : ""} onClick={() => setTab("review")}>Review</button><button className={tab === "inspect" ? "on" : ""} onClick={() => setTab("inspect")}>Save inspector</button></div>}>
        <div className="row wrap gap-s small">
          <span className="tag">{parsed.files.length} files inside</span>
          {parsed.version && <span className="tag">version {parsed.version}</span>}
          {parsed.seed && <span className="tag">seed {parsed.seed.slice(0, 16)}</span>}
          <span className="tag">{parsed.shapeHits.length} shape codes found</span>
          <span className="tag">saved {ago(parsed.lastModified)}</span>
        </div>
      </Card>

      {tab === "review" ? (
        <>
          <Card title="1 · Check what was found">
            <p className="small muted">shapez 2's save format isn't documented, so the reader looks for anything that resembles levels and shape counts. Check these numbers against the game's Operator tab and correct them before saving.</p>
            <div className="row wrap gap">
              <label className="field">Scenario<select value={scn} onChange={e => setScn(e.target.value as ScenarioId)}>{Object.values(SCENARIOS).map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
              <label className="field">Operator Level<input type="number" value={opLevel} placeholder={parsed.levelHits.length ? "see inspector" : "from the game"} onChange={e => setOpLevel(e.target.value)} /></label>
            </div>
          </Card>
          <Card title="2 · Goal lines (level and progress)">
            <div className="lines-edit">
              {SCENARIOS[scn].lines.map(l => {
                const ls = lines[l.id] ?? { level: 0, progress: 0 };
                return (
                  <div key={l.id} className="row gap center">
                    {l.shape ? <Shape code={l.shape} size={36} link={false} /> : <div className="ros small">?</div>}
                    <span className="grow small">{l.name}</span>
                    <input aria-label={`${l.name} level`} className="num-in s" type="number" min={0} value={ls.level} onChange={e => setLines(x => ({ ...x, [l.id]: { ...ls, level: Number(e.target.value) } }))} />
                    <input aria-label={`${l.name} progress`} className="num-in" type="number" min={0} value={ls.progress} onChange={e => setLines(x => ({ ...x, [l.id]: { ...ls, progress: Number(e.target.value) } }))} />
                  </div>
                );
              })}
            </div>
            <p className="muted small">Pre-filled from your last update. Level, then progress towards the next level.</p>
          </Card>
          <Card title={`3 · Shape counts (${Object.keys(counts).length})`} action={<label className="small"><input type="checkbox" checked={useCounts} onChange={e => setUseCounts(e.target.checked)} /> Include</label>}>
            {Object.keys(counts).length ? (
              <div className="shape-grid dense">
                {Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 60).map(([c, v]) => <div key={c} className="tile"><Shape code={c} size={44} /><code>{c}</code><b>{fmt(v)}</b></div>)}
              </div>
            ) : <p className="muted small">No counts next to shape codes were found. You can still log shapes on the Totals page.</p>}
          </Card>
          <Card title={`4 · Other stats found (${Object.keys(statGuess).length})`}>
            {Object.keys(statGuess).length ? (
              <div className="lines-edit">
                {Object.entries(statGuess).map(([k, g]) => (
                  <label key={k} className="row gap-s center small">
                    <input type="checkbox" checked={!!useStats[k]} onChange={e => setUseStats(u => ({ ...u, [k]: e.target.checked }))} />
                    <span className="grow">{STATS.find(d => d.id === k)?.name ?? k} <span className="muted">· {g.path}</span></span>
                    <b>{g.value.toLocaleString()}</b>
                  </label>
                ))}
              </div>
            ) : <p className="muted small">None matched. You can type any stat in on the Stats page.</p>}
          </Card>
          <div className="row gap end sticky-actions">
            <button className="btn" onClick={onCancel}>Cancel</button>
            <button className="btn primary" onClick={save}>Save this update</button>
          </div>
        </>
      ) : <Inspector parsed={parsed} />}
    </>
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
