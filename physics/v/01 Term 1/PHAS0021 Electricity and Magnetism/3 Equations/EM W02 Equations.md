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
> [[EM W02 - Electric Flux and Gauss's Law|Notes]] [[EM W02 Slides|Slides]] [[EM W02 Definitions|Defs]] **Eqns** [[EM W02 Derivations|Derivs]] [[EM W02 Flashcards|Cards]] [[EM W02 Questions|Questions]] [[EM W01 Equations|◀ W01]] [[EM W03 Equations|W03 ▶]]

# W02 · Equations

> [!lede]
> Electric Flux and Gauss's Law · 10 equations · test yourself: [[EM Equation Recall|🧮 Recall]] · [[EM Equation Match|🎯 Match]] · [[EM Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 2, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Flux through a flat surface
$$
\Phi = \mathbf{E}\cdot\mathbf{A} = EA\cos\theta
$$
- $\Phi$: electric flux (N m² C⁻¹)
- $A$: area (m²)
- $\theta$: angle between E and the normal (rad)

### General flux
$$
\Phi = \int \mathbf{E}\cdot d\mathbf{a}
$$

### Gauss's law (integral form)
$$
\oint \mathbf{E}\cdot d\mathbf{a} = \frac{Q_{\text{enc}}}{\varepsilon_0}
$$
- $Q_{\text{enc}}$: enclosed charge (C)

### Gauss's law (differential form)
$$
\nabla\cdot\mathbf{E} = \frac{\rho}{\varepsilon_0}
$$
- $\rho$: volume charge density (C m⁻³)

### Field inside a uniformly charged sphere
$$
E = \frac{\rho r}{3\varepsilon_0} = \frac{Qr}{4\pi\varepsilon_0 a^3}
$$
- $a$: sphere radius (m)
- $r$: distance from centre (r < a) (m)

### Field outside a spherical distribution
$$
E = \frac{Q}{4\pi\varepsilon_0 r^2}
$$

### Field of an infinite line (Gauss)
$$
E = \frac{\lambda}{2\pi\varepsilon_0 r}
$$

### Field of an infinite sheet (Gauss)
$$
E = \frac{\sigma}{2\varepsilon_0}
$$

### Field just outside a conductor
$$
E = \frac{\sigma}{\varepsilon_0}
$$

### Total solid angle
$$
\oint d\Omega = 4\pi
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
