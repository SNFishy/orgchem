---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/PS", "phys/PS/L01"]
module: "PS"
lecture: 1
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L01"]]})
```
> [!tabs]
> **Notes** [[PS L01 Slides|Slides]] [[PS L01 Definitions|Defs]] [[PS L01 Equations|Eqns]] [[PS L01 Derivations|Derivs]] [[PS L01 Flashcards|Cards]] [[PS L01 Questions|Questions]] [[PS L02 - Orbital Dynamics and Tidal Effects|L02 ▶]]

# L01 · Overview of the Solar System

> [!lede]
> **Sources:** [[PS L01 - Overview of the Solar System.pdf|PS L01 - Overview of the Solar System]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 1, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "PS", "lec": 1, "strip": true, "word": "lecture"})
```
> [!summary] In one line
> The Solar System is a flat, "settled" disk: the Sun has almost all the mass, the planets have almost all the angular momentum, and everything orbits (and mostly spins) the same way.

## 1. What's in the Solar System
| Thing | Share | Remember |
|---|---|---|
| **Sun** | > 99.8 % of the mass | The planets are crumbs next to it |
| **Planets** | ~0.1 % of the mass but > 98 % of the angular momentum | Jupiter alone has > 60 % of the angular momentum and > 2× the mass of all the other planets combined |
| **Moons and rings** | tiny | Most big moons are tidally locked |
| **Minor bodies** | tiny | Asteroids, comets, debris, dust |
| **Solar wind** | tiny | Ionised gas streaming out from the Sun |

> [!tip] Why the angular momentum fact matters
> If the Sun has the mass but the planets have the spin, any formation theory has to explain how angular momentum ended up out in the disk. That's a big clue in Lecture 3.

## 2. The Solar System is "cold" and flat
- **Low inclinations.** Orbits are all within 3.5° of the **ecliptic** (the plane of Earth's orbit), except Mercury at 7°.
- **Low eccentricities.** Orbits are nearly circular: e < 0.1, except Mercury at e ≈ 0.2.
- **Same direction.** The Sun and most bodies orbit, and roughly spin, the same way.
- This "settled disk" is why formation theories start with a disk (Kant, 1755).

## 3. Distances
- **1 AU** = average Sun–Earth distance ≈ **150 million km** (1.496 × 10⁸ km). That's the only distance you must learn.
- Rough scales (don't memorise): Mercury 0.39, Venus 0.72, Earth 1, Mars 1.52 AU; Jupiter 5.2, Saturn 9.6 AU; Uranus 19.2, Neptune 30.1 AU.
- **Terrestrial** planets (rocky): Mercury, Venus, Earth, Mars. **Gas giants:** Jupiter, Saturn. **Ice giants:** Uranus, Neptune.

## 4. Things that aren't planets
| Reservoir | Where | Notes |
|---|---|---|
| **Asteroid belt** | 1.8–3.5 AU | Source of meteorites, total mass ~0.001 M⊕, biggest is Ceres (d ≈ 950 km) |
| **Kuiper Belt** | > 30 AU | Pluto lives here; source of **short-period comets**; total ~0.1 M⊕; Eris d ≈ 2300 km |
| **Oort cloud** | > 1000 AU | Source of **long-period comets** |

- **KBO vs TNO:** same thing in practice. TNO (trans-Neptunian object) is the neutral name and technically covers everything beyond Neptune.
- Dust shows up as **zodiacal light** and **meteor showers**.

## 5. The IAU definition of a planet (2006)
A **planet** (a) orbits the Sun, (b) is massive enough to be in **hydrostatic equilibrium** (round), and (c) has **cleared its orbit**.
A **dwarf planet** meets (a) and (b) but not (c), and is not a moon (Pluto, Eris, Ceres).
Everything else orbiting the Sun is a **small solar system body** (most asteroids, most TNOs, comets).

> [!example] Exam favourite
> "Why is Pluto not a planet?" It is round and orbits the Sun, but it hasn't cleared its orbit (it shares the Kuiper Belt with many similar bodies). Sheet 1 quantifies "clearing" with the Stern–Levison parameter Λ.

## 6. Time: solar day vs sidereal day
- **Sidereal day** = one spin relative to the distant stars = 23 h 56 min 4 s.
- **Solar day** = Sun back to its highest point = 24 h (± 30 s, because Earth's orbital speed varies).
- **Why they differ:** Earth moves ~1° along its orbit each day, so it has to turn ~1° extra to face the Sun again. That's about 4 minutes.
- Leap years fix the ~6 extra hours per year (365.24 days): every year divisible by 4, except century years not divisible by 400.

## 7. Tidal locking
- We always see the same face of the Moon because its **rotation period = orbital period**.
- Not a coincidence: tides slowed the Moon's spin until it locked.
- **Libration** (wobble from the elliptical orbit plus parallax) lets us see ~59 % of the surface.
- Pluto and Charon are **doubly** tidally locked.

## 8. Seasons and obliquity
- **Obliquity** = tilt of the spin axis from the perpendicular to the orbit plane. Earth 23.5°.
- The spin axis stays fixed relative to the stars (it precesses over 26,000 years), so as the planet orbits, the **sub-solar point** moves north and south. That's what causes seasons, not distance from the Sun.
- **Equinox** (March, September): Sun over the equator, 12 h day everywhere.
- **Solstice** (June, December): Sun over a tropic (23.5° N or S); one polar circle has 24 h light, the other 24 h dark.
- Mercury, Venus and Jupiter have tiny obliquities, so almost no seasons. **Uranus** is at 98° ("on its side"): each pole gets 42 years of darkness per 84-year orbit. **Venus** is at ~177°: it spins backwards (retrograde).

## 9. How we measure things
- **Stellar occultation:** a body passes in front of a star. Timing the dip from several sites gives its size and shape, even if the body is too faint to see. A gradual fade means an atmosphere.
- **Radio occultation:** the same, using a spacecraft's radio signal passing behind a planet: probes the atmosphere.
- **Doppler tracking:** tiny frequency shifts in a spacecraft's signal as it flies past reveal the body's gravity field, and so its **interior mass distribution**. An ultra-stable oscillator makes it far more sensitive.

> [!check] Can you…
> - give the mass and angular momentum split between Sun and planets?
> - explain why the Solar System looks "cold"?
> - state the IAU planet and dwarf planet definitions?
> - explain why a sidereal day is ~4 minutes shorter than a solar day?
> - explain what causes seasons and why Uranus's are extreme?

## 🚦 Rate this lecture
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[PS Specification|Planetary Sci specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "PS", "lec": 1})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
