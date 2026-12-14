---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/QP", "phys/QP/S08"]
module: "QP"
lecture: 8
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S08"]]})
```
> [!tabs]
> [[QP S08 - 3D Potentials and the Hydrogen Atom|Notes]] [[QP S08 Slides|Slides]] [[QP S08 Definitions|Defs]] [[QP S08 Equations|Eqns]] **Derivs** [[QP S08 Flashcards|Cards]] [[QP S08 Questions|Questions]] [[QP S07 Derivations|◀ S07]] [[QP S09 Derivations|S09 ▶]]

# S08 · Derivations

> [!lede]
> 3D Potentials and the Hydrogen Atom · 4 derivations · practise them: [[QP Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 8, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "QP", "lec": 8})
```

## Written out in full
### Separating the 3D TISE in Cartesians
*Goal: E = $E_{x}$ + $E_{y}$ + $E_{z}$*

1. V = V₁(x) + V₂(y) + V₃(z); try ψ = XYZ.
2. Substitute and divide by XYZ.
3. Each group of terms depends on one variable only, so each equals a constant.
4. Three 1D TISEs with $E_{x}$, $E_{y}$, $E_{z}$.

$$
E = E_x + E_y + E_z,\ \psi = XYZ
$$

### Effective potential
*Goal: 1D radial TISE for χ = rR*

1. ψ = R(r)$Y_{l}^{m}$; $\hat{L}²Y_{l}^{m}$ = l(l + 1)$\hbar ²Y_{l}^{m}$.
2. The angular part of ∇² becomes −l(l + 1)/r².
3. Put R = χ/r: (1/r²)d/dr(r² dR/dr) = χ''/r.
4. −(ħ²/2m)χ'' + [V(r) + l(l + 1)ħ²/2mr²]χ = Eχ.

$$
V_{\rm eff} = V(r) + \frac{l(l+1)\hbar^2}{2mr^2}
$$

### Most probable radius of hydrogenic 1s
*Goal: r = a₀/Z*

1. P(r) = r²|R₁₀|² ∝ $r²e^{-2Zr/a₀}$.
2. dP/dr ∝ (2r − 2Zr²/a₀)$e^{-2Zr/a₀}$.
3. Set to zero (r ≠ 0).

$$
r_{\rm mp} = \frac{a_0}{Z}
$$

### Expectation of 1/r and V in the 1s state
*Goal: ⟨V⟩ = −$Z²E_{H}$*

1. ⟨1/r⟩ = 4(Z/a₀)$³\int ₀^{\infty }$ $re^{-2Zr/a₀}$ dr.
2. $\int ₀^{\infty }$ $re^{-\beta r}$ dr = 1/β², β = 2Z/a₀: ⟨1/r⟩ = Z/a₀.
3. ⟨V⟩ = −(Ze²/4πε₀)(Z/a₀) = −$Z²E_{H}$.

$$
\langle V\rangle = -Z^2E_H = 2E_1
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
