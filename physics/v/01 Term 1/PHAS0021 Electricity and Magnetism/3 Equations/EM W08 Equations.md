---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W08"]
module: "EM"
lecture: 8
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W08"]]})
```
> [!tabs]
> [[EM W08 - Electromagnetic Induction|Notes]] [[EM W08 Slides|Slides]] [[EM W08 Definitions|Defs]] **Eqns** [[EM W08 Derivations|Derivs]] [[EM W08 Flashcards|Cards]] [[EM W08 Questions|Questions]] [[EM W07 Equations|◀ W07]] [[EM W09 Equations|W09 ▶]]

# W08 · Equations

> [!lede]
> Electromagnetic Induction · 14 equations · test yourself: [[EM Equation Recall|🧮 Recall]] · [[EM Equation Match|🎯 Match]] · [[EM Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 8, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Magnetic flux
$$
\Phi_B = \int\mathbf{B}\cdot d\mathbf{a}
$$
- $\Phi_B$: magnetic flux (Wb)

### Gauss's law for magnetism
$$
\oint\mathbf{B}\cdot d\mathbf{a} = 0,\qquad \nabla\cdot\mathbf{B} = 0
$$

### Stokes' theorem
$$
\oint\mathbf{B}\cdot d\mathbf{s} = \int(\nabla\times\mathbf{B})\cdot d\mathbf{a}
$$

### Displacement current
$$
I_d = \varepsilon_0\frac{d\Phi_E}{dt}
$$
- $I_d$: displacement current (A)
- $\Phi_E$: electric flux (V m)

### Ampère–Maxwell law
$$
\oint\mathbf{B}\cdot d\mathbf{s} = \mu_0 I + \mu_0\varepsilon_0\frac{d\Phi_E}{dt}
$$

### Ampère–Maxwell (differential)
$$
\nabla\times\mathbf{B} = \mu_0\mathbf{J} + \mu_0\varepsilon_0\frac{\partial\mathbf{E}}{\partial t}
$$

### Faraday's law
$$
\mathcal{E} = \oint\mathbf{E}\cdot d\mathbf{s} = -\frac{d\Phi_B}{dt}
$$

### Faraday's law (differential)
$$
\nabla\times\mathbf{E} = -\frac{\partial\mathbf{B}}{\partial t}
$$

### Flux through a loop near a long wire
$$
\Phi_B = \frac{\mu_0 Ib}{2\pi}\ln\left(1+\frac{e}{c}\right)
$$
- $b$: side parallel to the wire (m)
- $e$: side perpendicular to the wire (m)
- $c$: distance of the near side (m)

### Sliding bar EMF
$$
\mathcal{E} = Blv
$$
- $l$: bar length (m)
- $v$: speed (m s⁻¹)

### Rotating bar EMF
$$
\mathcal{E} = \tfrac12 B\omega l^2
$$
- $\omega$: angular speed (rad s⁻¹)

### Self-induced EMF
$$
\mathcal{E}_L = -L\frac{dI}{dt}
$$
- $L$: inductance (H)

### Solenoid inductance
$$
L = \frac{\mu_0N^2A}{l}
$$
- $N$: turns (none)
- $A$: cross-sectional area (m²)
- $l$: length (m)

### Displacement current in a capacitor
$$
I_d = C\frac{dV}{dt}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
