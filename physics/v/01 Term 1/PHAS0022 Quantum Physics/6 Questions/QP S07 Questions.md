---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
tags: ["phys/QP", "phys/QP/S07"]
module: "QP"
lecture: 7
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S07"]]})
```
> [!tabs]
> [[QP S07 - Angular Momentum|Notes]] [[QP S07 Slides|Slides]] [[QP S07 Definitions|Defs]] [[QP S07 Equations|Eqns]] [[QP S07 Derivations|Derivs]] [[QP S07 Flashcards|Cards]] **Questions** [[QP S06 Questions|◀ S06]] [[QP S08 Questions|S08 ▶]]

# S07 · Questions

> [!lede]
> 11 exam-style questions and 10 true/false checks for Angular Momentum. Practise them interactively in the [[QP Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 7, "page": "qs"})
```
> [!question] Q1 · 6 marks · QP PS Week 7 Q2
> ψ = R(r)[√(1/6)Y₂² + √(2/3)Y₂⁰ + √(1/6)Y₂⁻²]. (a) Find L̂²ψ and $\hat{L}_{z}$ψ; is ψ an eigenfunction of either? (b) Give the possible results and probabilities for L² and $L_{z}$.
>
> > [!success]- Mark scheme
> > (a) All terms have l = 2, so L̂²ψ = 6ħ²ψ: an eigenfunction [2]. $\hat{L}_{z}$ψ = R[2ħ√(1/6)Y₂² + 0 − 2ħ√(1/6)Y₂⁻²], not a multiple of ψ: not an eigenfunction [2]. (b) L² = 6ħ² with certainty [1]. $L_{z}$ = 2ħ (1/6), 0 (2/3), −2ħ (1/6) [1].

> [!question] Q2 · 5 marks · QP PS Week 7 Q3b
> Verify that Y₁⁻¹ = √(3/8π) sin θ $e^{-i\varphi }$ is an eigenfunction of L̂² = −ħ²[(1/sin θ)$\partial _{\theta}$(sin θ $\partial _{\theta}$) + (1/sin²θ)$\partial ²_{\varphi}$].
>
> > [!success]- Mark scheme
> > $\partial _{\theta}$(sin θ) = cos θ; (1/sin θ)$\partial _{\theta}$(sin θ cos θ) = (cos²θ − sin²θ)/sin θ [2]. φ part: (1/sin²θ)(−1) sin θ = −1/sin θ [1]. Sum: (cos²θ − sin²θ − 1)/sin θ = −2 sin θ [1]. So L̂²Y₁⁻¹ = 2ħ²Y₁⁻¹ = l(l + 1)ħ² with l = 1 ✓ [1].

> [!question] Q3 · 5 marks
> Show that [$\hat{L}_{x}$, $\hat{L}_{y}$] = $i\hbar \hat{L}_{z}$.
>
> > [!success]- Mark scheme
> > Write $\hat{L}_{x}$ = Ŷ$\hat{P}_{z}$ − $\hat{Z}\hat{P}_{y}$ and $\hat{L}_{y}$ = $\hat{Z}\hat{P}_{x}$ − $\hat{X}\hat{P}_{z}$ [1]. Only terms pairing Ẑ with $\hat{P}_{z}$ survive [1]: [Ŷ$\hat{P}_{z}$, $\hat{Z}\hat{P}_{x}$] = −iħŶ$\hat{P}_{x}$ [1] and [$\hat{Z}\hat{P}_{y}$, $\hat{X}\hat{P}_{z}$] = $i\hbar \hat{X}\hat{P}_{y}$ [1]. Total iħ($\hat{X}\hat{P}_{y}$ − Ŷ$\hat{P}_{x}$) = $i\hbar \hat{L}_{z}$ [1].

> [!question] Q4 · 4 marks
> Find the eigenvalues and eigenfunctions of $\hat{L}_{z}$ = −iħ∂/∂φ.
>
> > [!success]- Mark scheme
> > −iħΦ' = $L_{z}$Φ gives Φ = $e^{iL_{z}\varphi /\hbar }$ [1]. Single-valued: Φ(φ + 2π) = Φ(φ) [1]. So $e^{2\pi iL_{z}/\hbar }$ = 1 [1], $L_{z}$ = mħ with m = 0, ±1, ±2… and Φ = $e^{im\varphi }$/√(2π) [1].

