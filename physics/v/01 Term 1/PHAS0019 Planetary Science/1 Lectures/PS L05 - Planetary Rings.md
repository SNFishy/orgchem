---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/PS", "phys/PS/L05"]
module: "PS"
lecture: 5
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L05"]]})
```
> [!tabs]
> **Notes** [[PS L05 Slides|Slides]] [[PS L05 Definitions|Defs]] [[PS L05 Equations|Eqns]] [[PS L05 Derivations|Derivs]] [[PS L05 Flashcards|Cards]] [[PS L05 Questions|Questions]] [[PS L04 - Minor Bodies|◀ L04]] [[PS L06 - Planetary Interiors|L06 ▶]]

# L05 · Planetary Rings

> [!lede]
> **Sources:** [[PS L05 - Planetary Rings.pdf|PS L05 - Planetary Rings]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 5, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "PS", "lec": 5, "strip": true, "word": "lecture"})
```
> [!summary] In one line
> All four giant planets have rings made of countless small orbiting particles (not solid sheets); moons sculpt them through resonances and shepherding, while sunlight, magnetic fields and dust charging add strange features like spokes, and Saturn's bright icy rings are probably young.

## 1. History and who has rings
- Galileo saw Saturn's rings in 1610 without understanding them; **Huygens** (1655) proposed a ring; **Laplace** (1787) showed a solid ring would be unstable; **Maxwell** (1859) showed rings must be made of **many separate particles** (confirmed by spectroscopy in 1895: inner parts orbit faster).
- **All four giant planets** have rings. Uranus's were found in 1977 by **stellar occultation** (a star blinked several times as it passed behind them); Jupiter's by Voyager 1; Neptune's as **arcs** (1984, occultation).
- Small bodies too: the Centaur **Chariklo** (~250 km) has rings, found by occultation in 2013 (the star dimmed briefly before and after the body itself). Maybe Chiron and Haumea too.
- Moons may once have had rings: **Rhea** (a line of blue equatorial features), **Iapetus** (a 1400 km equatorial ridge, maybe from a collapsed ring: very oblique impacts build topography instead of craters).

