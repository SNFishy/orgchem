---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/QP", "phys/QP/S08"]
module: "QP"
lecture: 8
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S08"]]})
```
> [!tabs]
> **Notes** [[QP S08 Slides|Slides]] [[QP S08 Definitions|Defs]] [[QP S08 Equations|Eqns]] [[QP S08 Derivations|Derivs]] [[QP S08 Flashcards|Cards]] [[QP S08 Questions|Questions]] [[QP S07 - Angular Momentum|◀ S07]] [[QP S09 - Electron Spin and Total Angular Momentum|S09 ▶]]

# S08 · 3D Potentials and the Hydrogen Atom

> [!lede]
> **Sources:** [[QP PS Week 8 - Solutions.pdf|QP PS Week 8 - Solutions]] · [[QP PS Week 8 - Questions.pdf|QP PS Week 8 - Questions]] · [[QP Section 8 - 3D Potentials and the Hydrogen Atom.pdf|QP Section 8 - 3D Potentials and the Hydrogen Atom]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 8, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "QP", "lec": 8, "strip": true, "word": "section"})
```
> [!summary] In one line
> In 3D the TISE separates (a 3D box gives three quantum numbers and degeneracy); for any central potential ψ = R(r)$Y_{l}^{m}$(θ, φ), the radial equation gains a centrifugal term l(l + 1)ħ²/2mr², and for hydrogen this gives Eₙ = −13.6 eV × Z²/n² with l < n, n² degenerate states, and radial functions with n − l − 1 nodes.

## 1. The Schrödinger equation in 3D

$$i\hbar\frac{\partial\Psi}{\partial t} = \left(-\frac{\hbar^2}{2m}\nabla^2 + V(\mathbf r)\right)\Psi,\qquad -\frac{\hbar^2}{2m}\nabla^2\psi + V\psi = E\psi$$
with $\nabla^2 = \partial_x^2 + \partial_y^2 + \partial_z^2$. The probability of finding the particle in $d\tau = dx\,dy\,dz$ is $|\Psi|^2d\tau$.

### Separation in Cartesians
If $V(\mathbf r) = V_1(x) + V_2(y) + V_3(z)$, try $\psi = X(x)Y(y)Z(z)$. Dividing the TISE by $XYZ$:
$$\underbrace{-\frac{\hbar^2}{2m}\frac{X''}{X} + V_1}_{\text{only }x} \underbrace{-\frac{\hbar^2}{2m}\frac{Y''}{Y} + V_2}_{\text{only }y} \underbrace{-\frac{\hbar^2}{2m}\frac{Z''}{Z} + V_3}_{\text{only }z} = E$$
Each bracket must be a constant: $E_x$, $E_y$, $E_z$, with
$$E = E_x + E_y + E_z,\qquad \psi = X(x)Y(y)Z(z)$$

## 2. The 3D box (Example 8.1)

$V = 0$ inside the cube $-a \le x, y, z \le a$ and $\infty$ outside. Each direction is the 1D infinite well of width $2a$:
$$E_{n_xn_yn_z} = \frac{\hbar^2\pi^2}{8ma^2}\left(n_x^2 + n_y^2 + n_z^2\right),\qquad n_x, n_y, n_z = 1, 2, 3, \dots$$
$$\phi_{n_xn_yn_z} = a^{-3/2}\begin{Bmatrix}\cos\\\sin\end{Bmatrix}\frac{n_x\pi x}{2a}\begin{Bmatrix}\cos\\\sin\end{Bmatrix}\frac{n_y\pi y}{2a}\begin{Bmatrix}\cos\\\sin\end{Bmatrix}\frac{n_z\pi z}{2a}$$
(cos for odd $n$, sin for even $n$).

- **Three quantum numbers** are needed in 3D.
- **Degeneracy:** different sets give the same energy, e.g. $(2,1,1)$, $(1,2,1)$, $(1,1,2)$.

## 3. The hydrogen(ic) atom

One electron, nucleus of charge $+Ze$ (H: $Z = 1$; He⁺: $Z = 2$; Li²⁺: $Z = 3$). Coulomb potential:
$$V(r) = -\frac{Ze^2}{4\pi\epsilon_0}\frac1r$$
It depends only on $r$, so use spherical polars:
$$\hat H = -\frac{\hbar^2}{2m_e}\frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial}{\partial r}\right) + \frac{\hat L^2}{2m_er^2} - \frac{Ze^2}{4\pi\epsilon_0r}$$
($m_e$ is the electron mass, so as not to clash with the quantum number $m$.)

