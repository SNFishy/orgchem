---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W01"]
module: "EM"
lecture: 1
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W01"]]})
```
> [!tabs]
> [[EM W01 - Charge, Coulomb's Law and Electric Field|Notes]] [[EM W01 Slides|Slides]] [[EM W01 Definitions|Defs]] **Eqns** [[EM W01 Derivations|Derivs]] [[EM W01 Flashcards|Cards]] [[EM W01 Questions|Questions]] [[EM W02 Equations|W02 ▶]]

# W01 · Equations

> [!lede]
> Charge, Coulomb's Law and Electric Field · 15 equations · test yourself: [[EM Equation Recall|🧮 Recall]] · [[EM Equation Match|🎯 Match]] · [[EM Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 1, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Coulomb's law
$$
F = \frac{1}{4\pi\varepsilon_0}\frac{|q_1 q_2|}{r^2}
$$
- $F$: force (N)
- $q_1,q_2$: charges (C)
- $r$: separation (m)
- $\varepsilon_0$: permittivity of free space (F m⁻¹)

### Coulomb constant
$$
k = \frac{1}{4\pi\varepsilon_0} = 8.99\times10^9\ \text{N m}^2\text{C}^{-2}
$$

### Charge quantisation
$$
q = ne
$$
- $n$: integer (none)
- $e$: elementary charge (C)

### Current and charge
$$
I = \frac{dq}{dt}
$$
- $I$: current (A)
- $q$: charge (C)
- $t$: time (s)

### Electric field definition
$$
\mathbf{E} = \frac{\mathbf{F}}{q_0}
$$
- $\mathbf{E}$: electric field (N C⁻¹)
- $q_0$: test charge (C)

### Field of a point charge
$$
E = \frac{1}{4\pi\varepsilon_0}\frac{q}{r^2}
$$

### Dipole moment
$$
p = qd
$$
- $p$: dipole moment (C m)
- $d$: separation (m)

### Dipole field on axis (far away)
$$
E = \frac{1}{2\pi\varepsilon_0}\frac{p}{z^3}
$$
- $z$: distance from dipole centre along the axis (m)

### Torque on a dipole
$$
\boldsymbol{\tau} = \mathbf{p}\times\mathbf{E}
$$
- $\tau$: torque (N m)

### Potential energy of a dipole
$$
U = -\mathbf{p}\cdot\mathbf{E} = -pE\cos\theta
$$
- $U$: potential energy (J)
- $\theta$: angle between p and E (rad)

### Field on the axis of a charged ring
$$
E = \frac{1}{4\pi\varepsilon_0}\frac{Qz}{(z^2+R^2)^{3/2}}
$$
- $Q$: ring charge (C)
- $R$: ring radius (m)
- $z$: distance along the axis (m)

### Field on the axis of a charged disk
$$
E = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{z}{\sqrt{z^2+R^2}}\right)
$$
- $\sigma$: surface charge density (C m⁻²)

### Field of an infinite sheet
$$
E = \frac{\sigma}{2\varepsilon_0}
$$

### Field of an infinite line of charge
$$
E = \frac{\lambda}{2\pi\varepsilon_0 r}
$$
- $\lambda$: linear charge density (C m⁻¹)
- $r$: perpendicular distance (m)

### Acceleration of a charge in a field
$$
\mathbf{a} = \frac{q\mathbf{E}}{m}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
