// Quests, shape quiz, shape compare and the wires helper.
import { useMemo, useState } from "react";
import { useStore, setState, getState } from "../store";
import { weeklyQuests, weekStart } from "../quests";
import { Card, Bar, Shape, toast, fmt } from "../ui/common";
import { ShapeIcon } from "../shape/ShapeIcon";
import { randomShape } from "../shape/enumerate";
import { parse, toCode, trim, describePart, posName, isEmpty } from "../shape/code";
import { solve } from "../shape/solver";
import { SCENARIOS } from "../data/game";

// ---------- Weekly quests ----------
export function QuestList({ compact }: { compact?: boolean }) {
  const s = useStore(x => x);
  const qs = weeklyQuests(s);
  const ends = new Date(weekStart() + 7 * 864e5);
  const claim = (id: string, xp: number) => { setState(st => ({ ...st, quests: { ...st.quests, [id]: true }, bonusXp: (st.bonusXp ?? 0) + xp })); toast(`+${xp} XP!`); };
  return (
    <div className="quests">
      {qs.map(q => (
        <div key={q.id} className={`quest ${q.done ? "done" : ""}`}>
          <div className="q-ico">{q.claimed ? "✓" : q.done ? "🎁" : "◆"}</div>
          <div className="grow">
            <div className="row between"><b>{q.text}</b><span className="pill">+{q.xp} XP</span></div>
            <Bar value={q.progress / q.goal} tone={q.done ? "gold" : "cyan"} />
            <div className="small muted">{fmt(Math.min(q.progress, q.goal))} / {fmt(q.goal)}</div>
          </div>
          {q.done && !q.claimed && <button className="btn primary" onClick={() => claim(q.id, q.xp)}>Claim</button>}
        </div>
      ))}
      {!compact && <p className="muted small">New quests every Monday. These end {ends.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "short" })}.</p>}
    </div>
  );
}

export function Quests() {
  return <div className="page"><div className="page-h"><div><h1>Weekly quests</h1><p className="muted">Three goals a week. Finish them and claim the XP.</p></div></div><Card><QuestList /></Card></div>;
}

// ---------- Shape quiz ----------
type QuizQ = { mode: "pick-code" | "pick-shape"; answer: string; options: string[] };
function makeQ(level: number): QuizQ {
  const layers = level < 4 ? 1 : level < 9 ? 2 : 3;
  const gen = () => toCode(randomShape({ layers, colors: true, pins: level > 2, crystals: level > 6, parts: 4, maxLayers: 4 }));
  const answer = gen();
  const opts = new Set([answer]);
  // Near misses: same shape with one part changed, so the quiz teaches the notation.
  const sh = parse(answer).shape!;
  let guard = 0;
  while (opts.size < 4 && guard++ < 50) {
    const c = sh.map(l => l.slice());
    const li = Math.floor(Math.random() * c.length), pi = Math.floor(Math.random() * 4);
    const alt = parse(gen()).shape![0][pi];
    if (alt && alt !== c[li][pi] && !isEmpty(alt)) { c[li][pi] = alt; opts.add(toCode(c)); }
    else opts.add(gen());
  }
  return { mode: Math.random() < 0.5 ? "pick-code" : "pick-shape", answer, options: [...opts].sort(() => Math.random() - 0.5) };
}

export function Quiz() {
  const s = useStore(x => x);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [q, setQ] = useState(() => makeQ(0));
  const [picked, setPicked] = useState<string | null>(null);
  const over = lives <= 0;
  const pick = (o: string) => {
    if (picked || over) return;
    setPicked(o);
    const right = o === q.answer;
    setState(st => ({ ...st, quiz: { best: Math.max(st.quiz?.best ?? 0, score + (right ? 1 : 0)), played: (st.quiz?.played ?? 0) + 1, right: (st.quiz?.right ?? 0) + (right ? 1 : 0) }, bonusXp: (st.bonusXp ?? 0) + (right ? 10 : 0) }));
    if (right) setScore(score + 1); else setLives(lives - 1);
    setTimeout(() => { setPicked(null); setQ(makeQ(score + (right ? 1 : 0))); }, right ? 700 : 1600);
  };
  const restart = () => { setScore(0); setLives(3); setQ(makeQ(0)); };
  return (
    <div className="page">
      <div className="page-h"><div><h1>Shape quiz</h1><p className="muted">Learn the shape codes. Each right answer gives 10 XP, and it gets harder as you go.</p></div>
        <div className="row gap-s"><span className="pill">Score {score}</span><span className="pill">{"❤".repeat(Math.max(0, lives))}{"♡".repeat(3 - Math.max(0, lives))}</span><span className="pill">Best {s.quiz?.best ?? 0}</span></div></div>
      {over ? (
        <Card className="center-card"><h2>Game over: {score} right</h2><p className="muted">Accuracy so far {s.quiz?.played ? Math.round((100 * s.quiz.right) / s.quiz.played) : 0}% over {s.quiz?.played ?? 0} questions.</p><button className="btn primary" onClick={restart}>Play again</button></Card>
      ) : (
        <Card className="center-card">
          {q.mode === "pick-code" ? (
            <>
              <p className="muted">Which code is this shape?</p>
              <ShapeIcon code={q.answer} size={200} />
              <div className="quiz-opts">{q.options.map(o => <button key={o} className={`quiz-opt ${picked ? (o === q.answer ? "right" : o === picked ? "wrong" : "") : ""}`} onClick={() => pick(o)}><code>{o}</code></button>)}</div>
            </>
          ) : (
            <>
              <p className="muted">Which shape is <code className="big-code">{q.answer}</code>?</p>
              <div className="quiz-opts shapes">{q.options.map(o => <button key={o} className={`quiz-opt ${picked ? (o === q.answer ? "right" : o === picked ? "wrong" : "") : ""}`} onClick={() => pick(o)}><ShapeIcon code={o} size={110} /></button>)}</div>
            </>
          )}
        </Card>
      )}
    </div>
  );
}

