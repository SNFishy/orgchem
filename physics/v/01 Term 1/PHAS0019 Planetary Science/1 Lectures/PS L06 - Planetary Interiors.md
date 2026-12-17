---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/PS", "phys/PS/L06"]
module: "PS"
lecture: 6
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L06"]]})
```
> [!tabs]
> **Notes** [[PS L06 Slides|Slides]] [[PS L06 Definitions|Defs]] [[PS L06 Equations|Eqns]] [[PS L06 Derivations|Derivs]] [[PS L06 Flashcards|Cards]] [[PS L06 Questions|Questions]] [[PS L05 - Planetary Rings|◀ L05]] [[PS L07 - Surface Processes (Part 1) Volcanism|L07 ▶]]

# L06 · Planetary Interiors

> [!lede]
> **Sources:** [[PS L06 - Planetary Interiors.pdf|PS L06 - Planetary Interiors]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 6, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "PS", "lec": 6, "strip": true, "word": "lecture"})
```
> [!summary] In one line
> We can't see inside planets, so we use quakes, meteorites, gravity and magnetic fields; rocky planets melted and separated into crust, mantle and core, small ones cool fastest, dynamos need a molten convecting core, radioactive decay dates rocks, and giant planets glow with leftover heat from slow contraction.

## 1. How we "see" inside a planet
We only directly see surfaces and atmospheres, which tell us little about > 99 % of the mass. Four indirect tools:
1. **Seismology** (quakes): only Earth, the Moon and Mars so far.
2. **Meteorites**: leftover building blocks (chondrites ≈ bulk planet; irons ≈ cores; achondrites ≈ crusts and mantles).
3. **Gravity field measurements**: show how mass is distributed inside.
4. **Magnetic fields**: a global field means a molten, conducting, convecting interior.

### Gravity fields
- Surface gravity depends on mass, size and density: Mars has about twice Mercury's mass but the same surface gravity (3.7 m s⁻²) because Mercury is denser.
- Measured by tracking a spacecraft's **Doppler shift**: Earth sends a radio signal, the spacecraft sends it back coherently, and tiny frequency changes show how gravity tugs the craft. **Mascons** (mass concentrations) reveal hidden structure.
- **Europa Clipper** will make many flybys at different distances from Jupiter. Europa's orbit is elliptical, so tidal stretching varies; how much it **flexes** tells us how much water there is, how deep, and how thick the ice is.

### Magnetic fields as clues
- A **dynamo** needs a conducting fluid with convection (thermal and compositional). The field depends on the size and density of the convecting core.
- **Ganymede** is the only moon with its own dynamo (iron core). Its aurorae rock less than expected, which shows an **induced field** from a salty subsurface ocean.

## 2. How rocky planets got their layers
- Early terrestrial planets were nearly uniform spheres of molten rock. Three heat sources:
  1. **Collisions** (kinetic energy of accretion and impacts)
  2. **Compression** (gravitational contraction)
  3. **Radioactivity** (U, K, Th, and short-lived ²⁶Al early on)
- The first two faded and the planets cooled; Earth cooled to iron's melting point within ~50 Myr. This first era is the **Hadean**.
- **Differentiation**:
  1. Start uniform (accreted nebula solids).
  2. Heat melts everything into a **magma ocean**.
  3. Within ~500 Myr dense Fe-rich metal **sinks** to form the **core**; light silicates **rise** and cool into the **crust**.
  4. Mantle convection and plumes re-melt the first crust, making a **secondary crust** (mostly basalt lava flows).
- **Differentiation doesn't happen everywhere**: only in bodies big enough to get hot enough to melt at least partly.

### The layers
- **Crust**: thin, lightest rocks (silicates), defined by **chemistry**.
- **Mantle**: heavier silicates; can be molten or solid.
- **Core**: Fe and Ni metal, liquid or solid.
- Defined by **mechanics** (how it flows) instead: the **lithosphere** is the rigid outer shell (crust + top of the mantle) that plate tectonics needs; under it the **asthenosphere** flows like a very viscous fluid.
- **Earth**: solid iron **inner core** (~7000 °C); liquid Fe/Ni **outer core** (2253 km thick) that convects to make the **geodynamo**, which shields us from solar wind and cosmic rays; mantle of hot, almost-solid rock.

