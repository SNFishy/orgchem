---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/PS", "phys/PS/L09"]
module: "PS"
lecture: 9
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L09"]]})
```
> [!tabs]
> **Notes** [[PS L09 Slides|Slides]] [[PS L09 Definitions|Defs]] [[PS L09 Equations|Eqns]] [[PS L09 Derivations|Derivs]] [[PS L09 Flashcards|Cards]] [[PS L09 Questions|Questions]] [[PS L08 - The Sun and Solar Wind|◀ L08]] [[PS L10 - Planetary Atmospheres|L10 ▶]]

# L09 · Planetary Magnetospheres

> [!lede]
> **Sources:** [[PS L08-L09 - The Sun, Solar Wind and Planetary Magnetospheres.pdf|PS L08-L09 - The Sun, Solar Wind and Planetary Magnetospheres]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 9, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "PS", "lec": 9, "strip": true, "word": "lecture"})
```
> [!summary] In one line
> A magnetised planet blocks the solar wind with a magnetosphere (bow shock, magnetosheath, magnetopause, tail); charged particles gyrate, bounce and drift in it to form radiation belts and aurorae, while unmagnetised bodies interact through their surface or ionosphere, and moons like Io and Europa feed or reveal themselves through the field.

## 7. Planetary magnetic fields
- **Six planets** have global fields: Mercury, Earth, Jupiter, Saturn, Uranus, Neptune. Venus and Mars do not (Mars has local **crustal** fields).
- The fields come from **dynamos in the core** (see L06, interiors).
- All are **tilted and offset** from the spin axis **except Saturn**, which is almost perfectly aligned. That is hard to explain, because many dynamo models need a tilt.
- Earth's south magnetic pole is in the Northern Hemisphere. Jupiter, Saturn, Uranus and Neptune have the opposite polarity to Earth.
- Uranus (~59°) and Neptune (~47°) have large tilts, so their magnetospheres change shape strongly as they rotate.

## 8. Anatomy of a magnetosphere

From the Sun inwards:
1. **Bow shock**: forms because the solar wind is **supersonic**. The wind is slowed and deflected here.
2. **Magnetosheath**: the layer of **shocked solar wind** between the bow shock and the magnetopause.
3. **Magnetopause**: the outer boundary of the planet's field. It sits where the planet's field pressure balances the **dynamic + magnetic pressure** of the solar wind.
4. **Magnetosphere**: the region where the planet's field dominates. It is **compressed on the dayside** and stretched into a long **magnetotail** on the nightside.

### Why the giant planets have bigger magnetospheres

- They have stronger fields, **and** the solar wind further out has lower density and field strength, so lower dynamic and magnetic pressure. Lower pressure lets the magnetosphere expand.
- Typical magnetopause distances: Mercury ~1.5 $R_{p}$, Earth ~10 $R_{E}$, Jupiter ~80 $R_{J}$, Saturn and Uranus ~20, Neptune ~25.

### Jupiter

Near the equator, Jupiter's field lines are **stretched outwards**, not dipolar. Two reasons:
- **fast rotation** (< 10 hours);
- field lines **loaded with ionised mass** from **Io's volcanoes**.

### Ganymede
- **Ganymede** is the only moon with its own global magnetic field: a **magnetosphere inside Jupiter's magnetosphere**.
- Its polar field lines connect to Jupiter, while low-latitude field lines are closed. This shows up as different surface colours at the poles.

## 9. Charged particle motion (understand the terms, formulae given in the exam)

- **Lorentz force**: m dv/dt = q(E + v × B). With E = 0, F = q v × B, which is **always perpendicular to v**, so it does no work.
- In a uniform B along z, there is no force along the field, so the motion is a **helix**:
  - v⊥ gives the **circular** part (gyration);
  - v∥ gives steady motion **along** the field.
- |F| = qvB sin α, where **α is the pitch angle** (the angle between v and B): α = tan⁻¹(v⊥/v∥).
- **Gyroradius (Larmor radius)**: $r_{g}$ = m v⊥ / (qB)
- **Gyrofrequency**: $\omega _{g}$ = qB / m (does not depend on speed)

> [!example] Feel for the numbers
> A solar-wind proton at 1 AU with v⊥ = 400 km/s in B = 5 nT has $r_{g}$ = (1.67×10⁻²⁷ × 4×10⁵)/(1.6×10⁻¹⁹ × 5×10⁻⁹) ≈ 8×10⁵ m ≈ 800 km, and $\omega _{g}$ ≈ 0.5 rad/s. In Earth's ~30 μT equatorial surface field, $\omega _{g}$ ≈ 3×10³ rad/s.

### Magnetic mirrors and bounce motion

