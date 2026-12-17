---
cssclasses: ["oc-page", "oc-site", "oc-book"]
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
> **Notes** [[PS L02 Slides|Slides]] [[PS L02 Definitions|Defs]] [[PS L02 Equations|Eqns]] [[PS L02 Derivations|Derivs]] [[PS L02 Flashcards|Cards]] [[PS L02 Questions|Questions]] [[PS L01 - Overview of the Solar System|◀ L01]] [[PS L03 - Origin of the Solar System|L03 ▶]]

# L02 · Orbital Dynamics and Tidal Effects

> [!lede]
> **Sources:** [[PS L02 - Orbital Dynamics and Tidal Effects.pdf|PS L02 - Orbital Dynamics and Tidal Effects]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 2, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "PS", "lec": 2, "strip": true, "word": "lecture"})
```
> [!summary] In one line
> Orbits are ellipses (Kepler 1), they sweep equal areas in equal times because angular momentum is conserved (Kepler 2), and their period depends only on the semi-major axis (Kepler 3). Tides come from the *difference* in gravity across a body; get too close and that difference tears it apart (Roche limit).

## 1. Kepler's three laws
**First law: orbits are ellipses with the Sun at one focus.**
- Shape is set by the **eccentricity** $e = \sqrt{1 - b^2/a^2}$ ($a$ = semi-major axis, $b$ = semi-minor axis).
- $e = 0$ circle · $0 < e < 1$ ellipse · $e = 1$ parabola · $e > 1$ hyperbola (an interstellar visitor like ʻOumuamua, e ≈ 1.2). All are **conic sections**.
- Closest point: **periapsis** (perihelion for the Sun) at $r_p = a(1-e)$. Furthest: **apoapsis** (aphelion) at $r_a = a(1+e)$.
- Distance at any angle: $r = \dfrac{a(1-e^2)}{1 + e\cos\theta}$, where $\theta$ is the **true anomaly** (angle from periapsis). $r$ is centre-to-centre, so for a satellite add the planet's radius to the altitude (ISS: 6371 + 400 = 6771 km).

**Second law: equal areas in equal times.**
- This is just **conservation of angular momentum**: $\dfrac{dA}{dt} = \dfrac{L}{2m}$ = constant.
- So a body moves **fastest at periapsis** and **slowest at apoapsis**.

**Third law: $P^2 \propto a^3$.**
- Full form: $P^2 = \dfrac{4\pi^2}{GM}a^3$.
- In **years and AU** (for anything orbiting the Sun): $P = a^{3/2}$. Easy marks.
- The period depends **only on $a$**, not on how stretched the ellipse is.

> [!example] Sheet 1 Q3 in 30 seconds
> Comet 67P: P = 6.45 yr, perihelion 1.243 AU. $a = P^{2/3} = 3.465$ AU, then $e = 1 - r_p/a = 0.64$.

## 2. Where Kepler's laws come from (know the idea)
- Newton: $m(\ddot r - r\omega^2) = -GMm/r^2$. The $r\omega^2$ is there because circular motion still accelerates inwards.
- Use $L = mr^2\omega$ to get rid of $\omega$, switch to $u = 1/r$ and swap $t$ for $\theta$. The equation becomes $u'' + u = GMm^2/L^2$.
- Solution: $\dfrac1r = \dfrac{GMm^2}{L^2} + A\cos\theta$, which is an ellipse. Comparing with the ellipse formula gives $L^2 = a(1-e^2)GMm^2$.
- Third law: period = area / rate = $\pi ab/(L/2m)$, and $b^2 = a^2(1-e^2)$, so $P^2 = 4\pi^2a^3/GM$.

## 3. The six orbital elements
| Symbol | Name | Meaning |
|---|---|---|
| $a$ | semi-major axis | size |
| $e$ | eccentricity | shape |
| $i$ | inclination | tilt to the ecliptic |
| $\Omega$ | longitude of ascending node | where it crosses the ecliptic going north, measured from the First Point of Aries |
| $\omega$ | argument of periapsis | angle from the node to periapsis |
| $T$ or $\nu$ | time of periapsis / true anomaly | where it is at a given time |
Because Earth's axis precesses, the reference direction moves, so elements are quoted for an **epoch** (usually J2000.0).

## 4. What changes orbits
- **Collisions** (DART hit Didymos's moon in 2022).
- **Comet jets** (non-gravitational forces).
- **Yarkovsky effect** (thermal radiation push; Lecture 4).
- **Close passes by Jupiter**: many short-period comets have aphelia near Jupiter's orbit, a sign Jupiter captured them.

## 5. Three bodies and Lagrange points
- Three bodies can't be solved exactly in general. If one is tiny (a **test particle**) it's the **restricted three-body problem**; if the big two are on circular orbits, the **circular restricted** problem.
- **Lagrange points**: five places where a test particle co-rotates with the two big bodies, because gravity from both balances the centripetal requirement.
  - **L1, L2, L3** lie on the line through the two masses. They are **unstable**. Sun–Earth L1 and L2 are ~1.5 million km from Earth.
  - **L4, L5** sit 60° ahead and behind, making **equilateral triangles**. They are **stable** (in practice). Jupiter's **Trojan asteroids** live there.
- To find L1–L3: set net gravity = required centripetal acceleration $\omega^2 r$ along the Sun–Earth line and solve (graphically).

## 6. Tides
- A **tide** is a distortion of one body caused by the **difference** in another body's pull across it (the **differential** gravitational field).
- The Moon pulls the near side ~7 % harder than the far side. Subtract the pull at Earth's centre and you get forces pointing **away from the centre along the Earth–Moon line** on both sides, so there are **two bulges**.
- The **tractive** (sideways) components move the water towards the bulges; tides don't "lift" water.
- Earth's equatorial bulge from rotation is **not** a tide.
- **Two high tides a day, 12 h 25 min apart**: the Moon moves on in its orbit, so a spot on Earth meets the sub-lunar bulge every 24 h 50 min.
- **Spring tides** (biggest range): Sun and Moon lined up (new and full moon). **Neap tides** (smallest): at quarter moon, 90° apart. The Sun's tidal effect is ~46 % of the Moon's.
- Highest spring tides come near the **equinoxes** (March, September) when the Sun is over the equator.
- **Body tides**: solid Earth moves by up to ~38 cm.

## 7. Tidal heating
- **Io**: flexed by Jupiter on an eccentric orbit kept eccentric by its resonance with Europa and Ganymede, giving ~10¹⁴ W of heat and global volcanism.
- **Europa** and **Enceladus**: tidal heat keeps sub-surface liquid oceans.

## 8. The Roche limit
- Inside the **Roche limit** a body held together only by its own gravity is torn apart by tides; debris spreads into **rings**. Outside it, debris clumps into moons.
- Differential gravity across a body of radius $d$ at distance $r$: $\Delta a_g \approx 2GMd/r^3$. Add the centrifugal difference $d\omega^2 = GMd/r^3$: total $3GMd/r^3$.
- Set this equal to the body's own gravity $Gm/d^2$: $r_{\text{Roche}} \approx d\,(3M/m)^{1/3}$, i.e. $\approx 1.44R(\rho_P/\rho)^{1/3}$.
- Without rotation: $1.26R(\rho_P/\rho)^{1/3}$. Classical fluid result: $2.44R(\rho_P/\rho)^{1/3}$.
- All major planetary rings lie **inside** the Roche limit; big moons lie outside. Small strong moons (Pan) can survive inside thanks to material strength.
- Examples: Comet Shoemaker–Levy 9 broken up by Jupiter (1994); the Enki Catena crater chain on Ganymede.

> [!check] Can you…
> - use $P = a^{3/2}$ and $r_p = a(1-e)$ to find $a$ and $e$?
> - explain why Kepler 2 is conservation of angular momentum?
> - sketch L1–L5 and say which are stable?
> - explain two tidal bulges, spring/neap tides and the 12 h 25 min gap?
> - say what happens inside and outside the Roche limit?

## 🚦 Rate this lecture
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[PS Specification|Planetary Sci specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "PS", "lec": 2})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
