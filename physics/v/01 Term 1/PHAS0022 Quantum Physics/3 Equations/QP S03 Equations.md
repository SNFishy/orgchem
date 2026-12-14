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
> [[QP S03 - Postulates of QM (Part I)|Notes]] [[QP S03 Slides|Slides]] [[QP S03 Definitions|Defs]] **Eqns** [[QP S03 Derivations|Derivs]] [[QP S03 Flashcards|Cards]] [[QP S03 Questions|Questions]] [[QP S02 Equations|◀ S02]] [[QP S04 Equations|S04 ▶]]

# S03 · Equations

> [!lede]
> Postulates of QM (Part I) · 9 equations · test yourself: [[QP Equation Recall|🧮 Recall]] · [[QP Equation Match|🎯 Match]] · [[QP Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 3, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Born rule
$$
P(a\le x\le b) = \int_a^b|\Psi(x,t)|^2\,dx
$$
- $Ψ$: wave function ($m^{-1/2}$)
- $a, b$: limits (m)

### Normalisation
$$
\int_{-\infty}^{\infty}|\Psi|^2\,dx = 1
$$
- $Ψ$: wave function ($m^{-1/2}$)

### Eigenvalue equation
$$
\hat Q\phi_n = q_n\phi_n
$$
- $Q̂$: operator (–)
- $φₙ$: eigenfunction (–)
- $qₙ$: eigenvalue (–)

### Hermitian condition
$$
\int f^*\hat Qg\,d\tau = \int g(\hat Qf)^*\,d\tau
$$
- $f, g$: well-behaved functions vanishing at infinity (–)
- $dτ$: volume element (m³)

### Momentum operator
$$
\hat P = -i\hbar\frac{d}{dx}
$$
- $ħ$: reduced Planck constant (J s)

### Kinetic energy operator
$$
\hat T = \frac{\hat P^2}{2m} = -\frac{\hbar^2}{2m}\frac{d^2}{dx^2}
$$
- $m$: mass (kg)

*in 3D, −(ħ²/2m)∇²*

### Hamiltonian
$$
\hat H = -\frac{\hbar^2}{2m}\frac{d^2}{dx^2} + V(x)
$$
- $V$: potential energy (J)

### Angular momentum operator (z)
$$
\hat L_z = -i\hbar\left(x\frac{\partial}{\partial y} - y\frac{\partial}{\partial x}\right)
$$
- $x, y$: coordinates (m)

### Delta function sifting
$$
\int f(x)\delta(x - x_0)\,dx = f(x_0)
$$
- $x₀$: position of the spike (m)


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
