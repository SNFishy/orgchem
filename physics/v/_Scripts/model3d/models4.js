// More term 1 models: Planetary Science and Electricity & Magnetism.
const { V, hsl, heat, range, C } = H, PI = Math.PI, TAU = 2 * Math.PI, cos = Math.cos, sin = Math.sin, sqrt = Math.sqrt, abs = Math.abs, exp = Math.exp, max = Math.max, min = Math.min;
const f2 = (x, n = 2) => Number(x).toFixed(n);
const rnd = s => { let x = s || 1; return () => { x = (x * 16807) % 2147483647; return x / 2147483647; }; };
const row = (...kv) => kv.map(([k, v]) => `<span>${k} <b>${v}</b></span>`).join("");
const rgb = a => `rgb(${Math.round(a[0])},${Math.round(a[1])},${Math.round(a[2])})`;
const kepE = (M, e) => { let E = M; for (let i = 0; i < 10; i++) E -= (E - e * sin(E) - M) / (1 - e * cos(E)); return E; };
const circ = (r, z = 0, n = 72) => range(n + 1, i => [r * cos(TAU * i / n), r * sin(TAU * i / n), z]);
const div = x => { x = max(-1, min(1, x)); return x >= 0 ? [60 + 195 * x, 70 + 40 * (1 - x), 90 + 30 * (1 - x)] : [70 + 30 * (1 + x), 110 + 30 * (1 + x), 90 - 165 * x]; };

// ============================================================ PLANETARY SCIENCE
R({ id: "resonance", mod: ["PS"], lec: { PS: [2, 5] }, icon: "🔗", title: "Orbital resonance: Io, Europa, Ganymede", what: "Three moons of Jupiter. In the Laplace resonance their periods are locked 1 : 2 : 4, so they meet at the same places again and again. Gold marks show where two moons line up.",
  params: [{ k: "res", l: "Periods", opts: [["1", "Locked 1 : 2 : 4"], ["0", "Not in resonance"]], v: "1" }],
  look: ["In resonance the line-ups (conjunctions) repeat at fixed points, so the small gravitational tugs add up.", "That repeated tug keeps Io's orbit eccentric, which drives its tidal heating and volcanoes.", "All three never line up on the same side: when Io and Europa meet, Ganymede is elsewhere.", "Out of resonance the meeting points wander all the way round and the tugs average out."],
  eq: ["n_1 - 3n_2 + 2n_3 = 0", "T^2 \\propto a^3 \\Rightarrow a_2/a_1 = 2^{2/3}"],
  draw(g, P, t, S) { const rr = P.res === "1" ? [1, 2, 4] : [1, 2.37, 5.3], r = rr.map(x => 0.58 * Math.pow(x, 2 / 3)), n = 2.2, col = [C.gold, C.cyan, C.orange], nm = ["Io", "Europa", "Ganymede"]; S.c = S.c || [];
    const th = rr.map((x, i) => n * t / x + (i === 2 ? PI / 2 : 0)); g.ball([0, 0, 0], 0.2, "#d9a066"); g.text([0, 0, 0.32], "Jupiter", C.grey, 10);
    r.forEach((a, i) => { g.line(circ(a), "rgba(255,255,255,.2)", 1); const p = [a * cos(th[i]), a * sin(th[i]), 0]; g.ball(p, 0.06, col[i]); g.text([p[0], p[1], 0.14], nm[i], col[i], 10); });
    for (const [i, j] of [[0, 1], [1, 2]]) { const d = ((th[i] - th[j]) % TAU + TAU) % TAU; if (d < 0.05 || d > TAU - 0.05) { const a = th[i] % TAU; if (!S.c.some(c => c[2] === i && abs(c[0] - a) < 0.08)) S.c.push([a, r[j], i]); if (S.c.length > 60) S.c.shift(); g.seg([0, 0, 0], [r[j] * cos(th[j]), r[j] * sin(th[j]), 0], C.gold, 2, 0.9); } }
    for (const c of S.c) g.dot([c[1] * cos(c[0]), c[1] * sin(c[0]), 0], 3.5, c[2] ? C.cyan : C.gold, 0.8); },
  read: (P, t) => row(["Io orbits", f2(2.2 * t / TAU, 1)], ["Europa", f2(2.2 * t / TAU / (P.res === "1" ? 2 : 2.37), 1)], ["Ganymede", f2(2.2 * t / TAU / (P.res === "1" ? 4 : 5.3), 1)]) });

R({ id: "hohmann", mod: ["PS"], lec: { PS: [2] }, icon: "🚀", title: "Hohmann transfer orbit", what: "The cheapest two-burn route between two circular orbits: half an ellipse that touches both. The spacecraft leaves Earth so that the target planet is there when it arrives.",
  params: [{ k: "r", l: "Target orbit radius", min: 1.2, max: 2.6, step: 0.02, v: 1.52, u: "AU", reset: true }],
  look: ["Burn 1 speeds the craft up at perihelion; burn 2 speeds it up again at aphelion to match the outer planet.", "The transfer takes half the period of the ellipse, set by Kepler's third law with a = (r₁ + r₂)/2.", "The planet must be ahead of the craft at launch by a fixed angle: that is the launch window.", "1.52 AU is Mars: about 8.5 months one way."],
  eq: ["a_t = \\tfrac12(r_1 + r_2)", "v^2 = GM\\left(\\frac{2}{r} - \\frac{1}{a}\\right)", "t = \\pi\\sqrt{a_t^3/GM}"],
  draw(g, P, t) { const k = 0.58, r1 = k, r2 = k * P.r, a = (r1 + r2) / 2, e = (r2 - r1) / (r2 + r1), w = x => 1.4 / Math.pow(x / k, 1.5), Tt = PI / w(a), cyc = Tt + 1.2, tt = min(t % cyc, Tt);
    g.ball([0, 0, 0], 0.11, C.gold); g.line(circ(r1), C.blue, 1.2, 0.7); g.line(circ(r2), C.red, 1.2, 0.7);
    const el = E => [a * (cos(E) - e), a * sqrt(1 - e * e) * sin(E), 0]; g.line(range(50, i => el(PI * i / 49)), C.white, 1.5, 0.9, [5, 4]); g.line(range(50, i => el(PI + PI * i / 49)), "rgba(255,255,255,.15)", 1, 1, [2, 5]);
    const E = kepE(w(a) * tt, e), sc = el(E); g.ball(sc, 0.045, C.white); const th1 = w(r1) * tt, th2 = PI - w(r2) * (Tt - tt);
    g.ball([r1 * cos(th1), r1 * sin(th1), 0], 0.06, C.blue); g.ball([r2 * cos(th2), r2 * sin(th2), 0], 0.055, C.red);
    g.arrow([r1, 0, 0], [r1, 0.28, 0], C.green, 2.5); g.text([r1 + 0.05, 0.36, 0], "Δv₁", C.green, 11); g.arrow([-r2, 0, 0], [-r2, -0.22, 0], C.green, 2.5); g.text([-r2, -0.32, 0], "Δv₂", C.green, 11); },
  read: P => { const v1 = 29.78, r = P.r, d1 = v1 * (sqrt(2 * r / (1 + r)) - 1), d2 = v1 / sqrt(r) * (1 - sqrt(2 / (1 + r))), T = 0.5 * Math.pow((1 + r) / 2, 1.5); return row(["Δv₁", f2(d1) + " km/s"], ["Δv₂", f2(d2) + " km/s"], ["travel time", f2(T * 12, 1) + " months"], ["lead angle", f2(180 * (1 - 2 * T / Math.pow(r, 1.5)), 0) + "°"]); } });

