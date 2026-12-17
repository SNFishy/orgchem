---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W07"]
module: "EM"
lecture: 7
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W07"]]})
```
> [!tabs]
> **Notes** [[EM W07 Slides|Slides]] [[EM W07 Definitions|Defs]] [[EM W07 Equations|Eqns]] [[EM W07 Derivations|Derivs]] [[EM W07 Flashcards|Cards]] [[EM W07 Questions|Questions]] [[EM W06 - Magnetic Fields and Magnetic Forces|◀ W06]] [[EM W08 - Electromagnetic Induction|W08 ▶]]

# W07 · Magnetic Fields due to Currents and Magnetism in Matter

> [!lede]
> **Sources:** [[EM Summary Checklist Week 7 (original).xlsx|EM Summary Checklist Week 7 (original)]] · [[EM Practice W07 - Magnetic Fields due to Currents - Solutions.pdf|EM Practice W07 - Magnetic Fields due to Currents - Solutions]] · [[EM Practice W07 - Magnetic Fields due to Currents - Questions.pdf|EM Practice W07 - Magnetic Fields due to Currents - Questions]] · [[EM W07 - Magnetostatics and Magnetism in Matter.pdf|EM W07 - Magnetostatics and Magnetism in Matter]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 7, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "EM", "lec": 7, "strip": true, "word": "week"})
```
> [!summary] In one line
> Parallel currents attract and antiparallel ones repel; Ampère's law (∮B·ds = $\mu ₀I_{\text{enc}}$) gives B in two lines for wires, solenoids, toroids and sheets, and materials respond to fields as diamagnets (weakly oppose), paramagnets (weakly align) or ferromagnets (strongly align in domains).

## 1. Recap: the Biot–Savart law

The field $d\vec B$ at a point P due to a short piece $d\vec s$ of wire carrying current $I$:
$$d\vec B = \frac{\mu_0}{4\pi}\frac{I\,d\vec s\times\hat r}{r^2}$$
- $\mu_0 = 4\pi\times10^{-7}\ \text{T m A}^{-1}$ (= H m$^{-1}$), the permeability of free space.
- Found by experiment. Integrate along the whole wire for the total field: $\vec B = \frac{\mu_0 I}{4\pi}\int\frac{d\vec s\times\hat r}{r^2}$.
- For a long straight wire this gives $B = \dfrac{\mu_0 I}{2\pi R}$.

## 2. Force between two parallel conductors

Wire $a$ (current $I_a$) creates a field at wire $b$, a distance $d$ away:
$$B_a = \frac{\mu_0 I_a}{2\pi d}$$
The force on a length $L$ of wire $b$ is $\vec F_{ba} = I_b\vec L\times\vec B_a$, so its size is
$$F_{ba} = \frac{\mu_0 L I_a I_b}{2\pi d}\qquad\Rightarrow\qquad \frac{F}{L} = \frac{\mu_0 I_a I_b}{2\pi d}$$

> [!important] Direction
> **Parallel** currents **attract**. **Antiparallel** currents **repel**. (Use the right-hand rule for $\vec B_a$, then $\vec F = I\vec L\times\vec B$.)

> [!question]- Three parallel wires with the same current: which feels the strongest net force?
> The middle wire feels pulls from both sides that cancel; an outer wire feels both other wires pulling the same way (the nearer one more strongly), so the **outer wires** feel the larger net force.
> ---

## 3. Ampère's law

A simpler way to find $\vec B$ when there is enough symmetry:
$$\oint\vec B\cdot d\vec s = \mu_0 I_{\text{enc}}$$
- The integral is round a **closed path** (an *Amperian loop*).
- $I_{\text{enc}}$ is the net current passing through the surface bounded by the loop. Use the right-hand rule: curl your fingers round the loop direction; current along your thumb counts as positive.
- Like Gauss's law: always true, but only *useful* when $B$ is constant along the path and parallel to it.

> [!question]- Three identical currents and four Amperian loops: which loop has the greatest $\oint\vec B\cdot d\vec s$?
> Count the **net** enclosed current (with signs). The loop enclosing the most net current wins.
> ### 3.1 Long straight wire (outside, $r\ge R$)
Amperian loop: a circle of radius $r$ round the wire. $\vec B$ is tangent and the same size all the way round:
$$B(2\pi r) = \mu_0 I\qquad\Rightarrow\qquad B = \frac{\mu_0 I}{2\pi r}$$
Same answer as Biot–Savart, with far less work.

### 3.2 Inside the wire ($r<R$), uniform current
Only part of the current is enclosed: $I_{\text{enc}} = I\dfrac{\pi r^2}{\pi R^2}$.
$$B(2\pi r) = \mu_0 I\frac{r^2}{R^2}\qquad\Rightarrow\qquad B = \frac{\mu_0 I r}{2\pi R^2}$$
$B$ grows linearly inside, peaks at the surface, then falls as $1/r$ outside.

## 4. Solenoids

- A long tightly wound coil. Fields of neighbouring turns cancel between the wires and add along the axis.
- Inside: strong, **uniform**, along the axis. Outside: almost zero (for an ideal, long solenoid).

Amperian loop: rectangle of length $h$, one side inside along the axis, one side outside.
$$\oint\vec B\cdot d\vec s = Bh = \mu_0 (nh) I\qquad\Rightarrow\qquad B = \mu_0 n I$$
- $n$: number of turns per unit length. $B$ doesn't depend on the radius or on where you are inside.

