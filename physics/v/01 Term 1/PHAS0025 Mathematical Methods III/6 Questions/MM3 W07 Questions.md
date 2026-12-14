---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
tags: ["phys/MM3", "phys/MM3/W07"]
module: "MM3"
lecture: 7
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W07"]]})
```
> [!tabs]
> [[MM3 W07 - Calculus of Variations and Lagrangian Mechanics|Notes]] [[MM3 W07 Slides|Slides]] [[MM3 W07 Definitions|Defs]] [[MM3 W07 Equations|Eqns]] [[MM3 W07 Derivations|Derivs]] [[MM3 W07 Flashcards|Cards]] **Questions** [[MM3 W06 Questions|◀ W06]] [[MM3 W08 Questions|W08 ▶]]

# W07 · Questions

> [!lede]
> 11 exam-style questions and 7 true/false checks for Calculus of Variations and Lagrangian Mechanics. Practise them interactively in the [[MM3 Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 7, "page": "qs"})
```
> [!question] Q1 · 3 marks · Notes
> Write down the Euler–Lagrange equation for J = ∫f(y, y', x)dx and say what boundary conditions it assumes.
>
> > [!success]- Mark scheme
> > ∂f/∂y − (d/dx)(∂f/∂y') = 0 [2], with the end points y(a), y(b) fixed so δy = 0 there [1].

> [!question] Q2 · 3 marks · Notes
> When can you use Beltrami's identity, and what does it say?
>
> > [!success]- Mark scheme
> > When f has no explicit x dependence [1]; then f − y'∂f/∂y' = constant [2], a first integral that saves one integration.

> [!question] Q3 · 6 marks · Notes
> Show that the shortest path between two points in a plane is a straight line.
>
> > [!success]- Mark scheme
> > Length = ∫√(1 + y'²)dx [1]. f has no y, so ∂f/∂y = 0 and ∂f/∂y' = y'/√(1 + y'²) = const [3]. So y' is constant and y = mx + c [2].

> [!question] Q4 · 8 marks · Notes
> A soap film spans two coaxial rings. Show its profile y(x) is a catenary.
>
> > [!success]- Mark scheme
> > Area A = 2π∫y√(1 + y'²)dx [2]. No x, so Beltrami: y/√(1 + y'²) = c [3]. Rearranging, dy/√(y² − c²) = dx/c, so y = c cosh((x − x₀)/c) [3].

> [!question] Q5 · 6 marks · Notes
> A mass m on a spring of constant k moves along x. Write L and find the equation of motion.
>
> > [!success]- Mark scheme
> > T = ½mẋ², V = ½kx², L = ½mẋ² − ½kx² [2]. ∂L/∂ẋ = mẋ, d/dt gives mẍ; ∂L/∂x = −kx [2]. So mẍ = −kx (SHM, ω = √(k/m)) [2].

> [!question] Q6 · 6 marks · Notes
> Use the Lagrangian to find the equation of motion of a simple pendulum of length l.
>
> > [!success]- Mark scheme
> > T = ½ml²θ̇², V = −mgl cos θ [2]. L = T − V; (d/dt)(ml²θ̇) = −mgl sin θ [2], so θ̈ = −(g/l)sin θ, ≈ −(g/l)θ for small angles [2].

> [!question] Q7 · 3 marks · Notes
> Why is the Lagrangian method often easier than Newton's laws for constrained systems?
>
> > [!success]- Mark scheme
> > You only need scalar energies T and V in any convenient coordinates [1]; constraint forces (like string tension) never appear [1]; one equation per degree of freedom drops out automatically [1].

> [!question] Q8 · 14 marks · MM3 PST5 Q2 (my answer)
> Find the curve that makes I = ∫(1 + y'²)${}^{1/2}$/y dx stationary between A = (−1, 1) and B = (1, 1), and evaluate I on it.
>
> > [!success]- Mark scheme
> > (my answer) No explicit x, so Beltrami: √(1 + y'²)/y − y'²/(y√(1 + y'²)) = 1/(y√(1 + y'²)) = C [4]. So y√(1 + y'²) = R; this gives (x − x₀)² + y² = R², a circle centred on the x-axis [4]. Symmetry gives x₀ = 0, R² = 2 [2]. With x = R sin φ, y = R cos φ, ds = R dφ, ends at φ = ±π/4: I = ∫sec φ dφ = 2 ln(1 + √2) ≈ 1.76 [4].

> [!question] Q9 · 10 marks · MM3 PST5 Q5 (my answer)
> I = $\int ₀^{X}$ (y'² − y²)dx with y(0) = 0, y(X) = 1, 0 < X < π. (a) Find the stationary y(x). (b) Show I = cot X on it.
>
> > [!success]- Mark scheme
> > (my answer) (a) ∂f/∂y = −2y, ∂f/∂y' = 2y', so y'' + y = 0 [2]; y = A cos x + B sin x, A = 0, B = 1/sin X, so y = sin x/sin X [3]. (b) I = (1/sin²X)$\int ₀^{X}$(cos²x − sin²x)dx = (1/sin²X)(sin 2X/2) = cot X [5].

> [!question] Q10 · 10 marks · MM3 PST5 Q6 (my answer)
> A pendulum (length l, mass m) hangs from a support that moves as $x_{s}$ = A cos ωt. Find L and the equation of motion, and its small-angle form.
>
> > [!success]- Mark scheme
> > (my answer) X = A cos ωt + l sin θ, Y = −l cos θ [2]. L = ½m(A²ω²sin²ωt − 2Aωl θ̇ sin ωt cos θ + l²θ̇²) + mgl cos θ [3]. Lagrange's equation gives θ̈ − (Aω²/l)cos ωt cos θ + (g/l)sin θ = 0 [3]; small angles: θ̈ + (g/l)θ = (Aω²/l)cos ωt, a driven oscillator [2].

> [!question] Q11 · 12 marks · MM3 PST5 Q1 (my answer)
> A pendulum of length b, mass m hangs from a point on a rim of radius a rotating at constant ω. Find L and the equation of motion.
>
> > [!success]- Mark scheme
> > (my answer) Bob at x = a cos ωt + b sin θ, y = a sin ωt − b cos θ [2]. T = ½m[a²ω² + b²θ̇² + 2abωθ̇ sin(θ − ωt)], V = mg(a sin ωt − b cos θ) [4]. Lagrange's equation: the θ̇cos terms cancel [3], giving θ̈ = (aω²/b)cos(θ − ωt) − (g/b)sin θ [3]. Check: ω = 0 gives the ordinary pendulum.

## True or false?
- Beltrami's identity only applies when f has no explicit x. → **True**. It comes from df/dx having no ∂f/∂x term.
- The Euler–Lagrange equation gives the maximum of J. → **False**. It gives a stationary path, which may be a minimum, maximum or saddle.
- The minimum-area soap film between two rings is a catenary. → **True**. Beltrami on f = y√(1 + y'²) gives y = c cosh((x − x₀)/c).
- The Lagrangian is L = T + V. → **False**. L = T − V; T + V is the energy (the Hamiltonian for simple systems).
- Constraint forces such as string tension do not appear in Lagrange's equations. → **True**. Using generalised coordinates builds the constraint in.
- You must use Cartesian coordinates for Lagrange's equations. → **False**. Any independent generalised coordinates work.
- There is one Lagrange equation for each degree of freedom. → **True**. Each generalised coordinate gets its own equation.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
