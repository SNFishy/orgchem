---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
tags: ["phys/QP", "phys/QP/S06"]
module: "QP"
lecture: 6
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S06"]]})
```
> [!tabs]
> [[QP S06 - Postulates of QM (Part II)|Notes]] [[QP S06 Slides|Slides]] [[QP S06 Definitions|Defs]] [[QP S06 Equations|Eqns]] [[QP S06 Derivations|Derivs]] [[QP S06 Flashcards|Cards]] **Questions** [[QP S05 Questions|◀ S05]] [[QP S07 Questions|S07 ▶]]

# S06 · Questions

> [!lede]
> 14 exam-style questions and 11 true/false checks for Postulates of QM (Part II). Practise them interactively in the [[QP Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 6, "page": "qs"})
```
> [!question] Q1 · 4 marks · QP PS Week 6 Q1a
> An infinite well 0 ≤ x ≤ L (φₙ = √(2/L) sin(nπx/L)) is perturbed by Ĥ' = V₀ sin(πx/L). Find the first-order shift of the ground state.
>
> > [!success]- Mark scheme
> > E₁⁽¹⁾ = (2V₀/L)$\int ₀^{L}$ sin³(πx/L) dx [1]. Let θ = πx/L: (2V₀/π)$\int ₀^{\pi }$ sin³θ dθ [1]. $\int ₀^{\pi }$ sin³θ dθ = 4/3 [1]. E₁⁽¹⁾ = 8V₀/(3π) [1].

> [!question] Q2 · 3 marks · QP PS Week 6 Q1b
> The same well is perturbed by Ĥ' = Lω₀δ(x − L/2). Find the first-order shift of every level.
>
> > [!success]- Mark scheme
> > Eₙ⁽¹⁾ = ∫(2/L) sin²(nπx/L) Lω₀δ(x − L/2) dx [1] = 2ω₀ sin²(nπ/2) [1]: 2ω₀ for odd n, 0 for even n (they have a node at the centre) [1].

> [!question] Q3 · 6 marks · QP PS Week 6 Q2
> In the well |x| ≤ a, ψ = (√15/$4a^{5/2}$)(a² − x²). Show aₙ = (8√15/n³π³) sin(nπ/2) and evaluate a₁.
>
> > [!success]- Mark scheme
> > ψ is even, so even-n (sine) coefficients vanish [1]. For odd n: aₙ = (√15/4a³)∫(a² − x²)cos(nπx/2a) dx [1]. The a² part gives (4a³/nπ) sin(nπ/2) [1]; the x² part (parts twice) gives (4a³/nπ − 32a³/n³π³) sin(nπ/2) [1]. Difference 32a³/(n³π³) sin(nπ/2), so aₙ = 8√15 sin(nπ/2)/(n³π³) [1]. a₁ = 8√15/π³ ≈ 0.9993: the state is almost exactly the ground state (|a₁|² ≈ 0.9986) [1].

> [!question] Q4 · 6 marks · QP PS Week 6 Q3
> A particle bounces between walls at 0 and L. Classically P(x) = 1/L. Find ⟨x⟩ and ⟨x²⟩ classically and for the quantum ground state √(2/L) sin(πx/L).
>
> > [!success]- Mark scheme
> > Classical: ⟨x⟩ = L/2 [1]; ⟨x²⟩ = L²/3 [1]. Quantum: |ψ|² = (2/L)sin²(πx/L) [1]; ⟨x⟩ = L/2 [1]; ⟨x²⟩ = L²/3 − L²/(2π²) [2].

> [!question] Q5 · 8 marks · QP PS Week 6 Q4
> For φₙ = √(2/a) sin(nπx/a) in 0 ≤ x ≤ a, find ⟨x⟩, ⟨x²⟩, ⟨p⟩, ⟨p²⟩, $\sigma _{x}$, $\sigma _{p}$, and check the uncertainty principle.
>
> > [!success]- Mark scheme
> > ⟨x⟩ = a/2 [1]; ⟨x²⟩ = a²(1/3 − 1/(2n²π²)) [2]; ⟨p⟩ = 0 [1]; ⟨p²⟩ = n²π²ħ²/a² [1]. $\sigma _{x}$ = a√(1/12 − 1/(2n²π²)), $\sigma _{p}$ = nπħ/a [1]. $\sigma _{x}$ $\sigma _{p}$ = (ħ/2)√(n²π²/3 − 2); for n = 1 this is 0.568ħ ≥ ħ/2 ✓ [2].

