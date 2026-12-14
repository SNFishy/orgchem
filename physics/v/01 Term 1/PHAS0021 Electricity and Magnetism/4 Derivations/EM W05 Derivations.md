---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W05"]
module: "EM"
lecture: 5
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W05"]]})
```
> [!tabs]
> [[EM W05 - Dielectrics, Current, Resistance and Circuits|Notes]] [[EM W05 Slides|Slides]] [[EM W05 Definitions|Defs]] [[EM W05 Equations|Eqns]] **Derivs** [[EM W05 Flashcards|Cards]] [[EM W05 Questions|Questions]] [[EM W04 Derivations|◀ W04]] [[EM W06 Derivations|W06 ▶]]

# W05 · Derivations

> [!lede]
> Dielectrics, Current, Resistance and Circuits · 5 derivations · practise them: [[EM Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 5, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "EM", "lec": 5})
```

## Written out in full
### Current from drift velocity
*Goal: Show I = $nAv_{d}$q.*

1. In time Δt carriers move $v_{d}$Δt, so the volume passing a cross-section is $Av_{d}$Δt.
2. Number of carriers in it: $nAv_{d}$Δt.
3. Charge passing: $nAv_{d}$qΔt.
4. Divide by Δt: I = $nAv_{d}$q; per unit area J = $nqv_{d}$.

$$
I = nAv_dq
$$

### Microscopic Ohm's law
*Goal: Show J = σE from V = IR.*

1. Uniform wire: V = EL, I = JA, R = ρL/A.
2. V = IR ⇒ EL = JA ρL/A = JρL.
3. E = ρJ, i.e. J = σE with σ = 1/ρ.

$$
\mathbf{J} = \sigma\mathbf{E}
$$

### Torque and energy of a dipole in a field
*Goal: Find τ and U for a dipole at angle θ.*

1. τ = r₊ × (qE) + r₋ × (−qE) = q(r₊ − r₋) × E = p × E.
2. |τ| = pE sin θ.
3. Work done rotating from θᵢ to $\theta _{f}$ against the field: ΔU = ∫ pE sin θ dθ = −pE(cos $\theta _{f}$ − cos θᵢ).
4. Choose U = 0 at θ = 90°: U = −pE cos θ = −p·E.

$$
U = -\mathbf{p}\cdot\mathbf{E}
$$

### Charging a capacitor through a resistor
*Goal: Find q(t) and I(t).*

1. Loop rule: ε − IR − q/C = 0, with I = dq/dt.
2. dq/dt = (Cε − q)/(RC).
3. Separate: ∫dq/(Cε − q) = ∫dt/RC ⇒ −ln(Cε − q) = t/RC + const.
4. With q(0) = 0: q = Cε(1 − $e^{-t/RC}$).
5. Differentiate: I = (ε/R)$e^{-t/RC}$; at t = RC, I/I₀ = e⁻¹ = 0.368.

$$
q(t) = C\varepsilon(1 - e^{-t/RC})
$$

### Dielectric increases capacitance
*Goal: Show C = $\varepsilon _{r}$C₀ for a filled parallel-plate capacitor.*

1. Free charge Q on the plates gives E₀ = Q/(ε₀A) in vacuum.
2. The dielectric's induced dipoles reduce the field to E = E₀/$\varepsilon _{r}$.
3. ΔV = Ed = Qd/($\varepsilon _{r}$ε₀A).
4. C = Q/ΔV = $\varepsilon _{r}$ε₀A/d = $\varepsilon _{r}$C₀.

$$
C = \varepsilon_r C_0
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
