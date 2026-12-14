---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/QP", "phys/QP/S06"]
module: "QP"
lecture: 6
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S06"]]})
```
> [!tabs]
> [[QP S06 - Postulates of QM (Part II)|Notes]] [[QP S06 Slides|Slides]] [[QP S06 Definitions|Defs]] [[QP S06 Equations|Eqns]] **Derivs** [[QP S06 Flashcards|Cards]] [[QP S06 Questions|Questions]] [[QP S05 Derivations|◀ S05]] [[QP S07 Derivations|S07 ▶]]

# S06 · Derivations

> [!lede]
> Postulates of QM (Part II) · 5 derivations · practise them: [[QP Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 6, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "QP", "lec": 6})
```

## Written out in full
### Orthogonality of eigenfunctions
*Goal: ∫φₙ*φₘ dτ = 0 for qₙ ≠ qₘ*

1. Hermitian: ∫φₙ*Q̂φₘ dτ = ∫φₘ(Q̂φₙ)* dτ.
2. LHS = qₘ∫φₙ*φₘ dτ.
3. RHS = qₙ*∫φₘφₙ* dτ = qₙ∫φₙ*φₘ dτ (eigenvalues real).
4. (qₘ − qₙ)∫φₙ*φₘ dτ = 0.

$$
\int\phi_n^*\phi_m\,d\tau = 0\ (q_n\ne q_m)
$$

### Finding the expansion coefficients
*Goal: aₘ = ∫φₘ*ψ dτ*

1. ψ = Σaₙφₙ.
2. Multiply by φₘ* and integrate: ∫φₘ*ψ = Σaₙ∫φₘ*φₙ.
3. Orthonormality leaves only n = m.

$$
a_m = \int\phi_m^*\psi\,d\tau
$$

### Expectation value from probabilities
*Goal: ∫ψ*Q̂ψ dτ = Σ|aₙ|²qₙ*

1. Q̂ψ = Σaₙqₙφₙ.
2. ∫ψ*Q̂ψ = Σₘ,ₙ aₘ*aₙqₙ∫φₘ*φₙ.
3. Orthonormality: δₘₙ kills cross terms.

$$
\langle Q\rangle = \sum|a_n|^2q_n
$$

### Position–momentum commutator
*Goal: [X̂, $\hat{P}_{x}$] = iħ*

1. Act on a test function f: [X̂, $\hat{P}_{x}$]f = x(−iħf') − (−iħ)(xf)'.
2. (xf)' = f + xf'.
3. = −iħxf' + iħf + iħxf' = iħf.

$$
[\hat X,\hat P_x] = i\hbar
$$

### Time evolution of a general state
*Goal: Ψ(x, t) = Σaₙφₙ$e^{-iEₙt/\hbar }$*

1. Each φₙ$e^{-iEₙt/\hbar }$ solves the TDSE.
2. The TDSE is linear, so a sum does too.
3. At t = 0 it equals ψ(x, 0) = Σaₙφₙ, with aₙ = ∫φₙ*ψ(x, 0) dτ.

$$
\Psi(x,t) = \sum_na_n\phi_ne^{-iE_nt/\hbar}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
