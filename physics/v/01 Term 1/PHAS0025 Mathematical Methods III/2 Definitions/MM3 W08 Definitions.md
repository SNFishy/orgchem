---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/MM3", "phys/MM3/W08"]
module: "MM3"
lecture: 8
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W08"]]})
```
> [!tabs]
> [[MM3 W08 - Lagrangian and Hamiltonian Mechanics|Notes]] [[MM3 W08 Slides|Slides]] **Defs** [[MM3 W08 Equations|Eqns]] [[MM3 W08 Derivations|Derivs]] [[MM3 W08 Flashcards|Cards]] [[MM3 W08 Questions|Questions]] [[MM3 W07 Definitions|◀ W07]] [[MM3 W09 Definitions|W09 ▶]]

# W08 · Definitions

> [!lede]
> Lagrangian and Hamiltonian Mechanics · 8 definitions · test yourself: [[MM3 Definition Test|🔤 Definition Test]] · [[MM3 Definition Recall|🧠 Recall]] · [[MM3 Fill the Gap|✏️ Fill the Gap]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 8, "page": "defs"})
```
- **Canonical momentum**: $p_{i}$ = ∂L/$\partial \dot{q}_{i}$, the momentum conjugate to the coordinate $q_{i}$.
- **Hamiltonian**: H = $\Sigma p_{i}$ $\dot{q}_{i}$ − L, written as a function of $q_{i}$, $p_{i}$ and t.
- **Hamilton's equations**: $\dot{q}_{i}$ = ∂H/$\partial p_{i}$ and $\dot{p}_{i}$ = −∂H/$\partial q_{i}$: two first-order equations per coordinate.
- **Cyclic (ignorable) coordinate**: A coordinate that does not appear in L (or H); its canonical momentum is conserved.
- **Constant of the motion**: A quantity that does not change in time along the real motion.
- **Poisson bracket**: {F, G} = Σ(∂F/$\partial q_{i}$ ∂G/$\partial p_{i}$ − ∂F/$\partial p_{i}$ ∂G/$\partial q_{i}$).
- **Phase space**: The space of all ($q_{i}$, $p_{i}$); the state of the system is one point in it.
- **Total time derivative term**: Adding dφ(q, t)/dt to L leaves the equations of motion unchanged.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
