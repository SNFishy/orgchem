---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
tags: ["phys/MM3", "phys/MM3/W01"]
module: "MM3"
lecture: 1
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W01"]]})
```
> [!tabs]
> [[MM3 W01 - PDEs and Separation of Variables|Notes]] [[MM3 W01 Slides|Slides]] [[MM3 W01 Definitions|Defs]] [[MM3 W01 Equations|Eqns]] [[MM3 W01 Derivations|Derivs]] [[MM3 W01 Flashcards|Cards]] **Questions** [[MM3 W02 Questions|W02 ▶]]

# W01 · Questions

> [!lede]
> 10 exam-style questions and 11 true/false checks for PDEs and Separation of Variables. Practise them interactively in the [[MM3 Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 1, "page": "qs"})
```
> [!question] Q1 · 8 marks · MM3 PS PDEs Q1
> T(x, t) obeys ∂²T/∂x² − ∂T/∂t = 0 for 0 ≤ x ≤ 2π. (a) Separate variables to show T = (A cos λx + B sin λx)$e^{-\lambda ²t}$. (b) If T = 0 at x = 0 and x = π, show T = ΣBₙ sin(nx)$e^{-n²t}$.
>
> > [!success]- Mark scheme
> > (a) T = X(x)τ(t): X''/X = τ'/τ = −λ² [2]; X = A cos λx + B sin λx, τ = $e^{-\lambda ²t}$ [3]. (b) T(0) = 0 ⇒ A = 0 [1]; T(π) = 0 ⇒ sin λπ = 0 ⇒ λ = n [1]; the equation is linear and homogeneous, so superpose: ΣBₙ sin(nx)$e^{-n²t}$ [1].

> [!question] Q2 · 10 marks · MM3 PS PDEs Q2
> u(x, t) satisfies ∂²u/∂t² + α²u = c²∂²u/∂x². Find the most general separable solution with u(0, t) = u(L, t) = 0 and u(x, 0) = 0.
>
> > [!success]- Mark scheme
> > u = XT: (T'' + α²T)/T = c²X''/X = −λ² [2]. X'' + (λ²/c²)X = 0: sin and cos(λx/c); u(0) = 0 kills cos [2]; u(L) = 0 ⇒ λ = nπc/L [1]. T'' + (α² + λ²)T = 0; u(x, 0) = 0 kills cos [2]. u = ΣAₙ sin(t√(α² + n²π²c²/L²)) sin(nπx/L) [3].

> [!question] Q3 · 10 marks · MM3 PS PDEs Q3
> For 2D polar Laplace $r²F_{rr}$ + $rF_{r}$ + $F_{θθ}$ = 0, separate F = RΘ, solve with R = $r^{\alpha }$, and give the general single-valued solution. Then find F with F(a, θ) = F₁ cos θ. Is it unique?
>
> > [!success]- Mark scheme
> > Constant n²: r²R'' + rR' − n²R = 0, Θ'' + n²Θ = 0 [2]. Θ = Cₙ cos nθ + Dₙ sin nθ, n integer for single-valuedness [1]. $r^{\alpha }$: α = ±n, R = Aₙrⁿ + Bₙr⁻ⁿ [2]; superpose [1]. Matching cos θ keeps only n = 1 cosine: F = (a₁r + b₁/r) cos θ with a₁a + b₁/a = F₁ [3]. Not unique: one free constant remains because only one boundary condition was given for a second-order equation [1].

> [!question] Q4 · 11 marks · MM3 PS PDEs Q4
> Solve x $u_{x}$ − ½y $u_{y}$ = 0 by separation, then find u with u(1, y) = 1 + sin y.
>
> > [!success]- Mark scheme
> > u = XY: xX'/X = yY'/(2Y) = k [2]. X = A $x^{k}$, Y = B $y^{2k}$ [3], so u = $\Sigma C_{k}$(xy²)${}^{k}$: any function of z = xy² [3]. At x = 1, z = y², so u = 1 + sin√z = 1 + sin(y√x) [3].

> [!question] Q5 · 16 marks · MM3 PS PDEs Q5
> Solve ∇²f = α∂f/∂t by separation and show the general periodic solution is f = Σa(k)$e^{ik\cdot r - \kappa t}$ with ακ = |k|².
>
> > [!success]- Mark scheme
> > f = XYZT: X''/X + Y''/Y + Z''/Z = αT'/T, each term constant, $c_{x}$ + $c_{y}$ + $c_{z}$ = $\alpha c_{t}$ [3]. Periodic choices: X = $e^{ik_{xx}}$ etc., T = $e^{-\kappa t}$, giving −$k_{x}$² − $k_{y}$² − $k_{z}$² = −ακ [5]. Combine ±k terms (they're equivalent) [4]. So f = $\Sigma _{k}$ a(k)$e^{ik\cdot r - \kappa t}$, ακ = |k|² (or an integral over k) [4].

