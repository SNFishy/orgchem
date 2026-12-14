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
> [[MM3 W06 - Fourier Transforms|Notes]] [[MM3 W06 Slides|Slides]] **Defs** [[MM3 W06 Equations|Eqns]] [[MM3 W06 Derivations|Derivs]] [[MM3 W06 Flashcards|Cards]] [[MM3 W06 Questions|Questions]] [[MM3 W05 Definitions|◀ W05]] [[MM3 W07 Definitions|W07 ▶]]

# W06 · Definitions

> [!lede]
> Fourier Transforms · 13 definitions · test yourself: [[MM3 Definition Test|🔤 Definition Test]] · [[MM3 Definition Recall|🧠 Recall]] · [[MM3 Fill the Gap|✏️ Fill the Gap]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 6, "page": "defs"})
```
- **Fourier transform**: g(k) = (1/√2π)∫f(x)$e^{-ikx}$dx, which breaks a non-periodic function into a continuous spread of wave numbers.
- **Inverse Fourier transform**: f(x) = (1/√2π)∫g(k)$e^{ikx}$dk, rebuilding the function from its transform.
- **Fourier cosine transform**: For even f: g(k) = √(2/π)$\int ₀^{\infty }$ f cos kx dx.
- **Dirac delta function**: δ(x − a): zero except at a, unit area, and ∫f(x)δ(x − a)dx = f(a).
- **Sifting property**: ∫f(x)δ(x − a)dx = f(a).
- **Integral representation of the delta function**: δ(x) = (1/2π)$\int e^{ikx}$dk.
- **Sinc function**: sinc u = sin u/u, the transform shape of a top hat.
- **Parseval's theorem (transforms)**: ∫|f(x)|²dx = ∫|g(k)|²dk.
- **Convolution**: (f * h)(x) = ∫f(u)h(x − u)du, smearing one function with another.
- **Convolution theorem**: The transform of a convolution is √2π times the product of the transforms (in the 1/√2π convention).
- **Deconvolution**: Recovering a true signal from a measured one by dividing out the instrument's transform.
- **Bandwidth theorem**: Δx Δk ≳ 1 (or Δt Δω ≳ 1): narrow in one domain means wide in the other.
- **Dummy variable**: An integration variable that can be renamed without changing the result.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
