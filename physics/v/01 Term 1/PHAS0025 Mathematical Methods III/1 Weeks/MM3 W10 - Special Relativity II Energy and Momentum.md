---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/MM3", "phys/MM3/W10"]
module: "MM3"
lecture: 10
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W10"]]})
```
> [!tabs]
> **Notes** [[MM3 W10 Slides|Slides]] [[MM3 W10 Definitions|Defs]] [[MM3 W10 Equations|Eqns]] [[MM3 W10 Derivations|Derivs]] [[MM3 W10 Flashcards|Cards]] [[MM3 W10 Questions|Questions]] [[MM3 W09 - Special Relativity I Lorentz Transformation|◀ W09]]

# W10 · Special Relativity II: Energy and Momentum

> [!lede]
> **Sources:** [[MM3 Special Relativity - Course Notes.pdf|MM3 Special Relativity - Course Notes]] · [[MM3 PS Special Relativity - Questions.pdf|MM3 PS Special Relativity - Questions]] · [[MM3 W09-W10 - Special Relativity Slides.pdf|MM3 W09-W10 - Special Relativity Slides]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 10, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "MM3", "lec": 10, "strip": true, "word": "week"})
```
> [!summary] In one line
> Momentum is $\mathbf p = \gamma m\mathbf u$ and total energy is $E = \gamma mc^2$ (rest energy $mc^2$ plus kinetic energy $(\gamma - 1)mc^2$); together they form the four-momentum $(E/c, \mathbf p)$, whose invariant magnitude gives $E^2 = p^2c^2 + m^2c^4$. Conserve four-momentum, use the invariant mass, and boost with the Lorentz matrix: that is relativistic kinematics.

Source: Special Relativity notes (Butterworth), section 4, and the "Relativistic Kinematics" slides.

## 1. Relativistic momentum

Energy and momentum matter because they are **conserved**, and conservation laws are tied to symmetries. Newtonian $\mathbf p = m\mathbf u$ cannot survive, because velocities no longer simply add.

Start from $p_z = m\,dz/dt$ and ask which time to use. Everyone agrees on the **proper time** $t_0$ of the object (the time in its own rest frame), so define
$$p_z = m\frac{dz}{dt_0} = m\frac{dz}{dt}\frac{dt}{dt_0},\qquad t = \gamma t_0\ \Rightarrow\ \frac{dt}{dt_0} = \gamma$$
$$\boxed{\mathbf p = \gamma m\mathbf u}$$
Here $m$ is the **rest mass**, which is invariant.

## 2. Total energy of a moving body

### 2.1 Newtonian reminder
Work done changes kinetic energy: $\dfrac{dK}{dt} = Fv = v\dfrac{dp}{dt} = mv\dfrac{dv}{dt} = \dfrac{d}{dt}\left(\tfrac12mv^2\right)$, so $K = \tfrac12mv^2$.

### 2.2 The same argument with $p = \gamma mv$
$$\frac{dK}{dt} = v\frac{dp}{dt} = mv\frac{d(\gamma v)}{dt}$$
$$\frac{d(\gamma v)}{dt} = \left[\left(1 - \frac{v^2}{c^2}\right)^{-1/2} + \frac{v^2}{c^2}\left(1 - \frac{v^2}{c^2}\right)^{-3/2}\right]\frac{dv}{dt} = \left(1 - \frac{v^2}{c^2}\right)^{-3/2}\frac{dv}{dt} = \gamma^3\frac{dv}{dt}$$
$$\frac{dK}{dt} = mv\gamma^3\frac{dv}{dt} = \frac{d}{dt}\left(\gamma mc^2\right)$$
Integrate and require $K = 0$ at $v = 0$:
$$\boxed{K = \gamma mc^2 - mc^2 = (\gamma - 1)mc^2}$$

### 2.3 Low-speed check
Taylor expand $(1 - \beta^2)^{-1/2} = 1 + \tfrac12\beta^2 + \dots$:
$$K = mc^2\left(1 + \tfrac12\beta^2 + \dots\right) - mc^2 = \tfrac12mv^2\left(1 + \text{terms of order }\beta^2\right)$$
(The notes write the correction as "order $\beta^4$", counting from the $mc^2$ term.) So Newton is recovered when $v \ll c$.

### 2.4 Einstein's interpretation
$$\boxed{E = \gamma mc^2}\qquad\text{total energy}$$
- A body at rest still has **rest energy** $mc^2$.
- Kinetic energy is the extra: $K = E - mc^2$.
- Mass and energy are the same thing apart from the factor $c^2$.