R({ id: "eqtemp", mod: ["PS", "AP"], lec: { PS: [4, 1] }, icon: "🌡️", title: "Equilibrium temperature", what: "A planet absorbs sunlight on its disc and re-radiates as a black body. A fast rotator shares the heat over the whole sphere; a slow rotator only radiates from the day side.", anim: false,
  params: [{ k: "d", l: "Distance from the Sun", min: 0.3, max: 6, step: 0.05, v: 1, u: "AU" }, { k: "A", l: "Bond albedo A", min: 0, max: 0.9, step: 0.01, v: 0.3 }, { k: "rot", l: "Rotation", opts: [["f", "Fast (whole surface)"], ["s", "Slow (day side only)"]], v: "f" }],
  look: ["Temperature falls only as 1/√d: four times further away is half as hot.", "Albedo matters weakly, through (1 − A)^¼.", "A slow rotator's sub-solar point is √2 hotter than the fast-rotator value, and its night side is cold.", "Earth at A = 0.3 gives 255 K. The real 288 K is the greenhouse effect."],
  eq: ["\\pi R^2 (1-A)\\frac{L}{4\\pi d^2} = 4\\pi R^2 \\sigma T_{eq}^4", "T_{eq} = 279\\,\\text{K}\\,(1-A)^{1/4}\\, d_{AU}^{-1/2}"],
  draw(g, P) { const Te = 279 * Math.pow(1 - P.A, 0.25) / sqrt(P.d), Ts = Te * sqrt(2);
    g.sphere([0, 0, 0], 0.8, (u, v, p) => { const mu = p[0] / 0.8; const T = P.rot === "f" ? Te : mu > 0 ? Ts * Math.pow(mu, 0.25) : 30; return heat(min(1, T / 650)); }, 1, 16);
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) if (i * i + j * j < 6) g.arrow([1.9, i * 0.33, j * 0.33], [1.15, i * 0.33, j * 0.33], C.gold, 1.4, 0.75);
    g.text([2.0, 0, 0.95], "sunlight", C.gold, 11); if (P.rot === "s") { g.text([0.95, 0, 0.5], "sub-solar", C.white, 10); g.text([-1.0, 0, 0.5], "night", C.grey, 10); } },
  read: P => { const Te = 279 * Math.pow(1 - P.A, 0.25) / sqrt(P.d); return row(["T_eq", f2(Te, 0) + " K"], [P.rot === "s" ? "sub-solar" : "whole surface", f2(P.rot === "s" ? Te * sqrt(2) : Te, 0) + " K"], ["flux", f2(1361 / (P.d * P.d), 0) + " W/m²"], ["peak emission", f2(2898 / Te, 1) + " μm"]); } });

R({ id: "comet", mod: ["PS"], lec: { PS: [4, 8] }, icon: "☄️", title: "Comet tails", what: "A comet on an eccentric orbit. The blue ion tail is blown straight back by the solar wind; the gold dust tail is pushed by sunlight and curves, lagging behind along the orbit.", scale: 1.05, view: { yaw: 0.3, pitch: 0.6 },
  params: [{ k: "e", l: "Eccentricity", min: 0.5, max: 0.95, step: 0.01, v: 0.85 }],
  look: ["Both tails point away from the Sun, not behind the comet. Outbound, the tails lead.", "The tails grow near perihelion, where heating is strongest (activity ∝ about 1/r²).", "The ion tail is straight because solar wind (400 km/s) is far faster than the comet.", "Dust grains move slowly, so they trail along the orbit and the tail curves."],
  eq: ["\\beta = \\frac{F_{rad}}{F_{grav}} \\propto \\frac{1}{\\rho s}", "r = \\frac{a(1-e^2)}{1+e\\cos\\theta}"],
  draw(g, P, t) { const a = 1.25, e = P.e, b = a * sqrt(1 - e * e), ox = a * e, el = E => [a * (cos(E) - e) + ox, b * sin(E), 0], M = (t * 0.7) % TAU, E = kepE(M, e), p = el(E), sun = [ox, 0, 0], r = V.len(V.sub(p, sun)), rh = V.norm(V.sub(p, sun));
    const vel = V.norm([-a * sin(E), b * cos(E), 0]); g.ball(sun, 0.1, C.gold); g.line(range(121, i => el(TAU * i / 120)), "rgba(255,255,255,.22)", 1);
    const L = min(1.6, 0.42 / (r * r) + 0.05); for (let i = 1; i <= 34; i++) { const s = L * i / 34, f = 1 - i / 36; g.dot(V.add(p, V.mul(rh, s)), 2.2 * f + 0.8, C.blue, 0.75 * f);
      for (const w of [-1, 0, 1]) g.dot(V.add(V.add(p, V.mul(rh, s * 0.75)), V.add(V.mul(vel, -s * s * 0.55 / max(L, 0.2)), [0, 0, w * s * 0.08])), 2.4 * f + 0.8, C.gold, 0.55 * f); }
    g.ball(p, 0.035, C.white); g.arrow(p, V.add(p, V.mul(vel, 0.3)), C.green, 1.5); g.text([ox, 0, 0.2], "Sun", C.grey, 10); },
  read: (P, t) => { const E = kepE((t * 0.7) % TAU, P.e), r = 1.25 * (1 - P.e * cos(E)); return row(["distance", f2(r) + " (a = 1.25)"], ["perihelion", f2(1.25 * (1 - P.e))], ["speed", f2(sqrt(2 / r - 1 / 1.25)) + " v₀"]); } });