## 2. Comparing the ring systems
All rings are made of comet-like material and are **extremely thin vertically**.
| Planet | Look | Particle size | Made of |
|---|---|---|---|
| **Jupiter** | Broad, dark, faint, optically thin | Microns (10⁻⁶ m) | Silicate dust |
| **Saturn** | Broad, bright, complex | cm to metres | **Water ice** |
| **Uranus** | Many narrow dark bands (only ε is optically thick) | Fine | Organic dust |
| **Neptune** | Uneven, dark, with **arcs** | Fine | Organic dust |
- **Optically thin** = light passes through. Fine dust rings show up best in **forward-scattered** light (looking back towards the Sun from the night side).
- **Jupiter**: harsh radiation belts. Rings are dust knocked off small inner moons by impacts (Jupiter's deep gravity well attracts impactors). The **halo ring** is puffed up north–south by electromagnetic forces on tiny charged grains; the **gossamer rings** come from Amalthea and Thebe.
- **Uranus and Neptune**: many narrow faint rings; big moons are outside the rings, tiny moons inside. Neptune's arcs are probably held by small moons.

## 3. Saturn's rings
- Know the order and main features: rings **D, C, B, A** (main rings, from the inside), then **F, G, E**; the **Cassini Division** (between B and A) and the **Encke Gap** (in A).
- **Phase angle** = Sun–object–observer angle. Rings look very different at high phase angle (dust shows up when back-lit).
- Colour images show particle size and composition vary across the rings (bigger particles, purer ice, dustier parts).
- Particles aren't spread smoothly: they form sharp edges, gaps, waves, warps and arcs. The sculptors are:
  1. **Moons' gravity** (best understood)
  2. The rings' own gravity (not covered)
  3. **Sunlight** (radiation pressure)
  4. **Saturn's magnetosphere**

## 4. How moons sculpt rings
- **Embedded or nearby moons** clear narrow gaps: **Pan** in the Encke Gap, **Daphnis** in the Keeler Gap (Daphnis raises waves > 1 km high, 100× the ring thickness).
- **Shepherd moons** keep ring edges sharp.
- **Resonances**: a single tug from a distant moon does little, but if a particle's period is a **whole-number ratio** of the moon's period, the tugs add up.
  - **Lindblad resonances** (in-and-out radial motion): make **sharp edges** and **density waves** (spiral waves).
    - Outer edge of the **B ring**: period = ½ × Mimas's period (**2:1 with Mimas**). That edge is the inner edge of the Cassini Division.
    - Outer edge of the **A ring**: period = 6/7 × Janus's period (**7:6 with Janus**).
    - The edges move in and out, which can even change their brightness.
  - **Corotation resonances**: need the moon on an **elliptical** orbit. They trap material in **longitude**, making **arcs**. The G ring's bright arc is trapped by the **7:6 corotation resonance with Mimas**: in the arc's rotating frame Mimas traces a six-lobed path, making six stable pockets; the arc sits in one (and contains the tiny moon Aegaeon).
  - **Vertical resonances**: need the moon on an **inclined** orbit, so it pulls particles up and down. They make **bending waves** (vertical warps) that can **cast shadows** near equinox (e.g. Mimas 5:3). Saturn is flattened, so vertical and Lindblad resonances fall at slightly different places.

## 5. Sunlight and magnetism
- **Radiation pressure** pushes the "charming" ringlet in the Cassini Division so it is always further from Saturn on the sunward side (same physics as comet dust tails).
- **Spokes**: dark radial streaks on the B ring.
  - Made of **micron-sized** dust levitated above the rings (size known because they look **dark in back-scattered** and **bright in forward-scattered** light, switching at ~60° phase angle).
  - They move nearly with **Saturn's rotation**, and are concentrated near **synchronous orbit** (where orbital period = Saturn's day).
  - **Seasonal**: seen by Voyager near equinox, not by Cassini at first in southern summer.
  - Cause unknown: impacts can't explain reappearance in the same places; a **lightning** link is possible (electron beams from storms charge dust, which levitates).
  - A spoke formed as a radial line doesn't stay radial, because inner particles orbit faster than outer ones (**Keplerian shear**).
- **Magnetospheric** patterns in the D ring and Roche Division have periods ~10.55 and 10.8 h, close to Saturn's rotation and radio periods. Cause unknown.
- **Ring rain**: Cassini's Grand Finale (2017) found ~9000 kg s⁻¹ of ring material, including organic molecules, falling into Saturn.

## 6. Origin and evolution
- Rings probably form by **breaking up a moon** (tidal disruption inside the Roche limit, or impacts); deep gravity wells attract stray bodies.
- Cassini data favour a **young** age, **< 400 million years** (much younger than Saturn).
- Collisions make rings **spread radially**; shepherd moons keep edges sharp; impacts replenish material.
- Micron dust is removed in 10³–10⁶ yr (magnetism, irradiation, drag) so must be replenished; cm-sized particles can last much longer.
- **Ring moons** such as Pan (~28 km) survive inside the Roche limit thanks to their internal strength; they supply material and make most of the structure. Cassini may have seen a moon forming at the A ring edge ("Peggy").
- **Big outer rings**: the **E ring** is icy grains from **Enceladus**'s geysers, densest at its orbit (3.95 $R_{S}$), well outside the Roche limit. The huge **Phoebe ring** (128–207 $R_{S}$, found in infrared in 2009) comes from the moon Phoebe.

> [!check] Can you…
> - explain why rings must be made of separate particles?
> - compare the four ring systems (size, colour, composition)?
> - name Saturn's main rings and gaps in order?
> - explain Lindblad, corotation and vertical resonances and give an example of each?
> - describe spokes: what they are, how we know the grain size, and why they don't stay radial?
> - say how old Saturn's rings probably are and how they formed?

## 🚦 Rate this lecture
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[PS Specification|Planetary Sci specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "PS", "lec": 5})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
