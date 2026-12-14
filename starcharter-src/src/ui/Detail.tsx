// Detail sheets: tap anything collectible anywhere in the game and a sheet opens with its art,
// rarity, where it comes from, all 20 of its forms and every variant x mutation combo you own.
import { PhotoMode } from "./PhotoMode";
import { hasMini } from "../game/collect";
import { setWorldMeta, store as gameStore } from "../game/store";
import type { PlanetDef } from "../gen/universe";
import type { CSSProperties } from "react";
import { useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { ARCHETYPES, ARCH_BY_ID, CODEX, CODEX_BY_ID, STRAINS, STRAIN_TOTAL_W, VARIANTS, type ArchetypeId } from "../gen/catalog";
import {
  COLLECTORS, CREATURES, FORMS, MINERALS, MINERAL_ARCH, MINIS_PER_SEED, MOON_TYPES, MUTATIONS, MUT_BASE_COUNT, RARITIES, RING_STYLES, SEEDS, SEED_BASE_COUNT,
  HYBRIDS, MYTHS, SEASONAL, hybridRarity, miniName, miniPlanet, miniTier, mutationOf, rarityColor, rarityName, specialPlanet, type SimpleItem,
} from "../gen/collect";
import {
  BADGES, M1, PLANET_COMBOS_PER, VM_PER, colStats, decodePlanet, decodeVM, miniCountSeed, parseSeedKey,
} from "../game/collect";
import { useGame } from "../game/store";
import { getPlanet } from "../gen/universe";
import { Glyph, Ico, StrainSwatch } from "./icons";
import { Chip, Modal, Portrait, Progress, Tags, VariantTag, fmt, pct } from "./common";

// ---------------------------------------------------------------- open a sheet from anywhere
let stack: string[] = [];
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());
export function openDetail(ref: string) { stack = [...stack, ref]; emit(); }
/** Every overlay host registers a "close everything" here, so X always takes you all the way out. */
export const overlayClosers = new Set<() => void>();
export function closeAllOverlays() { overlayClosers.forEach((f) => f()); }
function clearDetails() { if (stack.length) { stack = []; emit(); } }
overlayClosers.add(clearDetails);
/** X: close every open sheet and popup. */
export function closeDetail() { closeAllOverlays(); }
/** Back: step one sheet back. */
export function detailBack() { stack = stack.slice(0, -1); emit(); }
export const anyOverlay = () => stack.length > 0 || extraOpen.some((f) => f());
export const extraOpen: (() => boolean)[] = [];
const useStack = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => stack);

/** Wraps anything so a tap opens its detail sheet. */
export function Tap({ r, children, className = "", title, style }: { r: string; children: ReactNode; className?: string; title?: string; style?: CSSProperties }) {
  return <button type="button" className={`tap ${className}`} title={title} style={style} onClick={(e) => { e.stopPropagation(); openDetail(r); }}>{children}</button>;
}

export function DetailHost({ renderCodex }: { renderCodex: (cid: string, onClose: () => void) => ReactNode }) {
  const st = useStack();
  if (!st.length) return null;
  const ref = st[st.length - 1];
  const [k, ...rest] = ref.split(":");
  const a = rest.join(":");
  if (k === "codex") return <>{renderCodex(a, closeDetail)}</>;
  return (
    <Modal onClose={closeDetail} wide className="detail-modal" title={<span className="row gap-s">{st.length > 1 && <button className="btn sm ghost back-btn" onClick={detailBack}>‹ Back</button>}<DetailTitle k={k} a={a} /></span>}>
      <DetailBody k={k} a={a} />
    </Modal>
  );
}

/** A plain name with its form (Twin, Wild …) and rarity as tags beside it. */
function Named({ x }: { x?: { baseName: string; formWord?: string; rarity: number; name: string } }) {
  if (!x) return null;
  return <span className="named"><span>{x.baseName}</span><Tags form={x.formWord} rarity={x.rarity} /></span>;
}

