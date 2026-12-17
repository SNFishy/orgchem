---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W05"]
module: "EM"
lecture: 5
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W05"]]})
```
> [!tabs]
> **Notes** [[EM W05 Slides|Slides]] [[EM W05 Definitions|Defs]] [[EM W05 Equations|Eqns]] [[EM W05 Derivations|Derivs]] [[EM W05 Flashcards|Cards]] [[EM W05 Questions|Questions]] [[EM W04 - Capacitors|◀ W04]] [[EM W06 - Magnetic Fields and Magnetic Forces|W06 ▶]]

# W05 · Dielectrics, Current, Resistance and Circuits

> [!lede]
> **Sources:** [[EM Summary Checklist Week 5 (original).xlsx|EM Summary Checklist Week 5 (original)]] · [[EM Practice W05 - Current, Resistance and Circuits - Solutions.pdf|EM Practice W05 - Current, Resistance and Circuits - Solutions]] · [[EM Practice W05 - Current, Resistance and Circuits - Questions.pdf|EM Practice W05 - Current, Resistance and Circuits - Questions]] · [[EM W05 - Dielectrics, Polarisation and Circuits.pdf|EM W05 - Dielectrics, Polarisation and Circuits]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 5, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "EM", "lec": 5, "strip": true, "word": "week"})
```
> [!summary] In one line
> Insulators (dielectrics) polarise and partly cancel a field, so a dielectric multiplies capacitance by $\varepsilon _{r}$; current is moving charge (I = $nAv_{d}$q), resistance turns it into heat (V = IR, P = IV), batteries pump charge with an emf, Kirchhoff's rules solve circuits, and a capacitor charges through a resistor exponentially with time constant RC.

## 1. Polar and non-polar molecules
- **Polar** molecules have a **permanent dipole** (e.g. H₂O, HF: one atom is more electronegative and pulls electrons).
- **Non-polar**: symmetric molecules (H₂, N₂, O₂) or single atoms (He, Ne, Ar).
- In a field, non-polar molecules get an **induced dipole** (electrons shift); polar molecules also **rotate** to line up.

## 2. Polarisation and permittivity
- **Polarisation P** = dipole moment per unit volume.
- For a linear, isotropic material in a weak field: **P = χε₀E**, where **χ** is the **electric susceptibility** (how easily it polarises).
- The induced dipoles make their own field **opposite** to the applied one, so inside: $E_{\text{tot}}$ = E₀ + $E_{\text{induced}}$ < E₀. (A metal cancels the field completely; a dielectric only partly.)
- **Permittivity ε = $\varepsilon _{r}$ε₀**, with **relative permittivity $\varepsilon _{r}$ = 1 + χ**. Vacuum 1, paper ~4, methanol ~30, water/acid ~80. Inside a dielectric, Coulomb's law uses ε: forces and fields are reduced by $\varepsilon _{r}$.

## 3. Dipole in a field (recap)
- **τ = p × E**, |τ| = pE sin θ; **U = −p·E**.
- θ = 0: τ = 0, U = −pE (least energy, stable). θ = 90°: τ maximum, U = 0. θ = 180°: τ = 0, U = +pE (most energy, unstable).

## 4. Dielectrics in capacitors
- A dielectric (insulator: no free charges) between the plates polarises and **reduces the field** between them.
- $**C_{\text{dielectric}}$ = $\varepsilon _{r}$C₀**, and the energy density becomes u = ½$\varepsilon _{r}$ε₀E².
- **Battery removed first** (Q fixed): ΔV and E **drop** by $\varepsilon _{r}$; C rises.
- **Battery connected** (ΔV fixed): the plates take on **more charge** (×$\varepsilon _{r}$); C rises.
- Why C increases: the dielectric cancels part of the field, so there's less ΔV for the same Q; the plates can hold more charge before reaching the original ΔV.

