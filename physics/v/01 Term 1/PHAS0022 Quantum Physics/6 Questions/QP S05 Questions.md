---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
tags: ["phys/QP", "phys/QP/S05"]
module: "QP"
lecture: 5
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S05"]]})
```
> [!tabs]
> [[QP S05 - Periodic Potentials and Band Structure|Notes]] [[QP S05 Slides|Slides]] [[QP S05 Definitions|Defs]] [[QP S05 Equations|Eqns]] [[QP S05 Derivations|Derivs]] [[QP S05 Flashcards|Cards]] **Questions** [[QP S04 Questions|◀ S04]] [[QP S06 Questions|S06 ▶]]

# S05 · Questions

> [!lede]
> 13 exam-style questions and 12 true/false checks for Periodic Potentials and Band Structure. Practise them interactively in the [[QP Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 5, "page": "qs"})
```
> [!question] Q1 · 4 marks · QP Section 5 Ex 5.1
> A 1 cm chain of sodium atoms (spacing 3.7 Å) gives one free electron per atom. How many levels are filled and what is $E_{F}$?
>
> > [!success]- Mark scheme
> > N = 0.01/3.7 × 10⁻¹⁰ = 2.7 × 10⁷ electrons [1]. Two per level: 1.35 × 10⁷ levels [1]. $E_{F}$ = (ħ²π²/2m)($n_{F}$/L)² = (ħ²π²/2m)(1.35 × 10⁷/0.01)² = 1.1 × 10⁻¹⁹ J ≈ 0.69 eV [2].

> [!question] Q2 · 6 marks · QP PS Week 5 Q1
> For V(x + a) = V(x): (a) state Bloch's theorem in words and as an equation; (b) apply periodic boundary conditions over Na to find the allowed k; (c) using ψ(x + a) = ψ(x)$e^{ika}$, describe how ψ changes from one cell to the next.
>
> > [!success]- Mark scheme
> > (a) Eigenfunctions are a plane wave $e^{ikx}$ times a function with the lattice period: ψ = u(x)$e^{ikx}$, u(x + a) = u(x); k is the crystal wave number [2]. (b) ψ(x + Na) = ψ(x) ⇒ $e^{ikNa}$ = 1 ⇒ k = 2πn/Na [2]. (c) Each cell's wave function is the previous one multiplied by the phase $e^{ika}$; |ψ|² is identical in each cell [2].

> [!question] Q3 · 6 marks · QP PS Week 5 Q2
> Show the finite-barrier Kronig–Penney equation reduces to (mV₀/ħ²α) sin αa + cos αa = cos ka as b → 0 with V₀ = hb fixed.
>
> > [!success]- Mark scheme
> > β = √(2m(V₀/b − E))/ħ ∝ 1/√b, so βb ∝ √b → 0 [1]; cosh βb → 1, giving cos αa [1]. Write the first term as (β²b/2α)(sinh βb/βb) sin αa − (αb/2)(sinh βb/βb) sin αa [1]. sinh βb/βb → 1 and the second piece → 0 [1]. β²b = 2mV₀/ħ² − 2mEb/ħ² → 2mV₀/ħ² [1]. So the first term → (mV₀/αħ²) sin αa [1].

> [!question] Q4 · 2 marks · QP PS Week 5 Q3b
> Find P = mV₀a/ħ² for a = 5 Å, barrier width b = 1 Å, height h = 5 eV (V₀ = bh).
>
> > [!success]- Mark scheme
> > V₀ = 10⁻¹⁰ × 5 × 1.6 × 10⁻¹⁹ = 8 × 10⁻²⁹ J m [1]. P = 9.11 × 10⁻³¹ × 8 × 10⁻²⁹ × 5 × 10⁻¹⁰/(1.05 × 10⁻³⁴)² ≈ 3.3 [1].

