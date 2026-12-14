---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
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
> [[PS L04 - Minor Bodies|Notes]] [[PS L04 Slides|Slides]] [[PS L04 Definitions|Defs]] [[PS L04 Equations|Eqns]] [[PS L04 Derivations|Derivs]] [[PS L04 Flashcards|Cards]] **Questions** [[PS L03 Questions|◀ L03]] [[PS L05 Questions|L05 ▶]]

# L04 · Questions

> [!lede]
> 23 exam-style questions and 16 true/false checks for Minor Bodies. Practise them interactively in the [[PS Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 4, "page": "qs"})
```
> [!question] Q1 · 4 marks · PS Sheet 2 Q5
> An active comet usually shows two tails. Describe them, including why they point away from the Sun and why we can see them from Earth.
>
> > [!success]- Mark scheme
> > Ion tail: ions from the coma are picked up by the solar wind, a plasma flowing radially out from the Sun, so it points straight anti-sunward [1]; ions such as CO⁺ glow by fluorescence [1]. Dust tail: grains from the nucleus are pushed by solar radiation pressure, so they drift anti-sunward (curved, lagging the comet) [1]; they are seen by reflected sunlight [1].

> [!question] Q2 · 3 marks · PS Sheet 2 Q6
> What evidence suggests the Oort cloud is roughly spherical, and what process is thought to have made it so?
>
> > [!success]- Mark scheme
> > Long-period comets arrive with a wide range of inclinations, i.e. from all directions (isotropic) [1]. The Oort cloud formed from icy bodies ejected from the inner Solar System by the giant planets [1], whose orbits were then randomised into a sphere by gravitational encounters with passing stars (and the Galactic tide) [1].

> [!question] Q3 · 1 mark · PS Sheet 2 Q7
> What measurement can show whether water on two planetary bodies had the same origin?
>
> > [!success]- Mark scheme
> > The isotopic ratio of deuterium to hydrogen, D/H [1].

> [!question] Q4 · 5 marks · PS Sheet 2 Q8
> L☉ = 3.83 × 10²⁶ W. Find the solar flux at 5 AU, the radiation pressure on an absorbing sheet there, and the solar wind pressure ρV² with ρ = 8.35 × 10⁻²⁵ g cm⁻³ and V = 400 km s⁻¹. Compare them.
>
> > [!success]- Mark scheme
> > $f_{J}$ = L☉/4π(5 AU)² ≈ 54 W m⁻² [1]. Radiation pressure $f_{J}$/c ≈ 1.8 × 10⁻⁷ Pa [1]. Convert ρ to 8.35 × 10⁻²² kg m⁻³ [1]; ρV² ≈ 1.3 × 10⁻¹⁰ Pa [1]. Light exerts ~1000× more pressure than the solar wind (surprising, and why solar sails work); both are tiny compared with 10⁵ Pa at Earth's surface [1].

> [!question] Q5 · 6 marks · PS Exam 2021 Q1abc
> A comet has perihelion q = 1 AU, e = 0.672 and perihelion speed 38.52 km s⁻¹. (a) Find its aphelion and comment. (b) Find its period. (c) At perihelion Earth is nearby (circular orbit). Find the relative speed for inclinations 0°, 90° and 180°.
>
> > [!success]- Mark scheme
> > (a) a = q/(1 − e) = 3.049 AU; aphelion a(1 + e) = 5.1 AU [2], which is Jupiter's orbit, so Jupiter probably shaped its orbit (a Jupiter-family comet) [1]. (b) P = $a^{1.5}$ = 5.32 yr [1]. (c) Earth's speed 2π(1 AU)/(365.25 d) = 29.78 km s⁻¹ [1]. i = 0°: 38.52 − 29.78 = 8.74 km s⁻¹ [1]; i = 90°: √(38.52² + 29.78²) = 48.7 km s⁻¹ [1]; i = 180°: 38.52 + 29.78 = 68.3 km s⁻¹ [1].

> [!question] Q6 · 2 marks · PS Exam 2021 Q1f
> Why are asteroids and short-period comets with inclination 180° rare?
>
> > [!success]- Mark scheme
> > They orbit opposite to almost everything else in the inner Solar System, so they cannot have formed there or been simply nudged by Jupiter [1]. They must have started on retrograde orbits, i.e. long-period comets (isotropic arrival) or interstellar objects, which are rare [1].

> [!question] Q7 · 6 marks · PS Exam 2021 Q3a
> Using a simple model, estimate the equilibrium temperatures at 3.2 AU of a comet nucleus (albedo 0.03) and an asteroid of the same size (albedo 0.17). Define the terms in your formula.
>
> > [!success]- Mark scheme
> > $T_{e}$ = [F(1 − A)/(4σR²)]${}^{1/4}$ [2] with F = 1370 W m⁻² (solar constant at 1 AU), A = albedo, σ = Stefan's constant, R = distance in AU [2]. A = 0.03: T ≈ 155 K; A = 0.17: T ≈ 149 K [2].

> [!question] Q8 · 2 marks · PS Exam 2021 Q3b
> Why would the YORP effect be insignificant for the body assumed in the simple equilibrium-temperature model?
>
> > [!success]- Mark scheme
> > The model assumes a perfect sphere [1]; for a sphere the reaction forces from photons across the sunlit surface cancel, so there's no net torque on the spin [1].

> [!question] Q9 · 3 marks · PS Exam 2021 Q3c
> Is the simple equilibrium model (emission from the whole surface) accurate for all spin periods? Explain.
>
> > [!success]- Mark scheme
> > No [1]. A slowly rotating body emits most of its heat from the dayside and just after local sunset [1], so the emitting area is smaller than the 4πr² assumed and the dayside gets hotter than the model predicts [1].

> [!question] Q10 · 1 mark · PS Exam 2021 Q3d
> An asteroid has albedo 0.17. Which major asteroid class can be ruled out?
>
> > [!success]- Mark scheme
> > C-type (carbonaceous), since they have albedo below 0.03 [1].

> [!question] Q11 · 6 marks · PS Exam 2021 Q3efg
> A comet nucleus of radius 2 km (undifferentiated) loses a 1 m surface layer to sublimation in one perihelion passage. (a) What percentage of its mass is lost? (b) If the density is 0.5 g cm⁻³, how many kg is that? (c) Much of the loss is mm-sized grains with very low β. What might we see if this short-period comet passes close to Earth's orbit?
>
> > [!success]- Mark scheme
> > (a) Volume = (4/3)π(2000)³ = 3.35 × 10¹⁰ m³; surface area 4π(2000)² = 5.0 × 10⁷ m² [1]. Thin shell, so lost volume ≈ area × 1 m = 5.0 × 10⁷ m³ [1]; fraction ≈ 0.15 % [2]. (b) 0.5 g cm⁻³ = 500 kg m⁻³ [1], so mass ≈ 2.5 × 10¹⁰ kg [1]. (c) Low-β grains stay near the comet's orbit; when Earth crosses it each year we see an annual meteor shower [2].

> [!question] Q12 · 3 marks
> Explain how a mean motion resonance with Jupiter produces the Kirkwood gaps.
>
> > [!success]- Mark scheme
> > An asteroid with a period that is a simple fraction of Jupiter's (e.g. 1/2, 1/3) meets Jupiter at the same orbital points again and again [1], so the small tugs add up rather than averaging out, pumping up its eccentricity [1]. It then crosses other orbits and is ejected, collides with a planet or asteroid, or falls into the Sun, leaving a gap [1].

> [!question] Q13 · 6 marks
> Outline the Nice model and explain how it accounts for the Oort cloud and the Late Heavy Bombardment.
>
> > [!success]- Mark scheme
> > After the gas disk was gone, the ice giants and Saturn scattered planetesimals inwards and migrated outwards; Jupiter ejected them and moved slightly inwards [1]. After a few hundred Myr Jupiter and Saturn crossed their 2:1 resonance [1], raising eccentricities and destabilising the system [1]. Saturn was pushed out and Uranus and Neptune were scattered into the planetesimal disk [1], throwing ~10⁵ bodies outwards to form the Oort cloud and removing ~99 % of the disk mass [1], while many others were sent inwards to hit the terrestrial planets: the Late Heavy Bombardment [1].

> [!question] Q14 · 4 marks
> Distinguish between the Yarkovsky and YORP effects and explain why few asteroids larger than 1 km spin faster than about 2 hours.
>
> > [!success]- Mark scheme
> > Yarkovsky: delayed thermal (infrared) emission from the warmed afternoon side gives a net push that changes the orbit [1]. YORP: reflected and emitted photons exert a torque on an irregular body, changing its spin rate and axis [1]. Large asteroids are rubble piles held only by gravity [1]; if spun faster than ~2 h the centrifugal effect beats gravity and they break apart (small ones survive as single rocks with tensile strength) [1].

> [!question] Q15 · 3 marks
> Compare C-, S- and M-type asteroids by composition, albedo and density.
>
> > [!success]- Mark scheme
> > C: carbonaceous, dark (A < 0.03), ~1.5 g cm⁻³, ~75 %, outer belt [1]. S: silicate/stony, brighter (A > 0.15), ~3.5 g cm⁻³, ~17 %, inner belt [1]. M: metallic Fe–Ni, > 4 g cm⁻³, source of iron meteorites [1].

> [!question] Q16 · 3 marks
> Why are iron meteorites over-represented in collections, and why are chondrites important?
>
> > [!success]- Mark scheme
> > Irons are easy to tell apart from Earth rocks and resist weathering and ablation, so a larger fraction are found than fall [1]. Chondrites have never melted [1], so they preserve the original protosolar composition and contain CAIs used to date the Solar System [1].

> [!question] Q17 · 3 marks
> What is β for a dust grain, and what happens to grains with β < 1, β = 1 and β > 1?
>
> > [!success]- Mark scheme
> > β = radiation pressure force / solar gravity; both go as 1/R² so β is independent of distance [1]. β < 1: bound (reduced-gravity) orbit; β = 1: straight-line motion [1]; β > 1: hyperbolic orbit, escapes the Solar System [1].

> [!question] Q18 · 4 marks
> Compare the orbits of short- and long-period comets and explain what they tell us about their sources.
>
> > [!success]- Mark scheme
> > Short-period: P < 200 yr, a < 40 AU, mostly prograde and near the ecliptic [1], so they come from a flattened source: the Kuiper belt / scattered disk (via Centaurs) [1]. Long-period: P > 200 yr, isotropic inclinations [1], so they come from a spherical reservoir: the Oort cloud [1].

> [!question] Q19 · 2 marks
> Why is Triton thought to be a captured Kuiper belt object?
>
> > [!success]- Mark scheme
> > It orbits Neptune in a retrograde direction, which a moon formed in Neptune's disk would not do [1]. It is similar in size and composition to Pluto (icy, N₂ geysers) [1].

> [!question] Q20 · 6 marks · PS Exam 2022 Q2fgh
> (a) What evidence suggests early Earth was bombarded by comets, and how could we find representative objects? (b) Mercury's obliquity is 0.1°: could comet-delivered volatiles survive there? (c) Relate the Late Heavy Bombardment to the Nice model.
>
> > [!success]- Mark scheme
> > (a) Earth has more water than expected for where it formed; D/H matching would confirm the source [1]; look at main-belt comets or pristine long-period comets (e.g. Comet Interceptor) [1]. (b) Yes: with almost no tilt, crater floors near the poles are permanently shadowed and cold enough to keep ice [2]. (c) When Jupiter and Saturn crossed their 2:1 resonance the ice giants were scattered into the planetesimal disk, sending many bodies inwards [2].

> [!question] Q21 · 4 marks · PS Exam 2022 Q3bcd
> (a) Describe the motion of a dust grain with β = 1. (b) How are true main-belt comets distinguished from asteroids made active by an impact? (c) A 1.1 km asteroid spins every 40 minutes: what does that tell us?
>
> > [!success]- Mark scheme
> > (a) Gravity and radiation pressure cancel, so it moves in a straight line at constant velocity [1]. (b) True MBCs repeat their activity at the same point in each orbit (seasonal heating); impact activity is a one-off [2]. (c) It is spinning faster than the ~2 h rubble-pile limit, so it must be a single coherent body held by tensile strength, not a rubble pile [3].

> [!question] Q22 · 5 marks · PS Exam 2023 Q4
> (a) What evidence shows most asteroids over 1 km are rubble piles? (b) Describe how sunlight alone can change spin periods and name the effect.
>
> > [!success]- Mark scheme
> > (a) Almost none larger than ~1 km spin faster than ~2 h [1]; at that rate centrifugal force at the equator matches gravity, so a body held only by gravity would fly apart [1]; small ones spin faster because they are single rocks with tensile strength [1]. (b) YORP: reflected and re-emitted photons give reaction forces that don't cancel on an irregular body, producing a torque that spins it up or down [2].

> [!question] Q23 · 3 marks · PS ICA 2019 Q3
> What are comet nuclei believed to be made of? Give the formulae and rough proportions of the two main volatiles.
>
> > [!success]- Mark scheme
> > Roughly equal parts ice and dust (silicates, organics) [2]. Ice ≈ 90 % H₂O and ≈ 5 % CO [2].

## True or false?
- Jupiter's Trojan asteroids sit at the L4 and L5 Lagrange points. → **True**. L4 and L5 are the stable points, 60° ahead and behind Jupiter.
- The YORP effect changes an asteroid's orbit. → **False**. YORP changes the spin; Yarkovsky changes the orbit.
- S-type asteroids are the most common type. → **False**. C-type are ~75 %; S-type ~17 %.
- A perfectly spherical asteroid feels no YORP torque. → **True**. The photon reaction forces cancel.
- Comet ion tails point back along the comet's orbit. → **False**. They point straight away from the Sun, carried by the solar wind.
- The dust tail of a comet is usually curved. → **True**. Grains follow reduced-gravity orbits and lag behind.
- β for a dust grain increases as it gets closer to the Sun. → **False**. Both forces go as 1/R², so β doesn't depend on distance.
- Short-period comets mostly come from the Kuiper belt. → **True**. Via Centaurs from the scattered disk.
- Long-period comets mostly orbit near the ecliptic. → **False**. Their orbits are isotropic: any inclination.
- HED meteorites come from Vesta. → **True**. Confirmed by the Dawn mission.
- Iron meteorites make up most meteorite falls. → **False**. > 90 % are stony; irons are < 10 %.
- Chondrites have never melted. → **True**. That's why they preserve the protosolar composition.
- Comet nuclei are bright, icy and dense. → **False**. They are very dark (~4 % albedo) and porous (0.4–0.6 g cm⁻³).
- Pluto is in a 2:3 resonance with Neptune. → **True**. It orbits twice for every three Neptune orbits.
- Most comets have water with the same D/H ratio as Earth's oceans. → **False**. Most don't match; 67P is the worst match.
- Radiation pressure at 5 AU is larger than solar wind dynamic pressure. → **True**. ~10⁻⁷ Pa vs ~10⁻¹⁰ Pa.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
