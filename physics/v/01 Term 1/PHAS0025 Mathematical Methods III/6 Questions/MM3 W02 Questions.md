---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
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
> [[MM3 W02 - Series Solutions Frobenius' Method|Notes]] [[MM3 W02 Slides|Slides]] [[MM3 W02 Definitions|Defs]] [[MM3 W02 Equations|Eqns]] [[MM3 W02 Derivations|Derivs]] [[MM3 W02 Flashcards|Cards]] **Questions** [[MM3 W01 Questions|◀ W01]] [[MM3 W03 Questions|W03 ▶]]

# W02 · Questions

> [!lede]
> 10 exam-style questions and 9 true/false checks for Series Solutions: Frobenius' Method. Practise them interactively in the [[MM3 Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 2, "page": "qs"})
```
> [!question] Q1 · 20 marks · MM3 PS Series Solutions Q1
> For y'' − y' − 2y = 0 with y = Σaⱼ$x^{j+k}$: (a) show k = 0 or 1; (b) for k = 0 derive aⱼ₊₂ = aⱼ₊₁/(j + 2) + 2aⱼ/((j + 1)(j + 2)); (c) find a₂, a₃, a₄; (d) compare with $Ae^{-x}$ + $Be^{2x}$ to find A, B; (e) why is the k = 1 case unnecessary?
>
> > [!success]- Mark scheme
> > (a) Lowest power $x^{k-2}$: a₀k(k − 1) = 0 [4]. (b) Shift and equate xʲ: (j + 2)(j + 1)aⱼ₊₂ = (j + 1)aⱼ₊₁ + 2aⱼ [7]. (c) a₂ = a₀ + a₁/2; a₃ = a₀/3 + a₁/2; a₄ = a₀/4 + 5a₁/24 [3]. (d) A + B = a₀ and −A + 2B = a₁ ⇒ A = (2a₀ − a₁)/3, B = (a₀ + a₁)/3 [5]. (e) k = 0 already has two free constants, so it is the general solution [1].

> [!question] Q2 · 12 marks · MM3 PS Series Solutions Q2
> Solve y'' − xy' − y = 0, y(0) = 1, y'(0) = 0 by power series.
>
> > [!success]- Mark scheme
> > Substitute Σaₙxⁿ and shift: (n + 2)(n + 1)aₙ₊₂ = (n + 1)aₙ ⇒ aₙ₊₂ = aₙ/(n + 2) [5]. a₁ = 0 kills odd terms; a₀ = 1 [2]. a₂ = 1/2, a₄ = 1/8, a₆ = 1/48, so a₂ₙ = 1/(2ⁿn!) [3]. y = Σ(x²/2)ⁿ/n! = $e^{x²/2}$ [2].

> [!question] Q3 · 11 marks · MM3 PS Series Solutions Q3
> Show x y'' + (1 + p − x)y' + by = 0 (p > 0) has Frobenius solutions with k = 0 or −p, derive aₙ₊₁/aₙ = (n + k − b)/((n + k + 1)(n + k + 1 + p)), show both converge for all x, and show the k = 0 series terminates if b = m.
>
> > [!success]- Mark scheme
> > Lowest power $x^{k-1}$: a₀[k(k − 1) + (1 + p)k] = a₀k(k + p) = 0 [3]. Equating $x^{n+k}$: (n + k + 1)(n + k + 1 + p)aₙ₊₁ = (n + k − b)aₙ [3]. Ratio ~ 1/n → 0, so S = 0 < 1 for all x [3]. With k = 0, b = m: the numerator vanishes at n = m, so aₘ₊₁ = 0 and all later ones too: a polynomial (associated Laguerre) [2].

> [!question] Q4 · 15 marks · MM3 PS Series Solutions Q6i
> Solve y'' + xy' + y = 0 by power series.
>
> > [!success]- Mark scheme
> > (n + 2)(n + 1)aₙ₊₂ + (n + 1)aₙ = 0 ⇒ aₙ₊₂ = −aₙ/(n + 2) [6]. Even: a₀(1 − x²/2 + x⁴/8 − …) = $a₀e^{-x²/2}$ [5]. Odd: a₁(x − x³/3 + x⁵/15 − …) [4].

> [!question] Q5 · 15 marks · MM3 PS Series Solutions Q6ii
> Solve y'' − y = 0 by power series.
>
> > [!success]- Mark scheme
> > aₙ₊₂ = aₙ/((n + 2)(n + 1)) [6]. Even: a₀(1 + x²/2! + x⁴/4! + …) = a₀cosh x [4]. Odd: a₁(x + x³/3! + …) = a₁sinh x [5].

> [!question] Q6 · 14 marks · MM3 PS Series Solutions Q6iii
> Solve (1 − x²)y'' − xy' + y = 0 by power series.
>
> > [!success]- Mark scheme
> > (n + 2)(n + 1)aₙ₊₂ − n(n − 1)aₙ − naₙ + aₙ = 0 ⇒ aₙ₊₂ = (n − 1)aₙ/(n + 2) [6]. Odd: a₃ = 0, so y = a₁x exactly [3]. Even: a₂ = −a₀/2, a₄ = −a₀/8, a₆ = −a₀/16…, which is a₀√(1 − x²) [5].

> [!question] Q7 · 17 marks · MM3 PS Series Solutions Q8i
> Find a Frobenius solution of x y'' + (1 − x)y' + 3y = 0.
>
> > [!success]- Mark scheme
> > Indicial: k² = 0, so k = 0 (repeated) [4]. Recurrence: (n + 1)²aₙ₊₁ = (n − 3)aₙ [5]. It terminates at n = 3: a₁ = −3a₀, a₂ = 3a₀/2, a₃ = −a₀/6 [5]. y = a₀(1 − 3x + 3x²/2 − x³/6), a Laguerre polynomial; the second solution needs a log term [3].

> [!question] Q8 · 23 marks · MM3 PS Series Solutions Q8ii
> Find Frobenius solutions of 2x y'' − y' + 2y = 0.
>
> > [!success]- Mark scheme
> > Indicial: 2k(k − 1) − k = k(2k − 3) = 0 ⇒ k = 0, 3/2 [5]. Recurrence: aₙ₊₁ = −2aₙ/((n + k + 1)(2n + 2k − 1)) [6]. k = 0: a₁ = 2a₀, a₂ = −2a₀, a₃ = 4a₀/9: y₁ = a₀(1 + 2x − 2x² + 4x³/9 − …) [6]. k = 3/2: aₙ₊₁ = −2aₙ/((n + 1)(2n + 5)): y₂ = $b₀x^{3/2}$(1 − 2x/5 + 2x²/35 − …) [6].

> [!question] Q9 · 3 marks
> Find the radius of convergence of a series whose coefficients satisfy aₙ₊₁/aₙ = (n² − p²)/(−(n + 1)(2n + 1)).
>
> > [!success]- Mark scheme
> > For large n the ratio → −n²/(2n²) = −1/2 [1]. S = |x|/2 < 1 [1] ⇒ converges for |x| < 2 [1].

> [!question] Q10 · 3 marks
> Why do physical problems often force a series solution to terminate?
>
> > [!success]- Mark scheme
> > A non-terminating series can grow like eˣ or $e^{x²}$ at large x [1], which makes the wave function blow up and impossible to normalise [1]. Requiring termination fixes a parameter (like the energy), which is how quantisation appears [1].

## True or false?
- The indicial equation comes from the lowest power of x. → **True**. Its coefficient must vanish with a₀ ≠ 0.
- In a Frobenius series k must be an integer. → **False**. k can be any root of the indicial equation, e.g. 1/2.
- A recurrence aₙ₊₂ ∝ aₙ splits into even and odd series. → **True**. With a₀ and a₁ free.
- If |aₙ₊₁/aₙ| → 0 the series converges for all x. → **True**. S = 0 < 1.
- The ratio test is conclusive when the limit equals 1. → **False**. S = 1 is inconclusive.
- y'' − xy' − y = 0 with y(0) = 1, y'(0) = 0 gives $e^{x²/2}$. → **True**. a₂ₙ = 1/(2ⁿn!).
- A factor (n − m) in the recurrence numerator makes the series stop at n = m. → **True**. Then a polynomial results.
- Each root of the indicial equation always gives a new independent solution. → **False**. Sometimes one root already gives the general solution, or a log is needed.
- y'' = y gives a₀cosh x + a₁sinh x. → **True**. aₙ₊₂ = aₙ/((n + 2)(n + 1)).

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
