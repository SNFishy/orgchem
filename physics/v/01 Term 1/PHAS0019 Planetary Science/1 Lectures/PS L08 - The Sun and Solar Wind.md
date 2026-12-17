---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/PS", "phys/PS/L08"]
module: "PS"
lecture: 8
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L08"]]})
```
> [!tabs]
> **Notes** [[PS L08 Slides|Slides]] [[PS L08 Definitions|Defs]] [[PS L08 Equations|Eqns]] [[PS L08 Derivations|Derivs]] [[PS L08 Flashcards|Cards]] [[PS L08 Questions|Questions]] [[PS L07 - Surface Processes (Part 1) Volcanism|◀ L07]] [[PS L09 - Planetary Magnetospheres|L09 ▶]]

# L08 · The Sun and Solar Wind

> [!lede]
> **Sources:** [[PS L08-L09 - The Sun, Solar Wind and Planetary Magnetospheres.pdf|PS L08-L09 - The Sun, Solar Wind and Planetary Magnetospheres]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 8, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "PS", "lec": 8, "strip": true, "word": "lecture"})
```
> [!summary] In one line
> The Sun fuses hydrogen in its core, moves energy out by radiation then convection, and has a cool visible photosphere, a red chromosphere and a million-degree corona; magnetic fields make dark sunspots and an 11-year cycle, and the hot corona escapes as the supersonic solar wind that blows out the heliosphere.

## 1. Why stars matter for planets
- The star is the main energy source for planetary surfaces once impacts have died down.
- Active stars affect planets through **stellar winds** (stripping atmospheres) and **flares** (bathing planets in energetic radiation).
- Two fusion routes turn H into He:
  - **pp (proton–proton) chain**: dominates in lower-mass stars like the Sun. Energy production ∝ T⁴.
  - **CNO cycle**: dominates above ~1.3 M☉. Energy production ∝ T¹⁷, so it is extremely temperature-sensitive.
- **Fraunhofer lines** (1814, *do learn this*): dark absorption lines in the solar spectrum. Atoms in the Sun's upper atmosphere absorb particular wavelengths of light coming up from below.

## 2. Structure of the Sun

| Region | Extent | How energy moves / what it is |
|---|---|---|
| **Core** | 0 – 0.2 R☉ | Fusion |
| **Radiative zone** | 0.2 – 0.7 R☉ | Energy carried by photons |
| **Convective zone** | 0.7 – 1.0 R☉ | Energy carried by convection (needs a large temperature gradient) |
| **Atmosphere** | above 1 R☉ | Photosphere + chromosphere + corona |

The three atmospheric layers, from the bottom up:

| Layer | Density ρ/ρ₀ | Temperature | Seen in | Key facts |
|---|---|---|---|---|
| **Photosphere** | ~1 | $T_{\text{eff}}$ ≈ 5780 K | Optical / near-IR, peak ~500 nm (green-yellow) | The visible "surface" (optical depth τ ≈ 2/3); top of the convection zone; **absorption** spectrum; sunspots |
| **Chromosphere** | ~10⁻⁴ | hotter than photosphere | **Hα at 656.3 nm** (red), Ca II lines | "Sphere of colour"; **emission** spectrum; spicules; seen only for seconds around totality from Earth |
| **Corona** | ~10⁻¹² | ~10⁶ K | X-ray and extreme UV | Seen in visible light by **Thomson scattering** off electrons (eclipse or coronagraph); traces magnetic field lines; heating mechanism still unknown; hot enough to escape the Sun's gravity where field lines are **open**, which makes the solar wind |

> [!note] Hα
> Hα is the Balmer transition of hydrogen from n = 3 → n = 2, at 6563 Å = 656.3 nm.

**Multi-wavelength observations** probe different layers: optical/IR shows the ~6000 K photosphere, while X-ray/EUV shows the ~10⁶ K corona.

## 3. Sunspots

- Sunspots are where **magnetic field lines emerge** through the photosphere.
- They are **darker** because the strong field **suppresses convective heat transport**, so the spot is cooler.
- They usually come in **pairs of opposite polarity**, joined by magnetic loops (active regions).
- Typical field: $B_{\text{spot}}$ ~ 4000 G = 0.4 T, compared with a few G in the normal photosphere.

### Simple sunspot model (learn this)
Treat the spot as a vertical cylinder with field lines along its axis.

