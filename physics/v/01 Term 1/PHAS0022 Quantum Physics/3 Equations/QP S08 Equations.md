---
cssclasses: ["oc-page", "oc-site", "oc-book"]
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
> [[QP S08 - 3D Potentials and the Hydrogen Atom|Notes]] [[QP S08 Slides|Slides]] [[QP S08 Definitions|Defs]] **Eqns** [[QP S08 Derivations|Derivs]] [[QP S08 Flashcards|Cards]] [[QP S08 Questions|Questions]] [[QP S07 Equations|◀ S07]] [[QP S09 Equations|S09 ▶]]

# S08 · Equations

> [!lede]
> 3D Potentials and the Hydrogen Atom · 10 equations · test yourself: [[QP Equation Recall|🧮 Recall]] · [[QP Equation Match|🎯 Match]] · [[QP Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 8, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### 3D box energies
$$
E = \frac{\hbar^2\pi^2}{2mL^2}(n_x^2 + n_y^2 + n_z^2)
$$
- $L$: box side (m)
- $n_x, n_y, n_z$: 1, 2, 3… (–)

### Hydrogen-like Hamiltonian
$$
\hat H = -\frac{\hbar^2}{2m}\nabla^2 - \frac{Ze^2}{4\pi\varepsilon_0r}
$$
- $Z$: nuclear charge number (–)
- $r$: electron–nucleus distance (m)

### Laplacian with L²
$$
\nabla^2 = \frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial}{\partial r}\right) - \frac{\hat L^2}{\hbar^2r^2}
$$
- $L̂²$: angular momentum squared (J² s²)

### Effective potential
$$
V_{\rm eff} = -\frac{Ze^2}{4\pi\varepsilon_0r} + \frac{l(l+1)\hbar^2}{2mr^2}
$$
- $l$: orbital quantum number (–)

### Bohr radius
$$
a_0 = \frac{4\pi\varepsilon_0\hbar^2}{m_ee^2}
$$
- $a₀$: 5.29 × 10⁻¹¹ m (m)

### Hartree energy
$$
E_H = \frac{e^2}{4\pi\varepsilon_0a_0} = 27.2\ \text{eV}
$$
- $E_H$: atomic unit of energy (J)

### Hydrogen energy levels
$$
E_n = -\frac{Z^2E_H}{2n^2} = -\frac{13.6\ \text{eV}\,Z^2}{n^2}
$$
- $n$: principal quantum number (–)

### Hydrogenic ground state
$$
R_{10} = 2\left(\frac{Z}{a_0}\right)^{3/2}e^{-Zr/a_0}
$$
- $Z$: nuclear charge number (–)

### Radial expectation value
$$
\langle f(r)\rangle = \int_0^\infty f(r)|R(r)|^2r^2\,dr
$$
- $R$: radial function ($m^{-3/2}$)

### 3D oscillator energies
$$
E = \hbar\omega_0\left(n_x + n_y + n_z + \tfrac32\right)
$$
- $ω₀$: angular frequency (rad s⁻¹)


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