R({ id: "kirkwood", mod: ["PS"], lec: { PS: [4, 2] }, icon: "🪨", title: "Asteroid belt and the Kirkwood gaps", what: "Asteroids between Mars and Jupiter. The bars count asteroids at each orbit size. Orbits whose period is a simple fraction of Jupiter's are empty.", scale: 0.72, view: { yaw: 0, pitch: 0.7 },
  params: [{ k: "J", l: "Jupiter's resonances clear the gaps", bool: true, v: true }],
  look: ["Gaps sit at 4:1, 3:1, 5:2, 7:3 and 2:1 with Jupiter (2.06, 2.50, 2.82, 2.96, 3.28 AU).", "At a resonance the asteroid meets Jupiter at the same place every time, so its eccentricity is pumped up until it leaves.", "The gaps are in semi-major axis. At any instant you cannot see them in a snapshot of positions, because orbits are eccentric.", "Switch the resonances off to see a belt with no gaps."],
  eq: ["a = a_J\\left(\\frac{q}{p}\\right)^{2/3}", "a_J = 5.20\\ \\text{AU}"],
  draw(g, P, t, S) { const k = 0.3, gaps = [[2.065, "4:1"], [2.502, "3:1"], [2.825, "5:2"], [2.958, "7:3"], [3.279, "2:1"]], key = P.J ? 1 : 0;
    if (S.k !== key) { S.k = key; const r = rnd(5); S.a = []; while (S.a.length < 420) { const a = 2.0 + 1.5 * r(), w = exp(-Math.pow((a - 2.7) / 0.55, 2)); if (r() > w) continue; if (P.J && gaps.some(x => abs(a - x[0]) < 0.035)) continue; S.a.push([a, TAU * r(), (r() - 0.5) * 0.12]); } }
    g.ball([0, 0, 0], 0.09, C.gold); g.line(circ(1.52 * k), C.red, 1, 0.5); g.line(circ(5.2 * k), C.orange, 1, 0.5); const tj = t * 0.12; g.ball([5.2 * k * cos(tj), 5.2 * k * sin(tj), 0], 0.09, "#d9a066"); g.text([5.2 * k * cos(tj), 5.2 * k * sin(tj), 0.2], "Jupiter", C.orange, 10);
    for (const q of S.a) { const th = q[1] + tj * Math.pow(5.2 / q[0], 1.5); g.dot([q[0] * k * cos(th), q[0] * k * sin(th), q[2]], 1.6, "#c9c2b0", 0.85); }
    if (P.J) for (const [a, l] of gaps) g.line(circ(a * k), C.red, 1, 0.55, [3, 4]);
    const nb = 30, h = new Array(nb).fill(0); for (const q of S.a) h[min(nb - 1, Math.floor((q[0] - 2) / 1.5 * nb))]++; const X = a => -1.2 + 2.4 * (a - 2) / 1.5, y = 1.9;
    h.forEach((n, i) => { const x0 = X(2 + 1.5 * i / nb), x1 = X(2 + 1.5 * (i + 1) / nb); g.poly([[x0, y, 0], [x1, y, 0], [x1, y, n * 0.028], [x0, y, n * 0.028]], "rgba(96,165,250,.4)", 1, "rgba(96,165,250,.8)"); });
    for (const [a, l] of gaps) g.text([X(a), y, -0.1], l, P.J ? C.red : C.grey, 10); g.text([X(2), y, -0.25], "2.0 AU", C.grey, 9); g.text([X(3.5), y, -0.25], "3.5 AU", C.grey, 9); },
  read: (P, t, S) => row(["asteroids", S.a ? S.a.length : 0], ["3:1 gap", "2.50 AU"], ["2:1 gap", "3.28 AU"], ["Jupiter", "5.20 AU"]) });

