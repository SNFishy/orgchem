// Planetary Science and Electricity & Magnetism models.  R(model) registers one; H = helpers. z is up.
const { V, hsl, heat, range, C } = H, PI = Math.PI, TAU = 2 * Math.PI, cos = Math.cos, sin = Math.sin, sqrt = Math.sqrt, abs = Math.abs;
const fib = n => range(n, i => { const z = 1 - 2 * (i + 0.5) / n, r = sqrt(1 - z * z), a = i * 2.399963; return [r * cos(a), r * sin(a), z]; });
const f2 = (x, n = 2) => Number(x).toFixed(n);
const rnd = s => { let x = s || 1; return () => { x = (x * 16807) % 2147483647; return x / 2147483647; }; };
const row = (...kv) => kv.map(([k, v]) => `<span>${k} <b>${v}</b></span>`).join("");

// ============================================================ PLANETARY SCIENCE
const kepE = (M, e) => { let E = M; for (let i = 0; i < 8; i++) E -= (E - e * sin(E) - M) / (1 - e * cos(E)); return E; };
R({ id: "kepler", mod: ["PS", "PAC", "AP"], lec: { PS: [2] }, icon: "🪐", title: "Kepler's laws", what: "A planet on an ellipse with the Sun at one focus. It moves fastest at perihelion and slowest at aphelion.",
  params: [{ k: "a", l: "Semi-major axis a", min: 0.6, max: 1.3, step: 0.05, v: 1, u: "AU" }, { k: "e", l: "Eccentricity e", min: 0, max: 0.85, step: 0.01, v: 0.5 }, { k: "ar", l: "Show equal areas", bool: true, v: true }],
  look: ["The two shaded wedges are swept in the same time, so they have the same area (second law).", "Raise e: the speed difference between perihelion and aphelion grows.", "Change a: the period follows $T^2 \\propto a^3$, whatever e is."],
  eq: ["r = \\frac{a(1-e^2)}{1+e\\cos\\nu}", "v^2 = GM\\left(\\frac{2}{r}-\\frac{1}{a}\\right)", "T^2 = \\frac{4\\pi^2}{GM}a^3"], view: { yaw: 0.3, pitch: 0.9 },
  draw(g, P, t, S) { const a = P.a, e = P.e, b = a * sqrt(1 - e * e), n = 1.6 * Math.pow(a, -1.5), pos = M => { const E = kepE(M, e); return [a * (cos(E) - e), b * sin(E), 0]; };
    g.grid(1.8, 6, 0); g.line(range(121, i => pos(TAU * i / 120)), C.blue, 2); g.ball([0, 0, 0], 0.11, C.gold); g.text([0, 0, 0.2], "Sun (focus)", C.gold, 11); g.dot([-2 * a * e, 0, 0], 3, C.grey); g.text([-2 * a * e, 0, 0.12], "empty focus", C.grey, 10);
    if (P.ar) for (const [M0, col] of [[0, "rgba(251,113,133,.45)"], [PI, "rgba(52,211,153,.45)"]]) g.poly([[0, 0, 0]].concat(range(17, i => pos(M0 - 0.3 + 0.6 * i / 16))), col, 1);
    const M = (n * t) % TAU, p = pos(M), r = V.len(p), v = sqrt(2 / r - 1 / a), p2 = pos(M + 0.01), d = V.norm(V.sub(p2, p)); S.r = r; S.v = v;
    g.seg([0, 0, 0], p, "rgba(255,255,255,.4)", 1, 1, [4, 4]); g.ball(p, 0.06, C.cyan); g.arrow(p, V.add(p, V.mul(d, 0.28 * v)), C.green, 2.5); g.text([a * (1 - e) + 0.12, 0, 0.1], "perihelion", C.red, 10); g.text([-a * (1 + e) - 0.12, 0, 0.1], "aphelion", C.green, 10); },
  read: (P, t, S) => row(["r", f2(S.r) + " AU"], ["speed", f2(29.8 * S.v, 1) + " km/s"], ["period", f2(Math.pow(P.a, 1.5)) + " yr"], ["perihelion", f2(P.a * (1 - P.e)) + " AU"], ["aphelion", f2(P.a * (1 + P.e)) + " AU"]) });

R({ id: "orbel", mod: ["PS", "PAC"], lec: { PS: [2] }, icon: "🧭", title: "Orbital elements in 3D", what: "The three angles that fix an orbit's orientation: inclination i, longitude of ascending node Ω and argument of periapsis ω.",
  params: [{ k: "i", l: "Inclination i", min: 0, max: 180, step: 1, v: 35, u: "°" }, { k: "O", l: "Ascending node Ω", min: 0, max: 360, step: 1, v: 40, u: "°" }, { k: "w", l: "Argument of periapsis ω", min: 0, max: 360, step: 1, v: 60, u: "°" }, { k: "e", l: "Eccentricity e", min: 0, max: 0.8, step: 0.01, v: 0.45 }],
  look: ["The grey grid is the reference plane (the ecliptic). The orbit crosses it along the line of nodes.", "i > 90° makes the orbit retrograde.", "Ω turns the line of nodes; ω turns the ellipse inside its own plane."],
  draw(g, P, t) { const i = P.i * PI / 180, O = P.O * PI / 180, w = P.w * PI / 180, e = P.e, a = 1, b = sqrt(1 - e * e);
    const T = p => { let x = p[0] * cos(w) - p[1] * sin(w), y = p[0] * sin(w) + p[1] * cos(w), z = 0; const y2 = y * cos(i), z2 = y * sin(i); return [x * cos(O) - y2 * sin(O), x * sin(O) + y2 * cos(O), z2]; };
    const pos = M => { const E = kepE(M, e); return T([a * (cos(E) - e), b * sin(E), 0]); };
    g.grid(1.7, 6, 0); g.disc([0, 0, 0], [0, 0, 1], 1.7, "rgba(96,165,250,.06)", 1); g.arrow([0, 0, 0], [1.7, 0, 0], C.grey, 1.2); g.text([1.85, 0, 0], "♈ reference", C.grey, 10);
    const orb = range(121, k => pos(TAU * k / 120)); g.poly(orb, "rgba(245,197,66,.10)", 1); g.line(orb, C.gold, 2);
    const nd = [cos(O), sin(O), 0]; g.seg(V.mul(nd, -1.6), V.mul(nd, 1.6), C.cyan, 1.2, 1, [5, 4]); g.text(V.mul(nd, 1.72), "ascending node ☊", C.cyan, 10);
    g.line(range(25, k => [0.5 * cos(O * k / 24), 0.5 * sin(O * k / 24), 0]), C.cyan, 1.5); g.text([0.62 * cos(O / 2), 0.62 * sin(O / 2), 0], "Ω", C.cyan, 12, true);
    const peri = T([a * (1 - e), 0, 0]); g.seg([0, 0, 0], peri, C.red, 1.5); g.dot(peri, 4, C.red); g.text(V.mul(peri, 1.25), "periapsis", C.red, 10);
    const hN = V.norm(V.cross(pos(0), pos(0.5))); g.arrow([0, 0, 0], V.mul(hN, 0.9), C.purple, 2); g.text(V.mul(hN, 1.02), "h", C.purple, 12, true); g.arrow([0, 0, 0], [0, 0, 0.9], C.dim, 1.2); g.text([0, 0, 1.0], "i = " + P.i + "°", C.white, 10);
    g.ball([0, 0, 0], 0.09, C.gold); g.ball(pos(1.4 * t % TAU), 0.05, C.blue); },
  read: P => row(["orbit", P.i > 90 ? "retrograde" : P.i === 0 ? "in the reference plane" : "prograde"], ["perihelion", f2(1 - P.e) + " a"]) });

