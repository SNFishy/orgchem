---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
tags: ["phys/QP", "phys/QP/S03"]
module: "QP"
lecture: 3
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S03"]]})
```
> [!tabs]
> [[QP S03 - Postulates of QM (Part I)|Notes]] [[QP S03 Slides|Slides]] [[QP S03 Definitions|Defs]] [[QP S03 Equations|Eqns]] [[QP S03 Derivations|Derivs]] [[QP S03 Flashcards|Cards]] **Questions** [[QP S02 Questions|◀ S02]] [[QP S04 Questions|S04 ▶]]

# S03 · Questions

> [!lede]
> 14 exam-style questions and 14 true/false checks for Postulates of QM (Part I). Practise them interactively in the [[QP Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 3, "page": "qs"})
```
> [!question] Q1 · 3 marks · QP Section 3 Ex 3.1
> Normalise Ψ = √(a² − x²) for |x| ≤ a (zero outside).
>
> > [!success]- Mark scheme
> > N = $\int _{-a}^{a}$(a² − x²)dx = [a²x − x³/3] = 4a³/3 [2]. Ψ = √(3/4a³) √(a² − x²) inside, 0 outside [1].

> [!question] Q2 · 3 marks · QP Section 3 Ex 3.2–3.3
> Is x Hermitian? Is d/dx?
>
> > [!success]- Mark scheme
> > x: ∫f*xg dx = ∫g(xf)* dx because x is real, so yes [1]. d/dx: integrating by parts, ∫f* g' dx = −∫g (f')* dx, which has the wrong sign [1], so d/dx is not Hermitian [1].

> [!question] Q3 · 4 marks · QP Section 3 Ex 3.5
> Given P̂ is Hermitian, show T̂ = P̂²/2m is Hermitian.
>
> > [!success]- Mark scheme
> > ∫f*P̂(P̂g) dτ = ∫(P̂g)(P̂f)* dτ using Hermiticity on the outer P̂ [2]. Apply Hermiticity again, treating (P̂f)* as the conjugated function: = ∫g(P̂²f)* dτ [1]. Dividing by the real constant 2m keeps it Hermitian [1].

> [!question] Q4 · 4 marks · QP Section 3 Ex 3.6–3.8
> Which are linear: Q̂f = f + 2, Q̂f = xf, Q̂f = df/dx?
>
> > [!success]- Mark scheme
> > f + 2: Q̂(c₁f₁ + c₂f₂) = c₁f₁ + c₂f₂ + 2, but c₁Q̂f₁ + c₂Q̂f₂ = c₁f₁ + c₂f₂ + 2(c₁ + c₂); not linear [2]. xf: linear [1]. df/dx: linear [1].

> [!question] Q5 · 3 marks · QP Section 3 Ex 3.10
> Find the kinetic energy operator in 3D.
>
> > [!success]- Mark scheme
> > T̂ = P̂ · P̂/2m with P̂ = −iħ∇ [1]; (−iħ)²∇ · ∇ = −ħ²∇² [1]; T̂ = −(ħ²/2m)(∂²/∂x² + ∂²/∂y² + ∂²/∂z²), the first term of the 3D TISE [1].

> [!question] Q6 · 6 marks · QP PS Week 2 Q1
> Normalise: (a) ψ = a² − x² for |x| ≤ a; (b) ψ = $e^{-x}$ for x ≥ 0; (c) ψ = $xe^{-x}$ for x ≥ 0 (each zero elsewhere).
>
> > [!success]- Mark scheme
> > (a) ∫(a² − x²)²dx = 16a⁵/15, so A = √15/($4a^{5/2}$) [2]. (b) $\int ₀^{\infty }$ $e^{-2x}$dx = 1/2, so A = √2 [2]. (c) $\int ₀^{\infty }$ $x²e^{-2x}$dx = 1/4 (parts twice), so A = 2 [2].

> [!question] Q7 · 3 marks · QP PS Week 2 Q3
> Show x and −iħ ∂/∂x are linear but Q̂f = √f is not.
>
> > [!success]- Mark scheme
> > x(c₁f₁ + c₂f₂) = c₁xf₁ + c₂xf₂ [1]. −iħ ∂(c₁f₁ + c₂f₂)/∂x = c₁(−iħf₁') + c₂(−iħf₂') [1]. √(c₁f₁ + c₂f₂) ≠ c₁√f₁ + c₂√f₂ in general [1].

> [!question] Q8 · 8 marks · QP PS Week 2 Q4
> (a) Why must observables be Hermitian? Determine whether (b) −iħ d/dx and (c) d²/dx² are Hermitian. (d) Show Ô² is Hermitian if Ô is.
>
> > [!success]- Mark scheme
> > (a) Hermitian operators have real eigenvalues, and measurements are real [1]. (b) Integrate by parts once; boundary term vanishes; the −i turns the minus sign into a conjugate: Hermitian [2]. (c) Integrate by parts twice; both boundary terms vanish and the two minus signs cancel: Hermitian [2]. (d) Apply the Hermitian condition twice, treating Ôg and Ôf as functions [3].

