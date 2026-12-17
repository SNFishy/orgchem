---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/MM3", "phys/MM3/W07"]
module: "MM3"
lecture: 7
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W07"]]})
```
> [!tabs]
> **Notes** [[MM3 W07 Slides|Slides]] [[MM3 W07 Definitions|Defs]] [[MM3 W07 Equations|Eqns]] [[MM3 W07 Derivations|Derivs]] [[MM3 W07 Flashcards|Cards]] [[MM3 W07 Questions|Questions]] [[MM3 W06 - Fourier Transforms|◀ W06]] [[MM3 W08 - Lagrangian and Hamiltonian Mechanics|W08 ▶]]

# W07 · Calculus of Variations and Lagrangian Mechanics

> [!lede]
> **Sources:** [[MM3 Lagrangian and Hamiltonian Mechanics - Course Notes.pdf|MM3 Lagrangian and Hamiltonian Mechanics - Course Notes]] · [[MM3 PS Mechanics - Questions.pdf|MM3 PS Mechanics - Questions]] · [[MM3 W07 - Calculus of Variations and Mechanics Slides.pdf|MM3 W07 - Calculus of Variations and Mechanics Slides]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 7, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "MM3", "lec": 7, "strip": true, "word": "week"})
```
> [!summary] In one line
> Find the path y(x) that makes J = ∫f(y, y', x)dx stationary by solving the Euler–Lagrange equation (or Beltrami's identity f − y'∂f/∂y' = const when f has no x); in mechanics the path the system takes makes the action S = ∫L dt stationary, with L = T − V, giving Lagrange's equations in any coordinates.

## 1. Calculus of variations

