---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W09"]
module: "EM"
lecture: 9
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W09"]]})
```
> [!tabs]
> [[EM W09 - RL, LC and AC Circuits|Notes]] [[EM W09 Slides|Slides]] [[EM W09 Definitions|Defs]] [[EM W09 Equations|Eqns]] **Derivs** [[EM W09 Flashcards|Cards]] [[EM W09 Questions|Questions]] [[EM W08 Derivations|◀ W08]] [[EM W10 Derivations|W10 ▶]]

# W09 · Derivations

> [!lede]
> RL, LC and AC Circuits · 4 derivations · practise them: [[EM Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 9, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "EM", "lec": 9})
```

## Written out in full
### Current growth in an RL circuit
*Goal: Find I(t) after the switch is closed.*

1. Loop rule: ε − IR − L dI/dt = 0.
2. Rearrange: dI/(ε/R − I) = (R/L) dt.
3. Integrate from 0: −ln[(ε/R − I)/(ε/R)] = Rt/L.
4. I = (ε/R)(1 − $e^{-t/\tau _{L}}$), $\tau _{L}$ = L/R.

$$
I = \frac{\varepsilon}{R}(1 - e^{-t/\tau_L})
$$

### Energy stored in an inductor
*Goal: Show U = ½LI².*

1. Power delivered to the inductor: P = εI = LI dI/dt.
2. U = ∫P dt = $\int ₀^{I}$ LI′ dI′ = ½LI².
3. Solenoid: L = μ₀n²Al and I = B/(μ₀n) give U = (B²/2μ₀)Al, so $u_{B}$ = B²/2μ₀.

$$
U = \tfrac12 LI^2
$$

### LC oscillations
*Goal: Show q oscillates at ω₀ = 1/√(LC).*

1. Loop rule (no source): −L dI/dt − q/C = 0, with I = dq/dt.
2. L q̈ + q/C = 0, i.e. q̈ = −q/(LC): SHM.
3. Solution q = Q cos(ω₀t + φ), ω₀ = 1/√(LC).
4. Energy: q²/2C + ½LI² = Q²/2C (constant), so $I_{\text{max}}$ = Q/√(LC) = ω₀Q.

$$
\omega_0 = \frac{1}{\sqrt{LC}}
$$

### Capacitor and inductor reactance
*Goal: Find the current amplitude and phase for a capacitor and an inductor driven at ω.*

1. Capacitor: q = $CV_{m}$ sin ωt ⇒ I = $\omega CV_{m}$ cos ωt = ($V_{m}$/$X_{C}$) sin(ωt + 90°): leads by 90°, $X_{C}$ = 1/ωC.
2. Inductor: L dI/dt = $V_{m}$ sin ωt ⇒ I = −($V_{m}$/ωL) cos ωt = ($V_{m}$/$X_{L}$) sin(ωt − 90°): lags by 90°, $X_{L}$ = ωL.

$$
X_C = \frac{1}{\omega C},\quad X_L = \omega L
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