> [!question] Q6 · 10 marks · QP PS Week 6 Q5
> Show: [$\hat{L}_{x}$, X̂] = 0, [$\hat{L}_{x}$, $\hat{P}_{x}$] = 0, [$\hat{L}_{x}$, Ŷ] = iħẐ, [$\hat{L}_{x}$, $\hat{P}_{y}$] = $i\hbar \hat{P}_{z}$, [$\hat{L}_{x}$, P̂²] = 0.
>
> > [!success]- Mark scheme
> > $\hat{L}_{x}$ = Ŷ$\hat{P}_{z}$ − $\hat{Z}\hat{P}_{y}$ [1]. X̂ and $\hat{P}_{x}$ commute with every factor in $\hat{L}_{x}$, so both commutators are 0 [2]. [$\hat{L}_{x}$, Ŷ]: only $\hat{Z}\hat{P}_{y}$ fails to commute with Ŷ, giving −Ẑ[$\hat{P}_{y}$, Ŷ] = −Ẑ(−iħ) = iħẐ [2]. [$\hat{L}_{x}$, $\hat{P}_{y}$]: only Ŷ$\hat{P}_{z}$ fails, giving [Ŷ, $\hat{P}_{y}$]$\hat{P}_{z}$ = $i\hbar \hat{P}_{z}$ [2]. [$\hat{L}_{x}$, P̂²]: [$\hat{L}_{x}$, $\hat{P}_{x}$²] = 0, [$\hat{L}_{x}$, $\hat{P}_{y}$²] = $2i\hbar \hat{P}_{y}$ $\hat{P}_{z}$ and [$\hat{L}_{x}$, $\hat{P}_{z}$²] = −$2i\hbar \hat{P}_{z}$ $\hat{P}_{y}$, which cancel [3].

> [!question] Q7 · 6 marks · QP PS Week 6 Q6
> Q̂ has eigenfunctions φ₁, φ₂; R̂ has χ₁ = (φ₁ + 2φ₂)/√5, χ₂ = (2φ₁ − φ₂)/√5. (a) Check χ's are normalised. (b) R gives r₁; what are the probabilities of q₁ and q₂ next? (c) After measuring Q, R is measured again: probability of r₁?
>
> > [!success]- Mark scheme
> > (a) ∫|χ₁|² = 1/5 + 4/5 = 1, cross terms vanish by orthonormality; same for χ₂ [2]. (b) State is χ₁: P(q₁) = 1/5, P(q₂) = 4/5 [2]. (c) φ₁ = (χ₁ + 2χ₂)/√5 and φ₂ = (2χ₁ − χ₂)/√5, so P(r₁) = (1/5)(1/5) + (4/5)(4/5) = 17/25 [2].

> [!question] Q8 · 8 marks · QP PS Week 6 Q7
> Describe the five postulates of quantum mechanics in your own words, with the key equations.
>
> > [!success]- Mark scheme
> > P1: a wave function exists that contains all information [1]. P2: observables are linear Hermitian operators, Q̂φₙ = qₙφₙ; results are eigenvalues and the state collapses to φₙ [2]. P3: R̂ = r, P̂ = −iħ∇, other operators built classically [1]. P4: ψ = Σaₙφₙ, with P(qₙ) = |aₙ|², ⟨Q⟩ = Σ|aₙ|²qₙ [2]. P5: Ψ evolves by the TDSE, iħ∂Ψ/∂t = ĤΨ [2].

> [!question] Q9 · 3 marks
> What does it mean for two observables to be compatible, and what is the role of degeneracy?
>
> > [!success]- Mark scheme
> > Their operators commute, [Â, B̂] = 0 [1], so they share a set of eigenfunctions and both can have definite values at once; measuring one doesn't disturb the other [1]. If an eigenvalue is degenerate, a commuting operator's eigenfunctions need not be the same individual functions, only combinations within the degenerate set [1].

> [!question] Q10 · 3 marks
> Why are energy eigenstates called stationary states?
>
> > [!success]- Mark scheme
> > Ψ = φₙ$e^{-iEₙt/\hbar }$, so |Ψ|² = |φₙ|² is time-independent [1]. All expectation values are therefore constant [1]. A superposition of different energies does change in time, because the phases rotate at different rates [1].

> [!question] Q11 · 12 marks · QP PS Week 7 Q1
> In the well 0 ≤ x ≤ a (φₙ = √(2/a) sin(nπx/a)), Ψ(x, 0) = Ax for x ≤ a/2 and A(a − x) for a/2 < x ≤ a. (a) Sketch it. (b) Find A. (c) Find aₙ. (d) Write Ψ(x, t). (e) Find P(E₁). (f) Find ⟨E⟩.
>
> > [!success]- Mark scheme
> > (a) A triangle peaking at x = a/2 [1]. (b) $2A²\int ₀^{a/2}$x² dx = A²a³/12 = 1, so A = √(12/a³) [2]. (c) aₙ = ∫φₙΨ dx = (4√6/(n²π²)) sin(nπ/2): zero for even n [3]. (d) Ψ(x, t) = Σaₙφₙ(x)$e^{-iEₙt/\hbar }$, Eₙ = n²π²ħ²/(2ma²) [2]. (e) |a₁|² = 96/π⁴ ≈ 0.986 [2]. (f) ⟨E⟩ = Σ|aₙ|²Eₙ = (48ħ²/(π²ma²))$\Sigma _{\text{odd}}$1/n² = (48ħ²/(π²ma²))(π²/8) = 6ħ²/(ma²) [2].

