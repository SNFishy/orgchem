---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/MM3", "phys/MM3/W01"]
module: "MM3"
lecture: 1
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W01"]]})
```
> [!tabs]
> [[MM3 W01 - PDEs and Separation of Variables|Notes]] [[MM3 W01 Slides|Slides]] **Defs** [[MM3 W01 Equations|Eqns]] [[MM3 W01 Derivations|Derivs]] [[MM3 W01 Flashcards|Cards]] [[MM3 W01 Questions|Questions]] [[MM3 W02 Definitions|W02 ▶]]

# W01 · Definitions

> [!lede]
> PDEs and Separation of Variables · 16 definitions · test yourself: [[MM3 Definition Test|🔤 Definition Test]] · [[MM3 Definition Recall|🧠 Recall]] · [[MM3 Fill the Gap|✏️ Fill the Gap]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 1, "page": "defs"})
```
- **Partial differential equation**: An equation involving partial derivatives of a function of two or more independent variables.
- **Order**: The order of the highest derivative in a differential equation.
- **Degree**: The power of the highest-order derivative once the equation is polynomial in its derivatives; undefined if it isn't.
- **Linear differential equation**: One in which the unknown and its derivatives appear only to the first power, with coefficients depending only on the independent variables.
- **Homogeneous linear equation**: A linear equation in which every term contains the unknown function or its derivatives (no source term).
- **Superposition principle**: Any linear combination of solutions of a linear homogeneous equation is also a solution.
- **Boundary conditions**: Extra conditions (values at edges or initial values) that fix the arbitrary constants; an nth-order ODE needs n of them.
- **Separation of variables**: Writing the solution as a product of single-variable functions so the PDE splits into ODEs.
- **Separable equation**: One where, after substituting a product and dividing, each side depends on a single variable.
- **Separation constant**: The constant that each single-variable part must equal after separating.
- **Laplace's equation**: ∇²V = 0, satisfied by the electrostatic potential in a charge-free region (and steady-state temperature).
- **Wave equation**: ∇²u = (1/c²)∂²u/∂t², describing waves travelling at speed c.
- **Diffusion equation**: ∇²T = α∂T/∂t, describing heat flow or diffusion.
- **Normal mode**: A separated solution in which every point oscillates at the same frequency, e.g. sin(nπx/L)cos(nπct/L).
- **Linearisation**: Approximating a non-linear equation by a linear one in a limit, e.g. sin θ ≈ θ for small angles.
- **Single-valuedness**: The requirement that a physical solution returns to the same value after θ → θ + 2π, which makes angular separation constants integers.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
