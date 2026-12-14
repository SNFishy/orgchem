---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W06"]
module: "EM"
lecture: 6
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W06"]]})
```
> [!tabs]
> [[EM W06 - Magnetic Fields and Magnetic Forces|Notes]] [[EM W06 Slides|Slides]] [[EM W06 Definitions|Defs]] **Eqns** [[EM W06 Derivations|Derivs]] [[EM W06 Flashcards|Cards]] [[EM W06 Questions|Questions]] [[EM W05 Equations|◀ W05]] [[EM W07 Equations|W07 ▶]]

# W06 · Equations

> [!lede]
> Magnetic Fields and Magnetic Forces · 19 equations · test yourself: [[EM Equation Recall|🧮 Recall]] · [[EM Equation Match|🎯 Match]] · [[EM Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 6, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Magnetic force on a charge
$$
\mathbf{F}_B = q\mathbf{v}\times\mathbf{B}
$$
- $q$: charge (C)
- $\mathbf{v}$: velocity (m s⁻¹)
- $\mathbf{B}$: magnetic field (T)

### Lorentz force
$$
\mathbf{F} = q(\mathbf{E} + \mathbf{v}\times\mathbf{B})
$$

### Radius of circular motion
$$
r = \frac{mv}{|q|B}
$$

### Cyclotron period and frequency
$$
T = \frac{2\pi m}{|q|B},\qquad \omega = \frac{|q|B}{m}
$$

### Velocity selector
$$
v = \frac{E}{B}
$$

### Mass spectrometer
$$
\frac{q}{m} = \frac{E}{rBB_0}
$$
- $B_0$: field in the deflection region (T)
- $r$: radius of the path (m)

### Hall voltage
$$
V_H = \frac{IB}{nqt}
$$
- $V_H$: Hall voltage (V)
- $n$: carrier density (m⁻³)
- $t$: thickness along B (m)

### Hall coefficient
$$
R_H = \frac{1}{nq}
$$

### Force on a straight wire
$$
\mathbf{F} = I\mathbf{L}\times\mathbf{B}
$$

### Force on a general wire
$$
\mathbf{F} = I\int d\mathbf{s}\times\mathbf{B}
$$

### Torque on a current loop
$$
\boldsymbol\tau = \mathbf{m}\times\mathbf{B},\qquad |\tau| = NIAB\sin\theta
$$

### Magnetic dipole moment
$$
\mathbf{m} = NI\mathbf{A}
$$
- $N$: number of turns (none)
- $A$: loop area (m²)

### Energy of a magnetic dipole
$$
U = -\mathbf{m}\cdot\mathbf{B}
$$

### Biot–Savart law
$$
d\mathbf{B} = \frac{\mu_0}{4\pi}\frac{I\,d\mathbf{s}\times\hat{\mathbf{r}}}{r^2}
$$
- $\mu_0$: permeability of free space (H m⁻¹)

### Finite straight wire
$$
B = \frac{\mu_0 I}{4\pi a}(\cos\theta_1-\cos\theta_2)
$$

### Long straight wire
$$
B = \frac{\mu_0 I}{2\pi a}
$$
- $a$: perpendicular distance (m)

### Field on the axis of a loop
$$
B_x = \frac{\mu_0 IR^2}{2(x^2+R^2)^{3/2}}
$$

### Field at the centre of a loop
$$
B = \frac{\mu_0 I}{2R}
$$

### Far field of a loop (dipole)
$$
B \approx \frac{\mu_0}{4\pi}\frac{2m}{x^3}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
