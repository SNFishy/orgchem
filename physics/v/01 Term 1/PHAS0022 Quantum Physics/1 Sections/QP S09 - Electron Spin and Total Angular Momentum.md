---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/QP", "phys/QP/S09"]
module: "QP"
lecture: 9
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S09"]]})
```
> [!tabs]
> **Notes** [[QP S09 Slides|Slides]] [[QP S09 Definitions|Defs]] [[QP S09 Equations|Eqns]] [[QP S09 Derivations|Derivs]] [[QP S09 Flashcards|Cards]] [[QP S09 Questions|Questions]] [[QP S08 - 3D Potentials and the Hydrogen Atom|◀ S08]] [[QP S10 - Section 10 (to come)|S10 ▶]]

# S09 · Electron Spin and Total Angular Momentum

> [!lede]
> **Sources:** [[QP PS Week 9 - Questions.pdf|QP PS Week 9 - Questions]] · [[QP Section 9 - Electron Spin and Total Angular Momentum.pdf|QP Section 9 - Electron Spin and Total Angular Momentum]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 9, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "QP", "lec": 9, "strip": true, "word": "section"})
```
> [!summary] In one line
> An orbiting electron is a tiny current loop with magnetic moment $\vec\mu = -(\mu_B/\hbar)\vec L$, so a magnetic field shifts each level by $m_l\mu_B B$ (the Zeeman effect); the Stern–Gerlach experiment split an s-state beam in two, which needs an extra intrinsic angular momentum, spin, with $s = \tfrac12$, $m_s = \pm\tfrac12$ and $g_s = 2$; orbital and spin add to a total $j = l \pm \tfrac12$.

## 1. Recap: the vector model and the hydrogen quantum numbers
- $l$ (orbital quantum number) fixes the size of the angular momentum: $|\vec L| = \sqrt{l(l+1)}\,\hbar$.
- $m_l$ (magnetic quantum number) fixes the component along the chosen axis: $L_z = m_l\hbar$.
- $\hat L_x$ and $\hat L_y$ do not commute with $\hat L_z$, so they have no definite values. Picture $\vec L$ lying somewhere on a cone around the z-axis.
- Hydrogen states $\psi_{nlm}$: $n = 1, 2, 3, \dots$; for each $n$, $l = 0, 1, \dots, n-1$; for each $l$, $m_l = -l, \dots, +l$ ($2l+1$ values).

## 2. Orbital magnetic moment
Semi-classical picture: the orbiting electron is a current loop.
- Loop current $= -ev/(2\pi r)$ (charge $-e$ passes once per orbit).
- Magnetic moment = current × area:
$$\mu = IA = \frac{-ev}{2\pi r}\,\pi r^2 = \frac{-e}{2m_e}\,m_e v r = \frac{-e}{2m_e}L$$
- Define the **Bohr magneton** $\mu_B = \dfrac{e\hbar}{2m_e}$ ($9.27\times10^{-24}\ \text{J T}^{-1}$). Then
$$\vec\mu = -\frac{\mu_B}{\hbar}\vec L$$
- The minus sign (negative electron charge) means $\vec\mu$ points **opposite** to $\vec L$.

## 3. Atoms in a magnetic field: the Zeeman effect
- A magnetic moment in a field has energy $V = -\vec\mu\cdot\vec B = \dfrac{\mu_B}{\hbar}\vec L\cdot\vec B$.
- Turn it into an operator (Postulate 3). For $\vec B = B_z\hat z$:
$$\hat H_{\text{mag}} = \frac{\mu_B}{\hbar}B_z\hat L_z,\qquad \hat H = \hat H^{(0)} + \frac{\mu_B}{\hbar}B_z\hat L_z$$
- The hydrogen states $\psi_{nlm}$ are already eigenfunctions of $\hat L_z$ ($\hat L_z\psi_{nlm} = m\hbar\,\psi_{nlm}$), so they are still eigenfunctions of the new $\hat H$:
$$\hat H\psi_{nlm} = \left(E_n^{(0)} + m\mu_B B_z\right)\psi_{nlm}$$
- So the field **splits each level** by $\Delta E = m\mu_B B_z$. This is the (normal) **Zeeman effect**, and is why $m$ is called the *magnetic* quantum number.
- First-order perturbation theory gives the same answer: $E^{(1)} = \int\psi^*\hat H'\psi\,d\tau = m\mu_B B_z$. It is exact here because the unperturbed states are eigenstates of the perturbation.

> [!example] Example 9.1: hydrogen, n = 2
> Allowed states: $l = 0, m = 0$ and $l = 1, m = -1, 0, +1$. The $m = \pm1$ states shift by $\Delta E = \pm\mu_B B_z$; the $m = 0$ states do not move. One level becomes three.

## 4. The Stern–Gerlach experiment
- Send a beam of atoms in an **s-state** (e.g. silver, hydrogen, sodium) through an **inhomogeneous** field $\vec B = B(z)\hat z$.
- The energy $V = \dfrac{\mu_B}{\hbar}B(z)L_z$ now depends on position, so there is a force
$$F = -\frac{\partial V}{\partial z} = \mu_z\frac{\partial B}{\partial z},\qquad \mu_z = -\frac{\mu_B}{\hbar}L_z$$
- The deflection is proportional to $\mu_z$.

