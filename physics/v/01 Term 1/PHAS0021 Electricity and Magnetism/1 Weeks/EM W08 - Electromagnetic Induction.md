---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W08"]
module: "EM"
lecture: 8
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W08"]]})
```
> [!tabs]
> **Notes** [[EM W08 Slides|Slides]] [[EM W08 Definitions|Defs]] [[EM W08 Equations|Eqns]] [[EM W08 Derivations|Derivs]] [[EM W08 Flashcards|Cards]] [[EM W08 Questions|Questions]] [[EM W07 - Magnetic Fields due to Currents and Magnetism in Matter|◀ W07]] [[EM W09 - RL, LC and AC Circuits|W09 ▶]]

# W08 · Electromagnetic Induction

> [!lede]
> **Sources:** [[EM Practice W08 - Induction - Solutions.pdf|EM Practice W08 - Induction - Solutions]] · [[EM Practice W08 - Induction - Questions.pdf|EM Practice W08 - Induction - Questions]] · [[EM W08 - Electromagnetic Induction.pdf|EM W08 - Electromagnetic Induction]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 8, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "EM", "lec": 8, "strip": true, "word": "week"})
```
> [!summary] In one line
> A changing magnetic flux through a loop induces an EMF (Faraday, ε = −$d\Phi _{B}$/dt) whose current opposes the change (Lenz); there are no magnetic monopoles (∇·B = 0), changing E fields also make B (displacement current), and a coil's own changing current induces a back EMF set by its inductance L.

## 1. Magnetic flux

$$\Phi_B = \int_S\mathbf B\cdot d\mathbf a$$
Units: weber, Wb = T m².

> [!example] Flux through a rectangular loop next to a long wire
> The loop has sides $b$ (parallel to the wire) and $e$, with its near edge a distance $c$ from the wire. $B = \dfrac{\mu_0I}{2\pi r}$ changes only with $r$, so cut the loop into strips of width $dr$ parallel to the wire ($da = b\,dr$), where $B$ is uniform:
> $$\Phi_B = \int_c^{c+e}\frac{\mu_0I}{2\pi r}b\,dr = \frac{\mu_0Ib}{2\pi}\ln\left(1 + \frac ec\right)$$
> **Why strips parallel to the wire?** $B$ varies only with $r$, so you only need to integrate in that one direction.

## 2. Gauss's law for magnetism: no monopoles

Compare with electrostatics, $\nabla\cdot\mathbf E = \rho/\epsilon_0$ and $\oint\mathbf E\cdot d\mathbf S = Q/\epsilon_0$.

**Derivation outline (from Biot–Savart):**
1. $d\mathbf B = \dfrac{\mu_0I}{4\pi}\dfrac{d\mathbf s\times\hat{\mathbf r}}{r^2}$, so $\nabla\cdot d\mathbf B = \dfrac{\mu_0I}{4\pi}\nabla\cdot\left(\dfrac{d\mathbf s\times\hat{\mathbf r}}{r^2}\right)$.
2. Identity: $\nabla\cdot(\mathbf P\times\mathbf Q) = \mathbf Q\cdot(\nabla\times\mathbf P) - \mathbf P\cdot(\nabla\times\mathbf Q)$, with $\mathbf P = d\mathbf s$ (so $\nabla\times d\mathbf s = 0$) and $\mathbf Q = \hat{\mathbf r}/r^2$.
3. $\dfrac{\hat{\mathbf r}}{r^2} = -\nabla\left(\dfrac1r\right)$, and the curl of a gradient is zero.
4. So $\nabla\cdot d\mathbf B = 0$, and adding up all elements:

> [!important] Gauss's law for magnetism
> $$\nabla\cdot\mathbf B = 0\qquad\Longleftrightarrow\qquad\Phi_B = \oint_S\mathbf B\cdot d\mathbf a = \int_V\nabla\cdot\mathbf B\,dV = 0$$
> The net magnetic flux through **any closed surface is zero**. As many field lines leave as enter, so field lines are continuous loops and there are **no magnetic monopoles**. (The middle step is the divergence theorem.)

## 3. Stokes' theorem

$$\oint_s\mathbf B\cdot d\mathbf s = \int_S(\nabla\times\mathbf B)\cdot d\mathbf a$$
The line integral of a vector around a closed path equals the integral of its curl over **any** surface bounded by that path. (The derivation, adding up tiny rectangles, is not examined.)

## 4. The Ampère–Maxwell law

