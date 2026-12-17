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
> **Notes** [[MM3 W05 Slides|Slides]] [[MM3 W05 Definitions|Defs]] [[MM3 W05 Equations|Eqns]] [[MM3 W05 Derivations|Derivs]] [[MM3 W05 Flashcards|Cards]] [[MM3 W05 Questions|Questions]] [[MM3 W04 - Legendre Polynomials|◀ W04]] [[MM3 W06 - Fourier Transforms|W06 ▶]]

# W05 · Fourier Series

> [!lede]
> **Sources:** [[MM3 Fourier Analysis - Course Notes.pdf|MM3 Fourier Analysis - Course Notes]] · [[MM3 PS Fourier Analysis - Questions.pdf|MM3 PS Fourier Analysis - Questions]] · [[MM3 W05 - Fourier Series Slides.pdf|MM3 W05 - Fourier Series Slides]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 5, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "MM3", "lec": 5, "strip": true, "word": "week"})
```
> [!summary] In one line
> Any reasonable periodic function (Dirichlet conditions) can be written as ½a₀ + Σ(aₙ cos nx + bₙ sin nx); orthogonality of sines and cosines gives each coefficient as an overlap integral, symmetry kills half of them (even ⇒ cosines only, odd ⇒ sines only), at a jump the series gives the midpoint, and Parseval's identity turns ∫f² into a sum of squared coefficients, which (with evaluating at special points) sums famous series.

## 1. Orthogonality (period 2π)
- Inner (scalar) product of functions: ⟨f, g⟩ = $\int _{-\pi }^{\pi }$ f g dx.
$$\int_{-\pi}^{\pi}\cos mx\cos nx\,dx = \pi\delta_{mn},\quad \int_{-\pi}^{\pi}\sin mx\sin nx\,dx = \pi\delta_{mn},\quad \int_{-\pi}^{\pi}\sin mx\cos nx\,dx = 0$$
(for m, n ≥ 1; ∫cos²0x = 2π).

## 2. The Fourier series (period 2π)
$$f(x) = \tfrac12a_0 + \sum_{n=1}^{\infty}(a_n\cos nx + b_n\sin nx)$$
$$a_n = \frac1\pi\int_{-\pi}^{\pi}f\cos nx\,dx,\qquad b_n = \frac1\pi\int_{-\pi}^{\pi}f\sin nx\,dx$$
- Derivation: multiply by cos mx (or sin mx), integrate over a period, orthogonality leaves one term.
- The ½ on a₀ lets the same formula work for n = 0: ½a₀ is the **average value** of f.

## 3. Dirichlet conditions (when it works)
- f periodic, single-valued, with a **finite number** of finite discontinuities and of maxima/minima in a period, and ∫|f| finite over a period.
- Then the series converges to f where f is continuous, and to the **midpoint ½[f(x⁺) + f(x⁻)]** at a jump.
- Near a jump the partial sums overshoot by ~9% (**Gibbs phenomenon**), however many terms you keep.

## 4. Symmetry shortcuts
| f | Series | Coefficients |
|---|---|---|
| **Even** (f(−x) = f(x)) | cosines only, bₙ = 0 | aₙ = (2/π)$\int ₀^{\pi }$ f cos nx dx |
| **Odd** (f(−x) = −f(x)) | sines only, aₙ = 0 (incl. a₀) | bₙ = (2/π)$\int ₀^{\pi }$ f sin nx dx |
- Smoothness ⇒ fast decay: a jump gives coefficients ~1/n; a kink (continuous f, jumping f') ~1/n²; smoother still, faster.

## 5. General period 2L
$$f(x) = \tfrac12a_0 + \sum_n\left(a_n\cos\frac{n\pi x}{L} + b_n\sin\frac{n\pi x}{L}\right),\quad a_n = \frac1L\int_{-L}^{L}f\cos\frac{n\pi x}{L}dx$$
(and the same with sin for bₙ). Half-range series: a function on [0, L] can be extended as **even** (cosine series) or **odd** (sine series); the sine series is what fixed-end PDE problems need.

## 6. Complex Fourier series
$$f(x) = \sum_{n=-\infty}^{\infty}c_ne^{inx},\qquad c_n = \frac{1}{2\pi}\int_{-\pi}^{\pi}f(x)e^{-inx}\,dx$$
- Links: c₀ = a₀/2, cₙ = (aₙ − ibₙ)/2, c₋ₙ = (aₙ + ibₙ)/2. For real f, c₋ₙ = cₙ*.

## 7. Parseval's identity
$$\frac{1}{2\pi}\int_{-\pi}^{\pi}|f|^2\,dx = \left(\frac{a_0}{2}\right)^2 + \frac12\sum_{n=1}^{\infty}(a_n^2 + b_n^2) = \sum_n|c_n|^2$$
- Mean square of f = sum of the powers in each harmonic. Great for summing Σ1/n⁴-type series.

## 8. Standard results to know
- **f = x** on (−π, π): odd, bₙ = 2(−1)${}^{n+1}$/n: x = 2(sin x − sin 2x/2 + sin 3x/3 − …). At x = π/2: **1 − ⅓ + ⅕ − … = π/4**. At x = π the series gives 0, the midpoint of the jump.
- **f = x²**: cₙ = 2(−1)ⁿ/n², c₀ = π²/3. At x = 0: Σ(−1)${}^{n+1}$/n² = **π²/12**; at x = π: Σ1/n² = **π²/6**; Parseval: Σ1/n⁴ = **π⁴/90**.
- **f = |sin x|**: even, = 2/π − (4/π)$\Sigma _{n even}$ cos nx/(n² − 1). At x = 0: $\Sigma _{n even}$1/(n² − 1) = ½.
- **f = cos(x/2)** on (−π, π): even, = 2/π + (4/π)Σ(−1)${}^{n+1}$cos nx/(4n² − 1).
- **Square wave** (±1): (4/π)$\Sigma _{odd n}$ sin nx/n.

> [!check] Can you…
> - derive aₙ and bₙ from orthogonality?
> - use symmetry to skip integrals?
> - say what the series gives at a discontinuity?
> - change to period 2L and to complex form?
> - use special points and Parseval to sum series?

## 🚦 Rate this week
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[MM3 Specification|Maths III specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "MM3", "lec": 5})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
