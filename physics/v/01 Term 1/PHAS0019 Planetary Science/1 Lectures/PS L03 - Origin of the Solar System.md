---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/PS", "phys/PS/L03"]
module: "PS"
lecture: 3
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L03"]]})
```
> [!tabs]
> **Notes** [[PS L03 Slides|Slides]] [[PS L03 Definitions|Defs]] [[PS L03 Equations|Eqns]] [[PS L03 Derivations|Derivs]] [[PS L03 Flashcards|Cards]] [[PS L03 Questions|Questions]] [[PS L02 - Orbital Dynamics and Tidal Effects|◀ L02]] [[PS L04 - Minor Bodies|L04 ▶]]

# L03 · Origin of the Solar System

> [!lede]
> **Sources:** [[PS L03 - Origin of the Solar System.pdf|PS L03 - Origin of the Solar System]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 3, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "PS", "lec": 3, "strip": true, "word": "lecture"})
```
> [!summary] In one line
> A cold molecular cloud collapsed, spun up and flattened into a disk; solids condensed out depending on temperature (rock and metal inside the snow line, ices outside), grew into planetesimals and planets, and the leftovers are today's asteroids and comets.

## 1. Where the elements came from
- First stars (Population III) were huge, lived fast, died young and seeded gas with new elements.
- **Low-mass stars** (≲ 2.5 M☉, like the Sun): fuse H → He by the **proton–proton chain** (4 protons → 1 helium nucleus + energy). When core hydrogen runs out (Sun: in 5 billion years) the core contracts, a hydrogen shell ignites, and the star swells into a **red giant** (~100× bigger). Then helium fuses by the **triple-alpha** reaction (3 He → C) at 100–200 million K: this makes most of the Universe's **carbon**. The star ends as a **white dwarf** after shedding its outer layers (planetary nebula).
- **High-mass stars** (≳ 8 M☉): carry on C → Ne → O, Mg → Si → **Fe**. Iron is the most stable nucleus, so fusion stops; the core collapses to a **neutron star** (or **black hole**) and a **supernova** blows off the rest.
- Elements heavier than iron are made by **neutron capture** in supernovae (the **r-process**).
- So life's elements, CHNOPS, are stardust.

## 2. Stars on the HR diagram
- The **Hertzsprung–Russell diagram** plots luminosity against spectral type (temperature). Most stars sit on the **main sequence**, where hotter = brighter = more massive.
- Spectral classes, hot to cold: **O B A F G K M** (each split 0–9). The Sun is **G2V**. M stars are ~75 % of all stars and live longest.

## 3. The interstellar medium and molecular clouds
- ISM: 98 % H and He by mass, 2 % "metals" (half of these in dust).
- **Molecular clouds** are the densest, coldest (~10 K) parts, mostly **H₂**. H₂ is hard to see (no dipole moment), so we trace it with **CO**. Giant molecular clouds are > 100 light years across.
- Turbulence makes filaments; gravity breaks them into clumps that collapse into stars. We see them in the **infrared** because dust hides them in visible light.

## 4. What any formation theory must explain
1. All planets orbit the same way, and the Sun spins the same way.
2. Most planets spin prograde (not Venus).
3. Orbits are nearly circular and close to the ecliptic.
4. Most moons orbit the same way their planet spins.
5. The Sun has ~99 % of the mass, but the planets (Jupiter and Saturn) have most of the angular momentum.
6. Inner planets are rocky; outer ones are giants.
7. Short-period comets are in the ecliptic; long-period ones come from all directions.
8. Giant planets all have ring and moon systems.

## 5. The solar nebula theory (Kant and Laplace)
1. A cloud **collapses** under gravity.
2. **Conservation of angular momentum** makes it spin faster and **flatten into a disk**; the centre heats up into the protosun.
3. Dust grains **condense** out of the cooling gas.
4. Grains stick together (**accretion**) into **planetesimals**, then **protoplanets** (embryos).
5. Giant planet cores grab gas from the nebula (mini solar systems with their own disks and moons).
6. The young Sun's wind clears the remaining gas.
7. Leftover planetesimals are today's **asteroids and comets**.
- **T Tauri stars** (and warmer **Herbig Ae/Be** stars) are young stars still contracting, powered by gravitational energy, with disks around them. This is the stage where planets form, and it may be how angular momentum got from the star to the disk.
- We actually see **protoplanetary disks** (Hubble in Orion; ALMA's image of **HL Tauri** with rings and gaps; JWST's L1527).

## 6. Condensation sequence and the snow line
| Distance | Temperature | What condenses |
|---|---|---|
| < 0.2 AU | > 2000 K | Nothing: too hot |
| 0.2–3 AU | < 2000 K | Refractory minerals (CaO, Al₂O₃), Fe–Ni metal, silicates (rock) |
| 5–30 AU | < 200 K | Rock and metal **plus ices**: H₂O, CO₂, CH₄, NH₃ |
- In order of cooling: refractory oxides (> 1500 K) → Fe–Ni and Mg silicates such as enstatite (~1300 K) → hydrated minerals (400–500 K) → **water ice (150–170 K)** → methane ice (~50 K).
- The **snow line** is where water ice can form (~150–170 K). Beyond it there is far more solid material (ices are made of the commonest elements), so cores grow big fast. That's why giant planets formed out there.
- The **soot line** is where carbon stays solid; Earth formed inside it, so it's carbon-poor (and water-poor: only 0.1 % water by mass).
- This "equilibrium condensation" model matches planet compositions well, with exceptions: Mercury has a liquid iron core that seems to need FeS (it shouldn't have any), and Earth has more water than expected.

## 7. Making planets
**Core accretion** (preferred):
- Grains → planetesimals → a rock/ice core of ~10 M⊕, which then rapidly captures gas and opens a gap in the disk.
- Uranus and Neptune formed later when most gas was gone, so they have little H and He.
- Terrestrial planets grew slowly from rarer metals and silicates, with no ice or gas.
**Gravitational instability** (alternative, giant planets only):
- A massive disk becomes unstable and fragments directly into gas giants, like star formation. Faster than core accretion; maybe how very wide-orbit (> 30 AU) exoplanets form.

## 8. Migration: the Grand Tack
- Planets didn't stay where they formed.
- Jupiter migrated **inwards** from 3.5 AU to 1.5 AU, pushing material towards the Sun. Saturn followed, locked into a **2:3 resonance**, and the pair migrated back **outwards** ("tacked").
- This left the inner material in a narrow band (explaining small Mars), and Uranus and Neptune migrated outwards.

> [!check] Can you…
> - trace how carbon and iron were made?
> - list the observations a formation theory must explain?
> - describe the nebular theory step by step?
> - explain the snow line and why giants formed beyond it?
> - compare core accretion with gravitational instability?

## 🚦 Rate this lecture
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[PS Specification|Planetary Sci specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "PS", "lec": 3})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
