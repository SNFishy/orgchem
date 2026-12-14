---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/MM3", "phys/MM3/W07"]
module: "MM3"
lecture: 7
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W07"]]})
```
> [!tabs]
> [[MM3 W07 - Calculus of Variations and Lagrangian Mechanics|Notes]] [[MM3 W07 Slides|Slides]] **Defs** [[MM3 W07 Equations|Eqns]] [[MM3 W07 Derivations|Derivs]] [[MM3 W07 Flashcards|Cards]] [[MM3 W07 Questions|Questions]] [[MM3 W06 Definitions|◀ W06]] [[MM3 W08 Definitions|W08 ▶]]

# W07 · Definitions

> [!lede]
> Calculus of Variations and Lagrangian Mechanics · 12 definitions · test yourself: [[MM3 Definition Test|🔤 Definition Test]] · [[MM3 Definition Recall|🧠 Recall]] · [[MM3 Fill the Gap|✏️ Fill the Gap]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 7, "page": "defs"})
```
- **Functional**: A rule that takes a whole function y(x) and returns a number, e.g. J[y] = ∫f(y, y', x)dx.
- **Stationary path**: The y(x) for which a small change δy changes J by zero to first order.
- **Euler–Lagrange equation**: ∂f/∂y − (d/dx)(∂f/∂y') = 0, the condition for J to be stationary.
- **Beltrami identity**: If f has no explicit x, then f − y'∂f/∂y' = constant (a first integral of Euler–Lagrange).
- **Fixed end points**: Boundary conditions y(a), y(b) given, so the variation δy vanishes at both ends.
- **Catenary**: The cosh curve y = c cosh((x − x₀)/c), the shape of a hanging chain and the profile of a minimum-area soap film.
- **Action**: S = ∫L dt along a path in time.
- **Principle of least (stationary) action**: The real motion between two fixed times makes S stationary (Hamilton's principle).
- **Lagrangian**: L = T − V, kinetic minus potential energy.
- **Generalised coordinates**: Any set of independent coordinates $q_{i}$ (angles, lengths, …) that fix the configuration.
- **Degrees of freedom**: The number of independent generalised coordinates needed.
- **Lagrange's equations**: (d/dt)(∂L/$\partial \dot{q}_{i}$) = ∂L/$\partial q_{i}$, one for each generalised coordinate.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
