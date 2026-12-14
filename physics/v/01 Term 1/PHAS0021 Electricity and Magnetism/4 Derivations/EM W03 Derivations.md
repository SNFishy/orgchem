---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W03"]
module: "EM"
lecture: 3
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W03"]]})
```
> [!tabs]
> [[EM W03 - Electric Potential and Potential Energy|Notes]] [[EM W03 Slides|Slides]] [[EM W03 Definitions|Defs]] [[EM W03 Equations|Eqns]] **Derivs** [[EM W03 Flashcards|Cards]] [[EM W03 Questions|Questions]] [[EM W02 Derivations|◀ W02]] [[EM W04 Derivations|W04 ▶]]

# W03 · Derivations

> [!lede]
> Electric Potential and Potential Energy · 4 derivations · practise them: [[EM Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 3, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "EM", "lec": 3})
```

## Written out in full
### Potential energy of two point charges
*Goal: Find the work to bring q₂ from $r_{a}$ to $r_{b}$ near q₁.*

1. Force by the field on q₂: F = q₂E = q₁q₂ r̂/(4πε₀r²).
2. We push against it, so W = −∫ₐᵇ F·ds; moving radially, r̂·ds = dr.
3. W = −(q₁q₂/4πε₀)∫ dr/r² = (q₁q₂/4πε₀)(1/$r_{b}$ − 1/$r_{a}$).
4. Only the endpoints appear: path-independent. Taking $r_{a}$ → ∞: U(r) = q₁q₂/(4πε₀r).

$$
U = \frac{q_1q_2}{4\pi\varepsilon_0 r}
$$

### Dipole potential
*Goal: Show V ≈ p cos θ/(4πε₀r²) for r ≫ d.*

1. Charges +q at distance d above and −q at d below the origin; P at (r, θ).
2. Cosine rule: r±² = r² + d² ∓ 2rd cos θ.
3. V = (q/4πε₀)(1/r₊ − 1/r₋).
4. Write 1/r± = (1/r)(1 + d²/r² ∓ 2d cos θ/r)${}^{-1/2}$ ≈ (1/r)(1 ± d cos θ/r) by the binomial expansion.
5. Difference: 1/r₊ − 1/r₋ ≈ 2d cos θ/r².
6. V = q 2d cos θ/(4πε₀r²) = p cos θ/(4πε₀r²) with p = 2qd.

$$
V = \frac{p\cos\theta}{4\pi\varepsilon_0 r^2}
$$

### Potential and field on the axis of a disk
*Goal: Find V(x) and then E(x) on the axis of a disk of σ and radius a.*

1. Ring of radius r: dq = σ2πr dr, all at distance √(x² + r²).
2. dV = σ2πr dr/(4πε₀√(x² + r²)) = (σ/2ε₀) r dr/√(x² + r²).
3. Substitute u = x² + r², du = 2r dr: V = (σ/4ε₀)$\int u^{-1/2}$du = (σ/2ε₀)[√u] from x² to x² + a².
4. V = (σ/2ε₀)(√(x² + a²) − x).
5. $E_{x}$ = −dV/dx = (σ/2ε₀)(1 − x/√(x² + a²)); $E_{y}$ = $E_{z}$ = 0 by symmetry.

$$
V = \frac{\sigma}{2\varepsilon_0}\left(\sqrt{x^2+a^2}-x\right)
$$

### Energy of a uniformly charged sphere
*Goal: Show U = (3/5)Q²/(4πε₀a).*

1. Build the sphere in shells. With radius r reached, the charge so far is $Q_{r}$ = (4/3)πr³ρ and the surface potential is $V_{r}$ = $Q_{r}$/(4πε₀r).
2. Adding a shell dQ = 4πr²ρ dr costs dU = $V_{r}$ dQ = (4/3)πr³ρ × 4πr²ρ dr/(4πε₀r).
3. dU = (4πρ²/3ε₀) r⁴ dr.
4. Integrate 0 → a: U = 4πρ²a⁵/(15ε₀).
5. With ρ = 3Q/4πa³: U = (3/5)Q²/(4πε₀a).

$$
U = \frac{3}{5}\frac{Q^2}{4\pi\varepsilon_0 a}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
