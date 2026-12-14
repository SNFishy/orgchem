---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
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
> [[MM3 W09 - Special Relativity I Lorentz Transformation|Notes]] [[MM3 W09 Slides|Slides]] [[MM3 W09 Definitions|Defs]] [[MM3 W09 Equations|Eqns]] [[MM3 W09 Derivations|Derivs]] [[MM3 W09 Flashcards|Cards]] **Questions** [[MM3 W08 Questions|◀ W08]] [[MM3 W10 Questions|W10 ▶]]

# W09 · Questions

> [!lede]
> 26 exam-style questions and 26 true/false checks for Special Relativity I: Lorentz Transformation. Practise them interactively in the [[MM3 Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 9, "page": "qs"})
```
> [!question] Q1 · 2 marks · Notes
> State Einstein's two postulates of special relativity.
>
> > [!success]- Mark scheme
> > The laws of physics have the same form in all inertial systems [1]. The velocity of light in empty space is a universal constant, the same for all observers [1].

> [!question] Q2 · 2 marks · Notes
> Define an inertial coordinate system.
>
> > [!success]- Mark scheme
> > A system of coordinates such that all isolated bodies (bodies with no forces on them) [1] move with uniform velocity in the coordinate system [1].

> [!question] Q3 · 4 marks · Notes
> Describe the Michelson–Morley experiment and what its result implies.
>
> > [!success]- Mark scheme
> > Monochromatic light is split by a half-silvered mirror into two perpendicular beams, reflected back and recombined so that they interfere [1]. An aether wind from the Earth's orbital motion (about 3 × 10⁴ m s⁻¹) would change the number of wavelengths in the two arms differently, so rotating the apparatus should shift the fringes [1]. The predicted shift is easily observable but no shift is seen, in any repeat [1]. So the aether effects do not exist: there is no aether, and the speed of light does not depend on the observer's motion [1].

> [!question] Q4 · 3 marks · Notes
> A lamp at the centre of a moving railway carriage sends light pulses to both ends. Explain why the arrivals are simultaneous for a passenger but not for someone beside the track.
>
> > [!success]- Mark scheme
> > For the passenger both pulses travel at c over equal distances, so they arrive together [1]. For the track observer both pulses also travel at c (postulate 2), but the back of the carriage moves towards its pulse and the front moves away [1]. So the back pulse arrives first: simultaneity depends on the observer [1].

> [!question] Q5 · 4 marks · Notes
> Show that the Galilean transformation is inconsistent with Einstein's second postulate.
>
> > [!success]- Mark scheme
> > A light pulse leaves the origin at t = 0 and reaches z₀ at t = z₀/c in S [1]. Galileo: t′ = t, z′ = z₀ − vt [1]. Speed in S′ = z′/t′ = (z₀ − vt)/(z₀/c) = c − v, using z₀ = ct [1]. This is not c, contradicting the postulate [1].

> [!question] Q6 · 10 marks · Notes
> Starting from t′ = At + Bz and z′ = Ct + Dz, derive the Lorentz transformation.
>
> > [!success]- Mark scheme
> > Origin of S′ (z′ = 0) has z/t = v, so C = −Dv [2]. Origin of S (z = 0) has z′/t′ = −v, so C/A = −v and D = A [2]. Light along z: z/t = z′/t′ = c gives c = (C + Dc)/(A + Bc), so B = −vD/c² [2]. Light along y (z = 0): (z′² + y′²)/t′² = c² gives c² = v² + c²/D², so D = 1/√(1 − v²/c²) = γ, positive root to recover Galileo at low v [2]. Hence t′ = γ(t − vz/c²), z′ = γ(z − vt), x′ = x, y′ = y [2].

> [!question] Q7 · 3 marks · Notes
> Why must the transformation between inertial frames be linear, and why are x′ = x and y′ = y for a boost along z?
>
> > [!success]- Mark scheme
> > Linear so that a body with uniform velocity in one inertial system has uniform velocity in the other [1]. Symmetry under rotation about the z axis and reflection in planes containing it means there can be no x or y terms in t′ or z′ [1], and that the perpendicular coordinates are unchanged [1].

> [!question] Q8 · 5 marks · Notes
> Show that (ct)² − x² − y² − z² is invariant under a Lorentz boost along z.
>
> > [!success]- Mark scheme
> > (ct′)² − z′² = γ²(ct − βz)² − γ²(z − βct)² [1] = γ²[(ct)² − 2βzct + β²z² − z² + 2βzct − β²(ct)²] [1] = γ²(1 − β²)[(ct)² − z²] [1] = (ct)² − z² since γ²(1 − β²) = 1 [1]. x and y are unchanged, so the full expression is invariant [1].

> [!question] Q9 · 3 marks · Notes
> What is a four-vector, and how is the scalar product of two four-vectors formed?
>
> > [!success]- Mark scheme
> > An object that transforms via the Lorentz matrices when boosted between inertial frames [1]. V·W = VᵀGW with G = diag(1, −1, −1, −1) [1], so V·W = V₀W₀ − V₁W₁ − V₂W₂ − V₃W₃, which is Lorentz invariant [1].

> [!question] Q10 · 5 marks · Notes
> Use the Lorentz transformation to derive the length contraction formula. State clearly which measurements must be simultaneous.
>
> > [!success]- Mark scheme
> > Stick at rest in S′. In S the two ends must be located at the same time t, otherwise the stick moves between measurements [1]. $z'_{A}$ = γ($z_{A}$ − βct), $z'_{B}$ = γ($z_{B}$ − βct) [1]. Subtract: L₀ = $z'_{B}$ − $z'_{A}$ = γ($z_{B}$ − $z_{A}$) = γL [2]. So L = L₀/γ = L₀√(1 − v²/c²): shorter, since γ ≥ 1 [1].

> [!question] Q11 · 5 marks · Notes
> Use the inverse Lorentz transformation to derive time dilation.
>
> > [!success]- Mark scheme
> > Clock at the origin of S′: ticks at ($ct'_{A}$, 0, 0, 0) and ($ct'_{B}$, 0, 0, 0) [1]. Inverse: ct = γ(ct′ + βz′) with z′ = 0 [1], so $ct_{A}$ = $\gamma ct'_{A}$ and $ct_{B}$ = $\gamma ct'_{B}$ [1]. Δt = γΔt₀ [1]. Since γ > 1 the moving clock is seen to tick more slowly [1].

> [!question] Q12 · 2 marks · Slides
> A train of rest length 120 m travels at 0.3c. What length does an observer on the ground measure?
>
> > [!success]- Mark scheme
> > L = L₀√(1 − v²/c²) [1] = 120√(1 − 0.09) = 120 × 0.954 ≈ 114 m [1].

> [!question] Q13 · 4 marks · Slides
> Pions have a mean lifetime of 26.0 ns at rest. How fast must they move to travel a mean distance of 20 m before decaying?
>
> > [!success]- Mark scheme
> > Observed lifetime τ = γτ₀, so 20 = vγτ₀ [1]. βγ = 20/(cτ₀) = 20/(3 × 10⁸ × 26 × 10⁻⁹) = 2.56 [1]. β² = (βγ)²/(1 + (βγ)²) = 400/(400 + 7.8²) [1], so β ≈ 0.93, v ≈ 2.8 × 10⁸ m s⁻¹ [1].

> [!question] Q14 · 5 marks · MM3 PST6 Q1 (my answer)
> A rod of rest length 10 m moves at 0.25c parallel to its length. What length is measured? What speed would make the measured length half the rest length?
>
> > [!success]- Mark scheme
> > (my answer) L = 10√(1 − 0.25²) = 10 × 0.968 = 9.68 m [2]. Half length needs γ = 2 [1], so 1 − β² = 1/4 [1], β = √3/2 = 0.866, v = 0.866c = 2.6 × 10⁸ m s⁻¹ [1].

> [!question] Q15 · 10 marks · MM3 PST6 Q2 (slides answer)
> Brian and Lisa have a 4 m car and a 3 m garage. Brian wants Lisa to drive fast enough for the car to fit. What speed is needed? Does Brian see it fit? What length is the garage for Lisa? Resolve the contradiction.
>
> > [!success]- Mark scheme
> > Need 1/γ = 3/4, so γ = 4/3 and β = √(1 − 9/16) = √7/4 ≈ 0.66 [2]. Yes, briefly, from Brian's point of view the 3 m car is inside the 3 m garage [1]. Lisa sees the garage contracted by the same factor: 3 × 3/4 = 2.25 m, so the car cannot fit [2]. "Fitting" means the back of the car passes the door before the front hits the back wall [1]. In Brian's frame those two events are simultaneous; in Lisa's frame the front hits the wall before the back passes the door [2]. The events are space-like separated (simultaneous but in different places), so they cannot be causally connected and their order can differ between frames [1]. Hitting the wall cannot stop the back of the car entering [1].

> [!question] Q16 · 10 marks · MM3 PST6 Q3 (my answer)
> A train of rest length 100 m travels at 0.4c through a 100 m tunnel. (a) Length of the train for a ground observer? (b) For how long is the whole train inside the tunnel, according to the ground? (c) The driver says the train is never entirely inside. How can both be right?
>
> > [!success]- Mark scheme
> > (my answer) (a) L = 100√(1 − 0.16) = 91.7 m [2]. (b) The train is 8.35 m shorter than the tunnel, so it is entirely inside for Δt = 8.35/(0.4 × 3 × 10⁸) = 7.0 × 10⁻⁸ s [3]. (c) For the driver the tunnel is 91.7 m and the train 100 m [1]. "Entirely inside" compares two events: the back entering and the front leaving [1]. On the ground the back enters first; for the driver the front leaves first [1]. The events are space-like separated, so their order is frame dependent and there is no contradiction [2].

> [!question] Q17 · 5 marks · MM3 PST6 Q4 (my answer)
> In S a blue flash is followed 5 μs later by a red flash 2.5 km further along x. Frame S′ moves along +x at 0.87c. Find the distance and time between the flashes in S′, and classify the interval.
>
> > [!success]- Mark scheme
> > (my answer) γ = 1/√(1 − 0.87²) = 2.03, cΔt = 1500 m [1]. Δx′ = γ(Δx − βcΔt) = 2.03(2500 − 1305) = 2420 m [1]. cΔt′ = γ(cΔt − βΔx) = 2.03(1500 − 2175) = −1370 m, so Δt′ = −4.6 μs [1]. The sign has flipped: in S′ the red flash comes first [1]. q² = 1500² − 2500² = −4.0 × 10⁶ m² < 0, so the interval is space-like, which is why the order can change (and neither flash can cause the other) [1].

> [!question] Q18 · 3 marks · MM3 PST6 Q5 (my answer)
> Two jets leave a galaxy in opposite directions, each at 0.75c relative to the galaxy. What is the speed of one jet in the frame of the other?
>
> > [!success]- Mark scheme
> > (my answer) u = (u′ + v)/(1 + u′v/c²) [1] = (0.75c + 0.75c)/(1 + 0.75²) [1] = 1.5c/1.5625 = 0.96c [1].

> [!question] Q19 · 20 marks · MM3 PST6 Q6 (my answer)
> Spaceships A and B fly directly towards each other, each at c/4 relative to Earth and perpendicular to the line from Earth. (a) Their relative speed? (b) Earth says both fire lasers at each other at the same time. Who fired first according to A, to B, and to a ship C moving with A's velocity that has already passed B? (c) What frequency does each see from the other's laser (emitted at f)? (d) They aim at Earth instead. What frequency does Earth see?
>
> > [!success]- Mark scheme
> > (my answer) (a) u = (0.25 + 0.25)c/(1 + 0.0625) = 8c/17 = 0.47c [3]. (b) Take A moving along +z with B at larger z. t′ = γ(t − vz/c²): for equal t the event at larger z has the smaller t′, so in A's frame B fired first [3]. By symmetry, in B's frame A fired first [2]. C shares A's velocity, so it is in the same inertial frame as A and also says B fired first; where C is makes no difference [2]. (c) Approaching at β = 8/17: f′ = f√[(1 + β)/(1 − β)] = f√(25/9) = 5f/3, the same for both [5]. (d) The motion is perpendicular to the line of sight, so only time dilation acts: f′ = f/γ = f√(1 − 1/16) = 0.968f [5].

> [!question] Q20 · 3 marks · MM3 PST6 Q7 (my answer)
> A calcium absorption line at λ₀ = 394 nm is seen at 475 nm in a galaxy in Hydra. How fast is the galaxy receding?
>
> > [!success]- Mark scheme
> > (my answer) λ/λ₀ = √[(1 + β)/(1 − β)] = 475/394 = 1.206 [1]. Square: (1 + β)/(1 − β) = 1.453, so β = (1.453 − 1)/(1.453 + 1) [1] = 0.185. v = 0.185c = 5.5 × 10⁷ m s⁻¹ [1].

> [!question] Q21 · 4 marks · Notes
> Cosmic-ray muons: 568 per hour are counted at 2000 m and 412 per hour at sea level. Their rest lifetime is 2.15 μs. Find the time dilation factor.
>
> > [!success]- Mark scheme
> > Flight time t = 2000/(3 × 10⁸) = 6.7 × 10⁻⁶ s [1]. t/τ = ln(568/412) = 0.321, so τ = 2.1 × 10⁻⁵ s in the Earth frame [2]. γ = τ/τ₀ = 2.1 × 10⁻⁵/2.15 × 10⁻⁶ = 9.8 (speed about 0.5% below c) [1].

> [!question] Q22 · 3 marks · Notes
> A spaceship leaves Earth at 0.5c and fires a probe forwards at 0.5c relative to itself. What is the probe's speed relative to Earth? What if it fires a light pulse instead?
>
> > [!success]- Mark scheme
> > u = (0.5c + 0.5c)/(1 + 0.25) = 0.8c [2]. For light: (c + 0.5c)/(1 + 0.5) = c, as the postulate requires [1].

> [!question] Q23 · 6 marks · Notes
> Derive the relativistic Doppler formula for the frequency seen from a source receding at speed v.
>
> > [!success]- Mark scheme
> > Crests are emitted every T₀ in the source frame; by time dilation every T = γT₀ in the observer's frame [2]. The source moves vT further away between crests, so arrivals are T₁ = T(1 + v/c) apart [2]. T₁ = γT₀(1 + v/c) = T₀√[(1 + v/c)/(1 − v/c)] [1]. f = 1/T₁ = f₀√[(1 − v/c)/(1 + v/c)] [1].

> [!question] Q24 · 2 marks · Notes
> Is there a Doppler shift for a light source moving perpendicular to the line of sight?
>
> > [!success]- Mark scheme
> > Yes, unlike the non-relativistic case [1]: time dilation alone gives f = f₀/γ, a small red shift [1].

> [!question] Q25 · 4 marks · Notes
> Explain the difference between time-like and space-like intervals in terms of causality.
>
> > [!success]- Mark scheme
> > Time-like (q² > 0): the spatial separation is less than cΔt, so a signal slower than light can link the events; their order is the same in all frames and one can cause the other [2]. Space-like (q² < 0): the separation is more than light can cover, nothing can link them, the order depends on the frame and in one frame they are simultaneous, so neither can cause the other [2].

> [!question] Q26 · 3 marks · Notes
> Is length contraction caused by a force on the moving object? Is it the same for both observers?
>
> > [!success]- Mark scheme
> > No. Nothing compresses the object; a real force would give a way to measure absolute speed, breaking the postulates [1]. It is a consequence of how simultaneous measurements differ between frames [1]. It is symmetric: each observer measures the other's rods to be contracted [1].

## True or false?
- The Michelson–Morley experiment found no fringe shift when the apparatus was rotated. → **True**. The null result is evidence against the aether.
- Einstein's second postulate says light travels at c only in the rest frame of its source. → **False**. It is the same for all inertial observers.
- An inertial system is one in which isolated bodies move with uniform velocity. → **True**. This is the definition used in the notes.
- The Galilean transformation keeps the speed of light the same in all frames. → **False**. It gives c − v in the moving frame.
- The Lorentz transformation reduces to the Galilean one when v is much less than c. → **True**. γ → 1 and vz/c² → 0.
- The Lorentz factor γ can be less than 1. → **False**. γ = 1/√(1 − β²) ≥ 1.
- For a boost along z, the x and y coordinates of an event are unchanged. → **True**. Symmetry requires x′ = x, y′ = y.
- A moving stick is contracted in all three dimensions. → **False**. Only along the direction of motion.
- A moving rod that is tilted to its direction of motion appears both contracted and rotated. → **True**. tan θ = γ tan θ₀.
- Length contraction is caused by a force compressing the object. → **False**. No force acts; that would reveal absolute motion.
- Each of two observers in relative motion measures the other's clock to run slow. → **True**. Time dilation is symmetric.
- The proper time between two ticks is measured in the clock's rest frame. → **True**. It is the shortest time between them.
- Two events simultaneous in one inertial frame are simultaneous in all inertial frames. → **False**. Only if they also happen at the same place along the boost.
- The interval q² = (cΔt)² − Δx² − Δy² − Δz² is the same in all inertial frames. → **True**. It is the squared magnitude of a four-vector.
- If q² < 0 the first event can cause the second. → **False**. Space-like events cannot be causally connected.
- For time-like separated events there is a frame in which they happen at the same place. → **True**. And their time order is the same in every frame.
- For space-like separated events there is a frame in which they are simultaneous. → **True**. And their time order depends on the frame.
- Adding 0.5c to 0.5c relativistically gives c. → **False**. It gives 0.8c.
- Adding any velocity to c gives c. → **True**. (c + v)/(1 + v/c) = c.
- Velocity components transform like the space part of a four-vector. → **False**. They do not; the notes point this out.
- Light from a receding source is red-shifted. → **True**. Lower frequency, longer wavelength.
- There is no Doppler shift for a source moving at right angles to the line of sight. → **False**. Time dilation gives f = f₀/γ.
- The metric of special relativity is diag(1, −1, −1, −1). → **True**. It puts the minus signs on the space components.
- Cosmic-ray muons reach the ground because their lifetime is dilated in the Earth frame. → **True**. γ ≈ 9.8 in the notes' example.
- The scalar product of two four-vectors changes under a Lorentz boost. → **False**. It is invariant.
- γ = 1.25 when v = 0.6c. → **True**. 1/√(1 − 0.36) = 1/0.8.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
