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
> [[MM3 W01 - PDEs and Separation of Variables|Notes]] [[MM3 W01 Slides|Slides]] [[MM3 W01 Definitions|Defs]] **Eqns** [[MM3 W01 Derivations|Derivs]] [[MM3 W01 Flashcards|Cards]] [[MM3 W01 Questions|Questions]] [[MM3 W02 Equations|W02 ▶]]

# W01 · Equations

> [!lede]
> PDEs and Separation of Variables · 8 equations · test yourself: [[MM3 Equation Recall|🧮 Recall]] · [[MM3 Equation Match|🎯 Match]] · [[MM3 Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 1, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Cartesian Laplacian
$$
\nabla^2 = \frac{\partial^2}{\partial x^2} + \frac{\partial^2}{\partial y^2} + \frac{\partial^2}{\partial z^2}
$$
- $x, y, z$: Cartesian coordinates (m)

### Wave equation (1D)
$$
\frac{\partial^2u}{\partial x^2} = \frac{1}{c^2}\frac{\partial^2u}{\partial t^2}
$$
- $c$: wave speed (m s⁻¹)

### Fixed string normal modes
$$
u_n = \sin\frac{n\pi x}{L}\left(C_n\cos\frac{n\pi ct}{L} + D_n\sin\frac{n\pi ct}{L}\right)
$$
- $L$: string length (m)
- $n$: 1, 2, 3… (–)

### Heat equation separated solution
$$
T = (A\cos\lambda x + B\sin\lambda x)e^{-\lambda^2t}
$$
- $λ$: separation constant (m⁻¹)

### Plane polar Laplace solution
$$
F = \sum_n(A_nr^n + B_nr^{-n})(C_n\cos n\theta + D_n\sin n\theta)
$$
- $n$: integer (–)
- $r, θ$: polar coordinates (m, rad)

### Axisymmetric spherical Laplace solution
$$
V = \sum_l\left(A_lr^l + \frac{B_l}{r^{l+1}}\right)P_l(\cos\theta)
$$
- $P_l$: Legendre polynomial (–)
- $l$: 0, 1, 2… (–)

### Parallel plate potential
$$
V = \frac{V_0z}{L}
$$
- $V₀$: top plate potential (V)
- $L$: separation (m)

### 3D diffusion general solution
$$
f(\mathbf r, t) = \sum_{\mathbf k}a(\mathbf k)e^{i\mathbf k\cdot\mathbf r - \kappa t},\quad \alpha\kappa = |\mathbf k|^2
$$
- $k$: wave vector (m⁻¹)
- $κ$: decay rate (s⁻¹)


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
