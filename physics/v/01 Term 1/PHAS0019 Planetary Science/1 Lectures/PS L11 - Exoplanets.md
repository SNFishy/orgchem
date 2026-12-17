---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/PS", "phys/PS/L11"]
module: "PS"
lecture: 11
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L11"]]})
```
> [!tabs]
> **Notes** [[PS L11 Slides|Slides]] [[PS L11 Definitions|Defs]] [[PS L11 Equations|Eqns]] [[PS L11 Derivations|Derivs]] [[PS L11 Flashcards|Cards]] [[PS L11 Questions|Questions]] [[PS L10 - Planetary Atmospheres|◀ L10]]

# L11 · Exoplanets

> [!lede]
> **Sources:** [[PS L10-L11 - Planetary Atmospheres and Exoplanets.pdf|PS L10-L11 - Planetary Atmospheres and Exoplanets]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 11, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "PS", "lec": 11, "strip": true, "word": "lecture"})
```
> [!summary] In one line
> Exoplanets orbit other stars; we mostly find them indirectly, by the star's Doppler wobble (radial velocity, Δλ/λ = Δv/c) or the dip in its light when the planet transits (depth ($R_{p}$/R*)²), plus secondary eclipses, direct imaging, transit timing variations and microlensing, and transits let us probe hot Jupiters' atmospheres, day–night contrasts and escaping gas.

## 1. What and why
- **Exoplanets** orbit stars other than the Sun.
- First: a planet round a **pulsar** (1992). First round a **normal (Sun-like) star**: **51 Pegasi b** (1995; Nobel Prize 2019).
- Naming: a **lower-case letter** after the star's name (51 Peg **b**).
- We can't resolve their disks: they are far too distant. Light from individual planets has been isolated only in a few cases.
- Why study them: how planets form, how diverse they are, and whether the Solar System is unusual.

## 2. Radial velocity (Doppler spectroscopy)
- The **first** successful method.
- Star and planet orbit their **common centre of mass**. As the star moves towards and away from us, its spectral lines are **Doppler shifted**.
- **Δλ/λ = Δv/c** (both sides are ratios: use the same units top and bottom).
- We only measure the **line-of-sight** part of the velocity: the true orbital speed only if the orbit is **edge-on**. In general we get v sin i, so the planet's mass is a **minimum** (m sin i).
- **Biases**: favours **massive** planets, planets **close** to their star, and orbits seen near **edge-on**.
- So the first discoveries were dominated by **hot Jupiters**: giant planets at **< 0.05 AU**, heated to **1000–2000 K**. Hot and close is also good for detecting atmospheres.

> [!example] 51 Pegasi b
> Semi-amplitude 55.65 m/s, period 4.231 days, nearly circular (e = 0.014). The slide says a line at rest at 500.00000 nm reaches 500.00031 nm. Check: Δλ = 500 × 55.65/(3 × 10⁸) ≈ 0.00009 nm, so 55.65 m/s actually gives 500.00009 nm (500.00031 nm would need ~190 m/s). Use Δλ/λ = Δv/c and trust your own working.
> Compared with the Solar System (small rocky planets close in, giants far out), 51 Peg has a giant **close** to its star.

## 3. Transits
- The **second** successful method: the planet crosses the star's disk as seen from Earth and **blocks** some of its light.
- Early RV discoveries met some scepticism; a transit **in step with the Doppler phase** proved they were planets. **HD 209458b** (1999) was the first seen to transit.
- **Photometry** measures brightness as **flux** (energy/time/area); **luminosity** is energy/time.
- A transit has **ingress** (moving onto the disk), **full transit**, and **egress** (leaving).
- **Impact parameter b** (0 ≤ b ≤ 1): the perpendicular distance of the transit chord from the star's centre, in units of R*.
- **Transit depth**: ΔF/F₀ = (F₀ − $F_{t}$ransit)/F₀ = **($R_{p}$/R*)²**, the ratio of disk areas. This is almost exact because the star–planet distance is tiny compared with our distance to them.
- Starlight passing through the planet's atmosphere during transit picks up **absorption lines**, revealing its composition (**transmission spectrum**).
- Seeing transits at all means the orbit is nearly **edge-on**.