function DetailTitle({ k, a }: { k: string; a: string }) {
  const n = +a;
  switch (k) {
    case "mut": { const m = mutationOf(n); return m ? <span className="named"><span>{m.baseName}</span><Tags form={m.formWord} rarity={m.rarity} extra={<Chip kind="kind">Mutation</Chip>} /></span> : null; }
    case "seed": return <Named x={SEEDS[n]} />;
    case "mini": { const [sd, idx] = a.split("-").map(Number); return <>{gameStore.save.worlds[`mini-${a}`]?.name || miniName(sd, idx)}</>; }
    case "moon": return <Named x={MOON_TYPES[n]} />;
    case "cr": return <Named x={CREATURES[n]} />;
    case "min": return <Named x={MINERALS[n]} />;
    case "ring": return <Named x={RING_STYLES[n]} />;
    case "col": return <>{COLLECTORS[n]?.name}</>;
    case "strain": return <span className="named"><span>{STRAINS[n]?.name}</span><Tags extra={<Chip kind="kind">Colour form</Chip>} /></span>;
    case "arch": return <>{ARCH_BY_ID[a as ArchetypeId]?.name}</>;
    case "badge": return <>{BADGES.find((b) => b.id === a)?.name}</>;
    case "myth": return <>{MYTHS[n]?.name}</>;
    case "season": return <>{SEASONAL[n]?.name}</>;
    case "hybrid": return <>{HYBRIDS[n]?.name}</>;
    default: return <>Details</>;
  }
}

function RarityPill({ r }: { r: number }) {
  return <span className="rar-pill" style={{ ["--c" as string]: rarityColor(r) }}>{rarityName(r)}</span>;
}

function Head({ art, children }: { art: ReactNode; children: ReactNode }) {
  return <div className="dt-head"><div className="dt-art">{art}</div><div className="dt-info">{children}</div></div>;
}

function KV({ rows }: { rows: [string, ReactNode][] }) {
  return <div className="kv-grid three">{rows.map(([l, v]) => <div key={l}><span>{l}</span><b>{v}</b></div>)}</div>;
}

/** The 20 forms of one original (ids k*N+base). */
function FormsRow({ kind, base, n, have, cur }: { kind: string; base: number; n: number; have: (id: number) => boolean; cur: number }) {
  const ids = Array.from({ length: FORMS }, (_, k) => k * n + base);
  const got = ids.filter(have).length;
  return (
    <div className="dt-sec">
      <div className="label">All 20 forms · {got}/20 found</div>
      <div className="forms-row">
        {ids.map((id) => {
          const ref = kind === "mut" ? `mut:${id + 1}` : `${kind}:${id}`;
          const h = have(id);
          return (
            <Tap key={id} r={ref} className={`form-cell ${h ? "has" : ""} ${id === cur ? "on" : ""}`}>
              <span className={h ? "" : "dim"}><Ico i={ref} size={40} /></span>
            </Tap>
          );
        })}
      </div>
    </div>
  );
}