> [!question] Q9 · 3 marks · QP PS Week 2 Q5
> (a) Write L̂ in terms of R̂ and P̂. (b) Show $\hat{L}_{z}$ = −iħ(x ∂/∂y − y ∂/∂x).
>
> > [!success]- Mark scheme
> > (a) L̂ = R̂ × P̂ [1]. (b) Expand the determinant: the k̂ component is $\hat{X}\hat{P}_{y}$ − Ŷ$\hat{P}_{x}$ [1] = −iħ(x ∂/∂y − y ∂/∂x) [1].

> [!question] Q10 · 4 marks
> List the conditions a wave function must satisfy and explain each.
>
> > [!success]- Mark scheme
> > Continuous and single-valued, so the probability at each point is well defined [1]. dψ/dx continuous where V is finite, otherwise ψ'' is infinite, implying infinite energy [2]. Square-integrable, so it can be normalised and |ψ|² is a probability [1].

> [!question] Q11 · 3 marks
> What happens when you measure an observable Q on a system in a general state ψ, and then measure it again immediately?
>
> > [!success]- Mark scheme
> > You get one of the eigenvalues qₙ of Q̂ [1]. The state jumps to the matching eigenfunction φₙ, generally different from ψ [1]. An immediate repeat gives qₙ with certainty [1].

> [!question] Q12 · 2 marks
> Why does the momentum operator have −iħ rather than +iħ?
>
> > [!success]- Mark scheme
> > −iħ d/dx $e^{ikx}$ = ħk $e^{ikx}$ [1], so $e^{ikx}$ has momentum +ħk, matching de Broglie and the right-moving wave [1].

> [!question] Q13 · 2 marks
> ψ = √2 $e^{-x}$ for x ≥ 0 (zero otherwise). Find the probability that the particle is between x = 0 and x = 1.
>
> > [!success]- Mark scheme
> > P = ∫₀¹ $2e^{-2x}$dx = 1 − $e^{-2}$ [1] = 0.865 [1].

> [!question] Q14 · 17 marks · QP ICA 2022 Q1
> (a)(i) Write P̂, P̂² and Ĥ for a particle in constant V₀. (ii) Is φ = $Ae^{ikx}$ − $Be^{-ikx}$ an eigenfunction of each? (iii) For A = 8 + 6i, B = 4 + 3i, k = 1, find |φ|². (b)(i) Verify ψ₁ = $Ae^{-m\omega x²/2\hbar }$ and ψ₂ = $Bxe^{-m\omega x²/2\hbar }$ solve the oscillator TISE and find their energies. (ii) Normalise them. (iii) If V → ∞ for x < 0, which survive?
>
> > [!success]- Mark scheme
> > (a)(i) P̂ = −iħ d/dx, P̂² = −ħ² d²/dx², Ĥ = −(ħ²/2m) d²/dx² + V₀ [3]. (ii) P̂: no (the two terms get opposite signs); P̂²: yes, ħ²k²; Ĥ: yes, ħ²k²/2m + V₀ [3]. (iii) A = 2B, so φ = B($2e^{ix}$ − $e^{-ix}$); |φ|² = 25(5 − 4 cos 2x), oscillating between 25 and 225 [4]. (b)(i) With β = mω/ħ: E₁ = ħω/2, E₂ = 3ħω/2 [4]. (ii) A = (β/π)${}^{1/4}$; B = (4β³/π)${}^{1/4}$ [3]. (iii) ψ must vanish at x = 0, so only the odd ψ₂ survives (renormalised by √2) [3] (my answers).

## True or false?
- |Ψ|² is a probability density, not a probability. → **True**. Multiply by dx (or integrate) to get a probability.
- If Ψ solves the TDSE then 2Ψ does not. → **False**. The TDSE is linear; any multiple solves it.
- dψ/dx can be discontinuous where the potential has an infinite step. → **True**. E.g. the walls of an infinite well.
- $e^{x}$ is an acceptable wave function on the whole real line. → **False**. It isn't square-integrable.
- Hermitian operators have real eigenvalues. → **True**. Proved by setting f = g = φₘ.
- d/dx is Hermitian. → **False**. Integration by parts gives a minus sign; −iħ d/dx is Hermitian.
- If Ô is Hermitian then Ô² is Hermitian. → **True**. Apply the condition twice.
- Q̂f = f + 2 is a linear operator. → **False**. The constant breaks linearity.
- Immediately repeating a measurement gives the same result. → **True**. The system is already in that eigenstate.
- The eigenfunctions of position are Dirac delta functions. → **True**. xδ(x − x₀) = x₀δ(x − x₀).
- The momentum operator is +iħ d/dx. → **False**. It is −iħ d/dx so that $e^{ikx}$ has p = +ħk.
- The TISE is an eigenvalue equation for the Hamiltonian. → **True**. Ĥφ = Eφ.
- Linearity of operators is needed so superpositions are valid states. → **True**. E.g. $Ae^{ikx}$ + $Be^{-ikx}$.
- The wave function after a measurement is always the same as before. → **False**. It becomes the eigenfunction of the result.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
