---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/MM3", "phys/MM3/W10"]
module: "MM3"
lecture: 10
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W10"]]})
```
> [!tabs]
> [[MM3 W10 - Special Relativity II Energy and Momentum|Notes]] [[MM3 W10 Slides|Slides]] [[MM3 W10 Definitions|Defs]] [[MM3 W10 Equations|Eqns]] **Derivs** [[MM3 W10 Flashcards|Cards]] [[MM3 W10 Questions|Questions]] [[MM3 W09 Derivations|◀ W09]]

# W10 · Derivations

> [!lede]
> Special Relativity II: Energy and Momentum · 7 derivations · practise them: [[MM3 Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 10, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "MM3", "lec": 10})
```

## Written out in full
### Relativistic momentum
*Goal: p = γmu*

1. Newtonian: $p_{z}$ = m dz/dt. In relativity t depends on the frame, so use the proper time t₀ of the body, which everyone agrees on.
2. Define $p_{z}$ = m dz/dt₀.
3. Chain rule: $p_{z}$ = m (dz/dt)(dt/dt₀).
4. Time dilation: t = γt₀, so dt/dt₀ = γ.
5. dz/dt is the velocity $u_{z}$ in our frame.

$$
\mathbf p = \gamma m\mathbf u
$$

### Relativistic kinetic energy
*Goal: K = γmc² − mc²*

1. Work–energy: dK/dt = F v = v dp/dt, exactly as in Newtonian physics.
2. Now p = γmv with m constant: dK/dt = mv d(γv)/dt.
3. Differentiate: d(γv)/dt = [(1 − v²/c²)${}^{-1/2}$ + (v²/c²)(1 − v²/c²)${}^{-3/2}$] dv/dt = (1 − v²/c²)${}^{-3/2}$ dv/dt.
4. So dK/dt = mv(1 − v²/c²)${}^{-3/2}$ dv/dt, which is exactly d(γmc²)/dt.
5. Integrate: K = γmc² + A.
6. K = 0 when v = 0 (γ = 1) gives A = −mc².

$$
K = (\gamma - 1)mc^2
$$

### Low-speed limit of the kinetic energy
*Goal: K → ½mv²*

1. K = mc²(1 − β²)${}^{-1/2}$ − mc².
2. Taylor expand about β² = 0: (1 − β²)${}^{-1/2}$ = 1 + ½β² + …
3. K = mc²(1 + ½β² + …) − mc² = ½mc²β² + …
4. β = v/c.

$$
K \approx \tfrac12mv^2
$$

### Energy–momentum relation
*Goal: E² = p²c² + m²c⁴*

1. Start from E = γmc² and square: E² = m²c⁴/(1 − v²/c²).
2. Add and subtract m²c⁴: E² = m²c⁴ + [m²c⁴/(1 − v²/c²) − m²c⁴].
3. The bracket is m²v²c²/(1 − v²/c²) = γ²m²v²c².
4. p = γmv, so the bracket is p²c².

$$
E^2 = p^2c^2 + m^2c^4
$$

### Energy and momentum form a four-vector
*Goal: (E/c, p) transforms with the Lorentz matrix*

1. Particle at rest in S: p = (mc, 0, 0, 0).
2. In S′, moving at +v along z, the particle moves at −v: E′ = γmc², $p'_{z}$ = −γmv, so p′ = (γmc, 0, 0, −γmv).
3. Apply the Lorentz matrix to (mc, 0, 0, 0): first row gives γmc, last row gives −γβmc = −γmv.
4. The two agree, so (E/c, $p_{x}$, $p_{y}$, $p_{z}$) transforms like (ct, x, y, z).
5. Its magnitude: E²/c² − p² = m²c², an invariant.

$$
p\cdot p = m^2c^2
$$

### Massless particles travel at c
*Goal: m = 0 ⇔ v = c*

1. E² = p²c² + m²c⁴ with m = 0 gives E = |p|c, so a massless particle can still carry energy.
2. Also E = γmc² = mc²/√(1 − v²/c²).
3. If m = 0, this is zero unless the denominator is also zero, i.e. v = c.
4. If v = c with m ≠ 0, E would be infinite.

$$
E = |\mathbf p|c,\quad v = c
$$

### Headlight effect
*Goal: tan θ = 1/(γβ)*

1. In the source frame S′ a photon is emitted along y′: p′ = ($p'_{y}$, 0, $p'_{y}$, 0), using E′ = p′c.
2. S′ moves at +v along z, so use the inverse Lorentz matrix (entries +γβ).
3. E/c = $\gamma p'_{y}$, $p_{y}$ = $p'_{y}$ (unchanged), $p_{z}$ = $\gamma \beta p'_{y}$.
4. tan θ = $p_{y}$/$p_{z}$.
5. 1/(γβ) = √(1 − β²)/β = √(c²/v² − 1).

$$
\tan\theta = \frac{1}{\gamma\beta}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
