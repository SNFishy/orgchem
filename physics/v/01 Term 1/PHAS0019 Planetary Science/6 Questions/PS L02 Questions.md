---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
tags: ["phys/PS", "phys/PS/L02"]
module: "PS"
lecture: 2
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L02"]]})
```
> [!tabs]
> [[PS L02 - Orbital Dynamics and Tidal Effects|Notes]] [[PS L02 Slides|Slides]] [[PS L02 Definitions|Defs]] [[PS L02 Equations|Eqns]] [[PS L02 Derivations|Derivs]] [[PS L02 Flashcards|Cards]] **Questions** [[PS L01 Questions|◀ L01]] [[PS L03 Questions|L03 ▶]]

# L02 · Questions

> [!lede]
> 24 exam-style questions and 10 true/false checks for Orbital Dynamics and Tidal Effects. Practise them interactively in the [[PS Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 2, "page": "qs"})
```
> [!question] Q1 · 4 marks · PS Sheet 1 Q2
> The Stern–Levison parameter is Λ = k m²/$a^{3/2}$ with k = 2.5 × 10⁻²⁸ (SI). Calculate Λ for Jupiter (m = 1.9 × 10²⁷ kg, a = 5.2 AU) and Pluto (m = 1.3 × 10²² kg, a = 39 AU). Comment on the classifications.
>
> > [!success]- Mark scheme
> > Convert a to metres (1 AU = 1.496 × 10¹¹ m) [1]. $\Lambda _{J}$ ≈ 1.3 × 10⁹ [1]; $\Lambda _{P}$ ≈ 0.003 [1]. Jupiter (Λ ≫ 1) easily clears its orbital neighbourhood, consistent with "planet"; Pluto (Λ ≪ 1) cannot, consistent with "dwarf planet" [1].

> [!question] Q2 · 3 marks · PS Sheet 1 Q2
> What semi-major axis would Jupiter and Pluto each need for Λ = 1? Use $a_{\Lambda =1}$ = (k m²)${}^{2/3}$.
>
> > [!success]- Mark scheme
> > $a_{\Lambda =1}$ = (k m²)${}^{2/3}$ [1]. Jupiter: ≈ 6.2 × 10⁶ AU (enormous, so it is an extremely efficient scatterer) [1]. Pluto: ≈ 0.8 AU (only a small zone could be cleared by something so light) [1].

> [!question] Q3 · 3 marks · PS Sheet 1 Q3
> Comet 67P has an orbital period of 6.45 years and a perihelion distance of 1.243 AU. Find the semi-major axis and eccentricity of its orbit.
>
> > [!success]- Mark scheme
> > In years and AU, P = $a^{3/2}$, so a = $P^{2/3}$ = 6.$45^{2/3}$ = 3.465 AU [1]. Perihelion $r_{p}$ = a(1 − e) [1], so e = 1 − 1.243/3.465 = 0.64 [1].

> [!question] Q4 · 2 marks · PS Sheet 1 Q4
> Why do the highest spring tides tend to occur in March and September?
>
> > [!success]- Mark scheme
> > Tidal forces at a given latitude are largest when the Sun (and Moon) are over Earth's equator [1]. The Sun is over the equator at the equinoxes (around 21 March and 21 September), so spring tides near those dates are the highest; the exact date depends on when the Moon also crosses the equator (its orbit is inclined ~5°) [1].

> [!question] Q5 · 3 marks · PS Sheet 1 Q5
> Why are high tides at most places about 12 h 25 min apart, not exactly 12 h?
>
> > [!success]- Mark scheme
> > The Moon moves along its orbit (about 1/27 of the way per day) while Earth spins, so the tidal bulge under the Moon moves too [1]. In Earth's rotating frame the bulge returns after P′ = 2π/|$\omega _{M}$ − $\Omega _{E}$| ≈ 24 h 50 min [1]. There are two bulges, so high tides are half this apart: ≈ 12 h 25 min [1].

