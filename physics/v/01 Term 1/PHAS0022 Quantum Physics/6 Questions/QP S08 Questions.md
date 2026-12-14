---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
tags: ["phys/QP", "phys/QP/S08"]
module: "QP"
lecture: 8
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S08"]]})
```
> [!tabs]
> [[QP S08 - 3D Potentials and the Hydrogen Atom|Notes]] [[QP S08 Slides|Slides]] [[QP S08 Definitions|Defs]] [[QP S08 Equations|Eqns]] [[QP S08 Derivations|Derivs]] [[QP S08 Flashcards|Cards]] **Questions** [[QP S07 Questions|◀ S07]] [[QP S09 Questions|S09 ▶]]

# S08 · Questions

> [!lede]
> 11 exam-style questions and 11 true/false checks for 3D Potentials and the Hydrogen Atom. Practise them interactively in the [[QP Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 8, "page": "qs"})
```
> [!question] Q1 · 8 marks · QP PS Week 8 Q1
> For the 3D oscillator Ĥ = −(ħ²/2m)∇² + ½mω₀²r²: (a) write the TISE in Cartesians; (b) separate with ψ = XYZ; (c) find the energies; (d) find the ground state.
>
> > [!success]- Mark scheme
> > (a) −(ħ²/2m)($\psi _{xx}$ + $\psi _{yy}$ + $\psi _{zz}$) + ½mω₀²(x² + y² + z²)ψ = Eψ [1]. (b) The potential is a sum, so dividing by XYZ splits it into three 1D oscillator equations with E = $E_{x}$ + $E_{y}$ + $E_{z}$ [2]. (c) Each is ($n_{i}$ + ½)ħω₀, so E = ħω₀($n_{x}$ + $n_{y}$ + $n_{z}$ + 3/2) [2]. (d) ψ₀₀₀ = N exp(−mω₀(x² + y² + z²)/2ħ) = N exp(−mω₀r²/2ħ): spherically symmetric [3].

> [!question] Q2 · 8 marks · QP PS Week 8 Q2
> For R₁₀ = 2(Z/a₀)${}^{3/2}$ $e^{-Zr/a₀}$: (a) find the most probable radius; (b) define the expectation value of f(r); (c) find ⟨1/r⟩ and ⟨V⟩.
>
> > [!success]- Mark scheme
> > (a) P(r) = r²R² ∝ $r²e^{-2Zr/a₀}$; dP/dr = 0 gives r = a₀/Z [3]. (b) The average of many measurements on identical systems: ⟨f⟩ = $\int ₀^{\infty }$ f|R|²r² dr [1]. (c) ⟨1/r⟩ = 4(Z/a₀)³(a₀/2Z)² = Z/a₀ [2]; ⟨V⟩ = −Z²e²/(4πε₀a₀) = −$Z²E_{H}$, i.e. −27.2 eV for hydrogen, twice the total energy (virial theorem) [2].

> [!question] Q3 · 3 marks
> An electron is in a cubic box of side L. Find the energies of the lowest three levels in units of ħ²π²/(2mL²) and their degeneracies.
>
> > [!success]- Mark scheme
> > (1,1,1): 3, non-degenerate [1]. (2,1,1) and permutations: 6, threefold [1]. (2,2,1) and permutations: 9, threefold [1].

> [!question] Q4 · 3 marks
> Find the energy and wavelength of the photon emitted when hydrogen drops from n = 3 to n = 2.
>
> > [!success]- Mark scheme
> > ΔE = 13.6(1/4 − 1/9) eV = 1.89 eV [2]. λ = hc/ΔE = 656 nm (red Balmer Hα) [1].

> [!question] Q5 · 2 marks
> Find the ground-state energy of He⁺ and Li²⁺.
>
> > [!success]- Mark scheme
> > Eₙ = −13.6Z²/n² eV [1]: He⁺ (Z = 2) −54.4 eV; Li²⁺ (Z = 3) −122.4 eV [1].

> [!question] Q6 · 4 marks
> Explain why Ĥ, L̂² and $\hat{L}_{z}$ for a hydrogen atom are compatible, and what quantum numbers label the states.
>
> > [!success]- Mark scheme
> > Ĥ's angular part is −L̂²/(2mr²), and V depends only on r, so Ĥ commutes with L̂² and $\hat{L}_{z}$ (which only act on angles) [2]. L̂² and $\hat{L}_{z}$ commute with each other [1]. So states are labelled n, l, m together: $\psi _{nlm}$ = $R_{nl}$(r)$Y_{l}^{m}$ [1].

> [!question] Q7 · 4 marks
> Describe the effective potential in the radial equation and its two terms.
>
> > [!success]- Mark scheme
> > $V_{\text{eff}}$ = −Ze²/(4πε₀r) + l(l + 1)ħ²/(2mr²) [1]. The first is the attractive Coulomb well [1]. The second is a repulsive centrifugal barrier that grows as 1/r² and is absent for l = 0 [1]. So s electrons can reach the nucleus, while higher-l electrons are pushed outward [1].

> [!question] Q8 · 3 marks
> For n = 3, list the allowed l and m and the total number of states (ignoring spin).
>
> > [!success]- Mark scheme
> > l = 0, 1, 2 [1]. m from −l to l: 1 + 3 + 5 states [1]. Total n² = 9 [1].

