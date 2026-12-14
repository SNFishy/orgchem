---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W02"]
module: "EM"
lecture: 2
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W02"]]})
```
> [!tabs]
> [[EM W02 - Electric Flux and Gauss's Law|Notes]] [[EM W02 Slides|Slides]] [[EM W02 Definitions|Defs]] [[EM W02 Equations|Eqns]] **Derivs** [[EM W02 Flashcards|Cards]] [[EM W02 Questions|Questions]] [[EM W01 Derivations|◀ W01]] [[EM W03 Derivations|W03 ▶]]

# W02 · Derivations

> [!lede]
> Electric Flux and Gauss's Law · 5 derivations · practise them: [[EM Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 2, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "EM", "lec": 2})
```

## Written out in full
### Gauss's law from Coulomb's law (point charge)
*Goal: Show ∮E·da = Q/ε₀ for a point charge.*

1. Put a sphere of radius R centred on the charge.
2. E = Q/(4πε₀R²) is radial and the same everywhere on the sphere, parallel to da.
3. ∮E·da = E∮da = E × 4πR².
4. = Q/(4πε₀R²) × 4πR² = Q/ε₀, independent of R.
5. Any other closed surface intercepts the same solid angle 4π and hence the same lines, so the result holds for any shape; superposition gives $Q_{\text{enc}}$.

$$
\oint \mathbf{E}\cdot d\mathbf{a} = \frac{Q_{\text{enc}}}{\varepsilon_0}
$$

### Field inside and outside a uniform solid sphere
*Goal: Find E(r) for a sphere of radius a, density ρ, charge Q.*

1. Spherical Gaussian surface radius r: LHS = E 4πr².
2. Outside (r ≥ a): $Q_{\text{enc}}$ = Q, so E = Q/(4πε₀r²).
3. Inside (r < a): $Q_{\text{enc}}$ = ρ(4/3)πr³.
4. E 4πr² = ρ(4/3)πr³/ε₀, so E = ρr/(3ε₀) = Qr/(4πε₀a³).
5. E rises linearly to the surface, then falls as 1/r².

$$
E = \frac{\rho r}{3\varepsilon_0}\ (r<a),\quad E = \frac{Q}{4\pi\varepsilon_0 r^2}\ (r\ge a)
$$

### Field of an infinite line
*Goal: Find E at distance r from a line of charge density λ.*

1. Cylindrical Gaussian surface, radius r, length l.
2. E is radial: the ends give E·da = 0; the curved side gives E × 2πrl.
3. $Q_{\text{enc}}$ = λl.
4. E 2πrl = λl/ε₀, so E = λ/(2πε₀r).

$$
E = \frac{\lambda}{2\pi\varepsilon_0 r}
$$

### Field of an infinite plane
*Goal: Find E near a sheet of charge density σ.*

1. Pillbox of end area A straddling the sheet.
2. E is perpendicular to the sheet and points away on both sides: flux 2EA through the ends, 0 through the side.
3. $Q_{\text{enc}}$ = σA.
4. 2EA = σA/ε₀, so E = σ/2ε₀, independent of distance.

$$
E = \frac{\sigma}{2\varepsilon_0}
$$

### Differential form of Gauss's law
*Goal: Show ∇·E = ρ/ε₀.*

1. Take a small box dx dy dz. Flux in through the x-face at x: −$E_{x}$ dy dz; out at x + dx: ($E_{x}$ + $\partial E_{x}$/∂x dx) dy dz.
2. Net flux from that pair: ($\partial E_{x}$/∂x) dx dy dz; similarly for y and z.
3. Total: ($\partial E_{x}$/∂x + $\partial E_{y}$/∂y + $\partial E_{z}$/∂z) dx dy dz.
4. Gauss: this equals $Q_{\text{enc}}$/ε₀ = ρ dx dy dz/ε₀.
5. Cancel the volume: ∇·E = ρ/ε₀.

$$
\nabla\cdot\mathbf{E} = \frac{\rho}{\varepsilon_0}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
