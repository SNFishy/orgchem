---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W01"]
module: "EM"
lecture: 1
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W01"]]})
```
> [!tabs]
> [[EM W01 - Charge, Coulomb's Law and Electric Field|Notes]] [[EM W01 Slides|Slides]] [[EM W01 Definitions|Defs]] [[EM W01 Equations|Eqns]] **Derivs** [[EM W01 Flashcards|Cards]] [[EM W01 Questions|Questions]] [[EM W02 Derivations|W02 ▶]]

# W01 · Derivations

> [!lede]
> Charge, Coulomb's Law and Electric Field · 4 derivations · practise them: [[EM Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 1, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "EM", "lec": 1})
```

## Written out in full
### Field on the axis of a charged disk
*Goal: Find E at height z above the centre of a disk of charge density σ and radius R.*

1. Split the disk into thin rings of radius r and width dr: dq = σ 2πr dr.
2. Each point of the ring is distance √(r² + z²) from P; by symmetry only the z-components survive, with cos θ = z/√(r² + z²).
3. $dE_{z}$ = k dq z/(r² + z²)${}^{3/2}$ = (σz/2ε₀) r dr/(r² + z²)${}^{3/2}$.
4. Integrate r from 0 to R: ∫ r dr/(r² + z²)${}^{3/2}$ = [−(r² + z²)${}^{-1/2}$]$₀^{R}$ = 1/z − 1/√(z² + R²).
5. $E_{z}$ = (σ/2ε₀)(1 − z/√(z² + R²)).
6. Limits: R → ∞ gives σ/2ε₀ (infinite sheet); z ≫ R, expand (1 + R²/z²)${}^{-1/2}$ ≈ 1 − R²/2z² to get Q/(4πε₀z²) (point charge).

$$
E_z = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{z}{\sqrt{z^2+R^2}}\right)
$$

### Field on the axis of a ring
*Goal: Find E at distance z along the axis of a ring of charge Q and radius R.*

1. Every element dq is the same distance √(z² + R²) from P.
2. Perpendicular components cancel around the ring; the axial component of each is k dq cos θ/(z² + R²) with cos θ = z/√(z² + R²).
3. Sum over the ring: ∫dq = Q.
4. E = kQz/(z² + R²)${}^{3/2}$; maximum where dE/dz = 0, i.e. z = R/√2.

$$
E = \frac{1}{4\pi\varepsilon_0}\frac{Qz}{(z^2+R^2)^{3/2}}
$$

### Dipole field on its axis
*Goal: Show E ≈ 2kp/z³ far along the axis.*

1. Charges +q at z = d/2 and −q at z = −d/2; point P on the axis at z.
2. E = kq/(z − d/2)² − kq/(z + d/2)².
3. Factor out kq/z²: E = (kq/z²)[(1 − d/2z)⁻² − (1 + d/2z)⁻²].
4. For z ≫ d, binomial expansion: (1 ∓ x)⁻² ≈ 1 ± 2x with x = d/2z; the bracket ≈ 2d/z.
5. E ≈ 2kqd/z³ = 2kp/z³.

$$
E \approx \frac{1}{2\pi\varepsilon_0}\frac{p}{z^3}
$$

### Torque and energy of a dipole in a uniform field
*Goal: Find τ and U for a dipole at angle θ to E.*

1. Forces +qE and −qE are equal and opposite, so the net force is zero.
2. Each acts at lever arm (d/2) sin θ about the centre, both turning the same way: τ = 2 × qE(d/2) sin θ = pE sin θ, i.e. τ = p × E.
3. Work done by the field rotating from θ to 90°: W = ∫τ dθ; define U(90°) = 0.
4. U(θ) = −$\int _{90°}^{\theta }$ pE sin θ′ dθ′ ... sign chosen so that U = −pE cos θ = −p·E.

$$
\tau = pE\sin\theta,\quad U = -pE\cos\theta
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
