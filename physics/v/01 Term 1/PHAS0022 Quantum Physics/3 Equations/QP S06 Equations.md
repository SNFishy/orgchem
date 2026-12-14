---
cssclasses: ["oc-page", "oc-site", "oc-book"]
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
> [[QP S06 - Postulates of QM (Part II)|Notes]] [[QP S06 Slides|Slides]] [[QP S06 Definitions|Defs]] **Eqns** [[QP S06 Derivations|Derivs]] [[QP S06 Flashcards|Cards]] [[QP S06 Questions|Questions]] [[QP S05 Equations|◀ S05]] [[QP S07 Equations|S07 ▶]]

# S06 · Equations

> [!lede]
> Postulates of QM (Part II) · 9 equations · test yourself: [[QP Equation Recall|🧮 Recall]] · [[QP Equation Match|🎯 Match]] · [[QP Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 6, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Orthonormality
$$
\int\phi_n^*\phi_m\,d\tau = \delta_{nm}
$$
- $φₙ$: eigenfunctions (–)
- $δₙₘ$: Kronecker delta (–)

### Expansion in eigenfunctions
$$
\psi = \sum_na_n\phi_n,\quad a_n = \int\phi_n^*\psi\,d\tau
$$
- $aₙ$: expansion coefficient (–)

### Postulate 4 probability
$$
P(q_n) = |a_n|^2,\quad \sum_n|a_n|^2 = 1
$$
- $qₙ$: eigenvalue (–)

### Expectation value
$$
\langle Q\rangle = \int\psi^*\hat Q\psi\,d\tau = \sum_n|a_n|^2q_n
$$
- $Q̂$: operator (–)

### Canonical commutator
$$
[\hat X, \hat P_x] = i\hbar
$$
- $X̂$: position operator (–)
- $P̂_x$: momentum operator (–)

### Time evolution of a superposition
$$
\Psi(x,t) = \sum_na_n\phi_n(x)e^{-iE_nt/\hbar}
$$
- $Eₙ$: energy eigenvalues (J)

### Rate of change of an expectation value
$$
\frac{d\langle Q\rangle}{dt} = \frac{i}{\hbar}\langle[\hat H, \hat Q]\rangle
$$
- $Ĥ$: Hamiltonian (–)
- $Q̂$: time-independent operator (–)

### First-order perturbation shift
$$
E_n^{(1)} = \int\phi_n^{(0)*}\hat H'\phi_n^{(0)}\,d\tau
$$
- $Ĥ'$: perturbation (J)
- $φₙ⁽⁰⁾$: unperturbed eigenfunction (–)

### Standard deviation
$$
\sigma_Q = \sqrt{\langle Q^2\rangle - \langle Q\rangle^2}
$$
- $σ_Q$: uncertainty in Q (–)


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
