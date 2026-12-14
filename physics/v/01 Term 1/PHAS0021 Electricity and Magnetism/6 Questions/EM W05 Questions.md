---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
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
> [[EM W05 - Dielectrics, Current, Resistance and Circuits|Notes]] [[EM W05 Slides|Slides]] [[EM W05 Definitions|Defs]] [[EM W05 Equations|Eqns]] [[EM W05 Derivations|Derivs]] [[EM W05 Flashcards|Cards]] **Questions** [[EM W04 Questions|◀ W04]] [[EM W06 Questions|W06 ▶]]

# W05 · Questions

> [!lede]
> 22 exam-style questions and 12 true/false checks for Dielectrics, Current, Resistance and Circuits. Practise them interactively in the [[EM Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 5, "page": "qs"})
```
> [!question] Q1 · 2 marks · EM Practice W05 Q1
> A 5.0 A current flows for 4.0 min. How many coulombs and electrons pass a cross-section?
>
> > [!success]- Mark scheme
> > q = It = 5 × 240 = 1.2 × 10³ C [1]; n = q/e = 7.5 × 10²¹ electrons [1].

> [!question] Q2 · 3 marks · EM Practice W05 Q2
> A conducting sphere of radius 10 cm has 1.0000020 A flowing in and 1.0000000 A flowing out. How long until its potential rises by 1000 V?
>
> > [!success]- Mark scheme
> > Charge needed: q = 4πε₀RV = 0.1 × 1000/8.99 × 10⁹ = 1.11 × 10⁻⁸ C [1]. Net current 2.0 × 10⁻⁶ A [1]. t = 5.6 × 10⁻³ s [1].

> [!question] Q3 · 3 marks · EM Practice W05 Q4
> A beam has 2.0 × 10⁸ doubly charged positive ions per cm³, moving north at 1.0 × 10⁵ m s⁻¹. Find J. What else do you need to find the current?
>
> > [!success]- Mark scheme
> > n = 2.0 × 10¹⁴ m⁻³, q = 2e [1]. J = nqv = 2 × 10¹⁴ × 3.2 × 10⁻¹⁹ × 10⁵ = 6.4 A m⁻², northwards [1]. Need the beam's cross-sectional area [1].

> [!question] Q4 · 1 mark · EM Practice W05 Q5
> 50 mA near the heart can kill. With a hand-to-hand resistance of 2000 Ω, what voltage might be fatal?
>
> > [!success]- Mark scheme
> > V = IR = 0.050 × 2000 = 100 V [1].

> [!question] Q5 · 3 marks · EM Practice W05 Q6
> A coil has 250 turns of copper wire (diameter 1.3 mm, ρ = 1.69 × 10⁻⁸ Ω m) on a cylinder of radius 12 cm. Find its resistance.
>
> > [!success]- Mark scheme
> > L = 250 × 2π × 0.12 = 188 m [1]; A = π(0.65 × 10⁻³)² = 1.33 × 10⁻⁶ m² [1]; R = ρL/A = 2.4 Ω [1].

> [!question] Q6 · 2 marks · EM Practice W05 Q9
> A hot-dog cooker uses 120 V and 10.0 A; one hot dog needs 60.0 kJ. How long to cook three at the same power?
>
> > [!success]- Mark scheme
> > P = IV = 1200 W [1]; t = 180 kJ/1200 W = 150 s [1].

> [!question] Q7 · 2 marks · EM Practice W05 Q10
> A 120 V heater has a hot resistance of 14 Ω. Find the power and the cost of 5.0 h at 5 cents per kW h.
>
> > [!success]- Mark scheme
> > P = V²/R = 1.0 kW [1]; energy 5.1 kW h costs ≈ 26 cents [1].

> [!question] Q8 · 5 marks · EM Practice W05 Q11
> Two ideal batteries, 12 V and 6.0 V, are connected in one loop with opposing polarity and resistors of 4.0 Ω and 8.0 Ω in series. Find the current, the power in each resistor and each battery, and which battery supplies energy.
>
> > [!success]- Mark scheme
> > Loop rule: 12 − 6 = I(4 + 8), I = 0.50 A [1]. P₁ = I²R = 1.0 W, P₂ = 2.0 W [1]. Battery 1: εI = 6.0 W [1]; battery 2: 3.0 W [1]. Battery 1 supplies energy; battery 2 absorbs it (being charged) [1].

> [!question] Q9 · 5 marks · EM Practice W05 Q13
> A 12 V car battery with internal resistance 0.040 Ω is charged at 50 A. Find the terminal voltage, power lost inside and rate of conversion to chemical energy. Repeat for supplying 50 A to a starter motor.
>
> > [!success]- Mark scheme
> > Charging: V = ε + Ir = 14 V [1]; $P_{r}$ = I²r = 100 W [1]; $P_{\text{emf}}$ = εI = 600 W [1]. Discharging: V = ε − Ir = 10 V [1]; $P_{r}$ = 100 W [1].

> [!question] Q10 · 3 marks
> A 2.0 μF capacitor charges through a 50 kΩ resistor from a 9.0 V battery. Find the time constant, the initial current and the charge after 0.10 s.
>
> > [!success]- Mark scheme
> > τ = RC = 0.10 s [1]. I₀ = ε/R = 1.8 × 10⁻⁴ A [1]. q = Cε(1 − e⁻¹) = 18 μC × 0.632 = 11.4 μC [1].

> [!question] Q11 · 5 marks
> Derive the charge on a capacitor charging through a resistor from a battery of emf ε, and show the current falls to 37 % of its initial value after one time constant.
>
> > [!success]- Mark scheme
> > Loop rule: ε = IR + q/C with I = dq/dt [1]. Separate variables and integrate with q(0) = 0 [1]: q = Cε(1 − $e^{-t/RC}$) [1]. I = dq/dt = (ε/R)$e^{-t/RC}$ [1]; at t = RC, I/I₀ = e⁻¹ = 0.368 [1].

> [!question] Q12 · 4 marks
> Explain why inserting a dielectric into a capacitor increases its capacitance. What happens to Q and V if the battery is (a) disconnected, (b) connected?
>
> > [!success]- Mark scheme
> > The dielectric's induced (and aligned permanent) dipoles produce a field opposing the applied field, partly cancelling it [1]; less field means less ΔV for the same Q, so C = Q/ΔV rises by $\varepsilon _{r}$ [1]. (a) Q fixed: ΔV falls by $\varepsilon _{r}$ [1]. (b) ΔV fixed: Q rises by $\varepsilon _{r}$ [1].

> [!question] Q13 · 3 marks
> Why is the current the same at every point in a series circuit even when there are resistors?
>
> > [!success]- Mark scheme
> > In a steady state charge doesn't pile up anywhere [1], so by charge conservation the same charge must pass every cross-section per second [1]; the field adjusts (stronger in resistors) so carriers move through them at the same rate [1].

> [!question] Q14 · 3 marks
> Why is electricity transmitted at very high voltage and as AC?
>
> > [!success]- Mark scheme
> > For a given power P = IV, higher V means lower I [1], so the I²R losses in the lines are much smaller [1]. AC is easy and cheap to step up and down using transformers [1].

> [!question] Q15 · 2 marks
> State Kirchhoff's two rules and the conservation law behind each.
>
> > [!success]- Mark scheme
> > Loop rule: the sum of potential changes round any closed loop is zero (energy conservation) [1]. Junction rule: current in = current out at any junction (charge conservation) [1].

> [!question] Q16 · 4 marks · EM PST2 Q4
> A copper wire 5 m long with radius 1 mm carries 2 A. How long does a conduction electron take on average to travel its length? (density 8.9 × 10³ kg m⁻³, atomic mass 63.6 u, one free electron per atom)
>
> > [!success]- Mark scheme
> > n = 8900/(63.6 × 1.67 × 10⁻²⁷) = 8.4 × 10²⁸ m⁻³ [1]. A = π(10⁻³)² = 3.14 × 10⁻⁶ m² [1]. $v_{d}$ = I/(neA) = 2/(8.4 × 10²⁸ × 1.6 × 10⁻¹⁹ × 3.14 × 10⁻⁶) = 4.7 × 10⁻⁵ m s⁻¹ [1]. t = L/$v_{d}$ = 1.05 × 10⁵ s ≈ 29 hours [1].

> [!question] Q17 · 8 marks · EM Exam 2024-25 Q2
> (a) Explain drift velocity in relation to the velocities of individual charges. (b) State the expression for current density J. (c) How is I found from J? Define all terms.
>
> > [!success]- Mark scheme
> > (a) Individual charges move fast and randomly, colliding constantly; the drift velocity $v_{d}$ is their small average velocity along the field, much smaller than their instantaneous speeds [3]. (b) J = $nqv_{d}$, with n the number density of carriers of charge q [2]. (c) I = ∫ J · dA over the cross-section, where dA is a surface element; J is current per unit area [3].

> [!question] Q18 · 8 marks · EM Exam 2023-24 Q3
> A parallel-plate capacitor has A = 100 cm², d = 1 cm and plate charge 10⁻⁹ C. (a) A dielectric with $\varepsilon _{r}$ = 3 fills it: find C and E. (b) The same slab fills only half the area: find C and E.
>
> > [!success]- Mark scheme
> > C₀ = ε₀A/d = 8.85 × 10⁻¹² F [1]. (a) C = $\varepsilon _{r}$C₀ = 2.65 × 10⁻¹¹ F [2]; E = Q/($\varepsilon _{r}$ε₀A) = 3.77 × 10³ V m⁻¹ [2]. (b) Two halves in parallel: C = (ε₀A/2d)(1 + 3) = 1.77 × 10⁻¹¹ F [2]; V = Q/C = 56.5 V, E = V/d = 5.65 × 10³ V m⁻¹ [1].

> [!question] Q19 · 12 marks · EM Exam 2022-23 Q7c
> (Needs the circuit figure, see the 2022-23 paper PDF.) For the four-resistor, three-battery circuit, find each current, the total power supplied and the total power dissipated.
>
> > [!success]- Mark scheme
> > Use Kirchhoff's junction and loop rules. Official answers: I₁ = 2 A, I₂ = −1 A, I₃ = 1 A [6]. Battery powers 16 W, 8 W and −4 W (one is being charged), total 20 W [3]. Resistor powers 4, 8, 2 and 6 W, total 20 W, matching as energy is conserved [3].

> [!question] Q20 · 20 marks · EM Exam 2021-22 Q1
> (Needs the figures, see the 2021-22 paper PDF.) (a) Find the total resistance of two resistor networks and the total capacitance of two capacitor networks. (b) Two branches, R₁–C₁ and R₂–C₂, are connected across a battery V; the capacitors start uncharged and the switch closes at t = 0. Find Q₁(t) and Q₂(t). (c) Sketch Q₁ and Q₂ for: R₁ = R₂, C₁ = C₂; R₁ < R₂, C₁ = C₂; R₁ = R₂, C₁ < C₂; C₂/C₁ = R₁/R₂ with C₁ < C₂. Mark rise times and final values.
>
> > [!success]- Mark scheme
> > (a) Official: 2R/3, 3R/2, 3C/2, 2C/3 [4]. (b) Each branch charges independently: $Q_{m}$(t) = $C_{m}$V(1 − $e^{-t/R_{m}C_{m}}$) [6]. (c) Final values $C_{m}$V, rise times $\tau _{m}$ = $R_{m}$ $C_{m}$ [2]. Equal R and C: identical curves. R₁ < R₂: Q₁ rises faster, same final value. C₁ < C₂: Q₁ rises faster and ends lower (C₁V < C₂V). C₂/C₁ = R₁/R₂: equal time constants, so both rise together but Q₂ ends higher [8].

> [!question] Q21 · 20 marks · EM Exam 2020-21 Q1
> A capacitor has square plates of side ℓ, separation d, vertical. A dielectric slab ($\varepsilon _{r}$, same size) slides vertically; z is how far it is pulled out (z = 0 fully in). The capacitor is held at voltage V. (a) Find C(z). (b) Inserted from below, what mass makes the electric pull balance gravity? (c) With no gravity, what acceleration does that mass feel? (d) How does the force depend on z at constant charge Q instead?
>
> > [!success]- Mark scheme
> > (a) Two parallel parts: C = (ε₀ℓ/d)[z + $\varepsilon _{r}$(ℓ − z)] = (ε₀ℓ/d)[z(1 − $\varepsilon _{r}$) + $\varepsilon _{r}$ℓ] [5]. (b) At constant V, F = ½V² dC/dz = ½V²ε₀ℓ($\varepsilon _{r}$ − 1)/d pulling it in, independent of z [4]; mg = F gives m = ε₀ℓ($\varepsilon _{r}$ − 1)V²/(2dg) [4]. (c) a = F/m = g [3]. (d) At constant Q, U = Q²/2C and F = −dU/dz gives F = Q²d(1 − $\varepsilon _{r}$)/(2ε₀ℓ[$\varepsilon _{r}$ℓ + (1 − $\varepsilon _{r}$)z]²), so it now depends on position [4].

> [!question] Q22 · 10 marks · EM Exam 2020-21 Q2b
> (Needs the circuit figure, see the 2020-21 paper PDF.) Two batteries and three resistors: find the ammeter current and the energy delivered by the 12 V battery in 5 s.
>
> > [!success]- Mark scheme
> > Use Kirchhoff's loop and junction rules. Official answers: I = 4/3 A through the ammeter [6]; energy from the 12 V battery in 5 s = 220 J [4].

## True or false?
- A dielectric increases capacitance by a factor $\varepsilon _{r}$. → **True**. It partly cancels the field.
- A dielectric cancels the field inside it completely. → **False**. Only partly; a conductor cancels it completely.
- Conventional current flows opposite to electron drift. → **True**. Current is defined by positive charge flow.
- Resistors in parallel add like R₁ + R₂. → **False**. That's series; in parallel reciprocals add.
- Doubling the length of a wire doubles its resistance. → **True**. R = ρL/A.
- EMF is a force. → **False**. It is work per unit charge (volts).
- Kirchhoff's junction rule expresses charge conservation. → **True**. Current in equals current out.
- In a charging RC circuit the current increases with time. → **False**. It decays as $e^{-t/RC}$.
- After one time constant, a charging capacitor has 63 % of its final charge. → **True**. 1 − e⁻¹.
- Water has a high relative permittivity, about 80. → **True**. Its polar molecules rotate to align.
- The terminal voltage of a battery being charged is less than its emf. → **False**. V = ε + Ir when charging.
- J = σE is the microscopic form of Ohm's law. → **True**. Current density proportional to field.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
