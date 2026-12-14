---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
tags: ["phys/QP", "phys/QP/S04"]
module: "QP"
lecture: 4
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S04"]]})
```
> [!tabs]
> [[QP S04 - One-Dimensional Time-Independent Problems|Notes]] [[QP S04 Slides|Slides]] [[QP S04 Definitions|Defs]] [[QP S04 Equations|Eqns]] [[QP S04 Derivations|Derivs]] [[QP S04 Flashcards|Cards]] **Questions** [[QP S03 Questions|◀ S03]] [[QP S05 Questions|S05 ▶]]

# S04 · Questions

> [!lede]
> 18 exam-style questions and 17 true/false checks for One-Dimensional Time-Independent Problems. Practise them interactively in the [[QP Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 4, "page": "qs"})
```
> [!question] Q1 · 3 marks · QP Section 4 Ex 4.1
> Model an electron in an atom as an infinite well with a = 1 Å (Eₙ = ħ²π²n²/8ma²). Find E₂ − E₁ and the photon wavelength.
>
> > [!success]- Mark scheme
> > Eₙ = (1.05 × 10⁻³⁴)²π²n²/(8 × 9.1 × 10⁻³¹ × 10⁻²⁰) = 1.5 × 10⁻¹⁸n² J [1]. E₂ − E₁ = 4.5 × 10⁻¹⁸ J ≈ 28 eV [1]. λ = hc/ΔE ≈ 44 nm, the right order for atomic transitions [1].

> [!question] Q2 · 3 marks · QP Section 4 Ex 4.2
> Find the flux for ψ = $Ae^{ikx}$ and interpret it.
>
> > [!success]- Mark scheme
> > ψ' = ikψ, ψ*' = −ikψ* [1]. Γ = −(iħ/2m)(2ik|ψ|²) = |A|²ħk/m [1]. ħk/m is the velocity and |A|² the particles per unit length, so it describes a beam [1].

> [!question] Q3 · 14 marks · QP PS Week 3 Q1
> A particle is in an infinite well from x = 0 to 2a. (a) Write both forms of the general solution inside. (b) What is ψ outside? (c) Apply the boundary conditions to find Eₙ. (d) Find normalised ψₙ. (e) Find |ψₙ|². (f) Redo with the other form; what differs? (g) Compare with the well from −a to a.
>
> > [!success]- Mark scheme
> > (a) A cos kx + B sin kx, or $Ae^{ikx}$ + $Be^{-ikx}$ [2]. (b) Zero, since V is infinite [1]. (c) ψ(0) = 0 ⇒ A = 0; ψ(2a) = 0 ⇒ k = nπ/2a; Eₙ = ħ²π²n²/8ma², n = 1, 2, 3… [3]. (d) B = 1/√a: ψₙ = (1/√a) sin(nπx/2a) [3]. (e) |ψₙ|² = (1/a) sin²(nπx/2a) [1]. (f) The exponential form gives B = −A and ψ = 2iA sin kx: same energies and |ψ|², the wave function differs only by a phase factor i [2]. (g) Same shapes shifted by a; in the symmetric well odd n look like cosines because the origin is at the centre [2].

> [!question] Q4 · 3 marks · QP PS Week 3 Q2
> Show that the ground state of a well of width 2a satisfies the uncertainty principle.
>
> > [!success]- Mark scheme
> > Δx ~ 2a [1]. k = π/2a and the particle could move either way, so Δp ~ 2ħk = ħπ/a [1]. ΔxΔp ~ 2πħ ≥ ħ/2 ✓ [1].

> [!question] Q5 · 10 marks · QP PS Week 3 Q3
> A finite well |x| ≤ a has V₀ = π²ħ²/(16ma²); the ground state inside is A cos kx with k = π/4a. (a) Find E in terms of V₀. (b) Find κ and show κ = π/4a. (c) Relate C and D (outside amplitudes) to A. (d) Estimate the probability of being outside the well.
>
> > [!success]- Mark scheme
> > (a) E = ħ²k²/2m = ħ²π²/(32ma²) = V₀/2 [2]. (b) κ = √(2m(V₀ − E))/ħ = √(mV₀)/ħ = π/4a [2]. (c) Continuity at ±a: $Ce^{-\kappa a}$ = A cos ka, so C = D = $Ae^{\pi /4}$cos(π/4) = $Ae^{\pi /4}$/√2 [3]. (d) Inside ∫A²cos² = A²a(1 + 2/π); outside $2C²e^{-2\kappa a}$/(2κ) = A²(2a/π). Fraction ≈ (2/π)/(1 + 4/π) ≈ 0.28; a rough sketch estimate of ~0.2–0.3 is fine [3].

