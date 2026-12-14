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
> [[MM3 W08 - Lagrangian and Hamiltonian Mechanics|Notes]] [[MM3 W08 Slides|Slides]] [[MM3 W08 Definitions|Defs]] [[MM3 W08 Equations|Eqns]] **Derivs** [[MM3 W08 Flashcards|Cards]] [[MM3 W08 Questions|Questions]] [[MM3 W07 Derivations|◀ W07]] [[MM3 W09 Derivations|W09 ▶]]

# W08 · Derivations

> [!lede]
> Lagrangian and Hamiltonian Mechanics · 3 derivations · practise them: [[MM3 Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 8, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "MM3", "lec": 8})
```

## Written out in full
### Hamilton's equations
*Goal: q̇ = ∂H/∂p, ṗ = −∂H/∂q*

1. dL = Σ($\dot{p}_{i}$ $dq_{i}$ + $p_{i}$ $d\dot{q}_{i}$) + ∂L/∂t dt, using p = ∂L/∂q̇ and Lagrange's equation ṗ = ∂L/∂q.
2. d($\Sigma p_{i}$ $\dot{q}_{i}$) = Σ($\dot{q}_{i}$ $dp_{i}$ + $p_{i}$ $d\dot{q}_{i}$).
3. Subtract: dH = Σ(−$\dot{p}_{i}$ $dq_{i}$ + $\dot{q}_{i}$ $dp_{i}$) − ∂L/∂t dt (the dq̇ terms cancel).
4. Compare with dH = Σ(∂H/$\partial q_{i}$ $dq_{i}$ + ∂H/$\partial p_{i}$ $dp_{i}$) + ∂H/∂t dt.

$$
\dot q_i = \frac{\partial H}{\partial p_i},\ \dot p_i = -\frac{\partial H}{\partial q_i}
$$

### SHO the Hamiltonian way
*Goal: ẍ = −(k/m)x*

1. L = ½mẋ² − ½kx², p = mẋ.
2. H = pẋ − L = p²/2m + ½kx².
3. ẋ = ∂H/∂p = p/m; ṗ = −∂H/∂x = −kx.
4. Differentiate the first: ẍ = ṗ/m.

$$
\ddot x = -\frac{k}{m}x
$$

### Conserved momentum from a cyclic coordinate
*Goal: $p_{i}$ constant if $q_{i}$ absent from H*

1. Hamilton: $\dot{p}_{i}$ = −∂H/$\partial q_{i}$.
2. If H has no $q_{i}$, ∂H/$\partial q_{i}$ = 0.

$$
\dot p_i = 0
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
