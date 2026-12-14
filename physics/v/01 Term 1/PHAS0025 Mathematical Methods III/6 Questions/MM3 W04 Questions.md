---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
tags: ["phys/MM3", "phys/MM3/W04"]
module: "MM3"
lecture: 4
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W04"]]})
```
> [!tabs]
> [[MM3 W04 - Legendre Polynomials|Notes]] [[MM3 W04 Slides|Slides]] [[MM3 W04 Definitions|Defs]] [[MM3 W04 Equations|Eqns]] [[MM3 W04 Derivations|Derivs]] [[MM3 W04 Flashcards|Cards]] **Questions** [[MM3 W03 Questions|◀ W03]] [[MM3 W05 Questions|W05 ▶]]

# W04 · Questions

> [!lede]
> 10 exam-style questions and 10 true/false checks for Legendre Polynomials. Practise them interactively in the [[MM3 Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 4, "page": "qs"})
```
> [!question] Q1 · 20 marks · MM3 PS Legendre Q1
> Using (2n + 1)xPₙ = (n + 1)Pₙ₊₁ + nPₙ₋₁, (2n + 1)Pₙ = P'ₙ₊₁ − P'ₙ₋₁ and the normalisation, (a) evaluate ∫Pₙ₊₁xPₙ dx and show ∫P'ₙ₊₁Pₙ dx = 2; (b) check both for n = 1; (c) derive orthogonality from Legendre's equation.
>
> > [!success]- Mark scheme
> > (a) Multiply the first by Pₙ₊₁ and integrate: ∫Pₙ₊₁xPₙ = 2(n + 1)/((2n + 1)(2n + 3)) [4]. Multiply the second by Pₙ: (2n + 1)·2/(2n + 1) = ∫P'ₙ₊₁Pₙ − ∫P'ₙ₋₁Pₙ, and the last vanishes (degree n − 2 < n), giving 2 [4]. (b) ∫x²(3x² − 1)/2 dx = 4/15 ✓; ∫3x·x dx = 2 ✓ [4]. (c) Cross-multiply the equations, subtract, integrate by parts; boundary terms vanish and integrals cancel, leaving [m(m + 1) − n(n + 1)]∫PₘPₙ = 0 [8].

> [!question] Q2 · 14 marks · MM3 PS Legendre Q2
> From g = (1 − 2xt + t²)${}^{-1/2}$ = ΣPₙtⁿ, (a) get the normalisation by integrating g² over [−1, 1]; (b) expand to find P₀, P₁, P₂.
>
> > [!success]- Mark scheme
> > (a) ∫g² dx = (1/t)ln((1 + t)/(1 − t)) = $2\Sigma t^{2n}$/(2n + 1) [4]; also = $\Sigma t^{2n}$∫Pₙ² by orthogonality; so ∫Pₙ² = 2/(2n + 1) [3]. (b) (1 − u)${}^{-1/2}$ = 1 + u/2 + 3u²/8 with u = 2xt − t²: 1 + xt + (3x² − 1)t²/2 + … [4]. P₀ = 1, P₁ = x, P₂ = ½(3x² − 1) [3].

> [!question] Q3 · 9 marks · MM3 PS Legendre Q3
> Find the potential outside a sphere of radius a held at V(a, θ) = V₀ cos 2θ.
>
> > [!success]- Mark scheme
> > Outside, drop $r^{l}$ terms: V = $\Sigma D_{l}$ $P_{l}$/$r^{l+1}$ [1]. V₀ cos 2θ = V₀(2cos²θ − 1), degree 2 in cos θ [1]. Match: D₀/a − D₂/(2a³) = −V₀, D₁ = 0, 3D₂/(2a³) = 2V₀ [3]. D₂ = 4V₀a³/3, D₀ = −V₀a/3 [2]. V = −V₀a/(3r) + (4V₀a³/3r³)P₂(cos θ) [2].

> [!question] Q4 · 10 marks · MM3 PS Legendre Q4
> A charge Q at (0, 0, d) has V = (Q/4πε₀r)Σ(d/r)${}^{l}$ $P_{l}$(cos θ). Add −Q at (0, 0, −d). Find the total potential, then for r ≫ d find the force on a far charge q.
>
> > [!success]- Mark scheme
> > For −Q replace d by −d: even l cancel, odd l double: $V_{T}$ = (2Q/4πε₀r)$\Sigma _{odd l}$(d/r)${}^{l}$ $P_{l}$ [4]. Leading term l = 1: $V_{T}$ ≈ Qd cos θ/(2πε₀r²) [2]. F = −$q\nabla V_{T}$ = (Qqd/2πε₀r³)(2cos θ $e_{r}$ + sin θ $e_{\theta}$), a dipole field ∝ 1/r³ [4].