| Prediction | What you'd see |
|---|---|
| Classical | $\mu_z$ takes any value: a continuous smear |
| Orbital angular momentum only | an **odd** number ($2l+1$) of beams; for an s-state ($l = 0$) **no deflection** |
| **Experiment** | **two** beams, deflected opposite ways, $\mu_z = \pm\mu_B$ |

- Two beams needs an extra angular momentum with only two orientations: the electron has an **intrinsic angular momentum, spin**. (The name is only a name: the electron is not literally spinning.)

## 5. Spin: operators and quantum numbers
Define $\hat{\vec S}$ by copying everything from $\hat{\vec L}$:

| Orbital | Spin |
|---|---|
| $\hat L^2 Y_{l m_l} = l(l+1)\hbar^2\,Y_{l m_l}$ | $\hat S^2\chi_{s m_s} = s(s+1)\hbar^2\,\chi_{s m_s}$ |
| $\hat L_z Y_{l m_l} = m_l\hbar\,Y_{l m_l}$ | $\hat S_z\chi_{s m_s} = m_s\hbar\,\chi_{s m_s}$ |
| $[\hat L_x, \hat L_y] = i\hbar\hat L_z$ | $[\hat S_x, \hat S_y] = i\hbar\hat S_z$ |
| $[\hat L^2, \hat L_z] = 0$ | $[\hat S^2, \hat S_z] = 0$ |
| $m_l = -l, \dots, +l$ | $m_s = -s, \dots, +s$ |

- The spin functions $\chi_{s m_s}$ do **not** depend on $r, \theta, \phi$: spin is a purely internal degree of freedom.
- Two beams means $2s + 1 = 2$, so
$$s = \tfrac12,\qquad m_s = \pm\tfrac12$$

## 6. The spin magnetic moment and the g-factor
- For any rotating body of charge $Q$ and mass $M$: $\mu_X = g_X\dfrac{Q}{2M}X$, where $g_X$ is the **g-factor** (it depends on how the charge is spread out). For orbital motion $g_l = 1$.
- For spin:
$$\hat{\vec\mu}_s = -g_s\frac{\mu_B}{\hbar}\hat{\vec S},\qquad \mu_{s,z} = -g_s\mu_B m_s$$
- Stern–Gerlach measured $\mu_z = \pm\mu_B$ with $m_s = \pm\tfrac12$, so $g_s = 2$.
- Dirac's relativistic theory predicts $g_s = 2$ for a structureless electron (good to 1 part in $10^4$), and predicted antiparticles. The proton ($g = 5.6$) and neutron ($g = -3.8$) are not fundamental: they are made of quarks.

## 7. The complete set of quantum numbers
- With spin, the field Hamiltonian is
$$\hat H = \hat H^{(0)} + \frac{\mu_B}{\hbar}\vec B\cdot\left(\hat{\vec L} + 2\hat{\vec S}\right) = \hat H^{(0)} + \frac{\mu_B B}{\hbar}\left(\hat L_z + 2\hat S_z\right)\ \text{for}\ \vec B = B\hat z$$
- Eigenfunctions: $\psi_{n,l,m_l,s,m_s} = R_{nl}(r)\,Y_{l m_l}(\theta,\phi)\,\chi_{s m_s}$ (a space part times a spin part).
- The complete set of quantum numbers for the electron in hydrogen is $n, l, m_l, s, m_s$.
- $(\hat L_z + 2\hat S_z)$ has eigenvalues $(m_l + g_s m_s)\hbar$, so
$$\Delta E = (m_l + 2m_s)\mu_B B$$

> [!example] Example 9.2: the 1s state
> $l = 0$, $m_l = 0$, $m_s = \pm\tfrac12$, so $\Delta E = \pm\mu_B B_z$: the ground state splits in two purely because of spin.

## 8. Total angular momentum J
- An electron in an atom has two angular momenta: orbital $\vec L$ and spin $\vec S$. Add them as vectors: $\vec J = \vec L + \vec S$.
- The total quantum number runs from $|l - s|$ to $l + s$ in integer steps. With $s = \tfrac12$:
$$j = \left|l - \tfrac12\right|,\ l + \tfrac12,\qquad m_j = -j, \dots, +j$$

> [!example] Example 9.3: 1s and 2p
> **1s:** $l = 0$, so $j = \tfrac12$ only, $m_j = \pm\tfrac12$.
> **2p:** $l = 1$, so $j = \tfrac12$ ($m_j = \pm\tfrac12$) or $j = \tfrac32$ ($m_j = -\tfrac32, -\tfrac12, \tfrac12, \tfrac32$). That is $2 + 4 = 6$ states, matching $3 \times 2$ from $m_l$ and $m_s$.

> [!check] Can you…
> - derive $\vec\mu = -(\mu_B/\hbar)\vec L$ from the current-loop picture and define the Bohr magneton?
> - show a field in z shifts $\psi_{nlm}$ by $m\mu_B B_z$ and explain the Zeeman effect?
> - explain what Stern–Gerlach saw and why it needs spin with $s = \tfrac12$?
> - write the Hamiltonian with spin and get $\Delta E = (m_l + 2m_s)\mu_B B$?
> - find the allowed $j$ and $m_j$ for a given $l$?

## 🚦 Rate this section
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[QP Specification|Quantum specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "QP", "lec": 9})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
