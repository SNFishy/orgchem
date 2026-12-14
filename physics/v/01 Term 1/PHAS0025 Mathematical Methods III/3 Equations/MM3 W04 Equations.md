---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/MM3", "phys/MM3/W04"]
module: "MM3"
lecture: 4
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W04"]]})
```
> [!tabs]
> [[MM3 W04 - Legendre Polynomials|Notes]] [[MM3 W04 Slides|Slides]] [[MM3 W04 Definitions|Defs]] **Eqns** [[MM3 W04 Derivations|Derivs]] [[MM3 W04 Flashcards|Cards]] [[MM3 W04 Questions|Questions]] [[MM3 W03 Equations|◀ W03]] [[MM3 W05 Equations|W05 ▶]]

# W04 · Equations

> [!lede]
> Legendre Polynomials · 10 equations · test yourself: [[MM3 Equation Recall|🧮 Recall]] · [[MM3 Equation Match|🎯 Match]] · [[MM3 Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 4, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Legendre equation
$$
(1 - x^2)y'' - 2xy' + l(l+1)y = 0
$$
- $x$: cos θ (–)
- $l$: integer ≥ 0 (–)

### Legendre recurrence (series)
$$
a_{n+2} = \frac{(n - l)(n + l + 1)}{(n+1)(n+2)}a_n
$$
- $n$: power index (–)

### First Legendre polynomials
$$
P_0 = 1,\ P_1 = x,\ P_2 = \tfrac12(3x^2 - 1),\ P_3 = \tfrac12(5x^3 - 3x)
$$
- $x$: cos θ (–)

### Rodrigues' formula
$$
P_l = \frac{1}{2^ll!}\frac{d^l}{dx^l}(x^2 - 1)^l
$$
- $l$: degree (–)

### Generating function
$$
(1 - 2xt + t^2)^{-1/2} = \sum_lP_l(x)t^l
$$
- $t$: expansion parameter, (t)

### Bonnet recurrence
$$
(2l + 1)xP_l = (l + 1)P_{l+1} + lP_{l-1}
$$
- $l$: degree (–)

### Derivative recurrence
$$
(2l + 1)P_l = P'_{l+1} - P'_{l-1}
$$
- $l$: degree (–)

### Orthonormality
$$
\int_{-1}^{1}P_lP_m\,dx = \frac{2}{2l + 1}\delta_{lm}
$$
- $δ_lm$: Kronecker delta (–)

### Legendre coefficients
$$
a_l = \frac{2l + 1}{2}\int_{-1}^{1}f(x)P_l(x)\,dx
$$
- $f$: function on [−1, 1] (–)

### Axisymmetric Laplace solution
$$
V = \sum_l\left(C_lr^l + \frac{D_l}{r^{l+1}}\right)P_l(\cos\theta)
$$
- $C_l, D_l$: constants (–)


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