> [!question] Q6 · 13 marks · MM3 PS PDEs Q6
> A bar clamped at x = 0, L obeys $u_{tt}$ + $c²u_{xxxx}$ = 0. Separate variables, show X = A cos βx + B sin βx + C cosh βx + D sinh βx, and find the general solution with u = $u_{xx}$ = 0 at both ends and u(x, 0) = 0.
>
> > [!success]- Mark scheme
> > u = XT: T''/T = −c²X''''/X = −λ² [1]; T'' + λ²T = 0 and X'''' = (λ²/c²)X [2]. Try $e^{px}$: p⁴ = β⁴ (β² = λ/c), giving the four functions [3]. At x = 0: A + C = 0 and −A + C = 0 ⇒ A = C = 0 [2]. At L: B sin βL = 0 and D sinh βL = 0 ⇒ D = 0 and β = nπ/L [2]. T = sin(λt) (u = 0 at t = 0): u = ΣBₙ sin(cn²π²t/L²) sin(nπx/L) [3].

> [!question] Q7 · 20 marks · MM3 PS PDEs Q7
> In atomic units hydrogen obeys (−½∇² − 1/r)ψ = Eψ. (a) With ψ = RΘΦ show Φ'' = −m²Φ. (b) Solve it; why is m an integer? (c) Find the radial equation with constant λ and the Θ equation. (d) For λ = 0, show U = rR obeys ½U'' + (1/r + E)U = 0. (e) Show U ≈ $Ae^{\alpha r}$ + $Be^{-\alpha r}$ at large r with α = √(−2E); simplify for bound states.
>
> > [!success]- Mark scheme
> > (a) Multiply through by r² sin²θ/(RΘΦ): only the Φ''/Φ term depends on φ, so it equals −m² [4]. (b) $e^{\pm im\varphi }$; Φ(φ + 2π) = Φ(φ) requires integer m [3]. (c) Separating r from θ with constant λ: (1/2)(r²R')' + Rr + ERr² = λR; Θ: (1/2 sin θ)(sin θ Θ')' − m²Θ/(2 sin²θ) = −λΘ [6]. (d) With R = U/r, (r²R')' = rU'', giving the result [3]. (e) At large r, ½U'' + EU ≈ 0 ⇒ U = $Ae^{\alpha r}$ + $Be^{-\alpha r}$; bound states need U → 0, so A = 0 [4].

> [!question] Q8 · 4 marks
> State the order, degree and linearity of: (a) 3y²(y')³ − y'' = sin x²; (b) √(1 + y'²) = y y'''; (c) θ'' + (g/l) sin θ = 0.
>
> > [!success]- Mark scheme
> > (a) Order 2, degree 1, non-linear (y² and y'³) [1]. (b) Square: 1 + y'² = y²(y''')², order 3, degree 2, non-linear [1]. (c) Order 2, degree 1, non-linear (sin θ); linear for small θ [2].

> [!question] Q9 · 3 marks
> Why must the two sides of a separated equation each equal a constant?
>
> > [!success]- Mark scheme
> > One side depends only on x, the other only on y [1]. Changing x with y fixed can't change the y side, so the x side can't change either [1]. Hence both equal the same constant [1].

> [!question] Q10 · 3 marks
> When does the superposition principle hold, and why does it matter for separation of variables?
>
> > [!success]- Mark scheme
> > For linear homogeneous equations [1]. A single separated product rarely fits the boundary conditions [1]; superposing all allowed products (a Fourier-type series) lets us match any reasonable initial or boundary data [1].

## True or false?
- Superposition needs the equation to be both linear and homogeneous. → **True**. A source term or non-linearity breaks it.
- The pendulum equation θ'' + (g/l) sin θ = 0 is linear. → **False**. sin θ makes it non-linear; it's linear only for small θ.
- A second-order ODE needs two boundary conditions. → **True**. One per arbitrary constant.
- Linear PDEs with constant coefficients always separate in Cartesians. → **True**. Each term involves one variable.
- Separability doesn't depend on the coordinate system. → **False**. The right coordinates may be needed.
- Fixed-end boundary conditions quantise the separation constant. → **True**. E.g. k = nπ/L.
- In the heat equation, higher modes decay faster. → **True**. $e^{-n²t}$.
- For 2D polar Laplace, n can be any real number. → **False**. Single-valuedness forces integers.
- Inside a sphere, the $r^{-(l+1)}$ terms must be dropped. → **True**. They blow up at the origin.
- The general solution of a linear inhomogeneous ODE is a particular solution plus the homogeneous solution. → **True**. From superposition.
- Degree is the order of the highest derivative. → **False**. Degree is its power; order is the derivative's order.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