// ---------- Compare two shapes ----------
export function Compare({ a: a0, b: b0 }: { a?: string; b?: string }) {
  const max = useStore(s => SCENARIOS[s.scenario].maxLayers);
  const [a, setA] = useState(a0 || "RuRuRuRu:CuCuCuCu");
  const [b, setB] = useState(b0 || "RuCuRuCu:CrCrCrCr");
  const pa = parse(a), pb = parse(b);
  const ra = useMemo(() => pa.ok ? solve(a, max) : null, [a, max]);
  const rb = useMemo(() => pb.ok ? solve(b, max) : null, [b, max]);
  const diff: string[] = [];
  if (pa.ok && pb.ok) {
    const A = trim(pa.shape!), B = trim(pb.shape!);
    const n = Math.max(A.length, B.length), parts = Math.max(pa.parts!, pb.parts!);
    for (let l = 0; l < n; l++) for (let i = 0; i < parts; i++) {
      const x = A[l]?.[i] ?? "--", y = B[l]?.[i] ?? "--";
      if (x !== y) diff.push(`Layer ${l + 1}, ${posName(i, parts)}: ${describePart(x)} → ${describePart(y)}`);
    }
  }
  const shared = ra && rb ? ra.steps.filter(x => rb.steps.some(y => y.output === x.output && y.op === x.op)).length : 0;
  return (
    <div className="page">
      <div className="page-h"><div><h1>Compare shapes</h1><p className="muted">See what's different between two shapes and how much of their production lines they can share.</p></div></div>
      <div className="grid2">
        {[[a, setA, pa, ra], [b, setB, pb, rb]].map(([v, set, p, r], i) => (
          <Card key={i} title={i ? "Shape B" : "Shape A"}>
            <div className="center-card"><ShapeIcon code={(p as ReturnType<typeof parse>).ok ? (v as string) : undefined} size={170} /></div>
            <input className="code-in" style={{ width: "100%" }} value={v as string} onChange={e => (set as (x: string) => void)(e.target.value)} spellCheck={false} />
            {r ? <p className="small">{(r as ReturnType<typeof solve>).steps.length} steps · <a href={`#/shape/${encodeURIComponent(v as string)}`}>recipe →</a></p> : <p className="err small">{(p as ReturnType<typeof parse>).error}</p>}
          </Card>
        ))}
      </div>
      <Card title={`Differences (${diff.length})`}>
        {diff.length ? <ul className="small">{diff.map((d, i) => <li key={i}>{d}</li>)}</ul> : <p className="muted">They're identical.</p>}
        {ra && rb && <p className="small">The two recipes share <b>{shared}</b> steps. Those parts of the line can feed both shapes.</p>}
      </Card>
    </div>
  );
}

// ---------- Wires helper ----------
const CIRCUITS = [
  { name: "Show what's on a belt", parts: ["Belt Reader", "Display"], how: "Put a Belt Reader on the belt and wire it to a Display. The Display shows the last shape or colour that passed." },
  { name: "Let only one shape through", parts: ["Signal Producer", "Belt Filter"], how: "Set a Signal Producer to the shape you want and wire it into a Belt Filter. Matching shapes go straight, and everything else goes to the side." },
  { name: "Sort by shape automatically", parts: ["Belt Reader", "Comparison Gate", "Signal Producer", "Belt Filter"], how: "Compare what the Belt Reader sees with a Signal Producer using a Comparison Gate. Use the result to drive filters further along the belt." },
  { name: "On/off switch for a line", parts: ["Toggle Button", "Pipe Gate / Belt Filter"], how: "A Toggle Button wired to a Pipe Gate stops or starts paint flowing into a painter line. That's handy when you change colours." },
  { name: "Copy a shape with simulated machines", parts: ["Shape Analyzer", "Simulated Rotator", "Simulated Stacker", "Display"], how: "Simulated machines work on signals instead of real shapes. Chain them to work out what a line will produce before you build it, and show the result on a Display." },
  { name: "Follow the current goal shape", parts: ["Operator Signal Receiver", "Display", "Shape Analyzer"], how: "The Operator Signal Receiver outputs the shapes your goal lines want right now. Show them on Displays, or break them down with a Shape Analyzer to steer a flexible factory. This is how self-adjusting factories follow the random shapes." },
  { name: "Send a signal across the map", parts: ["Global Signal Transmitter", "Global Signal Receiver"], how: "Wire any signal into a Global Signal Transmitter on one channel, and read it anywhere with a Global Signal Receiver on the same channel. It needs the 3rd Machine Level." },
  { name: "Logic basics", parts: ["AND", "OR", "NOT", "XOR"], how: "Gates combine signals: AND (both), OR (either), NOT (flip), XOR (exactly one). The Transistor Gate passes its input only while its control signal is on." },
];
export function Wires() {
  return (
    <div className="page">
      <div className="page-h"><div><h1>Wires & logic helper</h1><p className="muted">Ready-made circuit ideas. Wires unlock in the Shop. Check exact behaviour in the game's Knowledge Panel.</p></div></div>
      <div className="statgrid">
        {CIRCUITS.map(c => (
          <div key={c.name} className="statcard">
            <b>{c.name}</b>
            <div className="row wrap gap-s">{c.parts.map(p => <span key={p} className="tag">{p}</span>)}</div>
            <p className="small">{c.how}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export const _unused = getState;
