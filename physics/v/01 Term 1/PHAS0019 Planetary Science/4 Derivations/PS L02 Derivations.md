---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/PS", "phys/PS/L02"]
module: "PS"
lecture: 2
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L02"]]})
```
> [!tabs]
> [[PS L02 - Orbital Dynamics and Tidal Effects|Notes]] [[PS L02 Slides|Slides]] [[PS L02 Definitions|Defs]] [[PS L02 Equations|Eqns]] **Derivs** [[PS L02 Flashcards|Cards]] [[PS L02 Questions|Questions]] [[PS L01 Derivations|◀ L01]] [[PS L03 Derivations|L03 ▶]]

# L02 · Derivations

> [!lede]
> Orbital Dynamics and Tidal Effects · 4 derivations · practise them: [[PS Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 2, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "PS", "lec": 2})
```

## Written out in full
### Kepler's second law from angular momentum
*Goal: Show dA/dt = L/2m.*

1. In time dt the planet sweeps a thin triangle of base r and height r dθ.
2. Its area is dA = ½ r · r dθ = ½ r² dθ.
3. So dA/dt = ½ r² dθ/dt = ½ r² ω.
4. Angular momentum is L = m r² ω, so r² ω = L/m.
5. Hence dA/dt = L/2m, which is constant because gravity is a central force.

$$
\frac{dA}{dt} = \frac{L}{2m}
$$

### Kepler's third law for an ellipse
*Goal: Show P² = 4π²a³/GM for any ellipse.*

1. Period = total area / rate of sweeping: P = πab / (L/2m).
2. From the orbit solution, L² = a(1 − e²) G M m².
3. Ellipse geometry (Pythagoras on focus–centre–minor-axis triangle): b² = a²(1 − e²).
4. Square: P² = 4π²a²b²m²/L² = 4π²a²·a²(1 − e²) m² / [a(1 − e²) G M m²].
5. Cancel to get P² = 4π²a³/GM: it depends only on a.

$$
P^2 = \frac{4\pi^2}{GM}a^3
$$

### Angular momentum from the orbit equation (Sheet 1 Q6)
*Goal: Show L² = a(1 − e²)GMm².*

1. Equation of motion solution: 1/r = GMm²/L² + A cos θ.
2. Ellipse: a(1 − e²)/r = 1 + e cos θ, i.e. 1/r = 1/[a(1 − e²)] + [e/a(1 − e²)] cos θ.
3. Match the constant terms: GMm²/L² = 1/[a(1 − e²)].
4. Rearrange: L² = a(1 − e²) G M m².

$$
L^2 = a(1-e^2)GMm^2
$$

### Roche limit approximation
*Goal: Find the distance at which tides beat self-gravity.*

1. Tidal (differential) gravity across distance d: $\Delta a_{g}$ ≈ 2GMd/r³ (Taylor expansion of GM/r²).
2. Add differential centrifugal acceleration for synchronous rotation: dω² = GMd/r³ (using ω² = GM/r³).
3. Total disruptive acceleration ≈ 3GMd/r³.
4. Self-gravity holding the surface: Gm/d².
5. Disruption when 3GMd/r³ > Gm/d², i.e. r < d(3M/m)${}^{1/3}$.
6. Write M = (4/3)$\pi R³\rho _{P}$ and m = (4/3)πd³ρ: $r_{\text{Roche}}$ ≈ $3^{1/3}$ R ($\rho _{P}$/ρ)${}^{1/3}$ ≈ 1.44 R ($\rho _{P}$/ρ)${}^{1/3}$.

$$
r_{\text{Roche}} \approx 1.44\,R\left(\rho_P/\rho\right)^{1/3}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
