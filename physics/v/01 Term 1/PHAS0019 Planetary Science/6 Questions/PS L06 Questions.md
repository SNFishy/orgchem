---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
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
> [[PS L06 - Planetary Interiors|Notes]] [[PS L06 Slides|Slides]] [[PS L06 Definitions|Defs]] [[PS L06 Equations|Eqns]] [[PS L06 Derivations|Derivs]] [[PS L06 Flashcards|Cards]] **Questions** [[PS L05 Questions|◀ L05]] [[PS L07 Questions|L07 ▶]]

# L06 · Questions

> [!lede]
> 20 exam-style questions and 16 true/false checks for Planetary Interiors. Practise them interactively in the [[PS Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 6, "page": "qs"})
```
> [!question] Q1 · 6 marks · PS Sheet 3 Q1
> We cannot measure a planet's interior directly. What evidence can we use to infer what is inside?
>
> > [!success]- Mark scheme
> > Seismology: quake waves refract and are blocked by layers (only Earth, Moon, Mars so far) [2]. Meteorites: fragments of leftover building blocks and of differentiated bodies' cores, mantles and crusts [1]. Gravity field measurements: show the distribution of mass [2]. Magnetic fields: a global field implies a molten convecting conducting interior [1].

> [!question] Q2 · 5 marks · PS Sheet 3 Q2
> How do we measure a body's gravity field? Give an example of where this is being done and what it might tell us.
>
> > [!success]- Mark scheme
> > Track a spacecraft by the Doppler shift of radio signals between it and Earth; changes in its speed reveal the body's gravitational pull [2]. Example: Europa Clipper will make ~45 flybys of Europa at different distances from Jupiter [1]. Europa's elliptical orbit means its tidal stretching varies, so it flexes [1]; how much it flexes depends on how much water there is and how deep, revealing the ice-shell thickness [1].

> [!question] Q3 · 6 marks · PS Sheet 3 Q3a
> Label the layers of a rocky planet (crust, mantle, core) and describe the process that created them.
>
> > [!success]- Mark scheme
> > Crust (light silicates), mantle (heavier silicates), core (Fe–Ni) [1]. Differentiation [1]: heat from contraction, accretion/impacts and radioactive decay (e.g. ²⁶Al) melted the body into a magma ocean [2]. Within ~500 Myr dense Fe-rich material sank to the core and light silicates rose to form the crust [1]. Mantle convection and plumes re-melted the primary crust to make a secondary, mostly basaltic, crust [1].

> [!question] Q4 · 2 marks · PS Sheet 3 Q3b
> Does differentiation occur on every planetary body? Why?
>
> > [!success]- Mark scheme
> > No [1]. It needs enough internal heat for at least partial melting so dense material can sink and light material rise; small bodies never get that hot [1].

> [!question] Q5 · 3 marks · PS Sheet 3 Q4
> Planet A is Jupiter-sized and planet B Mars-sized. Which cooled faster and why?
>
> > [!success]- Mark scheme
> > Planet B (Mars-sized) [1]. Heat content ∝ volume ∝ R³ while heat loss ∝ surface area ∝ R² [1], so volume/area ∝ R and a small planet has relatively more surface to lose its heat through [1].

> [!question] Q6 · 3 marks · PS Sheet 3 Q5
> Using Earth as an example, how could we tell whether a planet's magnetic field is a permanent magnet?
>
> > [!success]- Mark scheme
> > Look at the palaeomagnetic record in rocks of different ages [1]. On Earth, seafloor rocks either side of spreading ridges show stripes of opposite magnetisation [1], so the field has reversed many times: it can't be a permanent magnet but must be a dynamo [1].

> [!question] Q7 · 7 marks · PS Sheet 3 Q6
> (a) What are seismic waves? Describe two types. (b) Explain, with a diagram, how they reveal Earth's structure.
>
> > [!success]- Mark scheme
> > (a) Vibrations travelling through or along a body, from a quake or explosion [1]. P-waves: longitudinal compression, through solids and liquids; S-waves: transverse shear, not through liquids [1]. (b) Waves refract where density changes (Snell's law) and curve through smoothly varying layers [1]. S-waves are absorbed by the outer core, giving a large S-wave shadow zone on the far side, so the outer core is liquid [2]. P-waves pass through but bend at the core boundary, leaving a P-wave shadow zone (~104°–140°), which locates the core boundary [1]; reflections and faster waves in the inner core show it is solid [1].

> [!question] Q8 · 2 marks · PS Sheet 3 Q7
> Would seismic waves travel faster through basalt or through sand?
>
> > [!success]- Mark scheme
> > Basalt: waves move faster in denser, more rigid rock [1]. P-waves are ~6–7 km s⁻¹ in crust compared with 0.4–1.2 km s⁻¹ in dry sand [1].

> [!question] Q9 · 3 marks · PS Sheet 3 Q8
> A seismometer on Europa records only P-waves after a quake. What might this tell us about its interior?
>
> > [!success]- Mark scheme
> > S-waves cannot travel through liquids [1], so they were absorbed somewhere along the path [1]: Europa must have a liquid layer, i.e. a subsurface ocean [1].

> [!question] Q10 · 5 marks
> Show that the age of a sample with n daughter and N parent nuclei is t = τ ln(n/N + 1), and relate τ to the half-life.
>
> > [!success]- Mark scheme
> > dN/dt = −N/τ gives N = $N₀e^{-t/\tau }$ [1]. Half-life: ½ = $e^{-t½/\tau }$ so t½ = τ ln 2 [1]. n = N₀ − N = N($e^{t/\tau }$ − 1) [2], so t = τ ln(n/N + 1) [1].

> [!question] Q11 · 3 marks
> A rock contains 3 daughter nuclei for every parent nucleus of an isotope with half-life 1.3 Gyr. How old is it (assume no initial daughter)?
>
> > [!success]- Mark scheme
> > τ = t½/ln 2 = 1.3/0.693 = 1.876 Gyr [1]. t = τ ln(n/N + 1) = 1.876 × ln 4 [1] = 2.6 Gyr (two half-lives, as expected) [1].

> [!question] Q12 · 5 marks
> Show that the gravitational potential energy of a uniform sphere is −3GM²/5R and use it to explain why Jupiter is shrinking.
>
> > [!success]- Mark scheme
> > Shell of mass dm = 4πr²ρ dr at radius r has dU = −Gm(r)dm/r with m(r) = 4πr³ρ/3 [1]. Integrate: U = −(16/15)Gπ²ρ²R⁵ [1]; with ρ = 3M/4πR³, U = −3GM²/5R [1]. Jupiter emits ~2× what it absorbs; the extra comes from losing gravitational energy, dU/dt = (3GM²/5R²)dR/dt [1], which gives a contraction of ~0.6 mm per year [1].

> [!question] Q13 · 4 marks
> Derive the equation of hydrostatic equilibrium and use it to find a lower limit on a planet's central pressure.
>
> > [!success]- Mark scheme
> > Forces on a slab dA dr: P(r)dA up, P(r + dr)dA + Gmρ dA dr/r² down; balance gives dP/dr = −Gmρ/r² [2]. With dm = 4πr²ρ dr, dP/dm = −Gm/4πr⁴; since r < R, $P_{c}$ > ∫Gm/(4πR⁴)dm [1] = GM²/8πR⁴ [1].

> [!question] Q14 · 2 marks
> Estimate a lower limit on Earth's central pressure (M = 6.0 × 10²⁴ kg, R = 6.4 × 10⁶ m).
>
> > [!success]- Mark scheme
> > $P_{c}$ > GM²/8πR⁴ = 6.67 × 10⁻¹¹ × 3.6 × 10⁴⁹ / (8π × 1.68 × 10²⁷) [1] ≈ 5.7 × 10¹⁰ Pa (real value ~3.6 × 10¹¹ Pa, so the right order) [1].

> [!question] Q15 · 4 marks
> Explain why Earth has a global magnetic field but Venus, Mars and the Moon don't.
>
> > [!success]- Mark scheme
> > A dynamo needs a conducting fluid, convection and rotation [1]. Earth has a large liquid, convecting outer core and rotates quickly [1]. Venus rotates too slowly (243 days) [1]. Mars's small core has frozen (it had a field, shown by remanent crustal magnetism) and the Moon's core was always too small [1].

> [!question] Q16 · 3 marks
> How can Mercury have a dynamo despite its slow rotation and small size?
>
> > [!success]- Mark scheme
> > Its core is huge relative to the planet and still holds heat [1]. Sulfur and silicon in the core lower iron's melting point [1], and the lower pressure helps it stay liquid at lower temperatures [1].

> [!question] Q17 · 3 marks
> Compare the internal structures of Jupiter/Saturn and Uranus/Neptune and explain the difference.
>
> > [!success]- Mark scheme
> > All have rock/metal/ice cores; ~10 M⊕ for Jupiter/Saturn, ~1 M⊕ for Uranus/Neptune [1]. Jupiter and Saturn captured lots of gas: interiors are mostly compressed H/He, much of it metallic hydrogen [1]. Uranus and Neptune formed further out with smaller cores and caught less gas, so they have thick mantles of compressed ices (H₂O, CH₄, NH₃) and only molecular H₂ [1].

> [!question] Q18 · 4 marks · PS Exam 2023 Q5d
> Two seismometers on Mars record a marsquake: A sees P-waves but no S-waves; B sees both. What can be said about their locations?
>
> > [!success]- Mark scheme
> > S-waves can't travel through liquid [1], so the path to A went through the liquid core: A is on the far side, in the S-wave shadow zone [2]. B's path avoided the core, so B is closer to the quake [1].

> [!question] Q19 · 3 marks · PS Exam 2022 Q3e
> Explain, with a diagram, how reversals of Earth's field gave evidence for seafloor spreading.
>
> > [!success]- Mark scheme
> > New basalt forms at mid-ocean ridges and records the field direction as it cools [1]. As the plates spread, rock moves away on both sides, so reversals produce stripes of alternating magnetisation [1] that are symmetric about the ridge, showing the seafloor is created there and moves apart [1].

> [!question] Q20 · 5 marks · PS Exam 2022 Q3f
> Mercury (R = 2440 km) and Earth (R = 6378 km) started with the same energy per unit volume. Estimate their relative energy content and relative cooling times by radiation.
>
> > [!success]- Mark scheme
> > Energy ∝ volume ∝ R³: $E_{E}$/$E_{M}$ = (6378/2440)³ ≈ 17.9 [2]. Radiated power ∝ area ∝ R²: (6378/2440)² ≈ 6.8 [1]. Cooling time ∝ E/P ∝ R, so Earth takes 6378/2440 ≈ 2.6 times longer [2].

## True or false?
- S-waves cannot travel through liquids. → **True**. That's how we know Earth's outer core is liquid.
- P-waves are transverse. → **False**. P-waves are longitudinal compression waves; S-waves are transverse.
- Small planets cool faster than large ones. → **True**. Volume/area ∝ R.
- Venus has a strong global magnetic field. → **False**. It rotates too slowly (243 days) for a dynamo.
- Mars's crust shows remanent magnetisation. → **True**. Evidence of an ancient dynamo.
- Earth's magnetic field is a permanent magnet. → **False**. Seafloor stripes show it reverses.
- Granite is common only on Earth. → **True**. Basalt dominates the other terrestrial planets.
- Basalt is felsic. → **False**. Basalt is mafic (Mg, Fe rich); granite is felsic.
- O, Mg, Si and Fe make up more than 94 % of Earth's mass. → **True**. Add Al and Ca for > 97 %.
- The oldest meteorites are 4.567 Gyr old. → **True**. That's the age of the Solar System.
- The half-life equals the time constant τ. → **False**. t½ = τ ln 2.
- Jupiter emits about twice the energy it absorbs from the Sun. → **True**. The excess comes mostly from slow contraction.
- Uranus has the largest internal heat excess of the giant planets. → **False**. Uranus is ×1.1, the smallest; a mystery.
- Hydrogen becomes metallic above about 30 GPa. → **True**. Jupiter is mostly metallic hydrogen.
- Ganymede is the only moon known to have its own dynamo. → **True**. It also has an induced field from a salty ocean.
- Every planetary body is differentiated. → **False**. Only those that got hot enough to melt.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
