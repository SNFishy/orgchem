---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
tags: ["phys/QP", "phys/QP/S01"]
module: "QP"
lecture: 1
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S01"]]})
```
> [!tabs]
> [[QP S01 - Recap of Key Concepts|Notes]] [[QP S01 Slides|Slides]] [[QP S01 Definitions|Defs]] [[QP S01 Equations|Eqns]] [[QP S01 Derivations|Derivs]] [[QP S01 Flashcards|Cards]] **Questions** [[QP S02 Questions|S02 ▶]]

# S01 · Questions

> [!lede]
> 15 exam-style questions and 14 true/false checks for Recap of Key Concepts. Practise them interactively in the [[QP Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 1, "page": "qs"})
```
> [!question] Q1 · 1 mark · QP Section 1 Ex 1.1
> Calculate the Compton wavelength of the electron ($m_{e}$ = 9.1 × 10⁻³¹ kg).
>
> > [!success]- Mark scheme
> > $\lambda _{C}$ = h/($m_{e}$c) = 6.626 × 10⁻³⁴/(9.1 × 10⁻³¹ × 3 × 10⁸) = 2.43 × 10⁻¹² m = 2.43 pm [1].

> [!question] Q2 · 2 marks · QP Section 1 Ex 1.2
> Find the de Broglie wavelength of an electron with 100 eV of kinetic energy.
>
> > [!success]- Mark scheme
> > λ = h/√($2mE_{K}$) [1] = 6.6 × 10⁻³⁴/√(2 × 9.1 × 10⁻³¹ × 100 × 1.6 × 10⁻¹⁹) = 1.2 × 10⁻¹⁰ m = 0.12 nm, about an atomic spacing [1].

> [!question] Q3 · 3 marks · QP Section 1 Ex 1.3
> Helium atoms at 83 K pass through a double slit with d = 8 μm and D = 63 cm. Estimate the fringe spacing ($m_{\text{He}}$ = 6.6 × 10⁻²⁷ kg).
>
> > [!success]- Mark scheme
> > $E_{K}$ = (3/2)$k_{B}$T, so p = √($3mk_{B}$T) [1]. λ = h/p = 6.626 × 10⁻³⁴/√(3 × 6.6 × 10⁻²⁷ × 1.381 × 10⁻²³ × 83) = 1.39 × 10⁻¹⁰ m [1]. Δy = Dλ/d = 0.63 × 1.39 × 10⁻¹⁰/8 × 10⁻⁶ ≈ 11 μm (measured: 8.4 ± 0.8 μm) [1].

> [!question] Q4 · 6 marks · QP PS Week 1 Q1
> Potassium lit by 300 nm light gives photoelectrons up to 2.1 eV; at 500 nm, up to 0.5 eV. (a) Deduce ħ. (b) Find the work function. (c) Above what wavelength does emission stop?
>
> > [!success]- Mark scheme
> > (a) E₁ − E₂ = ħ(ω₁ − ω₂) [1]; ω₁ = 2πc/λ₁ = 2π × 10¹⁵ rad s⁻¹, ω₂ = 1.2π × 10¹⁵ rad s⁻¹ [1]; ħ = (3.36 − 0.8) × 10⁻¹⁹/(0.8π × 10¹⁵) = 1.02 × 10⁻³⁴ J s [1]. (b) φ = ħω₁ − E₁ = 3.05 × 10⁻¹⁹ J = 1.9 eV [1]. (c) λ = 2πcħ/φ = 630 nm [2].

> [!question] Q5 · 6 marks · QP PS Week 1 Q2a
> Use conservation of energy and momentum to show that Compton scattering shifts the wavelength by Δλ = $\lambda _{C}$(1 − cos θ), $\lambda _{C}$ = h/mc.
>
> > [!success]- Mark scheme
> > Momentum: $p_{e}$² = p₀² + p₁² − 2p₀p₁ cos θ [1]. Energy: (p₀ − p₁)c + $m_{e}$c² = √($m_{e}$²c⁴ + $p_{e}$²c²) [1]; square: $p_{e}$² = (p₀ − p₁)² + $2m_{e}$c(p₀ − p₁) [1]. Equate: $m_{e}$c(p₀ − p₁) = p₀p₁(1 − cos θ) [1], so $m_{e}$c(1/p₁ − 1/p₀) = 1 − cos θ [1]. With p = h/λ: λ₁ − λ₀ = (h/$m_{e}$c)(1 − cos θ) [1].

