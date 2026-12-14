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
> [[MM3 W05 - Fourier Series|Notes]] [[MM3 W05 Slides|Slides]] [[MM3 W05 Definitions|Defs]] [[MM3 W05 Equations|Eqns]] **Derivs** [[MM3 W05 Flashcards|Cards]] [[MM3 W05 Questions|Questions]] [[MM3 W04 Derivations|◀ W04]] [[MM3 W06 Derivations|W06 ▶]]

# W05 · Derivations

> [!lede]
> Fourier Series · 4 derivations · practise them: [[MM3 Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 5, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "MM3", "lec": 5})
```

## Written out in full
### Fourier coefficients from orthogonality
*Goal: aₘ = (1/π)∫f cos mx dx*

1. Multiply f = ½a₀ + Σ(aₙ cos nx + bₙ sin nx) by cos mx.
2. Integrate over (−π, π).
3. ∫cos nx cos mx = πδₙₘ and ∫sin nx cos mx = 0.
4. Only the n = m cosine term survives: ∫f cos mx = πaₘ.

$$
a_m = \frac1\pi\int_{-\pi}^{\pi}f\cos mx\,dx
$$

### Fourier series of x
*Goal: x = 2Σ(−1)${}^{n+1}$ sin nx/n*

1. x is odd, so aₙ = 0.
2. bₙ = (2/π)$\int ₀^{\pi }$ x sin nx dx.
3. By parts: = (2/π)[−x cos nx/n]$₀^{\pi }$ + (2/π)∫cos nx/n = −2cos nπ/n.
4. cos nπ = (−1)ⁿ, so bₙ = 2(−1)${}^{n+1}$/n.

$$
x = 2\sum\frac{(-1)^{n+1}}{n}\sin nx
$$

### Leibniz series π/4
*Goal: 1 − 1/3 + 1/5 − … = π/4*

1. Put x = π/2 in x = 2Σ(−1)${}^{n+1}$ sin nx/n.
2. sin(nπ/2) = 0 for even n, and (−1)${}^{m}$ for n = 2m + 1.
3. π/2 = 2Σ(−1)${}^{m}$/(2m + 1).

$$
\sum_{m=0}^{\infty}\frac{(-1)^m}{2m+1} = \frac\pi4
$$

### Basel-type sums from x²
*Goal: Σ1/n² = π²/6, Σ1/n⁴ = π⁴/90*

1. cₙ = 2(−1)ⁿ/n², c₀ = π²/3, so x² = π²/3 + 4Σ(−1)ⁿcos nx/n².
2. At x = π: π² = π²/3 + 4Σ1/n² ⇒ Σ1/n² = π²/6.
3. Parseval: (1/2π)∫x⁴ = π⁴/5 = π⁴/9 + 2Σ4/n⁴.
4. So Σ1/n⁴ = (π⁴/5 − π⁴/9)/8 = π⁴/90.

$$
\sum\frac{1}{n^4} = \frac{\pi^4}{90}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
