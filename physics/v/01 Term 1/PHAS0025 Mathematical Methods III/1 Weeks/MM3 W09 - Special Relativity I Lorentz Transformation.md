---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/MM3", "phys/MM3/W09"]
module: "MM3"
lecture: 9
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W09"]]})
```
> [!tabs]
> **Notes** [[MM3 W09 Slides|Slides]] [[MM3 W09 Definitions|Defs]] [[MM3 W09 Equations|Eqns]] [[MM3 W09 Derivations|Derivs]] [[MM3 W09 Flashcards|Cards]] [[MM3 W09 Questions|Questions]] [[MM3 W08 - Lagrangian and Hamiltonian Mechanics|◀ W08]] [[MM3 W10 - Special Relativity II Energy and Momentum|W10 ▶]]

# W09 · Special Relativity I: Lorentz Transformation

> [!lede]
> **Sources:** [[MM3 Special Relativity - Course Notes.pdf|MM3 Special Relativity - Course Notes]] · [[MM3 PS Special Relativity - Questions.pdf|MM3 PS Special Relativity - Questions]] · [[MM3 W09-W10 - Special Relativity Slides.pdf|MM3 W09-W10 - Special Relativity Slides]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 9, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "MM3", "lec": 9, "strip": true, "word": "week"})
```
> [!summary] In one line
> The speed of light is the same for every inertial observer, so space and time must mix under the Lorentz transformation $ct' = \gamma(ct - \beta z)$, $z' = \gamma(z - \beta ct)$; moving rods are shorter ($L = L_0/\gamma$), moving clocks run slow ($\Delta t = \gamma\Delta t_0$), simultaneity is relative, and the interval $q^2 = (c\Delta t)^2 - \Delta x^2 - \Delta y^2 - \Delta z^2$ is the same for everyone.

Source: Special Relativity notes (Butterworth), sections 1 to 3, and the SR slides.

## 1. Before Einstein: the aether

- Space and time were taken to be **absolute**: the same for all observers (Newton: time "flows uniformly on, without regard to anything external").
- Light is a wave (Young's slits), and every other wave needs a medium, so light was assumed to travel in a **luminiferous aether**.
- For sound in a wind of speed $u$, the travel time over distance $d$ is $d/(v_0 + u)$ downwind and $d/(v_0 - u)$ upwind, and the wavelength changes to $\lambda = (v_0 \pm u)/f$. If the aether existed, light should behave the same way.
- **Maxwell's equations** predict electromagnetic waves with a speed equal to the measured speed of light, but with no reference to any coordinate system or to the motion of the observer.

## 2. The Michelson–Morley experiment

The Earth orbits at about $3\times10^4\ \text{m s}^{-1}$, so there should be an aether "wind" at that speed.

- Monochromatic light hits a **beam splitter** (half-silvered mirror at 45°). The two beams travel along perpendicular arms, reflect off mirrors and recombine in a telescope, where they interfere.
- One mirror is slightly tilted so that fringes are seen.
- The aether wind should change the number of wavelengths in each arm differently, so **rotating the apparatus should shift the fringes**.
- The predicted shift is easily observable. **No shift is ever seen**, in over 100 years of ever more precise repeats.

> [!important] Conclusion
> The effects expected from the aether are not observed. This casts serious doubt on the existence of the aether.

## 3. Inertial systems and Einstein's postulates

**Inertial system:** a system of coordinates in which all isolated bodies (no forces) move with uniform velocity. Different inertial systems move at constant velocity relative to each other.

> [!important] Einstein's postulates
> 1. The laws of physics have the same form in all inertial systems.
> 2. The velocity of light in empty space is a universal constant, the same for all observers.

If Maxwell's equations count as "laws of physics" with no extra parameters, the second postulate is arguably implied by the first. There is no aether and no "absolute" velocity, which is why Michelson–Morley gives a null result.

### 3.1 The relativity of simultaneity (train and flash-lamp)
A person in the **centre** of a moving carriage fires light pulses forwards and backwards.
- On the train: both pulses travel at $c$ over equal distances, so they reach the two ends **simultaneously**.
- Beside the track: both pulses still travel at $c$, but the back of the carriage moves to meet its pulse and the front runs away, so the back pulse arrives **first**.

Two events that are simultaneous for one observer need not be simultaneous for another. This destroys Newton's absolute time.

## 4. Events and the Galilean transformation

An **event** is something that happens at one point in space at one time, specified by $(t, x, y, z)$. Examples: a lamp flashing, a pulse arriving, a muon decaying.

Standard set-up used throughout: frame $S'$ moves at speed $v$ along the $+z$ axis of $S$, axes parallel, and the origins coincide at $t = t' = 0$.

**Galilean transformation** (before Einstein):
$$t' = t,\qquad x' = x,\qquad y' = y,\qquad z' = z - vt$$

**Why it fails:** a light pulse leaves the origin at $t = 0$ and reaches $z_0$ at $t = z_0/c$. Galileo gives $z' = z_0 - vt$ at the same time, so the speed in $S'$ is $c - v$. That contradicts postulate 2.

## 5. The Lorentz transformation

### 5.1 What the transformation must look like
- **Linear**, so that uniform motion in $S$ is uniform motion in $S'$.
- **Respects symmetry**: rotations about $z$ and reflections force $x' = x$, $y' = y$, and no $x$ or $y$ terms in $t'$ or $z'$.

So the most general form is $t' = At + Bz$, $z' = Ct + Dz$.

### 5.2 Finding A, B, C, D in four steps
1. The origin of $S'$ ($z' = 0$) moves at $z/t = v$ in $S$: $\;C = -Dv$.
2. The origin of $S$ ($z = 0$) moves at $z'/t' = -v$ in $S'$: $\;C/A = -v$, so $D = A$.
3. A light pulse along $z$ has $z/t = c$ and $z'/t' = c$: $\;c = \dfrac{C + Dc}{A + Bc}$, which gives $B = -\dfrac{v}{c^2}D$.
4. A light pulse along $y$ (so $z = 0$) must also travel at $c$ in $S'$: $\;c^2 = v^2 + \dfrac{c^2}{D^2}$, so $D = \dfrac{1}{\sqrt{1 - v^2/c^2}}$ (positive root, so that $D \to 1$ at low speed).

