---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/QP", "phys/QP/S01"]
module: "QP"
lecture: 1
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S01"]]})
```
> [!tabs]
> [[QP S01 - Recap of Key Concepts|Notes]] [[QP S01 Slides|Slides]] [[QP S01 Definitions|Defs]] [[QP S01 Equations|Eqns]] **Derivs** [[QP S01 Flashcards|Cards]] [[QP S01 Questions|Questions]] [[QP S02 Derivations|S02 ▶]]

# S01 · Derivations

> [!lede]
> Recap of Key Concepts · 4 derivations · practise them: [[QP Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 1, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "QP", "lec": 1})
```

## Written out in full
### Compton shift
*Goal: Δλ = (h/$m_{e}$c)(1 − cos θ)*

1. Momentum: $p_{e}$ = p₀ − p₁, so $p_{e}$² = p₀² + p₁² − 2p₀p₁ cos θ.
2. Energy: p₀c + $m_{e}$c² = p₁c + √($m_{e}$²c⁴ + $p_{e}$²c²).
3. Move p₁c across and square: (p₀ − p₁)² + $2m_{e}$c(p₀ − p₁) = $p_{e}$².
4. Equate the two $p_{e}$² expressions: −2p₀p₁ + $2m_{e}$c(p₀ − p₁) = −2p₀p₁ cos θ.
5. Divide by 2p₀p₁: $m_{e}$c(1/p₁ − 1/p₀) = 1 − cos θ.
6. Use p = h/λ: ($m_{e}$c/h)(λ₁ − λ₀) = 1 − cos θ.

$$
\Delta\lambda = \frac{h}{m_ec}(1-\cos\theta)
$$

### Photon momentum p = ħk
*Goal: p = ħk*

1. Relativity for a massless particle: E = pc.
2. Quantum: E = hf, so p = hf/c.
3. f = c/λ gives p = h/λ.
4. With k = 2π/λ and ħ = h/2π: p = ħk.

$$
p = \hbar k
$$

### Double slit fringe spacing
*Goal: Δy = Dλ/d*

1. Bright fringes where the path difference is a whole number of wavelengths: d sin θₙ = nλ.
2. Small angles: sin θ ≈ tan θ ≈ θ, so θₙ ≈ nλ/d.
3. Position on screen: yₙ = D tan θₙ ≈ nDλ/d.
4. Neighbouring fringes differ by one n.

$$
\Delta y \approx \frac{D\lambda}{d}
$$

### Free electron can't absorb a photon
*Goal: show E₀ = 0 is forced*

1. Energy: E₀ + $m_{e}$c² = √($m_{e}$²c⁴ + $p_{e}$²c²).
2. Square: E₀² + $2E₀m_{e}$c² = $p_{e}$²c².
3. Momentum: $p_{e}$ = p₀ = E₀/c, so $p_{e}$²c² = E₀².
4. Substitute: $2E₀m_{e}$c² = 0.

$$
E_0 = 0\ \text{(impossible)}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
