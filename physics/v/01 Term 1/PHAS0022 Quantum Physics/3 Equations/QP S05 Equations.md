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
> [[QP S05 - Periodic Potentials and Band Structure|Notes]] [[QP S05 Slides|Slides]] [[QP S05 Definitions|Defs]] **Eqns** [[QP S05 Derivations|Derivs]] [[QP S05 Flashcards|Cards]] [[QP S05 Questions|Questions]] [[QP S04 Equations|◀ S04]] [[QP S06 Equations|S06 ▶]]

# S05 · Equations

> [!lede]
> Periodic Potentials and Band Structure · 9 equations · test yourself: [[QP Equation Recall|🧮 Recall]] · [[QP Equation Match|🎯 Match]] · [[QP Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 5, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Free electron in a box
$$
k = \frac{n\pi}{L},\quad E_n = \frac{\hbar^2\pi^2n^2}{2mL^2}
$$
- $L$: box length (m)
- $n$: 1, 2, 3… (–)

### Fermi energy (1D)
$$
E_F = \frac{\hbar^2\pi^2}{8m}\left(\frac NL\right)^2
$$
- $N$: number of electrons (–)
- $L$: length (m)

### Periodic boundary condition
$$
\psi(x + Na) = \psi(x)
$$
- $N$: number of cells (–)
- $a$: lattice spacing (m)

### Bloch's theorem
$$
\psi(x) = u(x)e^{ikx},\quad u(x+a) = u(x)
$$
- $u$: lattice-periodic function (–)
- $k$: crystal wave number (m⁻¹)

### Bloch phase shift
$$
\psi(x + a) = \psi(x)e^{ika}
$$
- $a$: lattice spacing (m)

### Allowed crystal wave numbers
$$
k = \frac{2\pi n}{Na}
$$
- $n$: 0, ±1, ±2… (–)

### Slope jump at a delta function
$$
\psi'(0^+) - \psi'(0^-) = \frac{2mV_0}{\hbar^2}\psi(0)
$$
- $V₀$: delta strength (energy × length) (J m)

### Kronig–Penney (delta)
$$
\frac{mV_0}{\alpha\hbar^2}\sin\alpha a + \cos\alpha a = \cos ka
$$
- $α$: √(2mE)/ħ (m⁻¹)
- $V₀$: barrier strength hb (J m)
- $k$: crystal wave number (m⁻¹)

### Kronig–Penney (finite barriers)
$$
\frac{\beta^2 - \alpha^2}{2\alpha\beta}\sinh\beta b\sin\alpha a + \cosh\beta b\cos\alpha a = \cos k(a + b)
$$
- $β$: √(2m(h − E))/ħ (m⁻¹)
- $b$: barrier width (m)
- $h$: barrier height (J)


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
