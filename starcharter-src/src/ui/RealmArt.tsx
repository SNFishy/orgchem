// Illustrations of each universe, drawn as SVG so they stay crisp at any size.
// Prime: a blue-violet spiral and a ringed blue world. Verdant: a green nebula and a vine-wrapped
// jungle planet. Ember: a furnace star and a cracked molten world. Abyss: a black hole's glowing disc
// and a pale ghost planet.
import { useId } from "react";

function stars(seed: number, n: number, w: number, h: number) {
  let x = seed * 9301 + 49297;
  const rnd = () => ((x = (x * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: n }, () => ({ cx: rnd() * w, cy: rnd() * h, r: rnd() < 0.08 ? 1.3 : 0.5 + rnd() * 0.5, o: 0.35 + rnd() * 0.6 }));
}
function spiral(cx: number, cy: number, arms: number, turns: number, R: number, n: number, seed: number) {
  let x = seed * 7 + 13;
  const rnd = () => ((x = (x * 9301 + 49297) % 233280) / 233280);
  const out: { x: number; y: number; r: number; o: number }[] = [];
  for (let i = 0; i < n; i++) {
    const t = rnd();
    const arm = i % arms;
    const a = t * turns * Math.PI * 2 + (arm * Math.PI * 2) / arms + (rnd() - 0.5) * 0.5;
    const d = t * R + (rnd() - 0.5) * 8;
    out.push({ x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d * 0.45, r: 0.4 + rnd() * 1.1, o: 0.3 + (1 - t) * 0.6 });
  }
  return out;
}

export function RealmArt({ realm, className = "" }: { realm: number; className?: string }) {
  const id = useId().replace(/:/g, "");
  const W = 320, H = 180;
  const st = stars(realm + 3, 70, W, H);
  const g = (s: string) => `${id}-${s}`;
  return (
    <svg className={`realm-svg ${className}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={["Prime", "Verdant", "Ember", "Abyss"][realm]}>
      <defs>
        <radialGradient id={g("sky")} cx="35%" cy="40%" r="80%">
          <stop offset="0" stopColor={["#2a2a6a", "#0f4a3a", "#5a1a0a", "#1a0a3a"][realm]} />
          <stop offset="0.55" stopColor={["#0c1030", "#06201a", "#200806", "#08041a"][realm]} />
          <stop offset="1" stopColor="#03040a" />
        </radialGradient>
        <radialGradient id={g("neb")} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor={["#b27cff", "#6fffb0", "#ffb070", "#7a5aff"][realm]} stopOpacity="0.55" />
          <stop offset="1" stopColor={["#b27cff", "#6fffb0", "#ffb070", "#7a5aff"][realm]} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={g("planet")} cx="35%" cy="32%" r="75%">
          {realm === 0 && <><stop offset="0" stopColor="#bfe4ff" /><stop offset="0.45" stopColor="#3a8cff" /><stop offset="1" stopColor="#0a1a4a" /></>}
          {realm === 1 && <><stop offset="0" stopColor="#d8ffb0" /><stop offset="0.45" stopColor="#3fc46a" /><stop offset="1" stopColor="#0a3a24" /></>}
          {realm === 2 && <><stop offset="0" stopColor="#ffe0a0" /><stop offset="0.4" stopColor="#ff6a2a" /><stop offset="1" stopColor="#3a0a04" /></>}
          {realm === 3 && <><stop offset="0" stopColor="#e8e0ff" /><stop offset="0.5" stopColor="#7a6aa8" /><stop offset="1" stopColor="#120a2a" /></>}
        </radialGradient>
        <radialGradient id={g("glow")} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor={["#9fd0ff", "#b6ff5c", "#ffcf4a", "#b090ff"][realm]} stopOpacity="0.5" />
          <stop offset="1" stopColor={["#9fd0ff", "#b6ff5c", "#ffcf4a", "#b090ff"][realm]} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={g("sun")} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.25" stopColor={["#ffe6b8", "#f0ffd0", "#ffd070", "#ffb8f0"][realm]} />
          <stop offset="1" stopColor={["#ffe6b8", "#f0ffd0", "#ff6a2a", "#7a3aff"][realm]} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={g("ring")} x1="0" x2="1">
          <stop offset="0" stopColor="#cfe6ff" stopOpacity="0" />
          <stop offset="0.5" stopColor={realm === 3 ? "#ff9fe0" : "#e8f4ff"} stopOpacity="0.9" />
          <stop offset="1" stopColor="#cfe6ff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={g("clip")}><circle cx="218" cy="104" r="46" /></clipPath>
      </defs>
      <rect width={W} height={H} fill={`url(#${g("sky")})`} />
      <ellipse cx="90" cy="70" rx="120" ry="60" fill={`url(#${g("neb")})`} />
      {realm === 1 && <ellipse cx="260" cy="40" rx="90" ry="40" fill={`url(#${g("neb")})`} opacity="0.7" />}
      {st.map((s, i) => <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill="#fff" opacity={s.o * (realm === 3 ? 0.5 : 1)} />)}

      {/* Prime: a spiral galaxy behind a ringed blue world */}
      {realm === 0 && (
        <>
          <g transform="rotate(-18 92 66)">
            {spiral(92, 66, 3, 1.4, 70, 340, 4).map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={i % 5 ? "#a8c8ff" : "#ffd9a0"} opacity={p.o} />)}
            <ellipse cx="92" cy="66" rx="16" ry="8" fill={`url(#${g("sun")})`} />
          </g>
          <circle cx="218" cy="104" r="70" fill={`url(#${g("glow")})`} />
          <ellipse cx="218" cy="104" rx="88" ry="16" fill="none" stroke={`url(#${g("ring")})`} strokeWidth="5" transform="rotate(-14 218 104)" opacity="0.5" />
          <circle cx="218" cy="104" r="46" fill={`url(#${g("planet")})`} />
          <g clipPath={`url(#${g("clip")})`} opacity="0.35">
            <path d="M172 92 C200 84 236 98 266 88 M172 110 C204 104 232 118 266 108 M176 124 C206 120 230 132 262 126" stroke="#e8f4ff" strokeWidth="3" fill="none" />
          </g>
          <path d="M130 116 A88 16 0 0 0 306 92" transform="rotate(-14 218 104)" fill="none" stroke={`url(#${g("ring")})`} strokeWidth="5" />
          <circle cx="292" cy="44" r="7" fill="#d9d9e6" /><circle cx="290" cy="42" r="7" fill="#9a9aae" opacity="0.4" />
        </>
      )}

      {/* Verdant: a jungle planet wrapped in vines, with a leafy moon and floating spores */}
      {realm === 1 && (
        <>
          <circle cx="218" cy="104" r="72" fill={`url(#${g("glow")})`} />
          <circle cx="218" cy="104" r="46" fill={`url(#${g("planet")})`} />
          <g clipPath={`url(#${g("clip")})`}>
            <path d="M170 84 C190 74 206 92 226 80 S256 70 268 84" stroke="#0f5a2a" strokeWidth="9" fill="none" opacity="0.6" />
            <path d="M168 112 C188 100 214 124 236 108 S262 104 270 116" stroke="#1f7a3a" strokeWidth="7" fill="none" opacity="0.7" />
            <circle cx="198" cy="96" r="6" fill="#2a8a4a" /><circle cx="236" cy="124" r="8" fill="#1a6a3a" /><circle cx="214" cy="136" r="5" fill="#ffb3d1" />
            <circle cx="244" cy="90" r="4" fill="#ffb3d1" /><circle cx="186" cy="122" r="3" fill="#fff0b0" />
          </g>
          <path d="M176 70 C190 56 200 74 214 62 C224 54 232 64 244 58" stroke="#6fcf5a" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M214 62 q6 -10 14 -6 q-6 8 -14 6z M196 64 q-4 -10 -14 -8 q4 9 14 8z" fill="#8fe06a" />
          <circle cx="78" cy="54" r="15" fill="#3fa85a" /><path d="M66 50 q12 -14 24 0 q-12 8 -24 0z" fill="#b6ff5c" opacity="0.7" />
          {[[40, 120], [110, 150], [140, 40], [300, 150], [290, 30], [60, 160], [150, 120]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 2 ? 2.2 : 1.6} fill="#d8ff7a" opacity="0.85" />)}
        </>
      )}

      {/* Ember: a furnace star, a cracked molten world and drifting sparks */}
      {realm === 2 && (
        <>
          <circle cx="62" cy="52" r="60" fill={`url(#${g("sun")})`} />
          <circle cx="62" cy="52" r="16" fill="#fff4d0" />
          <circle cx="218" cy="104" r="70" fill={`url(#${g("glow")})`} />
          <circle cx="218" cy="104" r="46" fill={`url(#${g("planet")})`} />
          <g clipPath={`url(#${g("clip")})`}>
            <circle cx="236" cy="118" r="44" fill="#1a0604" opacity="0.55" />
            <path d="M180 80 L202 96 L196 116 L220 128 L236 150 M202 96 L232 90 L252 104 L262 96 M220 128 L248 124 L266 136" stroke="#ffcf4a" strokeWidth="2.6" fill="none" strokeLinejoin="round" />
            <path d="M180 80 L202 96 L196 116 L220 128 L236 150 M202 96 L232 90 L252 104 L262 96 M220 128 L248 124 L266 136" stroke="#ff5a1a" strokeWidth="6" fill="none" opacity="0.45" />
          </g>
          {[[140, 150, 2], [160, 30, 1.6], [290, 40, 2.2], [300, 150, 1.4], [120, 100, 1.4], [30, 140, 1.8]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#ffcf4a" : "#ff7a3a"} />)}
          <path d="M290 132 l10 -4 -4 10z" fill="#c0582c" /><path d="M120 60 l8 -2 -2 8z" fill="#8a3a2a" />
        </>
      )}

      {/* Abyss: a black hole's glowing disc and a pale, flickering ghost world */}
      {realm === 3 && (
        <>
          <g transform="rotate(-12 86 74)">
            <ellipse cx="86" cy="74" rx="70" ry="16" fill="none" stroke="#ff9fe0" strokeWidth="6" opacity="0.35" />
            <ellipse cx="86" cy="74" rx="56" ry="12" fill="none" stroke="#b090ff" strokeWidth="5" opacity="0.8" />
            <ellipse cx="86" cy="74" rx="42" ry="9" fill="none" stroke="#fff" strokeWidth="2" opacity="0.9" />
            <circle cx="86" cy="74" r="20" fill="#000" stroke="#d0b0ff" strokeWidth="1.5" />
            <path d="M30 74 A56 12 0 0 0 142 74" fill="none" stroke="#b090ff" strokeWidth="5" opacity="0.9" />
          </g>
          <circle cx="218" cy="104" r="70" fill={`url(#${g("glow")})`} />
          <circle cx="218" cy="104" r="46" fill={`url(#${g("planet")})`} opacity="0.85" />
          <g clipPath={`url(#${g("clip")})`}>
            <rect x="170" y="92" width="96" height="3" fill="#5ae0ff" opacity="0.6" />
            <rect x="170" y="118" width="96" height="2" fill="#ff6bd0" opacity="0.5" />
            <rect x="196" y="100" width="40" height="5" fill="#120a2a" opacity="0.7" />
          </g>
          <circle cx="218" cy="104" r="50" fill="none" stroke="#c9f7ff" strokeWidth="1" opacity="0.4" strokeDasharray="2 5" />
          <circle cx="290" cy="40" r="6" fill="#2a1a4a" stroke="#7a5aff" strokeWidth="1" />
        </>
      )}
      <rect width={W} height={H} fill="none" />
    </svg>
  );
}