1. Ideal-gas pressure inside and outside: $P_{\text{spot}}$ = $N_{i}$ $k_{B}$ $T_{\text{spot}}$ and $P_{\text{phot}}$ = $N_{o}$ $k_{B}$ $T_{\text{phot}}$.
2. **Pressure balance** across the boundary, with the field adding a **magnetic pressure** B²/(2μ₀):
   $P_{\text{spot}}$ + $B_{\text{spot}}$²/(2μ₀) = $P_{\text{phot}}$
3. Rearranged: $P_{\text{spot}}$/$P_{\text{phot}}$ = 1 − $B_{\text{spot}}$²/($2\mu ₀P_{\text{phot}}$)
4. So $T_{\text{spot}}$/$T_{\text{phot}}$ = ($N_{o}$/$N_{i}$)(1 − $B_{\text{spot}}$²/($2\mu ₀P_{\text{phot}}$))
5. Taking $N_{i}$ ≈ $N_{o}$: $**T_{\text{spot}}$ ≈ $T_{\text{phot}}$ (1 − $B_{\text{spot}}$²/($2\mu ₀P_{\text{phot}}$))**, which is less than $T_{\text{phot}}$. Cooler means darker.



### Active regions: the sunspot–corona connection

- **Below** the surface, the atmosphere is driven by **convection**.
- **Above** the surface, it is driven by **magnetic fields**, which **confine** and **heat** the plasma.

## 4. The solar activity cycle

- The Sun is variable on daily and yearly timescales: flares, sunspots, prominences, coronal mass ejections.
- The **magnetic structure reverses every 11 years**, so the full magnetic cycle is **22 years**.

## 5. The solar wind

| Property | Value |
|---|---|
| Composition | Positive ions (~95% protons, ~4% He²⁺, plus heavier ions like O⁶⁺) and electrons (keep it **quasi-neutral**) |
| Slow wind | 300–500 km/s, mostly from near the **equator** |
| Fast wind | 500–900 km/s, mostly from near the **poles** |
| Number density at 1 AU | ~5–10 cm⁻³ |
| Magnetic field at 1 AU | 3–20 nT |

- The wind flows **supersonically and radially outwards** because of the big pressure difference between the hot corona and the interstellar medium.
- **Interplanetary (heliospheric) magnetic field, IMF**: the Sun's field is **frozen in** to the wind and carried outwards.
  - Inside the corona, field forces dominate the plasma.
  - Beyond the **Alfvén radius** (a few R☉), the plasma flow dominates and drags the field lines with it.
- **Comets were the first evidence** (background): ion tails point a few degrees (~3°) away from anti-sunward, so they are carried by a medium moving at a finite speed (a few 100 km/s). Comets have **induced magnetotails**. Mariner 2 (1962) confirmed the solar wind directly.

### Coronal mass ejections (good to know)
- Regions of **closed** field explosively release ~10¹² kg of plasma: a **CME** (an **ICME** once it is in interplanetary space).
- Fast CMEs pile up the wind ahead of them, making **compression regions and shocks**. Extreme ones exceed 2000 km/s.
- CMEs can **fill and energise radiation belts** and **enhance atmospheric loss** at Mars.

## 6. The heliosphere

- The **heliosphere** is the cavity the solar wind carves in the interstellar medium.
- Going outwards:
  1. The wind flows undisturbed for ~10 × 10⁹ km (~70 AU).
  2. **Termination shock**: the wind slows from **supersonic to subsonic**.
  3. **Heliosheath**: the region between the termination shock and the heliopause.
  4. **Heliopause**: the boundary of the solar wind, ~100 AU upstream.
  5. A **bow shock** is expected upstream, in interstellar space.
- Much of the Kuiper Belt and most of the Oort Cloud are actually in **interstellar space**.

> [!check] Can you…
> - list the Sun's layers with sizes, temperatures and the wavelength that shows each?
> - explain Fraunhofer lines and why the chromosphere shows emission lines?
> - derive $T_{\text{spot}}$ ≈ $T_{\text{phot}}$(1 − B²/$2\mu ₀P_{\text{phot}}$) and explain why spots are dark?
> - give the solar wind's composition, two speeds, density and field at 1 AU?
> - name the heliosphere boundaries in order?

## 🚦 Rate this lecture
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[PS Specification|Planetary Sci specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "PS", "lec": 8})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