### Rocks
| | **Basalt family (mafic)** | **Granite family (felsic)** |
|---|---|---|
| Colour | Dark | Light |
| Si content | ~40–50 % | ~70 % |
| Main minerals | **Olivine**, **pyroxene** (Fe, Mg rich) | **Feldspar**, **quartz** |
| Fine-grained (volcanic, cooled fast) | Basalt | Rhyolite |
| Coarse-grained (plutonic, cooled slowly underground) | Gabbro | Granite |
| Where | Dominates all terrestrial planets | Common only on Earth |
- **Igneous** rock forms when lava or magma cools; **plutonic** means solidified deep underground.
- Learn the mineral names and Si content, not the formulae.
- **O, Mg, Si, Fe** make up > 94 % of Earth's mass; add **Al and Ca** for > 97 %.

## 3. Cooling: small planets cool faster
- Heat is lost by **convection** (slow mantle flow), **conduction**, and **radiation** (thermal emission to space). Radioactive decay keeps adding heat.
- Heat content ∝ volume (4/3 πR³); heat loss ∝ surface area (4πR²). So **volume/area ∝ R**: a small planet has relatively more surface and cools faster. Mars cooled much faster than Earth; a Jupiter-sized body more slowly than a Mars-sized one.

## 4. Cores and magnetism
- A dynamo needs: (1) a **conducting** medium, (2) **convection**, (3) **rotation** (differential rotation).
- Global internal fields: Mercury, Earth, Jupiter, Saturn, Uranus, Neptune (and Ganymede).
| Body | Field? | Why |
|---|---|---|
| Earth | Yes | Big molten convecting core, fast rotation |
| Venus | No | Rotates too slowly (243 days) |
| Mars | Not now (crust has **remanent** magnetism) | Small core has frozen |
| Moon | Probably never | Core too small |
| Mercury | Yes, despite slow rotation | Core is huge; S and Si lower iron's melting point; lower pressure; still holds heat |
- **Earth's field isn't a permanent magnet**: the seafloor on either side of mid-ocean ridges shows stripes of **reversed** magnetisation, so the field flips over time. A conducting liquid outer core can carry the needed currents.
- **Mars**: magnetised crust shows a past dynamo; no global field now, which may be why it lost its atmosphere to the solar wind.
- **Moon**: small magnetised regions, often **opposite large impact basins** or at swirls like Reiner Gamma.

