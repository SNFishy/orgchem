---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/MM3", "phys/MM3/W02"]
module: "MM3"
lecture: 2
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W02"]]})
```
> [!tabs]
> [[MM3 W02 - Series Solutions Frobenius' Method|Notes]] [[MM3 W02 Slides|Slides]] **Defs** [[MM3 W02 Equations|Eqns]] [[MM3 W02 Derivations|Derivs]] [[MM3 W02 Flashcards|Cards]] [[MM3 W02 Questions|Questions]] [[MM3 W01 Definitions|◀ W01]] [[MM3 W03 Definitions|W03 ▶]]

# W02 · Definitions

> [!lede]
> Series Solutions: Frobenius' Method · 10 definitions · test yourself: [[MM3 Definition Test|🔤 Definition Test]] · [[MM3 Definition Recall|🧠 Recall]] · [[MM3 Fill the Gap|✏️ Fill the Gap]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 2, "page": "defs"})
```
- **Frobenius series**: y = Σaⱼ$x^{j+k}$ with a₀ ≠ 0, where k (not necessarily an integer) is found from the indicial equation.
- **Power series solution**: A Frobenius series with k = 0, i.e. a Taylor series Σaₙxⁿ.
- **Indicial equation**: The equation for k from setting the coefficient of the lowest power to zero (with a₀ ≠ 0); generally k(k − 1) + p₀k + q₀ = 0.
- **Recurrence relation**: A formula giving later series coefficients in terms of earlier ones, from matching each power of x.
- **d'Alembert ratio test**: A series Σuₙ converges if lim|uₙ₊₁/uₙ| < 1, diverges if > 1, and the test is inconclusive if = 1.
- **Radius of convergence**: The largest |x| for which a power series converges.
- **Terminating series**: A series that stops after a finite number of terms because a coefficient in the recurrence becomes zero, giving a polynomial.
- **Analytic function**: A function that can be expanded as a convergent Taylor series in a neighbourhood of a point.
- **Standard form**: y'' + p(x)y' + q(x)y = 0, obtained by dividing through by the coefficient of y''.
- **Index shifting**: Relabelling a summation index (e.g. j → n − 2) so all sums share the same power of x.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