R({ id: "crater", mod: ["PS"], lec: { PS: [7, 4] }, icon: "🌑", title: "Impact craters: simple to complex", what: "The shape of an impact crater depends on its size. Small craters are bowls. Above a transition diameter the floor rebounds and the walls slump, giving a flat floor, a central peak and terraces.", anim: false, view: { pitch: 0.6 },
  params: [{ k: "D", l: "Crater diameter", min: 1, max: 200, step: 1, v: 8, u: "km" }, { k: "b", l: "World", opts: [["15", "Moon"], ["7", "Mars"], ["3", "Earth"]], v: "15" }],
  look: ["Simple craters: depth is about 1/5 of the diameter.", "Complex craters are much shallower for their size, with a central peak, then a peak ring at very large sizes.", "The transition diameter scales as 1/g: about 15 km on the Moon, 7 km on Mars, 3 km on Earth.", "Vertical scale is exaggerated 3 times."],
  eq: ["d_{simple} \\approx 0.2\\,D", "D_{tr} \\propto 1/g"],
  draw(g, P) { const Dt = Number(P.b), cx = P.D > Dt, ring = P.D > Dt * 9, x = min(1, max(0, (P.D - Dt) / (Dt * 1.5))), dep = cx ? 0.2 * Math.pow(Dt / P.D, 0.7) : 0.2, ex = 3;
    const h = s => { let z; if (s < 1) { const bowl = -dep * (1 - s * s), flat = -dep * (1 - Math.pow(s, 6)); z = bowl * (1 - x) + flat * x; if (cx) { z += ring ? dep * 0.55 * exp(-Math.pow((s - 0.45) / 0.09, 2)) : dep * 0.75 * x * exp(-Math.pow(s / 0.14, 2)); if (s > 0.62) z += dep * 0.12 * x * (Math.floor((s - 0.62) * 9) % 2 ? 1 : 0.3); } z += 0.05 * Math.pow(s, 8); } else z = 0.05 * Math.pow(s, -3.2); return z * ex; };
    g.surf((s, a) => [1.0 * s * cos(a), 1.0 * s * sin(a), h(s)], 0, 1.7, 30, 0, TAU, 44, (s, a, p) => { const k = 0.55 + 0.9 * (p[2] / ex + dep) / (dep + 0.06); return [150 * k + 40, 140 * k + 36, 125 * k + 34]; }, 1);
    g.text([0, 0, 0.5], cx ? (ring ? "peak ring" : "central peak") : "bowl", C.gold, 11, true); g.seg([-1, 0, 0.42], [1, 0, 0.42], C.white, 1, 0.5, [3, 3]); g.text([0, 0, 0.75], "D = " + P.D + " km", C.white, 11); },
  read: P => { const Dt = Number(P.b), cx = P.D > Dt, d = cx ? 0.2 * P.D * Math.pow(Dt / P.D, 0.7) : 0.2 * P.D; return row(["type", cx ? (P.D > Dt * 9 ? "peak-ring basin" : "complex") : "simple"], ["depth", f2(d, 1) + " km"], ["depth / D", f2(d / P.D, 2)], ["transition", Dt + " km"]); } });

R({ id: "seasons", mod: ["PS"], lec: { PS: [1, 2] }, icon: "🌍", title: "Obliquity and seasons", what: "A planet orbiting with its spin axis tilted. The axis keeps pointing the same way in space, so each hemisphere leans towards the Sun for half the year.",
  params: [{ k: "eps", l: "Obliquity", min: 0, max: 98, step: 1, v: 23, u: "°" }],
  look: ["Seasons come from the tilt, not from the distance to the Sun.", "The sub-solar latitude swings between +ε and −ε over one orbit.", "At 0° there are no seasons. At 98° (Uranus) each pole gets decades of continuous daylight.", "The white ring is the equator; the gold line is the terminator's sunward direction."],
  eq: ["\\sin\\delta = \\sin\\varepsilon\\,\\sin\\lambda", "F_{noon} \\propto \\cos(\\phi - \\delta)"],
  draw(g, P, t, S) { const ep = P.eps * PI / 180, R0 = 1.25, th = t * 0.45, c = [R0 * cos(th), R0 * sin(th), 0], ax = [sin(ep), 0, cos(ep)], sun = V.norm(V.mul(c, -1)), r = 0.3; S.d = Math.asin(V.dot(ax, sun));
    g.ball([0, 0, 0], 0.13, C.gold); g.line(circ(R0), "rgba(255,255,255,.2)", 1);
    g.sphere(c, r, (u, v, p) => { const n = V.norm(V.sub(p, c)), l = max(0, V.dot(n, sun)), lat = V.dot(n, ax); const base = abs(lat) > 0.92 ? [230, 240, 250] : [50, 110, 190]; const k = 0.12 + 0.88 * l; return [base[0] * k, base[1] * k, base[2] * k]; }, 1, 12);
    g.seg(V.add(c, V.mul(ax, -0.5)), V.add(c, V.mul(ax, 0.5)), C.white, 1.6); g.ring(c, ax, r * 1.01, C.white, 1, 0.7); g.arrow(c, V.add(c, V.mul(sun, 0.55)), C.gold, 1.5);
    for (const [a, l] of [[0, "equinox"], [PI / 2, "N winter"], [PI, "equinox"], [3 * PI / 2, "N summer"]]) g.text([1.55 * cos(a), 1.55 * sin(a), 0], l, C.grey, 10); },
  read: (P, t, S) => row(["sub-solar latitude", f2((S.d || 0) * 180 / PI, 1) + "°"], ["obliquity", P.eps + "°"], ["polar day above", f2(90 - abs((S.d || 0) * 180 / PI), 0) + "° latitude"]) });

// ============================================================ ELECTRICITY AND MAGNETISM
R({ id: "potland", mod: ["EM"], lec: { EM: [3] }, icon: "⛰️", title: "Potential landscape of two charges", what: "Electric potential drawn as height. Positive charges make hills, negative charges make wells. A positive test charge rolls downhill: the field is the downhill slope.", anim: false, view: { pitch: 0.7 },
  params: [{ k: "q2", l: "Second charge", opts: [["-1", "−q (dipole)"], ["1", "+q"], ["-3", "−3q"]], v: "-1" }, { k: "d", l: "Separation", min: 0.4, max: 1.8, step: 0.02, v: 1 }, { k: "E", l: "Show field arrows", bool: true, v: true }],
  look: ["Contour rings of equal height are the equipotentials. Field arrows cross them at right angles.", "For the dipole, the mid-plane is at V = 0 even though E is not zero there.", "For two like charges there is a saddle half way: E = 0 there but V is not.", "Steeper slope means stronger field: E = −∇V."],
  eq: ["V = \\frac{1}{4\\pi\\varepsilon_0}\\sum_i \\frac{q_i}{r_i}", "\\mathbf{E} = -\\nabla V"],
  draw(g, P) { const q2 = Number(P.q2), a = P.d / 2, Vf = (x, y) => 0.22 / sqrt((x + a) * (x + a) + y * y + 0.004) + 0.22 * q2 / sqrt((x - a) * (x - a) + y * y + 0.004), cl = v => max(-1.1, min(1.1, v));
    g.surf((x, y) => [x, y, cl(Vf(x, y))], -1.6, 1.6, 34, -1.6, 1.6, 34, (x, y) => div(cl(Vf(x, y)) * 1.1), 0.96);
    if (P.E) for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { const x = i * 0.48, y = j * 0.48, h = 0.02, ex = -(Vf(x + h, y) - Vf(x - h, y)) / (2 * h), ey = -(Vf(x, y + h) - Vf(x, y - h)) / (2 * h), m = Math.hypot(ex, ey); if (m < 0.01 || abs(Vf(x, y)) > 1) continue; const s = 0.2 * min(1, m / 0.5) / m, z = cl(Vf(x, y)) + 0.05; g.arrow([x, y, z], [x + ex * s, y + ey * s, cl(Vf(x + ex * s, y + ey * s)) + 0.05], C.white, 1.3, 0.85); }
    g.text([-a, 0, 1.25], "+q", C.red, 12, true); g.text([a, 0, q2 > 0 ? 1.25 : -1.25], (q2 > 0 ? "+" : "−") + (abs(q2) > 1 ? abs(q2) : "") + "q", q2 > 0 ? C.red : C.blue, 12, true); },
  read: P => { const q2 = Number(P.q2); return row(["V at midpoint", q2 === -1 ? "0" : f2((1 + q2) / (P.d / 2), 2) + " kq"], ["E at midpoint", f2(abs(1 - q2) / Math.pow(P.d / 2, 2), 2) + " kq"], ["E = 0 point", q2 === 1 ? "midpoint" : q2 === -1 ? "nowhere" : "outside, beyond +q"]); } });

