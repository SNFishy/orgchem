---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/PS", "phys/PS/L06"]
module: "PS"
lecture: 6
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L06"]]})
```
> [!tabs]
> [[PS L06 - Planetary Interiors|Notes]] [[PS L06 Slides|Slides]] [[PS L06 Definitions|Defs]] **Eqns** [[PS L06 Derivations|Derivs]] [[PS L06 Flashcards|Cards]] [[PS L06 Questions|Questions]] [[PS L05 Equations|◀ L05]] [[PS L07 Equations|L07 ▶]]

# L06 · Equations

> [!lede]
> Planetary Interiors · 9 equations · test yourself: [[PS Equation Recall|🧮 Recall]] · [[PS Equation Match|🎯 Match]] · [[PS Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 6, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Exponential decay
$$
N = N_0 e^{-t/\tau}
$$
- $N$: parent nuclei now (none)
- $N_0$: initial parent nuclei (none)
- $t$: time (s)
- $\tau$: time constant (1/λ) (s)

### Half-life and time constant
$$
t_{1/2} = \tau\ln 2
$$
- $t_{1/2}$: half-life (s)
- $\tau$: time constant (s)

### Radiometric age
$$
t = \tau\ln\left(\frac{n}{N}+1\right)
$$
- $n$: daughter nuclei now (none)
- $N$: parent nuclei now (none)

*Assumes no daughter at t = 0 and a closed system.*

### Gravitational potential energy of a uniform sphere
$$
U = -\frac{3GM^2}{5R}
$$
- $U$: gravitational potential energy (J)
- $M$: mass (kg)
- $R$: radius (m)

### Contraction luminosity
$$
\frac{dU}{dt} = \frac{3GM^2}{5R^2}\frac{dR}{dt}
$$

*Jupiter: 6 × 10¹⁷ W gives dR/dt ≈ 0.6 mm per year.*

### Hydrostatic equilibrium
$$
\frac{dP}{dr} = -\frac{Gm(r)\rho(r)}{r^2}
$$
- $P$: pressure (Pa)
- $m(r)$: mass inside r (kg)
- $\rho$: density (kg m⁻³)

### Hydrostatic equilibrium in mass coordinate
$$
\frac{dP}{dm} = -\frac{Gm}{4\pi r^4}
$$

### Central pressure lower limit
$$
P_c > \frac{GM^2}{8\pi R^4}
$$
- $P_c$: central pressure (Pa)

### Volume to surface area
$$
\frac{V}{A} = \frac{\tfrac43\pi R^3}{4\pi R^2} = \frac{R}{3}
$$

*Heat content ∝ V, heat loss ∝ A, so small planets cool faster.*


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
