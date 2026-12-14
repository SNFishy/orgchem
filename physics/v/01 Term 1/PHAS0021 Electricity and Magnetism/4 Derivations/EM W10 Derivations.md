---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W10"]
module: "EM"
lecture: 10
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W10"]]})
```
> [!tabs]
> [[EM W10 - RLC Circuits and Maxwell's Equations|Notes]] [[EM W10 Slides|Slides]] [[EM W10 Definitions|Defs]] [[EM W10 Equations|Eqns]] **Derivs** [[EM W10 Flashcards|Cards]] [[EM W10 Questions|Questions]] [[EM W09 Derivations|◀ W09]]

# W10 · Derivations

> [!lede]
> RLC Circuits and Maxwell's Equations · 3 derivations · practise them: [[EM Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 10, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "EM", "lec": 10})
```

## Written out in full
### Impedance from a phasor diagram
*Goal: Find the current amplitude in a series RLC circuit.*

1. Same current I in all three. Voltage amplitudes: $V_{R}$ = IR (in phase), $V_{L}$ = $IX_{L}$ (leads by 90°), $V_{C}$ = $IX_{C}$ (lags by 90°).
2. $V_{L}$ and $V_{C}$ point opposite ways, so they combine to I($X_{L}$ − $X_{C}$), at right angles to $V_{R}$.
3. Pythagoras: $\varepsilon _{m}$² = I²R² + I²($X_{L}$ − $X_{C}$)².
4. I = $\varepsilon _{m}$/Z with Z = √(R² + ($X_{L}$ − $X_{C}$)²); tan φ = ($X_{L}$ − $X_{C}$)/R.

$$
Z = \sqrt{R^2 + (X_L - X_C)^2}
$$

### Average power in an AC circuit
*Goal: Show $P_{\text{avg}}$ = $I_{\text{rms}}$²R.*

1. Instantaneous power in R: P = I² sin²(ωt − φ) R.
2. Average of sin² over a cycle is ½.
3. $P_{\text{avg}}$ = ½I²R = (I/√2)²R = $I_{\text{rms}}$²R.
4. With $I_{\text{rms}}$ = $\varepsilon _{\text{rms}}$/Z and cos φ = R/Z: $P_{\text{avg}}$ = $\varepsilon _{\text{rms}}$ $I_{\text{rms}}$ cos φ.

$$
P_{\text{avg}} = I_{\text{rms}}^2R
$$

### Wave equation from Maxwell's equations
*Goal: Show E obeys a wave equation with speed 1/√(μ₀ε₀).*

1. In vacuum: ∇·E = 0, ∇ × E = −∂B/∂t, ∇ × B = μ₀ε₀∂E/∂t.
2. Take the curl of Faraday: ∇ × (∇ × E) = −∂(∇ × B)/∂t = −μ₀ε₀∂²E/∂t².
3. Identity: ∇ × (∇ × E) = ∇(∇·E) − ∇²E = −∇²E.
4. So ∇²E = μ₀ε₀∂²E/∂t²: a wave with v² = 1/(μ₀ε₀).
5. v = 1/√(4π × 10⁻⁷ × 8.85 × 10⁻¹²) = 3.00 × 10⁸ m s⁻¹ = c.

$$
c = \frac{1}{\sqrt{\mu_0\varepsilon_0}}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
