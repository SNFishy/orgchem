---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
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
> [[PS L08 - The Sun and Solar Wind|Notes]] [[PS L08 Slides|Slides]] [[PS L08 Definitions|Defs]] [[PS L08 Equations|Eqns]] [[PS L08 Derivations|Derivs]] [[PS L08 Flashcards|Cards]] **Questions** [[PS L07 Questions|◀ L07]] [[PS L09 Questions|L09 ▶]]

# L08 · Questions

> [!lede]
> 13 exam-style questions and 10 true/false checks for The Sun and Solar Wind. Practise them interactively in the [[PS Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 8, "page": "qs"})
```
> [!question] Q1 · 5 marks
> Using a simple pressure-balance model, show that a sunspot is cooler than the surrounding photosphere.
>
> > [!success]- Mark scheme
> > Model: vertical flux tube with field B along the axis, negligible field outside [1]. Pressure balance: $P_{\text{spot}}$ + B²/2μ₀ = $P_{\text{phot}}$ [1]. Ideal gas P = $Nk_{B}$T inside and outside [1], so $T_{\text{spot}}$/$T_{\text{phot}}$ = ($N_{o}$/$N_{i}$)(1 − B²/$2\mu ₀P_{\text{phot}}$) [1]; with $N_{i}$ ≈ $N_{o}$, $T_{\text{spot}}$ < $T_{\text{phot}}$, so the spot is cooler and appears dark [1].

> [!question] Q2 · 3 marks
> A sunspot has B = 0.15 T and the photospheric gas pressure is 1.4 × 10⁴ Pa at T = 5780 K. Use the simple model to estimate the spot's temperature, and comment.
>
> > [!success]- Mark scheme
> > Magnetic pressure B²/2μ₀ = 0.0225/(2 × 4π × 10⁻⁷) ≈ 9.0 × 10³ Pa [1]. Fraction of $P_{\text{phot}}$: 9.0/14 = 0.64 [1]. $T_{\text{spot}}$ ≈ 5780 × (1 − 0.64) ≈ 2100 K; the simple model over-cools (real umbrae are ~4000 K) but shows the right trend [1].

> [!question] Q3 · 4 marks
> Describe the layers of the solar atmosphere, giving their temperatures and how each is best observed.
>
> > [!success]- Mark scheme
> > Photosphere: the visible surface, ~5780 K, absorption spectrum, seen in optical/near-IR (peak ~500 nm) [1]. Chromosphere: thin layer above, hotter, emission spectrum, seen in Hα (656.3 nm) and Ca II, briefly at totality [1]. Corona: ~10⁶ K, very tenuous, seen in X-ray/EUV or in white light by Thomson scattering (eclipse or coronagraph) [1]; it traces the magnetic field and its heating is unexplained [1].

> [!question] Q4 · 2 marks
> What causes Fraunhofer lines?
>
> > [!success]- Mark scheme
> > Atoms in the Sun's cooler upper atmosphere [1] absorb specific wavelengths of the continuous light coming from below, leaving dark absorption lines [1].

> [!question] Q5 · 4 marks
> Give the composition, speeds, density and magnetic field of the solar wind at 1 AU.
>
> > [!success]- Mark scheme
> > ~95 % protons, ~4 % He²⁺, some heavier ions, plus electrons (quasi-neutral) [1]. Slow wind 300–500 km s⁻¹ from near the equator; fast wind 500–900 km s⁻¹ from near the poles [1]. Density ~5–10 cm⁻³ [1]. Field 3–20 nT [1].

> [!question] Q6 · 3 marks
> Why does the solar wind carry the Sun's magnetic field with it, and where does the switch-over happen?
>
> > [!success]- Mark scheme
> > The wind is a highly conducting plasma, so the field is frozen in to it [1]. Close to the Sun (in the corona) magnetic forces dominate the plasma [1]; beyond the Alfvén radius (a few R☉) the flow energy dominates and drags the field outwards as the IMF [1].

> [!question] Q7 · 4 marks
> Name, in order going outwards, the boundaries of the heliosphere and say what happens at each.
>
> > [!success]- Mark scheme
> > The supersonic wind flows out undisturbed to ~70 AU [1]. Termination shock: the wind slows from supersonic to subsonic [1]. Heliosheath: the slowed, compressed wind between the termination shock and the heliopause [1]. Heliopause: the edge of the solar wind, where it meets the interstellar medium (~100 AU upstream); a bow shock may lie beyond [1].

> [!question] Q8 · 2 marks
> How did comets provide the first evidence for the solar wind?
>
> > [!success]- Mark scheme
> > Ion tails point a few degrees away from exactly anti-sunward [1], which means they are carried by a medium flowing outwards at a finite speed of a few hundred km s⁻¹ (aberration) [1].

> [!question] Q9 · 3 marks · PS Exam 2022 Q2a
> A CME arrives at Jupiter (5.203 AU) 11 days 20.5 hours after a flare is seen on the Sun. Find its average speed.
>
> > [!success]- Mark scheme
> > Distance ≈ 5.203 AU = 7.78 × 10¹¹ m (minus the Sun's radius, negligible) [1]. Time = 11 × 86 400 + 20.5 × 3600 = 1.024 × 10⁶ s (ignoring the 8 min light time) [1]. Speed ≈ 7.6 × 10⁵ m s⁻¹ = 760 km s⁻¹ [1].

> [!question] Q10 · 3 marks · PS Exam 2022 Q2b
> The same CME (760 km s⁻¹) passed a planet roughly on the Sun–Jupiter line 8.4 days before reaching Jupiter. Which planet?
>
> > [!success]- Mark scheme
> > Distance covered in 8.4 days: 760 × 10³ × 8.4 × 86 400 ≈ 5.5 × 10¹¹ m ≈ 3.7 AU [1]. So the planet is at 5.2 − 3.7 ≈ 1.5 AU [1]: Mars [1].

> [!question] Q11 · 2 marks · PS Exam 2022 Q2cd
> A fast CME reaches Jupiter when the ambient wind is ~400 km s⁻¹. What happens to Jupiter's magnetopause? What might a bright comet near the Sun–Jupiter line show?
>
> > [!success]- Mark scheme
> > The higher dynamic pressure compresses the magnetosphere, so the magnetopause moves inwards towards the planet [1]. The comet's ion tail would change direction and structure, possibly disconnecting [1].

> [!question] Q12 · 4 marks · PS Exam 2021 Q2fg
> The solar wind near Earth has n = 10⁷ m⁻³ and v = 410 km s⁻¹. (a) Assuming constant speed and n ∝ 1/r², find the ratio of dynamic pressure at Saturn (9.5 AU) to that at Earth. (b) How long does this wind take to travel from Earth to Saturn?
>
> > [!success]- Mark scheme
> > (a) Dynamic pressure ρv² ∝ n at constant v [1], so ratio = 1/9.5² = 0.011 [2]. (b) 8.5 AU = 1.27 × 10¹² m; t = 1.27 × 10¹²/4.1 × 10⁵ = 3.1 × 10⁶ s ≈ 36 days [1].

> [!question] Q13 · 2 marks · PS Exam 2022 Q2j
> Spacecraft monitoring the solar wind at Sun–Earth L1 need more fuel to stay in place than ones at L5. Why?
>
> > [!success]- Mark scheme
> > L1 is an unstable equilibrium point, so any drift grows and must be corrected [1]; L5 is stable, so a craft there naturally stays nearby [1].

## True or false?
- Sunspots are cooler than the surrounding photosphere. → **True**. Magnetic pressure supports part of the load, so less thermal pressure is needed.
- The corona is cooler than the photosphere. → **False**. The corona is ~10⁶ K; the photosphere ~5780 K.
- The chromosphere shows an emission spectrum. → **True**. Unlike the photosphere's absorption spectrum.
- The fast solar wind comes mainly from the equator. → **False**. Fast wind comes from near the poles; slow from the equator.
- The Sun's magnetic polarity reverses every 11 years. → **True**. So the full magnetic cycle is 22 years.
- The termination shock is where the solar wind meets interstellar plasma. → **False**. That is the heliopause; the termination shock is where the wind becomes subsonic.
- The CNO cycle is much more temperature-sensitive than the pp chain. → **True**. ∝ T¹⁷ vs T⁴.
- The corona is seen in visible light by Thomson scattering. → **True**. Light scattered by free electrons.
- Energy is carried by convection throughout the Sun's interior. → **False**. Radiation carries it from 0.2 to 0.7 R☉; convection only in the outer 30 %.
- Most of the Oort cloud lies outside the heliosphere. → **True**. It is in interstellar space.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