> [!question]- Loops carrying identical currents with radius $r$ or $2r$: which has the greatest field at the midpoint?
> The field at the centre of one loop is $B = \dfrac{\mu_0 I}{2R}$, so smaller loops give bigger fields, and loops whose fields point the same way add.
> > [!example] CERN: the CMS compact muon solenoid
> A huge superconducting solenoid makes a strong uniform field so charged particles curve, and their momentum can be measured from the radius $r = p/(qB)$.
> ---

## 5. Toroids

A solenoid bent round into a doughnut. Amperian loop: a circle of radius $r$ inside the windings, enclosing all $N$ turns:
$$B(2\pi r) = \mu_0 N I\qquad\Rightarrow\qquad B = \frac{\mu_0 N I}{2\pi r}$$
- The field is confined **inside** the toroid and is not uniform (it falls as $1/r$).
- Outside the toroid (and in the hole): $I_{\text{enc}} = 0$, so $B = 0$.

> [!example] CERN: ATLAS
> ATLAS uses large toroid magnets for its muon spectrometer.
> ---

## 6. Infinite conducting sheet

Current per unit width $K$ (A m$^{-1}$). Use a rectangular Amperian loop of length $L$ straddling the sheet. Field above and below is parallel to the sheet and opposite in direction:
$$2BL = \mu_0 K L\qquad\Rightarrow\qquad B = \frac{\mu_0 K}{2}$$
Like the charged plane in electrostatics, it doesn't depend on the distance from the sheet.

## 7. Magnetism in matter

### 7.1 Magnetic susceptibility
An applied field $\vec B_0$ makes the material produce its own induced field $\vec B_m$:
$$\vec B_m = \chi_m\vec B_0,\qquad \vec B = \vec B_0 + \vec B_m = (1+\chi_m)\vec B_0 = \mu_r\vec B_0$$
- $\chi_m$: magnetic susceptibility (dimensionless, no units).
- $\mu_r = 1+\chi_m$ is the relative permeability; $\mu = \mu_r\mu_0$.

| Type | $\chi_m$ | Examples |
|---|---|---|
| Diamagnetic | $-1\le\chi_m<0$ (tiny) | Ag, Au, Pb, Bi, Zn, water |
| Paramagnetic | $0<\chi_m\ll1$ | Al, O$_2$, Mg |
| Ferromagnetic | $\chi_m\gg1$ | Fe, Ni, Co |

### 7.2 Diamagnetism
- Atoms have **no permanent** dipole moment.
- The applied field slightly changes the electrons' orbital motion, inducing dipoles that **oppose** $\vec B_0$ (like Lenz's law).
- $\chi_m<0$, so $B = (1+\chi_m)B_0 < B_0$.
- All materials have this effect, but it's usually swamped by para- or ferromagnetism. A strong enough effect can levitate things (the "flying frog", the Meissner effect in superconductors, $\chi_m = -1$).

### 7.3 Paramagnetism
- Atoms have **permanent** dipole moments (unpaired electrons) that point randomly with no field.
- An applied field partly lines them up **with** $\vec B_0$, so $\chi_m>0$ and $B>B_0$. Thermal motion fights the alignment.
- **Magnetisation** $\vec M$: total dipole moment per unit volume,
$$\vec M = \frac{\sum\vec\mu}{V},\qquad M_{\max} = n\mu\ \ (\text{all dipoles aligned})$$
- **Curie's law** (for weak fields):
$$M = C\frac{B_0}{T}$$
Stronger field or lower temperature means more alignment, up to saturation $M_{\max}$.

### 7.4 Ferromagnetism
- Neighbouring atomic dipoles line up together in **domains** (quantum exchange interaction), so the material can have a permanent magnetisation.
- An applied field makes aligned domains grow and others rotate, giving $\chi_m\gg1$ (e.g. iron ~ $10^3$–$10^4$).
- **Hard** ferromagnets keep their magnetisation when the field is removed (permanent magnets). **Soft** ferromagnets lose it easily (transformer cores).
- Heating above the **Curie temperature** $T_C$ breaks the domains up and the material becomes paramagnetic (iron: 1043 K, nickel: 631 K). Hitting or heating is how you demagnetise a hard ferromagnet.

> [!example] Gauss gun
> A magnet strongly attracts the ball rolling towards it; the impact passes momentum along a chain of balls and the last one flies off much faster: magnetic potential energy becomes kinetic energy.
> > [!question]- Puzzles 4 and 5: diamagnetic and paramagnetic spheres near a bar magnet
> A **diamagnetic** sphere is pushed **away** from the pole (its induced dipole opposes the field and it moves towards weaker field). A **paramagnetic** sphere is pulled **towards** the pole.
> > ---

## Summary
| Situation | Field |
|---|---|
| Long wire, outside | $B = \dfrac{\mu_0 I}{2\pi r}$ |
| Long wire, inside | $B = \dfrac{\mu_0 I r}{2\pi R^2}$ |
| Solenoid | $B = \mu_0 n I$ |
| Toroid | $B = \dfrac{\mu_0 N I}{2\pi r}$ |
| Current sheet | $B = \dfrac{\mu_0 K}{2}$ |
| Force between wires | $\dfrac{F}{L} = \dfrac{\mu_0 I_1 I_2}{2\pi d}$ |
| In a material | $B = (1+\chi_m)B_0$ |

> [!check] Can you…
> - derive the force per unit length between two parallel wires and state when they attract?
> - use Ampère's law for a wire (inside and outside), a solenoid, a toroid and a current sheet?
> - define $\chi _{m}$, $\mu _{r}$ and magnetisation M, and use Curie's law?
> - explain dia-, para- and ferromagnetism at the atomic level, and what the Curie temperature does?

## 🚦 Rate this week
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[EM Specification|E&M specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "EM", "lec": 7})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
