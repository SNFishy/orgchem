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
> [[QP S06 - Postulates of QM (Part II)|Notes]] [[QP S06 Slides|Slides]] **Defs** [[QP S06 Equations|Eqns]] [[QP S06 Derivations|Derivs]] [[QP S06 Flashcards|Cards]] [[QP S06 Questions|Questions]] [[QP S05 Definitions|◀ S05]] [[QP S07 Definitions|S07 ▶]]

# S06 · Definitions

> [!lede]
> Postulates of QM (Part II) · 15 definitions · test yourself: [[QP Definition Test|🔤 Definition Test]] · [[QP Definition Recall|🧠 Recall]] · [[QP Fill the Gap|✏️ Fill the Gap]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 6, "page": "defs"})
```
- **Orthogonal eigenfunctions**: ∫φₙ*φₘ dτ = 0 for n ≠ m; true for a Hermitian operator's eigenfunctions with different eigenvalues.
- **Orthonormal set**: Functions with ∫φₙ*φₘ dτ = δₙₘ.
- **Kronecker delta**: δₙₘ = 1 if n = m and 0 otherwise.
- **Complete set**: A set of functions such that any well-behaved function can be written as a sum of them.
- **Expansion coefficient**: aₙ = ∫φₙ*ψ dτ, the amount of eigenfunction φₙ in the state ψ.
- **Postulate 4**: If ψ = Σaₙφₙ (eigenfunctions of Q̂), a measurement of Q gives qₙ with probability |aₙ|².
- **Postulate 5**: The wave function evolves in time according to the TDSE, iħ ∂Ψ/∂t = ĤΨ.
- **Expectation value**: The average of many measurements on identically prepared systems: ⟨Q⟩ = ∫ψ*Q̂ψ dτ = Σ|aₙ|²qₙ.
- **Commutator**: [Â, B̂] = ÂB̂ − B̂Â.
- **Compatible observables**: Observables whose operators commute; they share eigenfunctions and can be known precisely at the same time.
- **Canonical commutation relation**: [X̂, $\hat{P}_{x}$] = iħ (equivalently [$\hat{P}_{x}$, X̂] = −iħ).
- **Degeneracy**: Two or more independent eigenfunctions sharing one eigenvalue.
- **Stationary state**: An energy eigenstate, Ψ = φₙ$e^{-iEₙt/\hbar }$, whose probability density and expectation values don't change with time.
- **Perturbation theory**: A method for approximating energies when Ĥ = Ĥ⁽⁰⁾ + Ĥ' and the small extra term Ĥ' spoils an exact solution.
- **First-order energy correction**: Eₙ⁽¹⁾ = ∫φₙ⁽⁰⁾*Ĥ'φₙ⁽⁰⁾ dτ, the average of the perturbation in the unperturbed state.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
