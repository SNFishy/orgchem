---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/QP", "phys/QP/S07"]
module: "QP"
lecture: 7
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S07"]]})
```
> [!tabs]
> **Notes** [[QP S07 Slides|Slides]] [[QP S07 Definitions|Defs]] [[QP S07 Equations|Eqns]] [[QP S07 Derivations|Derivs]] [[QP S07 Flashcards|Cards]] [[QP S07 Questions|Questions]] [[QP S06 - Postulates of QM (Part II)|◀ S06]] [[QP S08 - 3D Potentials and the Hydrogen Atom|S08 ▶]]

# S07 · Angular Momentum

> [!lede]
> **Sources:** [[QP PS Week 7 - Solutions.pdf|QP PS Week 7 - Solutions]] · [[QP PS Week 7 - Questions.pdf|QP PS Week 7 - Questions]] · [[QP Section 7 - Angular Momentum.pdf|QP Section 7 - Angular Momentum]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 7, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "QP", "lec": 7, "strip": true, "word": "section"})
```
> [!summary] In one line
> L̂ = R̂ × P̂; its components don't commute with each other ([$\hat{L}_{x}$, $\hat{L}_{y}$] = $i\hbar \hat{L}_{z}$) but each commutes with L̂², so we can know L² and one component ($L_{z}$) together; in spherical polars $\hat{L}_{z}$ = −iħ∂/∂φ gives $m_{l}$ħ with integer $m_{l}$, L̂² gives l(l + 1)ħ² with |$m_{l}$| ≤ l, the shared eigenfunctions are spherical harmonics $Y_{lm}$, and the vector model pictures L as a cone of length √(l(l+1))ħ around z.

## 1. Angular momentum operators

Classically $\vec L = \vec r\times\vec p$. Replace $\vec p$ by $-i\hbar\nabla$:
$$\hat L_x = \hat Y\hat P_z - \hat Z\hat P_y = -i\hbar\left(y\frac{\partial}{\partial z}-z\frac{\partial}{\partial y}\right)$$
$$\hat L_y = \hat Z\hat P_x - \hat X\hat P_z = -i\hbar\left(z\frac{\partial}{\partial x}-x\frac{\partial}{\partial z}\right)$$
$$\hat L_z = \hat X\hat P_y - \hat Y\hat P_x = -i\hbar\left(x\frac{\partial}{\partial y}-y\frac{\partial}{\partial x}\right)$$
$$\hat L^2 = \hat L_x^2+\hat L_y^2+\hat L_z^2$$

## 2. Commutation relations

### 2.1 Between components
Using $[\hat X_i,\hat P_j] = i\hbar\delta_{ij}$ and the fact that different components commute, only the pairs with the same coordinate survive:
$$[\hat L_x,\hat L_y] = \hat Y\hat P_x[\hat P_z,\hat Z] + \hat X\hat P_y[\hat Z,\hat P_z] = i\hbar(\hat X\hat P_y-\hat Y\hat P_x)$$
$$[\hat L_x,\hat L_y] = i\hbar\hat L_z,\qquad [\hat L_y,\hat L_z] = i\hbar\hat L_x,\qquad [\hat L_z,\hat L_x] = i\hbar\hat L_y$$
(cyclic $x\to y\to z\to x$).

> [!important] Consequence
> No two components are compatible, so we can never know $L_x$, $L_y$ and $L_z$ all at once (unless $\vec L = 0$).

### 2.2 With the magnitude
Using $[\hat A^2,\hat B] = \hat A[\hat A,\hat B]+[\hat A,\hat B]\hat A$:
$$[\hat L^2,\hat L_z] = \hat L_x(-i\hbar\hat L_y)+(-i\hbar\hat L_y)\hat L_x + \hat L_y(i\hbar\hat L_x)+(i\hbar\hat L_x)\hat L_y = 0$$
$$[\hat L^2,\hat L_x] = [\hat L^2,\hat L_y] = [\hat L^2,\hat L_z] = 0$$

> [!summary] Summary of the commutators
> - $[\hat L_i,\hat L_j] = i\hbar\,\epsilon_{ijk}\hat L_k$
> - $[\hat L^2,\hat L_i] = 0$
> - So $\hat L^2$ and **one** component (we choose $\hat L_z$) share eigenfunctions: we can know the size of $\vec L$ and its $z$-component together.

## 3. Spherical polar coordinates

$x = r\sin\theta\cos\phi$, $y = r\sin\theta\sin\phi$, $z = r\cos\theta$.

