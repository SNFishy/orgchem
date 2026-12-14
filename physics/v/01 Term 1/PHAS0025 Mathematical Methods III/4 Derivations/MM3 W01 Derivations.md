---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/MM3", "phys/MM3/W01"]
module: "MM3"
lecture: 1
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W01"]]})
```
> [!tabs]
> [[MM3 W01 - PDEs and Separation of Variables|Notes]] [[MM3 W01 Slides|Slides]] [[MM3 W01 Definitions|Defs]] [[MM3 W01 Equations|Eqns]] **Derivs** [[MM3 W01 Flashcards|Cards]] [[MM3 W01 Questions|Questions]] [[MM3 W02 Derivations|W02 ▶]]

# W01 · Derivations

> [!lede]
> PDEs and Separation of Variables · 4 derivations · practise them: [[MM3 Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 1, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "MM3", "lec": 1})
```

## Written out in full
### Separating the heat equation
*Goal: T = (A cos λx + B sin λx)$e^{-\lambda ²t}$*

1. Put T = X(x)τ(t) into $T_{xx}$ = $T_{t}$: X''τ = Xτ'.
2. Divide by Xτ: X''/X = τ'/τ.
3. Each side depends on a different variable, so both equal −λ².
4. X'' + λ²X = 0 ⇒ X = A cos λx + B sin λx.
5. τ' = −λ²τ ⇒ τ = $e^{-\lambda ²t}$.

$$
T = (A\cos\lambda x + B\sin\lambda x)e^{-\lambda^2t}
$$

### Normal modes of a fixed string
*Goal: k = nπ/L, ω = nπc/L*

1. u = XT: X''/X = T''/(c²T) = −k².
2. X = A sin kx + B cos kx; u(0, t) = 0 ⇒ B = 0.
3. u(L, t) = 0 ⇒ sin kL = 0 ⇒ k = nπ/L.
4. T'' = −c²k²T ⇒ ω = ck.

$$
u_n = \sin\frac{n\pi x}{L}(C_n\cos\omega_nt + D_n\sin\omega_nt),\ \omega_n = \frac{n\pi c}{L}
$$

### Plane polar Laplace
*Goal: F = Σ(Aₙrⁿ + Bₙr⁻ⁿ)(Cₙ cos nθ + Dₙ sin nθ)*

1. F = RΘ in $r²F_{rr}$ + $rF_{r}$ + $F_{θθ}$ = 0; divide by RΘ.
2. (r²R'' + rR')/R = −Θ''/Θ = n².
3. Θ = C cos nθ + D sin nθ; single-valued ⇒ n integer.
4. R = $r^{\alpha }$: α² = n² ⇒ R = Arⁿ + Br⁻ⁿ.
5. Superpose.

$$
F = \sum_n(A_nr^n + B_nr^{-n})(C_n\cos n\theta + D_n\sin n\theta)
$$

### Radial part of spherical Laplace
*Goal: R = $Ar^{l}$ + $Br^{-(l+1)}$*

1. Radial equation: (r²R')' = l(l + 1)R.
2. Try R = $r^{\alpha }$: α(α + 1) = l(l + 1).
3. Roots α = l and α = −(l + 1).

$$
R = Ar^l + \frac{B}{r^{l+1}}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
