---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W05"]
module: "EM"
lecture: 5
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W05"]]})
```
> [!tabs]
> [[EM W05 - Dielectrics, Current, Resistance and Circuits|Notes]] [[EM W05 Slides|Slides]] [[EM W05 Definitions|Defs]] **Eqns** [[EM W05 Derivations|Derivs]] [[EM W05 Flashcards|Cards]] [[EM W05 Questions|Questions]] [[EM W04 Equations|◀ W04]] [[EM W06 Equations|W06 ▶]]

# W05 · Equations

> [!lede]
> Dielectrics, Current, Resistance and Circuits · 18 equations · test yourself: [[EM Equation Recall|🧮 Recall]] · [[EM Equation Match|🎯 Match]] · [[EM Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 5, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Polarisation (linear dielectric)
$$
\mathbf{P} = \chi\varepsilon_0\mathbf{E}
$$
- $\mathbf{P}$: polarisation (C m⁻²)
- $\chi$: electric susceptibility (none)

### Permittivity
$$
\varepsilon = \varepsilon_r\varepsilon_0,\qquad \varepsilon_r = 1+\chi
$$

### Capacitance with a dielectric
$$
C = \varepsilon_r C_0
$$

### Energy density in a dielectric
$$
u = \tfrac12\varepsilon_r\varepsilon_0E^2
$$

### Current
$$
I = \frac{dq}{dt}
$$

### Current from drift velocity
$$
I = nAv_dq
$$
- $n$: carrier number density (m⁻³)
- $A$: cross-sectional area (m²)
- $v_d$: drift velocity (m s⁻¹)
- $q$: carrier charge (C)

### Current density
$$
\mathbf{J} = nq\mathbf{v}_d,\qquad I = \int\mathbf{J}\cdot d\mathbf{a}
$$
- $\mathbf{J}$: current density (A m⁻²)

### Continuity equation
$$
\nabla\cdot\mathbf{J} = -\frac{\partial\rho}{\partial t}
$$

### Ohm's law
$$
V = IR
$$

### Resistance from resistivity
$$
R = \rho\frac{L}{A}
$$
- $\rho$: resistivity (Ω m)
- $L$: length (m)

### Microscopic Ohm's law
$$
\mathbf{J} = \sigma\mathbf{E}
$$
- $\sigma$: conductivity ((Ω m)⁻¹)

### Resistors in series and parallel
$$
R_s = \sum R_i,\qquad \frac{1}{R_p} = \sum\frac{1}{R_i}
$$

### Power dissipated
$$
P = IV = I^2R = \frac{V^2}{R}
$$

### Terminal voltage
$$
V = \varepsilon - Ir
$$
- $\varepsilon$: emf (V)
- $r$: internal resistance (Ω)

### Kirchhoff's rules
$$
\sum_{\text{loop}}\Delta V = 0,\qquad \sum I_{\text{in}} = \sum I_{\text{out}}
$$

### RC charging
$$
q(t) = C\varepsilon\left(1 - e^{-t/RC}\right),\qquad I(t) = \frac{\varepsilon}{R}e^{-t/RC}
$$

### RC discharging
$$
q(t) = Q_0 e^{-t/RC}
$$

### Torque and energy of a dipole
$$
\boldsymbol\tau = \mathbf{p}\times\mathbf{E},\qquad U = -\mathbf{p}\cdot\mathbf{E}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