In these coordinates the operators only involve angles:
$$\hat L_z = -i\hbar\frac{\partial}{\partial\phi}$$
$$\hat L^2 = -\hbar^2\left[\frac{1}{\sin\theta}\frac{\partial}{\partial\theta}\left(\sin\theta\frac{\partial}{\partial\theta}\right)+\frac{1}{\sin^2\theta}\frac{\partial^2}{\partial\phi^2}\right]$$
The Laplacian splits into a radial part and $\hat L^2$:
$$\nabla^2 = \frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial}{\partial r}\right) - \frac{\hat L^2}{\hbar^2r^2}$$

## 4. Eigenvalues of $\hat L_z$

$$-i\hbar\frac{d\Phi}{d\phi} = L_z\Phi\quad\Rightarrow\quad \Phi(\phi) = \frac{1}{\sqrt{2\pi}}e^{iL_z\phi/\hbar}$$
The wavefunction must be **single-valued**: $\Phi(\phi+2\pi) = \Phi(\phi)$, so $e^{2\pi iL_z/\hbar} = 1$:
$$L_z = m\hbar,\qquad m = 0,\pm1,\pm2,\dots,\qquad \Phi_m(\phi) = \frac{1}{\sqrt{2\pi}}e^{im\phi}$$

## 5. Eigenvalues of $\hat L^2$

Look for $\hat L^2Y = \beta\hbar^2Y$ with $Y(\theta,\phi) = \Theta(\theta)\Phi_m(\phi)$. Since $\partial^2_\phi\Phi_m = -m^2\Phi_m$:
$$\frac{1}{\sin\theta}\frac{d}{d\theta}\left(\sin\theta\frac{d\Theta}{d\theta}\right) - \frac{m^2}{\sin^2\theta}\Theta + \beta\Theta = 0$$
With $w = \cos\theta$ this is the (associated) **Legendre equation**, as in MM3 Week 4.

> [!important] Result
> Solutions that stay finite at $\theta = 0,\pi$ exist only for
> $$\beta = l(l+1),\qquad l = 0,1,2,\dots,\qquad |m|\le l$$
> $$\hat L^2Y_l^m = l(l+1)\hbar^2Y_l^m,\qquad \hat L_zY_l^m = m\hbar Y_l^m$$
> For each $l$ there are $2l+1$ values of $m$.

### Spherical harmonics
$$Y_l^m(\theta,\phi) = N_{lm}P_l^{|m|}(\cos\theta)\,e^{im\phi}$$

| $l$ | $m$ | $Y_l^m$ |
|---|---|---|
| 0 | 0 | $\frac{1}{\sqrt{4\pi}}$ |
| 1 | 0 | $\sqrt{\frac{3}{4\pi}}\cos\theta$ |
| 1 | $\pm1$ | $\mp\sqrt{\frac{3}{8\pi}}\sin\theta\,e^{\pm i\phi}$ |
| 2 | 0 | $\sqrt{\frac{5}{16\pi}}(3\cos^2\theta-1)$ |

They are orthonormal over the sphere: $\int Y_{l'}^{m'*}Y_l^m\,d\Omega = \delta_{ll'}\delta_{mm'}$.

## 6. The vector model

Picture $\vec L$ as a vector of length $\sqrt{l(l+1)}\,\hbar$ whose $z$-component is fixed at $m\hbar$. Its $x$ and $y$ components are unknown, so it lies somewhere on a **cone** round the $z$-axis.
- Angle to the axis: $\cos\alpha = \dfrac{m}{\sqrt{l(l+1)}}$. Since $|m|\le l<\sqrt{l(l+1)}$, $\vec L$ never points exactly along $z$.
- $\langle L_x\rangle = \langle L_y\rangle = 0$, but $\langle L_x^2+L_y^2\rangle = [l(l+1)-m^2]\hbar^2$.

> [!example] $l = 1$
> $|\vec L| = \sqrt2\hbar$, $L_z\in\{-\hbar,0,+\hbar\}$, at $45^\circ$, $90^\circ$ and $135^\circ$ to the $z$-axis.

> [!check] Can you…
> - derive [$\hat{L}_{x}$, $\hat{L}_{y}$] = $i\hbar \hat{L}_{z}$ and show [L̂², $\hat{L}_{z}$] = 0?
> - explain why only L² and one component can be known together?
> - find the eigenvalues of $\hat{L}_{z}$ = −iħ∂/∂φ and explain why m is an integer?
> - state the eigenvalues of L̂² and the allowed m for each l?
> - use spherical harmonics and the vector model?

## 🚦 Rate this section
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[QP Specification|Quantum specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "QP", "lec": 7})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