R({ id: "tides", mod: ["PS"], lec: { PS: [2, 5] }, icon: "🌊", title: "Tides and the Roche limit", what: "Tidal force is the difference in gravity across a body. Bring the moon closer and it stretches; inside the Roche limit it is pulled apart.",
  params: [{ k: "d", l: "Distance", min: 1.4, max: 6, step: 0.05, v: 4.2, u: "planet radii" }, { k: "rho", l: "Density ratio ρ_planet / ρ_moon", min: 0.3, max: 3, step: 0.1, v: 1 }],
  look: ["Arrows on the moon are the tidal (differential) force: outward along the planet line, inward at the sides.", "Stretching grows as $1/d^3$, so it shoots up near the planet.", "Inside the dashed Roche sphere a fluid moon held only by its own gravity breaks into a ring."],
  eq: ["a_{\\text{tide}} \\approx \\frac{2GMr}{d^3}", "d_{\\text{Roche}} \\approx 2.44\\,R_p\\left(\\frac{\\rho_p}{\\rho_m}\\right)^{1/3}"], view: { yaw: 0.5, pitch: 0.6 },
  draw(g, P, t, S) { const Rp = 0.32, dR = 2.44 * Math.cbrt(P.rho), d = P.d, D = d * Rp, th = 0.5 * t, ux = [cos(th), sin(th), 0], uy = [-sin(th), cos(th), 0]; S.dR = dR;
    const bul = Math.min(0.25, 0.9 / (d * d * d)); g.sphere([0, 0, 0], Rp, (u, v) => [96, 165, 250], 1, 10);
    g.surf((u, v) => { const n = [sin(u) * cos(v), sin(u) * sin(v), cos(u)], k = Rp * 1.04 * (1 + bul * (1.5 * Math.pow(V.dot(n, ux), 2) - 0.5)); return V.mul(n, k); }, 0, PI, 10, 0, TAU, 20, () => "rgba(34,211,238,.25)", 1, "rgba(34,211,238,.35)");
    g.ring([0, 0, 0], [0, 0, 1], dR * Rp, C.red, 1.5, 1, 72, [6, 5]); g.text([0, -dR * Rp - 0.1, 0], "Roche limit", C.red, 10); g.ring([0, 0, 0], [0, 0, 1], D, C.dim, 1);
    const c = V.mul(ux, D), rm = 0.11;
    if (d >= dR) { const s = 1 + Math.min(1.3, 1.1 * Math.pow(dR / d, 3)), q = 1 / sqrt(s); g.surf((u, v) => { const n = [sin(u) * cos(v), sin(u) * sin(v), cos(u)]; return V.add(c, V.add(V.add(V.mul(ux, rm * s * n[0]), V.mul(uy, rm * q * n[1])), [0, 0, rm * q * n[2]])); }, 0, PI, 8, 0, TAU, 14, () => [200, 200, 210]);
      const k = 0.16 * Math.min(2.2, 30 / (d * d * d) + 0.4); for (const sg of [1, -1]) { const p = V.add(c, V.mul(ux, sg * rm * s)); g.arrow(p, V.add(p, V.mul(ux, sg * k)), C.gold, 2); const q2 = V.add(c, V.mul(uy, sg * rm * q)); g.arrow(V.add(q2, V.mul(uy, sg * k * 0.5)), q2, C.orange, 1.5); const q3 = V.add(c, [0, 0, sg * rm * q]); g.arrow(V.add(q3, [0, 0, sg * k * 0.5]), q3, C.orange, 1.5); } }
    else { const r = rnd(7); for (let i = 0; i < 260; i++) { const rr = D * (0.93 + 0.14 * r()), sp = Math.min(TAU, (t * 0.5 + 0.3) * 1.2), a = th + (r() - 0.5) * sp + 0.9 * t * (Math.pow(D / rr, 1.5) - 1); g.dot([rr * cos(a), rr * sin(a), (r() - 0.5) * 0.02], 1.6, "#d7d7e0", 0.9); } } },
  read: (P, t, S) => row(["distance", f2(P.d) + " R"], ["Roche limit", f2(S.dR) + " R"], ["tidal stretch", f2(Math.pow(4.2 / P.d, 3), 1) + "× (vs 4.2 R)"], ["state", P.d >= S.dR ? "holds together" : "broken into a ring"]) });

R({ id: "lagrange", mod: ["PS", "AP"], lec: { PS: [2, 4] }, icon: "⛰️", title: "Lagrange points and the Hill sphere", what: "The effective potential in the frame that rotates with two orbiting bodies. The five flat spots are the Lagrange points.",
  params: [{ k: "mu", l: "Mass ratio m₂ / (m₁+m₂)", min: 0.01, max: 0.5, step: 0.01, v: 0.1 }], anim: false,
  look: ["L1, L2, L3 are saddles on the line through the bodies (unstable).", "L4 and L5 sit at the tops of hills 60° ahead of and behind m₂. Coriolis force makes them stable when m₂ is small (Trojan asteroids).", "The dip around m₂ out to L1/L2 is its Hill sphere: where its gravity wins."],
  eq: ["\\Phi_{\\text{eff}} = -\\frac{GM_1}{r_1}-\\frac{GM_2}{r_2}-\\tfrac12\\Omega^2 r^2", "R_H \\approx a\\left(\\frac{m_2}{3M_1}\\right)^{1/3}"], view: { yaw: 0.4, pitch: 0.75 }, scale: 0.72,
  draw(g, P) { const mu = P.mu, phi = (x, y) => -(1 - mu) / Math.hypot(x + mu, y, 0.05) - mu / Math.hypot(x - 1 + mu, y, 0.05) - 0.5 * (x * x + y * y), zf = (x, y) => (Math.max(-3.4, phi(x, y)) + 1.5) * 0.42 + 0.45;
    g.surf((u, v) => [u, v, zf(u, v)], -1.6, 1.6, 34, -1.6, 1.6, 34, (u, v) => heat((Math.max(-3.4, phi(u, v)) + 3.4) / 2.0), 0.95, "rgba(0,0,0,.25)");
    const dx = x => (phi(x + 1e-4, 0) - phi(x - 1e-4, 0)) / 2e-4; const Ls = []; for (let x = -1.55; x < 1.55; x += 0.005) { if (abs(x + mu) < 0.08 || abs(x - 1 + mu) < 0.05) continue; if (dx(x) * dx(x + 0.005) < 0) Ls.push([x + 0.0025, 0]); }
    Ls.sort((a, b) => a[0] - b[0]); const names = Ls.length === 3 ? ["L3", "L1", "L2"] : Ls.map((_, i) => "L?"); Ls.forEach((p, i) => { p.n = names[i]; }); const L45 = [[0.5 - mu, sqrt(3) / 2], [0.5 - mu, -sqrt(3) / 2]]; L45[0].n = "L4"; L45[1].n = "L5";
    for (const p of Ls.concat(L45)) { const z = zf(p[0], p[1]); g.dot([p[0], p[1], z + 0.02], 4.5, "#fff"); g.text([p[0], p[1], z + 0.14], p.n, "#fff", 12, true); }
    g.text([-mu, 0, zf(-mu, 0.12) + 0.3], "m₁", C.gold, 12, true); g.text([1 - mu, 0, zf(1 - mu, 0.3) + 0.2], "m₂", C.cyan, 12, true); },
  read: P => row(["Hill radius", f2(Math.cbrt(P.mu / (3 * (1 - P.mu)))) + " a"], ["L4, L5 stable", P.mu < 0.0385 ? "yes (m₂ small enough)" : "no (needs m₂/M < 0.0385)"]) });

R({ id: "disc", mod: ["PS", "AP"], lec: { PS: [3] }, icon: "💫", title: "Protoplanetary disc and the snow line", what: "Dust and gas orbiting a young star. Beyond the snow line it is cold enough for water ice to condense, so there is far more solid material to build planets.",
  params: [{ k: "L", l: "Star luminosity", min: 0.2, max: 5, step: 0.1, v: 1, u: "L☉" }],
  look: ["Inside the snow line: only rock and metal grains (orange). Outside: rock plus ice (blue).", "A brighter star pushes the snow line outwards as $\\sqrt{L}$.", "Inner material orbits faster (Kepler), so the disc shears."],
  eq: ["T(r) \\approx 280\\,\\text{K}\\left(\\frac{L}{L_\\odot}\\right)^{1/4}\\left(\\frac{r}{1\\,\\text{AU}}\\right)^{-1/2}"], view: { yaw: 0.4, pitch: 0.5 },
  draw(g, P, t, S) { const sc = 0.16, rs = 2.71 * sqrt(P.L); S.rs = rs; if (!S.p) { const r = rnd(3); S.p = range(520, () => { const a = 0.4 + 9.6 * Math.pow(r(), 0.8); return [a, r() * TAU, (r() - 0.5) * 0.06 * a]; }); }
    g.ball([0, 0, 0], 0.07 + 0.015 * P.L, C.gold); for (const [a, ph, z] of S.p) { const th = ph + 2.2 * t * Math.pow(a, -1.5); g.dot([a * sc * cos(th), a * sc * sin(th), z * sc], a > rs ? 1.8 : 1.4, a > rs ? "#93c5fd" : "#fb923c", 0.9); }
    g.ring([0, 0, 0], [0, 0, 1], rs * sc, C.cyan, 2, 1, 72, [6, 4]); g.text([0, -rs * sc - 0.08, 0.05], "snow line", C.cyan, 11, true);
    for (const [a, n, c, r] of [[0.39, "", "#b0b0b0", 0.012], [0.72, "", "#e8c27a", 0.02], [1, "Earth", "#60a5fa", 0.022], [1.52, "", "#f87171", 0.016], [5.2, "Jupiter", "#e0b080", 0.06], [9.5, "Saturn", "#e8d9a0", 0.05]]) { const th = 2.2 * t * Math.pow(a, -1.5) + a; const p = [a * sc * cos(th), a * sc * sin(th), 0]; g.ring([0, 0, 0], [0, 0, 1], a * sc, "rgba(255,255,255,.12)", 1); g.ball(p, r, c); if (n) g.text([p[0], p[1], 0.11], n, C.white, 10); } },
  read: (P, t, S) => row(["snow line (170 K)", f2(S.rs) + " AU"], ["T at 1 AU", Math.round(280 * Math.pow(P.L, 0.25)) + " K"], ["T at 5.2 AU", Math.round(280 * Math.pow(P.L, 0.25) / sqrt(5.2)) + " K"]) });