> [!question] Q5 · 4 marks
> Derive the jump in ψ' across a delta potential V₀δ(x).
>
> > [!success]- Mark scheme
> > Integrate the TISE over [−ε, ε] [1]. −(ħ²/2m)[ψ'(ε) − ψ'(−ε)] + V₀ψ(0) = E∫ψ dx [1]. The RHS → 0 as ε → 0 [1]. So ψ'(0⁺) − ψ'(0⁻) = (2mV₀/ħ²)ψ(0) [1].

> [!question] Q6 · 6 marks
> Set up the Kronig–Penney delta model: write ψ in cells I and II and the two matching conditions at x = a.
>
> > [!success]- Mark scheme
> > $\psi _{I}$ = $Ae^{i\alpha x}$ + $Be^{-i\alpha x}$, α = √(2mE)/ħ [1]. Bloch: $\psi _{\text{II}}$(x) = $\psi _{I}$(x − a)$e^{ika}$ [1]. Continuity: $Ae^{i\alpha a}$ + $Be^{-i\alpha a}$ = (A + B)$e^{ika}$ [2]. Slope jump: $\psi _{\text{II}}$'(a) − $\psi _{I}$'(a) = (2mV₀/ħ²)$\psi _{\text{II}}$(a) [1]. Non-trivial A, B need the 2 × 2 determinant to vanish, giving (mV₀/αħ²) sin αa + cos αa = cos ka [1].

> [!question] Q7 · 4 marks
> Explain how bands and gaps arise in the Kronig–Penney model.
>
> > [!success]- Mark scheme
> > The RHS cos ka must be between −1 and +1 [1]. The LHS depends on E and goes outside ±1 for some energy ranges [1]. Energies with |LHS| ≤ 1 form allowed bands; the rest are gaps with no states [1]. The gaps appear at k = nπ/a, the zone edges [1].

> [!question] Q8 · 4 marks
> Use band filling to explain the difference between a metal, a semiconductor and an insulator.
>
> > [!success]- Mark scheme
> > States in each band are filled two per k by Pauli [1]. Metal: the top band is partly filled, so there are empty states just above $E_{F}$ and it conducts [1]. Semiconductor: filled to the bottom of a modest gap, so conduction needs energy above the gap [1]. Insulator: same but with a large gap (≳ 3 eV) [1].

> [!question] Q9 · 2 marks
> Why doesn't the Fermi energy of a 1D free-electron metal depend on the sample length?
>
> > [!success]- Mark scheme
> > $E_{F}$ ∝ (N/L)² [1], and N/L is the electron density, fixed by the material, so it doesn't change as the sample grows [1].

> [!question] Q10 · 2 marks
> What are the limits of the Kronig–Penney result as V₀ → 0 and V₀ → ∞?
>
> > [!success]- Mark scheme
> > V₀ → 0: free particle, E = ħ²k²/2m [1]. V₀ → ∞: sin αa = 0, infinite-well levels n²π²ħ²/2ma² [1].

> [!question] Q11 · 8 marks · QP Exam 2023 Q3
> (a) State the boundary conditions on ψ and dψ/dx at a step in V, and the exception. (b) Write the TISE for V₀δ(x). (c) Integrate from −ε to ε to show ψ'(0⁺) − ψ'(0⁻) = (2mV₀/ħ²)ψ(0). (d) Give a system where this potential is a useful simplification.
>
> > [!success]- Mark scheme
> > (a) ψ is continuous everywhere; ψ' is continuous except where V has an infinite discontinuity (infinite walls, delta functions) [3]. (b) −(ħ²/2m)ψ'' + V₀δ(x)ψ = Eψ [1]. (c) Integrating: −(ħ²/2m)[ψ'(ε) − ψ'(−ε)] + V₀ψ(0) = E∫ψ → 0, giving the result [3]. (d) The Kronig–Penney model of a crystal lattice [1].