> [!question] Q6 · 4 marks · PS Sheet 1 Q6
> Using 1/r = GMm²/L² + A cos θ and a(1 − e²)/r = 1 + e cos θ, show that L² = a(1 − e²)GMm². What is the direction of L, and is it constant? Explain why the radial velocity is zero at perihelion and aphelion and find $\omega _{p}$/$\omega _{a}$.
>
> > [!success]- Mark scheme
> > Matching the θ-independent terms gives GMm²/L² = 1/[a(1 − e²)], so L² = a(1 − e²)GMm² [1]. L = m r × v is perpendicular to the orbital plane (right-handed); gravity is central so L is constant in size and direction, so the orbit stays in a fixed plane [1]. r is at a minimum/maximum at perihelion/aphelion, so dr/dt = 0 there [1]. L = m r² ω is constant, so $\omega _{p}$/$\omega _{a}$ = $r_{a}$²/$r_{p}$² = (1 + e)²/(1 − e)² [1].

> [!question] Q7 · 2 marks
> State Kepler's second law and explain what physical principle it expresses.
>
> > [!success]- Mark scheme
> > The line joining a planet to the Sun sweeps out equal areas in equal times [1]. It is conservation of angular momentum, since gravity is a central force (dA/dt = L/2m) [1].

> [!question] Q8 · 2 marks
> An asteroid orbits the Sun with semi-major axis 2.8 AU. What is its orbital period in years?
>
> > [!success]- Mark scheme
> > P = $a^{3/2}$ [1] = 2.$8^{1.5}$ = 4.7 years [1].

> [!question] Q9 · 3 marks
> An asteroid has perihelion 1.5 AU and aphelion 4.5 AU. Find its semi-major axis, eccentricity and period.
>
> > [!success]- Mark scheme
> > a = ($r_{p}$ + $r_{a}$)/2 = 3.0 AU [1]. e = ($r_{a}$ − $r_{p}$)/($r_{a}$ + $r_{p}$) = 3/6 = 0.5 [1]. P = $3^{1.5}$ = 5.2 years [1].

> [!question] Q10 · 3 marks
> Sketch (or describe) the positions of the five Lagrange points for the Sun–Jupiter system, and state which are stable. Which natural objects are found at the stable points?
>
> > [!success]- Mark scheme
> > L1 between the Sun and Jupiter, L2 just beyond Jupiter, L3 on the far side of the Sun, all on the Sun–Jupiter line [1]; L4 and L5 at 60° ahead and behind Jupiter on its orbit, forming equilateral triangles with the Sun and Jupiter [1]. L1–L3 are unstable, L4 and L5 are stable; the Trojan asteroids cluster around L4 and L5 [1].

> [!question] Q11 · 4 marks
> Explain why the Moon raises two tidal bulges on Earth rather than one, and why the rotational equatorial bulge is not a tide.
>
> > [!success]- Mark scheme
> > The Moon's pull is stronger on the near side and weaker on the far side than at Earth's centre (differential field) [1]. Relative to the centre, the near side is pulled towards the Moon and the far side is left behind, so the net (tidal) forces point outwards along the Earth–Moon line on both sides [1]; tractive components push water towards these two points [1]. The equatorial bulge is caused by Earth's own rotation, not an external body's differential gravity, and doesn't vary with an external period, so it is not a tide [1].

> [!question] Q12 · 2 marks
> What are spring and neap tides, and when do they occur?
>
> > [!success]- Mark scheme
> > Spring tides have the largest range and happen when the Sun, Earth and Moon are aligned (new and full moon), so the solar and lunar bulges add [1]. Neap tides have the smallest range and occur at first and last quarter, when the Sun and Moon are 90° apart [1].

> [!question] Q13 · 3 marks
> Explain how tidal heating powers Io's volcanism, and why Io's orbit stays eccentric.
>
> > [!success]- Mark scheme
> > Io is flexed by Jupiter's strong tides; because its orbit is eccentric, the tidal bulge changes in size and position around each orbit [1], and the repeated flexing dissipates energy as heat (~10¹⁴ W) [1]. Io's resonance with Europa and Ganymede keeps pumping its eccentricity, so the orbit doesn't circularise and the heating continues [1].