function DetailBody({ k, a }: { k: string; a: string }) {
  const s = useGame();
  const c = s.col;
  const n = +a;
  switch (k) {
    case "mut": {
      const m = mutationOf(n);
      if (!m) return null;
      const seen = c.mutsSeen[n] ?? 0;
      let onPlanets = 0, onSeeds = 0, onMinis = 0;
      for (const [key, arr] of Object.entries(c.combos)) for (const x of arr) if (x % M1 === n) { if (key[0] === "p") onPlanets++; else if (key[0] === "s") onSeeds++; else onMinis++; }
      const odds = 30 * (MUTATIONS.length / MUTATIONS.filter((x) => x.rarity === m.rarity).length) / ([10, 5, 2, 0.7, 0.2, 0.05][m.rarity] / [10, 5, 2, 0.7, 0.2, 0.05].reduce((x, y) => x + y, 0));
      return (
        <>
          <Head art={<Ico i={`mut:${n}`} size={150} />}>
            <p>{m.blurb}</p>
            <KV rows={[["Value", `×${m.mult}`], ["Seen", `${seen}×`], ["Odds per find", `1 in ${fmt(odds)}`], ["On planets", onPlanets], ["On seeds", onSeeds], ["On minis", onMinis]]} />
          </Head>
          <FormsRow kind="mut" base={(n - 1) % MUT_BASE_COUNT} n={MUT_BASE_COUNT} have={(id) => (c.mutsSeen[id + 1] ?? 0) > 0} cur={n - 1} />
        </>
      );
    }
    case "seed": {
      const sd = SEEDS[n];
      if (!sd) return null;
      const held = Object.entries(c.sbag).filter(([key, x]) => x > 0 && parseSeedKey(key).id === n);
      const grown = miniCountSeed(c, n);
      return (
        <>
          <Head art={<Ico i={`seed:${n}`} size={150} />}>
            <p>{sd.blurb}</p>
            <KV rows={[["Held", held.reduce((x, [, y]) => x + y, 0)], ["Grow time", sd.grow >= 60 ? `${sd.grow / 60}h` : `${sd.grow}m`], ["Minis grown", `${grown}/${MINIS_PER_SEED}`]]} />
            <div className="row gap-s wrap">{sd.arch.map((x) => <Tap key={x} r={`arch:${x}`} className="chip-btn"><Ico i={`arch:${x}`} size={20} /> {ARCH_BY_ID[x].name}</Tap>)}</div>
            <Progress value={grown} max={MINIS_PER_SEED} color={rarityColor(sd.rarity)} />
          </Head>
          {held.length > 0 && <div className="dt-sec"><div className="label">In your seed bag</div><div className="row gap-s wrap">{held.map(([key, x]) => { const p = parseSeedKey(key); return <span key={key} className="chip">{p.v ? <VariantTag v={p.v} small /> : null}{p.mut ? <Tap r={`mut:${p.mut}`} className="chip-btn"><Ico i={`mut:${p.mut}`} size={16} />{mutationOf(p.mut)!.name}</Tap> : null}{!p.v && !p.mut ? "Plain" : ""} ×{x}</span>; })}</div></div>}
          <ComboPanel title="Seed combos" codes={c.combos[`s:${n}`] ?? []} perRow="vm" />
          <FormsRow kind="seed" base={n % SEED_BASE_COUNT} n={SEED_BASE_COUNT} have={(id) => (c.combos[`s:${id}`]?.length ?? 0) > 0 || miniCountSeed(c, id) > 0} cur={n} />
        </>
      );
    }
    case "mini": {
      const [sd, idx] = a.split("-").map(Number);
      const t = miniTier(sd, idx);
      const p = miniPlanet(sd, idx);
      const copies = c.miniInv[a] ?? 0;
      return (
        <>
          <Head art={<Portrait planet={p} size={150} />}>
            <RarityPill r={t} />
            <p>Mini #{idx + 1} of {MINIS_PER_SEED} grown from the <Tap r={`seed:${sd}`} className="link">{SEEDS[sd].name}</Tap>. A tiny <Tap r={`arch:${p.archetype}`} className="link">{ARCH_BY_ID[p.archetype].name.toLowerCase()}</Tap>.</p>
            <KV rows={[["Copies", copies], ["Combos found", `${c.combos[`m:${a}`]?.length ?? 0}/${fmt(VM_PER)}`], ["Rings", p.rings ? "Yes" : "No"]]} />
            {hasMini(c, sd, idx) || copies ? <MiniTools id={a} planet={p} tier={Math.min(5, t)} fallback={miniName(sd, idx)} /> : null}
          </Head>
          <ComboPanel title="Mini combos" codes={c.combos[`m:${a}`] ?? []} perRow="vm" art={(v, mut) => <Portrait planet={p} size={44} variant={v} mut={mut} />} />
        </>
      );
    }
    case "moon": case "cr": case "min": case "ring": {
      const list: SimpleItem[] = k === "moon" ? MOON_TYPES : k === "cr" ? CREATURES : k === "min" ? MINERALS : RING_STYLES;
      const have: Record<number, number> = k === "moon" ? c.moons : k === "cr" ? c.creatures : k === "min" ? c.minerals : c.rings;
      const it = list[n];
      if (!it) return null;
      const baseN = list.length / FORMS;
      const where = k === "cr" ? `Lives on ${it.where} worlds` : k === "min" ? `Found on ${Object.entries(MINERAL_ARCH).filter(([, l]) => l.includes(it.base)).map(([x]) => ARCH_BY_ID[x as ArchetypeId]?.name.toLowerCase()).filter(Boolean).slice(0, 4).join(", ")}` : k === "moon" ? "Orbits planets of any kind" : "Circles ringed planets";
      return (
        <>
          <Head art={<Ico i={`${k}:${n}`} size={150} />}>
            <p>{it.blurb}</p>
            <KV rows={[["Found", `${have[n] ?? 0}×`], ["Kind", ["Moon", "Creature", "Mineral", "Ring style"][["moon", "cr", "min", "ring"].indexOf(k)]], ["Form", `${it.mod + 1} of 20`]]} />
            <p className="muted small">{where}.</p>
          </Head>
          <FormsRow kind={k} base={it.base} n={baseN} have={(id) => (have[id] ?? 0) > 0} cur={n} />
        </>
      );
    }
    case "col": {
      const col = COLLECTORS[n];
      return <Head art={<Ico i={`col:${n}`} size={150} />}><p>{col.blurb}</p><KV rows={[["Wants", col.likes], ["Visits", "Some days"]]} /></Head>;
    }
    case "strain": {
      const st = STRAINS[n];
      let forms = 0;
      for (const [key, arr] of Object.entries(c.combos)) if (key[0] === "p" && arr.some((x) => decodePlanet(x).strain === n)) forms++;
      return (
        <Head art={<StrainSwatch id={n} size={140} />}>
          <RarityPill r={st.rarity} />
          <p>Every kind of planet comes in 20 natural colour forms. {st.name} is {n === 0 ? "the everyday form" : "one of the rarer ones"}.</p>
          <KV rows={[["Odds", `1 in ${fmt(STRAIN_TOTAL_W / st.weight)}`], ["Kinds found", `${forms}/${CODEX.filter((e) => e.variants).length}`]]} />
        </Head>
      );
    }
    case "arch": {
      const ar = ARCH_BY_ID[a as ArchetypeId];
      if (!ar) return null;
      const entries = CODEX.filter((e) => e.archetype === a && e.variants);
      const found = entries.filter((e) => s.found[e.id]).length;
      return (
        <>
          <Head art={<Ico i={`arch:${a}`} size={150} />}>
            <p>{ar.blurb}</p>
            <KV rows={[["Codex entries", `${found}/${entries.length}`], ["Colour forms", `${entries.length * STRAINS.length}`], ["Combos possible", fmt(entries.length * PLANET_COMBOS_PER)]]} />
            <Progress value={found} max={entries.length} />
          </Head>
          <div className="dt-sec"><div className="label">Subtypes</div><div className="row gap-s wrap">{ar.subtypes.map((st) => <span key={st.key} className="chip">{st.name}</span>)}</div></div>
          <div className="dt-sec"><div className="label">Other planet types</div><div className="arch-row">{ARCHETYPES.map((x) => <Tap key={x.id} r={`arch:${x.id}`} className={`arch-cell ${x.id === a ? "on" : ""}`} title={x.name}><Ico i={`arch:${x.id}`} size={36} /></Tap>)}</div></div>
        </>
      );
    }
    case "badge": {
      const b = BADGES.find((x) => x.id === a);
      if (!b) return null;
      const ok = b.test(s, colStats(s));
      return <Head art={<Ico i={b.icon} size={120} />}><p>{b.desc}</p><KV rows={[["Earned", ok ? "Yes" : "Not yet"]]} /></Head>;
    }
    case "myth": case "season": case "hybrid": {
      const w = k === "myth" ? MYTHS[n] : k === "season" ? SEASONAL[n] : HYBRIDS[n];
      if (!w) return null;
      const have = k === "myth" ? (c.myths[n] ? 1 : 0) : k === "season" ? c.seasonal[n] ?? 0 : c.hybrids[n] ?? 0;
      const kind = k === "season" ? "season" : k;
      const rar = k === "hybrid" ? hybridRarity(HYBRIDS[n]) : k === "myth" ? 5 : 4;
      return (
        <Head art={<Portrait planet={specialPlanet(kind as "myth" | "season" | "hybrid", w)} size={150} silhouette={!have} variant={w.variant} mut={w.mut} />}>
          <RarityPill r={rar} />
          <p>{have ? w.blurb : "Not found yet."}</p>
          <KV rows={[["Owned", have], ["Kind", k === "myth" ? "Mythic world" : k === "season" ? `Seasonal · ${new Date(2026, (w as { month?: number }).month ?? 0, 1).toLocaleString(undefined, { month: "long" })}` : "Hybrid"], ["Mutation", mutationOf(w.mut)?.name ?? "None"]]} />
          {k === "myth" && !have && <p className="muted small">Clues {c.mythClues[n] ?? 0}/3</p>}
        </Head>
      );
    }
    default: return null;
  }
}

