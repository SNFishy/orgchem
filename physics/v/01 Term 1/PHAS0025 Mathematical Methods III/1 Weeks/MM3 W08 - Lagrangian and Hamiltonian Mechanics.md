---
cssclasses: ["oc-page", "oc-site", "oc-book"]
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
> **Notes** [[MM3 W08 Slides|Slides]] [[MM3 W08 Definitions|Defs]] [[MM3 W08 Equations|Eqns]] [[MM3 W08 Derivations|Derivs]] [[MM3 W08 Flashcards|Cards]] [[MM3 W08 Questions|Questions]] [[MM3 W07 - Calculus of Variations and Lagrangian Mechanics|◀ W07]] [[MM3 W09 - Special Relativity I Lorentz Transformation|W09 ▶]]

# W08 · Lagrangian and Hamiltonian Mechanics

> [!lede]
> **Sources:** [[MM3 Lagrangian and Hamiltonian Mechanics - Course Notes.pdf|MM3 Lagrangian and Hamiltonian Mechanics - Course Notes]] · [[MM3 PS Mechanics - Questions.pdf|MM3 PS Mechanics - Questions]] · [[MM3 W08 - Hamiltonian Mechanics Slides.pdf|MM3 W08 - Hamiltonian Mechanics Slides]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 8, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "MM3", "lec": 8, "strip": true, "word": "week"})
```
> [!summary] In one line
> Choose generalised coordinates, write L = T − V and apply Lagrange's equations; then define canonical momenta p = ∂L/∂q̇ and the Hamiltonian H = Σpq̇ − L (= T + V, the energy), which gives two first-order equations q̇ = ∂H/∂p, ṗ = −∂H/∂q; a coordinate missing from H has a conserved momentum.

## 1. Recap: the Euler–Lagrange equation

For $J = \int_{x_1}^{x_2} f(y, y', x)\,dx$ with fixed end points, $J$ is stationary when
$$\frac{\partial f}{\partial y} - \frac{d}{dx}\frac{\partial f}{\partial y'} = 0$$

| Special case | Shortcut |
|---|---|
| $f$ has no explicit $y$ | $\partial f/\partial y' = $ constant |
| $f$ has no explicit $x$ | $f - y'\,\partial f/\partial y' = $ constant (Beltrami) |
| Several dependent variables $y_i(x)$ | one E–L equation per $y_i$ |
| Several independent variables $x_i$ | $\dfrac{\partial f}{\partial y} - \sum_i\dfrac{\partial}{\partial x_i}\dfrac{\partial f}{\partial y_{x_i}} = 0$ |

> [!example] Straight line
> Path length $J = \int(1 + y'^2)^{1/2}dx$. No $y$ in $f$, so $\dfrac{y'}{\sqrt{1 + y'^2}} = c$, so $y' = m$ is constant and $y = mx + b$.

## 2. Lagrangian mechanics

**Action:** $S = \displaystyle\int_{t_0}^{t_1}L(q_i, \dot q_i, t)\,dt$. **Principle of least (stationary) action:** the real motion makes $S$ stationary.

For a non-relativistic system with conservative forces:
$$L = T - V$$

Applying Euler–Lagrange with $t$ as the independent variable gives **Lagrange's equations**, one per coordinate:
$$\boxed{\frac{d}{dt}\left(\frac{\partial L}{\partial\dot q_i}\right) - \frac{\partial L}{\partial q_i} = 0}$$

> [!tip] Recipe for any Lagrangian problem
> 1. Choose generalised coordinates $q_i$ (angles, distances: whatever fixes the configuration).
> 2. Write the Cartesian position of each mass in terms of the $q_i$ (and $t$ if something is driven).
> 3. Differentiate to get the velocities, then $T = \tfrac12m(\dot x^2 + \dot y^2)$.
> 4. Write $V$ (usually $mgy$ or $\tfrac12kx^2$).
> 5. $L = T - V$, then apply Lagrange's equation to each $q_i$.

> [!example] Newton's second law falls out
> One particle, $L = \tfrac12m\dot x^2 - V(x)$. Then $\dfrac{\partial L}{\partial\dot x} = m\dot x$ and $\dfrac{\partial L}{\partial x} = -\dfrac{dV}{dx}$, so $m\ddot x = -\dfrac{dV}{dx} = F$.

## 3. Hamiltonian mechanics

### 3.1 Canonical momentum
$$p_i \equiv \frac{\partial L}{\partial\dot q_i}$$
For $L = \tfrac12m\dot x^2 - V$ this is just $p = m\dot x$. For a pendulum, $p_\theta = ml^2\dot\theta$ (an angular momentum).

### 3.2 The Hamiltonian
$$\boxed{H = \sum_i p_i\dot q_i - L}$$
written as a function of $q_i$ and $p_i$ (**not** $\dot q_i$). For a non-relativistic system with conservative forces, $T = \tfrac12\sum p_i\dot q_i$, so
$$H = T + V \quad\text{(the total energy)}$$

### 3.3 Hamilton's equations
Comparing $dH$ worked out two ways:
$$\boxed{\dot q_i = \frac{\partial H}{\partial p_i},\qquad \dot p_i = -\frac{\partial H}{\partial q_i}},\qquad \frac{\partial H}{\partial t} = -\frac{\partial L}{\partial t}$$
These are **first-order** equations, two per coordinate (Lagrange gives one second-order equation per coordinate).

> [!note] Where they come from (derivation outline)
> 1. $dL = \sum\left(\dot p_i\,dq_i + p_i\,d\dot q_i\right) + \dfrac{\partial L}{\partial t}dt$, using $p_i = \partial L/\partial\dot q_i$ and Lagrange's equation $\dot p_i = \partial L/\partial q_i$.
> 2. $d\left(\sum p_i\dot q_i\right) = \sum\left(\dot q_i\,dp_i + p_i\,d\dot q_i\right)$.
> 3. Subtract: $dH = \sum\left(-\dot p_i\,dq_i + \dot q_i\,dp_i\right) - \dfrac{\partial L}{\partial t}dt$.
> 4. Match with $dH = \sum\left(\dfrac{\partial H}{\partial q_i}dq_i + \dfrac{\partial H}{\partial p_i}dp_i\right) + \dfrac{\partial H}{\partial t}dt$.

### 3.4 Constants of the motion
- If $H$ (or $L$) does not contain $q_i$, then $\dot p_i = 0$: **$p_i$ is conserved**. Such a $q_i$ is called *cyclic* or *ignorable*.
- For any function $G(q_i, p_i, t)$:
$$\frac{dG}{dt} = \frac{\partial G}{\partial t} + \{G, H\},\qquad \{F, G\} \equiv \sum_i\left(\frac{\partial F}{\partial q_i}\frac{\partial G}{\partial p_i} - \frac{\partial F}{\partial p_i}\frac{\partial G}{\partial q_i}\right)$$
- So $G$ is conserved if $\dfrac{\partial G}{\partial t} + \{G, H\} = 0$, or simply $\{H, G\} = 0$ when $G$ has no explicit $t$.
- If $H$ has no explicit $t$, then $H$ itself (the energy) is conserved.

> [!tip] Link to quantum
> The Poisson bracket $\{G, H\}$ plays the role of the commutator $\frac{1}{i\hbar}[\hat G, \hat H]$ in QP Week 6: $\frac{d}{dt}\langle Q\rangle = \langle\partial_t\hat Q\rangle + \frac{1}{i\hbar}\langle[\hat Q, \hat H]\rangle$.

## 4. Worked examples from the notes

### 4.1 Simple harmonic oscillator
$T = \tfrac12m\dot x^2$, $V = \tfrac12kx^2$.
- **Lagrangian:** $L = \tfrac12m\dot x^2 - \tfrac12kx^2 \Rightarrow m\ddot x + kx = 0 \Rightarrow \ddot x = -\omega^2x$, $\omega = \sqrt{k/m}$.
- **Hamiltonian:** $p = m\dot x$, $H = \dfrac{p^2}{2m} + \tfrac12kx^2$.
  - $\dot x = \partial H/\partial p = p/m$
  - $\dot p = -\partial H/\partial x = -kx$
  - Combine: $\ddot x = \dot p/m = -\dfrac{k}{m}x$. Same answer.

### 4.2 Simple pendulum (length $l$, angle $\theta$ from the vertical)
- Position: $x = l\sin\theta$, $y = -l\cos\theta$, so $\dot x = l\dot\theta\cos\theta$, $\dot y = l\dot\theta\sin\theta$.
- $T = \tfrac12ml^2\dot\theta^2$, $V = mgl(1 - \cos\theta)$.
- $L = \tfrac12ml^2\dot\theta^2 - mgl(1 - \cos\theta)$.
- $\dfrac{\partial L}{\partial\dot\theta} = ml^2\dot\theta$, $\dfrac{\partial L}{\partial\theta} = -mgl\sin\theta$, so
$$\ddot\theta + \frac gl\sin\theta = 0$$
- Hamiltonian: $p = ml^2\dot\theta$, so
$$H = \frac{p^2}{2ml^2} + mgl(1 - \cos\theta)$$
(the same as $p\dot\theta - L$).

> [!warning] Typo in the course notes
> The notes write $\partial L/\partial\dot\theta = ml^2\dot\theta^2$. It should be $ml^2\dot\theta$ (no square), which is what the next line uses.

## 5. Lagrangian vs Hamiltonian at a glance

| | Lagrangian | Hamiltonian |
|---|---|---|
| Variables | $q_i,\ \dot q_i$ | $q_i,\ p_i$ |
| Function | $L = T - V$ | $H = \sum p\dot q - L = T + V$ |
| Equations | $\frac{d}{dt}\frac{\partial L}{\partial\dot q} = \frac{\partial L}{\partial q}$ (2nd order) | $\dot q = \frac{\partial H}{\partial p}$, $\dot p = -\frac{\partial H}{\partial q}$ (1st order) |
| Conserved $p_i$ | $L$ has no $q_i$ | $H$ has no $q_i$ |

## 6. Exam-style things to be able to do
- Derive the Euler–Lagrange equation (from last week).
- Set up $L$ for a pendulum with a moving or rotating support (PST 5 Q1 and Q6).
- Use Beltrami to minimise an integral with no explicit $x$ (PST 5 Q2).
- Write $H$ from $L$ and use Hamilton's equations, spotting conserved momenta (PST 5 Q3).
- Show that adding a total time derivative $d\varphi/dt$ to $L$ leaves the equations unchanged (PST 5 Q4).

Full worked answers are in the question bank below (tagged PST5).

> [!check] Can you…
> - Find the canonical momentum for a given L?
> - Build H from L and write it in terms of q and p (not q̇)?
> - Write Hamilton's equations and recover the equation of motion?
> - Spot a cyclic coordinate and name the conserved momentum?

## 🚦 Rate this week
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[MM3 Specification|Maths III specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "MM3", "lec": 8})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
