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
> **Notes** [[EM W10 Slides|Slides]] [[EM W10 Definitions|Defs]] [[EM W10 Equations|Eqns]] [[EM W10 Derivations|Derivs]] [[EM W10 Flashcards|Cards]] [[EM W10 Questions|Questions]] [[EM W09 - RL, LC and AC Circuits|◀ W09]]

# W10 · RLC Circuits and Maxwell's Equations

> [!lede]
> **Sources:** [[EM Practice W10 - RLC Circuits and Maxwell's Equations - Solutions.pdf|EM Practice W10 - RLC Circuits and Maxwell's Equations - Solutions]] · [[EM Practice W10 - RLC Circuits and Maxwell's Equations - Questions.pdf|EM Practice W10 - RLC Circuits and Maxwell's Equations - Questions]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 10, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "EM", "lec": 10, "strip": true, "word": "week"})
```
> [!summary] In one line
> In a driven series RLC circuit the impedance Z = √(R² + ($X_{L}$ − $X_{C}$)²) sets the current, the phase tells you whether it's capacitive or inductive, resonance ($X_{L}$ = $X_{C}$ at ω₀ = 1/√LC) gives the biggest current, average power uses rms values and the power factor, and the four Maxwell equations pull all of electromagnetism together and predict light.

## 1. The driven series RLC circuit
- Same current I sin(ωt − φ) through R, L and C; add the voltages as **phasors**.
$$Z = \sqrt{R^2 + (X_L - X_C)^2},\qquad I = \frac{\varepsilon_m}{Z},\qquad \tan\phi = \frac{X_L - X_C}{R}$$
- φ > 0: **inductive** (current lags ε). φ < 0: **capacitive** (current leads). φ = 0: **resonance**.
- Remove a component by deleting its reactance (e.g. RC only: Z = √(R² + $X_{C}$²)).

## 2. Resonance
- Maximum current when $X_{L}$ = $X_{C}$:
$$\omega_d = \omega_0 = \frac{1}{\sqrt{LC}},\qquad Z = R,\quad I_{\max} = \frac{\varepsilon_m}{R}$$
- Below resonance the capacitor dominates (current leads); above it the inductor dominates (current lags).
- **Quality factor** Q = ω₀L/R = (1/R)√(L/C): sharpness of the resonance peak (= 2π × stored energy/energy lost per cycle). The voltage across L (or C) at resonance can be Q times the source voltage.

### Parallel RLC (Homework 5)
- With R, L and C in **parallel**, 1/|$Z_{P}$| = √(1/R² + (1/ωL − ωC)²).
- |$Z_{P}$| → 0 at low ω (the inductor shorts it) and at high ω (the capacitor shorts it), with a **maximum of R at ω₀ = 1/√(LC)**.
- So the series circuit has an impedance **minimum** at resonance and the parallel circuit a **maximum**, at the same ω₀.

## 3. Power in AC circuits
- rms values: $**I_{\text{rms}}$ = I/√2**, $**V_{\text{rms}}$ = V/√2** (UK mains 230 V rms ⇒ peak 325 V).
- Only the resistor dissipates energy on average:
$$P_{\text{avg}} = I_{\text{rms}}^2R = \varepsilon_{\text{rms}}I_{\text{rms}}\cos\phi$$
- **cos φ** is the **power factor**; maximum at resonance. $P_{\text{avg}}$ = $\varepsilon _{\text{rms}}$²R/Z², which → 0 far from resonance in either direction.
- Voltmeters read rms values; in a series RLC, the source rms voltage is NOT the sum of the component rms voltages (phases!). If $V_{L}$ = $V_{C}$, they cancel and $V_{R}$ equals the source voltage.

## 4. Maxwell's equations
| Name | Integral form | Differential form | Meaning |
|---|---|---|---|
| Gauss (E) | ∮E·da = $Q_{\text{enc}}$/ε₀ | ∇·E = ρ/ε₀ | Charges are sources of E |
| Gauss (B) | ∮B·da = 0 | ∇·B = 0 | No magnetic monopoles |
| Faraday | ∮E·ds = −$d\Phi _{B}$/dt | ∇×E = −∂B/∂t | Changing B makes E |
| Ampère–Maxwell | ∮B·ds = μ₀I + $\mu ₀\varepsilon ₀d\Phi _{E}$/dt | ∇×B = μ₀J + μ₀ε₀∂E/∂t | Currents and changing E make B |
- Plus the Lorentz force F = q(E + v × B) to tell charges how to move.

## 5. Electromagnetic waves (where it all leads)
- In empty space (ρ = 0, J = 0), take the curl of Faraday's law and use Ampère–Maxwell:
$$\nabla^2\mathbf{E} = \mu_0\varepsilon_0\frac{\partial^2\mathbf{E}}{\partial t^2}$$
- That is a wave equation with speed **c = 1/√(μ₀ε₀) = 3.00 × 10⁸ m s⁻¹**: light is an electromagnetic wave.
- E and B are perpendicular to each other and to the direction of travel, in phase, with **E = cB**.

> [!check] Can you…
> - find Z, I and φ for a series RLC (or RC, RL) circuit and draw the phasor diagram?
> - state the resonance condition and explain the shape of I(ω)?
> - use rms values and $P_{\text{avg}}$ = $I_{\text{rms}}$²R = $\varepsilon _{\text{rms}}$ $I_{\text{rms}}$ cos φ?
> - write all four Maxwell equations in both forms and say what each means?
> - show that they predict waves travelling at 1/√(μ₀ε₀)?

> [!note] Still to come
> No slides for this week yet, so these notes are built from the practice sheet, Homework 4 and standard course content. Drop the slides into this lecture's Files folder when you get them.

## 🚦 Rate this week
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[EM Specification|E&M specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "EM", "lec": 10})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
