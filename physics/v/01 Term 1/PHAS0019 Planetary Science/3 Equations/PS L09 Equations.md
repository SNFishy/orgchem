---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/PS", "phys/PS/L09"]
module: "PS"
lecture: 9
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L09"]]})
```
> [!tabs]
> [[PS L09 - Planetary Magnetospheres|Notes]] [[PS L09 Slides|Slides]] [[PS L09 Definitions|Defs]] **Eqns** [[PS L09 Derivations|Derivs]] [[PS L09 Flashcards|Cards]] [[PS L09 Questions|Questions]] [[PS L08 Equations|◀ L08]] [[PS L10 Equations|L10 ▶]]

# L09 · Equations

> [!lede]
> Planetary Magnetospheres · 8 equations · test yourself: [[PS Equation Recall|🧮 Recall]] · [[PS Equation Match|🎯 Match]] · [[PS Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 9, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Lorentz force
$$
m\frac{d\mathbf{v}}{dt} = q(\mathbf{E} + \mathbf{v}\times\mathbf{B})
$$
- $q$: charge (C)
- $\mathbf{v}$: velocity (m s⁻¹)
- $\mathbf{E}$: electric field (V m⁻¹)
- $\mathbf{B}$: magnetic field (T)

*With E = 0, |F| = qvB sin α and the force does no work.*

### Pitch angle
$$
\alpha = \tan^{-1}\left(\frac{v_\perp}{v_\parallel}\right)
$$
- $\alpha$: pitch angle (rad)
- $v_\perp$: speed perpendicular to B (m s⁻¹)
- $v_\parallel$: speed along B (m s⁻¹)

### Gyroradius
$$
r_g = \frac{m v_\perp}{qB}
$$
- $r_g$: gyroradius (Larmor radius) (m)
- $m$: particle mass (kg)

### Gyrofrequency
$$
\omega_g = \frac{qB}{m}
$$
- $\omega_g$: gyrofrequency (rad s⁻¹)

*Independent of speed.*

### Magnetic moment (first adiabatic invariant)
$$
\mu = \frac{\tfrac12 m v_\perp^2}{B} = \text{constant}
$$
- $\mu$: magnetic moment (J T⁻¹)

### Mirror condition
$$
\frac{\sin^2\alpha}{B} = \text{const}\ \Rightarrow\ B_m = \frac{B_0}{\sin^2\alpha_0}
$$
- $B_m$: field at the mirror point (T)
- $B_0$: field where pitch angle is α₀ (T)
- $\alpha_0$: starting pitch angle (rad)

### Magnetopause standoff (pressure balance)
$$
\rho_{sw} v_{sw}^2 = \frac{B_{mp}^2}{2\mu_0}
$$
- $\rho_{sw}$: solar wind mass density (kg m⁻³)
- $v_{sw}$: solar wind speed (m s⁻¹)
- $B_{mp}$: planetary field at the magnetopause (T)

*With a dipole B ∝ r⁻³ this gives $r_{\text{mp}}$ ∝ (ρv²)${}^{-1/6}$. A standard extension of the slides' pressure-balance idea.*

### Synodic period seen from a moon
$$
\frac{1}{P_{\text{syn}}} = \frac{1}{P_{\text{rot}}} - \frac{1}{P_{\text{orb}}}
$$
- $P_{\text{syn}}$: period of the field variation at the moon (h)
- $P_{\text{rot}}$: planet's rotation period (h)
- $P_{\text{orb}}$: moon's orbital period (h)

*Used in PS Exam 2023 Q9.*


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