> [!question] Q12 · 7 marks · QP Exam 2023 Q4
> Q̂ has orthonormal eigenfunctions φ₁, φ₂ and R̂ has χ₁ = (φ₁ − 3φ₂)/√10, χ₂ = (3φ₁ + φ₂)/√10. (a) Show χ₁, χ₂ are orthonormal. (b) Are Q and R compatible? (c) Q gives q₂; then R is measured. What is P(r₂)?
>
> > [!success]- Mark scheme
> > (a) ∫|χ₁|² = (1 + 9)/10 = 1, same for χ₂; ∫χ₁*χ₂ = (3 − 3)/10 = 0 [2]. (b) No: their eigenfunctions differ, so they don't commute [1]. (c) State φ₂ = (−3χ₁ + χ₂)/√10 [2], so P(r₂) = 1/10 [2].

> [!question] Q13 · 13 marks · QP Exam 2023 Q8
> (a) Write the TDSE, separate Ψ = ψT, interpret E and find T. (b) State the normalisation condition and show Ψ is normalised if ψ is. (c) For V = 0, show $Ae^{ikx}$ + $Be^{-ikx}$ solves the TISE, give E, explain "stationary", and show Γ = (ħk/m)(|A|² − |B|²). (d) Ψ₂(x, 0) = $e^{2ikx}$ + $e^{-ikx}$: find Ψ₂(x, t) and |Ψ₂|²; is it stationary?
>
> > [!success]- Mark scheme
> > (a) Separation gives iħ dT/dt = ET and the TISE; E is the energy; T = $e^{-iEt/\hbar }$ [5]. (b) ∫|Ψ|² dx = 1 (the particle is somewhere); |T|² = 1 so ∫|Ψ|² = ∫|ψ|² [2]. (c) ψ'' = −k²ψ so E = ħ²k²/2m [2]; |Ψ|² doesn't depend on t, hence stationary [1]; cross terms cancel in Γ, leaving (ħk/m)(|A|² − |B|²) [3]. (d) Each term picks up its own phase: Ψ₂ = $e^{i(2kx - E₂t/\hbar )}$ + $e^{-i(kx + E₁t/\hbar )}$ with E₂ = 4ħ²k²/2m, E₁ = ħ²k²/2m [2]; |Ψ₂|² = 2 + 2 cos(3kx − (E₂ − E₁)t/ħ), a travelling pattern, so not stationary [3].

> [!question] Q14 · 10 marks · QP Exam 2026 Q4
> Ĥ has eigenstates φ₁, φ₂ (E₁, E₂); Q̂ has χ₁, χ₂ (q₁, q₂), with φ₁ = (χ₁ + χ₂)/√2 and φ₂ = (χ₁ − χ₂)/√2. (a) Q gives q₂: what is the state? (b) Find the state at time t. (c) Q is measured again: outcomes and probabilities? (d) Show the system returns to χ₂ at t = 2πnħ/(E₁ − E₂).
>
> > [!success]- Mark scheme
> > (a) χ₂ = (φ₁ − φ₂)/√2 [1]. (b) Ψ(t) = ($\varphi ₁e^{-iE₁t/\hbar }$ − $\varphi ₂e^{-iE₂t/\hbar }$)/√2 [3]. (c) Rewrite in χ: Ψ = ½[χ₁($e^{-iE₁t/\hbar }$ − $e^{-iE₂t/\hbar }$) + χ₂($e^{-iE₁t/\hbar }$ + $e^{-iE₂t/\hbar }$)]. P(q₁) = sin²((E₁ − E₂)t/2ħ), P(q₂) = cos²((E₁ − E₂)t/2ħ) [4]. (d) P(q₂) = 1 when (E₁ − E₂)t/2ħ = nπ, i.e. t = 2πnħ/(E₁ − E₂) [2].

## True or false?
- Eigenfunctions of a Hermitian operator with different eigenvalues are orthogonal. → **True**. Proved from the Hermitian condition.
- |aₙ|² is the probability of measuring qₙ. → **True**. Postulate 4.
- The expectation value is the most likely single result. → **False**. It's the average over many measurements.
- [X̂, $\hat{P}_{x}$] = iħ. → **True**. Act on a test function.
- Position and momentum are compatible observables. → **False**. They don't commute.
- Commuting operators share a common set of eigenfunctions. → **True**. Unless degeneracy complicates the choice.
- Stationary states have time-independent probability densities. → **True**. The phase $e^{-iEt/\hbar }$ cancels in |Ψ|².
- A superposition of two energy eigenstates is stationary. → **False**. Its density oscillates at (E₂ − E₁)/ħ.
- First-order perturbation theory shifts Eₙ by ⟨φₙ|Ĥ'|φₙ⟩. → **True**. The perturbation averaged over the unperturbed state.
- A delta perturbation at the centre of a box doesn't shift even-n levels to first order. → **True**. They have a node there.
- Σ|aₙ|² can exceed 1 for a normalised state. → **False**. It equals 1.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