> [!question] Q6 · 4 marks · QP PS Week 1 Q2b
> 0.07 nm X-rays hit graphite and the detector is at 90°. Two peaks appear. Find both and explain them ($m_{e}$ = 9.1 × 10⁻³¹ kg, $m_{C}$ = 2.0 × 10⁻²⁶ kg).
>
> > [!success]- Mark scheme
> > At 90°, Δλ = h/mc [1]. Free electron: Δλ = 2.43 pm, so a peak at ≈ 0.0724 nm [1]. Tightly bound electron: the whole atom recoils, Δλ = h/($m_{C}$c) = 1.1 × 10⁻¹⁶ m, so a peak at essentially 0.070 nm [1]; this is the "unshifted" peak [1].

> [!question] Q7 · 3 marks · QP PS Week 1 Q2c
> Show that a free electron can't absorb a photon.
>
> > [!success]- Mark scheme
> > Energy: E₀ + $m_{e}$c² = √($m_{e}$²c⁴ + $p_{e}$²c²); squaring, E₀² + $2E₀m_{e}$c² = $p_{e}$²c² [1]. Momentum: $p_{e}$ = p₀ = E₀/c [1]. So $2E₀m_{e}$c² = 0, forcing E₀ = 0, which is unphysical [1].

> [!question] Q8 · 3 marks · QP PS Week 1 Q3
> After a filament splits an electron beam moving along z, ψ(x, z) = ($e^{ikx}$ + $e^{-ikx}$)$e^{ik₀z}$. (a) What is the z-momentum? (b) Find |ψ|² and describe the pattern.
>
> > [!success]- Mark scheme
> > (a) The z part is a plane wave with wave number k₀, so $p_{z}$ = ħk₀ [1]. (b) |ψ|² = 2 + $e^{2ikx}$ + $e^{-2ikx}$ = 2(1 + cos 2kx) = 4 cos²(kx) [1]: evenly spaced bright and dark fringes across x, built up electron by electron [1].

> [!question] Q9 · 6 marks · QP PS Week 1 Q4
> Pellets of mass m fall a height H in vacuum. (a) Show the spread on the floor is about X = Δx + ($\Delta p_{x}$/m)√(2H/g). (b) Find the minimum spread. (c) Evaluate it for 1 μg pellets dropped 2 m.
>
> > [!success]- Mark scheme
> > (a) x = x₀ + vt, with fall time t = √(2H/g), so X = Δx + ($\Delta p_{x}$/m)t [2]. (b) Use $\Delta p_{x}$ ≥ ħ/(2Δx): X ≥ Δx + C/Δx with C = (ħ/2m)√(2H/g) [1]; dX/dΔx = 0 gives Δx = √C, so $X_{\text{min}}$ = 2√C = 2[(ħ/2m)√(2H/g)]${}^{1/2}$ [2]. (c) m = 10⁻⁹ kg, H = 2 m: $X_{\text{min}}$ ≈ 3.7 × 10⁻¹³ m, a thousand times smaller than an atom [1].

> [!question] Q10 · 4 marks · QP PS Week 1 Q5
> (a) Define each term in the TDSE iħ ∂Ψ/∂t = −(ħ²/2m) ∂²Ψ/∂x² + VΨ. (b) Show Ψ = $A₀e^{i(kx - \omega t)}$ solves it for V = 0.
>
> > [!success]- Mark scheme
> > (a) ħ = reduced Planck constant, Ψ(x, t) = wave function, V(x, t) = potential energy, m = mass, i = √−1, ∂/∂t and ∂²/∂x² = time and second space derivatives [2]. (b) LHS = iħ(−iω)Ψ = ħωΨ; RHS = −(ħ²/2m)(−k²)Ψ [1]. So ħω = ħ²k²/2m: total energy equals kinetic energy, which is right for a free particle [1].

> [!question] Q11 · 3 marks
> Why doesn't increasing the intensity of red light below threshold eject photoelectrons, while weak UV light does?
>
> > [!success]- Mark scheme
> > Light arrives as photons, and each electron absorbs one photon of energy hf [1]. Below threshold hf < φ, so no single photon can free an electron however many there are [1]. Intensity only changes the number of photons, so it changes the current, not whether emission happens [1].

