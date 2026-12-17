---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/PS", "phys/PS/L04"]
module: "PS"
lecture: 4
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L04"]]})
```
> [!tabs]
> **Notes** [[PS L04 Slides|Slides]] [[PS L04 Definitions|Defs]] [[PS L04 Equations|Eqns]] [[PS L04 Derivations|Derivs]] [[PS L04 Flashcards|Cards]] [[PS L04 Questions|Questions]] [[PS L03 - Origin of the Solar System|◀ L03]] [[PS L05 - Planetary Rings|L05 ▶]]

# L04 · Minor Bodies

> [!lede]
> **Sources:** [[PS L04 - Minor Bodies.pdf|PS L04 - Minor Bodies]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 4, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "PS", "lec": 4, "strip": true, "word": "lecture"})
```
> [!summary] In one line
> Asteroids, comets, Centaurs, Kuiper belt objects and the Oort cloud are the leftover building blocks of the planets; where they are today was set by the giant planets' gravity (resonances and migration), and sunlight still nudges their orbits and spins.

## 1. The three big debris reservoirs
| Reservoir | Where | How it got there | Who perturbs it |
|---|---|---|---|
| **Asteroid belt** | 1.8–3.5 AU | Primordial: "frustrated" planet formation | Jupiter |
| **Kuiper (Edgeworth–Kuiper) belt** | > 30 AU | Primordial, sculpted by the giant planets | Neptune |
| **Oort cloud** | > 1000 AU (10⁴–10⁵ AU) | Dynamically filled: bodies thrown out by the giant planets | Passing stars, the Galaxy |

## 2. Mean motion resonance (MMR)
- Two bodies are in **mean motion resonance** when the outer one's period is a simple ratio of the inner one's (e.g. 2:1: the inner goes round twice per outer orbit).
- They keep meeting at the same points, so the small kicks add up instead of averaging out.
- The thing that changes most is the **eccentricity of the lighter body** (it gets "pumped up"); the periods stay about the same.
- Example: Jupiter clears the **Kirkwood gaps** in the asteroid belt.

## 3. The Nice model (how the giant planets rearranged themselves)
1. Neptune, Uranus and Saturn scatter planetesimals **inwards**, so they themselves move **outwards** (angular momentum is conserved).
2. Jupiter flings planetesimals onto very eccentric orbits or out of the system, so it moves slightly **inwards**. This is slow.
3. After a few hundred million years **Jupiter and Saturn cross their 2:1 resonance**. Eccentricities jump and the whole system goes unstable.
4. Saturn is pushed out, meets the ice giants; Uranus and Neptune get eccentric orbits.
5. The ice giants plough into the planetesimal disk, scattering ~10⁵ bodies: this **fills the Oort cloud**, removes ~99 % of the disk's mass and sends a flood of impactors inwards: the **Late Heavy Bombardment**.
6. Dynamical friction with the leftover disk calms the planets' orbits down to today's.

## 4. Asteroids
- An **asteroid** is a minor planet orbiting the Sun that is neither a planet nor a comet. Most live in the **main belt**; they are the main source of meteorites.
- **Lagrange points and the Hill sphere**: L1 is closest; the distance to it is the **Hill sphere** radius, the "sphere of influence" inside which all satellites must orbit. ($r_{H}$ ≈ a(1 − e)∛(m₂/3(m₁+m₂)), no need to learn.)
- **Trojans** sit at Jupiter's stable **L4** (leading) and **L5** (trailing) points, which form equilateral triangles with the Sun and Jupiter. NASA's **Lucy** mission (launched 2021) is visiting them.
- **Hildas** are in a **3:2** resonance with Jupiter.
- **Kirkwood gaps**: > 90 % of main-belt asteroids have 2.1 < a < 3.3 AU, bounded by the **4:1 and 2:1** gaps. Asteroids in those resonances were ejected, hit a planet or asteroid, or fell into the Sun.
- **Ceres** is by far the largest (D ≈ 1000 km) and is a **dwarf planet**. Ceres and Vesta are thought to be planetary embryos. The whole belt is only ~1/25 of the Moon's mass.

