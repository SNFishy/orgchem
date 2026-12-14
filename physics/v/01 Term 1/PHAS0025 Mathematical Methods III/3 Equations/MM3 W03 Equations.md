---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/MM3", "phys/MM3/W03"]
module: "MM3"
lecture: 3
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W03"]]})
```
> [!tabs]
> [[MM3 W03 - Series Solutions Singular Points, Fuchs and Hermite|Notes]] [[MM3 W03 Slides|Slides]] [[MM3 W03 Definitions|Defs]] **Eqns** [[MM3 W03 Derivations|Derivs]] [[MM3 W03 Flashcards|Cards]] [[MM3 W03 Questions|Questions]] [[MM3 W02 Equations|◀ W02]] [[MM3 W04 Equations|W04 ▶]]

# W03 · Equations

> [!lede]
> Series Solutions: Singular Points, Fuchs and Hermite · 6 equations · test yourself: [[MM3 Equation Recall|🧮 Recall]] · [[MM3 Equation Match|🎯 Match]] · [[MM3 Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 3, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Regular singular test
$$
(x - x_0)p(x),\ (x - x_0)^2q(x)\ \text{analytic at } x_0
$$
- $p, q$: coefficients in standard form (–)

### Hermite equation
$$
y'' - 2xy' + 2\nu y = 0
$$
- $ν$: parameter (–)

### Hermite recurrence
$$
a_{n+2} = \frac{2(n - \nu)}{(n+1)(n+2)}a_n
$$
- $n$: index (–)

### Hermite polynomials
$$
H_0 = 1,\ H_1 = 2x,\ H_2 = 4x^2 - 2,\ H_3 = 8x^3 - 12x
$$
- $Hₙ$: Hermite polynomial (–)

### Reduction of order
$$
y_2 = y_1u(x)
$$
- $y₁$: known solution (–)

### Laguerre termination (hydrogen)
$$
E_N = -\frac{1}{2(N+1)^2}\ \text{(atomic units)}
$$
- $N$: 0, 1, 2… (–)


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
