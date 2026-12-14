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
> [[MM3 W03 - Series Solutions Singular Points, Fuchs and Hermite|Notes]] [[MM3 W03 Slides|Slides]] [[MM3 W03 Definitions|Defs]] [[MM3 W03 Equations|Eqns]] **Derivs** [[MM3 W03 Flashcards|Cards]] [[MM3 W03 Questions|Questions]] [[MM3 W02 Derivations|◀ W02]] [[MM3 W04 Derivations|W04 ▶]]

# W03 · Derivations

> [!lede]
> Series Solutions: Singular Points, Fuchs and Hermite · 2 derivations · practise them: [[MM3 Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 3, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "MM3", "lec": 3})
```

## Written out in full
### Hermite recurrence and quantisation
*Goal: aₙ₊₂ = 2(n − ν)aₙ/((n + 1)(n + 2)), ν = n*

1. y = Σaₙxⁿ: y'' gives Σ(n + 2)(n + 1)aₙ₊₂xⁿ; −2xy' gives Σ−2naₙxⁿ.
2. Equate xⁿ: (n + 2)(n + 1)aₙ₊₂ − 2naₙ + 2νaₙ = 0.
3. Large n: aₙ₊₂/aₙ → 2/n, the same as $e^{x²}$.
4. That growth ruins normalisation, so the series must stop: ν = n for some integer.

$$
a_{n+2} = \frac{2(n-\nu)}{(n+1)(n+2)}a_n
$$

### Second solution of 4x²y'' + y = 0
*Goal: y₂ = √x ln x*

1. Indicial: 4k(k − 1) + 1 = (2k − 1)² = 0 ⇒ k = ½ (double).
2. Recurrence: (2n + 2k − 1)²aₙ = 0 ⇒ aₙ = 0 for n ≥ 1, so y₁ = √x.
3. y₂ = √x u: substitute; the u term cancels, leaving u'' + u'/x = 0.
4. u' = C/x ⇒ u = ln x.

$$
y_2 = \sqrt x\ln x
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
