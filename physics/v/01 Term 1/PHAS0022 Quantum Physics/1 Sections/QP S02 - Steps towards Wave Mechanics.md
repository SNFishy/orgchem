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
> **Notes** [[QP S02 Slides|Slides]] [[QP S02 Definitions|Defs]] [[QP S02 Equations|Eqns]] [[QP S02 Derivations|Derivs]] [[QP S02 Flashcards|Cards]] [[QP S02 Questions|Questions]] [[QP S01 - Recap of Key Concepts|◀ S01]] [[QP S03 - Postulates of QM (Part I)|S03 ▶]]

# S02 · Steps towards Wave Mechanics

> [!lede]
> **Sources:** [[QP PS Week 2 - Solutions.pdf|QP PS Week 2 - Solutions]] · [[QP PS Week 2 - Questions.pdf|QP PS Week 2 - Questions]] · [[QP Section 2 - Steps towards Wave Mechanics.pdf|QP Section 2 - Steps towards Wave Mechanics]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 2, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "QP", "lec": 2, "strip": true, "word": "section"})
```
> [!summary] In one line
> The classical wave equation gives E = pv (wrong for matter), so we build an equation with one time derivative and two space derivatives that gives E = ħω = ħ²k²/2m; adding a potential gives the time-dependent Schrödinger equation, and when V doesn't depend on time, separating variables gives the time-independent Schrödinger equation with Ψ = ψ(x)$e^{-iEt/\hbar }$.

## 1. Plane waves recap
- A wave moving in +x: **A(x, t) = $A₀e^{i(kx - \omega t)}$**, with k = 2π/λ and ω = 2πf.
- **Euler**: $e^{ix}$ = cos x + i sin x, so it equals A₀[cos(kx − ωt) + i sin(kx − ωt)].
- A phase shift φ can be soaked into a **complex amplitude**: A₀' = $A₀e^{i\varphi }$.

## 2. Why the classical wave equation fails
- Classical waves obey ∂²A/∂x² = (1/v²) ∂²A/∂t².
- Plug in a plane wave: k² = ω²/v², so **ω = v|k|**.
- Then E = ħω = ħvk = **pv**: linear in p, like a photon. But a slow particle needs **E = p²/2m**.
- So we need **ω ∝ k²**: differentiate **once** in time, **twice** in space.

## 3. Building the Schrödinger equation
- Try ∂²A/∂x² = α ∂A/∂t. A plane wave gives −k² = −iαω, i.e. **k² = iαω**.
- We need ħ²k²/2m = ħω, so choose **α = 2m/(iħ)**.
- Multiply through to get the free-particle equation: iħ ∂A/∂t = −(ħ²/2m) ∂²A/∂x².
- Check: ħω (total energy) = ħ²k²/2m (kinetic energy).
- Add a potential energy term to get total = kinetic + potential:

> [!important] Time-dependent Schrödinger equation (TDSE)
> $$i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V(x,t)\Psi$$

- It is **postulated**, not derived. We made it consistent with E = ħω, p = ħk and E = p²/2m, and it has worked brilliantly since 1926.
- Its solutions **Ψ(x, t)** are **wave functions**. Because of the i, they are genuinely **complex** (not just a convenience as for classical waves).

## 4. Separation of variables: the TISE
- If **V = V(x)** only (a **closed system**, energy conserved), try **Ψ(x, t) = ψ(x)T(t)**.
- Substitute and divide by ψT:
$$\frac{i\hbar}{T}\frac{dT}{dt} = -\frac{\hbar^2}{2m\psi}\frac{d^2\psi}{dx^2} + V(x)$$
- Left side depends only on t, right only on x, so **both equal a constant E** (the energy).
- Time part: dT/dt = −(iE/ħ)T, so **T(t) = $e^{-iEt/\hbar }$**.
- Space part is the **TISE**:

> [!important] Time-independent Schrödinger equation (TISE)
> $$-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V(x)\psi = E\psi$$

- Full solution: **Ψ(x, t) = ψ(x)$e^{-iEt/\hbar }$ = ψ(x)$e^{-i\omega t}$**.

## 5. Solving the TISE where V = V₀ and E > V₀
- Rearrange: −(ħ²/2m)ψ'' = (E − V₀)ψ. Try ψ = $e^{\alpha x}$: −ħ²α²/2m = E − V₀ > 0, so α must be imaginary: **α = ±ik** with
$$k = \frac{\sqrt{2m(E - V_0)}}{\hbar}$$
- Check: ħ²k²/2m + V₀ = E (kinetic + potential = total).
- $**e^{+ikx}$**: particle moving **right** with p = +ħk. $**e^{-ikx}$**: moving **left** with p = −ħk.
- The two have the **same energy** (degenerate), so any mix is also a solution:
$$\psi = Ae^{ikx} + Be^{-ikx} = C\cos kx + D\sin kx$$
with C = A + B and D = i(A − B).

> [!check] Can you…
> - show why the classical wave equation gives E = pv and fails for matter?
> - motivate the TDSE from E = ħω, p = ħk and E = p²/2m?
> - separate variables to get the TISE and T(t) = $e^{-iEt/\hbar }$?
> - solve the TISE for constant V with E > V₀ and interpret $e^{\pm ikx}$?
> - convert between the exponential and cos/sin forms?

## 🚦 Rate this section
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[QP Specification|Quantum specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "QP", "lec": 2})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
