---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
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
> [[EM W09 - RL, LC and AC Circuits|Notes]] [[EM W09 Slides|Slides]] [[EM W09 Definitions|Defs]] [[EM W09 Equations|Eqns]] [[EM W09 Derivations|Derivs]] [[EM W09 Flashcards|Cards]] **Questions** [[EM W08 Questions|◀ W08]] [[EM W10 Questions|W10 ▶]]

# W09 · Questions

> [!lede]
> 21 exam-style questions and 10 true/false checks for RL, LC and AC Circuits. Practise them interactively in the [[EM Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 9, "page": "qs"})
```
> [!question] Q1 · 2 marks · EM Practice W09 Q1
> The current in an RL circuit reaches one-third of its final value in 5.00 s. Find the time constant.
>
> > [!success]- Mark scheme
> > 1/3 = 1 − $e^{-t/\tau }$ ⇒ $e^{-5/\tau }$ = 2/3 [1]; τ = 5/ln 1.5 = 12.3 s [1].

> [!question] Q2 · 2 marks · EM Practice W09 Q2
> When the battery is removed, the current in an RL circuit falls from 1.0 A to 10 mA in 1 s. L = 10 H; find R.
>
> > [!success]- Mark scheme
> > 0.01 = $e^{-Rt/L}$ [1] ⇒ R = (L/t) ln 100 = 46 Ω [1].

> [!question] Q3 · 4 marks · EM Practice W09 Q3
> A coil in series with 10.0 kΩ across 50.0 V reaches 2.00 mA after 5.00 ms. Find its inductance and the energy stored then.
>
> > [!success]- Mark scheme
> > $I_{\text{max}}$ = 5.00 mA; 2/5 = 1 − $e^{-t/\tau }$ ⇒ t/τ = ln(1/0.6) = 0.511 [1], τ = 9.79 ms [1]. L = τR = 97.9 H [1]. U = ½LI² = 1.96 × 10⁻⁴ J [1].

> [!question] Q4 · 4 marks · EM Practice W09 Q4
> A 2.0 H, 10 Ω coil is suddenly connected to 100 V. At t = 0.10 s, find the rate of energy storage in the field, the heating rate and the power from the battery.
>
> > [!success]- Mark scheme
> > τ = 0.20 s; I = 10(1 − $e^{-0.5}$) = 3.93 A; dI/dt = (ε/L)$e^{-0.5}$ = 30.3 A s⁻¹ [1]. (a) LI dI/dt = 239 W [1]. (b) I²R = 155 W [1]. (c) εI = 393 W (= a + b) [1].

> [!question] Q5 · 2 marks · EM Practice W09 Q5
> A loop of radius 50 mm carries 100 A. Find B and the energy density at its centre.
>
> > [!success]- Mark scheme
> > B = μ₀I/2R = 1.26 mT [1]. u = B²/2μ₀ = 0.63 J m⁻³ [1].

> [!question] Q6 · 3 marks · EM Practice W09 Q6
> A solenoid 85.0 cm long, area 17.0 cm², 950 turns, carries 6.60 A. Find the energy density inside and the total energy stored.
>
> > [!success]- Mark scheme
> > B = μ₀nI = 4π × 10⁻⁷ × (950/0.85) × 6.6 = 9.27 mT [1]. u = B²/2μ₀ = 34.2 J m⁻³ [1]. U = u × Al = 34.2 × 1.445 × 10⁻³ = 0.049 J [1].

> [!question] Q7 · 3 marks · EM Practice W09 Q7
> An LC circuit has L = 75.0 mH and C = 3.60 μF, with maximum charge 2.90 μC. Find the total energy and the maximum current.
>
> > [!success]- Mark scheme
> > U = Q²/2C = (2.9 × 10⁻⁶)²/(7.2 × 10⁻⁶) = 1.17 μJ [1]. $I_{\text{max}}$ = Q/√(LC) [1] = 2.9 × 10⁻⁶/5.20 × 10⁻⁴ = 5.58 mA [1].

> [!question] Q8 · 3 marks · EM Practice W09 Q8
> An LC circuit oscillates at 200 kHz; at t = 0 plate A has maximum positive charge. When (earliest) does (a) plate A next have max positive charge, (b) the other plate have max positive charge, (c) the inductor have max field?
>
> > [!success]- Mark scheme
> > T = 5.00 μs. (a) T = 5.00 μs [1]. (b) T/2 = 2.50 μs [1]. (c) T/4 = 1.25 μs [1].

> [!question] Q9 · 3 marks · EM Practice W09 Q9
> An RLC loop has R = 7.20 Ω, L = 12.0 H, C = 3.20 μF; initially q = 6.20 μC and I = 0. Find the charge amplitude after 5, 10 and 100 cycles.
>
> > [!success]- Mark scheme
> > T ≈ 2π√(LC) = 38.9 ms; decay factor $e^{-Rt/2L}$ with R/2L = 0.30 s⁻¹ [1]. N = 5: 6.$2e^{-0.058}$ = 5.85 μC [1]. N = 10: 5.52 μC [1]. N = 100: 6.$2e^{-1.17}$ = 1.93 μC.

> [!question] Q10 · 3 marks · EM Practice W09 Q10
> What series R makes the charge amplitude of an RLC circuit (L = 220 mH, C = 12.0 μF) fall to 99.0 % in 50.0 cycles?
>
> > [!success]- Mark scheme
> > T = 2π√(LC) = 10.2 ms, so t = 0.510 s [1]. 0.99 = $e^{-Rt/2L}$ [1] ⇒ R = 2L ln(1/0.99)/t = 8.7 mΩ [1].

> [!question] Q11 · 2 marks · EM Practice W09 Q11
> A 1.50 μF capacitor is across an AC generator with $\varepsilon _{m}$ = 30.0 V. Find the current amplitude at 1.00 kHz and 8.00 kHz.
>
> > [!success]- Mark scheme
> > $X_{C}$ = 1/(2πfC): 106 Ω and 13.3 Ω [1]; I = 0.283 A and 2.26 A [1].

> [!question] Q12 · 2 marks · EM Practice W09 Q12
> A 50.0 mH inductor is across an AC generator with $\varepsilon _{m}$ = 30.0 V. Find the current amplitude at 1.00 kHz and 8.00 kHz.
>
> > [!success]- Mark scheme
> > $X_{L}$ = 2πfL: 314 Ω and 2.51 kΩ [1]; I = 95.5 mA and 11.9 mA [1].

> [!question] Q13 · 3 marks · EM Practice W09 Q14
> A transformer has 500 primary and 10 secondary turns, $V_{p}$ = 120 V rms. Find the open-circuit $V_{s}$, and the secondary and primary currents with a 15 Ω load.
>
> > [!success]- Mark scheme
> > $V_{s}$ = 120 × 10/500 = 2.4 V [1]. $I_{s}$ = 2.4/15 = 0.16 A [1]. $I_{p}$ = $I_{s}$ $N_{s}$/$N_{p}$ = 3.2 mA [1].

> [!question] Q14 · 4 marks · EM Homework 4 Q2
> An RL circuit has R = 500 Ω, L = 15 mH and ε = 9 V. Find τ, $I_{\text{max}}$ and the current at t = τ and 2τ.
>
> > [!success]- Mark scheme
> > τ = L/R = 30 μs [1]. $I_{\text{max}}$ = 18 mA [1]. t = τ: 11.4 mA [1]. t = 2τ: 15.6 mA [1].

> [!question] Q15 · 4 marks · EM Homework 4 Q3
> A 9 pF capacitor charged to 12 V discharges through a 2.81 mH inductor. Find Q₀, the initial energy, the oscillation frequency and how often the capacitor's energy repeats.
>
> > [!success]- Mark scheme
> > Q₀ = CV = 1.08 × 10⁻¹⁰ C [1]; U₀ = ½CV² = 6.48 × 10⁻¹⁰ J [1]. f₀ = 1/(2π√(LC)) = 1.0 MHz [1]. $U_{C}$ ∝ cos², so it repeats every 1/(2f₀) = 0.5 μs [1].

> [!question] Q16 · 4 marks
> Derive the current in an RL circuit after the switch is closed and state its value after one time constant.
>
> > [!success]- Mark scheme
> > Loop rule ε − IR − L dI/dt = 0 [1]. Separate variables [1] and integrate with I(0) = 0: I = (ε/R)(1 − $e^{-Rt/L}$) [1]. At t = L/R, I = 0.63 ε/R [1].

> [!question] Q17 · 4 marks
> Show that an LC circuit oscillates harmonically and find its angular frequency and maximum current.
>
> > [!success]- Mark scheme
> > Loop rule: L dI/dt + q/C = 0 with I = dq/dt [1], so q̈ = −q/LC: SHM [1] with ω₀ = 1/√(LC) [1]. Energy conservation: Q²/2C = ½$LI_{\text{max}}$², so $I_{\text{max}}$ = ω₀Q [1].

> [!question] Q18 · 3 marks
> Why does an inductor act like an open circuit when a switch is first closed and like a wire much later?
>
> > [!success]- Mark scheme
> > The back EMF −L dI/dt opposes any change in current [1], so at t = 0 the current can't jump and stays zero, as if the circuit were broken [1]. Once the current is steady, dI/dt = 0, there's no back EMF, and the ideal inductor is just a wire [1].

> [!question] Q19 · 7 marks · EM Exam 2022-23 Q3
> A resistor R and inductor L are in series with V(t) = V₀ sin ωt. (a) Sketch the circuit. (b) Write the differential equation. (c) Write the impedance. (d) Draw the phasors for I, $V_{R}$ and $V_{L}$.
>
> > [!success]- Mark scheme
> > (a) Source, R and L in one loop [1]. (b) V(t) = RI + L dI/dt [2]. (c) Z = R + jωL, so |Z| = √(R² + ω²L²) [2]. (d) Same I through both; $V_{R}$ along I, $V_{L}$ 90° ahead of I (I lags $V_{L}$ by π/2) [2].

> [!question] Q20 · 10 marks · EM Exam 2020-21 Q3a
> A current ramps linearly from I₀ to 2I₀ over each period T, then drops back (sawtooth). (i) Write I(t) over one cycle. (ii) Find the average power in R. (iii) Hence find $I_{\text{rms}}$.
>
> > [!success]- Mark scheme
> > (i) I = I₀t/T + I₀ [2]. (ii) P̄ = (R/T) $\int ₀^{T}$ I₀²(1 + t/T)² dt = I₀²R × (1/3)(2³ − 1) = 7I₀²R/3 [5]. (iii) $I_{\text{rms}}$²R = P̄, so $I_{\text{rms}}$ = I₀√(7/3) [3].

> [!question] Q21 · 8 marks · EM Homework 5 Q1
> Show that for an ideal transformer $E_{s}$ = ($N_{s}$/$N_{p}$)$E_{p}$. A generator gives $I_{\text{rms}}$ = 10 A at $V_{\text{rms}}$ = 400 V. Find the power generated, and the power lost in a 30 Ω line and its fraction. The voltage is stepped up (no losses) to 4.5 kV: find the new current, the power lost in the same line and its fraction.
>
> > [!success]- Mark scheme
> > The same changing flux $d\Phi _{B}$/dt links every turn of both coils: $E_{p}$ = −$N_{p}$ $d\Phi _{B}$/dt and $E_{s}$ = −$N_{s}$ $d\Phi _{B}$/dt [1]; dividing, $E_{s}$ = ($N_{s}$/$N_{p}$)$E_{p}$ [1]. P = $I_{\text{rms}}$ $V_{\text{rms}}$ = 10 × 400 = 4 kW [1]. $P_{l}$ost = I²R = 10² × 30 = 3 kW, i.e. 75 % [1]. Power is conserved: I₂ = 4000/4500 = 0.89 A [2]. $P_{l}$ost = 0.89² × 30 ≈ 24 W, about 0.6 % [2]. That's why power is transmitted at high voltage.

## True or false?
- An inductor opposes changes in current. → **True**. Back EMF −L dI/dt.
- The RL time constant is RC. → **False**. It is L/R.
- Magnetic energy density is B²/2μ₀. → **True**. Compare ½ε₀E².
- An ideal LC circuit's oscillations die away. → **False**. Without R the energy just swaps between C and L.
- In a capacitor the current leads the voltage by 90°. → **True**. ICE.
- In an inductor the current leads the voltage. → **False**. It lags by 90° (ELI).
- Capacitive reactance falls as frequency rises. → **True**. $X_{C}$ = 1/ωC.
- Transformers only work with AC. → **True**. They need a changing flux.
- A step-up transformer increases both voltage and current. → **False**. Power is conserved, so the current falls.
- In an LC circuit the capacitor's energy oscillates at twice the charge frequency. → **True**. It goes as cos².

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
