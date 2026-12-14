---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/QP", "phys/QP/S05"]
module: "QP"
lecture: 5
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S05"]]})
```
> [!tabs]
> [[QP S05 - Periodic Potentials and Band Structure|Notes]] [[QP S05 Slides|Slides]] [[QP S05 Definitions|Defs]] [[QP S05 Equations|Eqns]] **Derivs** [[QP S05 Flashcards|Cards]] [[QP S05 Questions|Questions]] [[QP S04 Derivations|◀ S04]] [[QP S06 Derivations|S06 ▶]]

# S05 · Derivations

> [!lede]
> Periodic Potentials and Band Structure · 4 derivations · practise them: [[QP Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 5, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "QP", "lec": 5})
```

## Written out in full
### Allowed k from periodic boundary conditions
*Goal: k = 2πn/Na*

1. Bloch: ψ(x + Na) = u(x + Na)$e^{ik(x + Na)}$ = u(x)$e^{ikx}$ $e^{ikNa}$.
2. Periodic BC: ψ(x + Na) = ψ(x) = u(x)$e^{ikx}$.
3. So $e^{ikNa}$ = 1, i.e. kNa = 2πn.

$$
k = \frac{2\pi n}{Na}
$$

### Alternative form of Bloch's theorem
*Goal: ψ(x + a) = ψ(x)$e^{ika}$*

1. ψ(x + a) = u(x + a)$e^{ik(x + a)}$.
2. u(x + a) = u(x), so = u(x)$e^{ikx}$ $e^{ika}$.
3. u(x)$e^{ikx}$ = ψ(x).

$$
\psi(x+a) = \psi(x)e^{ika}
$$

### Slope jump across a delta function
*Goal: ψ'(0⁺) − ψ'(0⁻) = (2mV₀/ħ²)ψ(0)*

1. TISE: −(ħ²/2m)ψ'' + V₀δ(x)ψ = Eψ.
2. Integrate from −ε to ε.
3. ∫ψ'' = ψ'(ε) − ψ'(−ε); ∫V₀δψ = V₀ψ(0); ∫Eψ → 0 as ε → 0.
4. So −(ħ²/2m)[ψ'] + V₀ψ(0) = 0.

$$
\Delta\psi' = \frac{2mV_0}{\hbar^2}\psi(0)
$$

### Kronig–Penney limits
*Goal: free particle and infinite well*

1. V₀ → 0: cos αa = cos ka, so α = k and E = ħ²k²/2m.
2. V₀ → ∞: the first term would exceed 1 unless sin αa → 0.
3. So αa = nπ: E = n²π²ħ²/(2ma²), the infinite well of width a.

$$
\text{bands interpolate between free particle and box levels}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
