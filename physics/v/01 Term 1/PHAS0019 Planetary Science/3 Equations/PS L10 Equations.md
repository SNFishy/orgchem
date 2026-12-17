---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/PS", "phys/PS/L10"]
module: "PS"
lecture: 10
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L10"]]})
```
> [!tabs]
> [[PS L10 - Planetary Atmospheres|Notes]] [[PS L10 Slides|Slides]] [[PS L10 Definitions|Defs]] **Eqns** [[PS L10 Derivations|Derivs]] [[PS L10 Flashcards|Cards]] [[PS L10 Questions|Questions]] [[PS L09 Equations|◀ L09]] [[PS L11 Equations|L11 ▶]]

# L10 · Equations

> [!lede]
> Planetary Atmospheres · 13 equations · test yourself: [[PS Equation Recall|🧮 Recall]] · [[PS Equation Match|🎯 Match]] · [[PS Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 10, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Effective temperature of a planet
$$
T_e = \left[\frac{F(1-A)}{4\sigma R^2}\right]^{1/4}
$$
- $T_e$: effective (equilibrium) temperature (K)
- $F$: solar constant at 1 AU (W m⁻²)
- $A$: albedo (–)
- $\sigma$: Stefan's constant 5.67 × 10⁻⁸ (W m⁻² K⁻⁴)
- $R$: distance from the Sun (AU)

*From $4\pi a²\sigma T_{e}$⁴ = πa²F(1 − A)/R². The radius a cancels.*

### Radiative balance
$$
4\pi a^2 \sigma T_e^4 = \pi a^2 \frac{F(1-A)}{R^2}
$$
- $a$: radius of the body (m)

*Emits from the whole surface, absorbs over the projected disk.*

### Stefan–Boltzmann law
$$
\frac{P}{\text{area}} = \sigma T^4
$$
- $P$: radiated power (W)
- $T$: temperature (K)

### Solar constant (flux at distance d)
$$
F = \frac{L_\odot}{4\pi d^2}
$$
- $L_\odot$: luminosity of the Sun (W)
- $d$: distance from the Sun (m)

*L☉ = σT⁴ × 4πR☉² ≈ 3.85 × 10²⁶ W; F(1 AU) ≈ 1370 W m⁻². Inverse square law.*

### Scale height
$$
H = \frac{kT}{mg}
$$
- $H$: scale height (m)
- $k$: Boltzmann constant 1.38 × 10⁻²³ (J K⁻¹)
- $T$: temperature (K)
- $m$: mean molecular mass (kg)
- $g$: gravitational acceleration (m s⁻²)

### Pressure with altitude
$$
p = p_0 e^{-z/H}
$$
- $p$: pressure at altitude z (Pa)
- $p_0$: surface pressure (Pa)
- $z$: altitude (m)

*Isothermal atmosphere, constant g. Density follows the same law.*

### Hydrostatic equilibrium
$$
\frac{dp}{dz} = -\rho g
$$
- $\rho$: gas density (kg m⁻³)

### Ideal gas density
$$
\rho = \frac{pm}{kT}
$$
- $m$: mean molecular mass (kg)

### Mass of an atmosphere
$$
M_{atm} = \frac{4\pi R^2 p_0}{g}
$$
- $M_{atm}$: mass of the atmosphere (kg)
- $R$: radius of the body (m)

*Surface pressure = weight of the air column per unit area.*

### Lapse rate
$$
\Gamma = -\frac{dT}{dz},\qquad \Gamma_d = \frac{g}{c_p} \approx 10\ \text{K km}^{-1}
$$
- $\Gamma$: lapse rate (K m⁻¹)
- $c_p$: specific heat capacity at constant pressure (J kg⁻¹ K⁻¹)

*The slides only need the definition and the ~10 °C/km value; $\Gamma _{d}$ = g/$c_{p}$ is the standard result.*

### Plasma frequency
$$
\omega_p = \sqrt{\frac{N_e e^2}{\varepsilon_0 m_e}}
$$
- $\omega_p$: plasma frequency (rad s⁻¹)
- $N_e$: electron number density (m⁻³)
- $e$: electron charge (C)
- $m_e$: electron mass (kg)

*No need to learn. Waves with ω ≤ $\omega _{p}$ are reflected.*

### Coriolis force
$$
\mathbf{F}_c = -2m\,\boldsymbol{\Omega}\times\mathbf{v}
$$
- $\boldsymbol{\Omega}$: planet's angular velocity (rad s⁻¹)
- $\mathbf{v}$: velocity in the rotating frame (m s⁻¹)

*Know the definition; no need to learn the formula.*

### Coriolis frequency and inertial circle radius
$$
f = 2\Omega\sin\phi,\qquad R = \frac{v}{f}
$$
- $f$: Coriolis frequency (rad s⁻¹)
- $\phi$: latitude (rad)
- $R$: radius of the inertial circle (m)


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