### 2.5 Internal energy has mass
Any form of energy has an equivalent inertial mass.
- A compressed spring is heavier than a relaxed one, and has more momentum at the same speed.
- A hot object, or a charged battery, has more mass.
- Hydrogen and oxygen forming water: same protons, neutrons and electrons, but less mass, because heat was given off.

> [!example] Fusion: $2\,{}^2\text{H} \to {}^4\text{He}$
> $m({}^4\text{He}) = 4.0026$ u, $m({}^2\text{H}) = 2.0141$ u. Mass change $= 4.0026 - 2\times2.0141 = -0.0256$ u.
> $$E = \Delta m\,c^2 = 0.0256\times1.66\times10^{-27}\times(3\times10^8)^2 = 3.82\times10^{-12}\ \text{J} = 23.8\ \text{MeV}$$
> Compare a few eV for a chemical reaction. The electron's rest energy is 0.51 MeV, so from about 1 MeV upwards (nuclear and particle physics, accelerators, astronomy) relativity is essential.

## 3. Energy in terms of momentum

Square $E = \gamma mc^2$:
$$E^2 = \frac{m^2c^4}{1 - v^2/c^2} = m^2c^4 + \left(\frac{m^2c^4}{1 - v^2/c^2} - m^2c^4\right) = m^2c^4 + \frac{m^2v^2c^2}{1 - v^2/c^2} = m^2c^4 + \gamma^2m^2v^2c^2$$
$$\boxed{E^2 = p^2c^2 + m^2c^4}$$
The negative root is dropped here (we need Newton at low speed). In relativistic quantum mechanics those negative-energy solutions lead to antimatter (Dirac).

Two very useful by-products:
$$\beta = \frac vc = \frac{pc}{E},\qquad \gamma = \frac{E}{mc^2}$$

## 4. The energy-momentum four-vector

$$p = \begin{pmatrix} E/c \\ p_x \\ p_y \\ p_z \end{pmatrix}\qquad\text{transforms exactly like}\qquad\begin{pmatrix} ct \\ x \\ y \\ z \end{pmatrix}$$
$$\begin{pmatrix} E'/c \\ p'_x \\ p'_y \\ p'_z \end{pmatrix} = \begin{pmatrix} \gamma & 0 & 0 & -\gamma\beta \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ -\gamma\beta & 0 & 0 & \gamma \end{pmatrix}\begin{pmatrix} E/c \\ p_x \\ p_y \\ p_z \end{pmatrix}$$

**Check:** a particle at rest in $S$ has $p = (mc, 0, 0, 0)$. The matrix gives $(\gamma mc, 0, 0, -\gamma mv)$, which is right: in $S'$ the particle moves at $-v$ with energy $\gamma mc^2$.

**Magnitude** (with the metric):
$$p\cdot p = \frac{E^2}{c^2} - p_x^2 - p_y^2 - p_z^2 = m^2c^2$$

> [!important] The key to relativistic kinematics
> - Four-momentum is **conserved**, component by component, in any one frame. It is **not invariant**: it changes when you boost.
> - Its magnitude is **invariant**: the **invariant mass**.
> - The invariant mass of several particles is the magnitude of the **sum of their four-momenta**, not the sum of their masses.

## 5. Massless particles

Put $m = 0$ in $E^2 = p^2c^2 + m^2c^4$:
$$E = |\mathbf p|c$$
- From $E = \gamma mc^2$: if $m = 0$ then $E = 0$ unless $v = c$. If $v = c$ then $m$ must be zero or the energy would be infinite. **Massless particles travel at $c$, and only massless particles do.**
- Photon: $E = hf = hc/\lambda$ and $|\mathbf p| = h/\lambda$, so $E = pc$, as required.
- A photon along $z$ has $p = (h/\lambda, 0, 0, h/\lambda)$, with magnitude **zero**.

## 6. Units: GeV, GeV/c, GeV/c²

| Unit | Of | Meaning |
|---|---|---|
| GeV | energy | Kinetic energy gained by an electron accelerated through $10^9$ V. $1\ \text{GeV} = 1.6\times10^{-10}$ J |
| GeV/c | momentum | Momentum such that $pc$ is in GeV |
| GeV/c² | mass | Mass such that $mc^2$ is in GeV |

In these units $E^2 = p^2 + m^2$ with no factors of $c$ to carry. A proton is about 0.938 GeV/c².

## 7. Worked example: kinematics (slides)

Two particles are made in a collision. A has $E = 60$ GeV, $p_x = 20$, $p_z = 40$ GeV/c. B has $E = 40$ GeV, $p_x = -20$, $p_z = 20$ GeV/c.