R({ id: "rings", mod: ["PS"], lec: { PS: [5] }, icon: "💍", title: "Planetary rings, gaps and resonances", what: "Ring particles orbit inside the Roche limit. A moon outside clears a gap where particles orbit exactly twice per moon orbit (a 2:1 resonance).",
  params: [{ k: "am", l: "Moon orbit radius", min: 2.6, max: 4, step: 0.05, v: 3.1, u: "R" }, { k: "res", l: "Resonance", opts: [["2", "2:1"], ["3", "3:1"], ["1.5", "3:2"]], v: "2", reset: false }],
  look: ["Inner particles lap outer ones: rings are not a solid disc.", "The gap moves when the moon moves, because the resonance radius is $a_{moon}\\,(p/q)^{-2/3}$.", "Saturn's Cassini Division is the 2:1 resonance with Mimas."],
  eq: ["T^2 \\propto a^3 \\;\\Rightarrow\\; a_{\\text{res}} = a_m\\left(\\frac{q}{p}\\right)^{2/3}"], view: { yaw: 0.5, pitch: 0.42 },
  draw(g, P, t, S) { const Rp = 0.36, k = Number(P.res), ar = P.am * Math.pow(k, -2 / 3); S.ar = ar; if (!S.p) { const r = rnd(11); S.p = range(900, () => [1.25 + 1.15 * r(), r() * TAU, r()]); }
    g.sphere([0, 0, 0], Rp, (u, v) => { const b = 0.5 + 0.5 * sin(u * 14); return [222 - 30 * b, 190 - 30 * b, 140 - 20 * b]; }, 1, 14);
    for (const [a, ph, c] of S.p) { if (abs(a - ar) < 0.045) continue; const th = ph + 3 * t * Math.pow(a, -1.5), s = 150 + 90 * c; g.dot([a * Rp * cos(th), a * Rp * sin(th), 0], 1.3, `rgb(${s + 15},${s},${s - 20})`, 0.9); }
    g.ring([0, 0, 0], [0, 0, 1], 2.44 * Rp, C.red, 1.2, 1, 72, [5, 5]); g.text([0, -2.44 * Rp - 0.07, 0], "Roche limit", C.red, 10); g.ring([0, 0, 0], [0, 0, 1], P.am * Rp, C.dim, 1);
    const th = 3 * t * Math.pow(P.am, -1.5); g.ball([P.am * Rp * cos(th), P.am * Rp * sin(th), 0], 0.035, C.white); g.text([ar * Rp * 0.72, ar * Rp * 0.72, 0.1], "gap", C.cyan, 10, true); },
  read: (P, t, S) => row(["gap at", f2(S.ar) + " R"], ["moon at", f2(P.am) + " R"], ["period ratio", P.res === "1.5" ? "3:2" : P.res + ":1"]) });

const BODIES = { Earth: [[0.19, "#fde68a", "solid inner core (Fe, Ni)"], [0.55, "#fb923c", "liquid outer core (Fe)"], [0.99, "#b45309", "silicate mantle"], [1, "#60a5fa", "crust"]], Mercury: [[0.83, "#fb923c", "huge iron core"], [0.98, "#a16207", "thin mantle"], [1, "#9ca3af", "crust"]], Mars: [[0.54, "#fb923c", "liquid Fe-S core"], [0.98, "#b45309", "silicate mantle"], [1, "#f87171", "crust"]], Moon: [[0.2, "#fb923c", "small iron core"], [0.97, "#78716c", "mantle"], [1, "#d4d4d8", "crust"]],
  Europa: [[0.35, "#fb923c", "metal core"], [0.92, "#a16207", "rocky mantle"], [0.985, "#3b82f6", "liquid water ocean"], [1, "#e0f2fe", "ice shell"]], Jupiter: [[0.15, "#a8a29e", "dense core (rock, ice; may be diffuse)"], [0.78, "#94a3b8", "metallic hydrogen"], [1, "#e0b080", "molecular H₂ and He"]], Saturn: [[0.2, "#a8a29e", "dense core"], [0.5, "#94a3b8", "metallic hydrogen"], [1, "#e8d9a0", "molecular H₂ and He"]], Neptune: [[0.2, "#a8a29e", "rocky core"], [0.8, "#38bdf8", "hot 'ices': water, ammonia, methane"], [1, "#6366f1", "H₂, He, methane envelope"]] };
R({ id: "interior", mod: ["PS"], lec: { PS: [6] }, icon: "🌍", title: "Planetary interiors (cutaway)", what: "Layer structure of terrestrial planets, an icy moon and the giant planets. Radii are approximate fractions of the body's radius.", anim: false,
  params: [{ k: "b", l: "Body", opts: Object.keys(BODIES).map(k => [k, k]), v: "Earth" }],
  look: ["Mercury's core is over 80% of its radius; the Moon's is about 20%.", "Gas giants have no surface: hydrogen goes from molecular gas to a metallic fluid under pressure, which drives their magnetic fields.", "Ice giants are mostly a hot, dense water-ammonia-methane fluid, not hydrogen."], view: { yaw: 3.93, pitch: 0.3 },
  draw(g, P) { const Ls = BODIES[P.b], R0 = 1.15, out = Ls[Ls.length - 1][1], hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
    g.surf((u, v) => [R0 * sin(u) * cos(v), R0 * sin(u) * sin(v), R0 * cos(u)], 0, PI, 16, PI / 2, TAU, 30, () => hex(out));
    let r0 = 0; Ls.forEach(([f, col, name], i) => { const r1 = f * R0, c = hex(col);
      for (const pl of [0, 1]) for (let k = 0; k < 18; k++) { const a0 = PI * k / 18, a1 = PI * (k + 1) / 18, pt = (r, a) => pl ? [0, r * sin(a), r * cos(a)] : [r * sin(a), 0, r * cos(a)]; g.poly([pt(r0, a0), pt(r1, a0), pt(r1, a1), pt(r0, a1)], `rgb(${c.map(x => Math.round(x * (pl ? 0.82 : 1))).join(",")})`, 1, "rgba(0,0,0,.15)"); }
      const rm = (r0 + r1) / 2, ang = 0.4 + i * 0.4; g.seg([rm * sin(ang), 0, rm * cos(ang)], [1.45 * sin(ang), 0, 1.45 * cos(ang)], "rgba(255,255,255,.5)", 1); g.text([1.62 * sin(ang), 0, 1.5 * cos(ang) + 0.05], name, "#fff", 11); r0 = r1; }); },
  read: P => { let r0 = 0; return BODIES[P.b].map(([f, c, n]) => { const s = `<span><i style="background:${c}"></i>${n.split(" (")[0]} <b>${Math.round(r0 * 100)}–${Math.round(f * 100)}% R</b></span>`; r0 = f; return s; }).join(""); } });

R({ id: "volcano", mod: ["PS"], lec: { PS: [7] }, icon: "🌋", title: "Volcano shapes and lava viscosity", what: "Runny, low-silica (basaltic) lava spreads into a wide shield. Sticky, high-silica lava piles up into a steep cone.", anim: false,
  params: [{ k: "v", l: "Lava viscosity / silica content", min: 0, max: 1, step: 0.01, v: 0.5 }, { k: "g", l: "Surface gravity", min: 0.1, max: 1.5, step: 0.01, v: 1, u: "g" }],
  look: ["Low viscosity: slopes of a few degrees (Mauna Loa, Olympus Mons).", "High viscosity: slopes near 30° (Mt Fuji) and explosive eruptions, because gas cannot escape.", "Lower gravity lets a volcano grow much taller before the crust gives way: Olympus Mons is about 22 km high."], view: { yaw: 0.5, pitch: 0.28 },
  draw(g, P, t, S) { const v = P.v, Hh = (0.16 + 0.75 * v) * Math.min(1.9, Math.pow(1 / P.g, 0.5)), w = 1.25 - 0.85 * v, h = r => Hh * ((1 - v) * Math.exp(-r * r / (w * w)) + v * Math.exp(-r / (w * 0.42))) * (r < 0.09 ? 0.9 + r : 1); S.sl = Math.atan(abs(h(w * 0.5) - h(w * 0.5 + 0.01)) / 0.01) * 180 / PI;
    g.surf((u, a) => [u * cos(a), u * sin(a), h(u) - 0.3], 0, 1.6, 22, 0, TAU, 36, (u) => { const z = h(u) / Hh; return u < 0.1 ? [255, 120, 40] : [110 + 90 * z, 85 + 40 * z, 60 + 20 * z]; }, 1, "rgba(0,0,0,.18)"); },
  read: (P, t, S) => row(["flank slope", f2(S.sl, 0) + "°"], ["type", P.v < 0.4 ? "shield volcano" : P.v < 0.7 ? "composite cone" : "stratovolcano / dome"], ["lava", P.v < 0.4 ? "basaltic, runny" : "andesitic to rhyolitic, sticky"]) });

