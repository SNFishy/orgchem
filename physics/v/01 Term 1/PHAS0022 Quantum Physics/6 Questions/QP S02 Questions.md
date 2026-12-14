---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
tags: ["phys/QP", "phys/QP/S02"]
module: "QP"
lecture: 2
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S02"]]})
```
> [!tabs]
> [[QP S02 - Steps towards Wave Mechanics|Notes]] [[QP S02 Slides|Slides]] [[QP S02 Definitions|Defs]] [[QP S02 Equations|Eqns]] [[QP S02 Derivations|Derivs]] [[QP S02 Flashcards|Cards]] **Questions** [[QP S01 Questions|◀ S01]] [[QP S03 Questions|S03 ▶]]

# S02 · Questions

> [!lede]
> 9 exam-style questions and 11 true/false checks for Steps towards Wave Mechanics. Practise them interactively in the [[QP Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 2, "page": "qs"})
```
> [!question] Q1 · 3 marks · QP Section 2 Ex 2.1
> Show that A = A₀cos(kx − ωt) solves the classical wave equation ∂²A/∂x² = (1/v²)∂²A/∂t².
>
> > [!success]- Mark scheme
> > ∂²A/∂x² = −k²A [1]; ∂²A/∂t² = −ω²A, so the RHS is −(ω²/v²)A [1]. They match if k = ω/v, which is true since ω/v = 2πf/(fλ) = 2π/λ = k [1].

> [!question] Q2 · 4 marks · QP Section 2 Ex 2.2
> Solve the TISE in a region of constant potential V₀ with E > V₀.
>
> > [!success]- Mark scheme
> > −(ħ²/2m)ψ'' = (E − V₀)ψ [1]. Try ψ = $e^{\alpha x}$: −ħ²α²/2m = E − V₀ [1]. The RHS is positive, so α is imaginary, α = ±ik [1], with ħ²k²/2m = E − V₀, i.e. k = √(2m(E − V₀))/ħ; ψ = $Ae^{ikx}$ + $Be^{-ikx}$ [1].

> [!question] Q3 · 3 marks · QP Section 2 Ex 2.4
> Show that ψ = A cos kx + B sin kx solves the TISE for V = V₀ < E.
>
> > [!success]- Mark scheme
> > ψ'' = −k²(A cos kx + B sin kx) = −k²ψ [1]. So −(ħ²/2m)ψ'' = (ħ²k²/2m)ψ [1], which equals (E − V₀)ψ when ħ²k²/2m = E − V₀ [1].

> [!question] Q4 · 3 marks · QP PS Week 2 Q2
> Show ψ = $Ae^{ikx}$ + $Be^{-ikx}$ can be written as C cos kx + D sin kx, giving C and D.
>
> > [!success]- Mark scheme
> > Use Euler: A(cos kx + i sin kx) + B(cos kx − i sin kx) [1] = (A + B)cos kx + i(A − B)sin kx [1]. So C = A + B, D = i(A − B) [1].

> [!question] Q5 · 4 marks
> Explain why the classical wave equation can't describe a matter wave, and what change fixes it.
>
> > [!success]- Mark scheme
> > Plane waves in ∂²A/∂x² = v⁻²∂²A/∂t² need ω = vk [1], so E = ħω = pv, linear in p like a photon [1]. A slow particle needs E = p²/2m, i.e. ω ∝ k² [1]. Using one time derivative with two space derivatives gives that, leading to the TDSE [1].

> [!question] Q6 · 6 marks
> Starting from the TDSE with V = V(x), use separation of variables to find the TISE and the time dependence of the wave function.
>
> > [!success]- Mark scheme
> > Ψ = ψ(x)T(t) [1]. Substituting and dividing by ψT: (iħ/T)dT/dt = −(ħ²/2mψ)ψ'' + V [2]. The sides depend on different variables, so both equal a constant E [1]. dT/dt = −iET/ħ ⇒ T = $e^{-iEt/\hbar }$ [1]. The x equation is −(ħ²/2m)ψ'' + Vψ = Eψ [1].

> [!question] Q7 · 2 marks
> What direction and momentum do $e^{+ikx}$ and $e^{-ikx}$ represent?
>
> > [!success]- Mark scheme
> > $e^{+ikx}$: a particle moving in +x with momentum +ħk [1]. $e^{-ikx}$: moving in −x with momentum −ħk [1].

> [!question] Q8 · 2 marks
> Why must the wave function in quantum mechanics be complex, unlike a classical wave?
>
> > [!success]- Mark scheme
> > The TDSE contains i explicitly [1], so its solutions are in general complex; for classical waves the complex form is only a bookkeeping trick for the phase [1].

> [!question] Q9 · 2 marks
> An electron (m = 9.11 × 10⁻³¹ kg) has E = 5.0 eV in a region where V₀ = 3.0 eV. Find k and λ.
>
> > [!success]- Mark scheme
> > k = √(2m(E − V₀))/ħ = √(2 × 9.11 × 10⁻³¹ × 2 × 1.602 × 10⁻¹⁹)/1.055 × 10⁻³⁴ = 7.2 × 10⁹ m⁻¹ [1]. λ = 2π/k = 0.87 nm [1].

## True or false?
- The TDSE is postulated, not derived. → **True**. It was motivated by de Broglie's relations and E = p²/2m.
- The classical wave equation gives E = p²/2m for matter waves. → **False**. It gives E = pv.
- The TDSE has one time derivative and two space derivatives. → **True**. That makes ω ∝ k².
- The TDSE only separates into the TISE when V doesn't depend on time. → **True**. Otherwise the x side would depend on t.
- The separation constant in the TISE is the momentum. → **False**. It is the energy E.
- A stationary state evolves as ψ(x)$e^{-iEt/\hbar }$. → **True**. From dT/dt = −iET/ħ.
- $e^{-ikx}$ describes a particle moving in −x. → **True**. Its momentum is −ħk.
- For E > V₀ the TISE solutions are real exponentials. → **False**. They oscillate: $e^{\pm ikx}$.
- $Ae^{ikx}$ + $Be^{-ikx}$ and C cos kx + D sin kx are the same general solution. → **True**. C = A + B, D = i(A − B).
- Wave functions are real; i is only a mathematical convenience. → **False**. The TDSE's i makes them genuinely complex.
- $e^{ikx}$ and $e^{-ikx}$ with the same k are degenerate. → **True**. Same energy ħ²k²/2m + V₀.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
