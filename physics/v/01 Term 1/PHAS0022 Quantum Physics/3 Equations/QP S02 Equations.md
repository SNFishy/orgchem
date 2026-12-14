---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/QP", "phys/QP/S02"]
module: "QP"
lecture: 2
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S02"]]})
```
> [!tabs]
> [[QP S02 - Steps towards Wave Mechanics|Notes]] [[QP S02 Slides|Slides]] [[QP S02 Definitions|Defs]] **Eqns** [[QP S02 Derivations|Derivs]] [[QP S02 Flashcards|Cards]] [[QP S02 Questions|Questions]] [[QP S01 Equations|◀ S01]] [[QP S03 Equations|S03 ▶]]

# S02 · Equations

> [!lede]
> Steps towards Wave Mechanics · 6 equations · test yourself: [[QP Equation Recall|🧮 Recall]] · [[QP Equation Match|🎯 Match]] · [[QP Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 2, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### TDSE
$$
i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V\Psi
$$
- $Ψ$: wave function ($m^{-1/2}$)
- $V$: potential energy (J)
- $m$: mass (kg)

### TISE
$$
-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V(x)\psi = E\psi
$$
- $ψ$: time-independent wave function ($m^{-1/2}$)
- $E$: energy (J)

### Time evolution of a stationary state
$$
\Psi(x,t) = \psi(x)e^{-iEt/\hbar}
$$
- $E$: energy eigenvalue (J)
- $t$: time (s)

### Wave number in constant potential
$$
k = \frac{\sqrt{2m(E - V_0)}}{\hbar}
$$
- $E$: energy (J)
- $V₀$: constant potential (J)

### General solution, V = V₀ < E
$$
\psi = Ae^{ikx} + Be^{-ikx} = C\cos kx + D\sin kx
$$
- $A, B, C, D$: constants (may be complex) (–)

*C = A + B, D = i(A − B)*

### Free particle dispersion
$$
\hbar\omega = \frac{\hbar^2k^2}{2m}
$$
- $ω$: angular frequency (rad s⁻¹)
- $k$: wave number (m⁻¹)


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