R({ id: "parker", mod: ["PS"], lec: { PS: [8] }, icon: "🌀", title: "Solar wind and the Parker spiral", what: "The wind flows straight out, but the Sun rotates underneath it, so the magnetic field frozen into the plasma is wound into a spiral.",
  params: [{ k: "v", l: "Wind speed", min: 250, max: 800, step: 10, v: 400, u: "km/s" }],
  look: ["Each blob moves radially. The field line joins blobs that left the same spot on the Sun.", "Faster wind gives a straighter spiral.", "At Earth the field makes about 45° with the Sun-Earth line for a 400 km/s wind."],
  eq: ["\\tan\\psi = \\frac{\\Omega_\\odot r}{v_{sw}}", "B_r \\propto r^{-2},\\quad B_\\phi \\propto r^{-1}"], view: { yaw: 0.2, pitch: 1.0 },
  draw(g, P, t, S) { const k = 2.7e-6 * 1.496e8 / P.v, rot = 0.5 * t, Rm = 1.7; S.psi = Math.atan(k) * 180 / PI; S.days = 1.496e8 / P.v / 86400;
    g.ball([0, 0, 0], 0.1, C.gold); g.ring([0, 0, 0], [0, 0, 1], 1, C.blue, 1.2, 1, 72, [4, 4]); const ea = 0.08 * t; g.ball([cos(ea), sin(ea), 0], 0.035, C.blue); g.text([cos(ea), sin(ea), 0.1], "Earth, 1 AU", C.blue, 10);
    for (let j = 0; j < 8; j++) { const p0 = rot + j * TAU / 8, col = j % 2 ? C.red : C.cyan; g.line(range(60, i => { const r = 0.1 + (Rm - 0.1) * i / 59; return [r * cos(p0 - k * r), r * sin(p0 - k * r), 0]; }), col, 1.6, 0.9);
      for (let b = 0; b < 5; b++) { const r = ((0.5 * t / k) + b * Rm / 5) % Rm; if (r < 0.1) continue; const ph = p0 - k * r; g.dot([r * cos(ph), r * sin(ph), 0], 2.6, "#fff", 0.9); } }
    g.text([0, 0, 0.2], "Sun rotates", C.gold, 10); },
  read: (P, t, S) => row(["spiral angle at Earth", f2(S.psi, 0) + "°"], ["Sun to Earth", f2(S.days, 1) + " days"]) });

R({ id: "magsph", mod: ["PS"], lec: { PS: [9] }, icon: "🧲", title: "Magnetosphere", what: "A planet's dipole field squeezed by the solar wind on the day side and dragged into a tail on the night side, with a trapped particle bouncing between mirror points.",
  params: [{ k: "p", l: "Solar wind pressure", min: 0.5, max: 10, step: 0.1, v: 2, u: "nPa" }, { k: "L", l: "Trapped particle L-shell", min: 2, max: 6, step: 0.1, v: 3.5, u: "R" }],
  look: ["The magnetopause sits where the wind's ram pressure equals the field's magnetic pressure.", "More pressure pushes it inwards, but only as $P^{-1/6}$.", "The particle spirals along the field, mirrors near the poles where the field is stronger, and slowly drifts round the planet (ring current)."],
  eq: ["\\rho v^2 = \\frac{B^2}{2\\mu_0}", "r_{mp} \\propto \\left(\\frac{B_0^2}{\\mu_0\\rho v^2}\\right)^{1/6}", "r = L\\sin^2\\theta"], view: { yaw: 1.2, pitch: 0.25 },
  draw(g, P, t, S) { const u = 0.13, r0 = 10 * Math.pow(P.p / 2, -1 / 6); S.r0 = r0; g.sphere([0, 0, 0], u, () => [96, 165, 250], 1, 8); g.arrow([0, 0, -0.3], [0, 0, 0.32], C.white, 1.5);
    const mp = (th, f) => f * r0 * u * Math.pow(2 / (1 + cos(th)), 0.58);
    for (const [f, col] of [[1, "rgba(34,211,238,.5)"], [1.3, "rgba(251,113,133,.4)"]]) for (let k = 0; k < 8; k++) { const a = k * PI / 4; g.line(range(40, i => { const th = 2.5 * i / 39, r = mp(th, f); return [r * cos(th), r * sin(th) * cos(a), r * sin(th) * sin(a)]; }), col, 1.2); }
    g.text([mp(0, 1) + 0.02, 0, 0.12], "magnetopause", C.cyan, 10); g.text([mp(0, 1.3) + 0.05, 0, -0.14], "bow shock", C.red, 10);
    for (const Ls of [2, 3, 4.5, 6, 8]) for (let k = 0; k < 6; k++) { const a = k * PI / 3, day = cos(a) > 0.3, night = cos(a) < -0.3, st = night ? 1 + 0.12 * Ls : 1; if (day && Ls > r0 * 0.82) continue;
      g.line(range(41, i => { const th = 0.001 + (PI - 0.002) * i / 40, r = Ls * u * sin(th) * sin(th) * (day ? Math.min(1, r0 * 0.85 / Ls + 0.3) : st); return [r * sin(th) * cos(a), r * sin(th) * sin(a), Ls * u * sin(th) * sin(th) * cos(th)]; }).filter(p => V.len(p) > u * 0.98), "rgba(245,197,66,.55)", 1.1); }
    for (let k = 0; k < 7; k++) { const y = -0.9 + 0.3 * k, x = 1.9 - ((0.5 * t + k * 0.13) % 0.5); g.arrow([x, y, 0.25 * sin(k)], [x - 0.22, y, 0.25 * sin(k)], C.orange, 1.5, 0.8); }
    g.text([1.75, 0, 0.5], "solar wind", C.orange, 11); const lam = 0.75 * sin(2.2 * t), th = PI / 2 - lam, a = PI + 0.25 * t, r = P.L * u * sin(th) * sin(th), gy = 0.02 * sin(40 * t);
    g.ball([(r * sin(th) + gy) * cos(a), (r * sin(th) + gy) * sin(a), r * cos(th)], 0.022, C.green); },
  read: (P, t, S) => row(["magnetopause standoff", f2(S.r0, 1) + " R"], ["bow shock", f2(S.r0 * 1.3, 1) + " R"]) });

