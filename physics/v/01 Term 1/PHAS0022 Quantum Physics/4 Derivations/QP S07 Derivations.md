---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/QP", "phys/QP/S07"]
module: "QP"
lecture: 7
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S07"]]})
```
> [!tabs]
> [[QP S07 - Angular Momentum|Notes]] [[QP S07 Slides|Slides]] [[QP S07 Definitions|Defs]] [[QP S07 Equations|Eqns]] **Derivs** [[QP S07 Flashcards|Cards]] [[QP S07 Questions|Questions]] [[QP S06 Derivations|◀ S06]] [[QP S08 Derivations|S08 ▶]]

# S07 · Derivations

> [!lede]
> Angular Momentum · 3 derivations · practise them: [[QP Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 7, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "QP", "lec": 7})
```

## Written out in full
### [$\hat{L}_{x}$, $\hat{L}_{y}$] = $i\hbar \hat{L}_{z}$
*Goal: [$\hat{L}_{x}$, $\hat{L}_{y}$] = $i\hbar \hat{L}_{z}$*

1. $\hat{L}_{x}$ = Ŷ$\hat{P}_{z}$ − $\hat{Z}\hat{P}_{y}$, $\hat{L}_{y}$ = $\hat{Z}\hat{P}_{x}$ − $\hat{X}\hat{P}_{z}$.
2. Expand the commutator; only pairs containing Ẑ with $\hat{P}_{z}$ fail to commute.
3. [Ŷ$\hat{P}_{z}$, $\hat{Z}\hat{P}_{x}$] = Ŷ$\hat{P}_{x}$[$\hat{P}_{z}$, Ẑ] = −iħŶ$\hat{P}_{x}$.
4. [$\hat{Z}\hat{P}_{y}$, $\hat{X}\hat{P}_{z}$] = $\hat{X}\hat{P}_{y}$[Ẑ, $\hat{P}_{z}$] = $i\hbar \hat{X}\hat{P}_{y}$.
5. Total: [$\hat{L}_{x}$, $\hat{L}_{y}$] = −iħŶ$\hat{P}_{x}$ + $i\hbar \hat{X}\hat{P}_{y}$ = iħ($\hat{X}\hat{P}_{y}$ − Ŷ$\hat{P}_{x}$).

$$
[\hat L_x,\hat L_y] = i\hbar\hat L_z
$$

### Eigenvalues of $\hat{L}_{z}$
*Goal: $L_{z}$ = mħ, m integer*

1. −iħ ∂Φ/∂φ = $L_{z}$Φ.
2. Solution Φ = $e^{iL_{z}\varphi /\hbar }$.
3. Single-valued: Φ(φ + 2π) = Φ(φ), so $e^{2\pi iL_{z}/\hbar }$ = 1.
4. $L_{z}$/ħ must be an integer m.

$$
L_z = m\hbar,\ \Phi = e^{im\phi}
$$

### Vector model angle
*Goal: cos α = m/√(l(l+1))*

1. |L| = √(l(l + 1))ħ.
2. $L_{z}$ = mħ.
3. cos α = $L_{z}$/|L|.
4. Since |m| ≤ l < √(l(l + 1)), α ≠ 0: L never points exactly along z.

$$
\cos\alpha = \frac{m}{\sqrt{l(l+1)}}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
