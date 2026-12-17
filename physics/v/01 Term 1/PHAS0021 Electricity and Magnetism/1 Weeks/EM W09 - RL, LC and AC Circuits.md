---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W09"]
module: "EM"
lecture: 9
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W09"]]})
```
> [!tabs]
> **Notes** [[EM W09 Slides|Slides]] [[EM W09 Definitions|Defs]] [[EM W09 Equations|Eqns]] [[EM W09 Derivations|Derivs]] [[EM W09 Flashcards|Cards]] [[EM W09 Questions|Questions]] [[EM W08 - Electromagnetic Induction|◀ W08]] [[EM W10 - RLC Circuits and Maxwell's Equations|W10 ▶]]

# W09 · RL, LC and AC Circuits

> [!lede]
> **Sources:** [[EM Practice W09 - RL, LC and AC Circuits - Solutions.pdf|EM Practice W09 - RL, LC and AC Circuits - Solutions]] · [[EM Practice W09 - RL, LC and AC Circuits - Questions.pdf|EM Practice W09 - RL, LC and AC Circuits - Questions]] · [[EM W09 - RL, LC and AC Circuits.pdf|EM W09 - RL, LC and AC Circuits]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 9, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "EM", "lec": 9, "strip": true, "word": "week"})
```
> [!summary] In one line
> Inductors resist changes in current, so RL circuits rise and fall exponentially with τ = L/R; magnetic fields store energy ½LI² (density B²/2μ₀); an LC circuit sloshes energy between C and L at ω₀ = 1/√(LC); resistance damps it; and in AC circuits capacitors and inductors act like frequency-dependent resistances (reactances).

## 1. RL circuits
- An inductor gives a back EMF −L dI/dt, so the current **can't change instantly**.
- **Switch on** (battery ε, resistor R, inductor L): loop rule ε − IR − L dI/dt = 0 ⇒
$$I(t) = \frac{\varepsilon}{R}\left(1 - e^{-t/\tau_L}\right),\qquad \tau_L = \frac{L}{R}$$
  - At t = $\tau _{L}$, I = 63 % of ε/R; at $2\tau _{L}$, 86 %.
  - At t = 0 the inductor acts like a **break** (open circuit); after a long time like a **plain wire**.
- **Switch off** (battery removed, loop kept): I(t) = $I₀e^{-t/\tau _{L}}$.

## 2. Energy in a magnetic field
- Power into the inductor: εI = LI dI/dt, so the energy stored is
$$U_B = \tfrac12 LI^2$$
- For a solenoid (L = μ₀n²Al, B = μ₀nI): U = (B²/2μ₀) × volume, so the **magnetic energy density** is
$$u_B = \frac{B^2}{2\mu_0}$$
  (compare $u_{E}$ = ½ε₀E²).
- In an RL circuit switching on: battery power εI = I²R (heat) + LI dI/dt (stored in the field).

## 3. LC oscillations
- A charged capacitor connected to an inductor: L d²q/dt² + q/C = 0 — simple harmonic motion.
$$q(t) = Q\cos(\omega_0t + \phi),\qquad \omega_0 = \frac{1}{\sqrt{LC}}$$
- Energy swaps between the capacitor (q²/2C, like spring PE) and the inductor (½LI², like KE); the total Q²/2C stays constant. Maximum current $I_{\text{max}}$ = ω₀Q.
- The analogy: q ↔ x, L ↔ m, 1/C ↔ k.
- Timing (period T): plate A is back to max positive after T; the other plate is max positive after T/2; the current (and B in the inductor) peaks after T/4.
- The capacitor energy ∝ cos², so it peaks twice per cycle.

## 4. Damped RLC oscillations
- Add a resistor: L q̈ + R q̇ + q/C = 0. For small R:
$$q(t) = Qe^{-Rt/2L}\cos(\omega't + \phi),\qquad \omega' = \sqrt{\omega_0^2 - (R/2L)^2}$$
- The amplitude decays exponentially; energy is lost as heat in R.

## 5. AC (forced oscillations)
- Driving EMF ε = $\varepsilon _{m}$ sin $\omega _{d}$t. The current oscillates at $\omega _{d}$.
| Element | Reactance | Phase of current vs voltage |
|---|---|---|
| Resistor | R | In phase |
| Capacitor | $**X_{C}$ = 1/($\omega _{d}$C)** | Current **leads** V by 90° (ICE) |
| Inductor | $**X_{L}$ = $\omega _{d}$L** | Current **lags** V by 90° (ELI) |
- Amplitude: I = V/X for each. Capacitors block low frequencies; inductors block high frequencies.
- **Phasors**: rotating vectors whose projections give the instantaneous values; add them like vectors.

## 6. Transformers
- Two coils on one iron core: the same changing flux links both, so the EMF per turn is the same:
$$\frac{V_s}{V_p} = \frac{N_s}{N_p},\qquad I_pV_p = I_sV_s\ \ (\text{ideal})$$
- Step-up raises V and lowers I. Works only with AC (needs a changing flux).
- Seen from the primary, a load R looks like $R_{\text{eq}}$ = ($N_{p}$/$N_{s}$)²R.

> [!check] Can you…
> - derive I(t) for an RL circuit switching on and off and say what $\tau _{L}$ means?
> - derive U = ½LI² and u = B²/2μ₀?
> - show an LC circuit is SHM and find ω₀, the energy and maximum current?
> - use the damped-charge formula for an RLC circuit?
> - find reactances and phases for R, C and L in an AC circuit?
> - use the transformer equations?

> [!note] Still to come
> No slides for this week yet, so these notes are built from the practice sheet, Homework 4 and the standard course content. Drop the slides into this lecture's Files folder when you get them.

## 🚦 Rate this week
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[EM Specification|E&M specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "EM", "lec": 9})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