R({ id: "atmos", mod: ["PS"], lec: { PS: [10] }, icon: "🌫️", title: "Scale height and Earth's temperature layers", what: "Left: a column of gas whose density falls by e every scale height H = kT/mg. Right: Earth's temperature profile with its layers.", anim: false,
  params: [{ k: "T", l: "Temperature", min: 40, max: 750, step: 5, v: 250, u: "K" }, { k: "m", l: "Mean molecular mass", min: 2, max: 44, step: 1, v: 29, u: "u" }, { k: "g", l: "Gravity", min: 0.5, max: 25, step: 0.1, v: 9.8, u: "m/s²" }],
  look: ["Hotter gas, lighter molecules or weaker gravity all stretch the atmosphere out (bigger H).", "Titan: 94 K, N₂, g = 1.35, so H ≈ 21 km, much bigger than Earth's 8 km.", "Temperature falls in the troposphere and mesosphere, and rises in the stratosphere (ozone) and thermosphere (UV and X-rays)."],
  eq: ["H = \\frac{kT}{mg}", "p = p_0 e^{-z/H}"], view: { yaw: 0, pitch: 0 }, scale: 0.95,
  draw(g, P, t, S) { const H = 1.38e-23 * P.T / (P.m * 1.66e-27 * P.g) / 1000; S.H = H; const top = 120, sc = 2 / top, sc2 = 2 / (8 * H), x0 = -1.5;
    g.seg([x0 - 0.35, 0, -1], [x0 + 0.35, 0, -1], C.white, 1.5); g.seg([x0 - 0.4, 0, -1], [x0 - 0.4, 0, 1], "rgba(255,255,255,.35)", 1);
    const r = rnd(7); for (let i = 0; i < 700; i++) { const z = -H * Math.log(Math.max(1e-9, r())); if (z > 8 * H) continue; g.dot([x0 - 0.33 + 0.66 * r(), 0, -1 + z * sc2], 1.6, "rgba(125,211,252,.8)"); }
    for (let k = 1; k <= 8; k++) { g.seg([x0 - 0.45, 0, -1 + k * H * sc2], [x0 + 0.45, 0, -1 + k * H * sc2], "rgba(245,197,66,.6)", 1, 1, [3, 3]); if (k <= 4) g.text([x0 + 0.62, 0, -1 + k * H * sc2], k + "H", C.gold, 10); }
    g.text([x0, 0, -1.15], "density column", C.white, 10);
    const prof = [[0, 288], [12, 217], [20, 217], [50, 271], [55, 271], [85, 187], [90, 187], [120, 360]], tx = T => 0.1 + (T - 180) / 200 * 1.4;
    g.seg([0.1, 0, -1], [1.6, 0, -1], C.white, 1); g.seg([0.1, 0, -1], [0.1, 0, 1], C.white, 1); g.line(prof.map(([z, T]) => [tx(T), 0, -1 + z * sc]), C.orange, 2.2);
    for (const [z, n] of [[6, "troposphere"], [33, "stratosphere"], [70, "mesosphere"], [105, "thermosphere"]]) g.text([1.25, 0, -1 + z * sc], n, C.cyan, 10);
    for (const [z, n] of [[12, "tropopause"], [50, "stratopause"], [85, "mesopause"]]) { g.seg([0.1, 0, -1 + z * sc], [1.6, 0, -1 + z * sc], "rgba(255,255,255,.18)", 1, 1, [2, 4]); g.text([0.42, 0, -1 + z * sc + 0.04], n, "rgba(255,255,255,.6)", 9); }
    g.text([0.85, 0, -1.15], "Earth: temperature (K) vs height (0–120 km)", C.white, 10); },
  read: (P, t, S) => row(["scale height H", f2(S.H, 1) + " km"], ["pressure at 10 km", f2(100 * Math.exp(-10 / S.H), 1) + " % of surface"]) });

R({ id: "coriolis", mod: ["PS"], lec: { PS: [10] }, icon: "🌀", title: "Coriolis deflection on a rotating planet", what: "Seen from above the north pole. A parcel moves in a straight line in space, but the ground turns under it, so in the rotating frame its path bends to the right.",
  params: [{ k: "w", l: "Rotation rate", min: 0, max: 3, step: 0.05, v: 1 }, { k: "hem", l: "Southern hemisphere (seen from below the south pole)", bool: true, v: false }],
  look: ["Northern hemisphere: deflected to the right. Southern: to the left.", "No rotation (Venus-like), no deflection.", "Air flowing into a low gets turned, so it circles the low: anticlockwise in the north (a cyclone)."],
  eq: ["\\vec F_c = -2m\\,\\vec\\Omega\\times\\vec v", "f = 2\\Omega\\sin\\phi"], view: { yaw: 0, pitch: 1.5 },
  draw(g, P, t, S) { const s = P.hem ? -1 : 1, Om = 0.6 * P.w * s, T = 3;
    g.ring([0, 0, 0], [0, 0, 1], 1.3, "rgba(96,165,250,.6)", 1.5, 1, 90); g.ring([0, 0, 0], [0, 0, 1], 0.05, C.white, 1, 1, 20);
    const sp = (t * 0.6) % 1, ang = -Om * t; for (let k = 0; k < 6; k++) { const a = ang + k * PI / 3; g.seg([0.08 * cos(a), 0.08 * sin(a), 0], [1.3 * cos(a), 1.3 * sin(a), 0], "rgba(255,255,255,.12)", 1); }
    for (let j = 0; j < 4; j++) { const a0 = j * PI / 2, st = [1.2 * cos(a0), 1.2 * sin(a0)], vv = [-st[0] / T * 0.85, -st[1] / T * 0.85];
      const path = range(60, i => { const tt = T * i / 59, x = st[0] + vv[0] * tt, y = st[1] + vv[1] * tt, c = cos(-Om * tt), sn = sin(-Om * tt); return [x * c - y * sn, x * sn + y * c, 0]; });
      g.line(path, C.orange, 2); g.line([[st[0], st[1], 0], [st[0] + vv[0] * T, st[1] + vv[1] * T, 0]], "rgba(255,255,255,.35)", 1, 1, [3, 4]);
      const p = path[Math.floor(sp * 59)]; g.ball(p, 0.035, C.gold); }
    g.text([0, 0, 0.1], "low pressure", C.red, 10); g.text([0, -1.45, 0], P.hem ? "south: bends left" : "north: bends right", C.cyan, 11); },
  read: (P) => row(["deflection", P.w === 0 ? "none" : P.hem ? "to the left" : "to the right"], ["flow round the low", P.w === 0 ? "straight in" : P.hem ? "clockwise" : "anticlockwise"]) });

// ============================================================ ELECTRICITY AND MAGNETISM
const CFG = { single: [[1, [0, 0, 0]]], dipole: [[1, [-0.55, 0, 0]], [-1, [0.55, 0, 0]]], like: [[1, [-0.55, 0, 0]], [1, [0.55, 0, 0]]], quad: [[1, [-0.5, -0.5, 0]], [-1, [0.5, -0.5, 0]], [1, [0.5, 0.5, 0]], [-1, [-0.5, 0.5, 0]]], uneq: [[2, [-0.55, 0, 0]], [-1, [0.55, 0, 0]]] };
const Efield = (Q, p) => { let E = [0, 0, 0]; for (const [q, c] of Q) { const d = V.sub(p, c), r = Math.max(0.03, V.len(d)); E = V.add(E, V.mul(d, q / (r * r * r))); } return E; };
R({ id: "efield", mod: ["EM"], lec: { EM: [1, 3] }, icon: "⚡", title: "Electric field lines of point charges", what: "Field lines in 3D start on positive charges and end on negative ones (or go to infinity). Their density shows the field strength.", anim: false,
  params: [{ k: "c", l: "Charges", opts: [["single", "+q"], ["dipole", "Dipole"], ["like", "+q, +q"], ["uneq", "+2q, −q"], ["quad", "Quadrupole"]], v: "dipole" }, { k: "pot", l: "Show potential V on the z = 0 plane", bool: true, v: false }],
  look: ["Lines never cross: the field has one direction at each point.", "+2q, −q: twice as many lines leave the big charge as end on the small one; the rest go to infinity.", "The potential map: field lines run downhill, at right angles to equipotentials."],
  eq: ["\\vec E = \\frac{1}{4\\pi\\varepsilon_0}\\sum_i \\frac{q_i}{r_i^2}\\hat r_i", "\\vec E = -\\nabla V"],
  draw(g, P, t, S) { const Q = CFG[P.c]; if (S.c !== P.c) { S.c = P.c; S.lines = []; for (const [q, c] of Q) { if (q < 0) continue; for (const d of fib(Math.round(12 * q))) { let p = V.add(c, V.mul(d, 0.09)); const L = [p]; for (let i = 0; i < 260; i++) { const E = V.norm(Efield(Q, p)); p = V.add(p, V.mul(E, 0.03)); L.push(p); if (V.len(p) > 2.1 || Q.some(([q2, c2]) => q2 < 0 && V.len(V.sub(p, c2)) < 0.08)) break; } S.lines.push(L); } } }
    for (const L of S.lines) { g.line(L, "rgba(245,197,66,.75)", 1.3); const m = Math.min(L.length - 2, Math.floor(L.length * 0.45)); if (m > 2) g.arrow(L[m], L[m + 1], C.gold, 1.6); }
    for (const [q, c] of Q) { g.ball(c, 0.07 + 0.02 * abs(q), q > 0 ? C.red : C.blue); g.text([c[0], c[1], c[2] + 0.17], (q > 0 ? "+" : "−") + (abs(q) > 1 ? abs(q) : "") + "q", "#fff", 12, true); }
    if (P.pot) g.surf((u, v) => [u, v, 0], -1.7, 1.7, 30, -1.7, 1.7, 30, (u, v) => { let Vp = 0; for (const [q, c] of Q) Vp += q / Math.max(0.12, Math.hypot(u - c[0], v - c[1], c[2])); const x = Math.tanh(Vp / 4); return x > 0 ? [60 + 190 * x, 50, 70] : [50, 60, 60 - 190 * x]; }, 0.55, null); },
  read: P => row(["net charge", ({ single: "+q", dipole: "0", like: "+2q", uneq: "+q", quad: "0" })[P.c]], ["far field falls as", ({ single: "1/r²", dipole: "1/r³", like: "1/r²", uneq: "1/r²", quad: "1/r⁴" })[P.c]]) });

