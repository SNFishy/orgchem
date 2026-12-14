---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/MM3", "phys/MM3/W09"]
module: "MM3"
lecture: 9
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W09"]]})
```
> [!tabs]
> [[MM3 W09 - Special Relativity I Lorentz Transformation|Notes]] [[MM3 W09 Slides|Slides]] [[MM3 W09 Definitions|Defs]] **Eqns** [[MM3 W09 Derivations|Derivs]] [[MM3 W09 Flashcards|Cards]] [[MM3 W09 Questions|Questions]] [[MM3 W08 Equations|◀ W08]] [[MM3 W10 Equations|W10 ▶]]

# W09 · Equations

> [!lede]
> Special Relativity I: Lorentz Transformation · 20 equations · test yourself: [[MM3 Equation Recall|🧮 Recall]] · [[MM3 Equation Match|🎯 Match]] · [[MM3 Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 9, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Galilean transformation
$$
t' = t,\quad x' = x,\quad y' = y,\quad z' = z - vt
$$
- $v$: speed of S′ along z (m s⁻¹)

*fails for light: it gives speed c − v in S′*

### Lorentz factor
$$
\gamma = \frac{1}{\sqrt{1 - v^2/c^2}} = \frac{1}{\sqrt{1 - \beta^2}}
$$
- $γ$: Lorentz factor (–)
- $β$: v/c (–)

### Lorentz transformation (boost along z)
$$
ct' = \gamma(ct - \beta z),\qquad z' = \gamma(z - \beta ct),\qquad x' = x,\qquad y' = y
$$
- $ct$: time as a distance (m)
- $z$: position along the boost (m)

### Lorentz transformation of time
$$
t' = \gamma\left(t - \frac{vz}{c^2}\right)
$$
- $t$: time in S (s)
- $z$: position in S (m)

### Inverse Lorentz transformation
$$
ct = \gamma(ct' + \beta z'),\qquad z = \gamma(z' + \beta ct')
$$
- $β$: v/c (–)

*swap primed and unprimed and change the sign of v*

### Lorentz matrix (boost along z)
$$
\Lambda = \begin{pmatrix} \gamma & 0 & 0 & -\gamma\beta \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ -\gamma\beta & 0 & 0 & \gamma \end{pmatrix}
$$
- $Λ$: Lorentz matrix acting on (ct, x, y, z) (–)

### Metric
$$
G = \mathrm{diag}(1, -1, -1, -1)
$$
- $G$: Minkowski metric (–)

### Four-vector scalar product
$$
V\cdot W = V^{T}GW = V_0W_0 - V_1W_1 - V_2W_2 - V_3W_3
$$
- $V, W$: four-vectors (–)

*invariant under Lorentz transformations*

### Length contraction
$$
L = \frac{L_0}{\gamma} = L_0\sqrt{1 - v^2/c^2}
$$
- $L₀$: rest length (m)
- $L$: length when moving (m)

### Tilted moving stick
$$
L = L_0\left[1 - \frac{v^2}{c^2}\cos^2\theta_0\right]^{1/2},\qquad \tan\theta = \gamma\tan\theta_0
$$
- $θ₀$: angle to the motion in the rest frame (rad)
- $θ$: angle in S (rad)

### Time dilation
$$
\Delta t = \gamma\,\Delta t_0
$$
- $Δt₀$: proper time (clock's rest frame) (s)
- $Δt$: time in the frame where the clock moves (s)

### Spacetime interval
$$
q^2 = (c\Delta t)^2 - \Delta x^2 - \Delta y^2 - \Delta z^2
$$
- $q²$: invariant interval (m²)

*q² > 0 time-like, q² = 0 light-like, q² < 0 space-like*

### Simultaneity
$$
\Delta t' = -\frac{\gamma v\,\Delta z}{c^2}\quad(\Delta t = 0)
$$
- $Δz$: separation of the two events in S (m)

*events simultaneous in S are not simultaneous in S′ unless they are at the same z*

### Velocity addition (along the boost)
$$
u_z = \frac{u'_z + v}{1 + u'_zv/c^2}
$$
- $u′_z$: velocity in S′ (m s⁻¹)
- $v$: speed of S′ relative to S (m s⁻¹)

### Velocity transformation (along the boost)
$$
u'_z = \frac{u_z - v}{1 - u_zv/c^2}
$$
- $u_z$: velocity in S (m s⁻¹)

### Velocity transformation (perpendicular)
$$
u'_x = \frac{u_x}{\gamma(1 - u_zv/c^2)}
$$
- $u_x$: velocity component perpendicular to the boost (m s⁻¹)

*the same form holds for $u_{y}$*

### Doppler shift of frequency (receding)
$$
f = f_0\sqrt{\frac{1 - v/c}{1 + v/c}}
$$
- $f₀$: frequency in the source frame (Hz)
- $v$: speed of recession (m s⁻¹)

*for an approaching source change the sign of v*

### Doppler shift of wavelength (receding)
$$
\lambda = \lambda_0\sqrt{\frac{1 + v/c}{1 - v/c}}
$$
- $λ₀$: wavelength in the source frame (m)

### Transverse Doppler shift
$$
f = \frac{f_0}{\gamma}
$$
- $f₀$: frequency in the source frame (Hz)

### Decay law with time dilation
$$
N = N_0\,e^{-t/(\gamma\tau_0)}
$$
- $τ₀$: lifetime at rest (s)
- $t$: time in the lab (s)


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
