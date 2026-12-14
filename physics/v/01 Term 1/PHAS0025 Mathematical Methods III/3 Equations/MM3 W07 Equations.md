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
> [[MM3 W07 - Calculus of Variations and Lagrangian Mechanics|Notes]] [[MM3 W07 Slides|Slides]] [[MM3 W07 Definitions|Defs]] **Eqns** [[MM3 W07 Derivations|Derivs]] [[MM3 W07 Flashcards|Cards]] [[MM3 W07 Questions|Questions]] [[MM3 W06 Equations|◀ W06]] [[MM3 W08 Equations|W08 ▶]]

# W07 · Equations

> [!lede]
> Calculus of Variations and Lagrangian Mechanics · 9 equations · test yourself: [[MM3 Equation Recall|🧮 Recall]] · [[MM3 Equation Match|🎯 Match]] · [[MM3 Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 7, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Functional
$$
J[y] = \int_a^b f(y, y', x)\,dx
$$
- $y'$: dy/dx (–)

### Euler–Lagrange equation
$$
\frac{\partial f}{\partial y} - \frac{d}{dx}\frac{\partial f}{\partial y'} = 0
$$
- $f$: integrand (–)

### Beltrami identity
$$
f - y'\frac{\partial f}{\partial y'} = C
$$
- $C$: constant (–)

*only when f has no explicit x*

### Arc length element
$$
ds = \sqrt{1 + y'^2}\,dx
$$
- $s$: arc length (m)

### Catenary
$$
y = c\cosh\frac{x - x_0}{c}
$$
- $c$: constant (m)
- $x₀$: centre (m)

### Action
$$
S = \int_{t_1}^{t_2}L\,dt
$$
- $S$: action (J s)

### Lagrangian
$$
L = T - V
$$
- $T$: kinetic energy (J)
- $V$: potential energy (J)

### Lagrange's equations
$$
\frac{d}{dt}\frac{\partial L}{\partial\dot q_i} = \frac{\partial L}{\partial q_i}
$$
- $q_i$: generalised coordinate (–)
- $q̇_i$: generalised velocity (–)

### Pendulum equation
$$
\ddot\theta = -\frac{g}{l}\sin\theta
$$
- $l$: length (m)
- $θ$: angle from vertical (rad)


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
