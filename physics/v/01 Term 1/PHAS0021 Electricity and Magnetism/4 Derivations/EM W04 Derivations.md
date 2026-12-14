---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W04"]
module: "EM"
lecture: 4
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W04"]]})
```
> [!tabs]
> [[EM W04 - Capacitors|Notes]] [[EM W04 Slides|Slides]] [[EM W04 Definitions|Defs]] [[EM W04 Equations|Eqns]] **Derivs** [[EM W04 Flashcards|Cards]] [[EM W04 Questions|Questions]] [[EM W03 Derivations|◀ W03]] [[EM W05 Derivations|W05 ▶]]

# W04 · Derivations

> [!lede]
> Capacitors · 5 derivations · practise them: [[EM Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 4, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "EM", "lec": 4})
```

## Written out in full
### Parallel-plate capacitance
*Goal: Show C = ε₀A/d.*

1. Gaussian surface enclosing the + plate's charge q, with flux only through the face between the plates: EA = q/ε₀, so E = q/(ε₀A).
2. ΔV = ∫ from − to + of E ds = Ed (E uniform).
3. ΔV = qd/(ε₀A).
4. C = q/ΔV = ε₀A/d.

$$
C = \frac{\varepsilon_0 A}{d}
$$

### Spherical capacitance
*Goal: Find C for concentric spheres of radii a < b.*

1. Gaussian sphere a < r < b: E4πr² = q/ε₀, so E = q/(4πε₀r²).
2. ΔV = −$\int _{b}^{a}$ E dr = (q/4πε₀)(1/a − 1/b) = (q/4πε₀)(b − a)/(ab).
3. C = q/ΔV = 4πε₀ab/(b − a).
4. Let b → ∞: C → 4πε₀a, an isolated sphere.

$$
C = 4\pi\varepsilon_0\frac{ab}{b-a}
$$

### Cylindrical capacitance
*Goal: Find C for coaxial cylinders a < b, length L.*

1. Gaussian cylinder radius r, length L: E2πrL = q/ε₀, so E = q/(2πε₀Lr).
2. ΔV = $\int _{a}^{b}$ E dr = (q/2πε₀L) ln(b/a).
3. C = 2πε₀L/ln(b/a).

$$
C = \frac{2\pi\varepsilon_0 L}{\ln(b/a)}
$$

### Series and parallel combinations
*Goal: Find the equivalent capacitance.*

1. Series: each carries the same q; $\Delta V_{\text{tot}}$ = q/C₁ + q/C₂ = q/$C_{\text{eq}}$, so 1/$C_{\text{eq}}$ = 1/C₁ + 1/C₂.
2. Parallel: each has the same ΔV; $q_{\text{tot}}$ = C₁ΔV + C₂ΔV = $C_{\text{eq}}$ΔV, so $C_{\text{eq}}$ = C₁ + C₂.

$$
\frac{1}{C_s} = \sum\frac{1}{C_i},\quad C_p = \sum C_i
$$

### Energy stored and energy density
*Goal: Show U = ½CV² and u = ½ε₀E².*

1. Moving dq across when the voltage is V′ = q′/C costs dW = (q′/C) dq′.
2. U = $\int ₀^{Q}$ q′/C dq′ = Q²/2C = ½CV² = ½QV.
3. Parallel plates: C = ε₀A/d, V = Ed: U = ½(ε₀A/d)E²d² = ½ε₀E²(Ad).
4. Divide by the volume Ad: u = ½ε₀E².

$$
u = \tfrac12\varepsilon_0E^2
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