> [!question] Q12 · 3 marks
> Explain how a wave packet illustrates the uncertainty principle.
>
> > [!success]- Mark scheme
> > A definite momentum means a single wavelength, a plane wave spread over all space (Δx infinite) [1]. To localise a particle you superpose waves with a range of k, which cancel away from one region [1]. A narrower packet needs a wider range of k, so Δx small means Δp = ħΔk large [1].

> [!question] Q13 · 2 marks
> Why is Compton scattering studied with X-rays, not visible light?
>
> > [!success]- Mark scheme
> > The shift is at most $2\lambda _{C}$ ≈ 5 pm [1]. That is a noticeable fraction of an X-ray wavelength (~0.1 nm) but negligible compared with visible wavelengths (~500 nm) [1].

> [!question] Q14 · 6 marks · QP Exam 2023 Q1
> X-rays of wavelength λ scatter off a material and two peaks appear, one at λ. (a) Is the other longer or shorter? (b) For scattering off free electrons, name the two conservation laws and write the equations. (c) Explain why this shows light is particle-like and why it gives your answer to (a).
>
> > [!success]- Mark scheme
> > (a) Longer [1]. (b) Momentum: p₀ = p₁ + $p_{e}$. Energy: p₀c + $m_{e}$c² = p₁c + √($m_{e}$²c⁴ + $p_{e}$²c²) [3]. (c) Treating the photon as a particle with E = pc = hc/λ colliding with an electron gives Δλ = (h/$m_{e}$c)(1 − cos θ) ≥ 0, matching experiment; classical waves give no shift. The photon gives energy to the recoiling electron, so its wavelength increases [2].

> [!question] Q15 · 10 marks · QP Exam 2026 Q1
> (a) Describe an experiment showing electrons behave as waves. (b) Find the wavelength of an electron accelerated through 100 V. (c) What is an eigenfunction fᵢ of Ô with eigenvalue λᵢ? (d) Show $e^{ikx}$ is an eigenfunction of p̂ = −iħ d/dx. Is $e^{ikx}$ + $e^{-ikx}$? Is it an eigenfunction of kinetic energy?
>
> > [!success]- Mark scheme
> > (a) Electron diffraction off a crystal (Davisson–Germer) or the electron double slit: fringes build up one electron at a time, spaced as λ = h/p predicts [3]. (b) λ = h/√(2meV) = 6.626 × 10⁻³⁴/√(2 × 9.11 × 10⁻³¹ × 1.6 × 10⁻¹⁹ × 100) = 1.23 × 10⁻¹⁰ m [3]. (c) Ôfᵢ = λᵢfᵢ: the operator only multiplies it by a constant [1]. (d) $\hat{p}e^{ikx}$ = $\hbar ke^{ikx}$: yes, eigenvalue ħk [1]. p̂($e^{ikx}$ + $e^{-ikx}$) = ħk($e^{ikx}$ − $e^{-ikx}$), not a multiple: no [1]. T̂ gives (ħ²k²/2m) times the same function: yes [1].

## True or false?
- The maximum photoelectron energy depends on the light's frequency, not its intensity. → **True**. $E_{K}$,max = ħω − φ.
- Brighter light below the threshold frequency eventually ejects electrons. → **False**. Each photon still has too little energy.
- The Compton wavelength of the electron is about 2.43 pm. → **True**. h/$m_{e}$c.
- Compton scattering shortens the X-ray wavelength. → **False**. The photon loses energy, so λ gets longer.
- The unshifted Compton peak comes from photons scattering off tightly bound electrons. → **True**. The whole atom recoils, so the shift is tiny.
- A free electron cannot absorb a photon completely. → **True**. Energy and momentum conservation can't both hold.
- The de Broglie wavelength depends on the size of the object. → **False**. It depends only on momentum, λ = h/p.
- Interference fringes build up even when electrons pass through the slits one at a time. → **True**. Each particle interferes with itself.
- You can find which slit each electron went through and still see fringes. → **False**. Which-path information destroys the pattern.
- The uncertainty principle applies even with perfect measuring equipment. → **True**. It is a property of waves, not a measurement error.
- Δx Δy ≥ ħ/2. → **False**. The relation pairs x with $p_{x}$, not x with y.
- A perfectly localised particle would need an infinite spread of momenta. → **True**. A delta function needs all wave numbers.
- A 100 eV electron has a wavelength about the size of an atom. → **True**. ≈ 0.12 nm.
- Fringe spacing in a double slit increases with slit separation d. → **False**. Δy = Dλ/d, so it falls.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
