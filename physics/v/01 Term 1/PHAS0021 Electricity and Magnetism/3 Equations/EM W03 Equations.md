---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W03"]
module: "EM"
lecture: 3
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W03"]]})
```
> [!tabs]
> [[EM W03 - Electric Potential and Potential Energy|Notes]] [[EM W03 Slides|Slides]] [[EM W03 Definitions|Defs]] **Eqns** [[EM W03 Derivations|Derivs]] [[EM W03 Flashcards|Cards]] [[EM W03 Questions|Questions]] [[EM W02 Equations|◀ W02]] [[EM W04 Equations|W04 ▶]]

# W03 · Equations

> [!lede]
> Electric Potential and Potential Energy · 16 equations · test yourself: [[EM Equation Recall|🧮 Recall]] · [[EM Equation Match|🎯 Match]] · [[EM Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 3, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Potential energy of two point charges
$$
U = \frac{1}{4\pi\varepsilon_0}\frac{q_1q_2}{r}
$$
- $U$: potential energy (J)
- $r$: separation (m)

### Potential of a point charge
$$
V = \frac{1}{4\pi\varepsilon_0}\frac{q}{r}
$$
- $V$: potential (V)

### Energy and potential
$$
U = qV,\qquad \Delta U = q\Delta V
$$

### Potential difference from field
$$
V(b) - V(a) = -\int_a^b \mathbf{E}\cdot d\mathbf{s}
$$

### Work done by the field
$$
W = q\int_a^b \mathbf{E}\cdot d\mathbf{s} = -\Delta U
$$

### Field from potential
$$
\mathbf{E} = -\nabla V
$$

### Uniform field between plates
$$
E = \frac{\Delta V}{d}
$$
- $d$: plate separation (m)

### Potential of several charges
$$
V = \frac{1}{4\pi\varepsilon_0}\sum_j \frac{q_j}{r_j}
$$

### Potential of a continuous distribution
$$
V = \frac{1}{4\pi\varepsilon_0}\int \frac{\rho\,d\tau}{r}
$$
- $\rho$: charge density (C m⁻³)
- $d\tau$: volume element (m³)

### Dipole potential
$$
V = \frac{1}{4\pi\varepsilon_0}\frac{p\cos\theta}{r^2}
$$
- $p$: dipole moment (C m)
- $\theta$: angle from the dipole axis (rad)

### Energy of a system of point charges
$$
U = \frac{1}{4\pi\varepsilon_0}\sum_{i<j}\frac{q_iq_j}{r_{ij}}
$$

### Self-energy of a uniform sphere
$$
U = \frac{3}{5}\frac{Q^2}{4\pi\varepsilon_0 a}
$$

### Potential on the axis of a ring
$$
V = \frac{1}{4\pi\varepsilon_0}\frac{Q}{\sqrt{x^2+a^2}}
$$

### Potential on the axis of a disk
$$
V = \frac{\sigma}{2\varepsilon_0}\left(\sqrt{x^2+a^2}-x\right)
$$

### Gradient in spherical coordinates
$$
\nabla V = \frac{\partial V}{\partial r}\hat{r} + \frac{1}{r}\frac{\partial V}{\partial \theta}\hat{\theta} + \frac{1}{r\sin\theta}\frac{\partial V}{\partial \phi}\hat{\phi}
$$

### Gradient in cylindrical coordinates
$$
\nabla V = \frac{\partial V}{\partial \rho}\hat{\rho} + \frac{1}{\rho}\frac{\partial V}{\partial \phi}\hat{\phi} + \frac{\partial V}{\partial z}\hat{z}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
