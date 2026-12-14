---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/QP", "phys/QP/S09"]
module: "QP"
lecture: 9
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S09"]]})
```
> [!tabs]
> [[QP S09 - Electron Spin and Total Angular Momentum|Notes]] [[QP S09 Slides|Slides]] [[QP S09 Definitions|Defs]] **Eqns** [[QP S09 Derivations|Derivs]] [[QP S09 Flashcards|Cards]] [[QP S09 Questions|Questions]] [[QP S08 Equations|◀ S08]] [[QP S10 Equations|S10 ▶]]

# S09 · Equations

> [!lede]
> Electron Spin and Total Angular Momentum · 12 equations · test yourself: [[QP Equation Recall|🧮 Recall]] · [[QP Equation Match|🎯 Match]] · [[QP Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 9, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Bohr magneton
$$
\mu_B = \frac{e\hbar}{2m_e}
$$
- $e$: elementary charge (C)
- $m_e$: electron mass (kg)
- $\hbar$: reduced Planck constant (J s)

### Orbital magnetic moment
$$
\vec\mu = -\frac{\mu_B}{\hbar}\vec L
$$
- $\vec\mu$: magnetic moment (J T⁻¹)
- $\vec L$: orbital angular momentum (J s)

### Magnetic potential energy
$$
V = -\vec\mu\cdot\vec B
$$
- $\vec B$: magnetic field (T)

### Magnetic Hamiltonian (orbital)
$$
\hat H_{\text{mag}} = \frac{\mu_B}{\hbar}B_z\hat L_z
$$
- $B_z$: field along z (T)

### Zeeman shift (orbital)
$$
\Delta E = m_l\mu_B B_z
$$
- $m_l$: magnetic quantum number (–)

### Stern–Gerlach force
$$
F = \mu_z\frac{\partial B}{\partial z}
$$
- $\mu_z$: z-component of magnetic moment (J T⁻¹)

### Spin eigenvalues
$$
\hat S^2\chi = s(s+1)\hbar^2\chi,\qquad \hat S_z\chi = m_s\hbar\chi
$$
- $s$: spin quantum number (–)
- $m_s$: magnetic spin quantum number (–)

### Spin commutator
$$
[\hat S_x, \hat S_y] = i\hbar\hat S_z
$$
- $\hat S_i$: spin components (J s)

### Spin magnetic moment
$$
\hat{\vec\mu}_s = -g_s\frac{\mu_B}{\hbar}\hat{\vec S}
$$
- $g_s$: spin g-factor (= 2) (–)

### Hamiltonian in a field with spin
$$
\hat H = \hat H^{(0)} + \frac{\mu_B B}{\hbar}\left(\hat L_z + 2\hat S_z\right)
$$
- $\hat H^{(0)}$: field-free Hamiltonian (J)

### Energy shift with spin
$$
\Delta E = (m_l + 2m_s)\mu_B B
$$
- $m_s$: ±½ (–)

### Total angular momentum quantum number
$$
j = \left|l - \tfrac12\right|,\ l + \tfrac12;\qquad m_j = -j, \dots, +j
$$
- $j$: total angular momentum quantum number (–)


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