> [!important] Compatible operators
> $\hat H$ depends only on $r$ and $\hat L^2$, and $\hat L^2$, $\hat L_z$ don't involve $r$. So
> $$[\hat H, \hat L^2] = 0,\qquad [\hat H, \hat L_z] = 0,\qquad [\hat L^2, \hat L_z] = 0$$
> Energy, $L^2$ and $L_z$ can all be known at once, labelled by $n$, $l$, $m$.

### Separating $r$ from the angles
Try $\psi = R(r)Y(\theta, \phi)$. Multiply by $r^2$ and divide by $RY$; one part depends only on $r$, the other only on angles. Calling the constant $\lambda$:
- **Angular equation:** $\hat L^2Y = 2m_e\lambda Y$. This is the Week 7 eigenvalue problem, so $Y = Y_{lm}(\theta, \phi)$ and $\lambda = \dfrac{l(l+1)\hbar^2}{2m_e}$.
- **Radial equation:**
$$-\frac{\hbar^2}{2m_e}\frac{1}{r^2}\frac{d}{dr}\left(r^2\frac{dR}{dr}\right) + \left(\frac{l(l+1)\hbar^2}{2m_er^2} - \frac{Ze^2}{4\pi\epsilon_0r}\right)R = ER$$

> [!note] Key point
> The angular part $Y_{lm}$ is the same for **every** spherically symmetric potential. Only $R(r)$ depends on the shape of $V(r)$. The radial equation involves $l$ but not $m$ (the size of $L$, not its direction).

## 4. The effective potential

Substitute $R = \chi(r)/r$. Since $\dfrac{1}{r^2}\dfrac{d}{dr}\left(r^2\dfrac{dR}{dr}\right) = \dfrac1r\dfrac{d^2\chi}{dr^2}$:
$$-\frac{\hbar^2}{2m_e}\frac{d^2\chi}{dr^2} + V_{eff}(r)\chi = E\chi,\qquad V_{eff} = \frac{\hbar^2l(l+1)}{2m_er^2} - \frac{Ze^2}{4\pi\epsilon_0r}$$
This looks just like the 1D TISE.

| Term | Force | Meaning |
|---|---|---|
| $\dfrac{\hbar^2l(l+1)}{2m_er^2}$ | $+\dfrac{L^2}{m_er^3}$ (outward) | centrifugal barrier, dominates at small $r$ |
| $-\dfrac{Ze^2}{4\pi\epsilon_0r}$ | $-\dfrac{Ze^2}{4\pi\epsilon_0r^2}$ (inward) | Coulomb attraction, dominates at large $r$ |

Classically $L^2/(m_er^3) = (m_evr)^2/(m_er^3) = m_ev^2/r$, the centrifugal force.

## 5. Atomic units

Set $\hbar = m_e = e = 1/4\pi\epsilon_0 = 1$.
- Unit of length, the **Bohr radius**: $a_0 = \dfrac{4\pi\epsilon_0\hbar^2}{m_ee^2} = 5.29\times10^{-11}$ m
- Unit of energy, the **Hartree**: $E_H = \dfrac{\hbar^2}{m_ea_0^2} = 4.36\times10^{-18}$ J $= 27.21$ eV

Radial equation in atomic units:
$$-\frac12\frac{d^2\chi}{dr^2} + \left(\frac{l(l+1)}{2r^2} - \frac Zr\right)\chi = E\chi$$

## 6. Solving the radial equation

**Large $r$.** Both potential terms vanish. For a bound state write $E = -\kappa^2/2$:
$$\chi'' = \kappa^2\chi \Rightarrow \chi = Ae^{-\kappa r} + Be^{\kappa r}$$
$e^{\kappa r}$ can't be normalised, so $\chi \sim e^{-\kappa r}$.

**Small $r$.** The centrifugal term dominates:
$$\chi'' = \frac{l(l+1)}{r^2}\chi \Rightarrow \chi = Cr^{l+1} + Dr^{-l}$$
$r^{-l}$ blows up at the origin, so $\chi \sim r^{l+1}$.

**General solution.** Try $\chi = F(r)e^{-\kappa r}$, giving
$$F'' - 2\kappa F' + \left(\frac{2Z}{r} - \frac{l(l+1)}{r^2}\right)F = 0$$
Frobenius series $F = \sum_p c_pr^{p+l+1}$ gives the recurrence
$$\frac{c_p}{c_{p-1}} = \frac{2\left(\kappa(p + l) - Z\right)}{(p + l + 1)(p + l) - l(l + 1)}$$

