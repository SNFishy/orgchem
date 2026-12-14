---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
tags: ["phys/MM3", "phys/MM3/W08"]
module: "MM3"
lecture: 8
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W08"]]})
```
> [!tabs]
> [[MM3 W08 - Lagrangian and Hamiltonian Mechanics|Notes]] [[MM3 W08 Slides|Slides]] [[MM3 W08 Definitions|Defs]] [[MM3 W08 Equations|Eqns]] [[MM3 W08 Derivations|Derivs]] [[MM3 W08 Flashcards|Cards]] **Questions** [[MM3 W07 Questions|◀ W07]] [[MM3 W09 Questions|W09 ▶]]

# W08 · Questions

> [!lede]
> 8 exam-style questions and 7 true/false checks for Lagrangian and Hamiltonian Mechanics. Practise them interactively in the [[MM3 Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 8, "page": "qs"})
```
> [!question] Q1 · 2 marks · Notes
> Define the canonical momentum and give it for a pendulum of length l.
>
> > [!success]- Mark scheme
> > $p_{i}$ = ∂L/$\partial \dot{q}_{i}$ [1]; for L = ½ml²θ̇² + mgl cos θ, $p_{\theta}$ = ml²θ̇ (an angular momentum) [1].

> [!question] Q2 · 3 marks · Notes
> Write the Hamiltonian in terms of L, and say when it equals the total energy.
>
> > [!success]- Mark scheme
> > H = $\Sigma p_{i}$ $\dot{q}_{i}$ − L, written in q and p [2]. It equals T + V for conservative, non-relativistic systems where T is quadratic in the velocities [1].

> [!question] Q3 · 8 marks · Notes
> Starting from L = ½mẋ² − ½kx², find H and use Hamilton's equations to recover the SHM equation.
>
> > [!success]- Mark scheme
> > p = mẋ [1]; H = pẋ − L = p²/2m + ½kx² [3]; ẋ = p/m, ṗ = −kx [2]; so ẍ = −(k/m)x, ω = √(k/m) [2].

> [!question] Q4 · 6 marks · Notes
> For a simple pendulum find L, $p_{\theta}$ and H.
>
> > [!success]- Mark scheme
> > L = ½ml²θ̇² − mgl(1 − cos θ) [2]; $p_{\theta}$ = ml²θ̇ [1]; H = $p_{θθ}$̇ − L = $p_{\theta}$²/(2ml²) + mgl(1 − cos θ) [3].

> [!question] Q5 · 3 marks · Notes
> Compare the Lagrangian and Hamiltonian methods.
>
> > [!success]- Mark scheme
> > Lagrangian uses q and q̇ and gives one second-order equation per coordinate [1]; Hamiltonian uses q and p and gives two first-order equations per coordinate [1]; both give the same motion, and conserved momenta are spotted the same way (missing coordinate) [1].

> [!question] Q6 · 3 marks · Notes
> When is a function G(q, p, t) a constant of the motion?
>
> > [!success]- Mark scheme
> > dG/dt = ∂G/∂t + {G, H} [2]; it is conserved if this is zero, e.g. {G, H} = 0 for G with no explicit t. H itself is conserved if it has no explicit t [1].

> [!question] Q7 · 10 marks · MM3 PST5 Q3 (my answer)
> A particle of mass m moves in 2D in the potential V = kx². Write H, show $p_{y}$ is a constant of the motion, and find the equation for x.
>
> > [!success]- Mark scheme
> > (my answer) H = ($p_{x}$² + $p_{y}$²)/2m + kx² [3]. $\dot{p}_{y}$ = −∂H/∂y = 0, so $p_{y}$ is conserved (y is cyclic) [3]. ẋ = $p_{x}$/m, $\dot{p}_{x}$ = −2kx, so ẍ = −(2k/m)x: SHM with ω = √(2k/m) [4].

> [!question] Q8 · 12 marks · MM3 PST5 Q4 (my answer)
> Show that adding a total time derivative dφ(q, t)/dt to L leaves the equation of motion unchanged. Use this to show a frame moving at constant v gives the same equation of motion.
>
> > [!success]- Mark scheme
> > (my answer) dφ/dt = (∂φ/∂q)q̇ + ∂φ/∂t [2]. Its ∂/∂q̇ is ∂φ/∂q, whose d/dt is $\varphi _{qq}$ q̇ + $\varphi _{qt}$ [2]; its ∂/∂q is $\varphi _{qq}$ q̇ + $\varphi _{qt}$ [2]. These cancel in Lagrange's equation [2]. With X = x + vt: L = ½m(ẋ + v)² − V = ½mẋ² − V + d/dt(mvx + ½mv²t) [3], so still mẍ = −dV/dx [1].

## True or false?
- Hamilton's equations are first order, two per coordinate. → **True**. q̇ = ∂H/∂p and ṗ = −∂H/∂q.
- H must be written as a function of q and q̇. → **False**. It is a function of q and p.
- If a coordinate does not appear in H, its conjugate momentum is conserved. → **True**. ṗ = −∂H/∂q = 0.
- For a conservative system H = T + V. → **True**. T is quadratic in velocities so Σpq̇ = 2T.
- Adding a total time derivative to L changes the equations of motion. → **False**. Its contribution to the Euler–Lagrange operator cancels exactly.
- If H has no explicit time dependence then energy is conserved. → **True**. dH/dt = ∂H/∂t = 0.
- The canonical momentum for a pendulum is mlθ̇. → **False**. $p_{\theta}$ = ∂L/∂θ̇ = ml²θ̇.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
