---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/MM3", "phys/MM3/W05"]
module: "MM3"
lecture: 5
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W05"]]})
```
> [!tabs]
> [[MM3 W05 - Fourier Series|Notes]] [[MM3 W05 Slides|Slides]] **Defs** [[MM3 W05 Equations|Eqns]] [[MM3 W05 Derivations|Derivs]] [[MM3 W05 Flashcards|Cards]] [[MM3 W05 Questions|Questions]] [[MM3 W04 Definitions|◀ W04]] [[MM3 W06 Definitions|W06 ▶]]

# W05 · Definitions

> [!lede]
> Fourier Series · 12 definitions · test yourself: [[MM3 Definition Test|🔤 Definition Test]] · [[MM3 Definition Recall|🧠 Recall]] · [[MM3 Fill the Gap|✏️ Fill the Gap]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 5, "page": "defs"})
```
- **Fourier series**: An expansion of a periodic function as ½a₀ + Σ(aₙ cos nx + bₙ sin nx).
- **Fourier coefficients**: aₙ = (1/π)∫f cos nx dx and bₙ = (1/π)∫f sin nx dx over one period (2π).
- **Orthogonality of sines and cosines**: Over a full period, ∫ of a product of two different harmonics (or of a sine with a cosine) is zero.
- **Scalar product of functions**: ⟨f, g⟩ = ∫f g dx over the interval, the function analogue of a dot product.
- **Dirichlet conditions**: Sufficient conditions for a Fourier series to converge: periodic, single-valued, finitely many finite discontinuities and extrema per period, and absolutely integrable.
- **Gibbs phenomenon**: The ~9% overshoot of a truncated Fourier series next to a discontinuity, which doesn't go away as more terms are added.
- **Even function**: f(−x) = f(x); its Fourier series has only cosines.
- **Odd function**: f(−x) = −f(x); its Fourier series has only sines.
- **Half-range expansion**: Extending a function defined on [0, L] as even or odd to get a pure cosine or pure sine series.
- **Complex Fourier series**: f = Σcₙ$e^{inx}$, with cₙ = (1/2π)$\int fe^{-inx}$dx.
- **Parseval's identity (series)**: The mean of |f|² over a period equals (a₀/2)² + ½Σ(aₙ² + bₙ²) = Σ|cₙ|².
- **Fundamental and harmonics**: The n = 1 term is the fundamental; higher n are harmonics at n times the frequency.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
