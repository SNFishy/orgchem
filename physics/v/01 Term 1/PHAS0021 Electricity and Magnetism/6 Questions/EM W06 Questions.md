---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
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
> [[EM W06 - Magnetic Fields and Magnetic Forces|Notes]] [[EM W06 Slides|Slides]] [[EM W06 Definitions|Defs]] [[EM W06 Equations|Eqns]] [[EM W06 Derivations|Derivs]] [[EM W06 Flashcards|Cards]] **Questions** [[EM W05 Questions|◀ W05]] [[EM W07 Questions|W07 ▶]]

# W06 · Questions

> [!lede]
> 25 exam-style questions and 12 true/false checks for Magnetic Fields and Magnetic Forces. Practise them interactively in the [[EM Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 6, "page": "qs"})
```
> [!question] Q1 · 3 marks · EM Practice W06 Q1
> A proton moving at 23.0° to a 2.60 mT field feels 6.50 × 10⁻¹⁷ N. Find its speed and kinetic energy in eV.
>
> > [!success]- Mark scheme
> > v = F/(eB sin θ) = 6.5 × 10⁻¹⁷/(1.602 × 10⁻¹⁹ × 2.6 × 10⁻³ × 0.391) = 4.0 × 10⁵ m s⁻¹ [2]. KE = ½mv² = 1.33 × 10⁻¹⁶ J = 832 eV [1].

> [!question] Q2 · 1 mark · EM Practice W06 Q4
> E = 1.50 kV m⁻¹ and a perpendicular B = 0.400 T produce no net force on an electron. What's its speed?
>
> > [!success]- Mark scheme
> > v = E/B = 1500/0.4 = 3.75 × 10³ m s⁻¹ [1].

> [!question] Q3 · 2 marks · EM Practice W06 Q5
> A copper strip 150 μm thick and 4.5 mm wide is in a 0.65 T field perpendicular to it, carrying 23 A. Find the Hall voltage (n = 8.47 × 10²⁸ m⁻³).
>
> > [!success]- Mark scheme
> > $V_{H}$ = IB/(net) [1] = 23 × 0.65/(8.47 × 10²⁸ × 1.602 × 10⁻¹⁹ × 150 × 10⁻⁶) = 7.4 μV [1].

> [!question] Q4 · 2 marks · EM Practice W06 Q6
> A metal strip 0.850 cm wide moves at constant velocity perpendicular to a 1.20 mT field; 3.90 μV is measured across its width. Find its speed.
>
> > [!success]- Mark scheme
> > Charges in the moving strip feel qvB, balanced by qV/d: V = vBd [1]; v = 3.9 × 10⁻⁶/(1.2 × 10⁻³ × 0.0085) = 0.38 m s⁻¹ [1].

> [!question] Q5 · 4 marks · EM Practice W06 Q7
> An alpha particle (q = 2e, m = 4.00 u = 6.64 × 10⁻²⁷ kg) moves in a circle of radius 4.50 cm in 1.20 T. Find its speed, period, kinetic energy and the accelerating voltage needed.
>
> > [!success]- Mark scheme
> > v = qBr/m = 2.6 × 10⁶ m s⁻¹ [1]. T = 2πr/v = 1.09 × 10⁻⁷ s [1]. KE = ½mv² = 2.25 × 10⁻¹⁴ J = 140 keV [1]. V = KE/q = 70 kV [1].

> [!question] Q6 · 2 marks
> Find the magnetic field 5.0 cm from a long straight wire carrying 10 A, and at the centre of a single circular loop of radius 5.0 cm carrying 10 A.
>
> > [!success]- Mark scheme
> > Wire: μ₀I/2πa = 2 × 10⁻⁷ × 10/0.05 = 4.0 × 10⁻⁵ T [1]. Loop: μ₀I/2R = 4π × 10⁻⁷ × 10/0.10 = 1.26 × 10⁻⁴ T [1].

> [!question] Q7 · 3 marks
> A 50-turn rectangular coil 4.0 cm × 6.0 cm carries 0.50 A in a 0.30 T field. Find its dipole moment and the maximum torque, and the work needed to turn it from aligned to anti-aligned.
>
> > [!success]- Mark scheme
> > m = NIA = 50 × 0.5 × 2.4 × 10⁻³ = 0.060 A m² [1]. $\tau _{\text{max}}$ = mB = 0.018 N m [1]. W = ΔU = mB − (−mB) = 2mB = 0.036 J [1].

> [!question] Q8 · 5 marks
> Derive the magnetic field at distance a from an infinitely long straight wire using the Biot–Savart law.
>
> > [!success]- Mark scheme
> > dB = (μ₀I/4π) ds × r̂/r²; every element gives B in the same direction (ẑ) [1], with |ds × r̂| = dx sin θ [1]. Substitute r = a/sin θ, dx = a dθ/sin²θ [1], giving dB = (μ₀I/4πa) sin θ dθ [1]. Integrating 0 → π: B = μ₀I/2πa [1].

> [!question] Q9 · 5 marks
> Derive the field on the axis of a circular current loop, and find its value at the centre and far away. Comment on the far field.
>
> > [!success]- Mark scheme
> > ds ⟂ r̂ everywhere; dB = μ₀I ds/[4π(x² + R²)] [1]; only axial components survive, cos θ = R/√(x² + R²) [1]; integrating ∮ds = 2πR gives B = μ₀IR²/[2(x² + R²)${}^{3/2}$] [1]. Centre: μ₀I/2R [1]. x ≫ R: μ₀IR²/2x³ = (μ₀/4π)2m/x³, the same form as an electric dipole field [1].

> [!question] Q10 · 4 marks
> Derive the Hall voltage across a conducting strip of thickness t carrying current I in a field B, and explain how the Hall effect can show the sign of the charge carriers.
>
> > [!success]- Mark scheme
> > Equilibrium: $qE_{H}$ = $qv_{d}$B [1]; I = $nqv_{d}$td so $V_{H}$ = $E_{H}$d = IB/(nqt) [2]. Positive and negative carriers drifting in opposite directions are pushed to the same side, so the sign of $V_{H}$ reveals the carriers' sign [1].

> [!question] Q11 · 3 marks
> Explain why charged particles spiral around magnetic field lines and how this produces aurorae.
>
> > [!success]- Mark scheme
> > F = qv × B acts only on the velocity component perpendicular to B, producing circular motion, while the parallel component is unaffected, so the path is a helix [1]. Earth's field lines converge at the poles, so solar wind particles are guided there [1], collide with and excite atmospheric atoms, which emit light when they relax [1].

> [!question] Q12 · 3 marks
> Explain how a velocity selector works and how adding a second magnetic region turns it into a mass spectrometer.
>
> > [!success]- Mark scheme
> > Crossed E and B give opposing forces qE and qvB; only particles with v = E/B pass undeflected [1]. In a second region with only B₀ they circle with r = mv/qB₀ [1]; combining gives q/m = E/(rBB₀), so measuring r finds q/m [1].

> [!question] Q13 · 2 marks
> Why does a magnetic field do no work on a moving charge?
>
> > [!success]- Mark scheme
> > F = qv × B is always perpendicular to v [1], so F·v = 0: the speed and kinetic energy stay constant, only the direction changes [1].

> [!question] Q14 · 3 marks · EM Homework 3 Q1
> A particle at rest in a field B decays into two particles of mass m and charges ±q moving apart with speeds ±v (ignore their mutual attraction). Describe their paths and find when they meet again.
>
> > [!success]- Mark scheme
> > Each moves in a circle of radius r = mv/(qB), both circles passing through the start point (they curve the same way since both q and v flip) [1]. Period T = 2πm/(qB) [1]; they meet after half a period: t = πm/(qB) [1].

> [!question] Q15 · 6 marks · EM Homework 3 Q2
> A particle (m, q) leaves the origin with speed v along (0,1,1); B points along +y. (a) Find the force. (b) Find the radius in the x–z plane. (c) Find y after one full circle. (d) It then enters a region where B doubles; find y when it passes x = z = 0 for the third time.
>
> > [!success]- Mark scheme
> > (a) Only v⊥ = v/√2 matters: F = qvB/√2, always in a plane of constant y [1]. (b) r₁ = mv⊥/(qB) = mv/(√2 qB) [1]. (c) t₁ = 2πm/(qB); y₁ = v∥t₁ = (v/√2)(2πm/qB) = √2πmv/(qB) [2]. (d) With 2B the period halves; total y = v∥(t₁ + t₁/2) = 3πmv/(√2 qB) [2].

> [!question] Q16 · 3 marks · EM Homework 3 Q3
> A 12-turn square coil of side 40 cm carries 3 A, lying in the xy-plane with m along +z, in B = (0.3 î + 0.4 k̂) T. Find its magnetic moment and the torque.
>
> > [!success]- Mark scheme
> > m = NIA = 12 × 3 × 0.16 = 5.76 A m² k̂ [1]. τ = m × B = 5.76 k̂ × (0.3 î + 0.4 k̂) [1] = 1.73 N m ĵ (k̂ × î = ĵ, k̂ × k̂ = 0) [1].

> [!question] Q17 · 2 marks · EM PST3 Q1
> Why can't a crossed E and B field arrangement separate electrons from positrons travelling at the same velocity?
>
> > [!success]- Mark scheme
> > A velocity selector passes particles where qE = qvB, i.e. v = E/B, which does not depend on q [1]. Flipping the sign of q flips both the electric and the magnetic force, so they still cancel for the same v and both particles go straight through together [1].

> [!question] Q18 · 3 marks · EM PST3 Q2
> A long wire along the z-axis carries I = 15 A in +z. A uniform bias field B₀ = 1.5 × 10⁻³ T points along +x. Where is the total field zero?
>
> > [!success]- Mark scheme
> > The wire's field circles the wire anticlockwise (seen from +z); directly above it (+y) it points along −x, so it can cancel B₀ there [1]. μ₀I/(2πr) = B₀ gives r = μ₀I/(2πB₀) = 2 × 10⁻⁷ × 15/1.5 × 10⁻³ [1] = 2 × 10⁻³ m, so the zero is a line parallel to the wire at (0, +2 mm) [1].

> [!question] Q19 · 4 marks · EM PST3 Q3
> A copper strip 1 mm thick carries 5 A in a perpendicular 1.2 T field (n = 8.5 × 10²⁸ m⁻³). Find the Hall voltage. Repeat for silicon of the same thickness, n = 1 × 10²⁰ m⁻³, carrying 0.1 mA.
>
> > [!success]- Mark scheme
> > $V_{H}$ = IB/(nqt) [1]. Copper: 5 × 1.2/(8.5 × 10²⁸ × (−1.6 × 10⁻¹⁹) × 10⁻³) = −0.44 μV [1]. Silicon: 10⁻⁴ × 1.2/(10²⁰ × (−1.6 × 10⁻¹⁹) × 10⁻³) = −7.5 mV [1]. The semiconductor gives a far bigger signal from a tiny current because n is so much smaller, which is why Hall probes use semiconductors [1].

> [!question] Q20 · 8 marks · EM PST3 Q4
> Two N-turn coils of radius a are coaxial and a apart, each with on-axis field $B_{z}$ = μ₀NIa²/(2(z² + a²)${}^{3/2}$). (a) Same-sense currents (Helmholtz): find B and dB/dz at the midpoint. (b) Opposite currents (anti-Helmholtz): find B and dB/dz there. (c) Why must the transverse gradient have the opposite sign to the axial one? (d) Find the current that cancels a 3 × 10⁻⁵ T field with 30-turn coils of radius 0.5 m. (e) Find the gradient for 150-turn coils of radius 8 cm carrying 6 A in opposite senses.
>
> > [!success]- Mark scheme
> > (a) Each coil is a/2 from the midpoint: B = 2 × μ₀NIa²/(2(5a²/4)${}^{3/2}$) = 8μ₀NI/($5^{3/2}$a) [1]; the two gradients are equal and opposite, so dB/dz = 0 (very uniform field) [1]. (b) The fields cancel, B = 0 [1]; the gradients add: $dB_{z}$/dz = 2 × 3μ₀NIa²(a/2)/(2(5a²/4)${}^{5/2}$) = 48μ₀NI/(25√5 a²) [1]. (c) ∇·B = 0, so $\partial B_{x}$/∂x + $\partial B_{y}$/∂y = −$\partial B_{z}$/∂z; by symmetry each transverse gradient is −½ of the axial one [1]. (d) I = 3 × 10⁻⁵ × $5^{3/2}$ × 0.5/(8 × 4π × 10⁻⁷ × 30) ≈ 0.56 A [1]. (e) dB/dz = 48 × 4π × 10⁻⁷ × 150 × 6/(25√5 × 0.08²) ≈ 0.15 T m⁻¹ [2].

> [!question] Q21 · 11 marks · EM Exam 2024-25 Q3
> (a) Write the force on a charge in a magnetic field. (b) Derive the radius of motion when v ⊥ B. (c) A proton moves in a circle of radius 21 cm in B = 0.4 T. Find (i) its speed and (ii) its angular frequency.
>
> > [!success]- Mark scheme
> > (a) F = qv × B [2]. (b) The magnetic force provides the centripetal force: qvB = mv²/r, so r = mv/(qB) [3]. (c)(i) v = qBr/m = 1.602 × 10⁻¹⁹ × 0.4 × 0.21/1.66 × 10⁻²⁷ = 8.1 × 10⁶ m s⁻¹ [3]. (ii) ω = qB/m = 3.86 × 10⁷ rad s⁻¹ [3].

> [!question] Q22 · 6 marks · EM Exam 2023-24 Q2
> (a) State the Lorentz force on charge q with velocity v in fields E and B. (b) Explain, with a diagram, how E and B together select particles of a particular velocity.
>
> > [!success]- Mark scheme
> > (a) F = qE + qv × B [2]. (b) Crossed fields: E and B perpendicular to each other and to the beam, oriented so the electric and magnetic forces are opposite [2]. Only particles with qE = qvB, i.e. v = E/B, pass straight through a slit; faster ones bend one way and slower the other [2].

> [!question] Q23 · 20 marks · EM Exam 2023-24 Q6
> A particle (mass m, charge q, speed v) leaves the origin along (0, 1, 2) in a field B along +y. (a) Give the size and direction of the force. (b) What is the initial force direction? (c) Is the helix a circle or an oval viewed end-on? (d) Find the radius in the x–z plane. (e) Find y when it next returns to x = 0, z = 0. (f) It then enters a field 3B in the same direction. Find y when it next passes x = z = 0 again. (g) If instead v is along (−1, 0, 0), what is the initial force direction?
>
> > [!success]- Mark scheme
> > (a) Only the part of v perpendicular to B matters: $v_{\perp}$ = 2v/√5 (along z), so F = q(2v/√5)B [3]. (b) ẑ × ŷ = −x̂, so the force is along −x [2]. (c) A circle, since the perpendicular motion is uniform circular motion [2]. (d) r = $mv_{\perp}$/(qB) = 2mv/(√5 qB) [3]. (e) One period T = 2πm/(qB) at $v_{y}$ = v/√5: y = 2πmv/(√5 qB) [4]. (f) In 3B the period is a third, so the pitch adds a third: y = (2πmv/√5qB)(1 + 1/3) = 8πmv/(3√5 qB) [4]. (g) (−x̂) × ŷ = −ẑ, so along −z [2].

> [!question] Q24 · 6 marks · EM Exam 2022-23 Q6
> A stiff 20 g wire, 25 cm long, rests horizontally on contacts in a horizontal 0.4 T field perpendicular to it. Closing a switch sends a total 2 C through it in a brief pulse and the wire jumps to height h. (a) Write the force. (b) Find h.
>
> > [!success]- Mark scheme
> > (a) F = ILB [2]. (b) Impulse ∫F dt = LB∫I dt = LBQ = 0.25 × 0.4 × 2 = 0.2 N s [2]; v = 0.2/0.02 = 10 m s⁻¹; h = v²/2g = 5.10 m [2].

> [!question] Q25 · 8 marks · EM Exam 2019-20 Q3a
> Two long wires on the floor lie along x = −1 cm and x = +1 cm, each carrying 1 A in +y. What current must a third wire of linear mass density 1 g m⁻¹ carry to float in equilibrium at x = 0, z = 1 cm?
>
> > [!success]- Mark scheme
> > Each wire is √2 cm away and gives B = μ₀I/(2πr) = 1.41 × 10⁻⁵ T [2]. The vertical parts cancel and the horizontal (x) parts add: B = 2 × 1.41 × 10⁻⁵ × cos 45° = 2.0 × 10⁻⁵ T [2]. Force per length I₃B must equal λg = 9.8 × 10⁻³ N m⁻¹: I₃ = 490 A [2], flowing in −y (opposite currents repel, pushing it up) [2].

## True or false?
- A magnetic field does no work on a moving charge. → **True**. The force is perpendicular to v.
- The cyclotron period depends on the particle's speed. → **False**. T = 2πm/qB, independent of v.
- A stationary charge feels no magnetic force. → **True**. F = qv × B with v = 0.
- The magnetic force on a charge points along the field lines. → **False**. It is perpendicular to B.
- The net magnetic force on a closed current loop in a uniform field is zero. → **True**. But there can be a torque.
- An electron and a proton at the same speed in the same field circle with the same radius. → **False**. r = mv/qB: the proton's is much bigger.
- The Hall voltage is larger in semiconductors than metals. → **True**. Fewer carriers (small n).
- The field at the centre of a loop is μ₀I/2R. → **True**. From Biot–Savart.
- The field of a long wire falls off as 1/r². → **False**. As 1/r.
- Far from a current loop its field looks like a dipole's. → **True**. ∝ m/x³.
- Magnetic field lines start and end on magnetic charges. → **False**. No monopoles; the lines are closed loops.
- A velocity selector passes particles with v = E/B. → **True**. Electric and magnetic forces balance.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
