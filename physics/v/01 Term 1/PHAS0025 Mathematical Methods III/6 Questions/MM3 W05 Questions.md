---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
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
> [[MM3 W05 - Fourier Series|Notes]] [[MM3 W05 Slides|Slides]] [[MM3 W05 Definitions|Defs]] [[MM3 W05 Equations|Eqns]] [[MM3 W05 Derivations|Derivs]] [[MM3 W05 Flashcards|Cards]] **Questions** [[MM3 W04 Questions|◀ W04]] [[MM3 W06 Questions|W06 ▶]]

# W05 · Questions

> [!lede]
> 8 exam-style questions and 10 true/false checks for Fourier Series. Practise them interactively in the [[MM3 Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 5, "page": "qs"})
```
> [!question] Q1 · 20 marks · MM3 PS Fourier Q1
> f(x) = x on (−π, π), period 2π. (a) Sketch it; odd or even? (b) Find aₙ, bₙ and the series. (c) Use x = π/2 to show Σ(−1)${}^{m}$/(2m + 1) = π/4. Comment on the series at x = π.
>
> > [!success]- Mark scheme
> > (a) A sawtooth rising from −π to π, repeating; odd [3]. (b) aₙ = 0; bₙ = 2(−1)${}^{n+1}$/n; x = 2Σ(−1)${}^{n+1}$ sin nx/n [11]. (c) sin(nπ/2) picks odd n with alternating sign, giving π/4 [4]. At x = π the series gives 0, the midpoint of the jump from π to −π [2].

> [!question] Q2 · 10 marks · MM3 PS Fourier Q2
> f = cos(x/2) on (−π, π), period 2π, with aₙ = (2/π)$\int ₀^{\pi }$ f cos nx dx. Why no sines, and why only 0 to π? Find the series.
>
> > [!success]- Mark scheme
> > f is even, so bₙ = 0, and the even integrand lets us double the integral over (0, π) [2 + 2]. aₙ = (1/π)$\int ₀^{\pi }$[cos(n + ½)x + cos(n − ½)x]dx = 4(−1)${}^{n+1}$/(π(4n² − 1)); a₀ = 4/π [4]. f = 2/π + (4/π)Σ(−1)${}^{n+1}$cos nx/(4n² − 1) [2].

> [!question] Q3 · 20 marks · MM3 PS Fourier Q3
> Derive aₙ, bₙ from orthogonality. For f = |sin x| (period 2π), is it even or odd? Show f = 2/π − (4/π)$\Sigma _{n even ≥ 2}$cos nx/(n² − 1). Find the series of g = cos x (x > 0), −cos x (x < 0). Use x = 0 to find S = $\Sigma _{n even}$1/(n² − 1).
>
> > [!success]- Mark scheme
> > Multiply by cos mx or sin mx and integrate [6]. Even [1]. aₙ = (2/π)$\int ₀^{\pi }$ sin x cos nx dx = −4/(π(n² − 1)) for even n, 0 for odd n ≥ 3; a₀ = 4/π [8]. g = f', so g = (4/π)$\Sigma _{n even}$ n sin nx/(n² − 1) [3]. At x = 0: 0 = 2/π − (4/π)S ⇒ S = ½ (first five terms: 1/3 + 1/15 + 1/35 + 1/63 + 1/99 ≈ 0.45) [2].

> [!question] Q4 · 10 marks · MM3 PS Fourier Q4
> For f = x² on [−π, π], show cₙ = 2(−1)ⁿ/n² (n ≠ 0), c₀ = π²/3. Hence find Σ(−1)${}^{n+1}$/n² and Σ1/n⁴.
>
> > [!success]- Mark scheme
> > c₀ = (1/2π)∫x² = π²/3; cₙ by parts twice = 2(−1)ⁿ/n² [5]. At x = 0: 0 = π²/3 + 4Σ(−1)ⁿ/n² ⇒ Σ(−1)${}^{n+1}$/n² = π²/12 [2]. Parseval: (1/2π)∫x⁴ = π⁴/5 = Σ|cₙ|² = π⁴/9 + 2Σ4/n⁴ ⇒ Σ1/n⁴ = π⁴/90 [3].

> [!question] Q5 · 20 marks · MM3 PS Fourier Q5
> f = sin 2x for |x| ≤ π/2 and 0 for π/2 < |x| < π. (a) Odd or even? (b) Show f = ½ sin 2x + (4/π)Σ(−1)${}^{m}$ sin((2m + 1)x)/(4 − (2m + 1)²). (c) Use x = π/2 to show Σ1/(4 − (2m + 1)²) = 0. (d) Use Parseval to show Σ1/[4 − (2m + 1)²]² = π²/64.
>
> > [!success]- Mark scheme
> > (a) Odd [1]. (b) bₙ = (2/π)$\int ₀^{\pi /2}$ sin 2x sin nx dx: b₂ = ½, and for odd n, bₙ = 4(−1)${}^{m}$/(π(4 − n²)); even n ≠ 2 vanish [11]. (c) At π/2, f = sin π = 0, sin 2x term = 0, sin((2m + 1)π/2) = (−1)${}^{m}$, so (4/π)Σ1/(4 − (2m + 1)²) = 0 [3]. (d) (1/2π)∫f² = (1/2π)(π/2) = ¼ = ½(¼ + (16/π²)Σ1/[…]²) ⇒ Σ = π²/64 [5].

> [!question] Q6 · 3 marks
> What does a Fourier series converge to at a jump discontinuity, and what is the Gibbs phenomenon?
>
> > [!success]- Mark scheme
> > The midpoint ½[f(x⁺) + f(x⁻)] [1]. Near the jump the partial sums overshoot by about 9% of the jump [1], and the overshoot doesn't shrink as terms are added (it just narrows) [1].

> [!question] Q7 · 4 marks
> Find the Fourier series of the square wave f = −1 (−π < x < 0), +1 (0 < x < π).
>
> > [!success]- Mark scheme
> > Odd, so aₙ = 0 [1]. bₙ = (2/π)$\int ₀^{\pi }$ sin nx dx = (2/nπ)(1 − (−1)ⁿ) [1]: 4/(nπ) for odd n, 0 for even [1]. f = (4/π)(sin x + sin 3x/3 + sin 5x/5 + …) [1].

> [!question] Q8 · 3 marks
> How does the smoothness of f affect how quickly its Fourier coefficients fall off?
>
> > [!success]- Mark scheme
> > A jump in f gives coefficients ~1/n (square wave, sawtooth) [1]. If f is continuous but f' jumps (a kink, like |sin x| or x²), they fall as 1/n² [1]. Each extra continuous derivative adds a power of 1/n, so smooth functions need few terms [1].

## True or false?
- An even function's Fourier series has only cosine terms. → **True**. bₙ = 0.
- An odd function can have a non-zero a₀. → **False**. a₀/2 is the average, which is zero for odd f.
- At a jump the series converges to the midpoint. → **True**. ½[f(x⁺) + f(x⁻)].
- The Gibbs overshoot disappears with enough terms. → **False**. It stays ~9%, just narrower.
- ½a₀ is the average value of f over a period. → **True**. a₀ = (1/π)∫f dx.
- Σ1/n² = π²/6 can be found from the series for x². → **True**. Evaluate at x = π.
- For a real function, c₋ₙ = cₙ*. → **True**. From cₙ = (aₙ − ibₙ)/2.
- Parseval's identity relates f at a point to the coefficients. → **False**. It relates the mean square of f to the sum of squared coefficients.
- A function with a kink has coefficients decaying like 1/n². → **True**. E.g. |sin x|.
- 1 − 1/3 + 1/5 − … = π/4. → **True**. From the series for x at x = π/2.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
