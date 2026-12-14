---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/QP", "phys/QP/S07"]
module: "QP"
lecture: 7
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S07"]]})
```
> [!tabs]
> [[QP S07 - Angular Momentum|Notes]] [[QP S07 Slides|Slides]] [[QP S07 Definitions|Defs]] **Eqns** [[QP S07 Derivations|Derivs]] [[QP S07 Flashcards|Cards]] [[QP S07 Questions|Questions]] [[QP S06 Equations|◀ S06]] [[QP S08 Equations|S08 ▶]]

# S07 · Equations

> [!lede]
> Angular Momentum · 7 equations · test yourself: [[QP Equation Recall|🧮 Recall]] · [[QP Equation Match|🎯 Match]] · [[QP Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 7, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### z angular momentum in polars
$$
\hat L_z = -i\hbar\frac{\partial}{\partial\phi}
$$
- $φ$: azimuthal angle (rad)

### Component commutator
$$
[\hat L_x, \hat L_y] = i\hbar\hat L_z
$$
- $L̂_x, L̂_y, L̂_z$: angular momentum components (J s)

*and cyclic: [$\hat{L}_{y}$, $\hat{L}_{z}$] = $i\hbar \hat{L}_{x}$, [$\hat{L}_{z}$, $\hat{L}_{x}$] = $i\hbar \hat{L}_{y}$*

### L² commutes with components
$$
[\hat L^2, \hat L_i] = 0
$$
- $L̂_i$: any component (J s)

### L² eigenvalues
$$
\hat L^2Y_l^m = l(l+1)\hbar^2Y_l^m
$$
- $l$: 0, 1, 2… (–)

### $L_{z}$ eigenvalues
$$
\hat L_zY_l^m = m\hbar Y_l^m,\quad |m|\le l
$$
- $m$: integer (–)

### Vector model angle
$$
\cos\alpha = \frac{m}{\sqrt{l(l+1)}}
$$
- $α$: angle between L and z (rad)

### Transverse part
$$
\langle L_x^2 + L_y^2\rangle = [l(l+1) - m^2]\hbar^2
$$
- $l, m$: quantum numbers (–)


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