R({ id: "gauss", mod: ["EM"], lec: { EM: [2] }, icon: "🫧", title: "Gauss's law and Gaussian surfaces", what: "Pick a charge distribution and grow or shrink the matching Gaussian surface. The flux through it only depends on the charge inside.", anim: false,
  params: [{ k: "s", l: "Source", opts: [["point", "Point charge"], ["line", "Line charge"], ["plane", "Plane sheet"]], v: "point" }, { k: "r", l: "Size of Gaussian surface r", min: 0.3, max: 1.4, step: 0.02, v: 0.8 }],
  look: ["Point charge: area grows as r², field falls as 1/r², so the flux stays q/ε₀.", "Line charge: field only crosses the curved wall, and falls as 1/r.", "Plane sheet: field only crosses the two end caps and does not depend on distance at all."],
  eq: ["\\oint \\vec E\\cdot d\\vec A = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}", "E_{\\text{point}}=\\frac{q}{4\\pi\\varepsilon_0 r^2},\\; E_{\\text{line}}=\\frac{\\lambda}{2\\pi\\varepsilon_0 r},\\; E_{\\text{sheet}}=\\frac{\\sigma}{2\\varepsilon_0}"],
  draw(g, P) { const r = P.r, col = "rgba(34,211,238,.55)", fill = "rgba(34,211,238,.10)";
    if (P.s === "point") { g.ball([0, 0, 0], 0.07, C.red); g.sphere([0, 0, 0], r, () => fill, 1, 10); g.wire([0, 0, 0], r, col, 1.2); for (const d of fib(46)) g.arrow(V.mul(d, r), V.mul(d, r + Math.min(0.8, 0.22 / (r * r))), C.gold, 1.6); }
    else if (P.s === "line") { g.seg([0, 0, -1.7], [0, 0, 1.7], C.red, 4); const h = 0.7; for (const z of [-h, h]) { g.ring([0, 0, z], [0, 0, 1], r, col, 1.4); g.disc([0, 0, z], [0, 0, 1], r, fill, 1); }
      g.surf((a, z) => [r * cos(a), r * sin(a), z], 0, TAU, 28, -h, h, 1, () => fill, 1, null); for (let k = 0; k < 12; k++) for (const z of [-0.5, -0.17, 0.17, 0.5]) { const d = [cos(k * PI / 6), sin(k * PI / 6), 0]; g.arrow([d[0] * r, d[1] * r, z], [d[0] * (r + Math.min(0.8, 0.24 / r)), d[1] * (r + Math.min(0.8, 0.24 / r)), z], C.gold, 1.6); } g.text([0, 0, 1.8], "λ", C.red, 13, true); }
    else { g.poly([[-1.6, -1.6, 0], [1.6, -1.6, 0], [1.6, 1.6, 0], [-1.6, 1.6, 0]], "rgba(251,113,133,.28)", 1, C.red); const h = 0.55; for (const z of [-h, h]) { g.ring([0, 0, z], [0, 0, 1], r, col, 1.4); g.disc([0, 0, z], [0, 0, 1], r, fill, 1); } g.surf((a, z) => [r * cos(a), r * sin(a), z], 0, TAU, 28, -h, h, 1, () => fill, 1, null);
      for (let i = 0; i < 4; i++) for (let k = 0; k < (i ? 6 * i : 1); k++) { const rr = r * i / 4 * 1.05, a = k * TAU / (6 * i || 1); if (rr > r) continue; for (const sg of [1, -1]) g.arrow([rr * cos(a), rr * sin(a), sg * h], [rr * cos(a), rr * sin(a), sg * (h + 0.32)], C.gold, 1.6); } g.text([1.5, 1.5, 0.12], "σ", C.red, 13, true); } },
  read: P => P.s === "point" ? row(["E at surface", f2(1 / (P.r * P.r)) + " (q/4πε₀)"], ["area", f2(4 * PI * P.r * P.r) + ""], ["flux", "q/ε₀ (unchanged)"]) : P.s === "line" ? row(["E at wall", f2(1 / P.r) + " (λ/2πε₀)"], ["wall area", f2(TAU * P.r * 1.4)], ["flux", "λL/ε₀ (unchanged)"]) : row(["E at caps", "σ/2ε₀ (same at any distance)"], ["cap area A", f2(PI * P.r * P.r)], ["flux", "σA/ε₀ (grows with A)"]) });

R({ id: "capacitor", mod: ["EM"], lec: { EM: [4, 5] }, icon: "🔋", title: "Capacitor with a dielectric slab", what: "Slide a dielectric between the plates. Choose whether the capacitor is isolated (charge fixed) or still connected to the battery (voltage fixed).", anim: false,
  params: [{ k: "m", l: "Circuit", opts: [["Q", "Isolated: Q fixed"], ["V", "Battery: V fixed"]], v: "Q" }, { k: "k", l: "Dielectric constant κ", min: 1, max: 6, step: 0.1, v: 3 }, { k: "f", l: "Slab inserted", min: 0, max: 1, step: 0.01, v: 0.5 }, { k: "d", l: "Plate separation", min: 0.3, max: 1, step: 0.01, v: 0.6 }],
  look: ["Both halves share the same voltage, so E = V/d is the same with and without the slab.", "Q fixed: inserting the slab lowers V, E and the stored energy (the slab is pulled in).", "V fixed: the battery supplies extra charge, so Q and the energy rise.", "Dots show free charge: it crowds onto the part of the plate over the dielectric."],
  eq: ["C = \\frac{\\varepsilon_0 A}{d}\\left[(1-f)+\\kappa f\\right]", "U = \\frac{Q^2}{2C} = \\tfrac12 CV^2"], view: { yaw: 0.5, pitch: 0.22 },
  draw(g, P, t, S) { const d = P.d, a = 1.1, cr = (1 - P.f) + P.k * P.f, Er = P.m === "Q" ? 1 / cr : 1; S.cr = cr; const xs = -a + 2 * a * P.f;
    for (const [z, col, st] of [[d / 2, "rgba(251,113,133,.55)", C.red], [-d / 2, "rgba(96,165,250,.55)", C.blue]]) g.poly([[-a, -a, z], [a, -a, z], [a, a, z], [-a, a, z]], col, 1, st, 1.5);
    if (P.f > 0.01) { const z1 = d / 2 - 0.03, z0 = -z1, c = "rgba(167,139,250,.30)", e = "rgba(167,139,250,.8)"; g.poly([[-a, -a, z1], [xs, -a, z1], [xs, a, z1], [-a, a, z1]], c, 1, e); g.poly([[-a, -a, z0], [xs, -a, z0], [xs, a, z0], [-a, a, z0]], c, 1, e); g.poly([[xs, -a, z0], [xs, a, z0], [xs, a, z1], [xs, -a, z1]], c, 1, e); g.poly([[-a, -a, z0], [xs, -a, z0], [xs, -a, z1], [-a, -a, z1]], c, 1, e); g.text([(xs - a) / 2, -a, 0], "κ = " + P.k, C.purple, 12, true); }
    const n = 7; for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { const x = -a + 2 * a * (i + 0.5) / n, y = -a + 2 * a * (j + 0.5) / 4, L = (d - 0.12) * Math.min(1, 0.35 + 0.65 * Er); g.arrow([x, y, L / 2], [x, y, -L / 2], x < xs ? C.purple : C.gold, 1.3 + 1.2 * Er); }
    const r = rnd(5), sig0 = Er * 26; for (let i = 0; i < 400; i++) { const x = -a + 2 * a * r(), y = -a + 2 * a * r(), s = (x < xs ? P.k : 1) * sig0 / 150; if (r() < s) { g.dot([x, y, d / 2 + 0.02], 1.8, "#fecdd3"); g.dot([x, y, -d / 2 - 0.02], 1.8, "#bfdbfe"); } }
    g.text([a + 0.15, 0, d / 2], "+", C.red, 16, true); g.text([a + 0.15, 0, -d / 2], "−", C.blue, 16, true); },
  read: (P, t, S) => { const c = S.cr; return P.m === "Q" ? row(["C", f2(c) + " C₀"], ["Q", "Q₀"], ["V", f2(1 / c) + " V₀"], ["E", f2(1 / c) + " E₀"], ["U", f2(1 / c) + " U₀"]) : row(["C", f2(c) + " C₀"], ["Q", f2(c) + " Q₀"], ["V", "V₀"], ["E", "E₀"], ["U", f2(c) + " U₀"]); } });

