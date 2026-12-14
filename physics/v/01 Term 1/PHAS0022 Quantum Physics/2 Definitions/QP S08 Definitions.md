---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/QP", "phys/QP/S08"]
module: "QP"
lecture: 8
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S08"]]})
```
> [!tabs]
> [[QP S08 - 3D Potentials and the Hydrogen Atom|Notes]] [[QP S08 Slides|Slides]] **Defs** [[QP S08 Equations|Eqns]] [[QP S08 Derivations|Derivs]] [[QP S08 Flashcards|Cards]] [[QP S08 Questions|Questions]] [[QP S07 Definitions|◀ S07]] [[QP S09 Definitions|S09 ▶]]

# S08 · Definitions

> [!lede]
> 3D Potentials and the Hydrogen Atom · 16 definitions · test yourself: [[QP Definition Test|🔤 Definition Test]] · [[QP Definition Recall|🧠 Recall]] · [[QP Fill the Gap|✏️ Fill the Gap]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 8, "page": "defs"})
```
- **3D separation of variables**: For V = V₁(x) + V₂(y) + V₃(z), ψ = X(x)Y(y)Z(z) and E = $E_{x}$ + $E_{y}$ + $E_{z}$.
- **3D box degeneracy**: Different ($n_{x}$, $n_{y}$, $n_{z}$) giving the same $n_{x}$² + $n_{y}$² + $n_{z}$², and so the same energy, in a cubic box.
- **Central potential**: A potential that depends only on r, V(r), so angular momentum is conserved and ψ = R(r)$Y_{l}^{m}$(θ, φ).
- **Hydrogen-like atom**: A single electron bound to a nucleus of charge Ze (H, He⁺, Li²⁺…).
- **Reduced mass**: μ = $m_{e}$ $m_{N}$/($m_{e}$ + $m_{N}$), used so the nucleus's motion is included.
- **Radial equation**: The ODE for R(r) (or χ = rR) left after separating off $Y_{l}^{m}$; it contains l through the centrifugal term.
- **Effective potential**: $V_{\text{eff}}$ = V(r) + l(l + 1)ħ²/(2mr²), the Coulomb attraction plus a centrifugal barrier.
- **Centrifugal barrier**: The repulsive l(l + 1)ħ²/(2mr²) term that keeps l > 0 electrons away from the nucleus.
- **Bohr radius**: a₀ = 4πε₀ħ²/($m_{e}$e²) = 5.29 × 10⁻¹¹ m, the atomic unit of length.
- **Hartree energy**: $E_{H}$ = e²/(4πε₀a₀) = 27.2 eV, the atomic unit of energy.
- **Atomic units**: Units with ħ = $m_{e}$ = e = 4πε₀ = 1, so lengths are in a₀ and energies in $E_{H}$.
- **Principal quantum number**: n = 1, 2, 3…, which sets the hydrogen energy Eₙ = −13.6 eV × Z²/n²; l ranges from 0 to n − 1.
- **Hydrogen degeneracy**: Each level n has n² states (ignoring spin) because E doesn't depend on l or m.
- **Radial probability density**: P(r) = r²|R(r)|², the probability per unit radius of finding the electron at distance r.
- **Radial nodes**: Zeros of R(r) between 0 and ∞; there are n − l − 1 of them.
- **Spectroscopic notation**: s, p, d, f for l = 0, 1, 2, 3; e.g. 2p means n = 2, l = 1.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