We want the path $y(x)$ between fixed end points $(x_1,y_1)$ and $(x_2,y_2)$ that makes
$$J = \int_{x_1}^{x_2}f(y,y',x)\,dx\tag{1}$$
stationary (usually a minimum). $f$ is a known function; $y(x)$ is the unknown.

Examples: the shortest path between two points, the shape of a hanging rope (minimum potential energy), a soap film (minimum area), the brachistochrone (fastest descent).

### Varying the path
Suppose $y(x,0)$ is the stationary path and look at neighbouring paths
$$y(x,\alpha) = y(x,0) + \alpha\eta(x),\qquad \eta(x_1) = \eta(x_2) = 0\tag{2}$$
- $\eta(x)$ is any smooth deformation; $\alpha$ sets its size.
- Every varied path still goes through the end points.

$J$ is stationary when
$$\left.\frac{\partial J}{\partial\alpha}\right|_{\alpha=0} = 0\tag{3}$$
(the analogue of $df/dx=0$).

## 2. The Euler–Lagrange equation

**Derivation.**
1. $\dfrac{\partial J}{\partial\alpha} = \displaystyle\int_{x_1}^{x_2}\left(\frac{\partial f}{\partial y}\frac{\partial y}{\partial\alpha}+\frac{\partial f}{\partial y'}\frac{\partial y'}{\partial\alpha}\right)dx = \int_{x_1}^{x_2}\left(\frac{\partial f}{\partial y}\eta + \frac{\partial f}{\partial y'}\eta'\right)dx$
2. Integrate the second term by parts:
$$\int_{x_1}^{x_2}\frac{\partial f}{\partial y'}\eta'\,dx = \left[\frac{\partial f}{\partial y'}\eta\right]_{x_1}^{x_2} - \int_{x_1}^{x_2}\eta\frac{d}{dx}\frac{\partial f}{\partial y'}\,dx$$
The boundary term is zero because $\eta(x_1)=\eta(x_2)=0$.
3. So $\dfrac{\partial J}{\partial\alpha} = \displaystyle\int_{x_1}^{x_2}\eta(x)\left[\frac{\partial f}{\partial y}-\frac{d}{dx}\frac{\partial f}{\partial y'}\right]dx = 0$
4. This has to hold for **every** $\eta(x)$, so the bracket itself must vanish:

> [!important] Euler–Lagrange equation
> $$\frac{\partial f}{\partial y} - \frac{d}{dx}\left(\frac{\partial f}{\partial y'}\right) = 0\tag{4}$$

### 2.1 Other forms
- **No explicit $y$** in $f$: $\dfrac{\partial f}{\partial y'} = \text{constant}$.
- **No explicit $x$** in $f$ (the Beltrami identity):
$$f - y'\frac{\partial f}{\partial y'} = \text{constant}$$
- Alternative general form: $\dfrac{\partial f}{\partial x} - \dfrac{d}{dx}\left(f - y'\dfrac{\partial f}{\partial y'}\right) = 0$.

### 2.2 Several dependent variables
For $f(y_1,y_1',\dots,y_n,y_n',x)$ there's one equation per variable:
$$\frac{\partial f}{\partial y_i} - \frac{d}{dx}\frac{\partial f}{\partial y_i'} = 0,\qquad i = 1,\dots,n$$

### 2.3 Several independent variables
For $u(x,y,z)$ with $f(u,u_x,u_y,u_z,x,y,z)$:
$$\frac{\partial f}{\partial u} - \frac{\partial}{\partial x}\frac{\partial f}{\partial u_x} - \frac{\partial}{\partial y}\frac{\partial f}{\partial u_y} - \frac{\partial}{\partial z}\frac{\partial f}{\partial u_z} = 0$$
(Here $\partial/\partial x$ means "with $y$, $z$ held fixed", but still counting how $u$ and its derivatives change.)

## 3. Example: shortest distance between two points

A small piece of path has length $ds = \sqrt{dx^2+dy^2} = \sqrt{1+y'^2}\,dx$, so
$$J = \int_{x_1}^{x_2}\sqrt{1+y'^2}\,dx,\qquad f = \sqrt{1+y'^2}$$
- $f$ has no $y$, so $\dfrac{\partial f}{\partial y'} = \dfrac{y'}{\sqrt{1+y'^2}} = c$ (a constant).
- Rearranging, $y'^2 = \dfrac{c^2}{1-c^2}$, so $y' = m$ is constant.
- Integrate: $y = mx + b$, a **straight line**, with $m$ and $b$ fixed by the end points.

## 4. Example: soap bubble (minimum surface)

A soap film stretched between two coaxial rings takes the shape of **least area**. Rotating $y(x)$ about the $x$-axis gives area
$$A = 2\pi\int y\sqrt{1+y'^2}\,dx,\qquad f = y\sqrt{1+y'^2}$$
$f$ has no explicit $x$, so use Beltrami: $y\sqrt{1+y'^2} - \dfrac{yy'^2}{\sqrt{1+y'^2}} = \dfrac{y}{\sqrt{1+y'^2}} = c$.
This integrates to a **catenoid**: $y = c\cosh\left(\dfrac{x-x_0}{c}\right)$.

## 5. The principle of least (stationary) action

- Energy and momentum conservation alone aren't enough to fix the motion.
- Nature makes something stationary (usually a minimum): the **action**
$$S = \int_{t_1}^{t_2}L(q,\dot q,t)\,dt$$
- Making $S$ stationary gives the equations of motion. For classical systems this is equivalent to Newton's laws, but it uses scalars (energies) instead of vectors and forces, and it extends to relativity and quantum mechanics.

## 6. The Lagrangian

For a non-relativistic system with conservative forces:
$$L = T - V$$
($T$ kinetic, $V$ potential energy.) Treating $t$ like $x$ and the coordinates $q_i$ like $y_i$, Euler–Lagrange gives **Lagrange's equations**:

> [!important] Lagrange's equations
> $$\frac{d}{dt}\left(\frac{\partial L}{\partial\dot q_i}\right) - \frac{\partial L}{\partial q_i} = 0$$
> One for each generalised coordinate $q_i$ (any independent set of variables that describes the configuration: distances, angles...).

> [!example] Check: a particle in 1D, Newton's second law
> $L = \frac12m\dot x^2 - V(x)$. Then $\frac{\partial L}{\partial\dot x} = m\dot x$ and $\frac{\partial L}{\partial x} = -\frac{dV}{dx} = F$.
> Lagrange's equation: $m\ddot x = F$.

### Example: particle on a spring

$T = \frac12m\dot x^2$, $V = \frac12kx^2$, so $L = \frac12m\dot x^2 - \frac12kx^2$.
$$\frac{d}{dt}(m\dot x) + kx = 0\quad\Rightarrow\quad \ddot x = -\frac km x$$
Simple harmonic motion with $\omega = \sqrt{k/m}$.

### Example: a more complex pendulum

For a simple pendulum (length $l$, angle $\theta$): $T = \frac12ml^2\dot\theta^2$, $V = -mgl\cos\theta$.
$$L = \tfrac12ml^2\dot\theta^2 + mgl\cos\theta\quad\Rightarrow\quad ml^2\ddot\theta + mgl\sin\theta = 0\quad\Rightarrow\quad \ddot\theta = -\frac gl\sin\theta$$
For more complicated set-ups (e.g. a pendulum whose support moves, or a double pendulum) the method is the same: write $T$ and $V$ in your chosen coordinates, form $L$, and apply Lagrange's equation to each coordinate. No need to find tension forces.

## 7. Coming next
- Read the Mechanics course notes, focusing on where the **Hamiltonian** formalism comes from, how it relates to the Lagrangian, and worked examples (week 8).
- Preview: canonical momentum $p_i = \partial L/\partial\dot q_i$; if $L$ doesn't contain $q_i$, $p_i$ is conserved.

> [!check] Can you…
> - Write down the Euler–Lagrange equation and say when Beltrami's identity is quicker?
> - Show the shortest path between two points in a plane is a straight line?
> - Get the catenary (cosh) shape for the soap-film problem?
> - Write T, V and L for a mass on a spring and a simple pendulum, and derive the equation of motion?

## 🚦 Rate this week
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[MM3 Specification|Maths III specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "MM3", "lec": 7})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
