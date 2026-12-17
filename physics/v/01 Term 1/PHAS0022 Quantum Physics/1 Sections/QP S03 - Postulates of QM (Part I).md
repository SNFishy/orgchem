---
cssclasses: ["oc-page", "oc-site", "oc-book"]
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
> **Notes** [[QP S03 Slides|Slides]] [[QP S03 Definitions|Defs]] [[QP S03 Equations|Eqns]] [[QP S03 Derivations|Derivs]] [[QP S03 Flashcards|Cards]] [[QP S03 Questions|Questions]] [[QP S02 - Steps towards Wave Mechanics|◀ S02]] [[QP S04 - One-Dimensional Time-Independent Problems|S04 ▶]]

# S03 · Postulates of QM (Part I)

> [!lede]
> **Sources:** [[QP PS Week 3 - Solutions.pdf|QP PS Week 3 - Solutions]] · [[QP PS Week 3 - Questions.pdf|QP PS Week 3 - Questions]] · [[QP Section 3 - Postulates of QM (Part I).pdf|QP Section 3 - Postulates of QM (Part I)]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 3, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "QP", "lec": 3, "strip": true, "word": "section"})
```
> [!summary] In one line
> Postulate 1: a wave function holds everything, with |Ψ|² as probability density (so it must be normalisable, continuous, single-valued, with a continuous slope where V is finite). Postulate 2: every observable is a linear Hermitian operator; measurements give its eigenvalues and leave the system in the matching eigenstate. Postulate 3: X̂ = x and P̂ = −iħ d/dx, and every other operator is built from these like the classical formula.

## The five postulates at a glance
| | Says |
|---|---|
| **P1** | A wave function exists and contains all the information |
| **P2** | Observables ↔ linear Hermitian operators; results are eigenvalues |
| **P3** | The exact form of the operators (X̂ = x, P̂ = −iħ d/dx) |
| P4 | What a measurement gives, with what probability (Section 6) |
| P5 | How Ψ evolves in time: the TDSE (Section 6) |

## 1. Postulate 1: the wave function
- "There exists a wave function from which **all possible predictions** about the system can be obtained. It is a **continuous, square-integrable, single-valued** function of the particle coordinates and time."
- Ψ is complex; nobody really knows what it "is". Treat it as the maths that describes the system.
- Notation: **Ψ(r, t)** time-dependent; **ψ(r)** time-independent; **φ** an eigenfunction.

## 2. Born rule: probability
- **|Ψ(x, t)|² dx** = probability of finding the particle between x and x + dx. So |Ψ|² = Ψ*Ψ is the **probability density**.
$$P(a \le x \le b) = \int_a^b|\Psi|^2\,dx$$
- **Normalisation**: the particle must be somewhere, so ∫|Ψ|² dx = 1 over all space.
- If Ψ solves the TDSE so does AΨ. To normalise Ψ': find N = ∫|Ψ'|² dx and use **Ψ = Ψ'/√N**.

## 3. What a valid wave function must satisfy
1. **Continuous and single-valued**, so the probability at each point is unambiguous.
2. **dΨ/dx continuous**, except where V has an **infinite** jump (otherwise ∂²Ψ/∂x² would blow up, implying infinite energy).
3. **Normalisable** (square-integrable): ∫|Ψ|² dx finite. $e^{-x²}$ is fine; $e^{x}$ is not.

## 4. Postulate 2: operators and measurement
- "To each observable is associated a **linear, Hermitian operator**. Its **eigenvalues** are the possible measurement results. **Immediately after** a measurement, the wave function is the **eigenfunction** for the value just found."
- **Eigenvalue equation**: Q̂φₙ = qₙφₙ (φₙ eigenfunctions, qₙ eigenvalues, often labelled by quantum numbers).
- The TISE is one: **Ĥφ = Eφ** with the **Hamiltonian** Ĥ = −(ħ²/2m) d²/dx² + V(x). Its eigenvalues are the allowed energies.
- **Measurement**: start in a general ψ, measure Q, get some qₙ; the state is now φₙ (generally different from ψ). Measuring again **immediately** gives qₙ again for certain.

## 5. Hermitian operators
$$\int f^*\hat Qg\,d\tau = \int g(\hat Qf)^*\,d\tau$$
for well-behaved f, g that vanish at infinity.
- **Why**: Hermitian operators have **real eigenvalues**, and measurement results must be real.
- Proof: put f = g = φₘ; LHS = qₘ∫|φₘ|², RHS = qₘ*∫|φₘ|², so qₘ = qₘ*.
- Results to know:
  - **x** is Hermitian (x is real).
  - **d/dx is not** (integration by parts gives a minus sign).
  - **−iħ d/dx is** (the −i fixes the sign).
  - **d²/dx²** is Hermitian (two integrations by parts).
  - If Ô is Hermitian, so is **Ô²**; so **T̂ = P̂²/2m** is too.

## 6. Linear operators
- Q̂(c₁f₁ + c₂f₂) = c₁Q̂f₁ + c₂Q̂f₂.
- Needed so that **superpositions** of states (like $Ae^{ikx}$ + $Be^{-ikx}$) are valid states.
- Linear: x, d/dx, −iħ d/dx. **Not** linear: f + 2, √f.

## 7. Postulate 3: the operators
| | 1D | 3D |
|---|---|---|
| Position | **X̂ = x** | **R̂ = r** |
| Momentum | **P̂ = −iħ d/dx** | **P̂ = −iħ∇** |
- Other operators: take the **classical formula** and replace r, p by R̂, P̂.
  - **Kinetic energy**: T̂ = P̂²/2m = −(ħ²/2m) d²/dx² (3D: −(ħ²/2m)∇²).
  - **Angular momentum**: L̂ = R̂ × P̂ = −iħ(r × ∇), e.g. $\hat{L}_{z}$ = −iħ(x ∂/∂y − y ∂/∂x).
- **Momentum check**: −iħ d/dx $e^{ikx}$ = ħk $e^{ikx}$, so p = ħk (de Broglie). That's why the sign is −i.
- **Position eigenfunctions** are **Dirac deltas** δ(x − x₀): infinitely sharp at x₀ with ∫δ = 1 and ∫f(x)δ(x − x₀)dx = f(x₀). Then xδ(x − x₀) = x₀δ(x − x₀).

> [!check] Can you…
> - state postulates 1–3?
> - use the Born rule and normalise a wave function?
> - list the conditions on a valid wave function and say why?
> - prove Hermitian operators have real eigenvalues?
> - test whether an operator is Hermitian or linear?
> - build T̂ and L̂ from X̂ and P̂, and explain the sign in P̂?

## 🚦 Rate this section
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[QP Specification|Quantum specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "QP", "lec": 3})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
