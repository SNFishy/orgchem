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
> **Notes** [[MM3 W02 Slides|Slides]] [[MM3 W02 Definitions|Defs]] [[MM3 W02 Equations|Eqns]] [[MM3 W02 Derivations|Derivs]] [[MM3 W02 Flashcards|Cards]] [[MM3 W02 Questions|Questions]] [[MM3 W01 - PDEs and Separation of Variables|◀ W01]] [[MM3 W03 - Series Solutions Singular Points, Fuchs and Hermite|W03 ▶]]

# W02 · Series Solutions: Frobenius' Method

> [!lede]
> **Sources:** [[MM3 Ch2 - Series Solutions of Differential Equations.pdf|MM3 Ch2 - Series Solutions of Differential Equations]] · [[MM3 Lecture 2 (W2) - Written Notes and Exam Question.pdf|MM3 Lecture 2 (W2) - Written Notes and Exam Question]] · [[MM3 PS Series Solutions - Answers.pdf|MM3 PS Series Solutions - Answers]] · [[MM3 PS Series Solutions - Questions.pdf|MM3 PS Series Solutions - Questions]] · [[MM3 Lecture 2 (W2) - Slides.pdf|MM3 Lecture 2 (W2) - Slides]] · [[MM3 Video 04 - Series Solutions (lecturer notes).pdf|MM3 Video 04 - Series Solutions (lecturer notes)]] · [[MM3 Video 05 - Series Solutions (lecturer notes).pdf|MM3 Video 05 - Series Solutions (lecturer notes)]] · [[MM3 Video 06 - Series Solutions (lecturer notes).pdf|MM3 Video 06 - Series Solutions (lecturer notes)]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 2, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "MM3", "lec": 2, "strip": true, "word": "week"})
```
> [!summary] In one line
> For a linear homogeneous 2nd-order ODE, try y = Σaⱼ$x^{j+k}$; the lowest power gives the indicial equation for k, matching each power gives a recurrence relation linking the coefficients, and the d'Alembert ratio test on that recurrence tells you where the series converges (or whether it must terminate into a polynomial).

## 1. Set-up
- Equation: **P(x)y'' + Q(x)y' + R(x)y = 0**, or in standard form **y'' + p(x)y' + q(x)y = 0** with p = Q/P and q = R/P.
- **Frobenius ansatz** about x₀ = 0:
$$y = \sum_{j=0}^{\infty}a_jx^{j+k},\qquad a_0\ne0$$
- k need not be an integer. If k = 0 this is an ordinary power (Taylor) series.
- Derivatives: y' = Σ(j + k)aⱼ$x^{j+k-1}$, y'' = Σ(j + k)(j + k − 1)aⱼ$x^{j+k-2}$.

## 2. The method step by step
1. **Substitute** the series and its derivatives.
2. **Shift indices** so every sum has the same power $x^{n+k+something}$.
3. **Lowest power**: its coefficient must vanish with a₀ ≠ 0, giving the **indicial equation** (a quadratic in k).
4. **General power**: set the total coefficient to zero to get the **recurrence relation** (aₙ₊₁ or aₙ₊₂ in terms of earlier ones).
5. Build each solution from a₀ (and a₁ if the recurrence skips by 2).
6. **Ratio test** for convergence.
- General indicial equation: with p₀ = lim (x − x₀)p and q₀ = lim (x − x₀)²q,
$$k(k - 1) + p_0k + q_0 = 0$$

## 3. Reading off solutions
- Two different roots k₁, k₂ normally give **two independent series**. If one series (e.g. k = 0 with a₀, a₁ both free) already holds two constants, it is the **general solution** and the other root adds nothing new.
- A recurrence linking aₙ₊₂ to aₙ splits into **even** and **odd** series (a₀ and a₁ free).
- Some series are recognisable: y'' − xy' − y = 0 with y(0) = 1, y'(0) = 0 gives $\Sigma x^{2n}$/(2ⁿn!) = $**e^{x²/2}$**; y'' = y gives **a₀cosh x + a₁sinh x**.

## 4. Radius of convergence: d'Alembert ratio test
$$S = \lim_{n\to\infty}\left|\frac{a_{n+1}x^{n+1}}{a_nx^n}\right|\quad\begin{cases}S < 1 & \text{converges}\\ S > 1 & \text{diverges}\\ S = 1 & \text{inconclusive}\end{cases}$$
- If |aₙ₊₁/aₙ| → 1/n (or faster to 0), the series converges for **all x**.
- If |aₙ₊₁/aₙ| → c, it converges for **|x| < 1/c**.
- If the ratio grows (∝ n), it converges **only at x = 0**.
- For a step-2 recurrence, apply the test to aₙ₊₂x²/aₙ.

## 5. Termination ⇒ polynomials
- If the recurrence numerator contains (n − m), the series **stops at n = m**, giving a **polynomial** solution.
- Physics often **demands** termination: an infinite series can grow like eˣ or $e^{x²}$ and ruin normalisation. That's how quantisation appears (Hermite polynomials and the oscillator, Laguerre and hydrogen).

> [!check] Can you…
> - substitute a Frobenius series and shift indices?
> - get the indicial equation and its roots?
> - derive a recurrence relation and generate the first few coefficients?
> - use the ratio test to find the radius of convergence?
> - spot when a series terminates or matches a known function?

## 🚦 Rate this week
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[MM3 Specification|Maths III specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "MM3", "lec": 2})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
