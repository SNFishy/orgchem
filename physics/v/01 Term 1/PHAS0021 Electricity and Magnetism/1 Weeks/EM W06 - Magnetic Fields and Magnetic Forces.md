---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W06"]
module: "EM"
lecture: 6
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W06"]]})
```
> [!tabs]
> **Notes** [[EM W06 Slides|Slides]] [[EM W06 Definitions|Defs]] [[EM W06 Equations|Eqns]] [[EM W06 Derivations|Derivs]] [[EM W06 Flashcards|Cards]] [[EM W06 Questions|Questions]] [[EM W05 - Dielectrics, Current, Resistance and Circuits|◀ W05]] [[EM W07 - Magnetic Fields due to Currents and Magnetism in Matter|W07 ▶]]

# W06 · Magnetic Fields and Magnetic Forces

> [!lede]
> **Sources:** [[EM Summary Checklist Week 6 (original).xlsx|EM Summary Checklist Week 6 (original)]] · [[EM Practice W06 - Magnetic Fields - Solutions.pdf|EM Practice W06 - Magnetic Fields - Solutions]] · [[EM Practice W06 - Magnetic Fields - Questions.pdf|EM Practice W06 - Magnetic Fields - Questions]] · [[EM W06 - Magnetostatics.pdf|EM W06 - Magnetostatics]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 6, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "EM", "lec": 6, "strip": true, "word": "week"})
```
> [!summary] In one line
> Moving charges make magnetic fields and feel a sideways force F = qv × B that bends them into circles and spirals; crossed E and B fields select speeds, weigh ions and measure B (Hall effect); currents feel F = IL × B, loops feel a torque like a dipole, and the Biot–Savart law builds B from little current elements.

## 1. Magnetic field B
- Caused by **moving charges**: currents in wires, electrons orbiting in atoms, and electron **spin**.
- Unit: **tesla**, T = N A⁻¹ m⁻¹. Earth ~0.5 × 10⁻⁴ T; fridge/bar magnet ~10⁻² T; lab superconducting magnet ~10 T.
- Differences from E:
  - Stationary charges don't make (or feel) magnetic fields.
  - The force is **not along the field lines** but perpendicular to them.
  - **No magnetic monopoles**: field lines are continuous closed loops (N → S outside a magnet).
- Field lines: tangent gives B's direction, density gives its size, they never cross. "Magnetostatics" = steady currents.

## 2. Force on a moving charge
$$\mathbf{F}_B = q\mathbf{v}\times\mathbf{B},\qquad |F| = |q|vB\sin\theta$$
- **Right-hand rule**: first finger v, second finger B, thumb F. **Flip it for a negative charge.**
- Always perpendicular to v, so it **changes direction, not speed**: it does **no work**.
- Zero if v is parallel to B.

## 3. Circular and helical motion
- v ⟂ B: magnetic force provides the centripetal force: qvB = mv²/r ⇒
$$r = \frac{mv}{|q|B},\qquad T = \frac{2\pi m}{|q|B},\qquad \omega = \frac{|q|B}{m}$$
- **Cyclotron frequency** ω = qB/m and the period **don't depend on speed** (faster particles move in bigger circles).
- Same speed, same B: the heavier particle (proton) makes the bigger circle; the electron the smaller.
- v at an angle: split into v⊥ (circles) and v∥ (unchanged drift along B) ⇒ a **helix**. Charged particles spiral along field lines.
- **Aurora**: solar wind particles spiral along Earth's field lines into the polar regions, hit atmospheric atoms, excite them, and the atoms emit light as they relax.

