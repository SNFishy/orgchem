---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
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
> [[MM3 W10 - Special Relativity II Energy and Momentum|Notes]] [[MM3 W10 Slides|Slides]] [[MM3 W10 Definitions|Defs]] [[MM3 W10 Equations|Eqns]] [[MM3 W10 Derivations|Derivs]] [[MM3 W10 Flashcards|Cards]] **Questions** [[MM3 W09 Questions|◀ W09]]

# W10 · Questions

> [!lede]
> 20 exam-style questions and 24 true/false checks for Special Relativity II: Energy and Momentum. Practise them interactively in the [[MM3 Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 10, "page": "qs"})
```
> [!question] Q1 · 3 marks · Notes
> Give the relativistic expressions for the momentum, total energy and kinetic energy of a particle of rest mass m and velocity u.
>
> > [!success]- Mark scheme
> > p = γmu [1]; E = γmc² [1]; K = E − mc² = (γ − 1)mc², with γ = 1/√(1 − u²/c²) [1].

> [!question] Q2 · 4 marks · Notes
> Explain why relativistic momentum is defined using the proper time, and show that this gives p = γmu.
>
> > [!success]- Mark scheme
> > Time is measured differently in different frames, but all observers agree on the proper time t₀ of the object; using it also leaves the components perpendicular to a boost unaffected [1]. $p_{z}$ = m dz/dt₀ = m (dz/dt)(dt/dt₀) [1]. t = γt₀ so dt/dt₀ = γ [1]. Hence p = γmu [1].

> [!question] Q3 · 8 marks · Notes
> Starting from dK/dt = v dp/dt with p = γmv, derive the relativistic kinetic energy.
>
> > [!success]- Mark scheme
> > dK/dt = mv d(γv)/dt [1]. d(γv)/dt = [(1 − v²/c²)${}^{-1/2}$ + (v²/c²)(1 − v²/c²)${}^{-3/2}$] dv/dt [2] = (1 − v²/c²)${}^{-3/2}$ dv/dt [1]. So dK/dt = mv(1 − v²/c²)${}^{-3/2}$ dv/dt = d(γmc²)/dt [2]. Integrate: K = γmc² + A, and K = 0 at v = 0 gives A = −mc² [1]. K = γmc² − mc² [1].

> [!question] Q4 · 4 marks · Notes
> Show that the relativistic kinetic energy reduces to ½mv² at low speeds.
>
> > [!success]- Mark scheme
> > K = mc²[(1 − β²)${}^{-1/2}$ − 1] [1]. Expand: (1 − β²)${}^{-1/2}$ = 1 + ½β² + … [2]. K ≈ mc² × ½β² = ½mv² [1].

> [!question] Q5 · 3 marks · Notes
> What did Einstein conclude from K = γmc² − mc²? Give two examples of the consequence.
>
> > [!success]- Mark scheme
> > The total energy is E = γmc², so a body at rest has rest energy mc²; mass and energy are equivalent [1]. Any stored energy adds mass: a compressed spring, a heated object or a charged battery is more massive [1]; when hydrogen and oxygen form water, or deuterons fuse to helium, the particles are the same but the mass falls because energy is released [1].

> [!question] Q6 · 3 marks · Notes
> Two deuterons (2.0141 u each) fuse to helium-4 (4.0026 u). Calculate the energy released in MeV.
>
> > [!success]- Mark scheme
> > Δm = 2 × 2.0141 − 4.0026 = 0.0256 u [1]. E = Δmc² = 0.0256 × 1.66 × 10⁻²⁷ × (3 × 10⁸)² = 3.82 × 10⁻¹² J [1] = 23.8 MeV [1].

> [!question] Q7 · 5 marks · Notes
> Derive E² = p²c² + m²c⁴ from E = γmc² and p = γmv.
>
> > [!success]- Mark scheme
> > E² = m²c⁴/(1 − v²/c²) [1] = m²c⁴ + m²c⁴[1/(1 − v²/c²) − 1] [1] = m²c⁴ + m²v²c²/(1 − v²/c²) [1] = m²c⁴ + γ²m²v²c² [1] = m²c⁴ + p²c² [1].

> [!question] Q8 · 3 marks · Notes
> Write down the energy-momentum four-vector and its invariant magnitude.
>
> > [!success]- Mark scheme
> > p = (E/c, $p_{x}$, $p_{y}$, $p_{z}$) [1]. Using the metric, p·p = E²/c² − $p_{x}$² − $p_{y}$² − $p_{z}$² [1] = m²c², the same in all inertial frames [1].

> [!question] Q9 · 3 marks · Notes
> Distinguish between "conserved" and "invariant" for four-momentum.
>
> > [!success]- Mark scheme
> > Conserved: the total four-momentum of an isolated system does not change in time, component by component, in any one frame [1]. It is not invariant: the components change under a Lorentz transformation [1]. The magnitude (the invariant mass) is invariant: the same in every frame [1].

> [!question] Q10 · 3 marks · Notes
> Show that a particle can travel at the speed of light only if it is massless.
>
> > [!success]- Mark scheme
> > E = γmc² = mc²/√(1 − v²/c²) [1]. If v = c the denominator is zero, so E is infinite unless m = 0 [1]. If m = 0 then E = 0 unless v = c; and E² = p²c² + m²c⁴ gives E = pc, as for a photon with E = hc/λ, p = h/λ [1].

> [!question] Q11 · 4 marks · Slides
> Particle A has E = 60 GeV, $p_{x}$ = 20 GeV/c, $p_{z}$ = 40 GeV/c. Particle B has E = 40 GeV, $p_{x}$ = −20 GeV/c, $p_{z}$ = 20 GeV/c. Write the four-momenta and find the two rest masses.
>
> > [!success]- Mark scheme
> > $p_{A}$ = (60, 20, 0, 40), $p_{B}$ = (40, −20, 0, 20) GeV/c [2]. $m_{A}$ = √(3600 − 400 − 1600) = 40 GeV/c² [1]. $m_{B}$ = √(1600 − 400 − 400) = 20√2 = 28.3 GeV/c² [1].

> [!question] Q12 · 3 marks · Slides
> A and B above come from the decay of a particle C. Find the four-momentum and rest mass of C.
>
> > [!success]- Mark scheme
> > Conservation of four-momentum: $p_{C}$ = $p_{A}$ + $p_{B}$ = (100, 0, 0, 60) GeV/c [2]. $m_{C}$ = √(10000 − 3600) = 80 GeV/c² [1].

> [!question] Q13 · 3 marks · Slides
> C has E = 100 GeV and rest mass 80 GeV/c². Give the expression for the energy in terms of velocity and rest mass and find the velocity of C in units of c.
>
> > [!success]- Mark scheme
> > E = γmc², γ = 1/√(1 − (v/c)²) [1]. v/c = √(1 − (mc²/E)²) = √(1 − 0.64) [1] = 0.6 [1]. (Or v/c = pc/E = 60/100.)

> [!question] Q14 · 5 marks · Slides
> Write the Lorentz matrix that boosts into the rest frame of C (β = 0.6 along z) and use it to find the four-momentum of A = (60, 20, 0, 40) GeV/c in that frame.
>
> > [!success]- Mark scheme
> > γ = 1.25, γβ = 0.75. Matrix rows: (1.25, 0, 0, −0.75), (0, 1, 0, 0), (0, 0, 1, 0), (−0.75, 0, 0, 1.25) [2]. E′/c = 1.25 × 60 − 0.75 × 40 = 45 [1]; $p'_{z}$ = −0.75 × 60 + 1.25 × 40 = 5 [1]; $p'_{A}$ = (45, 20, 0, 5) GeV/c [1]. (Check: 45² − 20² − 5² = 40².)

> [!question] Q15 · 3 marks · Slides
> Explain the units GeV, GeV/c and GeV/c².
>
> > [!success]- Mark scheme
> > GeV is energy: the kinetic energy gained by an electron accelerated through 10⁹ volts [1]. GeV/c is momentum, such that pc is in GeV [1]. GeV/c² is mass, such that mc² is in GeV [1].

> [!question] Q16 · 6 marks · Notes
> A source radiating isotropically in its rest frame moves at speed v along z. Find the angle to the z axis, in the lab, of a photon emitted at 90° in the rest frame. Evaluate it for v = c/√2 and explain the "headlight effect".
>
> > [!success]- Mark scheme
> > In S′: p′ = ($p'_{y}$, 0, $p'_{y}$, 0) since E′ = p′c [1]. Inverse Lorentz: E/c = $\gamma p'_{y}$, $p_{y}$ = $p'_{y}$, $p_{z}$ = $\gamma \beta p'_{y}$ [2]. tan θ = $p_{y}$/$p_{z}$ = 1/(γβ) = √(c²/v² − 1) [1]. For v = c/√2, tan θ = 1, θ = 45° [1]. The whole forward hemisphere in S′ is squeezed into a 45° cone in S, so the radiation is concentrated along the direction of motion [1].

> [!question] Q17 · 17 marks · MM3 PST6 Q8 (my answer)
> A particle of mass m moves with velocity v along x in frame S. (a) State p and E. (b) Write its four-momentum and show the magnitude is Lorentz invariant. (c) In its rest frame S′ it decays into two identical massless particles along ±x. Give their four-momenta in S′. (d) Boost them to S. (e) For m = 20 GeV/c², β = 3/5 and rest lifetime 10⁻¹⁵ s, give the lifetime in S, the speed of the massless particles in S, and, if they are photons, their wavelengths in S and S′.
>
> > [!success]- Mark scheme
> > (my answer) (a) p = γmv, E = γmc² [1]. (b) p = (E/c, p, 0, 0); p·p = E²/c² − p² = γ²m²c² − γ²m²v² = γ²m²c²(1 − β²) = m²c², with no v in it [5]. (c) Energy mc² is shared equally and the momenta are opposite, with E = pc: p₁′ = (mc/2, mc/2, 0, 0), p₂′ = (mc/2, −mc/2, 0, 0) [4]. (d) Inverse boost along x: E/c = γ(E′/c + $\beta p'_{x}$), $p_{x}$ = γ($p'_{x}$ + βE′/c). p₁ = γ(mc/2)(1 + β)(1, 1, 0, 0), p₂ = γ(mc/2)(1 − β)(1, −1, 0, 0) [3]. (e) γ = 1.25, so the lifetime is 1.25 × 10⁻¹⁵ s [2]. Massless particles travel at c in every frame [1]. S′: each photon has 10 GeV, λ′ = hc/E = 1.24 × 10⁻⁶ eV m/10¹⁰ eV = 1.24 × 10⁻¹⁶ m [2]. S: forward photon 1.25 × 10 × 1.6 = 20 GeV, λ = 6.2 × 10⁻¹⁷ m; backward photon 1.25 × 10 × 0.4 = 5 GeV, λ = 2.5 × 10⁻¹⁶ m [2]. (Check: 20 + 5 = 25 GeV = γmc².)

> [!question] Q18 · 10 marks · MM3 PST6 Q9 (my answer)
> A particle has energy 10 GeV and momentum 8 GeV/c along x in the lab. (a) Write its four-momentum. (b) Its mass? (c) Its speed? (d) Its rest lifetime is 10 ns: what lifetime does the lab see? (e) A physicist passes along z at 0.5c. What four-momentum does the physicist measure?
>
> > [!success]- Mark scheme
> > (my answer) (a) p = (10, 8, 0, 0) GeV/c [1]. (b) m = √(100 − 64) = 6 GeV/c² [1]. (c) β = pc/E = 0.8, v = 0.8c [2]. (d) γ = E/mc² = 10/6 = 5/3, so 16.7 ns [2]. (e) Boost along z with β = 0.5, γ = 1.155: E′/c = γ(10 − 0.5 × 0) = 11.55; $p'_{z}$ = γ(0 − 0.5 × 10) = −5.77; $p_{x}$ unchanged. p′ = (11.55, 8, 0, −5.77) GeV/c [4]. (Check: 11.55² − 8² − 5.77² = 36.)

> [!question] Q19 · 10 marks · MM3 PST6 Q10 (my answer)
> (i) A collision happens at t = 0 at the origin of a detector. Signal A is at t = 10 ns, (x, y, z) = (2, 1, 0) m; signal B at t = 20 ns, (0, 4, 5) m. Write the event four-vectors, find q² from the collision to each, and comment on the claim that both come from particles made in the collision. (ii) Particle A, moving along z, decays to B (E = 35 GeV, $p_{x}$ = 10, $p_{z}$ = 30 GeV/c) and C (E = 15 GeV, $p_{x}$ = −10, $p_{z}$ = 10 GeV/c). Find the mass of A, its speed, and the four-momentum of B in A's rest frame.
>
> > [!success]- Mark scheme
> > (my answer) (i) With c = 3 × 10⁸ m s⁻¹: A = (3, 2, 1, 0) m, B = (6, 0, 4, 5) m [1]. $q²_{A}$ = 9 − 4 − 1 = +4 m², time-like; $q²_{B}$ = 36 − 16 − 25 = −5 m², space-like [1]. A particle from the collision could reach A, but nothing could reach B in time (it would need to exceed c), so B cannot come from the collision and the claim is wrong for B [1]. (ii) $p_{B}$ = (35, 10, 0, 30), $p_{C}$ = (15, −10, 0, 10) GeV/c. $p_{A}$ = (50, 0, 0, 40), $m_{A}$ = √(2500 − 1600) = 30 GeV/c² [3]. v = pc/E = 0.8c, γ = 5/3 [1]. Boost along z: E′/c = (5/3)(35 − 0.8 × 30) = 18.3; $p'_{z}$ = (5/3)(30 − 0.8 × 35) = 3.3; $p'_{B}$ = (18.3, 10, 0, 3.3) GeV/c [3]. (Check: $m_{B}$² = 1225 − 100 − 900 = 225 = 18.3² − 10² − 3.3².)

> [!question] Q20 · 2 marks · Notes
> Is the invariant mass of a system of particles equal to the sum of their masses?
>
> > [!success]- Mark scheme
> > No [1]. It is the magnitude of the sum of their four-momenta; in the slides example 40 + 28.3 GeV/c² of products come from an 80 GeV/c² parent [1].

## True or false?
- Relativistic momentum is p = γmu. → **True**. Defined with the proper time of the body.
- The total energy of a body at rest is zero. → **False**. It is the rest energy mc².
- Kinetic energy is (γ − 1)mc². → **True**. Total energy minus rest energy.
- The relativistic kinetic energy never agrees with ½mv². → **False**. It reduces to ½mv² when v ≪ c.
- A compressed spring has slightly more mass than the same spring relaxed. → **True**. Stored energy has an equivalent mass.
- When two deuterons fuse into helium-4 the total mass decreases. → **True**. About 23.8 MeV is released.
- E² = p²c² + m²c⁴ only applies to particles at rest. → **False**. It holds in every frame; at rest it gives E = mc².
- (E/c, $p_{x}$, $p_{y}$, $p_{z}$) transforms under a boost like (ct, x, y, z). → **True**. It is a four-vector.
- Four-momentum has the same components in every inertial frame. → **False**. It is conserved, not invariant.
- The magnitude of the four-momentum is mc. → **True**. p·p = m²c².
- The invariant mass of two particles is the sum of their rest masses. → **False**. It is the magnitude of the sum of their four-momenta.
- A massless particle has E = pc. → **True**. From E² = p²c² + m²c⁴ with m = 0.
- A massless particle must travel at the speed of light. → **True**. Otherwise E = γmc² would be zero.
- A particle with mass can be accelerated to exactly c with enough energy. → **False**. That would need infinite energy.
- The four-momentum of a photon has zero magnitude. → **True**. E²/c² − p² = 0.
- GeV/c² is a unit of mass. → **True**. mc² is then in GeV.
- GeV/c is a unit of energy. → **False**. It is a unit of momentum.
- The speed of a particle is v/c = pc/E. → **True**. From p = γmv and E = γmc².
- Boosting a four-momentum changes E and the momentum along the boost but not the perpendicular components. → **True**. Only the row and column along the boost mix.
- A source that radiates isotropically in its rest frame looks beamed forwards when it moves fast. → **True**. The headlight effect.
- In the headlight effect a photon emitted at 90° in the source frame is still at 90° in the lab. → **False**. tan θ = 1/(γβ), less than 90°.
- The electron's rest energy is about 0.51 MeV. → **True**. Far above chemical energies of a few eV.
- The time used to define relativistic momentum is the lab time. → **False**. It is the proper time of the body.
- γ = E/mc². → **True**. From E = γmc².

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
