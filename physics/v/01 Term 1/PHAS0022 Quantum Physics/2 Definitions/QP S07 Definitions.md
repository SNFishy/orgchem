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
> [[QP S07 - Angular Momentum|Notes]] [[QP S07 Slides|Slides]] **Defs** [[QP S07 Equations|Eqns]] [[QP S07 Derivations|Derivs]] [[QP S07 Flashcards|Cards]] [[QP S07 Questions|Questions]] [[QP S06 Definitions|◀ S06]] [[QP S08 Definitions|S08 ▶]]

# S07 · Definitions

> [!lede]
> Angular Momentum · 10 definitions · test yourself: [[QP Definition Test|🔤 Definition Test]] · [[QP Definition Recall|🧠 Recall]] · [[QP Fill the Gap|✏️ Fill the Gap]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 7, "page": "defs"})
```
- **Orbital angular momentum operator**: L̂ = R̂ × P̂ = −iħ(r × ∇).
- **Angular momentum commutation relations**: [$\hat{L}_{x}$, $\hat{L}_{y}$] = $i\hbar \hat{L}_{z}$ and cyclic permutations; the components don't commute with each other.
- **Magnitude operator L̂²**: L̂² = $\hat{L}_{x}$² + $\hat{L}_{y}$² + $\hat{L}_{z}$², which commutes with every component.
- **Orbital quantum number l**: Labels the eigenvalue l(l + 1)ħ² of L̂², l = 0, 1, 2…
- **Magnetic quantum number m**: Labels the eigenvalue mħ of $\hat{L}_{z}$, an integer with |m| ≤ l.
- **Spherical harmonics**: $Y_{l}^{m}$(θ, φ) ∝ $P_{l}^{\vert m\vert }$(cos θ)$e^{im\varphi }$, the shared eigenfunctions of L̂² and $\hat{L}_{z}$.
- **Associated Legendre functions**: $P_{l}^{m}$(cos θ), the θ part of the spherical harmonics.
- **Vector model**: A picture of L as a vector of length √(l(l + 1))ħ with fixed z-component mħ, lying somewhere on a cone about z.
- **Degeneracy of l**: For each l there are 2l + 1 values of m.
- **Single-valuedness condition**: Requiring $e^{im\varphi }$ to repeat after 2π forces m to be an integer.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