R({ id: "solenoid", mod: ["EM"], lec: { EM: [7] }, icon: "🌀", title: "Solenoid and Ampère's law", what: "A coil carrying current. Inside, the field is strong, uniform and along the axis. Outside it is weak. The dashed rectangle is the Amperian loop used to derive B = μ₀nI.",
  params: [{ k: "N", l: "Turns", min: 6, max: 30, step: 1, v: 16 }, { k: "I", l: "Current", min: -5, max: 5, step: 0.1, v: 2, u: "A" }],
  look: ["More turns per metre gives a stronger and more uniform field inside.", "Only the side of the Amperian loop inside the coil contributes to ∮B·dl.", "Reverse the current and the field flips: right-hand grip rule.", "The field does not depend on the coil's radius."],
  eq: ["\\oint \\mathbf{B}\\cdot d\\mathbf{l} = \\mu_0 I_{enc}", "B\\,\\ell = \\mu_0 (n\\ell) I \\Rightarrow B = \\mu_0 n I"],
  draw(g, P, t) { const L = 1.4, r = 0.5, N = P.N, s = Math.sign(P.I) || 0, m = abs(P.I) / 5;
    g.line(range(N * 24 + 1, i => { const u = i / (N * 24); return [-L + 2 * L * u, r * cos(TAU * N * u), r * sin(TAU * N * u)]; }), C.orange, 2);
    for (let k = 0; k < N; k += max(1, Math.round(N / 8))) { const u = (k + ((t * 0.5 * s) % 1 + 1) % 1) / N; if (u > 1) continue; g.dot([-L + 2 * L * u, r * cos(TAU * N * u), r * sin(TAU * N * u)], 3.2, C.gold); }
    if (m > 0.01) { for (const [y, z] of [[0, 0], [0.25, 0], [-0.25, 0], [0, 0.25], [0, -0.25]]) for (let i = -3; i < 3; i++) { const x0 = i * 0.44 + ((t * 0.3 * s) % 0.44); g.arrow([x0, y, z], [x0 + s * 0.3 * (0.4 + 0.6 * m), y, z], C.cyan, 1.8, 0.9); }
      for (const a of [0, PI / 2, PI, 3 * PI / 2]) g.line(range(40, i => { const u = PI * i / 39; return [-s * 1.75 * cos(u), (r + 0.25 + 0.75 * sin(u)) * cos(a), (r + 0.25 + 0.75 * sin(u)) * sin(a)]; }), C.cyan, 1, 0.3 * (N / 30 + 0.3)); }
    const A = [[-0.5, 0, 0.15], [0.5, 0, 0.15], [0.5, 0, 0.95], [-0.5, 0, 0.95], [-0.5, 0, 0.15]]; g.line(A, C.white, 1.3, 0.9, [4, 3]); g.text([0, 0, 1.08], "Amperian loop", C.white, 10); },
  read: P => { const n = P.N / 0.2; return row(["n", f2(n, 0) + " turns/m (20 cm coil)"], ["B inside", f2(4e-7 * PI * n * P.I * 1000, 2) + " mT"], ["B outside", "≈ 0"]); } });

