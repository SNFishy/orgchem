---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/QP", "phys/QP/S04"]
module: "QP"
lecture: 4
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S04"]]})
```
> [!tabs]
> [[QP S04 - One-Dimensional Time-Independent Problems|Notes]] [[QP S04 Slides|Slides]] **Defs** [[QP S04 Equations|Eqns]] [[QP S04 Derivations|Derivs]] [[QP S04 Flashcards|Cards]] [[QP S04 Questions|Questions]] [[QP S03 Definitions|◀ S03]] [[QP S05 Definitions|S05 ▶]]

# S04 · Definitions

> [!lede]
> One-Dimensional Time-Independent Problems · 21 definitions · test yourself: [[QP Definition Test|🔤 Definition Test]] · [[QP Definition Recall|🧠 Recall]] · [[QP Fill the Gap|✏️ Fill the Gap]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 4, "page": "defs"})
```
- **Bound state**: A state confined by the potential, with ψ → 0 as |x| → ∞; its energies are quantised.
- **Infinite square well**: A potential that is zero inside a region and infinite outside, so ψ = 0 at the walls.
- **Quantum number**: An integer label (like n) that picks out the allowed energies and wave functions.
- **Ground state**: The lowest-energy state of a system.
- **Even function**: f(−x) = f(x), e.g. cos x.
- **Odd function**: f(−x) = −f(x), e.g. sin x.
- **Finite square well**: A well of finite depth V₀; its wave functions leak into the walls and it has a finite number of bound states.
- **Classically forbidden region**: A region where E < V, so classical kinetic energy would be negative; quantum ψ decays exponentially there but isn't zero.
- **Decay constant κ**: κ = √(2m(V₀ − E))/ħ, the rate at which ψ falls off inside a forbidden region.
- **Probability flux**: Γ(x) = −(iħ/2m)(Ψ*Ψ' − ΨΨ*'), the average number of particles passing x per unit time.
- **Reflection probability**: R = reflected flux / incident flux.
- **Transmission probability**: T = transmitted flux / incident flux; R + T = 1.
- **Scattering boundary conditions**: For a beam from the left: incoming amplitude 1, and no left-moving wave in the far-right region.
- **Potential step**: A sudden change in V at one point, effectively an infinitely thick barrier.
- **Quantum tunnelling**: Passing through a barrier higher than the particle's energy, with probability ≈ $e^{-2\kappa a}$.
- **Transmission resonance**: T = 1 for E > V₀ when the barrier width is a whole number of half-wavelengths.
- **Scanning tunnelling microscope**: A microscope that images surfaces atom by atom using the tunnelling current between a sharp tip and the sample, which depends exponentially on the gap.
- **Alpha decay**: Emission of an α particle from a nucleus by tunnelling through the Coulomb barrier.
- **Quantum harmonic oscillator**: A particle in V = ½mω₀²x², with equally spaced levels (n + ½)ħω₀.
- **Zero-point energy**: The minimum energy ħω₀/2 of a quantum oscillator; it can never be at rest.
- **Hermite polynomials**: The polynomials Hₙ(y) (1, 2y, 4y² − 2, …) that, times $e^{-y²/2}$, give the oscillator wave functions.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
