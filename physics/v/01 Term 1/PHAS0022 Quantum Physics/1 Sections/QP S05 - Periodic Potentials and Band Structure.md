---
cssclasses: ["oc-page", "oc-site", "oc-book"]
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
> **Notes** [[QP S05 Slides|Slides]] [[QP S05 Definitions|Defs]] [[QP S05 Equations|Eqns]] [[QP S05 Derivations|Derivs]] [[QP S05 Flashcards|Cards]] [[QP S05 Questions|Questions]] [[QP S04 - One-Dimensional Time-Independent Problems|◀ S04]] [[QP S06 - Postulates of QM (Part II)|S06 ▶]]

# S05 · Periodic Potentials and Band Structure

> [!lede]
> **Sources:** [[QP Kronig-Penney.ipynb|QP Kronig-Penney]] · [[QP PS Week 5 - Solutions.pdf|QP PS Week 5 - Solutions]] · [[QP PS Week 5 - Questions.pdf|QP PS Week 5 - Questions]] · [[QP Section 5 - Periodic Potentials and Band Structure.pdf|QP Section 5 - Periodic Potentials and Band Structure]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 5, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "QP", "lec": 5, "strip": true, "word": "section"})
```
> [!summary] In one line
> Free electrons in a box fill discrete levels up to the Fermi energy; in a periodic crystal potential, Bloch's theorem says ψ = u(x)$e^{ikx}$ (so each cell is the last one times $e^{ika}$), periodic boundary conditions give k = 2πn/Na, and the Kronig–Penney model shows the periodicity alone splits E(k) into allowed bands and forbidden gaps at k = nπ/a, which explains metals, semiconductors and insulators.

## 1. Simplifying assumptions
- **Born–Oppenheimer**: nuclei fixed; only electrons move.
- **Independent electrons**: ignore electron–electron forces; each electron moves in the ions' potential.
- **One dimension**: enough to see the key physics.

## 2. Free electrons
- V = 0: ψ = $Ae^{ikx}$ + $Be^{-ikx}$, **E = ħ²k²/2m** (parabolic **dispersion relation**).
- **In a box of length L**: ψ = √(2/L) sin kx, **k = nπ/L**, Eₙ = ħ²π²n²/(2mL²). Same parabola, but only discrete, evenly spaced k (gap π/L). This k is the **crystal momentum**.
- **Filling**: Pauli exclusion allows **two electrons per level** (spin up, $m_{s}$ = +½, and spin down, −½). N electrons fill up to $n_{F}$ = N/2, the **Fermi level**:
$$E_F = \frac{\hbar^2\pi^2}{8m}\left(\frac NL\right)^2$$
- $E_{F}$ depends only on the electron **density** N/L, not on the sample size.
- Example: a 1 cm chain of Na (spacing 3.7 Å, one 3s electron each): 2.7 × 10⁷ electrons, 1.35 × 10⁷ filled levels, $E_{F}$ ≈ 0.69 eV.
- **Metals conduct** because there's always an empty level just above $E_{F}$, so a tiny push changes the state.

## 3. Periodic potentials
- Ion cores make the potential **corrugated** and periodic: **V(x + a) = V(x)**.
- The qualitative results depend on the **periodicity**, not the exact shape, so we can use simple shapes (square barriers, delta functions).
- **Periodic boundary conditions**: after N cells you're back at the start (think of a ring):
$$\psi(x + Na) = \psi(x)$$
- This is the third kind of boundary condition, after bound (ψ → 0) and scattering ($A_{L}$ = 1, $B_{R}$ = 0).

## 4. Bloch's theorem
- By symmetry, neighbouring cells differ by a constant: ψ(x + a) = cψ(x), so ψ(x + Na) = $c^{N}$ψ(x).
- Periodic boundary conditions: $c^{N}$ = 1, so c = $e^{2\pi in/N}$ = $**e^{ika}$** with **k = 2πn/(Na)**, n = 0, ±1, ±2…

> [!important] Bloch's theorem
> Eigenfunctions of a periodic potential are a plane wave times a function with the lattice period:
> $$\psi(x) = u(x)e^{ikx},\quad u(x + a) = u(x)$$
> Equivalently **ψ(x + a) = ψ(x)$e^{ika}$**.

- k is the **crystal wave number**, ħk the **crystal momentum**.
- Each cell's ψ is the previous one **phase-shifted** by $e^{ika}$; |ψ|² is the same in every cell.
- k = 2πn/Na is the free-electron result with L = Na, but spacing 2π/L instead of π/L because both ±k are allowed.

## 5. Kronig–Penney model with delta functions
- Shrink barriers of height h and width b to zero while keeping **V₀ = hb** fixed: V(x) = V₀Σδ(x − na).
- **Slope jump across a delta**: integrate the TISE from −ε to ε:
$$\left.\frac{d\psi}{dx}\right|_{0^+} - \left.\frac{d\psi}{dx}\right|_{0^-} = \frac{2mV_0}{\hbar^2}\psi(0)$$
  ψ stays continuous; ψ' jumps.
- Region I (0 < x < a): $\psi _{I}$ = $Ae^{i\alpha x}$ + $Be^{-i\alpha x}$, α = √(2mE)/ħ. Next cell by Bloch: $\psi _{\text{II}}$(x) = $\psi _{I}$(x − a)$e^{ika}$.
- Continuity of ψ and the slope jump at x = a give a 2 × 2 matrix equation for A, B. Non-zero solutions need **determinant = 0**:
$$\frac{mV_0}{\alpha\hbar^2}\sin\alpha a + \cos\alpha a = \cos ka$$
- **Limits**:
  - V₀ → 0: cos αa = cos ka, so α = k and E = ħ²k²/2m (**free particle**).
  - V₀ → ∞: need sin αa → 0, so αa = nπ and E = n²π²ħ²/(2ma²) (**infinite well of width a**).

## 6. Bands and gaps
- The RHS cos ka is stuck between ±1. Where the LHS (a function of E) lies within ±1 there are solutions: **allowed bands**. Where |LHS| > 1: **band gaps**.
- Plot E against k (take cos⁻¹): close to the free parabola, but **gaps open at k = nπ/a** (the **zone edges**).
- Bigger barrier strength ⇒ wider gaps, flatter bands.
- **Finite-barrier version** (width b, height h, β = √(2m(h − E))/ħ): ((β² − α²)/2αβ) sinh βb sin αa + cosh βb cos αa = cos k(a + b). It reduces to the delta version as b → 0 with hb fixed.

## 7. Metals, semiconductors, insulators
- Fill the discrete k-states in each band (two per state) with the available electrons.
- **Metal**: a band is **partly filled**; empty states sit just above $E_{F}$, so it conducts.
- **Semiconductor**: filled up to the **bottom of a gap**; you must supply more than the gap energy to conduct (a few eV or less, e.g. Si).
- **Insulator**: same, but the gap is large (≳ 3 eV, e.g. diamond).

> [!check] Can you…
> - state periodic boundary conditions and Bloch's theorem in both forms?
> - derive k = 2πn/Na?
> - derive the slope jump across a delta function?
> - set up (not solve) the Kronig–Penney matrix and quote the result?
> - discuss the V₀ → 0 and V₀ → ∞ limits?
> - explain how bands and gaps arise and what makes a metal, semiconductor or insulator?

## 🚦 Rate this section
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[QP Specification|Quantum specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "QP", "lec": 5})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
