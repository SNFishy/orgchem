---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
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
> [[MM3 W06 - Fourier Transforms|Notes]] [[MM3 W06 Slides|Slides]] [[MM3 W06 Definitions|Defs]] [[MM3 W06 Equations|Eqns]] [[MM3 W06 Derivations|Derivs]] [[MM3 W06 Flashcards|Cards]] **Questions** [[MM3 W05 Questions|◀ W05]] [[MM3 W07 Questions|W07 ▶]]

# W06 · Questions

> [!lede]
> 8 exam-style questions and 10 true/false checks for Fourier Transforms. Practise them interactively in the [[MM3 Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 6, "page": "qs"})
```
> [!question] Q1 · 8 marks · MM3 PS Fourier Q7
> (a) Show that for even f the transform pair becomes cosine transforms with √(2/π). (b) If g(k) = λ√(π/2)$e^{-\lambda \vert k\vert }$, find f(x). (c) Prove Parseval's identity.
>
> > [!success]- Mark scheme
> > (a) $e^{\pm ikx}$ = cos kx ± i sin kx; for even f the sine part integrates to zero and the cosine part doubles over (0, ∞) [2]. (b) f = √(2/π)$\int ₀^{\infty }$λ√(π/2)$e^{-\lambda k}$cos kx dk = λ·λ/(λ² + x²) = λ²/(λ² + x²) [6]. (c) Substitute the inverse transforms into ∫|f|², use $\int e^{i(k' - k)x}$dx = 2πδ(k' − k), collapse to ∫|g|²dk [4].

> [!question] Q2 · 8 marks · MM3 PS Fourier Q8
> (a) Find g(ω) = (1/√2π)∫f $e^{-i\omega x}$dx for f = sin(πx/2) on |x| ≤ 1, 0 outside. (b) Find its nodes.
>
> > [!success]- Mark scheme
> > (a) f is odd, so only −i∫f sin ωx survives: g = (−2i/√2π)∫₀¹ sin(πx/2) sin ωx dx [2] = (2i/√2π)·ω cos ω/(ω² − π²/4) = 8iω cos ω/(√2π(4ω² − π²)) [3]. (b) g = 0 at ω = 0 and where cos ω = 0, except ω = ±π/2 (where the denominator also vanishes and g is finite): ω = ±3π/2, ±5π/2, … [3].

> [!question] Q3 · 12 marks · MM3 PS Fourier Q9
> Two slits of width a centred at ±d: transmission = top hat (width a) convolved with δ(x − d) + δ(x + d). Given f̃(k) = (a/√2π)sinc(ak/2), find g̃(k) and the transmitted k distribution.
>
> > [!success]- Mark scheme
> > Transmission = f * g with g = δ(x − d) + δ(x + d) [4]. g̃ = (1/√2π)($e^{-ikd}$ + $e^{ikd}$) = (2/√2π)cos kd [3]. Convolution theorem: √2π f̃g̃ = (2a/√2π)sinc(ak/2)cos kd [3]. Intensity ∝ sinc²(ak/2)cos²(kd): fringes (cos²) under the single-slit envelope (sinc²) [2].

> [!question] Q4 · 8 marks · MM3 PS Fourier Q10
> (i) Find the transform of f(t) = $e^{-\vert t\vert }$. (ii) Two such pulses arrive at t = ±a: write the signal as a convolution and find its transform.
>
> > [!success]- Mark scheme
> > (i) √(2/π)·1/(1 + ω²) (split the integral at 0) [4]. (ii) h = f * [δ(t − a) + δ(t + a)] = $e^{-\vert t-a\vert }$ + $e^{-\vert t+a\vert }$ [2]; transform √2π × √(2/π)/(1 + ω²) × (2/√2π)cos ωa = 2√(2/π)cos(ωa)/(1 + ω²) [2].

> [!question] Q5 · 3 marks
> What are the transforms of f(x − a) and f'(x) in terms of g(k)?
>
> > [!success]- Mark scheme
> > f(x − a) → $e^{-ika}$g(k): a shift only changes the phase [1.5]. f' → ikg(k): differentiation becomes multiplication by ik [1.5].

> [!question] Q6 · 4 marks
> Explain how the Fourier transform illustrates the uncertainty principle.
>
> > [!success]- Mark scheme
> > A narrow wave packet in x needs a wide range of k to build it, and a narrow g(k) gives a wide f(x) [1]. Quantitatively ΔxΔk ≳ 1, with equality ½ for a Gaussian [1]. With p = ħk this is ΔxΔp ≥ ħ/2 [1]. Similarly short pulses have broad frequency spectra (ΔtΔω ≳ 1) [1].

> [!question] Q7 · 2 marks
> Using the transform of $e^{-\vert t\vert }$, evaluate $\int _{-\infty }^{\infty }$dω/(1 + ω²)² by Parseval.
>
> > [!success]- Mark scheme
> > $\int e^{-2\vert t\vert }$dt = 1 [1]. = ∫(2/π)/(1 + ω²)²dω ⇒ ∫dω/(1 + ω²)² = π/2 [1].

> [!question] Q8 · 3 marks
> What does convolving a function with δ(x − a) do, and why is that useful?
>
> > [!success]- Mark scheme
> > f * δ(x − a) = f(x − a): it places a copy of f at a [1]. A row of deltas convolved with one shape builds repeated structures (slits, lattices, pulse trains) [1], whose transform is then just a product by the convolution theorem [1].

## True or false?
- The transform of a top hat is a sinc function. → **True**. (a/√2π)sinc(ka/2).
- A narrow function has a narrow Fourier transform. → **False**. Narrow in x means wide in k.
- A Gaussian transforms into a Gaussian. → **True**. Widths σ and 1/σ.
- The transform of f' is ikg(k). → **True**. Derivatives become multiplication.
- Shifting f only changes the phase of its transform. → **True**. Factor $e^{-ika}$.
- The convolution theorem turns a product in x into a product in k. → **False**. A convolution in x becomes a product in k.
- ∫|f|²dx = ∫|g|²dk. → **True**. Parseval's theorem.
- δ(x) = (1/2π)$\int e^{ikx}$dk. → **True**. The basis of the inversion formula.
- There is only one possible normalisation convention for the transform. → **False**. 1/√2π each way, or 1/2π on one side, and the sign of the exponent varies.
- Two-slit intensity is the single-slit sinc² envelope times cos² fringes. → **True**. From the convolution theorem.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