Ampère's law $\oint\mathbf B\cdot d\mathbf s = \mu_0I$ uses the current **through a surface** bounded by the path. For a charging capacitor, surface $S_1$ (cut by the wire) has current $I$, but surface $S_2$ (bulging between the plates) has none. The answers disagree, so Ampère's law is incomplete.

**Fix: the displacement current.**
$$I_d = \epsilon_0\frac{d\Phi_E}{dt}$$
Between the plates $\Phi_E = EA = \dfrac{Q}{\epsilon_0A}A = \dfrac{Q}{\epsilon_0}$, so $I_d = \dfrac{dQ}{dt} = I$.

| | Surface $S_1$ | Surface $S_2$ |
|---|---|---|
| Conduction current | $I$ | 0 |
| Displacement current | 0 | $I_d = I$ |

> [!important] Ampère–Maxwell law
> $$\oint\mathbf B\cdot d\mathbf s = \mu_0I + \mu_0\epsilon_0\frac{d\Phi_E}{dt}\qquad\text{differential form: }\nabla\times\mathbf B = \mu_0\mathbf J + \mu_0\epsilon_0\frac{\partial\mathbf E}{\partial t}$$
> **Major new idea:** magnetic fields come from conduction currents **and** from changing electric fields.

## 5. Faraday's law of induction

Faraday saw that a **changing** magnetic flux through a circuit drives a current. The EMF is the work done per unit charge around the loop:
$$\mathcal E = \oint\mathbf E\cdot d\mathbf s$$

> [!important] Faraday's law
> $$\mathcal E = \oint\mathbf E\cdot d\mathbf s = -\frac{d\Phi_B}{dt}$$
> The EMF is proportional to the **rate of change** of flux. The flux can change because $B$ changes, the area changes, or the angle changes.

**Static vs induced electric fields**

| From static charges | From changing $B$ |
|---|---|
| $\oint\mathbf E\cdot d\mathbf s = 0$ | $\oint\mathbf E\cdot d\mathbf s = \mathcal E \neq 0$ |
| conservative | **not** conservative |
| no work round a closed loop | work done round a closed loop |
| $\nabla\times\mathbf E = 0$ | $\nabla\times\mathbf E \neq 0$ |

**Differential form.** Stokes on the left, $\Phi_B = \int\mathbf B\cdot d\mathbf a$ on the right:
$$\int(\nabla\times\mathbf E)\cdot d\mathbf a = -\frac{d}{dt}\int\mathbf B\cdot d\mathbf a\quad\Rightarrow\quad\boxed{\nabla\times\mathbf E = -\frac{\partial\mathbf B}{\partial t}}$$
A time-varying current makes a time-varying $B$, hence a changing flux, which induces a circulating $E$ and an EMF.

## 6. Lenz's law

> [!important] Lenz's law
> An induced current flows in the direction whose magnetic field **opposes the change** in flux that caused it. That's the minus sign in Faraday's law.

### Puzzles from the slides
> [!question]- Puzzle 1: four loops (sides $L$ or $2L$) move at the same speed into a uniform field. Rank the maximum EMF.
> **c = d > a = b.** The EMF is $BLv$ where $L$ is the side cutting into the field (perpendicular to $v$). Loops c and d have a $2L$ leading edge; a and b have $L$.

> [!question]- Puzzle 2: rank the EMF in the five regions of a B(t) graph.
> **b > d = e > a = c.** $|\mathcal E| = A\,|dB/dt|$, so rank by gradient: steepest in b, flat (zero) in a and c.

> [!question]- Puzzle 3: three loops half in two fields that are increasing or decreasing. Which way does the current flow?
> (a) both halves call for clockwise, so clockwise. (b) both call for anticlockwise, so anticlockwise. (c) the two halves cancel, so no net current.

## 7. Motional EMF examples

**Conducting bar on rails** (length $l$, speed $v$, field $B$ into the page):
$$\Phi_B = Blx\quad\Rightarrow\quad\mathcal E = -\frac{d\Phi_B}{dt} = -Blv,\qquad I = \frac{Blv}{R}$$
- **Current direction:** the induced current's field must oppose the growing flux into the page, so it points out of the page inside the loop: **anticlockwise**.
- **Force on the bar:** $\mathbf F = I\mathbf l\times\mathbf B$ points **backwards**, opposing the motion (so you must push it to keep it going).

**Rotating bar** (length $l$, angular speed $\omega$, pivot at one end). A piece $dr$ at radius $r$ moves at $v = \omega r$:
$$d\mathcal E = -B\omega r\,dr\quad\Rightarrow\quad\mathcal E = -B\omega\int_0^lr\,dr = -\tfrac12B\omega l^2$$

