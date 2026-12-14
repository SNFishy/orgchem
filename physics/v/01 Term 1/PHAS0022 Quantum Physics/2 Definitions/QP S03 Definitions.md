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
> [[QP S03 - Postulates of QM (Part I)|Notes]] [[QP S03 Slides|Slides]] **Defs** [[QP S03 Equations|Eqns]] [[QP S03 Derivations|Derivs]] [[QP S03 Flashcards|Cards]] [[QP S03 Questions|Questions]] [[QP S02 Definitions|◀ S02]] [[QP S04 Definitions|S04 ▶]]

# S03 · Definitions

> [!lede]
> Postulates of QM (Part I) · 20 definitions · test yourself: [[QP Definition Test|🔤 Definition Test]] · [[QP Definition Recall|🧠 Recall]] · [[QP Fill the Gap|✏️ Fill the Gap]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 3, "page": "defs"})
```
- **Postulate 1**: A wave function exists from which all possible predictions about a system's physical properties can be obtained; it is continuous, square-integrable and single-valued.
- **Postulate 2**: Every observable has a linear Hermitian operator; its eigenvalues are the possible results, and straight after a measurement the state is the matching eigenfunction.
- **Postulate 3**: Position and momentum operators are X̂ = x and P̂ = −iħ d/dx (−iħ∇ in 3D); other operators follow from the classical formulas.
- **Born rule**: |Ψ(x, t)|² dx is the probability of finding the particle between x and x + dx.
- **Probability density**: |Ψ|² = Ψ*Ψ, the probability per unit length (or volume) of finding the particle.
- **Normalised wave function**: One with ∫|Ψ|² dx = 1 over all space.
- **Square-integrable**: A function whose ∫|f|² dx over all space is finite, so it can be normalised.
- **Operator**: A rule that acts on a function to give a new function.
- **Eigenvalue equation**: Q̂φ = qφ: the operator acting on the eigenfunction φ just multiplies it by the eigenvalue q.
- **Eigenfunction**: A function that an operator only rescales, Q̂φ = qφ.
- **Eigenvalue**: The number q in Q̂φ = qφ; for an observable, a possible measurement result.
- **Hamiltonian**: The energy operator Ĥ = −(ħ²/2m)∇² + V; the TISE is Ĥφ = Eφ.
- **Hermitian operator**: An operator with ∫f*Q̂g dτ = ∫g(Q̂f)* dτ for all well-behaved f, g; it has real eigenvalues.
- **Linear operator**: An operator with Q̂(c₁f₁ + c₂f₂) = c₁Q̂f₁ + c₂Q̂f₂, so superpositions stay valid.
- **Momentum operator**: P̂ = −iħ d/dx (−iħ∇ in 3D).
- **Position operator**: X̂ = x; its eigenfunctions are Dirac deltas δ(x − x₀).
- **Dirac delta function**: δ(x − x₀): zero except at x₀, with ∫δ dx = 1 and ∫f(x)δ(x − x₀)dx = f(x₀).
- **Collapse on measurement**: After measuring Q and getting qₙ, the state becomes the eigenfunction φₙ; repeating the measurement at once gives qₙ again.
- **Kinetic energy operator**: T̂ = P̂²/2m = −(ħ²/2m)d²/dx².
- **Angular momentum operator**: L̂ = R̂ × P̂ = −iħ(r × ∇).

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
