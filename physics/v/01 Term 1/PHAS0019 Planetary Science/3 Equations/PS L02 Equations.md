---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/PS", "phys/PS/L02"]
module: "PS"
lecture: 2
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L02"]]})
```
> [!tabs]
> [[PS L02 - Orbital Dynamics and Tidal Effects|Notes]] [[PS L02 Slides|Slides]] [[PS L02 Definitions|Defs]] **Eqns** [[PS L02 Derivations|Derivs]] [[PS L02 Flashcards|Cards]] [[PS L02 Questions|Questions]] [[PS L01 Equations|◀ L01]] [[PS L03 Equations|L03 ▶]]

# L02 · Equations

> [!lede]
> Orbital Dynamics and Tidal Effects · 13 equations · test yourself: [[PS Equation Recall|🧮 Recall]] · [[PS Equation Match|🎯 Match]] · [[PS Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 2, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Eccentricity of an ellipse
$$
e = \sqrt{1 - \frac{b^2}{a^2}}
$$
- $e$: eccentricity (none)
- $a$: semi-major axis (m or AU)
- $b$: semi-minor axis (m or AU)

### Periapsis and apoapsis distances
$$
r_p = a(1-e), \qquad r_a = a(1+e)
$$
- $r_p$: periapsis distance (AU)
- $r_a$: apoapsis distance (AU)
- $a$: semi-major axis (AU)
- $e$: eccentricity (none)

### Orbit equation (polar form)
$$
r = \frac{a(1-e^2)}{1 + e\cos\theta}
$$
- $r$: distance from the focus (m)
- $\theta$: true anomaly (rad)

*r is measured between centres of mass.*

### Kepler's second law (rate of sweeping area)
$$
\frac{dA}{dt} = \frac{1}{2}r^2\frac{d\theta}{dt} = \frac{L}{2m}
$$
- $A$: area swept (m²)
- $L$: angular momentum (kg m² s⁻¹)
- $m$: orbiting mass (kg)

### Kepler's third law
$$
P^2 = \frac{4\pi^2}{GM}a^3
$$
- $P$: orbital period (s)
- $G$: gravitational constant (N m² kg⁻²)
- $M$: central mass (kg)
- $a$: semi-major axis (m)

### Kepler's third law in years and AU
$$
P = a^{3/2}
$$
- $P$: period (years)
- $a$: semi-major axis (AU)

*Only for bodies orbiting the Sun.*

### Angular momentum of an elliptical orbit
$$
L^2 = a(1-e^2)\,GMm^2
$$
- $L$: orbital angular momentum (kg m² s⁻¹)
- $m$: orbiting mass (kg)

### Angular velocity ratio, perihelion to aphelion
$$
\frac{\omega_p}{\omega_a} = \frac{r_a^2}{r_p^2} = \frac{(1+e)^2}{(1-e)^2}
$$
- $\omega_p$: angular velocity at perihelion (rad s⁻¹)
- $\omega_a$: angular velocity at aphelion (rad s⁻¹)

### Differential (tidal) acceleration
$$
\Delta a_g \approx \pm\frac{2GMd}{r^3}
$$
- $d$: distance from the body's centre (m)
- $r$: orbital distance (m)
- $M$: planet mass (kg)

### Tidal plus centrifugal difference
$$
\Delta a \approx \pm\frac{3GMd}{r^3}
$$

*Adds the differential centrifugal term dω² = GMd/r³ for a synchronously rotating body on a circular orbit.*

### Roche limit (rigid, rotating approximation)
$$
r_{\text{Roche}} \approx d\left(\frac{3M}{m}\right)^{1/3} \approx 1.44\,R\left(\frac{\rho_P}{\rho}\right)^{1/3}
$$
- $R$: planet radius (m)
- $\rho_P$: planet density (kg m⁻³)
- $\rho$: satellite density (kg m⁻³)
- $d$: satellite radius (m)

*1.26R($\rho _{P}$/ρ)${}^{1/3}$ ignoring rotation; 2.44R($\rho _{P}$/ρ)${}^{1/3}$ for a fluid body (classical).*

### Stern–Levison parameter
$$
\Lambda = \frac{k\,m^2}{a^{3/2}}
$$
- $\Lambda$: orbit-clearing parameter (none)
- $m$: body mass (kg)
- $a$: semi-major axis (m)
- $k$: constant (2.5 × 10⁻²⁸ in SI) (SI)

### Tidal bulge period seen from Earth
$$
P' = \frac{2\pi}{|\omega_M - \Omega_E|}
$$
- $\omega_M$: Moon's orbital angular velocity (rad s⁻¹)
- $\Omega_E$: Earth's spin angular velocity (rad s⁻¹)

*Gives 24 h 50 min, so high tides are 12 h 25 min apart.*


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