R({ id: "lorentz", mod: ["EM", "PS"], lec: { EM: [6], PS: [9] }, icon: "🌀", title: "Charged particle in a magnetic field", what: "The magnetic force is always sideways to the velocity, so it bends the path without changing the speed: a circle, or a helix if there is motion along the field.",
  params: [{ k: "q", l: "Charge", opts: [["1", "+q"], ["-1", "−q"]], v: "1" }, { k: "B", l: "Field strength B", min: 0.5, max: 3, step: 0.05, v: 1.5, reset: true }, { k: "al", l: "Angle between v and B", min: 5, max: 90, step: 1, v: 70, u: "°", reset: true }, { k: "E", l: "Add electric field E (along y)", min: 0, max: 0.6, step: 0.02, v: 0, reset: true }],
  look: ["Stronger B: tighter circles, faster rotation. Speed never changes when E = 0.", "Flip the charge: it circles the other way.", "Add E: the whole orbit drifts sideways at E/B, at right angles to both fields, the same way for both signs."],
  eq: ["\\vec F = q(\\vec E + \\vec v\\times\\vec B)", "r = \\frac{mv_\\perp}{|q|B},\\quad \\omega_c = \\frac{|q|B}{m}", "\\vec v_d = \\frac{\\vec E\\times\\vec B}{B^2}"], view: { yaw: 0.6, pitch: 0.3 },
  draw(g, P, t, S) { const q = Number(P.q), B = P.B, al = P.al * PI / 180, v0 = 0.9;
    if (!S.p) { S.p = [P.E ? -1.1 : 0, 0, -1.3]; S.v = [v0 * sin(al), 0, v0 * cos(al)]; S.tr = []; }
    let n = Math.round(g.dt / 0.002); while (n-- > 0) { const h = 0.002, qm = q * 2.4, tz = qm * B * h / 2; let vx = S.v[0], vy = S.v[1] + qm * P.E * h / 2; const s = 2 * tz / (1 + tz * tz), vpx = vx + vy * tz, vpy = vy - vx * tz; vx = vx + vpy * s; vy = vy - vpx * s; vy += qm * P.E * h / 2; S.v = [vx, vy, S.v[2]]; S.p = V.add(S.p, V.mul(S.v, h)); if ((n & 3) === 0) S.tr.push(S.p); if (S.tr.length > 900) S.tr.shift(); if (abs(S.p[2]) > 1.45 || abs(S.p[0]) > 1.9 || abs(S.p[1]) > 1.9) { S.p = null; break; } }
    if (!S.p) { S.p = [P.E ? -1.1 : 0, 0, -1.3]; S.v = [v0 * sin(al), 0, v0 * cos(al)]; S.tr = []; }
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) g.arrow([i * 0.9, j * 0.9, -1.3], [i * 0.9, j * 0.9, 1.3], "rgba(96,165,250,.35)", 1.2); g.text([0.9, 0.9, 1.42], "B", C.blue, 13, true);
    if (P.E) { g.arrow([-1.5, -0.4, -1.3], [-1.5, 0.4, -1.3], C.red, 2); g.text([-1.5, 0.55, -1.3], "E", C.red, 13, true); g.arrow([-0.4, -1.5, -1.3], [0.4, -1.5, -1.3], C.green, 2); g.text([0.6, -1.5, -1.3], "E×B drift", C.green, 11); }
    if (S.tr.length > 1) g.line(S.tr, C.gold, 1.8); g.ball(S.p, 0.055, q > 0 ? C.red : C.cyan); g.arrow(S.p, V.add(S.p, V.mul(S.v, 0.3)), C.green, 2);
    const F = V.mul(V.cross(S.v, [0, 0, B]), q * 0.16); g.arrow(S.p, V.add(S.p, F), C.orange, 2); },
  read: P => { const vp = 0.9 * sin(P.al * PI / 180), vl = 0.9 * cos(P.al * PI / 180); return row(["radius", f2(vp / (2.4 * P.B)) + ""], ["ω_c", f2(2.4 * P.B, 1)], ["pitch", f2(vl * TAU / (2.4 * P.B))], ["drift E/B", f2(P.E / P.B)], ["arrows", "green v, orange F"]); } });

const loopSeg = (R0, z, n = 36) => range(n, i => { const a0 = TAU * i / n, a1 = TAU * (i + 1) / n; return [[R0 * cos(a0), R0 * sin(a0), z], [R0 * cos(a1), R0 * sin(a1), z]]; });
const biot = (segs, p) => { let B = [0, 0, 0]; for (const [a, b] of segs) { const dl = V.sub(b, a), m = V.mul(V.add(a, b), 0.5), r = V.sub(p, m), d = Math.max(0.04, V.len(r)); B = V.add(B, V.mul(V.cross(dl, r), 1 / (d * d * d))); } return B; };
R({ id: "biot", mod: ["EM"], lec: { EM: [7] }, icon: "🧲", title: "Magnetic field of currents", what: "Field lines around a straight wire, a current loop and a solenoid, traced from the Biot-Savart law.", anim: false,
  params: [{ k: "s", l: "Current", opts: [["wire", "Straight wire"], ["loop", "Loop"], ["sol", "Solenoid"]], v: "loop" }],
  look: ["Wire: closed circles round the current. Right-hand grip rule gives the direction.", "Loop: looks like a bar magnet (a magnetic dipole) from far away.", "Solenoid: nearly uniform field inside, weak outside. Field lines always close on themselves: there are no magnetic charges."],
  eq: ["d\\vec B = \\frac{\\mu_0}{4\\pi}\\frac{I\\,d\\vec l\\times\\hat r}{r^2}", "B_{\\text{wire}}=\\frac{\\mu_0 I}{2\\pi r},\\; B_{\\text{loop centre}}=\\frac{\\mu_0 I}{2R},\\; B_{\\text{solenoid}}=\\mu_0 nI"],
  draw(g, P, t, S) { if (P.s === "wire") { g.arrow([0, 0, -1.6], [0, 0, 1.6], C.red, 4); g.text([0.12, 0, 1.65], "I", C.red, 13, true); for (const z of [-0.9, 0, 0.9]) for (const r of [0.3, 0.6, 0.95, 1.35]) { g.ring([0, 0, z], [0, 0, 1], r, "rgba(245,197,66,.8)", 0.6 + 0.5 / r); for (let k = 0; k < 3; k++) { const a = k * TAU / 3 + r; g.arrow([r * cos(a), r * sin(a), z], [r * cos(a + 0.12 / r), r * sin(a + 0.12 / r), z], C.gold, 1.6); } } return; }
    if (S.s !== P.s) { S.s = P.s; S.segs = P.s === "loop" ? loopSeg(0.6, 0) : [].concat(...range(9, i => loopSeg(0.42, -0.8 + 0.2 * i, 20))); S.lines = [];
      for (const r0 of P.s === "loop" ? [0, 0.18, 0.34, 0.46] : [0, 0.14, 0.26, 0.34]) for (let k = 0; k < (r0 ? 4 : 1); k++) { const a = k * PI / 2 + 0.4; let L = []; for (const dir of [1, -1]) { let p = [r0 * cos(a), r0 * sin(a), 0]; const part = [p]; for (let i = 0; i < 330; i++) { const B = V.norm(biot(S.segs, p)); p = V.add(p, V.mul(B, 0.03 * dir)); part.push(p); if (V.len(p) > 2.3 || (i > 20 && abs(p[2]) < 0.02 && Math.hypot(p[0], p[1]) > (P.s === "loop" ? 0.6 : 0.42))) break; } L = dir === 1 ? part : part.reverse().concat(L); } S.lines.push(L); } }
    for (const L of S.lines) { g.line(L, "rgba(245,197,66,.8)", 1.3); for (const fr of [0.3, 0.7]) { const m = Math.floor(L.length * fr); if (L[m + 1]) g.arrow(L[m], L[m + 1], C.gold, 1.6); } }
    if (P.s === "loop") { g.ring([0, 0, 0], [0, 0, 1], 0.6, C.red, 3.5); g.arrow([0.6, 0, 0], [0.6, 0.14, 0], C.red, 3); g.text([0.75, 0, 0], "I", C.red, 13, true); } else for (let i = 0; i < 9; i++) g.ring([0, 0, -0.8 + 0.2 * i], [0, 0, 1], 0.42, C.red, 2.4);
    g.text([0, 0, P.s === "loop" ? 1.2 : 1.5], "N", C.white, 12, true); g.text([0, 0, P.s === "loop" ? -1.2 : -1.5], "S", C.white, 12, true); },
  read: P => row(["field", P.s === "wire" ? "falls as 1/r" : P.s === "loop" ? "dipole: falls as 1/r³ far away" : "uniform inside: μ₀nI"]) });

