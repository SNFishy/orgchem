---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/QP", "phys/QP/S02"]
module: "QP"
lecture: 2
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S02"]]})
```
> [!tabs]
> [[QP S02 - Steps towards Wave Mechanics|Notes]] [[QP S02 Slides|Slides]] **Defs** [[QP S02 Equations|Eqns]] [[QP S02 Derivations|Derivs]] [[QP S02 Flashcards|Cards]] [[QP S02 Questions|Questions]] [[QP S01 Definitions|◀ S01]] [[QP S03 Definitions|S03 ▶]]

# S02 · Definitions

> [!lede]
> Steps towards Wave Mechanics · 11 definitions · test yourself: [[QP Definition Test|🔤 Definition Test]] · [[QP Definition Recall|🧠 Recall]] · [[QP Fill the Gap|✏️ Fill the Gap]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 2, "page": "defs"})
```
- **Plane wave**: A wave $A₀e^{i(kx - \omega t)}$ with a single wave number and frequency, spread uniformly over all space.
- **Euler's formula**: $e^{ix}$ = cos x + i sin x.
- **Classical wave equation**: ∂²A/∂x² = (1/v²)∂²A/∂t², which gives ω = vk and so E = pv; it fails for matter waves.
- **Dispersion relation**: The relation between ω and k; for a free non-relativistic particle ω = ħk²/2m.
- **Time-dependent Schrödinger equation**: iħ ∂Ψ/∂t = −(ħ²/2m)∂²Ψ/∂x² + VΨ, the postulated equation that governs how wave functions evolve.
- **Wave function**: Ψ(x, t), the generally complex solution of the Schrödinger equation that describes a quantum particle.
- **Closed system**: A system whose potential doesn't depend on time, so energy is conserved and the TDSE separates.
- **Separation of variables**: Writing Ψ(x, t) = ψ(x)T(t) so the PDE splits into an equation in x and one in t, linked by a separation constant (here E).
- **Time-independent Schrödinger equation**: −(ħ²/2m)ψ'' + V(x)ψ = Eψ, the energy eigenvalue equation for ψ(x).
- **Stationary state time factor**: T(t) = $e^{-iEt/\hbar }$, the time dependence of a solution with definite energy E.
- **Degenerate states**: Different solutions with the same energy, e.g. $e^{ikx}$ and $e^{-ikx}$; any combination of them is also a solution.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