## 5. Seismology
- **P-waves** (primary, pressure): **longitudinal** compression; travel through **solids and liquids**; fastest.
- **S-waves** (secondary, shear): **transverse**; **can't travel through liquids**.
- **Hypocentre** (focus) = where the quake starts underground; **epicentre** = the point on the surface above it. The time gap between P and S arrivals gives the **epicentral distance Δ** (in degrees); three stations triangulate the location.
- Waves **refract** (Snell's law) wherever density changes; smooth changes bend paths into curves. Waves go faster in denser, more rigid rock (P-waves ~6–7 km s⁻¹ in crust vs 0.4–1.2 km s⁻¹ in dry sand).
- **Earth's liquid outer core**: S-waves don't get through it, giving a big **S-wave shadow zone**; P-waves do get through but are bent, giving a **P-wave shadow zone** (a ring between ~104° and 140°).
- **Mars (InSight, 2018)**: more but weaker marsquakes than expected; core radius ~1650 km, with a molten silicate layer above it (to ~1830 km). Machine learning matched seismic events to new impact craters.
- If a seismometer on Europa saw **only P-waves**, there would be a **liquid layer** (ocean) blocking S-waves.

## 6. What decides how a planet evolves
- **Size**: heat budget and cooling rate (volcanism, tectonics), gravity (keeping an atmosphere), solid or gas surface.
- **Chemistry**: colour and reflectivity, Fe for magnetism, volatiles for atmospheres, water for habitability.
- **Energy**: impacts (spin, tilt, even survival), tides heating the interior, radioactivity, differentiation.

## 7. Radiometric dating
- Oldest meteorites: **4.567 Gyr** ("4-5-6-7"): the age of the Solar System (a lower limit on planet ages).
- Good clocks need: (1) a **suitable half-life**, (2) **measurable amounts** today, (3) a **closed system** (nothing added or removed except parent → daughter).
- Decay: dN/dt = −N/τ, so **N = $N₀e^{-t/\tau }$**, with **τ = 1/λ** the time constant.
- Half-life: **t½ = τ ln 2**.
- With n daughters and N parents now (n = N₀ − N): **t = τ ln(n/N + 1)**.
- Useful pairs: ¹⁴C→¹⁴N (5.7 kyr), **²⁶Al→²⁶Mg (740 kyr, extinct; early heat source)**, ¹²⁹I→¹²⁹Xe (extinct), ⁴⁰K→⁴⁰Ar (1.3 Gyr), ⁸⁷Rb→⁸⁷Sr, ²³²Th→²⁰⁸Pb, ²³⁵U→²⁰⁷Pb (700 Myr), ²³⁸U→²⁰⁶Pb (4.5 Gyr). The long-lived ones heat Earth today.

## 8. Giant planet interiors
| | Jupiter | Saturn | Uranus | Neptune |
|---|---|---|---|---|
| Mass | 318 M⊕ | 95 M⊕ | 14.5 M⊕ | 17.1 M⊕ |
| Core | ~10 M⊕ | ~10 M⊕ | ~1 M⊕ | ~1 M⊕ |
| Interior | Mostly **metallic H** | Some metallic H | H₂ only; thick **ice mantle** (H₂O, CH₄, NH₃) | Same |
| Emitted / absorbed | ×2.0 | ×2.5 | ×1.1 | ×2.6 |
- All are fully differentiated, with rock/metal/ice cores (the "core" of core accretion). Uranus and Neptune formed further out with smaller cores, so they caught less gas.
- Hydrogen becomes **metallic** (conducting) above ~30 GPa. Helium may not dissolve in metallic H, so **helium rain** may heat Saturn.
- **Energy budget**: absorbed sunlight over πr² vs emission over 4πr². All except Uranus emit much more than they absorb. Internal sources: **contraction** (main), **differentiation** (sinking "rain" of He, C, Ne), tides (negligible), radioactivity (minor). Uranus's low output is a mystery (inhibited convection?), as is Neptune's high output (diamond rain?).
- Gravitational energy of a uniform sphere: **U = −3GM²/5R**. Shrinking releases heat: dU/dt = (3GM²/5R²)dR/dt. Jupiter's excess ~6 × 10¹⁷ W means it shrinks by **~0.6 mm per year**.

## 9. Hydrostatic equilibrium
- Gravity pulling in balances pressure pushing out: **dP/dr = −Gm(r)ρ(r)/r²**.
- With dm = 4πr²ρ dr: dP/dm = −Gm/(4πr⁴).
- No general solution, but since r < R everywhere, a lower limit on central pressure is $**P_{c}$ > GM²/(8πR⁴)** (right order of magnitude).

> [!check] Can you…
> - list four ways to probe interiors and explain gravity tracking?
> - describe differentiation step by step and say why it doesn't happen everywhere?
> - compare basalt and granite?
> - explain why small planets cool faster?
> - state dynamo requirements and explain each terrestrial planet's field?
> - use P- and S-waves to show Earth's outer core is liquid?
> - derive t = τ ln(n/N + 1) and t½ = τ ln 2?
> - derive U = −3GM²/5R, the contraction rate, and $P_{c}$ > GM²/8πR⁴?

## 🚦 Rate this lecture
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[PS Specification|Planetary Sci specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "PS", "lec": 6})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
