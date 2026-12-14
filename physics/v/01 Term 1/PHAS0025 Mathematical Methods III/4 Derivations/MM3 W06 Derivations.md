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
> [[MM3 W06 - Fourier Transforms|Notes]] [[MM3 W06 Slides|Slides]] [[MM3 W06 Definitions|Defs]] [[MM3 W06 Equations|Eqns]] **Derivs** [[MM3 W06 Flashcards|Cards]] [[MM3 W06 Questions|Questions]] [[MM3 W05 Derivations|◀ W05]] [[MM3 W07 Derivations|W07 ▶]]

# W06 · Derivations

> [!lede]
> Fourier Transforms · 4 derivations · practise them: [[MM3 Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 6, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "MM3", "lec": 6})
```

## Written out in full
### Transform of a top hat
*Goal: (a/√2π) sinc(ka/2)*

1. g = (1/√2π)$\int _{-a/2}^{a/2}$ $e^{-ikx}$dx.
2. = (1/√2π)[$e^{-ikx}$/(−ik)] = (1/√2π)(2 sin(ka/2)/k).
3. Write 2 sin(ka/2)/k = a sin(ka/2)/(ka/2).

$$
g = \frac{a}{\sqrt{2\pi}}\,\text{sinc}\frac{ka}{2}
$$

### Transform of $e^{-\vert x\vert }$
*Goal: √(2/π)/(1 + k²)*

1. Even, so g = √(2/π)$\int ₀^{\infty }$ $e^{-x}$cos kx dx.
2. = √(2/π) $Re\int ₀^{\infty }$ $e^{-(1 - ik)x}$dx = √(2/π) Re[1/(1 − ik)].
3. 1/(1 − ik) = (1 + ik)/(1 + k²).

$$
g = \sqrt{\frac2\pi}\frac{1}{1+k^2}
$$

### Parseval's theorem
*Goal: ∫|f|²dx = ∫|g|²dk*

1. ∫f*f dx = ∫dx (1/2π)∫∫g*(k)g(k')$e^{i(k' - k)x}$dk dk'.
2. Do the x integral first: $\int e^{i(k' - k)x}$dx = 2πδ(k' − k).
3. The delta collapses k': ∫g*(k)g(k)dk.

$$
\int|f|^2dx = \int|g|^2dk
$$

### Convolution theorem
*Goal: 𝓕[f * h] = √2π f̃h̃*

1. 𝓕[f * h] = (1/√2π)∫dx $e^{-ikx}$∫f(u)h(x − u)du.
2. Put y = x − u: $e^{-ikx}$ = $e^{-iku}$ $e^{-iky}$.
3. Separates into (1/√2π)∫f(u)$e^{-iku}$du × ∫h(y)$e^{-iky}$dy.
4. = f̃ × √2π h̃.

$$
\mathcal F[f*h] = \sqrt{2\pi}\tilde f\tilde h
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
