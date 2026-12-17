---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/PS", "phys/PS/L10"]
module: "PS"
lecture: 10
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L10"]]})
```
> [!tabs]
> **Notes** [[PS L10 Slides|Slides]] [[PS L10 Definitions|Defs]] [[PS L10 Equations|Eqns]] [[PS L10 Derivations|Derivs]] [[PS L10 Flashcards|Cards]] [[PS L10 Questions|Questions]] [[PS L09 - Planetary Magnetospheres|◀ L09]] [[PS L11 - Exoplanets|L11 ▶]]

# L10 · Planetary Atmospheres

> [!lede]
> **Sources:** [[PS Problem Sheet 4 - Surface Processes - Model Answers.pdf|PS Problem Sheet 4 - Surface Processes - Model Answers]] · [[PS L10-L11 - Planetary Atmospheres and Exoplanets.pdf|PS L10-L11 - Planetary Atmospheres and Exoplanets]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 10, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "PS", "lec": 10, "strip": true, "word": "lecture"})
```
> [!summary] In one line
> A body keeps an atmosphere if its gas is too slow to escape its gravity; its temperature is set by sunlight in = heat out (plus any greenhouse effect), pressure falls off exponentially with a scale height H = kT/(mg), temperature layers come from where energy is absorbed, and winds are driven by pressure differences and bent by the Coriolis effect into jets, Hadley cells, belts and storms.