> [!question] Q14 · 4 marks
> Show that the Roche limit for a satellite of radius d and mass m orbiting a planet of mass M is approximately r ≈ d(3M/m)${}^{1/3}$. List two things the approximation ignores.
>
> > [!success]- Mark scheme
> > Differential gravity across the satellite ≈ 2GMd/r³ [1]; differential centrifugal acceleration ≈ dω² = GMd/r³, total 3GMd/r³ [1]. Disruption when this exceeds self-gravity Gm/d², so r < d(3M/m)${}^{1/3}$ [1]. Ignores any two of: deformation of the body, non-spherical shape, non-synchronous rotation, material strength [1].

> [!question] Q15 · 3 marks
> What happens to material inside and outside the Roche limit, and how does this explain where planetary rings and large moons are found?
>
> > [!success]- Mark scheme
> > Inside, tides beat self-gravity: bodies are pulled apart and debris spreads along the orbit into rings [1]. Outside, self-gravity wins and debris can clump into moons [1]. So the major rings of all four giant planets lie inside their Roche limits, while large moons orbit outside (small, strong moons like Pan can survive inside thanks to material strength) [1].

> [!question] Q16 · 3 marks
> A comet of density 500 kg m⁻³ approaches Jupiter (R = 7.1 × 10⁴ km, density 1330 kg m⁻³). Using r ≈ 1.26R($\rho _{P}$/ρ)${}^{1/3}$ for a non-rotating body, estimate the distance from Jupiter's centre at which it would be torn apart.
>
> > [!success]- Mark scheme
> > ($\rho _{P}$/ρ)${}^{1/3}$ = (1330/500)${}^{1/3}$ = 1.386 [1]. r ≈ 1.26 × 7.1 × 10⁴ × 1.386 [1] ≈ 1.24 × 10⁵ km (about 1.7 Jupiter radii) [1].

> [!question] Q17 · 4 marks · PS Sheet 2 Q1
> By considering perihelion, show that a planet's total energy is E = −GMm/[a(1 − e)] + L²/[2ma²(1 − e)²].
>
> > [!success]- Mark scheme
> > At perihelion $r_{p}$ = a(1 − e), so U = −GMm/[a(1 − e)] [1]. There r ⟂ v, so L = m $r_{p}$ $v_{p}$ and $v_{p}$ = L/[ma(1 − e)] [2]. K = ½$mv_{p}$² = L²/[2ma²(1 − e)²]; add U [1].

> [!question] Q18 · 4 marks · PS Sheet 2 Q2
> Using L² = GMm²a(1 − e²), show that the total orbital energy simplifies to E = −GMm/2a.
>
> > [!success]- Mark scheme
> > K = GMm²a(1 − e²)/[2ma²(1 − e)²] = (GMm/2a)(1 + e)/(1 − e) [2]. E = −GMm/[a(1 − e)] + (GMm/2a)(1 + e)/(1 − e) = (GMm/2a)[(1 + e) − 2]/(1 − e) [1] = −GMm/2a [1].

> [!question] Q19 · 8 marks · PS Exam 2023 Q2
> A spacecraft orbits the Sun with periapsis at Mercury's orbit (0.39 AU) and apoapsis at Neptune's (30.05 AU). Find e, a and the period.
>
> > [!success]- Mark scheme
> > a = (0.39 + 30.05)/2 = 15.22 AU [3]. e = (30.05 − 0.39)/(30.05 + 0.39) = 0.974 [3]. P = $a^{1.5}$ = 59.4 yr [2].

> [!question] Q20 · 6 marks · PS Exam 2022 Q3a
> A comet is at 1.4057 AU at true anomaly 265.23° and 0.8205 AU at 306.75°. Find a, e and the period.
>
> > [!success]- Mark scheme
> > Use r = a(1 − e²)/(1 + e cos θ) at both points: 1.4057(1 + e cos 265.23°) = 0.8205(1 + e cos 306.75°) [2], giving e ≈ 0.963 [2]. Then a(1 − e²) = r(1 + e cos θ) gives a ≈ 17.7 AU [1]; P = $a^{1.5}$ ≈ 74.5 yr [1].

