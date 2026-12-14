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
> [[MM3 W04 - Legendre Polynomials|Notes]] [[MM3 W04 Slides|Slides]] **Defs** [[MM3 W04 Equations|Eqns]] [[MM3 W04 Derivations|Derivs]] [[MM3 W04 Flashcards|Cards]] [[MM3 W04 Questions|Questions]] [[MM3 W03 Definitions|◀ W03]] [[MM3 W05 Definitions|W05 ▶]]

# W04 · Definitions

> [!lede]
> Legendre Polynomials · 11 definitions · test yourself: [[MM3 Definition Test|🔤 Definition Test]] · [[MM3 Definition Recall|🧠 Recall]] · [[MM3 Fill the Gap|✏️ Fill the Gap]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 4, "page": "defs"})
```
- **Legendre's equation**: (1 − x²)y'' − 2xy' + l(l + 1)y = 0, with x = cos θ, from the angular part of Laplace's equation with axial symmetry.
- **Legendre polynomial**: The polynomial solution $P_{l}$(x) of Legendre's equation for integer l, normalised so $P_{l}$(1) = 1.
- **Rodrigues' formula**: $P_{l}$(x) = (1/($2^{l}$l!)) $d^{l}$/$dx^{l}$ (x² − 1)${}^{l}$.
- **Generating function (Legendre)**: (1 − 2xt + t²)${}^{-1/2}$ = $\Sigma P_{l}$(x)$t^{l}$.
- **Bonnet recurrence relation**: (2l + 1)$xP_{l}$ = (l + 1)$P_{l+1}$ + $lP_{l-1}$.
- **Orthogonality of Legendre polynomials**: $\int _{-1}^{1}$ $P_{l}$ $P_{m}$ dx = 0 for l ≠ m.
- **Normalisation of Legendre polynomials**: $\int _{-1}^{1}$ $P_{l}$² dx = 2/(2l + 1).
- **Legendre series**: An expansion f(x) = $\Sigma a_{l}$ $P_{l}$(x) on [−1, 1], with $a_{l}$ = ((2l + 1)/2)$\int fP_{l}$ dx.
- **Multipole expansion**: Writing a potential as a sum of terms (1/$r^{l+1}$)$P_{l}$(cos θ): monopole (l = 0), dipole (l = 1), quadrupole (l = 2), …
- **Associated Legendre functions**: $P_{l}^{m}$(x) = (1 − x²)${}^{m/2}$ $d^{m}$ $P_{l}$/$dx^{m}$, solving Legendre's equation with an extra −m²/(1 − x²) term.
- **Axial (cylindrical) symmetry**: No dependence on the azimuthal angle φ, so the Laplace solution needs only $P_{l}$(cos θ).

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