R({ id: "hall", mod: ["EM"], lec: { EM: [6] }, icon: "📟", title: "Hall effect", what: "Current flows along a flat conductor in a magnetic field. The magnetic force pushes the moving carriers to one edge until the sideways electric field they build up balances it.",
  params: [{ k: "q", l: "Charge carriers", opts: [["-1", "Electrons (−)"], ["1", "Holes (+)"]], v: "-1" }, { k: "B", l: "Magnetic field B (up)", min: -1, max: 1, step: 0.05, v: 0.7, u: "T" }, { k: "I", l: "Current (to the right)", min: 0.2, max: 2, step: 0.1, v: 1, u: "A" }],
  look: ["Both kinds of carrier are pushed to the same edge, because both q and v change sign.", "So the sign of the Hall voltage tells you the sign of the carriers.", "Equilibrium: qE_H = qv_dB. The Hall voltage is proportional to B, which is how Hall probes measure fields.", "Fewer carriers per volume means a larger Hall voltage (semiconductors)."],
  eq: ["\\mathbf{F} = q\\,\\mathbf{v}_d \\times \\mathbf{B}", "V_H = \\frac{IB}{nqt}"],
  draw(g, P, t, S) { const q = Number(P.q), Lx = 1.5, Ly = 0.6, h = 0.06, dir = q > 0 ? 1 : -1, side = P.B >= 0 ? -1 : 1, st = min(1, abs(P.B) * 1.2);
    const c = [[-Lx, -Ly], [Lx, -Ly], [Lx, Ly], [-Lx, Ly]]; g.poly(c.map(p => [p[0], p[1], -h]), "rgba(140,150,170,.25)", 1, "rgba(255,255,255,.4)"); g.poly(c.map(p => [p[0], p[1], h]), "rgba(140,150,170,.18)", 1, "rgba(255,255,255,.4)");
    if (!S.p) { const r = rnd(4); S.p = range(40, () => [(r() * 2 - 1) * Lx, (r() * 2 - 1) * Ly * 0.85]); }
    for (const p of S.p) { p[0] += dir * 0.5 * P.I * g.dt; if (p[0] > Lx) p[0] -= 2 * Lx; if (p[0] < -Lx) p[0] += 2 * Lx; const y = p[1] * (1 - 0.35 * st) + side * Ly * 0.3 * st; g.dot([p[0], y, 0], 3, q > 0 ? C.red : C.blue, 0.95); }
    for (let i = -3; i <= 3; i++) { g.text([i * 0.42, side * (Ly + 0.1), 0], q > 0 ? "+" : "−", q > 0 ? C.red : C.blue, 12 + 4 * st, true); g.text([i * 0.42, -side * (Ly + 0.1), 0], q > 0 ? "−" : "+", q > 0 ? C.blue : C.red, 12 + 4 * st, true); }
    for (const x of [-0.9, 0, 0.9]) if (abs(P.B) > 0.02) g.arrow([x, 0.1, P.B > 0 ? -0.6 : 0.6], [x, 0.1, P.B > 0 ? 0.6 : -0.6], C.cyan, 1.8, 0.8); g.text([0.95, 0.1, 0.75], "B", C.cyan, 12, true);
    g.arrow([-Lx - 0.35, 0, 0], [-Lx - 0.02, 0, 0], C.gold, 2.5); g.text([-Lx - 0.2, 0, 0.14], "I", C.gold, 12, true);
    if (st > 0.03) { g.arrow([0, side * q * -Ly * 0.75 * -1, 0.2], [0, side * q * Ly * 0.75 * -1, 0.2], C.green, 2); g.text([0.16, 0, 0.3], "E_H", C.green, 11); } },
  read: P => { const n = P.q === "-1" ? 8.5e28 : 1e22, VH = P.I * abs(P.B) / (n * 1.6e-19 * 1e-4); return row(["carriers pile up on", (P.B >= 0 ? "near" : "far") + " edge"], ["V_H", VH < 1e-3 ? f2(VH * 1e6, 2) + " μV (copper)" : f2(VH * 1e3, 1) + " mV (semiconductor)"], ["sign of V_H", (Number(P.q) * P.B >= 0 ? "+" : "−")]); } });

R({ id: "lenz", mod: ["EM"], lec: { EM: [8] }, icon: "🧲", title: "Lenz's law: magnet through a ring", what: "A bar magnet passes through a conducting ring. The changing flux drives a current whose own field opposes the change: it repels the magnet coming in and attracts it going out.",
  params: [{ k: "v", l: "Magnet speed", min: 0.3, max: 2, step: 0.05, v: 1 }, { k: "N", l: "North pole leads", bool: true, v: true }],
  look: ["The current reverses as the magnet passes through the middle, where the flux is at its peak and not changing.", "Faster magnet: bigger emf (it scales with speed), same total flux change.", "Flip the magnet and every current direction flips.", "The gold arrow on the axis is the ring's own induced field: it always opposes the change in flux."],
  eq: ["\\mathcal{E} = -\\frac{d\\Phi_B}{dt}", "\\Phi \\propto \\frac{a^2}{(a^2+z^2)^{3/2}}"],
  draw(g, P, t, S) { const a = 0.6, per = 3.2 / P.v + 0.6, u = (t % per), z = 1.6 - min(3.2, u * P.v), s = P.N ? 1 : -1, phi = x => s * a * a * a / Math.pow(a * a + x * x, 1.5), moving = u * P.v < 3.2;
    const emf = moving ? -s * 3 * a * a * a * z * P.v / Math.pow(a * a + z * z, 2.5) * -1 * -1 : 0; S.e = emf; S.f = phi(z);
    g.line(circ(a), C.orange, 3); const dirn = Math.sign(emf), m = min(1, abs(emf) / 1.6);
    if (m > 0.03) { for (let k = 0; k < 6; k++) { const th = TAU * k / 6 + dirn * t * 2; g.arrow([a * cos(th), a * sin(th), 0], [a * cos(th + dirn * 0.35), a * sin(th + dirn * 0.35), 0], C.gold, 1.5 + 2 * m); } g.arrow([0, 0, 0], [0, 0, dirn * 0.5 * m], C.gold, 2.5, 0.9); }
    const w = 0.11, hN = 0.3, box = (z0, z1, col) => { for (const sx of [-1, 1]) { g.poly([[sx * w, -w, z0], [sx * w, w, z0], [sx * w, w, z1], [sx * w, -w, z1]], col, 0.95, "rgba(0,0,0,.3)"); g.poly([[-w, sx * w, z0], [w, sx * w, z0], [w, sx * w, z1], [-w, sx * w, z1]], col, 0.95, "rgba(0,0,0,.3)"); } };
    box(z - s * hN, z, C.red); box(z, z + s * hN, C.blue); g.text([0.3, 0, z - s * hN * 0.5], "N", C.red, 11, true); g.text([0.3, 0, z + s * hN * 0.5], "S", C.blue, 11, true); g.arrow([-0.35, 0, z + 0.15], [-0.35, 0, z - 0.2], C.white, 1.3, 0.7);
    const X = i => 0.95 + 0.9 * i / 59; g.line(range(60, i => { const zz = 1.6 - 3.2 * i / 59; return [X(i), 0, 0.75 * phi(zz) * s * s * (s > 0 ? 1 : 1)]; }), C.cyan, 1.5); g.line(range(60, i => { const zz = 1.6 - 3.2 * i / 59; return [X(i), 0, -s * 3 * a * a * a * zz / Math.pow(a * a + zz * zz, 2.5) * -0.35 * -1]; }), C.gold, 1.5);
    g.seg([X(0), 0, 0], [X(59), 0, 0], "rgba(255,255,255,.3)", 1); const xi = X(59 * min(1, u * P.v / 3.2)); g.seg([xi, 0, -0.8], [xi, 0, 0.8], C.white, 1, 0.6); g.text([1.4, 0, 0.95], "Φ", C.cyan, 11); g.text([1.6, 0, 0.95], "emf", C.gold, 11); },
  read: (P, t, S) => row(["flux Φ", f2(S.f || 0, 2)], ["emf", f2(S.e || 0, 2)], ["ring's field", !S.e || abs(S.e) < 0.03 ? "none" : "opposes the change"]) });

