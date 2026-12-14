---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/PS", "phys/PS/L04"]
module: "PS"
lecture: 4
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L04"]]})
```
> [!tabs]
> [[PS L04 - Minor Bodies|Notes]] [[PS L04 Slides|Slides]] [[PS L04 Definitions|Defs]] **Eqns** [[PS L04 Derivations|Derivs]] [[PS L04 Flashcards|Cards]] [[PS L04 Questions|Questions]] [[PS L03 Equations|◀ L03]] [[PS L05 Equations|L05 ▶]]

# L04 · Equations

> [!lede]
> Minor Bodies · 7 equations · test yourself: [[PS Equation Recall|🧮 Recall]] · [[PS Equation Match|🎯 Match]] · [[PS Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 4, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Hill sphere radius (no need to learn)
$$
r_H \approx a(1-e)\sqrt[3]{\frac{m_2}{3(m_1+m_2)}}
$$
- $r_H$: Hill radius (m)
- $a$: semi-major axis (m)
- $e$: eccentricity (none)
- $m_1$: primary mass (kg)
- $m_2$: secondary mass (kg)

### Radiation pressure parameter
$$
\beta = \frac{F_{\text{rad}}}{F_{\text{grav}}}
$$
- $\beta$: ratio of forces (none)
- $F_{\text{rad}}$: radiation pressure force (N)
- $F_{\text{grav}}$: solar gravitational force (N)

*β < 1 bound, β = 1 straight line, β > 1 escapes. Independent of distance.*

### Radiation flux at distance R
$$
f = \frac{L_\odot}{4\pi R^2}
$$
- $f$: flux (W m⁻²)
- $L_\odot$: solar luminosity (W)
- $R$: distance from the Sun (m)

### Radiation pressure on an absorber
$$
P_{\text{rad}} = \frac{f}{c}
$$
- $P_{\text{rad}}$: radiation pressure (Pa)
- $f$: flux (W m⁻²)
- $c$: speed of light (m s⁻¹)

### Solar wind dynamic pressure
$$
P_{\text{dyn}} = \rho V^2
$$
- $\rho$: mass density (kg m⁻³)
- $V$: flow speed (m s⁻¹)

### Equilibrium temperature of a small body
$$
T_e = \left(\frac{F(1-A)}{4\sigma R^2}\right)^{1/4}
$$
- $T_e$: equilibrium temperature (K)
- $F$: solar constant at 1 AU (1370) (W m⁻²)
- $A$: albedo (none)
- $\sigma$: Stefan's constant (W m⁻² K⁻⁴)
- $R$: distance from the Sun (AU)

*Assumes a fast-rotating sphere radiating from its whole surface.*

### Total orbital energy
$$
E = -\frac{GMm}{2a}
$$
- $E$: total energy (J)
- $a$: semi-major axis (m)

*Depends only on a (from PS Sheet 2).*


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
