---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/MM3", "phys/MM3/W05"]
module: "MM3"
lecture: 5
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W05"]]})
```
> [!tabs]
> [[MM3 W05 - Fourier Series|Notes]] [[MM3 W05 Slides|Slides]] [[MM3 W05 Definitions|Defs]] **Eqns** [[MM3 W05 Derivations|Derivs]] [[MM3 W05 Flashcards|Cards]] [[MM3 W05 Questions|Questions]] [[MM3 W04 Equations|◀ W04]] [[MM3 W06 Equations|W06 ▶]]

# W05 · Equations

> [!lede]
> Fourier Series · 7 equations · test yourself: [[MM3 Equation Recall|🧮 Recall]] · [[MM3 Equation Match|🎯 Match]] · [[MM3 Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 5, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Fourier series (period 2π)
$$
f = \tfrac12a_0 + \sum_n(a_n\cos nx + b_n\sin nx)
$$
- $aₙ, bₙ$: Fourier coefficients (–)

### Cosine coefficient
$$
a_n = \frac1\pi\int_{-\pi}^{\pi}f(x)\cos nx\,dx
$$
- $n$: 0, 1, 2… (–)

### Sine coefficient
$$
b_n = \frac1\pi\int_{-\pi}^{\pi}f(x)\sin nx\,dx
$$
- $n$: 1, 2, 3… (–)

### Period 2L series
$$
f = \tfrac12a_0 + \sum_n\left(a_n\cos\frac{n\pi x}{L} + b_n\sin\frac{n\pi x}{L}\right)
$$
- $L$: half-period (–)

*aₙ = (1/L)$\int _{-L}^{L}$f cos(nπx/L)dx*

### Complex coefficients
$$
c_n = \frac{1}{2\pi}\int_{-\pi}^{\pi}f(x)e^{-inx}\,dx
$$
- $cₙ$: complex coefficient (–)

*cₙ = (aₙ − ibₙ)/2*

### Parseval (series)
$$
\frac{1}{2\pi}\int_{-\pi}^{\pi}f^2\,dx = \frac{a_0^2}{4} + \frac12\sum(a_n^2 + b_n^2)
$$
- $f$: real periodic function (–)

### Orthogonality
$$
\int_{-\pi}^{\pi}\cos mx\cos nx\,dx = \pi\delta_{mn}
$$
- $m, n$: positive integers (–)


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