## 1. What is an atmosphere?
- Gas (atoms or molecules) **gravitationally bound** to a solid body. A comet's coma is **not** bound, so it isn't an atmosphere.
- The gas doesn't all fall to the ground because of its **thermal kinetic energy**: some particles always move upwards against gravity.
- Fewer particles reach large heights, so **density falls with height**.
- If the particles' kinetic energy beats the depth of the gravitational potential well, they **escape**.
- So whether a body keeps an atmosphere depends on:
  - its **surface temperature** (sets the particles' kinetic energy);
  - its **size and mass** (sets the gravitational potential energy).

## 2. Atmospheres of the Solar System (overview)
- **Jupiter, Saturn, Uranus, Neptune**: **primary** atmospheres of H₂, He, CH₄, NH₃, captured from the nebula. Little evolution, no real surface, little escape.
- **Venus, Earth, Mars, Titan**: **secondary** atmospheres of CO₂, N₂, O₂, CH₄, made by **outgassing** from the surface, and shaped by escape (including hydrodynamic escape).
- **Pluto, Triton, Io, Enceladus**: **tenuous** atmospheres from surface ice vapour and internal sources.
- **Mercury, the Moon, icy Galilean and Saturnian moons**: only **exospheres**, driven by the solar wind or magnetosphere hitting the surface. Mercury's is partly there only because the solar wind bombards its poles.

> [!important] Composition you need to remember
> - **Gas giants**: mostly **hydrogen**, then **helium**.
> - **Uranus and Neptune**: also **methane**, which (with N) gives them their **blue** colour.
> - **Venus and Mars**: dominated by **CO₂**.
> - **Earth, Titan and Pluto**: mostly **N₂**.

## 3. Pressure units and atmospheric mass
- 1 hPa = 100 Pa. Mean surface pressure at Earth ≈ 100 000 Pa = 1000 hPa = **1 bar** (bar is not SI but atmospheric scientists use it).
- Above every 1 cm² of Earth's surface is about 1.03 kg of air (a weight of ~10 N).
- **Mass of an atmosphere**: pressure = weight per area, so $**M_{a}$tm = p₀ × 4πR² / g**.
- For scale (no need to learn): Venus ~90 bar (like ~1 km under water), Titan 1.4 bar, Earth 1 bar, Mars ~7 × 10⁻³ bar, Pluto and Triton ~10⁻⁵ bar, Mercury ~10⁻¹⁴ bar.

## 4. What sets a body's temperature?
- **Thermal equilibrium**: power in = power out, so temperature doesn't change with time. (Real bodies have spatial gradients; here we treat the body as **isothermal**.)
- If the main heating is sunlight and the main loss is thermal radiation: **absorbed solar power = emitted thermal power**.
- Treat the body as a **blackbody** emitter (emissivity 1 at all wavelengths and angles).
- Solar flux falls as an **inverse square**: double the distance, a quarter of the power per unit area.

### The solar constant
- Take the Sun as a blackbody at T ≈ 5780 K. Stefan–Boltzmann: power per area = σT⁴, σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴.
- Total solar output: L = σT⁴ × 4πR☉² = 3.85 × 10²⁶ W (R☉ = 6.955 × 10⁸ m).
- Spread over a sphere of radius 1 AU: **F = L/(4π(1 AU)²) ≈ 1370 W m⁻²**, the **solar constant** (about one electric kettle per square metre; no need to learn the number).

### Effective (equilibrium) temperature
- Sunlight is intercepted over the **projected area πa²**; a fraction **A (albedo)** is reflected.
- Heat is radiated from the **whole surface 4πa²**.
- Balance: $**4\pi a²\sigma T_{e}$⁴ = πa² F(1 − A)/R²**, with R in AU.
- So $**T_{e}$ = [F(1 − A)/(4σR²)]${}^{1/4}$**. The radius **cancels**.

| | R (AU) | A | $T_{e}$ (K) | measured (K) |
|---|---|---|---|---|
| Venus | 0.72 | 0.77 | 227 | 230 |
| Earth | 1.00 | 0.30 | 256 | 250 |
| Mars | 1.52 | 0.15 | 216 | 220 |
| Jupiter | 5.20 | 0.58 | 98 | 130 |

- Good agreement for Venus, Earth and Mars (these are cloud-top / effective temperatures, not surface ones).
- **Jupiter is hotter than predicted**: it must have an **internal heat source**.

## 5. The greenhouse effect
- The Sun's and Earth's blackbody curves barely overlap: sunlight is mostly **visible/UV**, Earth's emission is **infrared**.
- Earth's atmosphere absorbs **weakly** at visible wavelengths but **strongly in the IR**, apart from a few **windows** (e.g. 8–9 μm and 11–13 μm, where the ocean surface can be seen from space).
- So sunlight reaches the ground, but part of the outgoing IR is absorbed by the air, heating it: the **greenhouse effect**.
- Changing greenhouse-gas abundances (e.g. CO₂ released from fossil fuels) changes the effect, so the climate changes. (Climate modelling is beyond this course.)
- In an IR view of Earth (e.g. from OSIRIS-REx) the surface shows through only in the windows; elsewhere you see the cold atmosphere. A water-vapour channel (6.2 μm) shows the moisture, not the ground.

## 6. Pressure with altitude: scale height
- **Scale height H**: the height over which pressure (or density) falls by a factor **e** (to 36.8 %).
- **H = kT/(mg)**: bigger for **hot** gas, **light** molecules and **weak** gravity.
- **p = p₀ $e^{-z/H}$** (T and g taken constant).
- Earth: H ≈ **8 km**. Titan: ≈ **21 km**. Pluto: ≈ **60 km**. Large H means the atmosphere is seen extending far above the surface (Titan is also smaller than Earth, which adds to this).

> [!tip] Where it comes from (no need to learn the derivation)
> Hydrostatic equilibrium dp/dz = −ρg, with the ideal gas law ρ = pm/(kT), gives dp/p = −(mg/kT)dz, so p = $p₀e^{-mgz/kT}$.

## 7. Stability and the lapse rate
- **Stability** is the tendency of the atmosphere to resist or enhance vertical motion. It depends on how temperature changes with height (the **lapse rate**).
- A rising air parcel moves into lower pressure and **expands**. Expanding does **work**, which lowers its kinetic energy and so its **temperature**.
- Parcels are big, so mixing with surrounding air is negligible: no heat is exchanged. The process is **adiabatic**.
- **Lapse rate**: the rate at which temperature falls with altitude, Γ = −dT/dz.
- Ignoring condensation you get the **dry adiabatic lapse rate**, about **10 °C per km** on Earth ($\Gamma _{d}$ = g/$c_{p}$).
- If the real air cools faster than the adiabatic rate, a rising parcel stays warmer than its surroundings and keeps rising: **unstable** (convection). If it cools more slowly, the parcel sinks back: **stable**.

## 8. Thermal structure of an atmosphere
What shapes the temperature profile (overview, not to learn word for word):
1. Sunlight absorbed and scattered in the upper atmosphere.
2. Internal heat (giant planets), or surface radiation and convection (terrestrial planets).
3. Layers cooling by radiating to space.
4. Chemistry at different heights changing composition and opacity.
5. Clouds and haze changing opacity and releasing latent heat.

> [!important] Earth's layers (learn the general profile and rough heights)
> - **Troposphere** (0 to ~10–15 km): temperature **falls** with height; weather and clouds of condensable trace gases; minimum at the **tropopause**.
> - **Stratosphere** (to ~50 km): temperature **rises** (ozone absorbs UV); maximum at the **stratopause**.
> - **Mesosphere** (to ~85 km): temperature falls again, giving a second minimum at the **mesopause** (also on Titan); roughly isothermal in many planets.
> - **Thermosphere** (above ~85–90 km): solar UV/X-ray absorption, temperature **rises** strongly with height.
> - **Exosphere**: the outermost layer, where particles can escape to space.

- Heights vary, especially the tropopause; day–night differences of 5–10 K in the troposphere.
- Other bodies (Jupiter, Mars, Titan…) share the same broad pattern with different details.

## 9. The ionosphere
- Coexisting with the thermosphere: **high densities of electrons and ions** made by solar **UV and X-rays** (plus meteor trails). It is a **plasma**: a net-neutral gas of charged particles.
- A plasma has a natural (resonant) frequency, the **plasma frequency** $\omega _{p}$ = √($N_{e}$ e²/($\varepsilon ₀m_{e}$)) (no need to learn the formula).
- **EM waves with ω ≤ $\omega _{p}$ are reflected.** That's how the ionosphere was discovered: radio signals travelled much further round the curved Earth than they could in a straight line, so they had to bounce off an ionised layer.
- Electron density changes with altitude, time of day (the D and F1 layers vanish at night), season and solar activity.
- The ionosphere couples to the magnetosphere if the body has one (L09).

## 10. Winds and the Coriolis effect
- Winds blow from **high to low pressure** to even it out.
- On a rotating planet a **fictitious** force appears in the rotating frame: the **Coriolis force $F_{c}$ = −2m Ω × v**. It vanishes in an inertial frame.
  - It is always **perpendicular** to the motion.
  - Motion is deflected to the **right in the northern** hemisphere and to the **left in the southern**.
- Air feeling only Coriolis would go round **inertial circles** (clockwise in the north, anticlockwise in the south), at the **Coriolis frequency f = 2Ω sin φ** (φ = latitude), radius R = v/f. (Know the definitions; no need to learn the formulae.)
- On a rotating planet Coriolis competes with (1) **pressure gradients**, the only real force, and (2) the **centrifugal** force (also perpendicular to motion, parallel or anti-parallel to Coriolis).

### Cyclones and anticyclones
- **Cyclone**: **low** pressure. Air converges at the surface and **rises**. Turns **anticlockwise in the north**, clockwise in the south.
- **Anticyclone**: **high** pressure. Air **sinks** and diverges at the surface. Turns **clockwise in the north**, anticlockwise in the south.
- **Geostrophic approximation**: in a large system the pressure-gradient force (inwards to the low) balances Coriolis, so the wind flows **along** the isobars round the low, not straight into it. The sense reverses between hemispheres.

## 11. Global circulation
### Thermal wind and jet streams
- With the spin axis roughly perpendicular to the Sun–planet line, the **equator is heated more than the poles**.
- That temperature gradient gives a **pressure gradient**: high pressure in the warm air near the equator (at height).
- The pressure-gradient force pushes air **poleward**, Coriolis deflects it, and the result is a **westerly** (eastward-blowing) **thermal wind** in **both** hemispheres, because both forces swap direction across the equator.
- The thermal wind makes a west-to-east circulation at mid-latitudes: the **jet stream**, which wanders in latitude as it interacts with weather systems.
- No Coriolis, no deflection: **Venus** rotates very slowly (the slides quote 166 Earth days; its sidereal rotation is 243 days), so its winds flow round the planet E–W with **no Hadley cells**. On fast rotators like **Jupiter** (9 h 56 min) the effect is extreme.

### Hadley cells
- Warm air **rises at the equator**, flows **poleward** aloft, sinks, and returns towards the equator at the surface.
- Rising warm, moist air cools and its water **condenses**: heavy rain near the equator.
- On Earth Coriolis stops one cell reaching the pole: each hemisphere has **three cells**.
- On **rapid rotators** the north–south flow is deflected even more, giving **many cells per hemisphere**: Jupiter's and Saturn's **belts and zones**.

## 12. Other atmospheres (a brief tour)
- **Venus**: weak Coriolis, E–W winds, no Hadley cells. Akatsuki saw a huge **stationary gravity wave** in the upper clouds (65–70 km) above **Aphrodite Terra** (~5 km high), like a standing wave behind a rock in a stream.
- **Mars: condensation flow**. Surface pressure (e.g. at Curiosity) changes with season because **CO₂ freezes onto the winter polar cap and sublimes from the summer one**. The curve is asymmetric partly because Mars's orbit is eccentric; most sublimation happens in **southern summer, at perihelion**.
- **Jupiter and Saturn**: coloured bands are clouds at different heights, organised by fast rotation (~10 h). **Light bands = zones, dark bands = belts**. Jupiter: white **NH₃** clouds at the top of the troposphere, brown/red possibly **NH₄SH** ~50 km below, white **H₂O** clouds ~100 km below. Red colouring is still poorly understood (S, P, C? hydrocarbons made by sunlight or lightning?). Saturn is twice as far away, colder, so its clouds form deeper: more **subdued** colours.
- **Great Red Spot**: covers ~10° of latitude, centred at 22° S, 15 000–26 000 km across; at least **300 years old**; **cooler** than its surroundings; turns **anticlockwise** (an **anticyclone** in the south) every ~6 days; drifts west at a few m/s. It needs an energy source or it would fade in a few years.
- **Saturn's north polar hexagon**: contains a cyclone; the shape may be a standing wave in the jet stream.
- **Uranus and Neptune**: blue because **methane gas absorbs red** light and methane clouds reflect blue. Very cold, so NH₃ and H₂O clouds form deep down and can't be seen. **Neptune's Great Dark Spots** are anticyclones like the GRS (GDS-89 had gone by 1994). Streaky high CH₄ ice clouds look like cirrus. Neptune's **internal heat** makes it more active than Uranus (though Uranus livens up near equinox).
- **Impacts**: Comet **Shoemaker–Levy 9** (broke up inside Jupiter's Roche limit in 1992; 21 fragments hit at 60 km/s in July 1994) left dark scars for months and changed the local composition and temperature. Another impactor (200–500 m) hit Jupiter in July 2009, leaving an ~8000 km scar found by an amateur.
- **Pluto**: distance from the Sun varies from **29.7 to 49.3 AU**, so sunlight varies by (49.3/29.7)² ≈ **2.8 times**. Its atmosphere was found in 1988–89, near perihelion; since then it has been cooling. It has a **condensation flow** like Mars, and the atmosphere is expected to **freeze onto the surface**, not returning to today's level until ~2237. Scale height ~60 km.

> [!check] Can you…
> - explain what decides whether a body keeps an atmosphere?
> - say what the gas giants, ice giants, Venus, Mars, Earth, Titan and Pluto's atmospheres are mostly made of?
> - derive and use $T_{e}$ = [F(1 − A)/(4σR²)]${}^{1/4}$, and explain why Jupiter is warmer than predicted?
> - explain the greenhouse effect using the Sun's and Earth's spectra?
> - define and use the scale height, and find an atmosphere's mass from its surface pressure?
> - explain the adiabatic lapse rate and atmospheric stability?
> - sketch Earth's temperature profile and name the layers and boundaries?
> - explain how the ionosphere reflects radio waves?
> - explain the Coriolis effect, cyclones, anticyclones, the thermal wind, jet streams and Hadley cells?
> - describe Venus's, Mars's, Jupiter's, Saturn's, Neptune's and Pluto's atmospheric features?

## 🚦 Rate this lecture
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[PS Specification|Planetary Sci specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "PS", "lec": 10})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