### 5.3 The result
$$\boxed{t' = \gamma\left(t - \frac{vz}{c^2}\right),\qquad x' = x,\qquad y' = y,\qquad z' = \gamma(z - vt)}$$
$$\gamma \equiv \frac{1}{\sqrt{1 - v^2/c^2}} = \frac{1}{\sqrt{1 - \beta^2}},\qquad \beta \equiv \frac vc$$

Using $ct$ instead of $t$ makes every entry dimensionless:
$$\begin{pmatrix} ct' \\ x' \\ y' \\ z' \end{pmatrix} = \begin{pmatrix} \gamma & 0 & 0 & -\gamma\beta \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ -\gamma\beta & 0 & 0 & \gamma \end{pmatrix}\begin{pmatrix} ct \\ x \\ y \\ z \end{pmatrix}$$

For a boost along $x$ or $y$, move the $\gamma$ and $-\gamma\beta$ entries to that row and column.

**Inverse transformation:** swap primed and unprimed and change the sign of $v$:
$$ct = \gamma(ct' + \beta z'),\qquad z = \gamma(z' + \beta ct')$$

> [!tip] Checks to remember
> - $\gamma \ge 1$ always, and $\gamma \to 1$ as $v/c \to 0$, when Lorentz reduces to Galileo.
> - $\beta = 0.6 \Rightarrow \gamma = 1.25$; $\beta = 0.8 \Rightarrow \gamma = 5/3$; $\beta = \sqrt3/2 \approx 0.866 \Rightarrow \gamma = 2$.