> [!question] Q6 · 8 marks · QP PS Week 4 Q1
> A beam (V = 0 in regions I and III) meets a well of depth −V₁ (region II), then a step up to V₂ (region IV). For 0 < E < V₂, write ψ in all four regions, explain the boundary conditions, and list the matching conditions.
>
> > [!success]- Mark scheme
> > $\psi _{I}$ = $e^{ik_{I}x}$ + $Be^{-ik_{I}x}$, $\psi _{\text{II}}$ = $Ce^{ik_{\text{II}}x}$ + $De^{-ik_{\text{II}}x}$, $\psi _{\text{III}}$ = $Fe^{ik_{I}x}$ + $Ge^{-ik_{I}x}$, $\psi _{\text{IV}}$ = $He^{-\kappa x}$; $k_{I}$ = √(2mE)/ħ, $k_{\text{II}}$ = √(2m(E + V₁))/ħ, κ = √(2m(V₂ − E))/ħ [4]. Incoming amplitude 1 (one particle per length); $e^{\kappa x}$ dropped as it diverges [2]. Match ψ and ψ' at each of the three boundaries: six equations for B, C, D, F, G, H [2].

> [!question] Q7 · 14 marks · QP PS Week 4 Q2
> A beam with E > 0 meets a step down to −V₀ at x = 0. Find B and C, the fluxes, R and T, check R + T = 1, find the large-E limits, and evaluate T at E = V₀/3 and for V₀ = 0. (Show T = 2√(E(E + V₀))/(E + √(E(E + V₀)) + V₀/2).)
>
> > [!success]- Mark scheme
> > $\psi _{I}$ = $e^{ikx}$ + $Be^{-ikx}$, $\psi _{\text{II}}$ = $Ce^{ik_{\text{II}}x}$, $k_{\text{II}}$ = √(2m(E + V₀))/ħ; no wave returns from the right [2]. Matching: C = 2k/(k + $k_{\text{II}}$), B = (k − $k_{\text{II}}$)/(k + $k_{\text{II}}$) [2]. Fluxes ħk/m, −|B|²ħk/m, |C|$²\hbar k_{\text{II}}$/m [2]. R = (k − $k_{\text{II}}$)²/(k + $k_{\text{II}}$)², T = $4kk_{\text{II}}$/(k + $k_{\text{II}}$)², summing to 1 [3]. Large E: $k_{\text{II}}$ → k, so T → 1, R → 0 [1]. Substituting k ∝ √E gives the T formula [2]. E = V₀/3: T = (4/3)/(3/2) = 0.89 [1]. V₀ = 0: T = 1 [1].

