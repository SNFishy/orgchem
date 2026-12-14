---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/MM3", "phys/MM3/W04"]
module: "MM3"
lecture: 4
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W04"]]})
```
> [!tabs]
> [[MM3 W04 - Legendre Polynomials|Notes]] [[MM3 W04 Slides|Slides]] [[MM3 W04 Definitions|Defs]] [[MM3 W04 Equations|Eqns]] **Derivs** [[MM3 W04 Flashcards|Cards]] [[MM3 W04 Questions|Questions]] [[MM3 W03 Derivations|◀ W03]] [[MM3 W05 Derivations|W05 ▶]]

# W04 · Derivations

> [!lede]
> Legendre Polynomials · 4 derivations · practise them: [[MM3 Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 4, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "MM3", "lec": 4})
```

## Written out in full
### Orthogonality of Legendre polynomials
*Goal: $\int P_{l}$ $P_{m}$ dx = 0 for l ≠ m*

1. [(1 − x²)$P_{l}$']' = −l(l + 1)$P_{l}$ and [(1 − x²)$P_{m}$']' = −m(m + 1)$P_{m}$.
2. Multiply the first by $P_{m}$, the second by $P_{l}$, subtract.
3. Integrate over [−1, 1] by parts: boundary terms contain (1 − x²) = 0 at ±1, and the remaining integrals cancel.
4. Left with [m(m + 1) − l(l + 1)]$\int P_{l}$ $P_{m}$ dx = 0.

$$
\int_{-1}^{1}P_lP_m\,dx = 0\ (l\ne m)
$$

### Normalisation from the generating function
*Goal: $\int P_{l}$² dx = 2/(2l + 1)*

1. ∫g² dx = $\Sigma _{l,m}$ $t^{l+m}$ $\int P_{l}$ $P_{m}$ = $\Sigma t^{2l}$ $\int P_{l}$².
2. ∫(1 − 2xt + t²)${}^{-1}$ dx = (1/t)ln((1 + t)/(1 − t)).
3. Expand: = $2\Sigma t^{2l}$/(2l + 1).
4. Compare powers of $t^{2l}$.

$$
\int_{-1}^{1}P_l^2\,dx = \frac{2}{2l+1}
$$

### Why l must be an integer
*Goal: termination*

1. Recurrence aₙ₊₂/aₙ → 1 for large n.
2. So the series behaves like $\Sigma x^{2n}$, which diverges at x = ±1.
3. x = ±1 is θ = 0, π, where a physical potential must be finite.
4. The numerator (n − l) must vanish for some n: l is a non-negative integer.

$$
l = 0, 1, 2, \ldots
$$

### Potential outside a sphere at V₀ cos 2θ
*Goal: V = −V₀a/(3r) + (4V₀a³/3r³)P₂(cos θ)*

1. Outside: $C_{l}$ = 0, so V = $\Sigma D_{l}$ $P_{l}$/$r^{l+1}$.
2. V₀ cos 2θ = V₀(2cos²θ − 1).
3. cos²θ = (2P₂ + 1)/3, so it is V₀(−⅓P₀ + (4/3)P₂).
4. Match at r = a: D₀/a = −V₀/3, D₂/a³ = 4V₀/3.

$$
V = -\frac{V_0a}{3r} + \frac{4V_0a^3}{3r^3}P_2(\cos\theta)
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