> [!question] Q5 · 4 marks
> Why can we know L² and $L_{z}$ together but not $L_{x}$ and $L_{z}$?
>
> > [!success]- Mark scheme
> > L̂² commutes with $\hat{L}_{z}$, so they share eigenfunctions ($Y_{l}^{m}$) and both can be definite [2]. $\hat{L}_{x}$ and $\hat{L}_{z}$ don't commute ([$\hat{L}_{z}$, $\hat{L}_{x}$] = $i\hbar \hat{L}_{y}$), so there are no common eigenstates in general and both can't be sharp [2].

> [!question] Q6 · 3 marks
> For l = 2, list the allowed m values, |L|, and the smallest possible angle between L and the z-axis.
>
> > [!success]- Mark scheme
> > m = −2, −1, 0, 1, 2 (five states) [1]. |L| = √6 ħ ≈ 2.45ħ [1]. Smallest angle when m = 2: cos α = 2/√6, α ≈ 35.3° [1].

> [!question] Q7 · 2 marks
> In state $Y_{l}^{m}$, what are ⟨$L_{x}$⟩ and ⟨$L_{x}$² + $L_{y}$²⟩?
>
> > [!success]- Mark scheme
> > ⟨$L_{x}$⟩ = 0 (L is equally likely anywhere round the cone) [1]. ⟨$L_{x}$² + $L_{y}$²⟩ = ⟨L²⟩ − $L_{z}$² = [l(l + 1) − m²]ħ² [1].

> [!question] Q8 · 13 marks · QP Exam 2023 Q5–6
> (a) Using [$\hat{x}_{i}$, $\hat{p}_{j}$] = $i\hbar \delta _{ij}$ show [$\hat{p}_{z}$, $\hat{L}_{z}$] = 0, where $\hat{L}_{z}$ = $\hat{x}\hat{p}_{y}$ − $\hat{p}_{x}$ŷ. (b) For a cylindrically symmetric V(r) with ∇² = (1/r)$\partial _{r}$($r\partial _{r}$) − $\hat{L}_{z}$²/(ħ²r²) − $\hat{p}_{z}$²/ħ², show the states can be labelled by eigenvalues of Ĥ, $\hat{p}_{z}$ and $\hat{L}_{z}$. (c) What did the Stern–Gerlach result reveal, and (d) what spin quantum number does it imply?
>
> > [!success]- Mark scheme
> > (a) $\hat{p}_{z}$ commutes with x̂, ŷ, $\hat{p}_{x}$ and $\hat{p}_{y}$, so it commutes with $\hat{L}_{z}$ [2]. (b) Ĥ contains $\hat{L}_{z}$ and $\hat{p}_{z}$ only as $\hat{L}_{z}$² and $\hat{p}_{z}$², and V depends only on r; so Ĥ, $\hat{L}_{z}$, $\hat{p}_{z}$ all commute and share eigenfunctions, labelled by E, m and $k_{z}$ [4]. (c) Silver atoms with zero orbital angular momentum (s state) still split into two beams in a non-uniform field: an intrinsic angular momentum (spin) [3]. (d) 2s + 1 = 2 beams ⇒ s = 1/2, assuming the moment comes from one unpaired electron [4].

> [!question] Q9 · 10 marks · QP Exam 2026 Q3
> (a) Show [$\hat{L}_{x}$, $\hat{L}_{y}$] = $i\hbar \hat{L}_{z}$ using L̂ = r̂ × p̂ and [r̂ᵢ, p̂ⱼ] = iħδᵢⱼ. (b) From the polar forms of $\hat{L}_{z}$ and L̂², what is [$\hat{L}_{z}$, L̂²], and what does this with (a) imply for eigenfunctions in a spherically symmetric potential? (c) Deduce the eigenfunctions of $\hat{L}_{z}$ and the allowed eigenvalues, stating the principle used.
>
> > [!success]- Mark scheme
> > (a) Expand; only Ẑ with $\hat{P}_{z}$ fail to commute: −iħŶ$\hat{P}_{x}$ + $i\hbar \hat{X}\hat{P}_{y}$ = $i\hbar \hat{L}_{z}$ [4]. (b) L̂² has φ only through ∂²/∂φ², which commutes with ∂/∂φ, so [$\hat{L}_{z}$, L̂²] = 0 [1]. Components don't commute with each other, so states can be labelled by L² and one component (with E) only: ψ = R(r)$Y_{l}^{m}$ [2]. (c) −iħΦ' = λħΦ gives Φ ∝ $e^{i\lambda \varphi }$; single-valuedness Φ(φ + 2π) = Φ(φ) forces λ = m, an integer [3].