> [!question] Q8 · 5 marks · QP PS Week 4 Q3
> For a barrier with E > V₀, B = (1 + 4E(E − V₀)/(V₀² sin²k'a))${}^{-1/2}$ and F = (1 + V₀² sin²k'a/(4E(E − V₀)))${}^{-1/2}$. (a) Show flux is conserved. (b) Show T = 1 when the barrier holds a whole number of half-wavelengths.
>
> > [!success]- Mark scheme
> > (a) Need |B|² + |F|² = 1 [1]. With α = 4E(E − V₀), β = V₀²sin²k'a: |B|² = β/(α + β), |F|² = α/(α + β), which sum to 1 [2]. (b) T = 1 needs sin k'a = 0, k'a = nπ, so a = nλ/2 [2].

> [!question] Q9 · 6 marks
> Set up the finite square well problem and show the even states satisfy k tan ka = κ.
>
> > [!success]- Mark scheme
> > Inside A cos kx + B sin kx; outside $Ce^{\kappa x}$ (x < −a), $Ge^{-\kappa x}$ (x > a), dropping growing terms [2]. Matching ψ and ψ' at ±a gives four equations [1]. Even states: B = 0, C = G. Then A cos ka = $Ge^{-\kappa a}$ and kA sin ka = $\kappa Ge^{-\kappa a}$ [2]; dividing gives k tan ka = κ [1].

> [!question] Q10 · 4 marks
> Compare the finite and infinite square wells.
>
> > [!success]- Mark scheme
> > Finite-well ψ leaks into the walls, so there's probability outside [1]. Its energies are lower (longer effective wavelength), most for the top states [1]. It has only finitely many bound states, depending on depth and width [1]. Both have alternating even and odd states [1].

> [!question] Q11 · 4 marks
> Explain how the scanning tunnelling microscope works and why it can resolve atoms.
>
> > [!success]- Mark scheme
> > A sharp tip sits a few Å from the surface with a bias voltage; classically the work-function barrier blocks current [1]. Electrons tunnel, with T ∝ $e^{-2\kappa d}$ [1]. The exponential makes the current extremely sensitive to the gap d [1], so scanning while recording the current (or holding it constant) maps individual atoms [1].

> [!question] Q12 · 3 marks
> Electrons with E = 1 eV meet a 5 eV barrier 0.5 nm wide. Estimate T.
>
> > [!success]- Mark scheme
> > κ = √(2 × 9.11 × 10⁻³¹ × 4 × 1.602 × 10⁻¹⁹)/1.055 × 10⁻³⁴ = 1.02 × 10¹⁰ m⁻¹ [1]. 2κa = 10.2 [1]. T ≈ 16(1)(4)/25 × $e^{-10.2}$ = 2.56 × 3.7 × 10⁻⁵ ≈ 9.5 × 10⁻⁵ [1].

> [!question] Q13 · 3 marks
> Why must the oscillator power series terminate, and what does it give?
>
> > [!success]- Mark scheme
> > An infinite series behaves like $e^{y²}$ for large y, overwhelming $e^{-y²/2}$ so ψ can't be normalised [1]. Termination at order n needs α = 2n + 1 [1], i.e. Eₙ = (n + ½)ħω₀: equally spaced with zero-point energy ħω₀/2 [1].

> [!question] Q14 · 3 marks
> For a step with E < V₀, is anything transmitted? Does the particle enter the step?
>
> > [!success]- Mark scheme
> > T = 0 and R = 1, since the wave in region II is real (no flux) [1]. But ψ decays as $e^{-\kappa x}$, so there is a finite probability of finding the particle a distance ~1/κ inside [1]; it is still eventually reflected [1].

> [!question] Q15 · 6 marks · QP Exam 2023 Q2
> (a) Explain quantum tunnelling between regions separated by a barrier. (b) Give a physical process that needs tunnelling and explain why.
>
> > [!success]- Mark scheme
> > (a) Inside a barrier with V > E the wave function decays as $e^{-\kappa x}$ rather than vanishing; if the barrier is thin, some amplitude remains on the far side, so the particle can be found there with T ≈ $e^{-2\kappa a}$, though classically forbidden [3]. (b) Alpha decay: the α particle's energy is below the Coulomb barrier around the nucleus, so it can only escape by tunnelling (also the STM, or fusion in stars) [3].

> [!question] Q16 · 22 marks · QP Exam 2023 Q7
> A particle is in an infinite well from −a to a. (a) Write the TISE inside and show ψ = A cos kx + B sin kx. (b) What does the symmetry of V imply for |ψ|² and ψ? (c) Apply the boundary conditions and find the energies. (d) Give ⟨x⟩ and ⟨p⟩ without calculation, then find ⟨x²⟩ and ⟨p²⟩ for ψ₁ = (1/√a) cos(πx/2a) and check the uncertainty principle. (e) A perturbation ΔV = −v for −a < x < 0 and +v for 0 < x < a is added. Find the first-order shifts of the two lowest states and comment on the rest.
>
> > [!success]- Mark scheme
> > (a) −(ħ²/2m)ψ'' = Eψ, so ψ'' = −k²ψ with k = √(2mE)/ħ, solved by A cos kx + B sin kx [3]. (b) V even ⇒ |ψ|² even ⇒ ψ is purely even or purely odd, so A = 0 or B = 0 [3]. (c) ψ(±a) = 0: cos ka = 0 (ka = nπ/2, n odd) or sin ka = 0 (ka = nπ/2, n even); E = ħ²k²/2m = ħ²π²n²/(8ma²) for width 2a (compare this with the formula printed in the paper) [4]. (d) ⟨x⟩ = 0 by symmetry, ⟨p⟩ = 0 for a real bound state [1]; ⟨x²⟩ = (a²/3π²)(π² − 6) [2]; ⟨p²⟩ = ħ²π²/(4a²) [1]; ΔxΔp = (π²/6 − 1)${}^{1/2}$ħ ≈ 0.57ħ ≥ ħ/2 ✓ [1]. (e) ΔV is odd and every |ψₙ|² is even, so ⟨ψₙ|ΔV|ψₙ⟩ = 0: no first-order shift for any state [5].

> [!question] Q17 · 30 marks · QP Exam 2026 Q5
> (a) Separate the TDSE with Ψ = ψT; interpret E and find T. (b) Show ψ₀ = $e^{-m\omega ₀x²/2\hbar }$ and ψ₁ = $xe^{-m\omega ₀x²/2\hbar }$ solve the oscillator TISE and find E. (c) For ψ(x, 0) = ψ₀ + ψ₁, find ψ(x, t) and |ψ|², and find Δω. (d) Sketch the parts and comment on symmetry. (e) Explain why ⟨x⟩ = ⟨p⟩ = 0 in the ground state. (f) Find ⟨x²⟩, ⟨p²⟩ and ΔxΔp.
>
> > [!success]- Mark scheme
> > (a) TISE and iħT' = ET; E is the energy; T = $e^{-iEt/\hbar }$ [7]. (b) With β = mω₀/ħ: ψ₀'' = (β²x² − β)ψ₀ gives E₀ = ħω₀/2; ψ₁'' = (β²x² − 3β)ψ₁ gives E₁ = 3ħω₀/2 [5]. (c) ψ(x, t) = $\psi ₀e^{-i\omega ₀t/2}$ + $\psi ₁e^{-3i\omega ₀t/2}$; |ψ|² = ψ₀² + ψ₁² + 2ψ₀ψ₁ cos(ω₀t), so Δω = ω₀ [4]. (d) The constant part is even (like V); the oscillating part 2ψ₀ψ₁ is odd, so the probability sloshes from side to side, flipping sign at t = π/ω₀ [6]. (e) |ψ₀|² is even, so ⟨x⟩ = 0; ψ₀ is real, so ⟨p⟩ = 0 (no net flow) [2]. (f) ⟨x²⟩ = ħ/(2mω₀), ⟨p²⟩ = mω₀ħ/2, so ΔxΔp = ħ/2, the minimum allowed (the Gaussian is a minimum-uncertainty state) [6].

> [!question] Q18 · 20 marks · QP Exam 2022 Q1
> A finite well |x| ≤ a has V₀ = 9π²ħ²/(16ma²) outside. The first excited state inside is A sin kx with k = 3π/4a. (a) Find E in terms of V₀. (b) Give the outside solutions and explain why only $Ce^{\kappa x}$ (x < −a) and $Ge^{-\kappa x}$ (x > a) survive. (c) Find κ in terms of V₀, then a. (d) Show C = −G = −$Ae^{3\pi /4}$/√2 (up to sign convention). (e) Normalise to find |A|². (f) If V₀ → ∞ suddenly, write ψ = Σaₙφₙ for the infinite well and give aₙ, using symmetry.
>
> > [!success]- Mark scheme
> > (a) −(ħ²/2m)ψ'' = Eψ gives E = ħ²k²/2m = 9π²ħ²/(32ma²) = V₀/2 [2]. (b) $Ce^{\kappa x}$ + $De^{-\kappa x}$ on each side; the growing exponential isn't normalisable, so D = 0 on the left and the $e^{\kappa x}$ term is 0 on the right [2]. (c) κ = √(2m(V₀ − E))/ħ = √(mV₀)/ħ = 3π/4a [3]. (d) Continuity at x = ±a: |C| = |G| = A sin(3π/4)$e^{\kappa a}$ = $Ae^{3\pi /4}$/√2, with C = −G as the state is odd [3]. (e) ∫|ψ|² = 1: inside A²a(1 + 2/3π), outside 2(A²/2)/(2κ) = A²(2a/3π), so |A|² = 1/[a(1 + 4/3π)] [4]. (f) ψ is odd, so only the odd (sine, even-n) eigenfunctions appear: aₙ = 0 for odd n, aₙ = (A/√a)$\int _{-a}^{a}$ sin(nπx/2a) sin(3πx/4a) dx for even n [6].

## True or false?
- In the infinite square well E ∝ n². → **True**. Eₙ = ħ²π²n²/8ma².
- The infinite well's ground state has n = 0. → **False**. n = 0 would give ψ = 0 everywhere.
- ψ' can be discontinuous at the walls of an infinite well. → **True**. V is infinite there.
- Finite-well energies are lower than infinite-well ones of the same width. → **True**. The wave leaks out, so the effective wavelength is longer.
- A finite square well has infinitely many bound states. → **False**. The number is finite, set by depth and width.
- A 1D finite square well always has at least one bound state. → **True**. The even branch always crosses the circle.
- A real wave function carries a nonzero probability flux. → **False**. Γ vanishes if Ψ is real.
- The flux of $Ae^{ikx}$ is |A|²ħk/m. → **True**. Density × velocity.
- For a step with E > V₀ there is no reflection. → **False**. R = (k − $k_{\text{II}}$)²/(k + $k_{\text{II}}$)² ≠ 0.
- Particles reflect from a downward step as well as an upward one. → **True**. Any change in k causes reflection.
- For E < V₀ at a step, T = 0 but ψ penetrates the step. → **True**. It decays as $e^{-\kappa x}$.
- Tunnelling probability falls roughly as $e^{-2\kappa a}$. → **True**. Exponential in barrier width.
- Making a barrier wider increases tunnelling. → **False**. It decreases it exponentially.
- Above a barrier, T = 1 when k'a = nπ. → **True**. Whole number of half-wavelengths.
- Oscillator levels are equally spaced by ħω₀. → **True**. Eₙ = (n + ½)ħω₀.
- A quantum oscillator can have zero energy. → **False**. The minimum is ħω₀/2.
- Oscillator wave functions are Hermite polynomials times a Gaussian. → **True**. ψₙ = AₙHₙ(y)$e^{-y²/2}$.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
