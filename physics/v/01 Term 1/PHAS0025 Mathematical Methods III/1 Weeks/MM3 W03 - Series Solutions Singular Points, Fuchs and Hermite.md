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
> **Notes** [[MM3 W03 Slides|Slides]] [[MM3 W03 Definitions|Defs]] [[MM3 W03 Equations|Eqns]] [[MM3 W03 Derivations|Derivs]] [[MM3 W03 Flashcards|Cards]] [[MM3 W03 Questions|Questions]] [[MM3 W02 - Series Solutions Frobenius' Method|◀ W02]] [[MM3 W04 - Legendre Polynomials|W04 ▶]]

# W03 · Series Solutions: Singular Points, Fuchs and Hermite

> [!lede]
> **Sources:** [[MM3 Ch2 - Series Solutions of Differential Equations.pdf|MM3 Ch2 - Series Solutions of Differential Equations]] · [[MM3 Lecture 3 (W3) - Written Notes and Exam Question.pdf|MM3 Lecture 3 (W3) - Written Notes and Exam Question]] · [[MM3 PS Series Solutions - Answers.pdf|MM3 PS Series Solutions - Answers]] · [[MM3 PS Series Solutions - Questions.pdf|MM3 PS Series Solutions - Questions]] · [[MM3 Lecture 3 (W3) - Slides.pdf|MM3 Lecture 3 (W3) - Slides]] · [[MM3 Video 07 - Series Solutions (lecturer notes).pdf|MM3 Video 07 - Series Solutions (lecturer notes)]] · [[MM3 Video 08 - Series Solutions (lecturer notes).pdf|MM3 Video 08 - Series Solutions (lecturer notes)]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 3, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "MM3", "lec": 3, "strip": true, "word": "week"})
```
> [!summary] In one line
> Before expanding about x₀, classify it: ordinary (p, q analytic, two power series), regular singular ((x − x₀)p and (x − x₀)²q analytic, at least one Frobenius series, maybe a log second solution) or essential singular (no convergent series); Fuchs' theorem guarantees this, the second solution can be found by y₂ = y₁u, and Hermite's equation shows how requiring termination produces the Hermite polynomials.

## 1. Classifying points (standard form y'' + p(x)y' + q(x)y = 0)
| Point x₀ | Condition | Series solutions |
|---|---|---|
| **Ordinary** | p and q both analytic at x₀ | **Two** independent power series |
| **Regular singular** | p or q not analytic, but **(x − x₀)p** and **(x − x₀)²q** are | **At least one** Frobenius series |
| **Essential (irregular) singular** | (x − x₀)p or (x − x₀)²q not analytic | **No** convergent series about x₀ |
- Always **divide by the y'' coefficient first**.
- Examples:
  - x y'' + (sin x)y = 0: q = sin x/x is analytic (→ 1) ⇒ x = 0 is **ordinary**.
  - 4x²y'' + y = 0: x²q = 1/4 analytic ⇒ **regular singular**.
  - x²y'' − y' + y = 0: p = −1/x², xp = −1/x not analytic ⇒ **essential singular**; the series only converges at x = 0.
  - x(x − 1)y'' + … : singular at x = 0 and x = 1; check each.

## 2. Fuchs' theorem
- At least one convergent series y = Σaⱼ(x − x₀)${}^{j+k}$ exists **if and only if** (x − x₀)p and (x − x₀)²q are analytic at x₀.
- **Ordinary point**: two independent series.
- **Regular singular point**: either two series, or one series s₁ and a second solution **s₁ ln x + s₂** (s₂ a Frobenius series). The log case can happen when the indicial roots are **equal** or **differ by an integer**; the **larger root** always gives a proper series.
- **Essential singular point**: no convergent series.

## 3. Finding a second solution: y₂ = y₁u
- Substitute y₂ = y₁(x)u(x). The u terms cancel (y₁ solves the ODE), leaving a first-order equation for u'.
- Example: 4x²y'' + y = 0. Indicial (2k − 1)² = 0 gives a double root k = ½, and the recurrence makes all aₙ = 0 for n ≥ 1, so y₁ = √x only. With y₂ = √x u: u'' + u'/x = 0 ⇒ u' = 1/x ⇒ u = ln x, so **y₂ = √x ln x**.

## 4. Expanding about x₀ ≠ 0
- Substitute **z = x − x₀** so the series becomes Σaⱼzʲ, and rewrite the coefficients in z.

## 5. Hermite's equation and Hermite polynomials
$$y'' - 2xy' + 2\nu y = 0$$
(Same as H'' − 2yH' + (α − 1)H = 0 from the quantum oscillator, with α − 1 = 2ν.)
- x = 0 is ordinary ⇒ two power series. Recurrence:
$$a_{n+2} = \frac{2(n - \nu)}{(n+1)(n+2)}a_n$$
- For large n, aₙ₊₂/aₙ ≈ 2/n, like $**e^{x²}$**: the oscillator ψ = $He^{-x²/2}$ would blow up.
- So the series must **terminate**: **ν = n**, an integer. Then the even or odd series becomes a polynomial, the **Hermite polynomial Hₙ(x)** (the other series is set to zero).
- H₀ = 1, H₁ = 2x, H₂ = 4x² − 2, H₃ = 8x³ − 12x (normalised so the top coefficient is 2ⁿ).
- Hₙ has **parity (−1)ⁿ** and n zeros. In QM, ν = n gives **Eₙ = (n + ½)ħω**.

## 6. Hydrogen and Laguerre (from the problem sheet)
- Radial equation with R = $e^{-x/2}$y gives **Laguerre's equation**: y'' + ((2 − x)/x)y' + ((A − 1)/x)y = 0.
- Indicial roots k = 0, −1; the k = −1 series doesn't exist. For k = 0 the ratio → 1/n, like eˣ, which would make R ~ $e^{x/2}$ blow up.
- Termination ⇒ A = N + 1 ⇒ **E = −1/(2(N + 1)²)** (atomic units): the hydrogen levels.

> [!check] Can you…
> - classify a point as ordinary, regular singular or essential singular?
> - state Fuchs' theorem and what it says about the second solution?
> - find a second solution by y₂ = y₁u?
> - derive the Hermite recurrence and explain why ν must be an integer?
> - write down the first few Hermite polynomials?

## 🚦 Rate this week
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[MM3 Specification|Maths III specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "MM3", "lec": 3})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
