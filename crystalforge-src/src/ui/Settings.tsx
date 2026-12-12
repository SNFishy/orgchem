import { DESKTOP_URL, canPrompt, installed, isElectron, isIOS, promptInstall, subscribeInstall } from "../install";
import { IosInstall } from "../App";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { CloudCard } from "./Cloud";
import { PageHead } from "./PageHead";
import {
  SLOTS, applyImport, deleteSlot, downloadSave, exportText, listBackups, newGameInSlot, parseImport, restoreBackup, saveNow, slotSummaries, switchSlot,
  type Backup, type ImportPreview, type SlotSummary,
} from "../game/persist";
import { CODEX_SIZE } from "../gen/catalog";
import { MASTERY } from "../game/museum";
import { store, updateSettings, useGame } from "../game/store";
import { Modal, Seg, ago, dateTime, dur, fmt } from "./common";
import { syncMusic } from "./music";
import { COSMETICS } from "../game/extras-data";
import { cosmeticUnlocked, setLook } from "../game/extras";

export function Settings() {
  const s = useGame();
  const [slots, setSlots] = useState<SlotSummary[]>([]);
  const [backups, setBackups] = useState<Backup[]>([]);
  const [code, setCode] = useState("");
  const [preview, setPreview] = useState<ImportPreview | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<null | { text: string; go: () => Promise<void> | void }>(null);
  const [newName, setNewName] = useState("");
  const [copied, setCopied] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const refresh = async () => {
    await saveNow();
    setSlots(await slotSummaries());
    setBackups(await listBackups(s.slot));
  };
  useEffect(() => {
    void refresh();
  }, [s.slot]);
  const tryParse = (text: string) => {
    try {
      setPreview(parseImport(text));
      setErr(null);
    } catch (e) {
      setPreview(null);
      setErr((e as Error).message);
    }
  };
  return (
    <div className="page">
      <PageHead icon="info" color="#9aa3b5" title="Settings" sub="Gameplay, look, save slots, backups and moving your forge to another device." />
      <CloudCard />
      <div className="grid2">
        <section className="card">
          <h3>Gameplay</h3>
          <Row label="Tempering" desc="Tapping the heat gauge gives clearer, bigger crystals and better wild-fusion odds. Quick forge is one tap.">
            <Seg value={s.settings.temper} onChange={(v) => updateSettings({ temper: v })} options={[{ id: "minigame", label: "By hand" }, { id: "quick", label: "Quick" }]} />
          </Row>
          <Row label="Normal copies to keep" desc="Extra normal copies melt into shards straight away. Five copies fuse into a Silver. Variants are never melted automatically.">
            <Seg value={s.settings.keepCopies} onChange={(v) => updateSettings({ keepCopies: v })} options={[1, 5, 10, 25, 100].map((n) => ({ id: n, label: String(n) }))} />
          </Row>
          <Toggle label="Auto-Kiln" desc="Once built in the Workshop, it repeats your last recipe on its own." value={s.settings.autoKiln} onChange={(v) => updateSettings({ autoKiln: v })} />
          <Toggle label="Sound" desc="Synthesised sounds for tapping, tempering and reveals." value={s.settings.sound} onChange={(v) => updateSettings({ sound: v })} />
          {s.settings.sound && <Row label="Volume"><input type="range" min={0} max={1} step={0.05} value={s.settings.volume} onChange={(e) => updateSettings({ volume: +e.target.value })} /></Row>}
          <Toggle label="Music" desc="Calm ambient music, generated as you play." value={s.settings.music} onChange={(v) => { updateSettings({ music: v }); syncMusic(); }} />
          {s.settings.music && <Row label="Music volume"><input type="range" min={0} max={1} step={0.05} value={s.settings.musicVolume} onChange={(e) => { updateSettings({ musicVolume: +e.target.value }); syncMusic(); }} /></Row>}
          <InstallRow />
          {document.fullscreenEnabled && <Row label="Fullscreen" desc="Hide the browser bars and fill the screen. Press F to switch on a keyboard."><button className="btn sm" onClick={() => void import("../App").then((m) => m.toggleFullscreen())}>Fullscreen</button></Row>}
          <Toggle label="Reduced motion" desc="Fewer animations." value={s.settings.reducedMotion} onChange={(v) => updateSettings({ reducedMotion: v })} />
          <Row label="3D quality" desc="High uses real glass refraction. Auto picks Low on small phones.">
            <Seg value={s.settings.quality} onChange={(v) => updateSettings({ quality: v })} options={[{ id: "auto", label: "Auto" }, { id: "high", label: "High" }, { id: "low", label: "Low" }]} />
          </Row>
        </section>
        <Appearance />
        <section className="card">
          <h3>Save slots</h3>
          <p className="muted small" style={{ marginTop: -4 }}>Your game saves automatically after every action{store.savedAt ? ` (last saved ${ago(store.savedAt)})` : ""}. Each slot is a separate forge.</p>
          <div className="col gap">
            {slots.map((sl) => (
              <div key={sl.slot} className="card tight" style={{ marginBottom: 0, background: sl.slot === s.slot ? "var(--surface-2)" : undefined }}>
                <div className="row between gap-s"><b>Slot {sl.slot + 1}{sl.exists ? ` · ${sl.name}` : ""}</b>{sl.slot === s.slot && <span className="pill">Playing</span>}</div>
                {sl.exists ? (
                  <>
                    <div className="small muted">{fmt(sl.codex ?? 0)} crystals · {sl.minerals} minerals · {dur(sl.playMs ?? 0)} played · saved {sl.updated ? ago(sl.updated) : ""}</div>
                    <div className="row gap-s wrap" style={{ marginTop: 8 }}>
                      {sl.slot !== s.slot && <button className="btn sm primary" onClick={async () => { await switchSlot(sl.slot); await refresh(); }}>Play</button>}
                      <button className="btn sm danger" onClick={() => setConfirm({ text: `Start a new forge in slot ${sl.slot + 1}? A backup of the old one is kept.`, go: async () => { await newGameInSlot(sl.slot, sl.name ?? "My Forge"); await refresh(); } })}>Start over</button>
                      {sl.slot !== s.slot && <button className="btn sm ghost" onClick={() => setConfirm({ text: `Delete slot ${sl.slot + 1}? A backup is kept.`, go: async () => { await deleteSlot(sl.slot); await refresh(); } })}>Delete</button>}
                    </div>
                  </>
                ) : (
                  <div className="row gap-s" style={{ marginTop: 8 }}>
                    <input className="input sm" placeholder="Forge name" value={newName} maxLength={32} onChange={(e) => setNewName(e.target.value)} />
                    <button className="btn sm primary" onClick={async () => { await newGameInSlot(sl.slot, newName.trim() || "My Forge"); setNewName(""); await refresh(); }}>Start</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
      <div className="grid2">
        <section className="card">
          <h3>Backups</h3>
          <p className="muted small" style={{ marginTop: -4 }}>A snapshot is taken at the start of each session and before any import, restore or reset. The last 5 for this slot are kept. If a save is ever damaged, the newest good backup loads automatically.</p>
          {backups.length === 0 ? <div className="muted small">No backups yet. One is made next time you open the game.</div> : (
            <div className="col gap-s">
              {backups.map((b, i) => (
                <div key={i} className="row between gap wrap">
                  <div><b className="small">{dateTime(b.at)}</b> <span className="muted small">· {b.reason} · {fmt(b.codex)} crystals</span></div>
                  <button className="btn sm" onClick={() => setConfirm({ text: `Restore the backup from ${dateTime(b.at)}? Your current save is backed up first.`, go: async () => { await restoreBackup(b); await refresh(); } })}>Restore</button>
                </div>
              ))}
            </div>
          )}
        </section>
        <section className="card">
          <h3>Export and import</h3>
          <p className="muted small" style={{ marginTop: -4 }}>Move your forge to another device, or keep your own copy.</p>
          <div className="row gap-s wrap">
            <button className="btn primary" onClick={downloadSave}>Download save file</button>
            <button className="btn" onClick={async () => { await navigator.clipboard.writeText(exportText()); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>{copied ? "Copied" : "Copy save code"}</button>
            <button className="btn" onClick={() => fileRef.current?.click()}>Import file…</button>
            <input ref={fileRef} type="file" accept=".crystalforge,.json,application/json" hidden onChange={async (e) => { const f = e.target.files?.[0]; if (f) tryParse(await f.text()); e.target.value = ""; }} />
          </div>
          <textarea className="input" style={{ marginTop: 10 }} rows={3} placeholder="…or paste a save code (CF1:…) here" value={code} onChange={(e) => { setCode(e.target.value); if (e.target.value.trim()) tryParse(e.target.value); else { setPreview(null); setErr(null); } }} />
          {err && <div className="banner" style={{ marginTop: 10 }}>{err}</div>}
          {preview && (
            <div className="banner" style={{ marginTop: 10 }}>
              <div><b>{preview.name}</b><div className="muted small">{fmt(preview.codex)} crystals · {preview.minerals} minerals · {dur(preview.playMs)} played</div></div>
              <button className="btn primary sm" onClick={() => setConfirm({ text: `Replace the save in slot ${s.slot + 1} with "${preview.name}"? Your current save is backed up first.`, go: async () => { await applyImport(preview); setPreview(null); setCode(""); await refresh(); } })}>Import into this slot</button>
            </div>
          )}
        </section>
      </div>
      <section className="card">
        <h3>About</h3>
        <p className="muted small" style={{ margin: 0 }}>Crystal Forge · {CODEX_SIZE.toLocaleString()} crystals in {(CODEX_SIZE * 51).toLocaleString()} forms · {SLOTS} save slots · forge seed <code>{s.seed}</code>. Saves are stored in this browser on this device. To install it as an app, use your browser's "Install" or "Add to Home Screen" option; it works offline after the first visit.</p>
      </section>
      {confirm && (
        <Modal onClose={() => setConfirm(null)} title="Are you sure?">
          <p style={{ marginTop: 0 }}>{confirm.text}</p>
          <div className="row gap" style={{ justifyContent: "flex-end" }}>
            <button className="btn ghost" onClick={() => setConfirm(null)}>Cancel</button>
            <button className="btn primary" onClick={async () => { const c = confirm; setConfirm(null); await c.go(); }}>Yes, continue</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function Row({ label, desc, children, stack }: { label: string; desc?: string; children: ReactNode; stack?: boolean }) {
  return (
    <div className={`toggle ${stack ? "stack" : ""}`} style={{ cursor: "default" }}>
      <div><div style={{ fontWeight: 600 }}>{label}</div>{desc && <div className="muted small">{desc}</div>}</div>
      <div style={{ flex: stack ? "1 1 auto" : "none", minWidth: 0 }}>{children}</div>
    </div>
  );
}
function Toggle({ label, desc, value, onChange }: { label: string; desc?: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="toggle">
      <div><div style={{ fontWeight: 600 }}>{label}</div>{desc && <div className="muted small">{desc}</div>}</div>
      <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} />
    </label>
  );
}

function Appearance() {
  const s = useGame();
  const need = (c: (typeof COSMETICS)[number]) => {
    const n = c.need;
    return n.ach ? `${n.ach} achievements` : n.codex ? `${fmt(n.codex)} Codex entries` : n.prestige ? `Reforge ${n.prestige}×` : n.museum ? `Museum mastery ${MASTERY[n.museum - 1].name}` : n.challenge ? `${n.challenge} challenge medal${n.challenge > 1 ? "s" : ""}` : "";
  };
  const group = (kind: "accent" | "pedestal" | "frame", label: string, desc: string) => (
    <Row label={label} desc={desc} stack>
      <div className="swatches">
        {COSMETICS.filter((c) => c.kind === kind).map((c) => {
          const ok = cosmeticUnlocked(s, c);
          return <button key={c.id} className={`sw ${s.x.look[kind] === c.id ? "on" : ""}`} disabled={!ok} title={ok ? c.name : `${c.name}: ${need(c)}`} onClick={() => setLook(kind, c.id)} style={{ ["--c" as string]: c.color }} />;
        })}
      </div>
    </Row>
  );
  return (
    <section className="card">
      <h3>Appearance</h3>
      {group("accent", "Accent colour", "Buttons and highlights. Unlock more with achievements, the Codex, the museum, challenges and Reforging.")}
      {group("pedestal", "Gallery pedestals", "The stone your gallery pedestals are made of.")}
      {group("frame", "Profile frame", "The ring around your rank.")}
    </section>
  );
}

function InstallRow() {
  const can = useSyncExternalStore(subscribeInstall, canPrompt);
  const done = installed();
  const [ios, setIos] = useState(false);
  return (
    <>
    <Row label="Desktop app" desc={isElectron() ? "You're playing in the desktop app." : "Download Crystal Forge for Windows or Mac. It runs in its own window, works offline and uses the same cloud saves."}>
      {!isElectron() && <a className="btn sm" href={DESKTOP_URL} target="_blank" rel="noreferrer">Windows and Mac downloads</a>}
    </Row>
    {isIOS() && !done && <Row label="iPhone and iPad" desc="Add it to your home screen to play full screen, offline, like any other app."><button className="btn sm primary" onClick={() => setIos(true)}>Show me how</button></Row>}
    {ios && <IosInstall onClose={() => setIos(false)} />}
    <Row label="Crystal Forge app" desc={done ? "You're playing in the installed app." : can ? "Install it as its own app with its own icon, separate from OrgChem." : isIOS() ? "In Safari, tap Share, then Add to Home Screen." : "Use your browser's menu and choose Install Crystal Forge (or Add to Home screen)."}>
      {!done && can ? <button className="btn sm primary" onClick={() => void promptInstall()}>Install app</button> : <span className="small muted">{done ? "Installed" : ""}</span>}
    </Row>
    </>
  );
}
