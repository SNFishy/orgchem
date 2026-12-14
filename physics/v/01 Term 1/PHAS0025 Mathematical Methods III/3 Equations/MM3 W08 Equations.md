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
> [[MM3 W08 - Lagrangian and Hamiltonian Mechanics|Notes]] [[MM3 W08 Slides|Slides]] [[MM3 W08 Definitions|Defs]] **Eqns** [[MM3 W08 Derivations|Derivs]] [[MM3 W08 Flashcards|Cards]] [[MM3 W08 Questions|Questions]] [[MM3 W07 Equations|◀ W07]] [[MM3 W09 Equations|W09 ▶]]

# W08 · Equations

> [!lede]
> Lagrangian and Hamiltonian Mechanics · 9 equations · test yourself: [[MM3 Equation Recall|🧮 Recall]] · [[MM3 Equation Match|🎯 Match]] · [[MM3 Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 8, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Canonical momentum
$$
p_i = \frac{\partial L}{\partial\dot q_i}
$$
- $p_i$: canonical momentum (varies)

### Hamiltonian
$$
H = \sum_i p_i\dot q_i - L
$$
- $H$: Hamiltonian (J)

### Hamiltonian = energy
$$
H = T + V
$$
- $T$: kinetic energy (J)
- $V$: potential energy (J)

*for conservative, non-relativistic systems with time-independent coordinates*

### Hamilton's equations
$$
\dot q_i = \frac{\partial H}{\partial p_i},\qquad \dot p_i = -\frac{\partial H}{\partial q_i}
$$
- $q_i$: coordinate (–)
- $p_i$: momentum (–)

### Time dependence
$$
\frac{\partial H}{\partial t} = -\frac{\partial L}{\partial t}
$$
- $t$: time (s)

### Rate of change of G
$$
\frac{dG}{dt} = \frac{\partial G}{\partial t} + \{G, H\}
$$
- $G$: any function of q, p, t (–)

### Poisson bracket
$$
\{F, G\} = \sum_i\left(\frac{\partial F}{\partial q_i}\frac{\partial G}{\partial p_i} - \frac{\partial F}{\partial p_i}\frac{\partial G}{\partial q_i}\right)
$$
- $F, G$: functions on phase space (–)

### SHO Hamiltonian
$$
H = \frac{p^2}{2m} + \tfrac12kx^2
$$
- $k$: spring constant (N m⁻¹)

### Pendulum Hamiltonian
$$
H = \frac{p_\theta^2}{2ml^2} + mgl(1 - \cos\theta)
$$
- $p_θ$: angular momentum (J s)


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
