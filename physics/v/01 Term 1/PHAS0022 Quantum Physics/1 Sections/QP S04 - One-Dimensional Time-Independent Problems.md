---
cssclasses: ["oc-page", "oc-site", "oc-book"]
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
> **Notes** [[QP S04 Slides|Slides]] [[QP S04 Definitions|Defs]] [[QP S04 Equations|Eqns]] [[QP S04 Derivations|Derivs]] [[QP S04 Flashcards|Cards]] [[QP S04 Questions|Questions]] [[QP S03 - Postulates of QM (Part I)|◀ S03]] [[QP S05 - Periodic Potentials and Band Structure|S05 ▶]]

# S04 · One-Dimensional Time-Independent Problems

> [!lede]
> **Sources:** [[QP PS Week 4 - Solutions.pdf|QP PS Week 4 - Solutions]] · [[QP PS Week 4 - Questions.pdf|QP PS Week 4 - Questions]] · [[QP Section 4 Part 1 - One-Dimensional Time-Independent Problems.pdf|QP Section 4 Part 1 - One-Dimensional Time-Independent Problems]] · [[QP Section 4 Part 2 - One-Dimensional Time-Independent Problems.pdf|QP Section 4 Part 2 - One-Dimensional Time-Independent Problems]] · [[QP Section 4 - One-Dimensional Time-Independent Problems (combined).pdf|QP Section 4 - One-Dimensional Time-Independent Problems (combined)]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 4, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "QP", "lec": 4, "strip": true, "word": "section"})
```
> [!summary] In one line
> Solve the TISE region by region ($e^{\pm ikx}$ where E > V, $e^{\pm \kappa x}$ where E < V), throw out terms that blow up or come in from the wrong side, then match ψ and ψ' at every step: confinement gives quantised energies (box, finite well, oscillator), and beams give reflection and transmission probabilities from the flux, including tunnelling through barriers.

## 1. The toolkit
| Region | Solution | Wave number |
|---|---|---|
| **E > V₀** | $Ae^{ikx}$ + $Be^{-ikx}$ (or A cos kx + B sin kx) | k = √(2m(E − V₀))/ħ |
| **E < V₀** | $Ae^{\kappa x}$ + $Be^{-\kappa x}$ | κ = √(2m(V₀ − E))/ħ |
- **Bound states**: ψ → 0 as |x| → ∞ (drop the growing exponential).
- **Scattering** (beam from the left): incoming amplitude $A_{L}$ = 1 (one particle per unit length); **no left-moving wave on the far right** ($B_{R}$ = 0).
- At each step in V: **ψ continuous** and **ψ' continuous** (ψ' may jump only where V is infinite).
- Use **cos/sin** for bound problems and $**e^{\pm ikx}$** for beams.

## 2. Infinite square well (|x| ≤ a)
- ψ = 0 outside. Inside ψ = A cos kx + B sin kx, with ψ(±a) = 0 ⇒ 2A cos ka = 0 and 2B sin ka = 0.
- Either B = 0, ka = nπ/2 with n odd (**cos**, even) or A = 0, ka = nπ/2 with n even (**sin**, odd).
$$k = \frac{n\pi}{2a},\qquad E_n = \frac{\hbar^2\pi^2n^2}{8ma^2},\qquad \psi_n = \frac{1}{\sqrt a}\begin{cases}\cos(n\pi x/2a) & n\ \text{odd}\\ \sin(n\pi x/2a) & n\ \text{even}\end{cases}$$
- **n** is the **quantum number**; E ∝ n²; ground state n = 1. Confinement ⇒ quantisation.
- ψ' is discontinuous at the walls (allowed, V infinite there).
- Well from 0 to L = 2a instead: ψₙ = √(2/L) sin(nπx/L), same energies (just shifted origin).
- Even function: f(−x) = f(x); odd: f(−x) = −f(x).
- Rough atom model (a = 1 Å box): E₂ − E₁ ≈ 28 eV, λ ≈ 44 nm, the right order for atomic transitions.

## 3. Finite square well (depth V₀, 0 < E < V₀)
- Inside: A cos kx + B sin kx, k = √(2mE)/ħ. Outside: $Ce^{\kappa x}$ (left), $Ge^{-\kappa x}$ (right).
- Matching ψ and ψ' at ±a gives two families:
  - **Even**: B = 0, C = G, **k tan ka = κ**.
  - **Odd**: A = 0, C = −G, **−k cot ka = κ**.
- No neat formula: solve **graphically**. With k₀² = 2mV₀/ħ², κa = √((k₀a)² − (ka)²): plot ka tan ka and −ka cot ka against the circle √((ak₀)² − (ak)²); intersections are the levels.
- Example ak₀ = 5 (a = 5 Å, V₀ = 3.82 eV): ak = 1.32, 2.60, 3.84, 4.91 → 0.26, 1.03, 2.25, 3.68 eV, all **lower** than the infinite well (0.38, 1.51, 3.39, 6.03 eV).
- Key differences from the infinite well:
  - ψ **leaks into the classically forbidden region** (finite probability there).
  - Energies are **lower**, most noticeably near the top.
  - Only a **finite number** of bound states, set by the depth and width (ak₀). There is always at least one.
- V is even ⇒ |ψ|² must be even ⇒ the cross term 2AB cos sin must vanish ⇒ states are purely even or purely odd.

## 4. Plane waves and particle flux
- $e^{ikx}$ isn't square-integrable, so we read it as a **beam**.
- **Probability flux** (particles per second past x), derived from the TDSE and its conjugate:
$$\Gamma(x) = -\frac{i\hbar}{2m}\left(\Psi^*\frac{\partial\Psi}{\partial x} - \Psi\frac{\partial\Psi^*}{\partial x}\right)$$
- For $Ae^{ikx}$: **Γ = |A|²ħk/m** = (density) × (velocity ħk/m). |A|² = 1 means one particle per unit length.
- A **real** wave function (like $e^{-\kappa x}$) carries **zero flux**.
- **R = $\Gamma _{\text{reflected}}$/$\Gamma _{\text{incident}}$, T = $\Gamma _{\text{transmitted}}$/$\Gamma _{\text{incident}}$, R + T = 1.**

## 5. Potential step (height V₀ at x = 0)
**E < V₀**: $\psi _{I}$ = $e^{ikx}$ + $Be^{-ikx}$, $\psi _{\text{II}}$ = $De^{-\kappa x}$.
- Matching: B = (k − iκ)/(k + iκ), D = 2k/(k + iκ).
- |B| = 1, so **R = 1, T = 0**. The particle **penetrates** a little (decay length 1/κ) but is always reflected.

**E > V₀**: $\psi _{\text{II}}$ = $Fe^{ik_{\text{II}} x}$ only (nothing comes back from the right).
$$B = \frac{k - k_{II}}{k + k_{II}},\quad F = \frac{2k}{k + k_{II}},\quad R = \frac{(k - k_{II})^2}{(k + k_{II})^2},\quad T = \frac{4kk_{II}}{(k + k_{II})^2}$$
- T needs the $**k_{\text{II}}$/k** factor (the beam speeds differ).
- Even above the step, **R ≠ 0** (classically R = 0). R → 0 and T → 1 as E → ∞.
- A step **down** gives the same formulas with $k_{\text{II}}$ = √(2m(E + V₀))/ħ: quantum particles reflect off a drop too.

## 6. Barrier (height V₀, width a) and tunnelling
- Three regions: $e^{ikx}$ + $Be^{-ikx}$; $Ce^{\kappa x}$ + $De^{-\kappa x}$; $Fe^{ikx}$. Four matching equations give
$$T = \frac{16k^2\kappa^2}{|(ik + \kappa)^2e^{-\kappa a} - (\kappa - ik)^2e^{\kappa a}|^2}$$
- For a **thick/high barrier** (κa ≫ 1):
$$T \approx \frac{16E(V_0 - E)}{V_0^2}e^{-2\kappa a}$$
- **Tunnelling**: T > 0 even though E < V₀. Dominated by $**e^{-2\kappa a}$**: lower and thinner barriers, or E near the top, tunnel more. (The approximation fails near E = V₀.)
- **E > V₀**: T **oscillates** with energy. **T = 1** (resonance) when the barrier holds a whole number of half-wavelengths, $k_{\text{II}}$ a = nπ.
- Examples: **alpha decay** (the α tunnels out through the Coulomb barrier); **scanning tunnelling microscope** (current ∝ $e^{-2\kappa d}$, so tiny changes in tip–surface gap show individual atoms).

## 7. Harmonic oscillator, V = ½mω₀²x²
- Substitute **y = √(mω₀/ħ) x** and **α = 2E/ħω₀**: ψ'' + (α − y²)ψ = 0.
- Large y: ψ ≈ yⁿ$e^{-y²/2}$. So try **ψ = H(y)$e^{-y²/2}$**, giving **Hermite's equation**:
$$H'' - 2yH' + (\alpha - 1)H = 0$$
- Power series aₚ₊₂ = (2p − α + 1)aₚ/((p + 1)(p + 2)) must **terminate** to keep ψ normalisable ⇒ **α = 2n + 1**:
$$E_n = \hbar\omega_0\left(n + \tfrac12\right),\quad n = 0, 1, 2, \ldots$$
- H₀ = 1, H₁ = 2y, H₂ = 4y² − 2, H₃ = 8y³ − 12y. ψₙ = Aₙ Hₙ(y) $e^{-y²/2}$ (Hermite polynomial × Gaussian).
- **Equally spaced** levels (gap ħω₀) and a **zero-point energy** ħω₀/2: molecules vibrate even at 0 K. Confirmed by molecular vibration spectra.
- (Solving the series itself is not examinable; know the setup and the results.)

> [!check] Can you…
> - solve the TISE for E > V₀ and E < V₀ and pick the right boundary conditions?
> - solve the infinite well fully, including normalisation?
> - set up the finite well and explain the graphical solution?
> - derive the flux formula and get Γ = ħk|A|²/m?
> - find R and T for a step for E < V₀ and E > V₀?
> - set up the barrier equations and quote the tunnelling result?
> - reduce the oscillator to Hermite's equation and state Eₙ = (n + ½)ħω₀?

## 🚦 Rate this section
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[QP Specification|Quantum specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "QP", "lec": 4})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
