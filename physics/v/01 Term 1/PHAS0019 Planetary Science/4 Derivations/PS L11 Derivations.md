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
> [[PS L11 - Exoplanets|Notes]] [[PS L11 Slides|Slides]] [[PS L11 Definitions|Defs]] [[PS L11 Equations|Eqns]] **Derivs** [[PS L11 Flashcards|Cards]] [[PS L11 Questions|Questions]] [[PS L10 Derivations|◀ L10]]

# L11 · Derivations

> [!lede]
> Exoplanets · 3 derivations · practise them: [[PS Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 11, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "PS", "lec": 11})
```

## Written out in full
### Transit depth
*Goal: Find the fractional drop in brightness when a planet transits its star.*

1. The star appears as a uniformly bright disk of area πR*².
2. The planet blocks a dark disk of area $\pi R_{p}$².
3. The star–planet distance is tiny compared with the distance to us, so both are seen at the same scale.
4. ΔF/F₀ = $\pi R_{p}$²/πR*².

$$
\frac{\Delta F}{F_0} = \left(\frac{R_p}{R_*}\right)^2
$$

### Radial velocity from a Doppler shift
*Goal: Turn a measured wavelength shift into the star's velocity.*

1. Non-relativistic Doppler shift: Δλ/λ = Δv/c.
2. So Δv = cΔλ/λ (use the same units for Δλ and λ).
3. This is only the line-of-sight component. For inclination i, $v_{t}$rue = Δv/sin i.
4. Example: ±0.00027 nm at 550 nm gives Δv = 3 × 10⁸ × 0.00027/550 = 147 m/s.

$$
\Delta v = c\,\frac{\Delta\lambda}{\lambda}
$$

### Exoplanet temperature from its star's luminosity
*Goal: Find an exoplanet's equilibrium temperature or distance.*

1. Stellar flux at 1 AU: F = L*/(4π(1 AU)²).
2. Planet's equilibrium: $T_{e}$ = [F(1 − A)/(4σR²)]${}^{1/4}$, R in AU.
3. Rearrange for distance: R² = F(1 − A)/($4\sigma T_{e}$⁴).
4. Example (Exam 2023): L = L☉/4 gives F ≈ 342 W m⁻²; T = 340 K, A = 0.45 gives R ≈ 0.249 AU.

$$
R = \sqrt{\frac{F(1-A)}{4\sigma T_e^4}}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
