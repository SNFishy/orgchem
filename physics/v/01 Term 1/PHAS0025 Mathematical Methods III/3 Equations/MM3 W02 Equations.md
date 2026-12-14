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
> [[MM3 W02 - Series Solutions Frobenius' Method|Notes]] [[MM3 W02 Slides|Slides]] [[MM3 W02 Definitions|Defs]] **Eqns** [[MM3 W02 Derivations|Derivs]] [[MM3 W02 Flashcards|Cards]] [[MM3 W02 Questions|Questions]] [[MM3 W01 Equations|◀ W01]] [[MM3 W03 Equations|W03 ▶]]

# W02 · Equations

> [!lede]
> Series Solutions: Frobenius' Method · 5 equations · test yourself: [[MM3 Equation Recall|🧮 Recall]] · [[MM3 Equation Match|🎯 Match]] · [[MM3 Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 2, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Frobenius ansatz
$$
y = \sum_{j=0}^{\infty}a_jx^{j+k}
$$
- $aⱼ$: coefficients (a₀ ≠ 0) (–)
- $k$: index from indicial equation (–)

### Indicial equation (general)
$$
k(k-1) + p_0k + q_0 = 0
$$
- $p₀$: lim (x − x₀)p(x) (–)
- $q₀$: lim (x − x₀)²q(x) (–)

### Ratio test
$$
S = \lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}x\right| < 1
$$
- $S$: ratio limit (–)

### Recurrence for y'' − y' − 2y = 0
$$
a_{j+2} = \frac{a_{j+1}}{j+2} + \frac{2a_j}{(j+1)(j+2)}
$$
- $j$: index (–)

### Recurrence for y'' − xy' − y = 0
$$
a_{n+2} = \frac{a_n}{n+2}
$$
- $n$: index (–)


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
