---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/MM3", "phys/MM3/W02"]
module: "MM3"
lecture: 2
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W02"]]})
```
> [!tabs]
> [[MM3 W02 - Series Solutions Frobenius' Method|Notes]] [[MM3 W02 Slides|Slides]] [[MM3 W02 Definitions|Defs]] [[MM3 W02 Equations|Eqns]] **Derivs** [[MM3 W02 Flashcards|Cards]] [[MM3 W02 Questions|Questions]] [[MM3 W01 Derivations|◀ W01]] [[MM3 W03 Derivations|W03 ▶]]

# W02 · Derivations

> [!lede]
> Series Solutions: Frobenius' Method · 3 derivations · practise them: [[MM3 Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 2, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "MM3", "lec": 2})
```

## Written out in full
### Indicial equation and recurrence for y'' − y' − 2y = 0
*Goal: k = 0, 1 and aⱼ₊₂ = aⱼ₊₁/(j + 2) + 2aⱼ/((j + 1)(j + 2))*

1. Substitute y = Σaⱼ$x^{j+k}$.
2. The lowest power $x^{k-2}$ only appears in y'': a₀k(k − 1) = 0 ⇒ k = 0 or 1.
3. With k = 0, shift so all terms carry xʲ: (j + 2)(j + 1)aⱼ₊₂ − (j + 1)aⱼ₊₁ − 2aⱼ = 0.
4. Rearrange.

$$
a_{j+2} = \frac{a_{j+1}}{j+2} + \frac{2a_j}{(j+1)(j+2)}
$$

### Power series for y'' − xy' − y = 0
*Goal: y = $e^{x²/2}$ for y(0) = 1, y'(0) = 0*

1. y = Σaₙxⁿ: Σ(n + 2)(n + 1)aₙ₊₂xⁿ − Σnaₙxⁿ − Σaₙxⁿ = 0.
2. aₙ₊₂ = aₙ/(n + 2).
3. y'(0) = 0 ⇒ a₁ = 0 ⇒ all odd terms vanish; a₀ = 1.
4. a₂ = 1/2, a₄ = 1/8, a₆ = 1/48: a₂ₙ = 1/(2ⁿn!).

$$
y = \sum\frac{x^{2n}}{2^nn!} = e^{x^2/2}
$$

### Ratio test for a terminating-type recurrence
*Goal: converges for all x*

1. For x y'' + (1 + p − x)y' + by = 0: aₙ₊₁/aₙ = (n + k − b)/((n + k + 1)(n + k + 1 + p)).
2. As n → ∞ this behaves like 1/n.
3. So |aₙ₊₁x/aₙ| → 0 < 1 for every x.

$$
\text{converges for all } x;\ \text{terminates at } n = m \text{ if } b = m
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
