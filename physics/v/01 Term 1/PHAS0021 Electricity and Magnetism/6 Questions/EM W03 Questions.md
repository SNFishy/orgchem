---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
tags: ["phys/EM", "phys/EM/W03"]
module: "EM"
lecture: 3
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W03"]]})
```
> [!tabs]
> [[EM W03 - Electric Potential and Potential Energy|Notes]] [[EM W03 Slides|Slides]] [[EM W03 Definitions|Defs]] [[EM W03 Equations|Eqns]] [[EM W03 Derivations|Derivs]] [[EM W03 Flashcards|Cards]] **Questions** [[EM W02 Questions|◀ W02]] [[EM W04 Questions|W04 ▶]]

# W03 · Questions

> [!lede]
> 22 exam-style questions and 11 true/false checks for Electric Potential and Potential Energy. Practise them interactively in the [[EM Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 3, "page": "qs"})
```
> [!question] Q1 · 2 marks · EM Practice W03 Q1
> A 12 V car battery can deliver 84 A h of charge. (a) How many coulombs is that? (b) How much energy if all of it moves through 12 V?
>
> > [!success]- Mark scheme
> > (a) 84 × 3600 = 3.0 × 10⁵ C [1]. (b) E = qV = 3.02 × 10⁵ × 12 = 3.6 × 10⁶ J [1].

> [!question] Q2 · 3 marks · EM Practice W03 Q3
> In a lightning flash the potential difference is 1.0 × 10⁹ V and 30 C is transferred. (a) What's the energy change? (b) If it all went into a 1000 kg car from rest, how fast would it go?
>
> > [!success]- Mark scheme
> > (a) ΔU = qΔV = 3.0 × 10¹⁰ J [1]. (b) ½mv² = 3 × 10¹⁰, v = √(6 × 10⁷) [1] = 7.7 × 10³ m s⁻¹ [1].

> [!question] Q3 · 2 marks · EM Practice W03 Q4
> Plates 12 cm apart exert 3.9 × 10⁻¹⁵ N on an electron between them. Find E and the potential difference.
>
> > [!success]- Mark scheme
> > E = F/e = 2.4 × 10⁴ N C⁻¹ [1]. ΔV = Ed = 2.4 × 10⁴ × 0.12 = 2.9 × 10³ V [1].

> [!question] Q4 · 2 marks · EM Practice W03 Q5
> An infinite sheet has σ = 0.10 μC m⁻². How far apart are equipotentials differing by 50 V?
>
> > [!success]- Mark scheme
> > E = σ/2ε₀ = 5.65 × 10³ V m⁻¹ [1]; Δx = ΔV/E = 8.8 mm [1].

> [!question] Q5 · 2 marks · EM Practice W03 Q7
> A conducting sphere of radius 0.15 m is at 200 V. Find its charge and surface charge density.
>
> > [!success]- Mark scheme
> > q = 4πε₀RV = 0.15 × 200/8.99 × 10⁹ = 3.3 × 10⁻⁹ C [1]. σ = q/4πR² = 1.2 × 10⁻⁸ C m⁻² [1].

> [!question] Q6 · 3 marks · EM Practice W03 Q9
> A water drop with 30 pC has surface potential 500 V. (a) What's its radius? (b) Two identical drops merge. What's the new surface potential?
>
> > [!success]- Mark scheme
> > (a) r = kq/V = 8.99 × 10⁹ × 3 × 10⁻¹¹/500 = 0.54 mm [1]. (b) Charge doubles; volume doubles so radius × $2^{1/3}$ [1]; V = 500 × 2/$2^{1/3}$ = 794 V [1].

> [!question] Q7 · 2 marks · EM Practice W03 Q10
> NH₃ has dipole moment 1.47 D (1 D = 3.34 × 10⁻³⁰ C m). Find the potential 52.0 nm away along its axis.
>
> > [!success]- Mark scheme
> > On the axis θ = 0: V = kp/r² [1] = 8.99 × 10⁹ × 4.91 × 10⁻³⁰/(52 × 10⁻⁹)² = 1.63 × 10⁻⁵ V [1].

> [!question] Q8 · 3 marks · EM Practice W03 Q12
> A rod of length 6.00 cm has λ = 3.68 pC m⁻¹. Find V on its perpendicular bisector 8.00 cm away. What if one half had −λ?
>
> > [!success]- Mark scheme
> > V = 2kλ ln[(L/2 + √((L/2)² + d²))/d] [1] = 2 × 8.99 × 10⁹ × 3.68 × 10⁻¹² × ln(1.443) = 2.43 × 10⁻² V [1]. With opposite halves, the contributions cancel exactly: V = 0 [1].

> [!question] Q9 · 3 marks
> Three charges +q, +q and −2q sit at the corners of an equilateral triangle of side a. Find the electrostatic potential energy of the arrangement.
>
> > [!success]- Mark scheme
> > Sum over the three pairs [1]: U = k[q·q + q(−2q) + q(−2q)]/a [1] = −3kq²/a [1].