> [!important] Why energy is quantised
> For large $p$, $c_p/c_{p-1} \to 2\kappa/p$: the series for $e^{2\kappa r}$. Then $\chi \sim e^{+\kappa r}$, which can't be normalised. So the series **must stop**: $c_N = 0$ for some $N \ge 1$, which needs
> $$\kappa(N + l) = Z \Rightarrow \kappa = \frac{Z}{N + l}$$
> Define the **principal quantum number** $n = N + l$:
> $$\boxed{E_n = -\frac{Z^2}{2n^2}E_H = -\frac{m_eZ^2e^4}{2(4\pi\epsilon_0)^2\hbar^2}\frac{1}{n^2}},\qquad n = 1, 2, 3, \dots$$
> For hydrogen, $E_1 = -13.6$ eV.

## 7. The hydrogen spectrum

$$n = 1, 2, 3, \dots\qquad l = 0, 1, \dots, n - 1\qquad m = -l, \dots, l$$
- The energy depends **only on $n$**.
- Degeneracy of level $n$: $\displaystyle 2\sum_{l=0}^{n-1}(2l + 1) = 2n^2$ (the 2 is for spin, covered later).
- Letters: $l = 0, 1, 2, 3 \to$ s, p, d, f.

## 8. Radial wave functions

With $\kappa = Z/n$ (atomic units) or $Z/na_0$ (SI):

| $n, l$ | $F_{nl}(r)$ | $R_{nl}(r)$ |
|---|---|---|
| 1, 0 | $c_0r$ | $c_0e^{-\kappa r}$ |
| 2, 0 | $c_0r - \kappa c_0r^2$ | $c_0(1 - \kappa r)e^{-\kappa r}$ |
| 2, 1 | $c_0r^2$ | $c_0re^{-\kappa r}$ |

**Normalisation.** $\psi_{nlm} = R_{nl}Y_{lm}$ and the $Y_{lm}$ are already normalised, so
$$\int_0^\infty|R_{nl}|^2r^2\,dr = 1$$
For $n = 1$: $\int_0^\infty c_0^2e^{-2\kappa r}r^2dr = c_0^2/4\kappa^3 = 1 \Rightarrow c_0 = 2\kappa^{3/2}$.

**In SI units:**
$$R_{10} = 2\left(\frac{Z}{a_0}\right)^{3/2}e^{-Zr/a_0}$$
$$R_{20} = 2\left(\frac{Z}{2a_0}\right)^{3/2}\left(1 - \frac{Zr}{2a_0}\right)e^{-Zr/2a_0}$$
$$R_{21} = \frac{1}{\sqrt3}\left(\frac{Z}{2a_0}\right)^{3/2}\frac{Zr}{a_0}e^{-Zr/2a_0}$$

- s-states ($l = 0$) are spherically symmetric, with only $m = 0$.
- $R_{n0}$ crosses zero $n - 1$ times.
- p-states ($l = 1$) come in three, $m = -1, 0, +1$, with the same energy.
- The **radial probability density** is $r^2|R(r)|^2$ (probability per unit $r$).

## 9. Bohr model vs quantum mechanics

| | Bohr | Quantum mechanics |
|---|---|---|
| Angular momentum | assumed $L = n\hbar$ | derived $L_z = m\hbar$, $L^2 = l(l+1)\hbar^2$ |
| Orbit | single radius $r_n = n^2a_0/Z$ | wave function spread over all $r$; $\langle 1/r\rangle = Z/n^2a_0$ |
| Energy | $-\dfrac{Z^2}{2n^2}E_H$, set by angular momentum | $-\dfrac{Z^2}{2n^2}E_H$, set by $n$ only |

## 10. What the model leaves out
- **Nuclear motion:** replace $m_e$ by the reduced mass $\mu = \dfrac{m_Nm_e}{m_N + m_e} \approx m_e$.
- **Relativity and spin:** fine structure (spin–orbit) and hyperfine structure (electron spin with nuclear spin).
- **QED corrections:** the field itself is quantised.

> [!warning] Slide typo
> Slide 41 writes $\mu = \dfrac{m_N + m_e}{m_Nm_e}$, which is upside down. The reduced mass is $\mu = \dfrac{m_Nm_e}{m_N + m_e}$.

> [!check] Can you…
> - separate the 3D TISE for V = V₁(x) + V₂(y) + V₃(z) and get E = $E_{x}$ + $E_{y}$ + $E_{z}$?
> - write Ĥ for a hydrogen-like atom and rewrite it using L̂²?
> - explain why Ĥ, L̂² and $\hat{L}_{z}$ are compatible?
> - turn the radial equation into a 1D TISE with $V_{\text{eff}}$ and describe both terms?
> - define atomic units, a₀ and $E_{H}$?
> - find the small-r and large-r forms of χ and get Eₙ = −$Z²E_{H}$/2n²?

## 🚦 Rate this section
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[QP Specification|Quantum specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "QP", "lec": 8})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