> [!question] Q5 · 7 marks · MM3 PS Legendre Q5
> Expand f = 3x² − x + 2 = a₀P₀ + a₁P₁ + a₂P₂ by (i)–(ii) matching powers and (iii) checking with $a_{m}$ = ((2m + 1)/2)$\int P_{m}$f dx.
>
> > [!success]- Mark scheme
> > (i) a₀ − a₂/2 = 2, a₁ = −1, 3a₂/2 = 3 [1]. (ii) a₂ = 2, a₁ = −1, a₀ = 3 [3]. (iii) ½∫(3x² − x + 2) = 3; (3/2)∫(3x³ − x² + 2x) = −1; (5/2)∫½(9x⁴ − 3x³ + 3x² + x − 2) = 2 ✓ [3].

> [!question] Q6 · 10 marks · MM3 PS Legendre Q6
> (i) Find a₀, a₁, a₂ for f = 0 (−1 ≤ x ≤ 0), x (0 ≤ x ≤ 1). (ii) With P₃ = a(x³ + bx² + cx + d), use orthogonality to find b, c, d, then a from P₃(1) = 1 or the normalisation.
>
> > [!success]- Mark scheme
> > (i) a₀ = ½∫₀¹x = 1/4; a₁ = (3/2)∫₀¹x² = 1/2; a₂ = (5/2)∫₀¹½(3x³ − x) = 5/16 [4]. (ii) ⊥P₀: 2b/3 + 2d = 0; ⊥P₁: 2/5 + 2c/3 = 0 ⇒ c = −3/5; ⊥P₂: 3b/5 + d = 0 ⇒ b = d = 0 [4]. So P₃ = a(x³ − 3x/5); a = 5/2 [2].

> [!question] Q7 · 4 marks
> Use Rodrigues' formula to find P₂.
>
> > [!success]- Mark scheme
> > P₂ = (1/8)d²/dx²(x² − 1)² [1] = (1/8)d²/dx²(x⁴ − 2x² + 1) [1] = (1/8)(12x² − 4) [1] = ½(3x² − 1) [1].

> [!question] Q8 · 2 marks
> Use the Bonnet recurrence to find P₃ from P₁ and P₂.
>
> > [!success]- Mark scheme
> > With l = 2: 5xP₂ = 3P₃ + 2P₁ [1], so P₃ = (5x(3x² − 1)/2 − 2x)/3 = ½(5x³ − 3x) [1].

> [!question] Q9 · 2 marks
> Evaluate $\int _{-1}^{1}$P₄(x)² dx.
>
> > [!success]- Mark scheme
> > 2/(2l + 1) with l = 4 [1] = 2/9 [1].

> [!question] Q10 · 3 marks
> Why are the Legendre series coefficients $a_{l}$ = ((2l + 1)/2)$\int fP_{l}$ dx?
>
> > [!success]- Mark scheme
> > Multiply f = $\Sigma a_{m}$ $P_{m}$ by $P_{l}$ and integrate over [−1, 1] [1]. Orthogonality kills every term except m = l [1], which gives $a_{l}$ × 2/(2l + 1) [1].

## True or false?
- Legendre's equation comes from the θ part of Laplace's equation with x = cos θ. → **True**. With axial symmetry.
- Non-integer l gives acceptable solutions on the whole sphere. → **False**. The series diverges at x = ±1.
- $P_{l}$(1) = 1 for all l. → **True**. The standard normalisation.
- $P_{l}$(−x) = (−1)${}^{l}$ $P_{l}$(x). → **True**. Even l even, odd l odd.
- $\int P_{l}$² dx = 1 over [−1, 1]. → **False**. It equals 2/(2l + 1).
- The generating function is (1 − 2xt + t²)${}^{-1/2}$. → **True**. It's the 1/|r − r'| expansion.
- Outside a sphere only the 1/$r^{l+1}$ terms survive. → **True**. $r^{l}$ would blow up at infinity.
- A degree-2 polynomial needs P₃ in its Legendre expansion. → **False**. Only P₀, P₁, P₂.
- A pure dipole potential falls off as 1/r². → **True**. Its field and force on a charge go as 1/r³.
- P₃(x) = ½(5x³ − 3x). → **True**. From Bonnet or Rodrigues.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