- **First adiabatic invariant, the magnetic moment**: μ = (½ m v⊥²)/B, i.e. perpendicular kinetic energy ÷ field strength. **μ is conserved.**
- As a particle moves into a **stronger** field, v⊥ must **increase** to keep μ constant.
- Total kinetic energy is also conserved, so **v∥ must decrease**. Eventually v∥ = 0 and the particle **reverses**: it "bounces" or **mirrors**.
- A field that is strong at both ends (like a dipole near the poles) is a **magnetic bottle**: particles bounce back and forth between the high-|B| ends.
- Combining μ and energy conservation gives **sin²α / B = constant**. A particle with equatorial pitch angle α₀ mirrors where $B_{m}$ = B₀ / sin²α₀.

## 10. Radiation belts

- Charged particles trapped in the inner magnetosphere sit in magnetic bottles.
- They **bounce** between the magnetic poles **and drift** around the planet (drift is not covered), which makes **~toroidal belts**. Earth's are the **Van Allen belts**.
- Solar wind changes, e.g. CME arrivals, **populate and energise** the belts.
- **Earth**: the belts **"wobble" daily** because the magnetic axis is tilted from the spin axis.
- **Jupiter**: the most intense belts. They are seen at radio wavelengths by **synchrotron radiation** from gyrating high-energy electrons, and make the inner moons hostile (Io is worse than Europa; no need to learn the doses).
- **Saturn**: no wobble because the field is aligned with the spin axis. Moons and ring particles **absorb** belt particles, so there are **gaps** where they orbit. Cassini sampled an inner belt between the planet and the rings in 2017.

## 11. Aurora

- Electrons and ions are accelerated into the upper atmosphere in the **auroral oval** around each magnetic pole, depositing ~10¹¹ W at Earth.
- They **ionise** and **excite** atmospheric particles. The excited particles emit photons: the aurora.
- **Colours** depend on which atmospheric species is excited. At Earth it is mostly **oxygen**.
- Ions are also accelerated **up** field lines into the magnetosphere, and ionospheric plasma can escape along **open** field lines.
- Solar wind particles can enter the magnetosphere and end up in the atmosphere.
- Jupiter and Saturn have UV aurorae. Jupiter shows an **Io footprint**, a spot magnetically connected to Io.

## 12. Bodies with no global magnetic field

| Type | Example | What the solar wind does |
|---|---|---|
| No ionosphere, **non-conducting** | Moon, rocky asteroids | Hits the surface directly and is **absorbed**. Leaves a **plasma-free wake (cavity)** downstream that gradually fills in. |
| No ionosphere, **conducting** | Metallic asteroids | The field **wraps around** the body and drives a **current** inside it. |
| **Ionosphere** | Venus, Mars, comets | Ionospheric currents **deflect** the wind. An **ionopause** separates the plasmas. It looks like a real magnetosphere, with an **induced magnetotail**. |

- **Moon**: the solar wind hits the surface directly. Surface **charging** can lift dust. There is a **wake cavity** downstream (that is the only process you need to learn here).
- **Mars**: the wind hits the upper atmosphere directly (except over crustal-field regions). The wind's **electric field accelerates ions out** of the upper atmosphere, so the atmosphere is slowly lost, faster during CMEs. **Venus** is similar but has no crustal fields.

## 13. Moon–magnetosphere interactions
- Many giant-planet moons orbit **inside** their planet's magnetosphere. Outer moons spend part of their orbit outside.
- The Moon crosses Earth's **magnetotail** once a month and has local magnetised crust (mini-magnetospheres).
- **Tidally locked** moons get bombarded on one side by magnetospheric plasma (which co-rotates faster than the moon orbits), so they show **hemispheric surface changes**:
  - **Europa** is discoloured on its **trailing** side;
  - **Tethys** has an oval **temperature anomaly** where bombardment turned fluffy ice into hard-packed ice.
  - (Know the processes, not which body is which.)

### Io: the plasma source

- Io's volcanoes supply ~**10³ kg of ions per second** to Jupiter's magnetosphere.
- Not all the plume material is ionised straight away, so there is a **neutral torus** (unaffected by the field).
- The ionised material forms a **plasma torus** that **co-rotates with Jupiter every ~10 h**, much faster than Io's 1.8-day orbit.

### Europa: magnetic evidence for an ocean
- Jupiter's rotation and its tilted dipole mean Europa feels a **constantly changing** field.
- A time-varying field drives **eddy currents** in a **conductor**, which make an **induced field** (~250 nT at Europa) that stops the primary field getting inside.
- An induced field that big needs a **conducting layer**. The best candidate is a **global salty ocean** under the ice. Pure water conducts far too poorly (~10⁻⁸ S/m against ~2.75 S/m for Earth-like seawater).
- The ocean's depth, thickness and conductivity are still uncertain.

> [!check] Can you…
> - sketch a magnetosphere: bow shock, magnetosheath, magnetopause, magnetotail?
> - define pitch angle, gyroradius, gyrofrequency and magnetic moment, and explain mirroring?
> - explain radiation belts and aurora at Earth, Jupiter and Saturn?
> - compare the solar wind interaction at the Moon, a metallic asteroid and Mars/Venus?
> - explain Io's tori and the magnetic evidence for Europa's ocean?

## 🚦 Rate this lecture
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[PS Specification|Planetary Sci specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "PS", "lec": 9})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