### Three main asteroid types
| Type | Made of | Albedo | Density | Where / how common |
|---|---|---|---|---|
| **C** (carbonaceous) | Carbon-rich, like chondrites | Dark, A < 0.03 | ≈ 1.5 g cm⁻³ | Outer belt > 2.7 AU; ~75 % |
| **S** (silicaceous / stony) | Silicates, like stony meteorites | Bright, A > 0.15 | ≈ 3.5 g cm⁻³ | Inner belt < 2.2 AU; ~17 % |
| **M** (metallic) | Fe–Ni metal | — | > 4 g cm⁻³ | 3rd most common; source of iron meteorites |
- **Albedo** A = fraction of light reflected (1 reflects everything, 0 nothing).

### Sunlight moves asteroids (don't mix these two up!)
- **Yarkovsky effect** changes the **orbit**. The warm afternoon side re-emits infrared as it rotates into darkness; photons carry momentum, so the asteroid gets a tiny push. Matters for bodies ~0.1 m–10 km. Example: 6489 Golevka drifted 15 km from its predicted spot in 12 years.
- **YORP effect** changes the **spin**. Reflected and emitted photons give a reaction force; on an **asymmetric** body these don't cancel, so the spin speeds up or slows down and the axis can precess. A perfect sphere feels no YORP. Extreme spin-up breaks asteroids apart.
- Almost no asteroid > 1 km spins faster than **~2 hours**: they are **rubble piles** held only by gravity, and would fly apart. Small ones can spin faster because they are single rocks with tensile strength.
- Spin-up makes "spinning top" shapes and can throw off material that forms a moon (1999 KW4; Dinkinesh, whose moon is a contact binary).
- Summary: densities 1.5–3.5 g cm⁻³; the outer belt is water-rich (hydrated clays); big asteroids are differentiated; most D > 100 m asteroids are rubble piles.

## 5. Meteorites
- Earth still gains ~10 000 kg of material a year.
- **Meteor / fireball / bolide**: the glowing streak (a bolide explodes). **Meteorite**: the rock that lands. **Fall** = seen coming down; **find** = found on the ground.
- Mostly fragments of small asteroids; a few from big differentiated bodies (Vesta, the Moon, Mars). The Solar System's age comes from dating **CAIs** (calcium–aluminium-rich inclusions) in chondrites.
- **Stony** (> 90 %): **chondrites** have never melted and contain **chondrules** (melted droplets); they preserve the protosolar composition. **Achondrites** have no chondrules; they come from melted, differentiated bodies (crusts and mantles), are low in siderophile elements (Fe, Co, Ni), high in lithophile ones (Al, Ca, Na, Mg) and look like basalt.
- **Iron** and **stony-iron** (pallasites) are < 10 % of falls but over-represented in collections because they're easy to spot and survive weathering. They come from the **cores** of differentiated bodies.
- **HED meteorites** (Howardites, Eucrites, Diogenites) come from **4 Vesta** (confirmed by Dawn); ~6 % of all meteorites. One explanation for all three: different depths of one crust, mixed by impacts.

## 6. Missions (background only, but useful examples)
NEAR-Shoemaker (Eros, landed); Hayabusa (Itokawa, first sample return 2010); **Dawn** (Vesta: HED parent, ~200 km iron core; Ceres: 40 km icy salty crust, maybe a liquid layer, bright salt deposits); Hayabusa 2 (Ryugu); OSIRIS-REx (Bennu); Psyche (metal asteroid); **DART** hit Dimorphos in 2022 and changed its orbital period by 33 min; Hera follows up.

## 7. Comets
- Icy bodies that release gas and dust near perihelion; mostly H₂O ice plus dust; leftovers from outer-planet formation.
- Parts:
  - **Nucleus**: the solid body, a few km (largest a few tens of km), often bi-lobed. Very dark (Halley reflects ~4 %), porous (~60 % empty), density **0.4–0.6 g cm⁻³**. Roughly half ice, half dust; the ice is ~90 % H₂O, ~5 % CO, plus CO₂, CH₄, NH₃.
  - **Coma**: cloud of sublimated gas, ~10⁵ km across, inside a hydrogen halo ~10⁷ km. Sunlight breaks "parent" molecules into "daughters" (we usually see the daughters).
  - **Dust tail**: grains pushed away by **radiation pressure**. They follow "reduced gravity" orbits, so the tail is **curved**, lagging behind the comet. Seen by **reflected sunlight**.
  - **Ion (plasma) tail**: gas ionised by solar UV and electron impact, then picked up by the **solar wind**. Points **straight away from the Sun**. Glows by **resonance fluorescence** (CO⁺ is blue). Changes with the solar wind and can "disconnect" when the wind's magnetic field flips. Can be very long (Hyakutake's was ≥ 3.8 AU, detected by Ulysses).