## 4. The Lorentz force and crossed fields
$$\mathbf{F} = q(\mathbf{E} + \mathbf{v}\times\mathbf{B})$$
- **Velocity selector**: E ⟂ B so the electric and magnetic forces oppose. Only particles with **qE = qvB**, i.e. **v = E/B**, go straight through. Choose v by setting E or B.
- **Mass spectrometer**: velocity selector, then a region of field B₀ only: r = mv/(qB₀) with v = E/B ⇒
$$\frac{q}{m} = \frac{E}{rBB_0}$$
- **Hall effect**: current in a conductor in a field B: carriers are pushed to one side, building up a transverse field $E_{H}$ until $**qE_{H}$ = $qv_{d}$B**. With I = $nqv_{d}$(td) (t thickness, d width):
$$V_H = E_Hd = \frac{IB}{nqt} = R_H\frac{IB}{t},\qquad R_H = \frac{1}{nq}$$
  - Measure $V_{H}$ to find B (Hall probes; ATLAS at CERN uses 1730 Hall sensors). The **sign** of $V_{H}$ tells you the sign of the carriers; semiconductors (small n) give much bigger Hall voltages.

## 5. Force on a current-carrying wire
- One carrier: q $v_{d}$ × B. A straight segment of length L holds nAL carriers, and I = $nqv_{d}$A:
$$\mathbf{F} = I\mathbf{L}\times\mathbf{B}$$
- Any shape: **dF = I ds × B**, F = I∫ds × B. For a **closed loop in uniform B, F = 0**.
- Experiments: F ∝ I, ∝ L, ∝ B, ∝ sin θ.

## 6. Torque on a current loop: the magnetic dipole
- Rectangle a × b with normal at angle θ to B: forces on the a-sides are IaB, each with lever arm (b/2) sin θ ⇒
$$\tau = IAB\sin\theta,\qquad \boldsymbol\tau = \mathbf{m}\times\mathbf{B}$$
- **Magnetic dipole moment m = IA n̂** (right-hand grip: fingers along I, thumb gives n̂). For N turns, m = NIA.
- Energy: τ = −dU/dθ ⇒ **U = −m·B** (U = 0 at θ = 90°). Lowest energy when m is aligned with B. This is how a **motor** works (with a commutator flipping the current each half turn).
| Electric | Magnetic |
|---|---|
| τ = p × E | τ = m × B |
| U = −p·E | U = −m·B |

## 7. Biot–Savart law
$$d\mathbf{B} = \frac{\mu_0}{4\pi}\frac{I\,d\mathbf{s}\times\hat{\mathbf{r}}}{r^2}$$
- μ₀ = 4π × 10⁻⁷ H m⁻¹ (T m A⁻¹): the **permeability of free space**. Don't confuse with ε₀.
- **Long straight wire** (distance a): from the integral with x = −a/tan θ, dx = a dθ/sin²θ:
$$B = \frac{\mu_0 I}{4\pi a}(\cos\theta_1 - \cos\theta_2) \xrightarrow{\text{infinite}} \frac{\mu_0 I}{2\pi a}$$
  Field lines are circles round the wire (right-hand grip: thumb along I, fingers curl with B). I = 2 A, a = 1 m gives ~4 × 10⁻⁷ T.
- **Circular loop** (radius R), on axis at distance x: perpendicular components cancel, axial ones add:
$$B_x = \frac{\mu_0 IR^2}{2(x^2+R^2)^{3/2}}$$
  - Centre (x = 0): **B = μ₀I/2R**.
  - Far away (x ≫ R): B ≈ μ₀IR²/2x³ = (μ₀/4π)(2m/x³): a **magnetic dipole field**, same form as the electric dipole.
  - Pairs of coils: Helmholtz (uniform field), anti-Helmholtz (zero at centre, used in magneto-optical traps).

> [!check] Can you…
> - use F = qv × B and the right-hand rule (with the sign of q)?
> - derive r, T and ω for circular motion and explain helical motion and aurorae?
> - explain the velocity selector, mass spectrometer and Hall effect, and derive $V_{H}$?
> - derive F = IL × B and the torque τ = m × B on a loop, and U = −m·B?
> - use Biot–Savart for a long wire and a loop, including the limits?

## 🚦 Rate this week
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[EM Specification|E&M specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "EM", "lec": 6})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
