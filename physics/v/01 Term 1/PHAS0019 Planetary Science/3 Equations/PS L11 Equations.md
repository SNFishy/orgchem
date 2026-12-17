---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/PS", "phys/PS/L11"]
module: "PS"
lecture: 11
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L11"]]})
```
> [!tabs]
> [[PS L11 - Exoplanets|Notes]] [[PS L11 Slides|Slides]] [[PS L11 Definitions|Defs]] **Eqns** [[PS L11 Derivations|Derivs]] [[PS L11 Flashcards|Cards]] [[PS L11 Questions|Questions]] [[PS L10 Equations|◀ L10]]

# L11 · Equations

> [!lede]
> Exoplanets · 6 equations · test yourself: [[PS Equation Recall|🧮 Recall]] · [[PS Equation Match|🎯 Match]] · [[PS Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 11, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Doppler shift
$$
\frac{\Delta\lambda}{\lambda} = \frac{\Delta v}{c}
$$
- $\Delta\lambda$: Doppler shift (m (any unit, same as λ))
- $\lambda$: observed (rest) wavelength (m)
- $\Delta v$: radial velocity (m s⁻¹)
- $c$: speed of light (m s⁻¹)

### True velocity from radial velocity
$$
v_{\text{true}} = \frac{v_{\text{obs}}}{\sin i}
$$
- $v_{\text{obs}}$: measured radial velocity semi-amplitude (m s⁻¹)
- $i$: orbital inclination (90° = edge-on) (–)

*For an orbit tilted at angle θ to the line of sight, $v_{o}$bs = v cos θ. Used in PS Exam 2022 Q1f.*

### Transit depth
$$
\frac{\Delta F}{F_0} = \frac{F_0 - F_{\text{transit}}}{F_0} = \left(\frac{R_p}{R_*}\right)^2
$$
- $\Delta F$: drop in flux (W m⁻²)
- $F_0$: out-of-transit flux (W m⁻²)
- $R_p$: planet radius (m)
- $R_*$: star radius (m)

### Maximum angle for seeing transits
$$
\tan\theta = \frac{R_*}{a}
$$
- $\theta$: maximum angle of the observer from the orbital plane (rad)
- $a$: orbital radius (m)

*Used in PS Exam 2022 Q1b (θ = 0.27° for Earth).*

### Stellar flux at the planet
$$
F = \frac{L_*}{4\pi d^2}
$$
- $L_*$: star's luminosity (W)
- $d$: star–planet distance (m)

*Combine with $T_{e}$ = [F(1 − A)/(4σR²)]${}^{1/4}$ from L10 for an exoplanet's temperature.*

### Planet's spectrum from a secondary eclipse
$$
F_{\text{planet}} = F_{\text{star+planet}} - F_{\text{star alone}}
$$
- $F_{\text{planet}}$: planet's flux spectrum (W m⁻²)


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