> [!question] Q12 · 10 marks · QP Exam 2026 Q2
> An electron is in an infinite well 0 ≤ x ≤ a, ψ = A cos kx + B sin kx inside. (a) State the boundary conditions and find A. (b) Show Eₙ = ħ²π²n²/(2ma²). (c) For a = 1 cm holding 2 × 10¹⁰ electrons, explain the Fermi energy and calculate it.
>
> > [!success]- Mark scheme
> > (a) ψ(0) = ψ(a) = 0 (ψ continuous, zero outside); ψ(0) = A = 0 [3]. (b) ψ(a) = B sin ka = 0 ⇒ k = nπ/a; the TISE gives E = ħ²k²/2m = ħ²π²n²/(2ma²) [3]. (c) Fill levels two at a time (spin) from the bottom; the highest filled level $n_{F}$ = N/2 = 10¹⁰ has the Fermi energy [2]. $E_{F}$ = ħ²π²(10¹⁰)²/(2 × 9.11 × 10⁻³¹ × 10⁻⁴) ≈ 6.0 × 10⁻¹⁴ J ≈ 0.38 MeV (a very high density for 1 cm) [2].

> [!question] Q13 · 20 marks · QP Exam 2022 Q3
> A free particle (E > 0) is between x = 0 and L, ψ a mix of $e^{\pm i\alpha x}$, α = √(2mE)/ħ. (a) Find allowed α and E for (i) fixed (infinite wall) and (ii) periodic boundary conditions. (b) Contrast the two models and explain the difference in α. (c) Delta barriers V₀Σδ(x − na) are added; with ψ = A sin αx + B cos αx in 0 < x < a and Bloch's theorem for −a < x < 0, show (i) A sin αa = B($e^{ika}$ − cos αa) and (ii) αA − $e^{-ika}$α(A cos αa − B sin αa) = (2mV₀/ħ²)B. (d) At the top of a band, αa = ka = mπ; show ψ = A sin(mπx/a). (e) How does the probability density change across a gap?
>
> > [!success]- Mark scheme
> > (a)(i) ψ(0) = ψ(L) = 0: α = nπ/L, E = ħ²π²n²/(2mL²) [2]. (ii) ψ(x + L) = ψ(x): α = 2nπ/L, E = 2ħ²π²n²/(mL²) [2]. (b) Fixed walls give standing waves; periodic conditions give travelling waves (both ±α allowed), so the spacing doubles [4]. (c) Continuity of ψ at 0 gives (i); the slope jump ψ'(0⁺) − ψ'(0⁻) = (2mV₀/ħ²)ψ(0) gives (ii) [5]. (d) With αa = ka = mπ, (i) holds trivially and (ii) forces B = 0, so ψ = A sin(mπx/a) [6]. (e) At the top of a band ψ has nodes at the barriers (it doesn't feel them); just above the gap the density piles up on the barriers instead, which costs energy: that difference is the gap [1].

## True or false?
- Bloch functions are a plane wave times a function with the lattice period. → **True**. ψ = u(x)$e^{ikx}$.
- In a Bloch state |ψ|² differs from cell to cell. → **False**. Cells differ only by the phase $e^{ika}$.
- Periodic boundary conditions give k = 2πn/Na. → **True**. From $e^{ikNa}$ = 1.
- Band gaps open at k = nπ/a. → **True**. The zone edges.
- The exact shape of the barriers is what creates band gaps. → **False**. Periodicity alone produces bands and gaps.
- As V₀ → ∞ the Kronig–Penney levels become infinite-well levels. → **True**. sin αa = 0.
- Across a delta-function potential ψ is continuous but ψ' jumps. → **True**. Δψ' = (2mV₀/ħ²)ψ(0).
- Each free-electron level can hold any number of electrons. → **False**. Pauli allows two (spin up and down).
- The 1D Fermi energy depends on N/L, not on L alone. → **True**. $E_{F}$ ∝ (N/L)².
- A metal has a partly filled band. → **True**. So there are empty states just above $E_{F}$.
- Diamond is a metal. → **False**. It is an insulator with a large gap.
- The independent electron approximation ignores electron–electron interactions. → **True**. Each electron feels only the ions.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