## 4. Secondary eclipse
- Harder: the planet passes **behind** the star. Any transiting planet in a circular orbit also does this.
- Total brightness drops by the planet's own light. The size of the drop depends on the **relative sizes** and **relative brightnesses** of planet and star at that wavelength.
- **Planet's spectrum = (star + planet, just before/after) − (star alone, during eclipse).** The photons are separated **in time**, not in space.
- In the **infrared** this gives the planet's atmospheric composition and temperature gradient; in the **visible**, its **albedo**.

## 5. Direct imaging and other methods
- **Direct imaging** is easiest in the **infrared**, where a planet's brightness is closest to its star's. Example: **HR 8799**, four planets round a young (~30 Myr) star; their photometry suggests clouds.
- **Transit timing variations (TTV)**: transits arrive early or late because **another planet** (which may not transit) is tugging on the transiting one.
- **Gravitational microlensing**: a planet's gravity **magnifies** the light of a background star. Works for planets **far** from their star.
- (Other methods exist, e.g. astrometry and pulsar timing: background only.)
- Discoveries have **exploded** since 1995, thanks to Kepler, ground surveys and TESS.

## 6. Exoplanet atmospheres
- (You don't need the catalogue names.)
- Individual molecules have so far been identified mainly in **hot Jupiters**.
- A planet with roughly **solar** composition heated above 1000 K should be dominated by **H₂, H₂O, CO and/or CH₄**. All four have been seen in hot Jupiters, plus atomic **sodium**; **potassium** in XO-2b.
- **Hazes** have been inferred (HD 189733b), and even **quartz crystals** (WASP-17b). Methane in HD 189733b was shown by matching models to the transmission spectrum.

## 7. Day–night temperature differences
- Hot Jupiters are almost certainly **tidally locked** (L01/L02): one side always faces the star.
- Do their atmospheres carry heat round and even things out, or are there huge contrasts? **Both happen**:
  - **HD 189733b**: "only" ~200 K difference (~1200 K day, ~970 K night): efficient heat transport.
  - **υ (Ups) Andromedae b**: more than **1000 K** difference.

## 8. Atmospheric escape
- **HD 209458b**: escaping **atomic hydrogen** seen in the **Lyman-α** line during transit. The hydrogen cloud reaches up to ~**4 planetary radii**, beyond the **Roche lobe**.
- **Jeans escape** (thermal) **can't** explain it. Other processes: **radiation pressure**, **charge exchange**, **stellar wind** interaction.
- Escaping **O, C and Si** have also been detected.

## 9. Missions (background only)
- After CoRoT and Kepler: NASA's **TESS** (2018, transits of ~100 000 nearby stars) and ESA's **CHEOPS** (2019, studying known planets).
- ESA's **PLATO** (26 small cameras, up to a million stars; launch 2026) and **ARIEL** (atmospheres of hundreds of planets; launch 2029).

> [!check] Can you…
> - say what an exoplanet is, and name the first ones found?
> - explain the radial velocity method and use Δλ/λ = Δv/c, including the effect of orbital tilt?
> - explain why early discoveries were hot Jupiters (detection biases)?
> - derive the transit depth ($R_{p}$/R*)² and explain ingress, egress and impact parameter?
> - explain how a secondary eclipse gives the planet's own spectrum?
> - describe direct imaging, transit timing variations and microlensing?
> - say which molecules have been found in hot Jupiter atmospheres, and how?
> - explain day–night temperature contrasts and atmospheric escape on hot Jupiters?
> - find an exoplanet's temperature from its star's luminosity and its distance?

## 🚦 Rate this lecture
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[PS Specification|Planetary Sci specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "PS", "lec": 11})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