**Ring launcher (Thomson's ring).** A changing current in the coil makes a changing $B$. This induces an EMF and a current in the aluminium ring. The ring's own field opposes the coil's, so the ring is repelled and jumps up. It works like a transformer with the ring as the secondary coil.

## 8. Self-inductance

A changing current in a coil changes its own flux, inducing a **back EMF** that opposes the change:
$$\mathcal E_L = -\frac{d\Phi_B}{dt} = -L\frac{dI}{dt}$$
$L$ is the **inductance**, in henries (1 H = 1 V s A⁻¹).

> [!example] Inductance of a solenoid ($N$ turns, length $l$, area $A$)
> $B = \dfrac{\mu_0NI}{l}$, so one turn has $\Phi_1 = BA = \dfrac{\mu_0NAI}{l}$, and all $N$ turns give $\Phi_{total} = \dfrac{\mu_0N^2AI}{l}$.
> $$\mathcal E_L = -\frac{\mu_0N^2A}{l}\frac{dI}{dt}\quad\Rightarrow\quad\boxed{L = \frac{\mu_0N^2A}{l}}$$

## 9. RL and LC circuits (used in Homework 4)

**RL circuit, switch closed at $t = 0$.** Loop rule: $\mathcal E - IR - L\dfrac{dI}{dt} = 0$. Solving:
$$I(t) = \frac{\mathcal E}{R}\left(1 - e^{-t/\tau}\right),\qquad\tau = \frac LR$$
After one $\tau$ the current is 63% of $\mathcal E/R$; after $2\tau$ it is 86%.

**LC circuit (capacitor discharging through an inductor).** Loop rule $L\ddot Q + Q/C = 0$, so the charge oscillates:
$$Q(t) = Q_0\cos\omega_0t,\qquad\omega_0 = \frac{1}{\sqrt{LC}}$$
Energy sloshes between the capacitor ($\tfrac{Q^2}{2C}$) and the inductor ($\tfrac12LI^2$) with no power source. That answers the third learning goal. The capacitor energy goes as $\cos^2\omega_0t$, so it repeats at **twice** the oscillation frequency.

## 10. Test yourself (answers from the slides)
> [!question]- How is Gauss's law for magnetism different from Gauss's law for electrostatics?
> $\nabla\cdot\mathbf B = 0$ always, because field lines are closed loops. $\nabla\cdot\mathbf E = \rho/\epsilon_0$ depends on the charge density.

> [!question]- State Stokes' theorem in words.
> The integral of a vector around a closed path equals the integral of its curl over any surface bounded by that path.

> [!question]- What is the difference between Ampère's law and the Ampère–Maxwell law, and why?
> The extra $\mu_0\epsilon_0\,d\Phi_E/dt$ term accounts for fields made by changing electric fields. Otherwise a surface between capacitor plates would enclose no current.

> [!question]- What does it mean that the electric field from static charges is conservative?
> $\oint\mathbf E\cdot d\mathbf s = 0$: no net work is done moving a charge around any closed path.

## 11. Maxwell's equations so far

| Law | Integral | Differential |
|---|---|---|
| Gauss (E) | $\oint\mathbf E\cdot d\mathbf a = Q/\epsilon_0$ | $\nabla\cdot\mathbf E = \rho/\epsilon_0$ |
| Gauss (B) | $\oint\mathbf B\cdot d\mathbf a = 0$ | $\nabla\cdot\mathbf B = 0$ |
| Faraday | $\oint\mathbf E\cdot d\mathbf s = -d\Phi_B/dt$ | $\nabla\times\mathbf E = -\partial\mathbf B/\partial t$ |
| Ampère–Maxwell | $\oint\mathbf B\cdot d\mathbf s = \mu_0I + \mu_0\epsilon_0\,d\Phi_E/dt$ | $\nabla\times\mathbf B = \mu_0\mathbf J + \mu_0\epsilon_0\,\partial\mathbf E/\partial t$ |

> [!gallery] 📸 Pictures
> Paste or drag images here.

> [!check] Can you…
> - calculate magnetic flux, including through a loop next to a long wire?
> - explain why ∇·B = 0 means no monopoles?
> - explain why Ampère's law fails for a charging capacitor and how displacement current fixes it?
> - use Faraday's and Lenz's laws to find the size and direction of an induced EMF and current?
> - derive the EMF of a sliding bar and a rotating bar?
> - derive the inductance of a solenoid?

## 🚦 Rate this week
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[EM Specification|E&M specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "EM", "lec": 8})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