> [!question] Q10 · 5 marks
> Derive the potential of a dipole (charges ±q separated by 2d) at distance r ≫ d and angle θ from its axis.
>
> > [!success]- Mark scheme
> > V = (q/4πε₀)(1/r₊ − 1/r₋) [1]; cosine rule r±² = r² + d² ∓ 2rd cos θ [1]; binomial expansion gives 1/r± ≈ (1/r)(1 ± d cos θ/r) [2]; V = 2qd cos θ/(4πε₀r²) = p cos θ/(4πε₀r²) [1].

> [!question] Q11 · 5 marks
> A ring of radius a carries charge Q. Find the potential on its axis and hence the field.
>
> > [!success]- Mark scheme
> > All charge is at distance √(x² + a²) from P [1], so V = Q/(4πε₀√(x² + a²)) [1]. E = −∇V; by symmetry only $E_{x}$ survives [1]: $E_{x}$ = −dV/dx = Qx/[4πε₀(x² + a²)${}^{3/2}$] [1]. For x ≫ a, V → Q/(4πε₀x), a point charge [1].

> [!question] Q12 · 3 marks
> The field inside a conductor is zero. Does that mean the potential inside is zero? Explain.
>
> > [!success]- Mark scheme
> > No [1]. E = −∇V = 0 means V doesn't change with position [1], so V is constant throughout the conductor (equal to its surface value), not necessarily zero [1].

> [!question] Q13 · 3 marks
> Why is it usually easier to calculate V than E for a continuous charge distribution?
>
> > [!success]- Mark scheme
> > V is a scalar, so contributions just add as numbers [1]; E is a vector, so each piece's components must be resolved and integrated separately [1]. E can then be found by differentiating, E = −∇V [1].

