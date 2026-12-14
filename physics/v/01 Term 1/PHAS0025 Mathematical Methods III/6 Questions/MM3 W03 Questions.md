---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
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
> [[MM3 W03 - Series Solutions Singular Points, Fuchs and Hermite|Notes]] [[MM3 W03 Slides|Slides]] [[MM3 W03 Definitions|Defs]] [[MM3 W03 Equations|Eqns]] [[MM3 W03 Derivations|Derivs]] [[MM3 W03 Flashcards|Cards]] **Questions** [[MM3 W02 Questions|◀ W02]] [[MM3 W04 Questions|W04 ▶]]

# W03 · Questions

> [!lede]
> 8 exam-style questions and 10 true/false checks for Series Solutions: Singular Points, Fuchs and Hermite. Practise them interactively in the [[MM3 Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 3, "page": "qs"})
```
> [!question] Q1 · 4 marks · MM3 PS Series Solutions Q7
> Is x = 0 an ordinary, regular singular or essential singular point of x y'' + (sin x)y = 0?
>
> > [!success]- Mark scheme
> > Standard form: y'' + (sin x/x)y = 0, so p = 0, q = sin x/x [2]. sin x/x = 1 − x²/6 + … is analytic at 0 [1], so x = 0 is an ordinary point [1].

> [!question] Q2 · 18 marks · MM3 PS Series Solutions Q9
> For 4x²y'' + y = 0, show Frobenius gives only y₁ = a₀√x, then find y₂ = y₁u.
>
> > [!success]- Mark scheme
> > Indicial: (2k − 1)² = 0, k = ½ double [3]. For n ≥ 1, (2n)²aₙ = 0 ⇒ aₙ = 0, so y₁ = a₀√x [3]. Put y = √x u: y'' = −¼$x^{-3/2}$u + $x^{-1/2}$u' + √x u''; substituting, the u terms cancel: $4x^{5/2}$u'' + $4x^{3/2}$u' = 0 [4]. u'' + u'/x = 0 ⇒ u' = 1/x ⇒ u = ln x [4]. y₂ = √x ln x [2].

> [!question] Q3 · 8 marks · MM3 PS Series Solutions Q10
> For x²y'' − y' + y = 0: (a) classify x = 0; (b) seek a power series and comment.
>
> > [!success]- Mark scheme
> > (a) p = −1/x², so xp = −1/x is not analytic: essential (irregular) singular point [4]. (b) Σaₙxⁿ gives aₙ₊₁ = (n² − n + 1)aₙ/(n + 1), so |aₙ₊₁/aₙ| ~ n → ∞ [2]; the series converges only at x = 0, consistent with Fuchs' theorem [2].

> [!question] Q4 · 20 marks · MM3 PS Series Solutions Q4
> Show (2x + x²)y'' + (1 + x)y' − p²y = 0 has Frobenius solutions with k = 0, ½, derive aₙ₊₁/aₙ = −((n + k)² − p²)/((n + k + 1)(2n + 2k + 1)), find where it converges, and show the k = 0 series terminates at n = p for integer p.
>
> > [!success]- Mark scheme
> > Lowest power $x^{k-1}$: a₀[2k(k − 1) + k] = a₀k(2k − 1) = 0 [6]. Equate $x^{n+k}$: (n + k + 1)(2(n + k) + 1)aₙ₊₁ + ((n + k)² − p²)aₙ = 0 [4]. Ratio → 1/2, so |x| < 2 [3]. k = 0: numerator n² − p² vanishes at n = p [3]. (These polynomials are Chebyshev-like: $2T_{p}$ $T_{q}$ = $T_{p+q}$ + $T_{p-q}$.) [4]

> [!question] Q5 · 22 marks · MM3 PS Series Solutions Q5
> Hydrogen radial equation R'' + (2/r)R' + 2(E + 1/r − l(l + 1)/2r²)R = 0. (a) With A = 1/√(−2E), x = 2r/A, l = 0, rewrite it. (b) Justify R = $e^{-x/2}$y and get Laguerre's equation y'' + ((2 − x)/x)y' + ((A − 1)/x)y = 0. (c–e) Find k and the recurrences; show k = −1 fails. (f, g) Show the k = 0 ratio → x/n and why the solution isn't finite. (h) Find the termination condition and $E_{N}$.
>
> > [!success]- Mark scheme
> > (a) R'' + (2/x)R' + (A/x − ¼)R = 0 [2]. (b) At large x, R'' ≈ R/4 ⇒ $e^{\pm x/2}$; keep the decaying one [3]. (c) Indicial k(k + 1) = 0 ⇒ k = 0, −1 [2]. (d) aₙ₊₁ = (n + k + 1 − A)aₙ/((n + k + 1)(n + k + 2)) [5]. (e) k = −1: the n = 0 step divides by zero, so no series [1]. (f, g) Ratio → x/n, like eˣ, so R ~ $e^{x/2}$ diverges [5]. (h) Termination at n = N needs A = N + 1, so E = −1/(2(N + 1)²), N ≥ 0 [2].

> [!question] Q6 · 6 marks
> Derive the recurrence for Hermite's equation y'' − 2xy' + 2νy = 0 and explain why ν must be an integer for the oscillator.
>
> > [!success]- Mark scheme
> > Power series: (n + 2)(n + 1)aₙ₊₂ = 2(n − ν)aₙ [3]. Large n: ratio 2/n, like $e^{x²}$, so ψ = $He^{-x²/2}$ would grow as $e^{x²/2}$ [2]. Termination needs ν = n [1].

> [!question] Q7 · 3 marks
> Write H₂ from the recurrence with ν = 2, normalised so the x² coefficient is 4.
>
> > [!success]- Mark scheme
> > Even series: a₂ = 2(0 − 2)a₀/2 = −2a₀ [1]; a₄ = 0 [1]. y = a₀(1 − 2x²); with leading coefficient 4, H₂ = 4x² − 2 [1].

> [!question] Q8 · 3 marks
> Classify the singular points of x(x − 1)y'' + 3xy' + y = 0.
>
> > [!success]- Mark scheme
> > p = 3/(x − 1), q = 1/(x(x − 1)) [1]. At x = 0: xp → 0 and x²q → 0, analytic: regular singular [1]. At x = 1: (x − 1)p = 3 and (x − 1)²q → 0: regular singular [1].

## True or false?
- At an ordinary point there are two independent power series solutions. → **True**. Fuchs' theorem.
- At a regular singular point no series solution exists. → **False**. At least one Frobenius series exists.
- At an essential singular point no convergent series about that point exists. → **True**. The necessity part of Fuchs.
- Equal indicial roots can lead to a logarithmic second solution. → **True**. y₂ = y₁ ln x + …
- You can classify a point without dividing by the y'' coefficient. → **False**. Standard form is needed.
- x = 0 is ordinary for x y'' + (sin x)y = 0. → **True**. sin x/x is analytic.
- The non-terminating Hermite series grows like $e^{x²}$. → **True**. Ratio 2/n.
- H₂(x) = 2x² − 1. → **False**. H₂ = 4x² − 2.
- Hₙ is even for even n and odd for odd n. → **True**. Parity (−1)ⁿ.
- Termination of the Laguerre series gives the hydrogen energies. → **True**. E = −1/(2(N + 1)²) in atomic units.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