> [!question] Q21 · 4 marks · PS ICA 2019 Q5
> A comet comes within 20.1243 × 10⁶ km of the Sun's surface (R☉ = 695 700 km) with e = 0.9732. Find its period in years.
>
> > [!success]- Mark scheme
> > Perihelion r = 695 700 + 20.1243 × 10⁶ = 2.082 × 10⁷ km (don't forget R☉) [1]. a = r/(1 − e) = 7.769 × 10⁸ km = 5.193 AU [2]. P = $a^{1.5}$ = 11.83 yr [1].

> [!question] Q22 · 4 marks · PS ICA 2019 Q7
> Sketch the Sun–Earth Lagrange points viewed from above the ecliptic, marking angles.
>
> > [!success]- Mark scheme
> > L1 between Sun and Earth, L2 beyond Earth, L3 opposite Earth beyond the Sun, all on the Sun–Earth line [2]. L4 and L5 on Earth's orbit 60° ahead and behind, forming equilateral triangles (Sun–Earth–L4 = 60°) [2].

> [!question] Q23 · 3 marks · PS ICA 2019 Q9
> Sketch the Sun, Earth and Moon at neap tide, showing the tidal bulges. What is the Moon's phase?
>
> > [!success]- Mark scheme
> > Sun and Moon at 90° as seen from Earth [1]; the main (lunar) bulges point towards and away from the Moon, with smaller solar bulges at right angles, partly cancelling [1]. Moon is at first or last quarter: 50 % of the visible disk lit [1].

> [!question] Q24 · 13 marks · PS Exam 2023 Q7
> The Moon recedes at 3.8 cm per year; eventually Earth and Moon will be tidally locked with a 47-day lunar orbit. (a) What does tidally locked mean? (b) How long will a day be? (c) Find the Earth–Moon distance then (circular orbit, current a = 384 400 km, P = 27.32 d). (d) How long will this take? (e) Earth's Hill sphere is ~1.5 × 10⁶ km: realistic? (f) Future total eclipses? (g) What happens to a large body inside the Roche limit? (h) Estimate Earth's Roche limit using δ = 2.44R($\rho _{P}$/ρ)${}^{1/3}$.
>
> > [!success]- Mark scheme
> > (a) Both bodies rotate in the same time as their orbit, always showing each other the same face [2]. (b) 47 × 24 = 1128 h [1]. (c) Kepler: a ∝ $P^{2/3}$: 384 400 × (47/27.32)${}^{2/3}$ ≈ 552 000 km [5]. (d) (552 000 − 384 400) km / 3.8 cm yr⁻¹ ≈ 4.4 × 10⁹ yr [2]. (e) Yes, 552 000 km is well inside the Hill sphere (though the Sun will change first) [2]. (f) No more total eclipses: the Moon will appear too small to cover the Sun [1]. (g) Tidal forces exceed its self-gravity, so it is pulled apart [2]. (h) R = Earth radius, $\rho _{P}$ = Earth density, ρ = satellite density; with similar densities ~2.44 × 6371 ≈ 18 000 km (using the given densities, 18 364 km) [4].

## True or false?
- The orbital period depends only on the semi-major axis, not the eccentricity. → **True**. Kepler 3: P² = 4π²a³/GM.
- A planet moves fastest at aphelion. → **False**. It is fastest at perihelion (closest) and slowest at aphelion, by conservation of angular momentum.
- L4 and L5 are unstable Lagrange points. → **False**. L1–L3 are unstable; L4 and L5 are stable, which is why Trojans collect there.
- There are two tidal bulges because of the differential gravitational field. → **True**. Near side pulled more, far side less than the centre.
- Earth's equatorial bulge is a tide. → **False**. It's due to Earth's own rotation, not another body's differential gravity.
- Spring tides happen at new and full moon. → **True**. Sun, Earth and Moon aligned.
- High tides are exactly 12 hours apart. → **False**. About 12 h 25 min, because the Moon moves on in its orbit.
- All the major rings of the giant planets lie inside their Roche limits. → **True**. Inside, tides stop material clumping into moons.
- An object with e > 1 is in a bound orbit around the Sun. → **False**. e > 1 is a hyperbola: an unbound, interstellar trajectory.
- In years and AU, P = $a^{3/2}$ for anything orbiting the Sun. → **True**. Earth has P = 1, a = 1, so the constant is 1.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