**(a) Four-momenta and masses** (GeV/c, order $E/c, p_x, p_y, p_z$):
$$p_A = (60, 20, 0, 40),\qquad p_B = (40, -20, 0, 20)$$
$$m_A = \sqrt{3600 - 400 - 1600} = 40\ \text{GeV}/c^2,\qquad m_B = \sqrt{1600 - 400 - 400} = 20\sqrt2 \approx 28.3\ \text{GeV}/c^2$$

**(b) They came from the decay of C.** Conservation of four-momentum:
$$p_C = p_A + p_B = (100, 0, 0, 60),\qquad m_C = \sqrt{10000 - 3600} = 80\ \text{GeV}/c^2$$
Note $m_C \ne m_A + m_B$.

**(c) Velocity of C.** $E = \gamma mc^2$ gives $\gamma = 100/80 = 1.25$, so $v/c = \sqrt{1 - (mc^2/E)^2} = \sqrt{1 - 0.64} = 0.6$. Quicker: $v/c = pc/E = 60/100 = 0.6$.

**(d) Lorentz matrix into C's rest frame** ($\beta = 0.6$, $\gamma = 1.25$, $\gamma\beta = 0.75$, boost along $z$):
$$\begin{pmatrix} 1.25 & 0 & 0 & -0.75 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ -0.75 & 0 & 0 & 1.25 \end{pmatrix}$$

**(e) A in the rest frame of C:**
$$\begin{pmatrix} 1.25 & 0 & 0 & -0.75 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ -0.75 & 0 & 0 & 1.25 \end{pmatrix}\begin{pmatrix} 60 \\ 20 \\ 0 \\ 40 \end{pmatrix} = \begin{pmatrix} 45 \\ 20 \\ 0 \\ 5 \end{pmatrix}$$
Check: $45^2 - 20^2 - 5^2 = 1600 = 40^2$. The mass of A has not changed.

> [!tip] Recipe for kinematics questions
> 1. Write each four-momentum as $(E/c, p_x, p_y, p_z)$.
> 2. Mass of one particle: $m^2c^2 = E^2/c^2 - |\mathbf p|^2$.
> 3. Parent of a decay: **add** the four-momenta, then take the magnitude.
> 4. Speed: $\beta = pc/E$. Then $\gamma = E/mc^2$.
> 5. To go to another frame, multiply by the Lorentz matrix with that $\beta$ and $\gamma$.
> 6. Check: the magnitude is the same before and after the boost.

## 8. The headlight effect

A source radiates equally in all directions in its rest frame $S'$, which moves at $v$ along $z$. Take the photon emitted at 90° (along $y'$): $p' = (p'_y, 0, p'_y, 0)$, using $E' = p'c$. The inverse Lorentz matrix gives, in $S$,
$$p = (\gamma p'_y,\ 0,\ p'_y,\ \gamma\beta p'_y)$$
$$\boxed{\tan\theta = \frac{p_y}{p_z} = \frac{1}{\gamma\beta} = \sqrt{\frac{c^2}{v^2} - 1}}$$
- For $v = c/\sqrt2$: $\tan\theta = 1$, so $\theta = 45°$ to the direction of motion. (The notes say "with the x-axis"; with the boost along $z$ it is the $z$ axis.)
- The whole forward hemisphere is squeezed into a cone of half-angle $\theta$. Radiation is concentrated in the direction of the boost: the **headlight effect** (relativistic beaming).

## 9. Summary of the course section

- A transformation between inertial frames that keeps $c$ fixed forces space and time into one space-time.
- Four-vectors live in that space-time: the coordinate four-vector $(ct, x, y, z)$ and the four-momentum $(E/c, \mathbf p)$.
- This gives time, distance, energy and momentum at speeds near $c$, including $E = mc^2$.
- At low speeds everything reduces to Newtonian mechanics.

> [!check] Can you…
> - Explain why momentum is defined with the proper time, and get p = γmu?
> - Derive K = (γ − 1)mc² from dK/dt = v dp/dt?
> - Show that K reduces to ½mv² at low speed?
> - Say what rest energy means and give examples of energy adding to mass?
> - Calculate the energy released from a mass difference?
> - Derive E² = p²c² + m²c⁴?
> - Write a four-momentum and find a mass from it?
> - Find the mass and speed of a decaying particle from its products?
> - Boost a four-momentum into another frame with the Lorentz matrix?
> - Work in GeV, GeV/c and GeV/c²?
> - Explain why a massless particle must travel at c?
> - Derive the headlight effect angle?

## 🚦 Rate this week
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[MM3 Specification|Maths III specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "MM3", "lec": 10})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
