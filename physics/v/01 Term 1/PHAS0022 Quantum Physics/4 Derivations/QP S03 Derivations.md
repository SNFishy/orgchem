---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/QP", "phys/QP/S03"]
module: "QP"
lecture: 3
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S03"]]})
```
> [!tabs]
> [[QP S03 - Postulates of QM (Part I)|Notes]] [[QP S03 Slides|Slides]] [[QP S03 Definitions|Defs]] [[QP S03 Equations|Eqns]] **Derivs** [[QP S03 Flashcards|Cards]] [[QP S03 Questions|Questions]] [[QP S02 Derivations|◀ S02]] [[QP S04 Derivations|S04 ▶]]

# S03 · Derivations

> [!lede]
> Postulates of QM (Part I) · 4 derivations · practise them: [[QP Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 3, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "QP", "lec": 3})
```

## Written out in full
### Hermitian operators have real eigenvalues
*Goal: qₘ = qₘ**

1. Q̂φₘ = qₘφₘ, so (Q̂φₘ)* = qₘ*φₘ*.
2. Hermitian condition with f = g = φₘ: ∫φₘ*Q̂φₘ dτ = ∫φₘ(Q̂φₘ)* dτ.
3. LHS = qₘ∫|φₘ|² dτ.
4. RHS = qₘ*∫|φₘ|² dτ.
5. ∫|φₘ|² ≠ 0, so qₘ = qₘ*.

$$
q_m\ \text{is real}
$$

### −iħ d/dx is Hermitian
*Goal: ∫f*(−iħg') dx = ∫g(−iħf')* dx*

1. LHS = −iħ∫f* g' dx.
2. Integrate by parts: = −iħ([f*g] − ∫g df*/dx dx).
3. f, g vanish at infinity, so the bracket is 0: LHS = iħ∫g df*/dx dx.
4. iħ df*/dx = (−iħ df/dx)*, so LHS = ∫g(P̂f)* dx.

$$
\hat P = -i\hbar\,d/dx\ \text{is Hermitian}
$$

### Ô² is Hermitian if Ô is
*Goal: ∫f*Ô²g dτ = ∫g(Ô²f)* dτ*

1. ∫f*Ô(Ôg) dτ: treat Ôg as a function and use Hermiticity: = ∫(Ôg)(Ôf)* dτ.
2. Reorder: = ∫(Ôf)*(Ôg) dτ.
3. Use Hermiticity again on the remaining Ô: = ∫g(Ô(Ôf))* dτ.

$$
\int f^*\hat O^2g\,d\tau = \int g(\hat O^2f)^*\,d\tau
$$

### Kinetic energy operator
*Goal: T̂ = −(ħ²/2m)d²/dx²*

1. Classically T = p²/2m.
2. Postulate 3: replace p by P̂ = −iħ d/dx.
3. P̂P̂ = (−iħ)² d²/dx² = −ħ² d²/dx².

$$
\hat T = -\frac{\hbar^2}{2m}\frac{d^2}{dx^2}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
