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
> [[MM3 W09 - Special Relativity I Lorentz Transformation|Notes]] [[MM3 W09 Slides|Slides]] [[MM3 W09 Definitions|Defs]] [[MM3 W09 Equations|Eqns]] **Derivs** [[MM3 W09 Flashcards|Cards]] [[MM3 W09 Questions|Questions]] [[MM3 W08 Derivations|◀ W08]] [[MM3 W10 Derivations|W10 ▶]]

# W09 · Derivations

> [!lede]
> Special Relativity I: Lorentz Transformation · 8 derivations · practise them: [[MM3 Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 9, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "MM3", "lec": 9})
```

## Written out in full
### Galilean transformation contradicts postulate 2
*Goal: the Galilean speed of light in S′ is c − v*

1. A light pulse leaves the origin at t = t′ = 0 and travels along z.
2. In S it reaches z₀ at time t = z₀/c, so the arrival event is (z₀/c, 0, 0, z₀).
3. Galileo gives the same event in S′ as (z₀/c, 0, 0, z₀ − vt).
4. Speed in S′ = (z₀ − vt)/(z₀/c) = c − v(ct/z₀), and z₀ = ct.
5. So the speed in S′ is c − v, which contradicts the postulate that light travels at c for all inertial observers.

$$
c' = c - v \neq c
$$

### The Lorentz transformation
*Goal: t′ = γ(t − vz/c²), z′ = γ(z − vt)*

1. Linearity and symmetry give the general form t′ = At + Bz, z′ = Ct + Dz, x′ = x, y′ = y.
2. The origin of S′ (z′ = 0) moves with z/t = v in S, so C = −Dv.
3. The origin of S (z = 0) moves with z′/t′ = −v in S′, so C/A = −v and therefore D = A.
4. A light pulse along z has z/t = c and z′/t′ = c: c = (C + Dc)/(A + Bc) = (c − v)/(1 + cB/D), so B = −(v/c²)D.
5. A light pulse along y (z = 0): z′ = Ct, y′ = y, t′ = At, and (z′² + y′²)/t′² = c² gives c² = v² + c²/D².
6. Solve: D = 1/√(1 − v²/c²) = γ, taking the positive root so that D → 1 as v/c → 0.
7. So A = D = γ, B = −γv/c², C = −γv.

$$
t' = \gamma\left(t - \frac{vz}{c^2}\right),\quad z' = \gamma(z - vt)
$$

### Invariance of (ct)² − x² − y² − z²
*Goal: the light sphere is a sphere in every frame*

1. Substitute ct′ = γ(ct − βz) and z′ = γ(z − βct), with x′ = x, y′ = y.
2. (ct′)² − z′² = γ²[(ct)² − 2βzct + β²z² − z² + 2βzct − β²(ct)²].
3. The cross terms cancel, leaving γ²(1 − β²)[(ct)² − z²].
4. γ²(1 − β²) = 1.

$$
(ct')^2 - x'^2 - y'^2 - z'^2 = (ct)^2 - x^2 - y^2 - z^2
$$

### Length contraction
*Goal: L = L₀/γ*

1. The stick is at rest in S′. Measure both ends at the same time t in S: events (ct, 0, 0, $z_{A}$) and (ct, 0, 0, $z_{B}$).
2. Lorentz: $z'_{A}$ = γ($z_{A}$ − βct), $z'_{B}$ = γ($z_{B}$ − βct).
3. Subtract: $z'_{B}$ − $z'_{A}$ = γ($z_{B}$ − $z_{A}$).
4. The left side is the rest length L₀ (the stick is at rest in S′, so the times there need not match). The right side is γL.

$$
L = \frac{L_0}{\gamma}
$$

### Time dilation
*Goal: Δt = γΔt₀*

1. The clock is at rest at the origin of S′. Two ticks are the events ($ct'_{A}$, 0, 0, 0) and ($ct'_{B}$, 0, 0, 0).
2. Inverse Lorentz transformation: ct = γ(ct′ + βz′), with z′ = 0.
3. So $ct_{A}$ = $\gamma ct'_{A}$ and $ct_{B}$ = $\gamma ct'_{B}$.
4. Subtract.

$$
\Delta t = \gamma\,\Delta t_0
$$

### Addition of velocities
*Goal: $u'_{z}$ = ($u_{z}$ − v)/(1 − $u_{z}$v/c²)*

1. Take two events on the body's path, separated by Δz and Δt in S.
2. Lorentz: Δz′ = γ(Δz − vΔt) and Δt′ = γ(Δt − vΔz/c²).
3. Divide: $u'_{z}$ = Δz′/Δt′ = (Δz − vΔt)/(Δt − vΔz/c²).
4. Divide top and bottom by Δt and use $u_{z}$ = Δz/Δt.
5. For the perpendicular parts Δy′ = Δy, so $u'_{y}$ = $u_{y}$/[γ(1 − $u_{z}$v/c²)].

$$
u'_z = \frac{u_z - v}{1 - u_zv/c^2}
$$

### Relativistic Doppler shift
*Goal: f = f₀√[(1 − v/c)/(1 + v/c)] for a receding source*

1. In the source frame, pulses (or wave crests) are emitted every T₀.
2. Time dilation: in the observer's frame they are emitted every T = γT₀.
3. Between pulses the source moves vT further away, so the second pulse takes vT/c longer to arrive.
4. Arrival spacing: T₁ = T + vT/c = γT₀(1 + v/c).
5. Use γ = 1/√[(1 − v/c)(1 + v/c)] to get T₁ = T₀√[(1 + v/c)/(1 − v/c)].
6. f = 1/T₁ and f₀ = 1/T₀.

$$
f = f_0\sqrt{\frac{1 - v/c}{1 + v/c}}
$$

### Tilted stick: contracted and rotated
*Goal: tan θ = γ tan θ₀*

1. In the rest frame S′ the ends are at (0, 0) and ($y'_{B}$, $z'_{B}$) = (L₀ sin θ₀, L₀ cos θ₀).
2. Measure both ends at t = 0 in S. Lorentz: $z'_{B}$ = $\gamma z_{B}$ and $y'_{B}$ = $y_{B}$.
3. So $z_{B}$ = L₀ cos θ₀/γ and $y_{B}$ = L₀ sin θ₀.
4. L = √($z_{B}$² + $y_{B}$²) = L₀[1 − (v²/c²)cos²θ₀]${}^{1/2}$.
5. tan θ = $y_{B}$/$z_{B}$.

$$
\tan\theta = \gamma\tan\theta_0
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
