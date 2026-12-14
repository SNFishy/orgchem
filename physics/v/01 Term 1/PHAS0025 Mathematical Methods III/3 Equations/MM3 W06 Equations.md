---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/MM3", "phys/MM3/W06"]
module: "MM3"
lecture: 6
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W06"]]})
```
> [!tabs]
> [[MM3 W06 - Fourier Transforms|Notes]] [[MM3 W06 Slides|Slides]] [[MM3 W06 Definitions|Defs]] **Eqns** [[MM3 W06 Derivations|Derivs]] [[MM3 W06 Flashcards|Cards]] [[MM3 W06 Questions|Questions]] [[MM3 W05 Equations|◀ W05]] [[MM3 W07 Equations|W07 ▶]]

# W06 · Equations

> [!lede]
> Fourier Transforms · 10 equations · test yourself: [[MM3 Equation Recall|🧮 Recall]] · [[MM3 Equation Match|🎯 Match]] · [[MM3 Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 6, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Fourier transform
$$
g(k) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty}f(x)e^{-ikx}\,dx
$$
- $k$: wave number (m⁻¹)
- $x$: position (m)

### Inverse transform
$$
f(x) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty}g(k)e^{ikx}\,dk
$$
- $g$: transform (–)

### Delta function representation
$$
\delta(x) = \frac{1}{2\pi}\int_{-\infty}^{\infty}e^{ikx}\,dk
$$
- $δ$: Dirac delta (m⁻¹)

### Top hat transform
$$
\tilde f(k) = \frac{a}{\sqrt{2\pi}}\,\text{sinc}\frac{ka}{2}
$$
- $a$: width (m)

### Exponential transform
$$
\mathcal F[e^{-|t|}] = \sqrt{\frac2\pi}\frac{1}{1 + \omega^2}
$$
- $ω$: angular frequency (s⁻¹)

### Shift theorem
$$
\mathcal F[f(x - a)] = e^{-ika}g(k)
$$
- $a$: shift (m)

### Derivative rule
$$
\mathcal F[f'] = ik\,g(k)
$$
- $k$: wave number (m⁻¹)

### Parseval (transforms)
$$
\int|f|^2\,dx = \int|g|^2\,dk
$$
- $f, g$: transform pair (–)

### Convolution
$$
(f*h)(x) = \int f(u)h(x - u)\,du
$$
- $u$: dummy variable (m)

### Convolution theorem
$$
\mathcal F[f * h] = \sqrt{2\pi}\,\tilde f\,\tilde h
$$
- $f̃, h̃$: transforms (–)


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