> [!question] Q14 · 2 marks
> Why is sitting in a car one of the safest places during a lightning storm?
>
> > [!success]- Mark scheme
> > The car body is a conducting shell, so the field inside it is zero and no current is driven through you [1]; the current flows around the outside and exits via the ground/tyres (don't touch the doors) [1].

> [!question] Q15 · 4 marks · EM Homework 2 Q1
> Find the work done moving unit charge through a uniform field E = (E₁, E₂, E₃) from O(0,0,0) to P(x,0,z) along (1) the straight line, (2) O → (x,0,0) → P, (3) O → (0,y,0) → (0,y,z) → P. What principle does this show?
>
> > [!success]- Mark scheme
> > W = −∫E·ds. Path 1: −(xE₁ + zE₃) [1]. Path 2: −xE₁ − zE₃ [1]. Path 3: −yE₂ − zE₃ − (xE₁ − yE₂) = −(xE₁ + zE₃) [1]. All equal: the electrostatic field is conservative, so the work is path-independent [1].

> [!question] Q16 · 5 marks · EM PST2 Q1
> Two long parallel insulating wires of radius a, carrying +λ and −λ per unit length, have centres a distance d apart. (a) Use Gauss's law to find E at distance r from the + wire on the line joining them. (b) Show the potential difference between the nearest surfaces is (λ/πε₀) ln((d − a)/a). (c) Which surface has the higher energy per unit charge?
>
> > [!success]- Mark scheme
> > (a) Gauss on a cylinder: one wire gives λ/(2πε₀r) [1]. Between the wires both fields point from + to −, so E = λ/(2πε₀r) + λ/(2πε₀(d − r)) [1]. (b) ΔV = ∫ from a to d − a of E dr = (λ/2πε₀)[ln r − ln(d − r)] from a to d − a [1] = (λ/2πε₀) · 2 ln((d − a)/a) = (λ/πε₀) ln((d − a)/a) [1]. (c) The positive wire's surface is at higher potential, so a positive charge has more energy per unit charge there [1].

> [!question] Q17 · 4 marks · EM PST2 Q3
> V = Ax²y² + Byz² + C. (a) Find E. (b) Use Poisson's equation to find ρ(x, y, z).
>
> > [!success]- Mark scheme
> > (a) E = −∇V [1] = −(2Axy², 2Ax²y + Bz², 2Byz) [1]. (b) ∇²V = −ρ/ε₀ [1]; ∇²V = 2Ay² + 2Ax² + 2By, so ρ = −ε₀(2Ax² + 2Ay² + 2By) [1].

> [!question] Q18 · 30 marks · EM Exam 2024-25 Q5
> (a) Explain what a potential difference between two points means. (b) Does a released electron move to higher or lower potential? Explain with a diagram and an equation. (c) A cloud and the ground differ by 2.3 × 10⁹ V. Find the change in an electron's potential energy between them. (d) Derive V(r) for a spherical shell of radius R with charge Q, and sketch it from r = 0 to r ≫ R. (e) Two concentric conducting shells have radii a < b. The outer has charge Q and the inner is grounded. Find the charge q on the inner shell.
>
> > [!success]- Mark scheme
> > (a) The work done per unit charge to move a test charge between the points [3]. (b) E = −∇V points to lower potential; F = qE with q < 0 points against E, so the electron moves towards higher potential (lowering its energy qV) [7]. (c) ΔU = eΔV = 1.602 × 10⁻¹⁹ × 2.3 × 10⁹ = 3.68 × 10⁻¹⁰ J [4]. (d) Outside, by Gauss the shell acts as a point charge: V = Q/(4πε₀r). Inside E = 0, so V is constant and equals the surface value Q/(4πε₀R). Sketch: flat to R, then falls as 1/r [10]. (e) V(a) = q/(4πε₀a) + Q/(4πε₀b) = 0, so q = −Qa/b [6].

> [!question] Q19 · 6 marks · EM Exam 2023-24 Q1
> E = −3x² î − 3y² ĵ. (a) Explain "conservative field". (b) Confirm E is conservative by computing ∮E · ds round the square A(0,0,0) → B(1,0,0) → C(1,1,0) → D(0,1,0) → A.
>
> > [!success]- Mark scheme
> > (a) Its line integral between two points does not depend on the path, so the integral round any closed loop is zero (no net work, energy conserved) [2]. (b) AB: ∫−3x² dx from 0 to 1 = −1. BC: ∫−3y² dy from 0 to 1 = −1. CD: ∫−3x² dx from 1 to 0 = +1. DA: ∫−3y² dy from 1 to 0 = +1. Total 0, so E is conservative [4].

> [!question] Q20 · 6 marks · EM Exam 2023-24 Q4
> (a) Define the electrostatic potential energy of a system of point charges. (b) Four charges +q sit at the corners of a square of side d. Show U = (q²/4πε₀d)(4 + √2).
>
> > [!success]- Mark scheme
> > (a) The work needed to bring the charges in from infinite separation to their positions: U = Σ over distinct pairs $q_{i}$ $q_{j}$/(4πε₀ $r_{ij}$) [2]. (b) There are 4 side pairs at distance d and 2 diagonal pairs at √2 d [2]. U = (q²/4πε₀)(4/d + 2/(√2 d)) = (q²/4πε₀d)(4 + √2) [2].

> [!question] Q21 · 5 marks · EM Exam 2022-23 Q2
> (a) State the electrostatic potential energy U of N charges $q_{i}$ at positions $r_{i}$. (b) Explain what it means and outline how the formula is derived.
>
> > [!success]- Mark scheme
> > (a) U = Σ over distinct pairs $q_{i}$ $q_{j}$/($4\pi \varepsilon ₀r_{ij}$), or equivalently ½ Σ over i ≠ j of the same [2]. (b) It is the work needed to assemble the charges from infinity. Bring them in one at a time: each new charge does work $q_{k}$ × (potential of the ones already placed); summing gives each pair once [3].

> [!question] Q22 · 12 marks · EM Exam 2019-20 Q2a
> (i) State Gauss's law in differential form and show ∇²V = −ρ/ε₀. (ii) Between x = −L/2 and L/2, V = αx². Find ρ. (iii) Outside that region ρ = 0. Find V for x > L/2, given V and E are continuous at x = L/2.
>
> > [!success]- Mark scheme
> > (i) ∇ · E = ρ/ε₀, and E = −∇V, so ∇²V = −ρ/ε₀ [4]. (ii) d²V/dx² = 2α, so ρ = −2ε₀α [3]. (iii) With no charge V is linear: V = Ax + B. Match V(L/2) = αL²/4 and slope αL: V = αL(x − L/4) [5].

## True or false?
- Electric potential is a scalar. → **True**. So potentials from several charges just add algebraically.
- Where E = 0, V must be zero. → **False**. V is constant there, not necessarily zero.
- E points from high potential to low potential. → **True**. E = −∇V.
- The work done moving a charge in an electrostatic field depends on the path. → **False**. It's conservative: only endpoints matter.
- The dipole potential falls off as 1/r². → **True**. One power faster than a point charge.
- The dipole potential is largest on its perpendicular bisector. → **False**. It is zero there (cos 90° = 0).
- E is perpendicular to equipotential surfaces. → **True**. No work is done moving along an equipotential.
- Pushing a proton towards a positive charge decreases its potential energy. → **False**. It increases U; we do positive work.
- 1 eV equals 1.602 × 10⁻¹⁹ J. → **True**. Energy of charge e through 1 V.
- A conductor in equilibrium is an equipotential. → **True**. E = 0 inside.
- The potential energy of three charges is the sum over each charge's potential at the origin. → **False**. It's the sum over all pairs $q_{i}$ $q_{j}$/$r_{ij}$.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
