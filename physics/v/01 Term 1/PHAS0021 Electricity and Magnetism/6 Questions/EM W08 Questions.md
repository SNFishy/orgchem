---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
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
> [[EM W08 - Electromagnetic Induction|Notes]] [[EM W08 Slides|Slides]] [[EM W08 Definitions|Defs]] [[EM W08 Equations|Eqns]] [[EM W08 Derivations|Derivs]] [[EM W08 Flashcards|Cards]] **Questions** [[EM W07 Questions|◀ W07]] [[EM W09 Questions|W09 ▶]]

# W08 · Questions

> [!lede]
> 18 exam-style questions and 10 true/false checks for Electromagnetic Induction. Practise them interactively in the [[EM Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 8, "page": "qs"})
```
> [!question] Q1 · 2 marks · EM Practice W08 Q2
> A closed surface has a flat top of radius 2.0 cm with a perpendicular outward field of 0.30 T, and a bottom face with 0.70 mWb of outward flux. Find the flux through the curved part.
>
> > [!success]- Mark scheme
> > Top: BA = 0.30 × π(0.02)² = 0.38 mWb outward [1]. Total flux through a closed surface must be zero, so the curved part has 1.1 mWb inward [1].

> [!question] Q2 · 2 marks · EM Practice W08 Q3
> A closed cylinder of radius 12.0 cm has 25.0 μWb of inward flux through one end and a uniform outward 1.60 mT field through the other. Find the flux through the curved surface.
>
> > [!success]- Mark scheme
> > Outward end: 1.6 × 10⁻³ × π(0.12)² = 72.4 μWb out [1]. Net through the ends: 47.4 μWb out, so the curved surface carries 47.4 μWb inward [1].

> [!question] Q3 · 3 marks · EM Practice W08 Q4
> The induced magnetic field 6.0 mm from the axis of a circular parallel-plate capacitor (plate radius 3.0 mm) is 2.0 × 10⁻⁷ T. How fast is E changing?
>
> > [!success]- Mark scheme
> > Outside the plates (r > R): B2πr = μ₀ε₀πR² dE/dt [1], so dE/dt = 2rB/(μ₀ε₀R²) [1] = 2.4 × 10¹³ V m⁻¹ s⁻¹ [1].

> [!question] Q4 · 1 mark · EM Practice W08 Q6
> How fast must the voltage across a 2.0 μF capacitor change to give a displacement current of 1.5 A?
>
> > [!success]- Mark scheme
> > $I_{d}$ = C dV/dt, so dV/dt = 1.5/2 × 10⁻⁶ = 7.5 × 10⁵ V s⁻¹ [1].

> [!question] Q5 · 2 marks · EM Practice W08 Q8
> Show that the displacement current in a parallel-plate capacitor can be written $I_{d}$ = C dV/dt.
>
> > [!success]- Mark scheme
> > $\Phi _{E}$ = EA = (V/d)A, so $I_{d}$ = ε₀ $d\Phi _{E}$/dt = (ε₀A/d) dV/dt [1] = C dV/dt [1].

> [!question] Q6 · 1 mark · EM Practice W08 Q9
> A loop with its normal at a fixed 30° to a uniform field is rotated so its normal sweeps a cone around the field. What EMF is induced?
>
> > [!success]- Mark scheme
> > Zero: the angle between the normal and B, and hence the flux BA cos θ, never changes [1].

> [!question] Q7 · 4 marks
> A metal bar 0.20 m long slides at 5.0 m s⁻¹ along rails in a 0.40 T field, in a circuit of resistance 2.0 Ω. Find the EMF, the current, the force needed to keep it moving and the power dissipated.
>
> > [!success]- Mark scheme
> > ε = Blv = 0.40 V [1]. I = ε/R = 0.20 A [1]. F = IlB = 0.016 N [1]. P = Fv = I²R = 0.080 W (your mechanical work becomes heat) [1].

> [!question] Q8 · 2 marks
> A solenoid 0.30 m long with 500 turns has cross-sectional area 4.0 cm². Find its inductance and the back EMF when the current changes at 50 A s⁻¹.
>
> > [!success]- Mark scheme
> > L = μ₀N²A/l = 4π × 10⁻⁷ × 2.5 × 10⁵ × 4 × 10⁻⁴/0.3 = 0.42 mH [1]. ε = L dI/dt = 21 mV [1].

> [!question] Q9 · 3 marks
> A rectangular loop (sides b parallel and e perpendicular to a long wire carrying I) has its near side a distance c from the wire. Find the flux, and the EMF if I = I₀ sin ωt.
>
> > [!success]- Mark scheme
> > Strips of width dr parallel to the wire: Φ = ∫(μ₀I/2πr) b dr = (μ₀Ib/2π) ln(1 + e/c) [2]. ε = −dΦ/dt = −(μ₀b/2π) ln(1 + e/c) I₀ω cos ωt [1].

> [!question] Q10 · 4 marks
> Explain why Ampère's law gives inconsistent answers for a charging capacitor, and how Maxwell fixed it.
>
> > [!success]- Mark scheme
> > Ampère's law uses the current through a surface bounded by the loop [1]; a flat surface cut by the wire encloses I, but one bulging between the plates encloses no conduction current [1]. Maxwell added the displacement current ε₀ $d\Phi _{E}$/dt [1]; between the plates $\Phi _{E}$ = Q/ε₀ so $I_{d}$ = dQ/dt = I, and both surfaces agree [1].

> [!question] Q11 · 3 marks
> A bar magnet is pushed north-pole first towards a loop. Use Lenz's law to find the direction of the induced current and the force on the magnet.
>
> > [!success]- Mark scheme
> > Flux through the loop (towards the observer side facing the magnet) increases [1]. The induced current's field must oppose this, so the loop's face nearest the magnet acts as a north pole: current anticlockwise as seen from the magnet [1]. The magnet is repelled: you must do work to push it in, which supplies the electrical energy [1].

> [!question] Q12 · 3 marks
> Compare the electric field produced by static charges with that induced by a changing magnetic field.
>
> > [!success]- Mark scheme
> > Static: conservative, ∮E·ds = 0, ∇ × E = 0; field lines start and end on charges [1]. Induced: non-conservative, ∮E·ds = ε ≠ 0, ∇ × E = −∂B/∂t [1]; field lines form closed loops and do net work on a charge going round [1].

> [!question] Q13 · 2 marks
> Why does an aluminium ring jump off a coil when the current is switched on?
>
> > [!success]- Mark scheme
> > The rising coil current increases the flux through the ring, inducing a current in it [1]; by Lenz's law its field opposes the coil's, so the ring is repelled and jumps [1].

> [!question] Q14 · 9 marks · EM Exam 2024-25 Q4
> (a) Write Faraday's law in integral form. (b) A square loop of side L in the x–y plane starts rotating about the x-axis at t = 0 with angular speed ω in a uniform field B along z. Find the induced emf as a function of time.
>
> > [!success]- Mark scheme
> > (a) ∮ E · dl = −$d\Phi _{B}$/dt [3]. (b) The normal makes angle ωt with B, so Φ = BL² cos ωt [3]; ℰ = −dΦ/dt = BωL² sin ωt [3].

> [!question] Q15 · 20 marks · EM Exam 2022-23 Q9
> A long wire carries I. A rectangular loop (side a perpendicular to the wire, side b parallel to it) has its near side a distance d from the wire. (a) (i) Give B from the wire. (ii) Find the flux through the loop. (iii) Evaluate for a = 5 cm, b = 10 cm, d = 2 cm, I = 20 A. (b) The loop moves away at speed v. (i) Find Φ(t). (ii) State Faraday's law. (iii) Find the emf. (iv) State Lenz's law. (v) Find the direction of the induced current.
>
> > [!success]- Mark scheme
> > (a)(i) B = μ₀I/(2πr) [1]. (ii) Φ = ∫ from d to d + a of (μ₀I/2πr) b dr = (μ₀Ib/2π) ln((d + a)/d) [3]. (iii) 2 × 10⁻⁷ × 20 × 0.1 × ln 3.5 = 5.01 × 10⁻⁷ Wb [2]. (b)(i) Replace d by d + vt [2]. (ii) ℰ = −dΦ/dt [2]. (iii) ℰ = (μ₀Ibv/2π)(1/(d + vt) − 1/(d + vt + a)) [3]. (iv) The induced current flows so as to oppose the change in flux that causes it [2]. (v) The flux into the page (for current upwards, loop on the right) is falling, so the induced current reinforces it: clockwise [3].

> [!question] Q16 · 30 marks · EM Exam 2021-22 Q2
> (a) Explain how a transformer changes AC voltage amplitude, including step-up and step-down. (b) Show B₀ = μ₀N₁I₁/L₁ on the axis of a long coil. (c) The coil is a spring of stiffness k; hanging mass m stretches it by ΔL₁ ≪ L₁. Show B₁ ≈ B₀(1 − mg/kL₁). (d) The mass oscillates, ΔL₁(t) = ΔL₁ sin ωt. Sketch B(t). (e) Find $\Phi _{B}$,1(t) and the back emf ℰ₁. (f) A small coil (N₂, A₂, L₂) sits on the axis inside. Find ℰ₂. (g) Is this step-up or step-down?
>
> > [!success]- Mark scheme
> > (a) An AC primary current makes a changing flux in a shared iron core; each turn gets the same dΦ/dt, so $V_{s}$/$V_{p}$ = $N_{s}$/$N_{p}$. More secondary turns steps up, fewer steps down [5]. (b) Ampère round a rectangle with one side inside: BL₁ = μ₀N₁I₁ [4]. (c) B = μ₀N₁I₁/(L₁ + ΔL₁) ≈ B₀(1 − ΔL₁/L₁), and ΔL₁ = mg/k [4]. (d) B oscillates about the offset B₀(1 − mg/kL₁) with amplitude B₀ΔL₁/L₁ and period 2π√(m/k) [5]. (e) Φ = B₁A₁ per turn; ℰ₁ = N₁ dΦ/dt in size = μ₀N₁²A₁I₁ΔL₁ω cos ωt/L₁² [5]. (f) ℰ₂ = N₂A₂ dB/dt = μ₀N₁N₂A₂I₁ΔL₁ω cos ωt/L₁² [4]. (g) ℰ₂/ℰ₁ = N₂A₂/(N₁A₁) < 1, so step-down [3].

> [!question] Q17 · 14 marks · EM Exam 2020-21 Q2a
> A helicopter at the north magnetic pole (B pointing straight down) has blades of length L spinning at ω. (i) Use Faraday's law to show the emf along one blade is BωL²/2. (ii) Get the same result from the Lorentz force. (iii) Seen from above, with anticlockwise rotation, which end is positive?
>
> > [!success]- Mark scheme
> > (i) In time dt the blade sweeps area ½L² ω dt, so dΦ/dt = ½BωL² [3] (or element dr at r has speed ωr, dℰ = Bωr dr, integrate to ½BωL²) [2]. (ii) Charges feel qv × B; equilibrium needs E = vB = ωrB along the blade; ℰ = $\int ₀^{L}$ ωBr dr = ½BωL² [4]. (iii) With B down and v anticlockwise from above, v × B points outward along the blade for positive charges, so the tip is positive and the hub negative [5].

> [!question] Q18 · 22 marks · EM Exam 2019-20 Q3b
> An ideal solenoid (length ℓ₁, N₁ turns, current I₁, area A₁) contains a small loop of area A₂ whose normal is at angle θ to the field. (i) Write the flux as a vector equation. (ii) The loop spins with θ = ωt: find the emf. (iii) Sketch ℰ(t). (iv) Find the rms power into a load R. (v) An inductor 2.0 H and capacitor 2.0 μF are added in series with R = 100 Ω. At what rotation frequency is power greatest?
>
> > [!success]- Mark scheme
> > (i) Φ = B₁ · n̂A₂, with B₁ = μ₀N₁I₁/ℓ₁ [3]. (ii) Φ = B₁A₂ cos ωt, so ℰ = ωB₁A₂ sin ωt [5]. (iii) A sine wave of amplitude ωB₁A₂ and period 2π/ω [3]. (iv) P = (ωB₁A₂)²/(2R) [5]. (v) At resonance: f = 1/(2π√(LC)) = 1/(2π × 2 × 10⁻³) = 79.6 Hz [6].

## True or false?
- The net magnetic flux through any closed surface is zero. → **True**. ∇·B = 0: no monopoles.
- A large constant magnetic flux induces a large EMF. → **False**. Only a changing flux induces an EMF.
- The minus sign in Faraday's law expresses Lenz's law. → **True**. The induced current opposes the change.
- The induced electric field is conservative. → **False**. ∮E·ds = ε ≠ 0.
- Between charging capacitor plates the displacement current equals the conduction current in the wires. → **True**. $I_{d}$ = dQ/dt.
- The force on a sliding bar on rails helps it move. → **False**. It opposes the motion (Lenz).
- A solenoid's inductance scales as N². → **True**. L = μ₀N²A/l.
- A changing electric field produces a magnetic field. → **True**. The Ampère–Maxwell law.
- Rotating a loop so its normal sweeps a cone at fixed angle to B induces an EMF. → **False**. The flux stays constant.
- The EMF of a bar rotating about one end is ½Bωl². → **True**. Integrate Bωr dr.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
