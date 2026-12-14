---
cssclasses: ["oc-page", "oc-site", "oc-book"]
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
> [[PS L04 - Minor Bodies|Notes]] [[PS L04 Slides|Slides]] [[PS L04 Definitions|Defs]] [[PS L04 Equations|Eqns]] **Derivs** [[PS L04 Flashcards|Cards]] [[PS L04 Questions|Questions]] [[PS L03 Derivations|◀ L03]] [[PS L05 Derivations|L05 ▶]]

# L04 · Derivations

> [!lede]
> Minor Bodies · 2 derivations · practise them: [[PS Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 4, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "PS", "lec": 4})
```

## Written out in full
### Radiation vs solar wind pressure at Jupiter (Sheet 2 Q8)
*Goal: Compare the pressure of sunlight with that of the solar wind at 5 AU.*

1. Flux at 5 AU: $f_{J}$ = L☉/(4π(5 AU)²) = 3.83 × 10²⁶ / (4π(7.5 × 10¹¹)²) ≈ 54 W m⁻².
2. Radiation pressure on an absorber: $f_{J}$/c ≈ 54/3 × 10⁸ ≈ 1.8 × 10⁻⁷ Pa.
3. Solar wind: ρ = 8.35 × 10⁻²⁵ g cm⁻³ = 8.35 × 10⁻²² kg m⁻³, V = 4 × 10⁵ m s⁻¹.
4. ρV² ≈ 8.35 × 10⁻²² × 1.6 × 10¹¹ ≈ 1.3 × 10⁻¹⁰ Pa.
5. Light pushes ~1000× harder than the solar wind (solar sails work).

$$
P_{\text{rad}} \approx 1.8\times10^{-7}\,\text{Pa} \gg \rho V^2 \approx 1.3\times10^{-10}\,\text{Pa}
$$

### Equilibrium temperature
*Goal: Find $T_{e}$ for a body of albedo A at R AU.*

1. Absorbed power: the body intercepts sunlight over its cross-section πr²: $P_{\text{in}}$ = (F/R²)(1 − A)πr².
2. Emitted power (fast rotator, whole surface): $P_{\text{out}}$ = 4πr²σT⁴.
3. Balance: (F/R²)(1 − A)πr² = 4πr²σT⁴.
4. Cancel πr²: T⁴ = F(1 − A)/(4σR²).

$$
T_e = \left(\frac{F(1-A)}{4\sigma R^2}\right)^{1/4}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