R({ id: "faraday", mod: ["EM"], lec: { EM: [8] }, icon: "🔄", title: "Faraday's law: rotating coil generator", what: "A coil turning in a uniform field. The flux through it changes, and the induced emf is the rate of change of that flux.",
  params: [{ k: "w", l: "Rotation rate ω", min: 0.5, max: 4, step: 0.1, v: 1.5 }, { k: "B", l: "Field B", min: 0.2, max: 2, step: 0.05, v: 1 }, { k: "N", l: "Turns N", min: 1, max: 10, step: 1, v: 3 }],
  look: ["Flux is biggest when the coil faces the field, but the emf is zero there: the flux is momentarily not changing.", "emf peaks when the coil is edge-on, where flux changes fastest: the two curves are 90° out of step.", "Double ω and the emf doubles in size and in frequency."],
  eq: ["\\Phi = NBA\\cos\\omega t", "\\mathcal{E} = -\\frac{d\\Phi}{dt} = NBA\\omega\\sin\\omega t"], view: { yaw: 0.7, pitch: 0.3 }, scale: 0.78,
  draw(g, P, t, S) { S.th = (S.th || 0) + P.w * g.dt; const th = S.th, n = [cos(th), sin(th), 0], u = [-sin(th), cos(th), 0], a = 0.55, h = 0.5;
    for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) g.arrow([-1.5, j * 0.6, 0.35 + k * 0.5], [1.5, j * 0.6, 0.35 + k * 0.5], "rgba(96,165,250,.35)", 1.2); g.text([1.62, 0, 0.35], "B", C.blue, 13, true);
    const cn = [V.add(V.mul(u, -a), [0, 0, 0.35 - h]), V.add(V.mul(u, a), [0, 0, 0.35 - h]), V.add(V.mul(u, a), [0, 0, 0.35 + h]), V.add(V.mul(u, -a), [0, 0, 0.35 + h])]; const flux = cos(th), emf = sin(th);
    g.poly(cn, `rgba(245,197,66,${0.08 + 0.3 * abs(flux)})`, 1); g.line(cn.concat([cn[0]]), emf > 0 ? C.red : C.cyan, 1.5 + 2.5 * abs(emf)); g.arrow([0, 0, 0.35], V.add([0, 0, 0.35], V.mul(n, 0.5)), C.gold, 2); g.text(V.add([0, 0, 0.4], V.mul(n, 0.6)), "n", C.gold, 12, true); g.seg([0, 0, -0.5], [0, 0, 1.2], C.dim, 1, 1, [3, 3]);
    S.h = S.h || []; S.h.push([flux, emf * P.w * P.B * P.N / 8, P.B * P.N / 6]); if (S.h.length > 220) S.h.shift(); const X = i => -1.5 + 3 * i / 219;
    g.seg([-1.5, -0.9, -0.75], [1.5, -0.9, -0.75], C.dim, 1); g.line(S.h.map((v, i) => [X(i), -0.9, -0.75 + 0.3 * v[0] * Math.min(1.2, v[2] * 2)]), C.gold, 1.8); g.line(S.h.map((v, i) => [X(i), -0.9, -0.75 + 0.3 * Math.max(-1.6, Math.min(1.6, v[1]))]), C.red, 1.8);
    g.text([-1.5, -0.9, -0.25], "flux Φ", C.gold, 11); g.text([-0.9, -0.9, -0.25], "emf", C.red, 11); },
  read: (P, t, S) => row(["Φ", f2(P.N * P.B * cos(S.th || 0)) + " A"], ["emf", f2(P.N * P.B * P.w * sin(S.th || 0)) + " A"], ["peak emf", f2(P.N * P.B * P.w) + " = NBAω"]) });

R({ id: "emwave", mod: ["EM", "AP", "PAC"], lec: { EM: [10] }, icon: "〰️", title: "Electromagnetic wave", what: "E and B oscillate in phase, at right angles to each other and to the direction of travel.",
  params: [{ k: "pol", l: "Polarisation", opts: [["lin", "Linear"], ["circ", "Circular"], ["ell", "Elliptical"]], v: "lin", reset: false }, { k: "lam", l: "Wavelength λ", min: 0.6, max: 2.4, step: 0.05, v: 1.4 }],
  look: ["E (gold) and B (blue) peak at the same place and time.", "E × B points along the direction of travel: that is the Poynting vector S.", "Circular: the field keeps the same size but its direction rotates as the wave passes."],
  eq: ["\\frac{E}{B} = c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}", "\\vec S = \\frac{1}{\\mu_0}\\vec E\\times\\vec B", "c = f\\lambda"], view: { yaw: 0.9, pitch: 0.25 },
  draw(g, P, t) { const k = TAU / P.lam, w = 2.2, A = 0.7, d = P.pol === "lin" ? 0 : PI / 2, A2 = P.pol === "lin" ? 0 : P.pol === "circ" ? A : A * 0.45, n = 64, Ev = y => [-A2 * cos(k * y - w * t - d), A * cos(k * y - w * t)], pe = [], pb = [];
    g.arrow([0, -1.8, 0], [0, 1.95, 0], C.dim, 1.2); g.text([0, 2.08, 0], "k", C.white, 12, true);
    for (let i = 0; i <= n; i++) { const y = -1.7 + 3.4 * i / n, [ex, ez] = Ev(y), E = [ex, y, ez], B = [ez * 0.75, y, -ex * 0.75]; pe.push(E); pb.push(B); if (i % 2 === 0) { g.arrow([0, y, 0], E, C.gold, 1.4, 0.9); g.arrow([0, y, 0], B, C.blue, 1.4, 0.9); } }
    g.line(pe, C.gold, 2); g.line(pb, C.blue, 2); g.text([0, -1.7, 0.95], "E", C.gold, 13, true); g.text([0.75, -1.7, 0], "B", C.blue, 13, true); g.arrow([0.9, 0.9, -0.8], [0.9, 1.5, -0.8], C.green, 2.5); g.text([0.9, 1.65, -0.8], "S", C.green, 12, true); },
  read: P => row(["λ", f2(P.lam)], ["f ∝ 1/λ", f2(1 / P.lam)], ["E × B", "along k"]) });

R({ id: "phasor", mod: ["EM"], lec: { EM: [9, 10] }, icon: "📐", title: "RLC phasors and resonance", what: "Rotating phasors for a series RLC circuit. The real voltages are their projections, drawn as waves along the time axis.",
  params: [{ k: "x", l: "Drive frequency ω / ω₀", min: 0.3, max: 2.5, step: 0.01, v: 0.7, reset: false }, { k: "Q", l: "Quality factor Q", min: 0.5, max: 8, step: 0.1, v: 2, reset: false }],
  look: ["V_L leads the current by 90°, V_C lags by 90°, V_R is in phase with it.", "At ω = ω₀ the L and C phasors cancel exactly: the circuit looks like a pure resistor and the current is largest.", "Below resonance the circuit is capacitive (current leads), above it is inductive (current lags)."],
  eq: ["Z = \\sqrt{R^2+\\left(\\omega L-\\frac{1}{\\omega C}\\right)^2}", "\\tan\\phi = \\frac{\\omega L - 1/\\omega C}{R}", "\\omega_0 = \\frac{1}{\\sqrt{LC}}"], view: { yaw: 0.75, pitch: 0.3 },
  draw(g, P, t, S) { const x = P.x, Q = P.Q, XL = Q * x, XC = Q / x, Z = Math.hypot(1, XL - XC), I = 1 / Z, phi = Math.atan(XL - XC), th = 1.6 * x * t, s = 0.85; S.Z = Z; S.phi = phi;
    const ph = (amp, a) => [0, amp * cos(a) * s, amp * sin(a) * s]; g.ring([0, 0, 0], [1, 0, 0], s, C.dim, 1); g.seg([0, -1.2, 0], [0, 1.2, 0], C.dim, 1); g.seg([0, 0, -1.2], [0, 0, 1.2], C.dim, 1); g.arrow([0, 0, 0], [2.3, 0, 0], C.dim, 1); g.text([2.4, 0, 0], "time", C.grey, 10);
    const L = [["V_R", I, th, C.green], ["V_L", Math.min(1.7, I * XL), th + PI / 2, C.red], ["V_C", Math.min(1.7, I * XC), th - PI / 2, C.blue], ["V", 1, th + phi, C.gold]];
    for (const [n, a, an, col] of L) { const e = ph(a, an); g.arrow([0, 0, 0], e, col, n === "V" ? 3 : 2); g.text(V.mul(e, 1.14), n, col, 11, true); g.line(range(70, i => { const d = 2.2 * i / 69; return [d, 0, a * sin(an - 5 * d) * s]; }), col, n === "V" ? 2 : 1.3, 0.9); g.seg(e, [0, 0, e[2]], col, 0.8, 0.5, [2, 3]); } },
  read: (P, t, S) => row(["Z", f2(S.Z) + " R"], ["I / I_max", f2(1 / S.Z)], ["phase φ", f2(S.phi * 180 / PI, 0) + "°"], ["circuit is", abs(P.x - 1) < 0.02 ? "at resonance" : P.x < 1 ? "capacitive" : "inductive"]) });