## 5. Current
- A circuit with current is in a **steady state**, not electrostatic equilibrium (E ≠ 0 inside the wires).
- **I = dq/dt** (A = C s⁻¹). Conventional current flows the way + charges would; electrons drift the opposite way.
- **Drift velocity**: carriers accelerate between collisions, drifting slowly at $v_{d}$. In time Δt, charge passing = $nAv_{d}$Δt q, so **I = $nAv_{d}$q**.
- **Current density J** (vector, A m⁻²): current per unit perpendicular area, **J = $nqv_{d}$**, in the direction of + charge flow. I = ∫J·da.
- Charge conservation: **∇·J = −∂ρ/∂t** (continuity equation); for steady currents ∇·J = 0.
- **The current is the same everywhere in a series loop**: if charge isn't piling up anywhere, the same charge must pass each point per second (marbles in a tube go faster through narrow parts). I, J and E all point the same way; electrons go the other way.

## 6. Resistance and Ohm's law
- **V = IR**. Ohmic materials have constant R (may depend on temperature). **Conductance G = 1/R**.
- Electrons collide inelastically in a resistor, losing energy as heat, so potential drops across it.
- **Resistivity ρ** (Ω m, property of the material) and **conductivity σ = 1/ρ**:
$$R = \rho\frac{L}{A}$$
  Longer = more material in series (R ∝ L); thicker = more in parallel (R ∝ 1/A).
- Microscopic Ohm's law: **J = σE** (E = ρJ).
- **Series**: R = R₁ + R₂ + … (same I). **Parallel**: 1/R = 1/R₁ + 1/R₂ + … (same V). The opposite way round from capacitors. Simplify complicated networks step by step.

## 7. Power
$$P = IV = I^2R = \frac{V^2}{R}$$
- A 100 W appliance turns 100 J of electrical energy into heat/light/sound each second.
- **AC vs DC**: AC is cheap to step up and down with transformers; high voltage means lower current for the same power, so lower I²R losses in transmission (UK grid 400, 275, 132 kV; homes 230 V). DC is used for electronics (chargers rectify) and long undersea links.
- **Plug socket**: body resistance ~100 kΩ (dry) gives I = 230/10⁵ = 2.3 mA (a tingle), but wet hands with good contact can drop it to ~1 kΩ, giving 230 mA: potentially fatal (> ~100 mA across the heart).

## 8. EMF and Kirchhoff's rules
- **EMF ε**: the work done per unit charge by a source (battery, dynamo, solar cell) moving charge against the field inside it. It is **not a force**; units volts.
- Real batteries have **internal resistance r**: terminal voltage V = ε − Ir (discharging) or ε + Ir (charging).
- Energy: ε dq = I²R dt ⇒ **ε = IR**: chemical energy per charge gained = thermal energy per charge lost.
- **Loop rule** (energy conservation): ΣΔV = 0 around any closed loop. Across a resistor in the direction of I: −IR; across a battery from − to +: +ε.
- **Junction rule** (charge conservation): $\Sigma I_{\text{in}}$ = $\Sigma I_{\text{out}}$ at any junction.

## 9. RC circuits: charging a capacitor
- Loop rule: ε = IR + q/C, with I = dq/dt:
$$R\frac{dq}{dt} + \frac{q}{C} = \varepsilon$$
- Solution: **q(t) = Cε(1 − $e^{-t/RC}$)**, **I(t) = (ε/R)$e^{-t/RC}$**.
- **Time constant τ = RC** (Ω F = s). At t = RC the current has fallen to e⁻¹ = 0.368 of its start value and q has reached 63 %.
- Discharging: q = $Q₀e^{-t/RC}$.

> [!check] Can you…
> - explain polar vs non-polar and induced vs permanent dipoles?
> - define P, χ, $\varepsilon _{r}$ and explain why a dielectric increases C?
> - derive I = $nAv_{d}$q and J = $nqv_{d}$?
> - explain why the current is the same all round a series circuit?
> - use R = ρL/A, J = σE, P = I²R?
> - apply Kirchhoff's loop and junction rules?
> - derive q(t) and I(t) for a charging RC circuit?

## 🚦 Rate this week
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[EM Specification|E&M specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "EM", "lec": 5})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
