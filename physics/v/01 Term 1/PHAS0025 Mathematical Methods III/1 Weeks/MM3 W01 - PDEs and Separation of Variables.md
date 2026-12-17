---
cssclasses: ["oc-page", "oc-site", "oc-book"]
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
> **Notes** [[MM3 W01 Slides|Slides]] [[MM3 W01 Definitions|Defs]] [[MM3 W01 Equations|Eqns]] [[MM3 W01 Derivations|Derivs]] [[MM3 W01 Flashcards|Cards]] [[MM3 W01 Questions|Questions]] [[MM3 W02 - Series Solutions Frobenius' Method|W02 ▶]]

# W01 · PDEs and Separation of Variables

> [!lede]
> **Sources:** [[MM3 Ch1 - Partial Differential Equations.pdf|MM3 Ch1 - Partial Differential Equations]] · [[MM3 Lecture 1 (W1) - Written Notes.pdf|MM3 Lecture 1 (W1) - Written Notes]] · [[MM3 PS PDEs - Answers.pdf|MM3 PS PDEs - Answers]] · [[MM3 PS PDEs - Questions.pdf|MM3 PS PDEs - Questions]] · [[MM3 Lecture 1 (W1) - Slides.pdf|MM3 Lecture 1 (W1) - Slides]] · [[MM3 Supplement - Change of Variables for the Schrodinger Equation.pdf|MM3 Supplement - Change of Variables for the Schrodinger Equation]] · [[MM3 Supplement - Equivalence of Coordinate Systems.pdf|MM3 Supplement - Equivalence of Coordinate Systems]] · [[MM3 Supplement - Laplace Equation Coordinate Change.pdf|MM3 Supplement - Laplace Equation Coordinate Change]] · [[MM3 Supplement Q1 - Boundary Condition Working.pdf|MM3 Supplement Q1 - Boundary Condition Working]] · [[MM3 Video 01 - PDEs (lecturer notes).pdf|MM3 Video 01 - PDEs (lecturer notes)]] · [[MM3 Video 02 - PDEs (lecturer notes).pdf|MM3 Video 02 - PDEs (lecturer notes)]] · [[MM3 Video 03 - PDEs (lecturer notes).pdf|MM3 Video 03 - PDEs (lecturer notes)]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 1, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "MM3", "lec": 1, "strip": true, "word": "week"})
```
> [!summary] In one line
> Classify the equation (order, linear, homogeneous), guess a product solution X(x)Y(y)…, divide through so each side depends on one variable, set each side equal to a separation constant, solve the ODEs, use the boundary conditions to fix the constants (usually quantising them), and add up all the allowed solutions using superposition.

## 1. The big PDEs in physics
| Equation | Form | Where |
|---|---|---|
| **Laplace** | ∇²V = 0 | Electrostatics with no charge, steady heat flow |
| **Wave** | ∇²u = (1/c²) ∂²u/∂t² | Strings, sound, EM waves |
| **Diffusion / heat** | ∇²T = α ∂T/∂t | Heat flow, diffusion |
| **Schrödinger** | −(ħ²/2m)∇²ψ + Vψ = Eψ | Quantum mechanics |
- Cartesian Laplacian: ∇² = ∂²/∂x² + ∂²/∂y² + ∂²/∂z².

## 2. Zoology: classifying differential equations
- **Ordinary vs partial**: one independent variable (ODE) or several (PDE).
- **Order**: the highest derivative.
- **Degree**: the power of the highest derivative (after clearing roots); undefined if it isn't polynomial in the derivatives (e.g. cos(y'')).
- **Linear**: no products or powers of the unknown and its derivatives; coefficients depend only on the independent variables. The pendulum θ'' + (g/l) sin θ = 0 is **non-linear**; small angles **linearise** it.
- **Homogeneous** (linear eqns only): every term contains the unknown. P y'' + Q y' + R y = G is homogeneous if G = 0.
- **Uniqueness**: an nth-order ODE has n independent solutions and needs **n boundary conditions** to fix the constants.
- **Superposition**: if V₁ and V₂ solve a **linear, homogeneous** equation, so does c₁V₁ + c₂V₂. Both properties are needed.
- General solution of a linear inhomogeneous equation = **one particular solution + general homogeneous solution**.

## 3. Separation of variables: the recipe
1. **Guess** u(x, y) = X(x)Y(y) (partials become ordinary derivatives).
2. **Substitute** and **divide by XY**.
3. Rearrange so one side depends only on x and the other only on y. (If you can't, it isn't separable in these coordinates; try others.)
4. Both sides must equal the **same constant** (x and y are independent): the **separation constant**.
5. **Solve** the ODEs.
6. Apply the **boundary conditions**. Homogeneous BCs (u = 0 on edges) usually **quantise** the separation constant.
7. **Superpose** all allowed solutions; use the remaining (inhomogeneous) BC or initial condition to find the coefficients (usually by Fourier series).
- Linear equations with **constant coefficients** always separate in Cartesians.
- **Choosing the sign** of the constant: pick it so the direction with two zero boundary conditions gets **sin/cos** (oscillating) solutions; the other direction gets exponentials (sinh/cosh).

## 4. Laplace in Cartesians: the parallel plates
- Plates at z = 0 (V = 0) and z = L (V = V₀), infinite in x and y.
- X''/X + Y''/Y + Z''/Z = 0, so X''/X = constant, Y''/Y = constant, Z''/Z = −(sum).
- Nothing depends on x or y (infinite plates), so the x and y constants are zero, Z'' = 0: **V = V₀z/L**.
- In general, three constants with $k_{x}$² + $k_{y}$² = $k_{z}$² (or similar sign patterns).

## 5. Laplace in spherical polars (axial symmetry)
- With no φ dependence, V(r, θ) = R(r)Θ(θ).
- Radial: (r²R')' = l(l + 1)R gives **R = $Ar^{l}$ + B/$r^{l+1}$**.
- Angular: Legendre's equation; physical (finite at θ = 0, π) solutions are **Legendre polynomials $P_{l}$(cos θ)** (see Week 4).
$$V(r, \theta) = \sum_l\left(A_lr^l + \frac{B_l}{r^{l+1}}\right)P_l(\cos\theta)$$
- Inside a sphere keep $r^{l}$ (finite at the origin); outside keep 1/$r^{l+1}$ (vanishes at infinity).

## 6. Plane polar Laplace (2D)
- $r²F_{rr}$ + $rF_{r}$ + $F_{θθ}$ = 0. Separate F = R(r)Θ(θ) with constant n².
- Θ'' + n²Θ = 0: cos nθ, sin nθ. **Single-valued** ⇒ n is an integer.
- R = $r^{\alpha }$: α² = n² ⇒ **R = Aₙrⁿ + Bₙ$r^{-n}$** (and A₀ + B₀ ln r for n = 0).
$$F = \sum_n(A_nr^n + B_nr^{-n})(C_n\cos n\theta + D_n\sin n\theta)$$

## 7. The 1D wave equation: a plucked string
- ∂²u/∂x² = (1/c²)∂²u/∂t², string fixed at x = 0 and L.
- u = X(x)T(t): X''/X = T''/(c²T) = −k².
- X = A sin kx + B cos kx; u(0) = 0 ⇒ B = 0; u(L) = 0 ⇒ **k = nπ/L** (normal modes).
- T = C cos ωt + D sin ωt with **ω = ck = nπc/L**.
$$u(x, t) = \sum_n\sin\frac{n\pi x}{L}\left(C_n\cos\frac{n\pi ct}{L} + D_n\sin\frac{n\pi ct}{L}\right)$$
- Initial shape u(x, 0) gives Cₙ (Fourier sine coefficients); initial velocity gives Dₙ.

## 8. Diffusion (heat) equation
- ∂²T/∂x² = ∂T/∂t (units chosen). T = X(x)τ(t): X''/X = τ'/τ = −λ².
- X = A cos λx + B sin λx, τ = $e^{-\lambda ²t}$: **T = (A cos λx + B sin λx)$e^{-\lambda ²t}$**.
- Ends held at T = 0 (x = 0, π): A = 0, λ = n, so T = ΣBₙ sin(nx)$e^{-n²t}$. Higher modes die off faster.
- In 3D: f = Σa(k)$e^{ik\cdot r - \kappa t}$ with ακ = |k|².

## 9. First-order example
- x $u_{x}$ − ½y $u_{y}$ = 0: X ∝ $x^{k}$, Y ∝ $y^{2k}$, u = $\Sigma C_{k}$(xy²)${}^{k}$, i.e. **any function of xy²**. With u(1, y) = 1 + sin y: u = 1 + sin(y√x).

> [!check] Can you…
> - give the order, degree, linearity and homogeneity of an equation?
> - state when superposition works?
> - run the separation of variables recipe and choose the sign of the constant?
> - solve Laplace's equation in Cartesian, plane polar and spherical coordinates?
> - solve the wave and heat equations with fixed ends and match initial conditions?

## 🚦 Rate this week
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[MM3 Specification|Maths III specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "MM3", "lec": 1})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