R({ id: "displace", mod: ["EM"], lec: { EM: [10] }, icon: "🔋", title: "Displacement current in a charging capacitor", what: "Current flows in the wires but no charge crosses the gap. The changing electric field between the plates acts as a current too, and makes the same magnetic field rings.",
  params: [{ k: "r", l: "Radius of the loop you test", min: 0.15, max: 1.4, step: 0.01, v: 0.5 }, { k: "ac", l: "Alternating current", bool: true, v: false }],
  look: ["Inside the plates B grows with r, because the loop encloses more of the changing flux.", "Outside the plates B falls as 1/r, exactly as it does around the wire.", "Without the displacement current, Ampère's law would give two different answers for the same loop.", "The pink arrows between the plates are E; their rate of change is the displacement current."],
  eq: ["\\oint \\mathbf{B}\\cdot d\\mathbf{l} = \\mu_0\\left(I + \\varepsilon_0\\frac{d\\Phi_E}{dt}\\right)", "B(r<R) = \\frac{\\mu_0 I r}{2\\pi R^2}"],
  draw(g, P, t, S) { const Rp = 0.8, gap = 0.35, tau = 1.6, per = 6, u = t % per, I = P.ac ? cos(t * 1.8) : exp(-u / tau), Q = P.ac ? sin(t * 1.8) : 1 - exp(-u / tau); S.I = I;
    g.disc([-gap, 0, 0], [1, 0, 0], Rp, "rgba(251,113,133,.35)", 0.5); g.disc([gap, 0, 0], [1, 0, 0], Rp, "rgba(96,165,250,.35)", 0.5); g.ring([-gap, 0, 0], [1, 0, 0], Rp, C.red, 1.5); g.ring([gap, 0, 0], [1, 0, 0], Rp, C.blue, 1.5);
    g.seg([-1.9, 0, 0], [-gap, 0, 0], C.orange, 3); g.seg([gap, 0, 0], [1.9, 0, 0], C.orange, 3);
    if (abs(I) > 0.03) { const s = Math.sign(I); for (const x0 of [-1.6, -1.0, 1.0, 1.6]) g.arrow([x0 - s * 0.14, 0, 0.09], [x0 + s * 0.14, 0, 0.09], C.gold, 1.5 + 1.5 * abs(I)); }
    for (const [y, z] of [[0, 0], [0.4, 0], [-0.4, 0], [0, 0.4], [0, -0.4], [0.3, 0.3], [-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3]]) if (abs(Q) > 0.03) g.arrow([-gap * Math.sign(Q) * 0.9, y, z], [gap * Math.sign(Q) * 0.9, y, z], "#f472b6", 1 + 1.5 * abs(Q), 0.4 + 0.5 * abs(Q));
    const Bof = r => (r < Rp ? r / (Rp * Rp) : 1 / r) * Rp, b = Bof(P.r) * abs(I); g.ring([0, 0, 0], [1, 0, 0], P.r, C.cyan, 1.5 + 3 * b, 0.95); g.ring([-1.2, 0, 0], [1, 0, 0], P.r, C.cyan, 1 + 2.5 * min(1.6, Rp / P.r) * abs(I), 0.5);
    if (abs(I) > 0.03) { const s = Math.sign(I); for (let k = 0; k < 4; k++) { const a = TAU * k / 4 + s * t; g.arrow([0, P.r * cos(a), P.r * sin(a)], [0, P.r * cos(a + s * 0.3), P.r * sin(a + s * 0.3)], C.cyan, 2); } }
    g.text([0, 0, Rp + 0.15], "changing E", "#f472b6", 10); g.text([-1.3, 0, -0.2], "I", C.gold, 12, true); },
  read: (P, t, S) => { const Rp = 0.8, b = (P.r < Rp ? P.r / (Rp * Rp) : 1 / P.r) * Rp; return row(["current I", f2(S.I || 0, 2) + " I₀"], ["B at loop", f2(b * abs(S.I || 0), 2) + " B(R)"], ["loop is", P.r < Rp ? "inside plates: B ∝ r" : "outside plates: B ∝ 1/r"]); } });

