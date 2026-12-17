---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/MM3", "phys/MM3/W06"]
module: "MM3"
lecture: 6
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W06"]]})
```
> [!tabs]
> **Notes** [[MM3 W06 Slides|Slides]] [[MM3 W06 Definitions|Defs]] [[MM3 W06 Equations|Eqns]] [[MM3 W06 Derivations|Derivs]] [[MM3 W06 Flashcards|Cards]] [[MM3 W06 Questions|Questions]] [[MM3 W05 - Fourier Series|◀ W05]] [[MM3 W07 - Calculus of Variations and Lagrangian Mechanics|W07 ▶]]

# W06 · Fourier Transforms

> [!lede]
> **Sources:** [[MM3 Fourier Analysis - Course Notes.pdf|MM3 Fourier Analysis - Course Notes]] · [[MM3 PS Fourier Analysis - Questions.pdf|MM3 PS Fourier Analysis - Questions]] · [[MM3 W06 - Fourier Transforms Slides.pdf|MM3 W06 - Fourier Transforms Slides]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 6, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "MM3", "lec": 6, "strip": true, "word": "week"})
```
> [!summary] In one line
> Letting the period go to infinity turns the Fourier series into the Fourier transform g(k) = (1/√2π)∫f(x)$e^{-ikx}$dx (and back with $e^{+ikx}$); key tools are the shift, scaling and derivative rules, the Dirac delta (whose transform is flat), the width trade-off ΔxΔk ~ 1 behind the uncertainty principle, Parseval's theorem ∫|f|² = ∫|g|², and the convolution theorem (convolution in x becomes multiplication in k), used for slits, signals and deconvolution.

## 1. From series to transform
- Period 2L, harmonics k = nπ/L with spacing Δk = π/L. As L → ∞ the k values become continuous and the sum becomes an integral.
$$g(k) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty}f(x)e^{-ikx}\,dx,\qquad f(x) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty}g(k)e^{ikx}\,dk$$
- The 1/√2π split is a convention; some texts put 1/2π on one side, or use $e^{+i\omega x}$ in the forward transform. **Use the one the question gives.**
- x ↔ k (position ↔ wave number) or t ↔ ω (time ↔ angular frequency).

## 2. Symmetry
- **Even f**: g(k) = √(2/π)$\int ₀^{\infty }$ f cos kx dx (real and even). **Odd f**: g is imaginary and odd (sine transform).

## 3. Useful tricks (with g = 𝓕[f])
| Operation on f | Effect on g |
|---|---|
| Shift f(x − a) | $e^{-ika}$g(k) |
| Scale f(ax) | (1/|a|)g(k/a) |
| Derivative f'(x) | ik g(k) |
| Multiply by $e^{ik₀x}$ | g(k − k₀) |
| Conjugate | g*(−k) for f* |
- Derivatives become multiplication, so the transform turns linear ODEs/PDEs with constant coefficients into algebra.
- x and k are **dummy variables** inside the integrals; rename freely.

## 4. Standard transforms
| f(x) | g(k) |
|---|---|
| Top hat, 1 for |x| ≤ a/2 | (a/√2π) sinc(ka/2), sinc u = sin u/u |
| $e^{-\vert x\vert }$ | √(2/π)/(1 + k²) |
| $e^{-\lambda \vert x\vert }$ → from g = λ√(π/2)$e^{-\lambda \vert k\vert }$ | f = λ²/(λ² + x²) (Lorentzian) |
| Gaussian $e^{-x²/2\sigma ²}$ | $\sigma e^{-\sigma ²k²/2}$ (another Gaussian) |
| δ(x − a) | $e^{-ika}$/√2π |

## 5. The Dirac delta function
- δ(x − a) is zero except at a, with ∫δ = 1 and **∫f(x)δ(x − a)dx = f(a)** (sifting).
- Integral representation:
$$\delta(x) = \frac{1}{2\pi}\int_{-\infty}^{\infty}e^{ikx}\,dk$$
  This is what makes the transform invertible.
- Limits of narrow, tall functions (top hat, Gaussian) as the width → 0.

## 6. Widths and the uncertainty principle
- A narrow f gives a wide g and vice versa: **Δx Δk ≳ 1** (Gaussian: $\sigma _{x}$ $\sigma _{k}$ = ½, the minimum).
- With p = ħk: **Δx Δp ≥ ħ/2**. With E = ħω: a short pulse has a broad spectrum (Δt Δω ≳ 1).

## 7. Parseval's theorem for transforms
$$\int_{-\infty}^{\infty}|f(x)|^2\,dx = \int_{-\infty}^{\infty}|g(k)|^2\,dk$$
- Proof: write f* and f as inverse transforms, integrate over x to get a delta, then integrate over k.
- Total energy (or probability) is the same in both spaces.

## 8. Convolution
$$(f * h)(x) = \int_{-\infty}^{\infty}f(u)h(x - u)\,du$$
- "Smear f with h": every measurement is the true signal convolved with the instrument response.
- Convolving with δ(x − a) **shifts** a function to a: f * δ(x − a) = f(x − a).
- **Convolution theorem** (with these 1/√2π conventions):
$$\mathcal F[f * h] = \sqrt{2\pi}\,\tilde f(k)\tilde h(k)$$
  and a product in x becomes a convolution in k.
- **Deconvolution**: divide the measured transform by the instrument's transform and invert (care where it's near zero: noise blows up).

## 9. Worked physics examples
- **Two slits** of width a at ±d: transmission = top hat * [δ(x − d) + δ(x + d)]. Transform = √2π × (a/√2π)sinc(ak/2) × (2/√2π)cos kd. Intensity ∝ **sinc²(ak/2) cos²(kd)**: two-slit fringes under a single-slit envelope.
- **Two pulses** $e^{-\vert t\vert }$ at t = ±a: f * [δ(t − a) + δ(t + a)] = $e^{-\vert t-a\vert }$ + $e^{-\vert t+a\vert }$; transform = 2cos(ωa)√(2/π)/(1 + ω²).

> [!check] Can you…
> - write the transform and inverse in the course convention?
> - transform a top hat, exponential, Gaussian and delta?
> - use the shift and derivative rules?
> - prove Parseval's theorem using the delta representation?
> - state and use the convolution theorem (two slits, pulses)?
> - link transform widths to the uncertainty principle?

## 🚦 Rate this week
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[MM3 Specification|Maths III specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "MM3", "lec": 6})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
