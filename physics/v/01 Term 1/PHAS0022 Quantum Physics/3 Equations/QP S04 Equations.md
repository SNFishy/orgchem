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
> [[QP S04 - One-Dimensional Time-Independent Problems|Notes]] [[QP S04 Slides|Slides]] [[QP S04 Definitions|Defs]] **Eqns** [[QP S04 Derivations|Derivs]] [[QP S04 Flashcards|Cards]] [[QP S04 Questions|Questions]] [[QP S03 Equations|◀ S03]] [[QP S05 Equations|S05 ▶]]

# S04 · Equations

> [!lede]
> One-Dimensional Time-Independent Problems · 11 equations · test yourself: [[QP Equation Recall|🧮 Recall]] · [[QP Equation Match|🎯 Match]] · [[QP Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 4, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Infinite well energies (width 2a)
$$
E_n = \frac{\hbar^2\pi^2n^2}{8ma^2}
$$
- $n$: quantum number 1, 2, 3… (–)
- $a$: half-width (m)
- $m$: mass (kg)

*for width L: Eₙ = ħ²π²n²/(2mL²)*

### Infinite well wave functions (0 to L)
$$
\psi_n = \sqrt{\frac2L}\sin\frac{n\pi x}{L}
$$
- $L$: well width (m)

### Decay constant
$$
\kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}
$$
- $V₀$: barrier height (J)
- $E$: energy (J)

### Finite well conditions
$$
k\tan ka = \kappa\ \ (\text{even}),\qquad -k\cot ka = \kappa\ \ (\text{odd})
$$
- $k$: inside wave number (m⁻¹)
- $κ$: outside decay constant (m⁻¹)
- $a$: half-width (m)

### Probability flux
$$
\Gamma = -\frac{i\hbar}{2m}\left(\Psi^*\frac{\partial\Psi}{\partial x} - \Psi\frac{\partial\Psi^*}{\partial x}\right)
$$
- $Γ$: flux (s⁻¹)

*for $Ae^{ikx}$, Γ = |A|²ħk/m*

### Step reflection (E > V₀)
$$
R = \frac{(k - k_{II})^2}{(k + k_{II})^2}
$$
- $k$: incident wave number (m⁻¹)
- $k_II$: transmitted wave number (m⁻¹)

### Step transmission (E > V₀)
$$
T = \frac{4kk_{II}}{(k + k_{II})^2}
$$
- $k, k_II$: wave numbers either side (m⁻¹)

### Tunnelling probability (thick barrier)
$$
T \approx \frac{16E(V_0 - E)}{V_0^2}e^{-2\kappa a}
$$
- $a$: barrier width (m)
- $κ$: decay constant (m⁻¹)

### Oscillator energies
$$
E_n = \hbar\omega_0\left(n + \tfrac12\right)
$$
- $ω₀$: classical angular frequency √(K/m) (rad s⁻¹)
- $n$: 0, 1, 2… (–)

### Oscillator wave functions
$$
\psi_n = A_nH_n(y)e^{-y^2/2},\quad y = \sqrt{\frac{m\omega_0}{\hbar}}x
$$
- $Hₙ$: Hermite polynomial (–)
- $Aₙ$: normalisation (–)

### Hermite equation
$$
H'' - 2yH' + (\alpha - 1)H = 0,\quad \alpha = \frac{2E}{\hbar\omega_0}
$$
- $α$: scaled energy (–)


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