- **β = $F_{\text{rad}}$ / $F_{\text{grav}}$** for a dust grain. Both forces go as 1/R², so β doesn't depend on distance. β < 1: bound orbit; β = 1: straight line (~1 μm grains); β > 1: hyperbolic orbit, blown out of the Solar System. Smaller (lighter) grains have bigger β.
- **Lifetimes**: activity lifetime a few thousand years (runs out of ice, becomes "extinct"); dynamical lifetime 1–100 Myr (planet encounters). Only 10 % survive 50 perihelia.
- **Naming**: C/ = long period, P/ = periodic (< 200 yr), numbered once confirmed (1P/Halley); D/ = lost; X/ = unreliable orbit.
- **Halley**: first comet with a predicted return (~76 yr), by Edmond Halley using Newton's laws.
- **Missions**: Giotto (Halley 1986, UCL/MSSL instrument; very dark nucleus), Deep Impact (hit Tempel 1), Stardust (returned dust from Wild 2 in aerogel), **Rosetta** (67P, 2014–16: lander Philae, ROSINA found many new molecules, exposed water ice, cliff collapses), Comet Interceptor (launch 2029, a pristine long-period comet).

### Short-period vs long-period comets
| | Short-period | Long-period |
|---|---|---|
| Period | < 200 yr | > 200 yr |
| Semi-major axis | < 40 AU | > 40 AU |
| Orbits | Mostly prograde, near the ecliptic | **Isotropic** (any inclination) |
| Source | **Kuiper belt** | **Oort cloud** |

## 8. Other minor bodies
- **Main-belt comets (MBCs)**: asteroid-like orbits (outer belt) but show comet-like dust tails. Some activity repeats at the same point in the orbit (seasonal ice sublimation); one-offs are probably impacts. Only buried water ice could survive there.
- **Centaurs**: between the giant planets (~5–30 AU). Unstable orbits (lifetime < 10 Myr), mostly from the Kuiper belt; on their way to becoming short-period comets. Some are active (2060 Chiron, 29P).
- **Kuiper belt / TNOs**: from 30 AU out; icy bodies; ~10× wider and ~200× more massive than the asteroid belt; dwarf planets **Pluto, Haumea, Makemake, Eris**. Many in resonance with Neptune (Pluto is in **2:3**). The **scattered disk** has unstable eccentric orbits and feeds short-period comets: **KBO → Centaur → short-period comet**.
- **Triton** orbits Neptune **retrograde**: almost certainly a captured KBO (geysers, maybe an ocean).
- **Arrokoth**: furthest object visited (44.6 AU, New Horizons 2019); a gently merged contact binary with few craters.
- **Sednoids** (perihelion > 50 AU, a > 150 AU, e.g. Sedna): can't be Kuiper belt; maybe inner Oort cloud; their clustered orbits hint at a "Planet 9".
- **Oort cloud**: a hypothesised **spherical** cloud at 10⁴–10⁵ AU (halfway to α Centauri), inferred from long-period comets arriving from all directions. Inner disk-like **Hills cloud** plus outer spherical cloud. Icy bodies scattered out by the giant planets and then randomised by passing stars and the Galactic tide. It marks the gravitational edge of the Solar System.

## 9. Where did Earth's water come from?
- Earth has more water than it should for where it formed. Idea: delivered by comets or asteroids.
- Test: compare the **D/H ratio** (deuterium to hydrogen). Most comets **don't match** Earth's oceans; 67P is the worst match. Main-belt comets might, but they're too faint to measure from Earth.

> [!check] Can you…
> - say what a mean motion resonance does and give three examples (Kirkwood gaps, Hildas, Pluto)?
> - tell the Nice model story in six steps?
> - compare C, S and M asteroids?
> - explain Yarkovsky vs YORP and the 2-hour spin barrier?
> - classify meteorites and link HEDs to Vesta?
> - describe the four parts of a comet and why each tail points where it does?
> - say what β means for dust grains?
> - link short-period comets to the Kuiper belt and long-period ones to the Oort cloud?

## 🚦 Rate this lecture
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[PS Specification|Planetary Sci specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "PS", "lec": 4})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
