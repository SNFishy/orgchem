---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/MM3", "phys/MM3/W03"]
module: "MM3"
lecture: 3
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W03"]]})
```
> [!tabs]
> [[MM3 W03 - Series Solutions Singular Points, Fuchs and Hermite|Notes]] [[MM3 W03 Slides|Slides]] **Defs** [[MM3 W03 Equations|Eqns]] [[MM3 W03 Derivations|Derivs]] [[MM3 W03 Flashcards|Cards]] [[MM3 W03 Questions|Questions]] [[MM3 W02 Definitions|◀ W02]] [[MM3 W04 Definitions|W04 ▶]]

# W03 · Definitions

> [!lede]
> Series Solutions: Singular Points, Fuchs and Hermite · 10 definitions · test yourself: [[MM3 Definition Test|🔤 Definition Test]] · [[MM3 Definition Recall|🧠 Recall]] · [[MM3 Fill the Gap|✏️ Fill the Gap]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 3, "page": "defs"})
```
- **Ordinary point**: A point where p(x) and q(x) (in standard form) are both analytic; two independent power series exist there.
- **Regular singular point**: A point where p or q is not analytic but (x − x₀)p and (x − x₀)²q are; at least one Frobenius series exists.
- **Essential singular point**: A point where (x − x₀)p or (x − x₀)²q is not analytic; no convergent series solution exists about it.
- **Fuchs' theorem**: A convergent Frobenius series about x₀ exists if and only if (x − x₀)p and (x − x₀)²q are analytic there; ordinary points give two, regular singular points at least one.
- **Logarithmic second solution**: A second solution of the form s₁ ln x + s₂, which can arise when the indicial roots are equal or differ by an integer.
- **Reduction of order**: Finding a second solution as y₂ = y₁u(x), which turns the ODE into a first-order equation for u'.
- **Hermite equation**: y'' − 2xy' + 2νy = 0.
- **Hermite polynomials**: The polynomial solutions Hₙ of Hermite's equation when ν = n: 1, 2x, 4x² − 2, 8x³ − 12x, …
- **Laguerre equation**: x y'' + (1 − x)y' + ny = 0 (and associated forms), whose polynomial solutions appear in the hydrogen radial functions.
- **Parity**: Whether a function is even (f(−x) = f(x)) or odd (f(−x) = −f(x)); Hₙ has parity (−1)ⁿ.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