> [!question] Q9 · 2 marks
> How many radial nodes do the 3s, 3p and 3d radial functions have?
>
> > [!success]- Mark scheme
> > n − l − 1: 3s has 2, 3p has 1, 3d has 0 [2].

> [!question] Q10 · 20 marks · QP Exam 2023 Q9
> (a) For hydrogen, state the commutators between Ĥ, L̂², $\hat{L}_{z}$ and their implications, and separate ψ = R(r)Y(θ, φ) (give both equations). (b) A field $B_{z}$ adds ΔĤ = ($\mu _{B}$/ħ)$\hat{L}_{z}$ $B_{z}$. Explain its origin and how it changes eigenfunctions and eigenvalues. (c) ψ = R(r)[(1/√6)Y₁,₋₁ + (2/√6)Y₁,₀ − (1/√6)Y₁,₁]: give the possible results for L² and $L_{z}$ and find ⟨$L_{z}$⟩.
>
> > [!success]- Mark scheme
> > (a) All three commute, so there are simultaneous eigenfunctions labelled n, l, m [3]. L̂²Y = l(l + 1)ħ²Y; −(ħ²/2mr²)(r²R')' + [l(l + 1)ħ²/2mr² + V − E]R = 0 [5]. (b) The orbiting electron is a current loop with magnetic moment −($\mu _{B}$/ħ)L, whose energy in B is −μ·B [3]. ΔĤ commutes with Ĥ, so eigenfunctions are unchanged; energies shift by $m\mu _{B}$ $B_{z}$, lifting the m degeneracy (Zeeman effect) [3]. (c) L² = 2ħ² with certainty [2]; $L_{z}$ = −ħ, 0, +ħ with probabilities 1/6, 2/3, 1/6 [2]; ⟨$L_{z}$⟩ = 0 [2].

> [!question] Q11 · 30 marks · QP Exam 2026 Q6
> For hydrogen: (a) separate ψ = R(r)Y(θ, φ) and get the radial equation with l(l + 1); (b) put R = χ/r, find the effective 1D potential, sketch it and explain its terms; (c) take r → ∞ and justify χ = $Fe^{-\surd (-2mE)r/\hbar }$; (d) from the Frobenius recursion, show the series must terminate; (e) show E ∝ −1/n² with l ≤ n − 1 and interpret.
>
> > [!success]- Mark scheme
> > (a) Divide by RY: the angular part gives L̂²Y = l(l + 1)ħ²Y; the radial equation is −(ħ²/2mr²)(r²R')' + [V − E + l(l + 1)ħ²/2mr²]R = 0 [7]. (b) (r²R')' = rχ'', so −(ħ²/2m)χ'' + $V_{\text{eff}}$χ = Eχ with $V_{\text{eff}}$ = −e²/(4πε₀r) + l(l + 1)ħ²/(2mr²): a Coulomb well plus a repulsive centrifugal term [9]. (c) For large r, χ'' ≈ (−2mE/ħ²)χ with E < 0, so χ ~ $e^{-\surd (-2mE)r/\hbar }$; factor it out to leave F [4]. (d) At large p, $C_{p}$/$C_{p-1}$ → 2√(−2mE)/(ħp), the series of $e^{2\surd (-2mE)r/\hbar }$, which would make χ diverge; so it must stop [5]. (e) Termination at $p_{\text{max}}$ needs the numerator to vanish: √(−2mE)($p_{\text{max}}$ + l)/ħ = me²/(4πε₀ħ²) (= 1 in the paper's units); with n = $p_{\text{max}}$ + l, Eₙ = −me⁴/(2(4πε₀)²ħ²n²) (−13.6 eV/n²). $p_{\text{max}}$ ≥ 1 gives l ≤ n − 1: angular momentum is limited by the energy level [5].

## True or false?
- A potential V₁(x) + V₂(y) + V₃(z) lets the 3D TISE separate in Cartesians. → **True**. ψ = XYZ, E = $E_{x}$ + $E_{y}$ + $E_{z}$.
- The 3D box has degenerate levels. → **True**. E.g. (2,1,1), (1,2,1), (1,1,2).
- Hydrogen energies depend on l. → **False**. In the simple model they depend only on n.
- Hydrogen level n has n² states ignoring spin. → **True**. Σ(2l + 1) for l < n.
- For n = 2, l can be 2. → **False**. l runs from 0 to n − 1.
- The centrifugal term is repulsive. → **True**. +l(l + 1)ħ²/2mr².
- The most probable 1s radius is a₀/Z. → **True**. Maximise $r²e^{-2Zr/a₀}$.
- In the 1s state ⟨V⟩ = 2E₁. → **True**. Virial theorem for 1/r potentials.
- The Bohr model and quantum mechanics agree on everything. → **False**. QM gives l, degeneracy and probability clouds; Bohr gives sharp orbits.
- The radial function $R_{nl}$ has n − l − 1 nodes. → **True**. So 1s, 2p, 3d have none.
- The Hartree energy is 27.2 eV, twice the hydrogen ionisation energy. → **True**. E₁ = −$E_{H}$/2.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