R({ id: "massspec", mod: ["EM"], lec: { EM: [6] }, icon: "⚖️", title: "Velocity selector and mass spectrometer", view: { yaw: 0, pitch: 1.1 }, what: "Ions first cross a region where electric and magnetic forces cancel only for one speed. Then a magnetic field alone bends them into semicircles whose radius depends on mass.",
  params: [{ k: "B", l: "Bending field B", min: 0.4, max: 1.5, step: 0.02, v: 0.8, u: "T" }, { k: "v", l: "Selected speed E/B", min: 0.6, max: 1.6, step: 0.02, v: 1 }],
  look: ["Only ions with v = E/B go straight through the selector, whatever their mass or charge.", "After that, r = mv/qB: heavier isotopes make bigger semicircles and land further along the detector.", "Doubling B halves every radius.", "The landing separation between isotopes is 2Δm·v/qB."],
  eq: ["qE = qvB \\Rightarrow v = \\frac{E}{B}", "r = \\frac{mv}{qB}"],
  draw(g, P, t) { const ms = [[20, C.blue], [21, C.green], [22, C.red]], k = 0.032, y0 = -0.35, g0 = g; g = Object.assign(Object.create(g0), { poly: (pts, ...r) => g0.poly(pts.map(sh), ...r), seg: (a, b, ...r) => g0.seg(sh(a), sh(b), ...r), text: (c, ...r) => g0.text(sh(c), ...r), line: (pts, ...r) => g0.line(pts.map(sh), ...r), ball: (c, ...r) => g0.ball(sh(c), ...r), arrow: (a, b, ...r) => g0.arrow(sh(a), sh(b), ...r) }); function sh(p) { return [p[0] - 1.1, p[1], p[2]]; }
    g.poly([[-0.25, y0 - 0.9, 0], [0.25, y0 - 0.9, 0], [0.25, y0, 0], [-0.25, y0, 0]], "rgba(167,139,250,.15)", 1, "rgba(167,139,250,.6)"); g.text([0.85, y0 - 0.45, 0], "selector E ⟂ B", C.purple, 10);
    g.seg([-0.2, y0, 0], [2.4, y0, 0], C.white, 2.5, 0.8); g.text([2.2, y0 - 0.14, 0], "detector", C.grey, 10);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) g.text([0.3 + i * 0.5, y0 + 0.3 + j * 0.42, 0], "⊙", C.cyan, 10);
    ms.forEach(([m, col], n) => { const r = k * m * P.v / P.B, ph = ((t * 0.5 + n * 0.33) % 1), tot = 0.9 + PI * r, s = ph * tot;
      g.line(range(40, i => { const a = PI * i / 39; return [r - r * cos(a), y0 + r * sin(a), 0]; }), col, 1.3, 0.55);
      const p = s < 0.9 ? [0, y0 - 0.9 + s, 0] : [r - r * cos((s - 0.9) / r), y0 + r * sin((s - 0.9) / r), 0]; g.ball(p, 0.04, col); g.text([2 * r, y0 - 0.14 - 0.12 * n, 0], String(m), col, 11, true); });
    g.arrow([0, y0 - 1.15, 0], [0, y0 - 0.95, 0], C.white, 1.5); },
  read: P => row(["r for ²⁰Ne", f2(0.032 * 20 * P.v / P.B, 2)], ["r for ²²Ne", f2(0.032 * 22 * P.v / P.B, 2)], ["separation 20 to 22", f2(2 * 0.032 * 2 * P.v / P.B, 3)]) });

R({ id: "lcosc", mod: ["EM"], lec: { EM: [9] }, icon: "🔁", title: "LC oscillation: energy sloshing", view: { yaw: 0.25, pitch: 0.15 }, what: "A charged capacitor connected to an inductor. Energy swaps back and forth between the electric field in the capacitor and the magnetic field in the coil, like a mass on a spring.",
  params: [{ k: "R", l: "Resistance (damping)", min: 0, max: 1, step: 0.01, v: 0.08 }, { k: "L", l: "Inductance L", min: 0.3, max: 3, step: 0.05, v: 1, u: "H" }],
  look: ["When the capacitor is fully charged the current is zero: all the energy is electric.", "A quarter period later the capacitor is empty and the current is at its peak: all magnetic.", "Charge and current are 90° out of phase, like position and velocity.", "With resistance the total energy decays as e^(−Rt/L) and the bars shrink."],
  eq: ["\\omega_0 = \\frac{1}{\\sqrt{LC}}", "U = \\frac{q^2}{2C} + \\tfrac12 L i^2", "q = Q e^{-Rt/2L}\\cos\\omega' t"],
  draw(g, P, t, S) { const w0 = 2.4 / sqrt(P.L), gam = P.R / (2 * P.L) * 1.2, per = P.R > 0.01 ? min(40, 5 / gam) : 1e9, u = t % per, wd = sqrt(max(0.01, w0 * w0 - gam * gam)), env = exp(-gam * u), q = env * cos(wd * u), i = -env * sin(wd * u); S.q = q; S.i = i;
    const cx = -0.95; for (const s of [-1, 1]) g.poly([[cx - 0.45, -0.35, s * 0.2], [cx + 0.45, -0.35, s * 0.2], [cx + 0.45, 0.35, s * 0.2], [cx - 0.45, 0.35, s * 0.2]], s * q > 0 ? "rgba(251,113,133,.5)" : "rgba(96,165,250,.5)", 0.3 + 0.6 * abs(q), "rgba(255,255,255,.5)");
    if (abs(q) > 0.04) for (const x of [-0.3, 0, 0.3]) for (const y of [-0.2, 0.2]) g.arrow([cx + x, y, 0.17 * Math.sign(q)], [cx + x, y, -0.17 * Math.sign(q)], "#f472b6", 1 + 2 * abs(q));
    const lx = 0.95; g.line(range(200, k => { const a = k / 199; return [lx + 0.3 * cos(TAU * 8 * a), 0.3 * sin(TAU * 8 * a), -0.45 + 0.9 * a]; }), C.orange, 2);
    if (abs(i) > 0.04) g.arrow([lx, 0, -0.5 * i], [lx, 0, 0.5 * i], C.cyan, 2 + 3 * abs(i));
    g.line([[cx, 0, 0.2], [cx, 0, 0.9], [lx, 0, 0.9], [lx, 0, 0.45]], C.grey, 1.5); g.line([[cx, 0, -0.2], [cx, 0, -0.9], [lx, 0, -0.9], [lx, 0, -0.45]], C.grey, 1.5);
    if (abs(i) > 0.04) { const s = Math.sign(i); g.arrow([-0.2 * s, 0, 0.9], [0.2 * s, 0, 0.9], C.gold, 1.5 + 2 * abs(i)); }
    const bar = (x, v, col, l) => { g.poly([[x - 0.09, 0, -0.7], [x + 0.09, 0, -0.7], [x + 0.09, 0, -0.7 + 1.35 * v], [x - 0.09, 0, -0.7 + 1.35 * v]], col, 0.8); g.text([x, 0, -0.8], l, col, 10); }; bar(-0.22, q * q, "#f472b6", "U_E"); bar(0.05, i * i, C.cyan, "U_B"); bar(0.32, q * q + i * i, C.white, "total");
    g.text([cx, 0, 0.42], "C", C.white, 11); g.text([lx + 0.45, 0, 0], "L", C.white, 11); },
  read: (P, t, S) => row(["charge q", f2(S.q || 0, 2) + " Q"], ["current i", f2(S.i || 0, 2) + " ωQ"], ["f₀", f2(2.4 / sqrt(P.L) / TAU, 2) + " Hz"], ["Q factor", P.R > 0.01 ? f2(2.4 / sqrt(P.L) * P.L / (P.R * 1.2), 1) : "∞"]) });
