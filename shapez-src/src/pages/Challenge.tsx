import { useEffect, useMemo, useState } from "react";
import { randomShape, rng, hashStr } from "../shape/enumerate";
import { toCode } from "../shape/code";
import { ShapeIcon } from "../shape/ShapeIcon";
import { Generator } from "./Generator";
import { useStore, setState, streak } from "../store";
import { Card, toast } from "../ui/common";

const today = () => new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD in local time

/** Today's shape is the same for everyone, picked from the date. Harder later in the week. */
export function dailyShape(date: string) {
  const day = new Date(date + "T12:00").getDay(); // 0 Sunday
  const plan = [
    { layers: 3, crystals: true, pins: true }, { layers: 1, crystals: false, pins: false }, { layers: 1, crystals: false, pins: true },
    { layers: 2, crystals: false, pins: false }, { layers: 2, crystals: false, pins: true }, { layers: 2, crystals: true, pins: true },
    { layers: 3, crystals: false, pins: true },
  ][day];
  return toCode(randomShape({ ...plan, colors: true, parts: 4, maxLayers: 4, random: rng(hashStr("shapez-daily-" + date)) }));
}

export function Challenge() {
  const s = useStore(x => x);
  const date = today();
  const target = useMemo(() => dailyShape(date), [date]);
  const done = s.challenges?.[date];
  const [start] = useState(Date.now());
  const [secs, setSecs] = useState(0);
  const [code, setCode] = useState("");
  const [peek, setPeek] = useState(false);
  useEffect(() => { if (done) return; const t = setInterval(() => setSecs(Math.floor((Date.now() - start) / 1000)), 1000); return () => clearInterval(t); }, [done, start]);
  useEffect(() => {
    if (!done && code === target) {
      const took = Math.floor((Date.now() - start) / 1000);
      setState(st => ({ ...st, challenges: { ...st.challenges, [date]: { t: Date.now(), secs: took } } }));
      toast(`Solved in ${took}s!`);
    }
  }, [code]);
  const solved = Object.keys(s.challenges ?? {}).length;
  const best = Math.min(...Object.values(s.challenges ?? {}).map(c => c.secs), Infinity);
  const mmss = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;

  return (
    <div className="page">
      <div className="page-h">
        <div><h1>Daily shape challenge</h1><p className="muted">Rebuild today's shape in the editor from the picture alone. A new shape every day, harder towards the weekend.</p></div>
        <div className="row gap-s"><span className="pill">🔥 {streak(s)} day streak</span><span className="pill">{solved} solved</span>{isFinite(best) && <span className="pill">Best {mmss(best)}</span>}</div>
      </div>
      <div className="grid2">
        <Card title={`Today · ${new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}`}>
          <div className="challenge-target">
            <ShapeIcon code={target} size={220} />
            {done ? (
              <div className="verdict good"><b>✓ Solved in {mmss(done.secs)}</b><div className="small">Come back tomorrow for a new one. <a href={`#/shape/${encodeURIComponent(target)}`}>See how to make it in game →</a></div></div>
            ) : (
              <>
                <div className="timer">{mmss(secs)}</div>
                <div className="row gap-s">
                  <span className={`pill ${code === target ? "good" : ""}`}>{code ? (code === target ? "Match!" : "Not yet") : "Start building"}</span>
                  <button className="btn" onClick={() => setPeek(!peek)}>{peek ? "Hide code" : "Peek at the code"}</button>
                </div>
                {peek && <code className="small">{target}</code>}
              </>
            )}
          </div>
        </Card>
        {!done && (
          <Card title="Your attempt">
            <ShapeIcon code={code || undefined} size={120} />
            <p className="muted small">Layers count from the bottom. North-east is the top-right part, then go clockwise.</p>
          </Card>
        )}
      </div>
      {!done && <Generator embedded initial="--------" onCode={setCode} />}
    </div>
  );
}