### 5.4 Invariance of the speed of light
A flash from the origin reaches the sphere $(ct)^2 - x^2 - y^2 - z^2 = 0$. Putting in the Lorentz transformation:
$$(ct')^2 - x'^2 - y'^2 - z'^2 = \gamma^2(ct - \beta z)^2 - x^2 - y^2 - \gamma^2(z - \beta ct)^2 = (ct)^2 - x^2 - y^2 - z^2$$
The cross terms cancel and $\gamma^2(1 - \beta^2) = 1$. So the light sphere is a sphere in **every** inertial frame, and the quantity $(ct)^2 - x^2 - y^2 - z^2$ is **invariant**.

## 6. Four-vectors and the metric

> [!important] Definition
> Four-vectors are objects which transform via the Lorentz matrices when boosted between inertial frames.

Lorentz boosts mix time and space much as rotations mix $x$, $y$, $z$. A rotation keeps the length of a 3-vector fixed; a boost keeps the four-vector magnitude fixed. The only difference is the minus sign on the space parts, which comes from the **metric**
$$G = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & -1 & 0 & 0 \\ 0 & 0 & -1 & 0 \\ 0 & 0 & 0 & -1 \end{pmatrix}$$
$$V\cdot W = V^{T}GW = V_0W_0 - V_1W_1 - V_2W_2 - V_3W_3$$

- Euclidean space has the identity matrix as its metric. Flat space-time with this $G$ is **Minkowski space-time**: three space dimensions and one time dimension.
- Scalar products of four-vectors are **invariant** under Lorentz transformations.
- The coordinate four-vector is $(ct, x, y, z)$. The other key one is the energy-momentum four-vector (Week 10).

## 7. Length contraction

A stick is at rest in $S'$ with rest length $L_0$. In $S$ its two ends must be measured **at the same time** $t$, otherwise it moves between the measurements.
$$z'_A = \gamma(z_A - \beta ct),\qquad z'_B = \gamma(z_B - \beta ct)\ \Rightarrow\ L_0 = z'_B - z'_A = \gamma(z_B - z_A) = \gamma L$$
$$\boxed{L = \frac{L_0}{\gamma} = L_0\sqrt{1 - v^2/c^2}}$$

- $L_0$, the length in the frame where the object is at rest, is the **rest length**. A moving object is shorter.
- Nothing is squeezing the stick. A real force would let you measure absolute speed and break the postulates.
- It is **symmetric**: each observer sees the other contracted.
- Only the dimension **along the motion** contracts.

> [!example] Tilted stick
> A stick of rest length $L_0$ lies at angle $\theta_0$ to the $z$ axis in its rest frame. In $S$: $z_B = L_0\cos\theta_0/\gamma$, $y_B = L_0\sin\theta_0$, so
> $$L = L_0\left[1 - \frac{v^2}{c^2}\cos^2\theta_0\right]^{1/2},\qquad \tan\theta = \gamma\tan\theta_0$$
> The moving rod is both contracted and rotated.

> [!example] Train (slides)
> Rest length 120 m, speed $0.3c$: $L = 120\sqrt{1 - 0.3^2} \approx 114$ m. The driver sees the tunnel contracted by the same factor ("by symmetry").

## 8. Time dilation

A clock sits at the origin of $S'$. Two ticks are at $(ct'_A, 0, 0, 0)$ and $(ct'_B, 0, 0, 0)$. The inverse transformation gives $ct_A = \gamma ct'_A$ and $ct_B = \gamma ct'_B$, so
$$\boxed{\Delta t = \gamma\,\Delta t_0}$$
where $\Delta t_0$ is the time in the clock's own rest frame (the **proper time**). A moving clock runs slow.

> [!example] Pions (slides)
> Pions live $\tau_0 = 26.0$ ns at rest. To travel 20 m on average: the observed lifetime is $\gamma\tau_0$, so $v\gamma\tau_0 = 20$ m and $\beta\gamma = \dfrac{20}{c\tau_0} = \dfrac{20}{7.8} = 2.56$, giving $\beta = \dfrac{2.56}{\sqrt{1 + 2.56^2}} \approx 0.93$, about $2.8\times10^8\ \text{m s}^{-1}$.

## 9. Simultaneity from the Lorentz transformation

From the inverse transformation, $c(t_B - t_A) = \gamma\left[(ct'_B - ct'_A) + \beta(z'_B - z'_A)\right]$. If the events are simultaneous in $S$:
$$t'_B - t'_A = -\frac{\beta}{c}(z'_B - z'_A)$$
(The course notes print this without the minus sign. Only the size matters for the argument.) The events are simultaneous in $S'$ only if they are at the same $z'$. Otherwise the order depends on the sign of the separation and of $v$.

## 10. The interval between events

The difference of two coordinate four-vectors is a four-vector, so its squared magnitude is invariant:
$$\boxed{q^2 = (c\Delta t)^2 - \Delta x^2 - \Delta y^2 - \Delta z^2 = (c\Delta t)^2 - s^2}$$

| Sign | Name | Meaning |
|---|---|---|
| $q^2 > 0$ | **time-like** | A particle slower than light can go from one event to the other. Same time order in every frame, so one can cause the other. There is a frame where they happen at the same place. |
| $q^2 = 0$ | **light-like** | Only a light signal connects them. |
| $q^2 < 0$ | **space-like** | Nothing can travel between them, so no cause and effect. The time order depends on the frame, and there is a frame where they are simultaneous. |

> [!example] The car and the garage (slides, PST Q2)
> A 4 m car and a 3 m garage. To fit, $1/\gamma = 3/4$, so $\gamma = 4/3$ and $\beta = \sqrt{1 - 9/16} = \sqrt7/4 \approx 0.66$.
> - **Brian (garage frame):** the car is 3 m long and briefly fits.
> - **Lisa (car frame):** the garage is $\tfrac34\times3 = 2.25$ m, so the car never fits.
> - **Resolution:** "fits" means "the back passes the door before the front hits the back wall". Those two events are simultaneous for Brian but not for Lisa. They are **space-like** separated, so they cannot be causally connected, and their order is allowed to differ.

## 11. Experimental evidence: cosmic-ray muons

Muons have rest lifetime $\tau_0 = 2.15\ \mu\text{s}$. Even at $c$ they should only go about 600 m, yet they reach the ground from several km up (Rossi–Hall, 1940s).

- 568 per hour at 2000 m, 412 per hour at sea level, speeds above $0.99c$.
- Flight time $t = 2000/(3\times10^8) = 6.7\times10^{-6}$ s.
- $t/\tau = \ln(568/412) = 0.321$, so the lifetime seen from Earth is $\tau = 2.1\times10^{-5}$ s.
- $\gamma = \tau/\tau_0 = 9.8$, so $1 - \beta^2 = 1.05\times10^{-2}$ and the muons are about 0.5% slower than light.

In the muon's frame the same result comes from length contraction: the 2000 m is squashed to about 200 m.

## 12. Addition of velocities

A body has velocity $(u_x, u_y, u_z)$ in $S$. Divide the Lorentz transformation of $\Delta z$ (or $\Delta x$, $\Delta y$) by that of $\Delta t$:
$$u'_z = \frac{u_z - v}{1 - u_zv/c^2},\qquad u'_x = \frac{u_x}{\gamma(1 - u_zv/c^2)},\qquad u'_y = \frac{u_y}{\gamma(1 - u_zv/c^2)}$$
Inverse (swap and change the sign of $v$):
$$\boxed{u_z = \frac{u'_z + v}{1 + u'_zv/c^2}}$$
Velocity components do **not** transform like the space part of a four-vector.

> [!example] Probe from a spaceship
> Ship at $0.5c$ fires a probe at $0.5c$: $u = \dfrac{0.5c + 0.5c}{1 + 0.25} = 0.8c$, not $c$. If it fires light instead: $u = \dfrac{1.5c}{1.5} = c$.

## 13. Relativistic Doppler effect

A source receding at speed $v$ emits pulses every $T_0$ in its own frame.
1. Time dilation: pulses are emitted every $T = \gamma T_0$ in the observer's frame.
2. Each pulse starts $vT$ further away, so arrivals are spaced by $T_1 = T(1 + v/c) = \gamma T_0(1 + v/c)$.
3. With $\gamma = 1/\sqrt{(1 - v/c)(1 + v/c)}$: $T_1 = T_0\sqrt{\dfrac{1 + v/c}{1 - v/c}}$.

$$\boxed{f = f_0\sqrt{\frac{1 - v/c}{1 + v/c}},\qquad \lambda = \lambda_0\sqrt{\frac{1 + v/c}{1 - v/c}}}\quad(\text{receding})$$

- Receding: lower frequency, longer wavelength, **red shift**. Approaching: change the sign of $v$, **blue shift**.
- **Transverse** motion (perpendicular to the line of sight): there is still a shift, from time dilation alone, $f = f_0/\gamma$. Classically there would be none.

> [!check] Can you…
> - State Einstein's two postulates and define an inertial system?
> - Explain why the Michelson–Morley null result rules out the aether?
> - Show that the Galilean transformation contradicts the constancy of c?
> - Derive the Lorentz transformation in four steps?
> - Write the Lorentz matrix for a boost along x, y or z, and its inverse?
> - Derive length contraction and time dilation from the Lorentz matrix?
> - Calculate the interval between two events and say if it is time-like, light-like or space-like?
> - Resolve the car and garage (or train and tunnel) paradox using simultaneity?
> - Use the muon data to find the time dilation factor?
> - Add two velocities relativistically?
> - Derive and use the relativistic Doppler formula, including the transverse case?

## 🚦 Rate this week
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[MM3 Specification|Maths III specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "MM3", "lec": 9})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
