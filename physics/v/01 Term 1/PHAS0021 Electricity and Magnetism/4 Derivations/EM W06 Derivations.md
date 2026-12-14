---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W06"]
module: "EM"
lecture: 6
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W06"]]})
```
> [!tabs]
> [[EM W06 - Magnetic Fields and Magnetic Forces|Notes]] [[EM W06 Slides|Slides]] [[EM W06 Definitions|Defs]] [[EM W06 Equations|Eqns]] **Derivs** [[EM W06 Flashcards|Cards]] [[EM W06 Questions|Questions]] [[EM W05 Derivations|◀ W05]] [[EM W07 Derivations|W07 ▶]]

# W06 · Derivations

> [!lede]
> Magnetic Fields and Magnetic Forces · 6 derivations · practise them: [[EM Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 6, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "EM", "lec": 6})
```

## Written out in full
### Circular motion in a magnetic field
*Goal: Find r, T and ω for v ⟂ B.*

1. The force qvB is perpendicular to v, so it is centripetal: qvB = mv²/r.
2. r = mv/(qB).
3. T = 2πr/v = 2πm/(qB).
4. ω = 2π/T = qB/m: independent of v.

$$
r = \frac{mv}{qB},\quad \omega = \frac{qB}{m}
$$

### Hall voltage
*Goal: Derive $V_{H}$ for a strip of width d and thickness t.*

1. Carriers drift at $v_{d}$ and feel $qv_{d}$B sideways; charge builds up until $qE_{H}$ = $qv_{d}$B, so $E_{H}$ = $v_{d}$B.
2. I = $nqv_{d}$A with A = td, so $v_{d}$ = I/(nqtd).
3. $V_{H}$ = $E_{H}$d = $v_{d}$Bd = IB/(nqt).
4. Define $R_{H}$ = 1/nq: $V_{H}$ = $R_{H}$ IB/t.

$$
V_H = \frac{IB}{nqt}
$$

### Force on a straight current-carrying wire
*Goal: Show F = IL × B.*

1. Force on one carrier: $qv_{d}$ × B.
2. A segment of length L and area A contains nAL carriers: F = nALq $v_{d}$ × B.
3. I = $nqv_{d}$A, and define L along $v_{d}$ (direction of conventional current): F = IL × B.

$$
\mathbf{F} = I\mathbf{L}\times\mathbf{B}
$$

### Torque and energy of a current loop
*Goal: Show τ = m × B and U = −m·B.*

1. Rectangle sides a, b; normal at θ to B. Forces on the two a-sides: IaB each, opposite, lever arm (b/2) sin θ.
2. τ = 2 × IaB(b/2) sin θ = IAB sin θ; with m = IA n̂, τ = m × B.
3. τ = −dU/dθ ⇒ U = −∫IAB sin θ dθ = −IAB cos θ + C.
4. Choose U(90°) = 0: U = −m·B.

$$
U = -\mathbf{m}\cdot\mathbf{B}
$$

### Field of a long straight wire (Biot–Savart)
*Goal: Find B at distance a from a wire.*

1. dB = (μ₀I/4π) dx sin θ/r² (direction ẑ for every element).
2. Geometry: r = a/sin θ, x = −a/tan θ ⇒ dx = a dθ/sin²θ.
3. dB = (μ₀I/4πa) sin θ dθ.
4. Integrate θ₁ → θ₂: B = (μ₀I/4πa)(cos θ₁ − cos θ₂).
5. Infinite wire: θ₁ → 0, θ₂ → π: B = μ₀I/(2πa).

$$
B = \frac{\mu_0 I}{2\pi a}
$$

### Field on the axis of a current loop
*Goal: Find B at distance x along the axis of a loop of radius R.*

1. Every element ds is perpendicular to r̂, so |ds × r̂| = ds, with r² = x² + R².
2. dB = (μ₀I/4π) ds/(x² + R²); by symmetry only $dB_{x}$ = dB cos θ survives, cos θ = R/√(x² + R²).
3. $B_{x}$ = (μ₀I/4π) R/(x² + R²)${}^{3/2}$ ∮ds = (μ₀I/4π) R 2πR/(x² + R²)${}^{3/2}$.
4. $B_{x}$ = μ₀IR²/[2(x² + R²)${}^{3/2}$].
5. x = 0: μ₀I/2R. x ≫ R: μ₀IR²/2x³ = (μ₀/4π)2m/x³ with m = IπR².

$$
B_x = \frac{\mu_0 IR^2}{2(x^2+R^2)^{3/2}}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
