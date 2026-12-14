---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/QP", "phys/QP/S02"]
module: "QP"
lecture: 2
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S02"]]})
```
> [!tabs]
> [[QP S02 - Steps towards Wave Mechanics|Notes]] [[QP S02 Slides|Slides]] [[QP S02 Definitions|Defs]] [[QP S02 Equations|Eqns]] **Derivs** [[QP S02 Flashcards|Cards]] [[QP S02 Questions|Questions]] [[QP S01 Derivations|◀ S01]] [[QP S03 Derivations|S03 ▶]]

# S02 · Derivations

> [!lede]
> Steps towards Wave Mechanics · 3 derivations · practise them: [[QP Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 2, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "QP", "lec": 2})
```

## Written out in full
### Motivating the TDSE
*Goal: iħ ∂Ψ/∂t = −(ħ²/2m)∂²Ψ/∂x² + VΨ*

1. The classical wave equation gives ω = vk, so E = pv, not p²/2m.
2. We need ω ∝ k², so try ∂²A/∂x² = α ∂A/∂t.
3. A plane wave gives k² = iαω.
4. Require ħ²k²/2m = ħω: α = 2m/(iħ).
5. Rearranged: iħ ∂A/∂t = −(ħ²/2m)∂²A/∂x² (total energy = kinetic).
6. Add the potential energy: total = kinetic + potential.

$$
i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V\Psi
$$

### TISE by separation of variables
*Goal: −(ħ²/2m)ψ'' + Vψ = Eψ and T = $e^{-iEt/\hbar }$*

1. With V = V(x), put Ψ = ψ(x)T(t) into the TDSE.
2. Partial derivatives become full ones: iħψ dT/dt = −(ħ²/2m)Tψ'' + VψT.
3. Divide by ψT: (iħ/T)dT/dt = −(ħ²/2mψ)ψ'' + V.
4. LHS depends only on t, RHS only on x, so both equal a constant E.
5. Time: dT/dt = −(iE/ħ)T gives T = $e^{-iEt/\hbar }$.
6. Space: multiply by ψ to get the TISE.

$$
\Psi(x,t) = \psi(x)e^{-iEt/\hbar}
$$

### Free particle in constant potential
*Goal: ψ = $Ae^{ikx}$ + $Be^{-ikx}$, k = √(2m(E − V₀))/ħ*

1. TISE: −(ħ²/2m)ψ'' = (E − V₀)ψ.
2. Try ψ = $e^{\alpha x}$: −ħ²α²/2m = E − V₀.
3. E − V₀ > 0 forces α² < 0, so α = ±ik.
4. Then ħ²k²/2m = E − V₀.
5. Both signs work with the same E, so any combination does.

$$
k = \frac{\sqrt{2m(E-V_0)}}{\hbar}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
