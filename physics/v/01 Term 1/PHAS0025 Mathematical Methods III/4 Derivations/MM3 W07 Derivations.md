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
> [[MM3 W07 - Calculus of Variations and Lagrangian Mechanics|Notes]] [[MM3 W07 Slides|Slides]] [[MM3 W07 Definitions|Defs]] [[MM3 W07 Equations|Eqns]] **Derivs** [[MM3 W07 Flashcards|Cards]] [[MM3 W07 Questions|Questions]] [[MM3 W06 Derivations|◀ W06]] [[MM3 W08 Derivations|W08 ▶]]

# W07 · Derivations

> [!lede]
> Calculus of Variations and Lagrangian Mechanics · 5 derivations · practise them: [[MM3 Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 7, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "MM3", "lec": 7})
```

## Written out in full
### Euler–Lagrange equation
*Goal: ∂f/∂y − (d/dx)∂f/∂y' = 0*

1. Vary the path: y → y + εη(x) with η(a) = η(b) = 0.
2. dJ/dε = ∫(∂f/∂y η + ∂f/∂y' η')dx = 0 at ε = 0.
3. Integrate the second term by parts; the boundary term vanishes because η = 0 at the ends.
4. ∫η[∂f/∂y − (d/dx)∂f/∂y']dx = 0 for every η, so the bracket is zero.

$$
\frac{\partial f}{\partial y} - \frac{d}{dx}\frac{\partial f}{\partial y'} = 0
$$

### Beltrami identity
*Goal: f − y'∂f/∂y' = const when ∂f/∂x = 0*

1. df/dx = ∂f/∂y y' + ∂f/∂y' y'' (no ∂f/∂x term).
2. (d/dx)(y'∂f/∂y') = y''∂f/∂y' + y'(d/dx)∂f/∂y'.
3. Subtract and use Euler–Lagrange: (d/dx)(f − y'∂f/∂y') = y'[∂f/∂y − (d/dx)∂f/∂y'] = 0.

$$
f - y'\frac{\partial f}{\partial y'} = C
$$

### Shortest path in a plane
*Goal: straight line*

1. f = √(1 + y'²) has no y, so ∂f/∂y = 0.
2. Euler–Lagrange: (d/dx)[y'/√(1 + y'²)] = 0, so y'/√(1 + y'²) = const.
3. So y' = const.

$$
y = mx + c
$$

### Soap film between two rings
*Goal: catenary y = c cosh((x − x₀)/c)*

1. Area A = 2π∫y√(1 + y'²)dx, so f = y√(1 + y'²) with no x.
2. Beltrami: y√(1 + y'²) − y'²y/√(1 + y'²) = y/√(1 + y'²) = c.
3. y' = √(y² − c²)/c; separate: ∫dy/√(y² − c²) = ∫dx/c.
4. cosh⁻¹(y/c) = (x − x₀)/c.

$$
y = c\cosh\frac{x - x_0}{c}
$$

### Simple pendulum from the Lagrangian
*Goal: θ̈ = −(g/l)sin θ*

1. T = ½ml²θ̇², V = −mgl cos θ, so L = ½ml²θ̇² + mgl cos θ.
2. ∂L/∂θ̇ = ml²θ̇, so (d/dt) gives ml²θ̈.
3. ∂L/∂θ = −mgl sin θ.

$$
\ddot\theta = -\frac{g}{l}\sin\theta
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
