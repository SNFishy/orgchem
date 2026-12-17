---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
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
> [[PS L11 - Exoplanets|Notes]] [[PS L11 Slides|Slides]] [[PS L11 Definitions|Defs]] [[PS L11 Equations|Eqns]] [[PS L11 Derivations|Derivs]] [[PS L11 Flashcards|Cards]] **Questions** [[PS L10 Questions|◀ L10]]

# L11 · Questions

> [!lede]
> 15 exam-style questions and 16 true/false checks for Exoplanets. Practise them interactively in the [[PS Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 11, "page": "qs"})
```
> [!question] Q1 · 4 marks
> Explain how the radial velocity method detects exoplanets and why it found mostly hot Jupiters at first.
>
> > [!success]- Mark scheme
> > Star and planet orbit their common centre of mass, so the star moves towards and away from us [1]; its lines show a periodic Doppler shift Δλ/λ = Δv/c [1]. The signal is bigger for massive planets and for close-in ones (faster, shorter periods) and only the line-of-sight part is seen [1], so massive, close-in planets in edge-on orbits were found first: hot Jupiters at < 0.05 AU [1].

> [!question] Q2 · 2 marks
> 51 Peg b gives its star a radial velocity semi-amplitude of 55.65 m s⁻¹. What is the largest shift of a line with rest wavelength 500.00000 nm?
>
> > [!success]- Mark scheme
> > Δλ = λΔv/c = 500 × 55.65/(3.00 × 10⁸) [1] ≈ 9.3 × 10⁻⁵ nm, so the line moves between about 499.99991 and 500.00009 nm [1].

> [!question] Q3 · 4 marks
> Describe a transit light curve and explain how the transit depth relates to the planet's size. What else can a transit tell us?
>
> > [!success]- Mark scheme
> > Flat out of transit; a dip during ingress as the planet moves onto the disk, a flat-bottomed full transit, then egress [1]. Depth ΔF/F₀ = ($R_{p}$/R*)², the ratio of disk areas, so with the star's radius we get the planet's radius [1]. Seeing transits means the orbit is nearly edge-on (so RV then gives the true mass) [1]. Starlight passing through the atmosphere gives a transmission spectrum, i.e. its composition [1].

> [!question] Q4 · 2 marks
> Find the transit depth of a Jupiter-sized planet (R = 7.15 × 10⁷ m) in front of a Sun-like star (R = 6.96 × 10⁸ m).
>
> > [!success]- Mark scheme
> > ΔF/F = (7.15 × 10⁷/6.96 × 10⁸)² [1] ≈ 0.011, a 1 % dip [1].

> [!question] Q5 · 3 marks
> What is a secondary eclipse, and how does it give the planet's own spectrum?
>
> > [!success]- Mark scheme
> > The planet passes behind the star [1]. During the eclipse we see the star alone; just before and after we see star + planet [1]. Subtracting gives the planet's spectrum: IR gives composition and temperature structure, visible gives the albedo [1].

> [!question] Q6 · 4 marks
> Briefly describe direct imaging, transit timing variations and gravitational microlensing as detection methods.
>
> > [!success]- Mark scheme
> > Direct imaging: photograph the planet itself, easiest in the IR where planet and star are least unequal (e.g. HR 8799) [1]. TTV: transits arrive early or late because another planet, which may not transit, pulls on the transiting one [1]. Microlensing: a foreground star's gravity magnifies a background star; a planet adds an extra short brightening [1], which can find planets far from their star [1].

> [!question] Q7 · 3 marks
> Which molecules have been found in hot Jupiter atmospheres and why are hot Jupiters the best targets?
>
> > [!success]- Mark scheme
> > H₂, H₂O, CO and CH₄ (expected for solar composition above 1000 K), plus atomic Na and K, hazes and even quartz crystals [1]. They are big, so they block a lot of light [1], and hot and close to their stars, so their atmospheres are extended and transits are frequent [1].

> [!question] Q8 · 3 marks
> Hot Jupiters are tidally locked. What range of day–night temperature contrasts is seen, and what does that tell us?
>
> > [!success]- Mark scheme
> > One side always faces the star, so it could be much hotter [1]. HD 189733b differs by only ~200 K (≈1200 K vs 970 K), so its winds carry heat round efficiently [1]; υ And b differs by > 1000 K, so heat is not redistributed [1].

> [!question] Q9 · 3 marks
> What evidence is there for atmospheric escape from HD 209458b, and what could cause it?
>
> > [!success]- Mark scheme
> > Lyman-α absorption during transit shows atomic hydrogen extending to ~4 planetary radii, beyond the Roche lobe; O, C and Si are escaping too [1]. Thermal Jeans escape isn't enough [1]; radiation pressure, charge exchange and stellar wind interaction are proposed [1].

> [!question] Q10 · 4 marks · PS Exam 2021 Q2ab
> An exoplanet transits its star. Derive the transit depth in terms of the stellar and planetary radii, and explain why the planet's distance from the star doesn't matter.
>
> > [!success]- Mark scheme
> > The star appears as a disk of area πR*²; the planet blocks a disk of area πRp² [1]. Fractional drop in brightness ΔF/F = πRp²/πR*² = (Rp/R*)² [2]. The star–planet distance is tiny compared with the distance to the observer, so both appear at the same scale [1].

> [!question] Q11 · 5 marks · PS Exam 2022 Q1bcd
> Observers on a distant exoplanet want to see Earth transit the Sun (R☉ = 695 700 km, R⊕ = 6378 km, 1 AU = 1.496 × 10⁸ km). (a) What is the maximum angle of their star from the ecliptic plane? (b) What is the transit depth of Earth? (c) Is that the real maximum dip? If not, find it.
>
> > [!success]- Mark scheme
> > (a) Transits are visible if the star is within angle θ of the ecliptic with tan θ = R☉/1 AU, θ = 0.2665° [2]. (b) (R⊕/R☉)² = 8.4 × 10⁻⁵ [2]. (c) No: the Moon can transit at the same time, adding its area: (R⊕² + $R_{M}$²)/R☉² = 9.03 × 10⁻⁵ [3].

> [!question] Q12 · 2 marks · PS Exam 2022 Q1e
> Earth and Saturn have a similar effect on the Sun's motion about the barycentre even though Saturn is ~95 Earth masses. Why?
>
> > [!success]- Mark scheme
> > The Sun's reflex motion depends on the planet's mass and distance; Saturn is much further away, so its pull and the Sun's resulting wobble speed are reduced [1]. In radial-velocity terms K ∝ $m_{p}$/√a, and Saturn's long period means slow motion, so the velocity signals are comparable [1].

> [!question] Q13 · 3 marks · PS Exam 2022 Q1f
> A star shows a periodic Doppler shift of ±0.00027 nm at 550 nm. Find the apparent velocity semi-amplitude, and the true one if the orbit plane is tilted at 45° to the line of sight.
>
> > [!success]- Mark scheme
> > v = cΔλ/λ = 3 × 10⁸ × 0.00027/550 [1] = 147 m s⁻¹ [1]. Only v sin i is seen; true = 147/sin 45° = 208 m s⁻¹ [1].

> [!question] Q14 · 6 marks · PS Exam 2023 Q8bc
> A star has L = L☉/4 (L☉ = 3.846 × 10²⁶ W). Its planet has T = 340 K and albedo 0.45. (a) Find the stellar constant at 1 AU. (b) Use $T_{e}$ = [F(1 − A)/(4σR²)]${}^{1/4}$ to find the planet's distance.
>
> > [!success]- Mark scheme
> > (a) F = L/(4π(1 AU)²) = 9.6 × 10²⁵/(4π × (1.496 × 10¹¹)²) ≈ 342 W m⁻² [2]. (b) R² = F(1 − A)/(4σT⁴) = 342 × 0.55/(4 × 5.67 × 10⁻⁸ × 340⁴) [1], R ≈ 0.249 AU [1].

> [!question] Q15 · 8 marks · PS Exam 2023 Q8 adefg
> (a) How can a body's temperature be measured remotely? (b) Explain the radial velocity and transit methods. (c) What does seeing transits tell us about the orbit geometry? (d) Transits occur at irregular intervals: why? (e) Why are transits of Mercury and Venus rare?
>
> > [!success]- Mark scheme
> > (a) Measure its thermal (infrared) emission spectrum and fit a blackbody / Wien peak [2]. (b) RV: the star wobbles about the barycentre, Doppler-shifting its lines periodically [1]; transit: the planet blocks part of the star, giving a periodic dip of depth (Rp/R*)² [1]. (c) The orbit is nearly edge-on to us [1]. (d) Another planet is tugging it (transit timing variations) [1]. (e) Their orbits are inclined to the ecliptic, so they usually pass above or below the Sun at inferior conjunction; transits only happen near the nodes [2].

## True or false?
- The first exoplanet found round a Sun-like star was 51 Pegasi b. → **True**. 1995, by radial velocity; Nobel Prize 2019.
- The first exoplanet ever found orbited a Sun-like star. → **False**. It orbited a pulsar (1992).
- Radial velocity measures only the line-of-sight part of the star's motion. → **True**. So it gives m sin i, a minimum mass.
- Radial velocity favours small planets far from their star. → **False**. It favours massive, close-in planets.
- Hot Jupiters orbit within about 0.05 AU of their stars. → **True**. And are heated to 1000–2000 K.
- Transit depth is ($R_{p}$/R*)². → **True**. The ratio of the disk areas.
- Transit depth depends on the planet's distance from its star. → **False**. The distance cancels; only the radii matter.
- Seeing a transit means the orbit is nearly edge-on. → **True**. Otherwise the planet passes above or below the star.
- A secondary eclipse is when the planet goes behind the star. → **True**. It lets us subtract out the star's light.
- Direct imaging is easiest at visible wavelengths. → **False**. It is easiest in the infrared.
- Transit timing variations can reveal a planet that doesn't transit. → **True**. Its gravity shifts the transiting planet's timings.
- Microlensing can find planets far from their stars. → **True**. Their gravity magnifies a background star.
- Water and methane have been found in hot Jupiter atmospheres. → **True**. With H₂, CO, Na and K.
- All hot Jupiters have huge day–night temperature differences. → **False**. HD 189733b differs by only ~200 K.
- Escaping hydrogen has been seen round HD 209458b. → **True**. In Lyman-α during transit.
- Jeans escape explains HD 209458b's hydrogen cloud. → **False**. It isn't enough; radiation pressure, charge exchange or stellar wind are needed.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