> [!question] Q10 · 20 marks · QP Exam 2022 Q2
> (a) Write the eigenvalue equation for a Hermitian Q̂. (b) What constraints apply to eigenvalues of observables, and what do they mean? (c) How is ψ after a measurement related to the result? (d) What does [$\hat{L}_{x}$, $\hat{L}_{y}$] = $i\hbar \hat{L}_{z}$ ≠ 0 mean physically? (e) Show $\Phi _{m}$ = $e^{im\varphi }$/√(2π) is an eigenfunction of $\hat{L}_{z}$. (f) Why must m be an integer? (g) Expand ψ = A sin²θ cos 2φ in spherical harmonics and give the possible L² and $L_{z}$ results. (h) How do you find the eigenvalues of $\hat{L}_{x}$² + $\hat{L}_{y}$²?
>
> > [!success]- Mark scheme
> > (a) Q̂φₙ = qₙφₙ (operator, eigenfunction, eigenvalue) [1]. (b) Real (Hermitian); they are the possible measurement results [2]. (c) It becomes the eigenfunction for the value measured [2]. (d) $L_{x}$ and $L_{y}$ can't both be definite; there's no common set of eigenfunctions [2]. (e) −iħ $\partial _{\varphi}$ $e^{im\varphi }$ = mħ $e^{im\varphi }$: eigenvalue mħ [2]. (f) ψ must be single-valued: $e^{im(\varphi  + 2\pi )}$ = $e^{im\varphi }$ [2]. (g) cos 2φ = ($e^{2i\varphi }$ + $e^{-2i\varphi }$)/2, and $sin²\theta e^{\pm 2i\varphi }$ ∝ Y₂,±₂, so ψ = C(Y₂,₂ + Y₂,₋₂) with equal coefficients: L² = 6ħ² (l = 2) for certain, $L_{z}$ = +2ħ or −2ħ each with probability 1/2 [6]. (h) $\hat{L}_{x}$² + $\hat{L}_{y}$² = L̂² − $\hat{L}_{z}$², so eigenvalues [l(l + 1) − m²]ħ² [3].

> [!question] Q11 · 6 marks · QP PS Week 7 Q3a
> Using $Y_{l}^{m}$ = (−1)${}^{m}$ [(2l + 1)(l − |m|)!/(4π(l + |m|)!)]${}^{1/2}$ $P_{l}^{m}$(cos θ)$e^{im\varphi }$, $P_{l}^{m}$(μ) = (1 − μ²)${}^{\vert m\vert /2}$(d/dμ)${}^{\vert m\vert }$ $P_{l}$(μ) and Rodrigues' formula $P_{l}$(μ) = (1/($2^{l}$ l!))(d/dμ)${}^{l}$(μ² − 1)${}^{l}$, derive (i) Y₀⁰ and (ii) Y₂¹.
>
> > [!success]- Mark scheme
> > (i) l = m = 0: P₀ = 1 and P₀⁰ = 1 [1], so Y₀⁰ = [1/(4π)]${}^{1/2}$ [1]. (ii) P₂ = (1/8)(d²/dμ²)(μ⁴ − 2μ² + 1) = ½(3μ² − 1) [1]. P₂¹ = (1 − μ²)${}^{1/2}$ d/dμ[½(3μ² − 1)] = 3μ(1 − μ²)${}^{1/2}$ = 3 sin θ cos θ [1]. Y₂¹ = (−1)[5 × 1!/(4π × 3!)]${}^{1/2}$ × 3 sin θ cos θ $e^{i\varphi }$ [1] = −(15/8π)${}^{1/2}$ sin θ cos θ $e^{i\varphi }$ [1].

## True or false?
- [$\hat{L}_{x}$, $\hat{L}_{y}$] = $i\hbar \hat{L}_{z}$. → **True**. And cyclic permutations.
- All three components of L can be known at once. → **False**. They don't commute with each other.
- L̂² commutes with each component of L̂. → **True**. So L² and one component are compatible.
- $L_{z}$ eigenvalues are mħ with integer m. → **True**. Single-valuedness of $e^{im\varphi }$.
- m can take any value from −l to l, including half-integers, for orbital angular momentum. → **False**. Orbital m is an integer.
- The magnitude of L is √(l(l + 1))ħ, not lħ. → **True**. Eigenvalue of L̂² is l(l + 1)ħ².
- L can point exactly along the z-axis. → **False**. |m| ≤ l < √(l(l + 1)).
- Each l has 2l + 1 values of m. → **True**. m = −l … l.
- Spherical harmonics are eigenfunctions of both L̂² and $\hat{L}_{z}$. → **True**. $Y_{l}^{m}$ ∝ $P_{l}^{\vert m\vert }$(cos θ)$e^{im\varphi }$.
- $\hat{L}_{z}$ = −iħ ∂/∂φ in spherical polars. → **True**. Rotation about z.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