// ---------------------------------------------------------------- forms map (Crystal Forge style)
/** Every variant x mutation form of one thing, compactly: a plain variant strip, then one tile per
 * base mutation (each covering its 20 forms x 8 variants). Planets also pick a colour form first. */
function MiniTools({ id, planet, tier, fallback }: { id: string; planet: PlanetDef; tier: number; fallback: string }) {
  const s = useGame();
  const key = `mini-${id}`;
  const cur = s.worlds[key]?.name ?? "";
  const [edit, setEdit] = useState(false);
  const [name, setName] = useState(cur);
  const [photo, setPhoto] = useState(false);
  return (
    <>
      {edit ? (
        <div className="row gap-s" style={{ marginTop: 8 }}>
          <input className="input" value={name} maxLength={28} placeholder={fallback} onChange={(e) => setName(e.target.value)} autoFocus />
          <button className="btn sm primary" onClick={() => { setWorldMeta(key, { name: name.trim() || undefined }); setEdit(false); }}>Save</button>
        </div>
      ) : (
        <div className="row gap-s" style={{ marginTop: 8 }}>
          <button className="btn sm" onClick={() => setEdit(true)}>✎ {cur ? "Rename" : "Name it"}</button>
          <button className="btn sm" onClick={() => setPhoto(true)}>📷 Photo mode</button>
        </div>
      )}
      {photo && <PhotoMode planet={planet} tier={tier} title={cur || fallback} sub="Mini planet" onClose={() => setPhoto(false)} />}
    </>
  );
}

export function ComboPanel({ title, codes, perRow, art }: { title: string; codes: number[]; perRow: "planet" | "vm"; art?: (v: number, mut: number, strain: number) => ReactNode }) {
  const [strain, setStrain] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const total = perRow === "planet" ? PLANET_COMBOS_PER : VM_PER;
  const per = VM_PER;
  const { has, byStrain } = useMemo(() => {
    const set = new Set<string>();
    const byStrain = new Array(STRAINS.length).fill(0);
    for (const x of codes) {
      const d = perRow === "planet" ? decodePlanet(x) : { ...decodeVM(x), strain: 0 };
      set.add(`${d.strain}:${d.v}:${d.mut}`);
      byStrain[d.strain]++;
    }
    return { has: (st: number, v: number, mut: number) => set.has(`${st}:${v}:${mut}`), byStrain };
  }, [codes, perRow]);
  const st = perRow === "planet" ? strain : 0;
  const plain = VARIANTS.filter((v) => has(st, v.id, 0)).length;
  const groups = MUT_GROUPS;
  const counts = groups.map((g) => g.reduce((n, m) => n + VARIANTS.reduce((k, v) => k + (has(st, v.id, m.id) ? 1 : 0), 0), 0));
  const seen = groups.reduce((n, g) => n + g.filter((m) => VARIANTS.some((v) => has(st, v.id, m.id))).length, 0);
  return (
    <div className="dt-sec forms">
      <div className="forms-head">
        <b>{title}</b>
        <span className="small muted">{fmt(codes.length)} / {fmt(total)}</span>
      </div>
      <Progress value={codes.length} max={total} />
      <div className="small faint" style={{ marginTop: 4 }}>{perRow === "planet" ? `20 colour forms x 8 variants x ${fmt(M1)} mutation states.` : `8 variants x ${fmt(M1)} mutation states.`} {pct(codes.length, total, codes.length && codes.length / total < 0.001 ? 3 : 1)} found.</div>
      {perRow === "planet" && (
        <>
          <div className="forms-label small muted">Colour form · {STRAINS[st].name} · {fmt(byStrain[st])} / {fmt(per)}</div>
          <div className="strain-tiles">
            {STRAINS.map((x) => (
              <button key={x.id} className={`strain-tile ${byStrain[x.id] ? "seen" : ""} ${st === x.id ? "on" : ""}`} onClick={() => { setStrain(x.id); setOpen(null); }} title={`${x.name}: ${byStrain[x.id]} forms`}>
                <StrainSwatch id={x.id} size={14} />
              </button>
            ))}
          </div>
        </>
      )}
      <div className="forms-label small muted">Plain · {plain} / 8</div>
      <VariantStrip has={(v) => has(st, v, 0)} />
      <div className="forms-label small muted">Mutations · {seen} / {fmt(M1 - 1)} seen. Each tile holds one mutation in its 20 forms. Tap one for its variants.</div>
      <div className="mut-tiles">
        {groups.map((g, i) => {
          const c = g[0].color;
          return (
            <button key={i} className={`mut-tile ${counts[i] ? "seen" : ""} ${open === i ? "on" : ""}`} style={{ ["--c" as string]: c }} onClick={() => setOpen(open === i ? null : i)} title={`${g[0].name}: ${counts[i]} / ${g.length * 8}`}>
              {counts[i] ? <Ico i={`mut:${g[0].id}`} size={18} /> : <Glyph name="lock" size={10} />}
              <i className="mt-fill" style={{ height: `${(counts[i] / (g.length * 8)) * 100}%` }} />
            </button>
          );
        })}
      </div>
      {open !== null && (
        <div className="mut-open">
          <div className="row between"><b>{groups[open][0].name} and its forms</b><span className="small muted">{counts[open]} / {groups[open].length * 8}</span></div>
          {groups[open].map((m) => {
            const any = VARIANTS.find((v) => has(st, v.id, m.id));
            return (
              <div key={m.id} className="mo-row">
                <Tap r={`mut:${m.id}`} className="mo-name">{any && art ? art(any.id, m.id, st) : <Ico i={`mut:${m.id}`} size={18} />}<span className="ellipsis">{m.name}</span></Tap>
                <VariantStrip has={(v) => has(st, v, m.id)} compact />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
const MUT_GROUPS: (typeof MUTATIONS)[] = (() => {
  const m = new Map<number, typeof MUTATIONS>();
  for (const x of MUTATIONS) (m.get(x.base) ?? m.set(x.base, []).get(x.base)!).push(x);
  return [...m.values()].map((g) => g.sort((a, b) => a.mod - b.mod));
})();

export function VariantStrip({ has, compact }: { has: (v: number) => boolean; compact?: boolean }) {
  return (
    <div className={`vstrip ${compact ? "compact" : ""}`}>
      {VARIANTS.map((x) => (
        <span key={x.id} className={`vs-cell vm${x.id & 3} ${x.id >= 4 ? "shiny" : ""} ${has(x.id) ? "on" : ""}`} title={`${x.name}${has(x.id) ? "" : " · not found yet"}`}>
          {x.id >= 4 && <Glyph name="sparkle" size={9} />}
          {!compact && <span>{x.name.replace("Shiny ", "")}</span>}
          {compact && <span>{(x.short || "N").replace("✦", "")}</span>}
        </span>
      ))}
    </div>
  );
}

/** Small line used on cards: "1,234 / 160,160 combos". */
export function ComboLine({ have, total }: { have: number; total: number }) {
  return <span className="combo-line"><b>{fmt(have)}</b>/{fmt(total)} combos</span>;
}

export { RARITIES, CODEX_BY_ID, getPlanet };
