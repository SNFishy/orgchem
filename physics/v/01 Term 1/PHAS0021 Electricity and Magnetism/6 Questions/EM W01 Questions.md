---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
tags: ["phys/EM", "phys/EM/W01"]
module: "EM"
lecture: 1
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W01"]]})
```
> [!tabs]
> [[EM W01 - Charge, Coulomb's Law and Electric Field|Notes]] [[EM W01 Slides|Slides]] [[EM W01 Definitions|Defs]] [[EM W01 Equations|Eqns]] [[EM W01 Derivations|Derivs]] [[EM W01 Flashcards|Cards]] **Questions** [[EM W02 Questions|W02 ▶]]

# W01 · Questions

> [!lede]
> 29 exam-style questions and 12 true/false checks for Charge, Coulomb's Law and Electric Field. Practise them interactively in the [[EM Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 1, "page": "qs"})
```
> [!question] Q1 · 2 marks · EM Practice W01a Q1
> Charge Q is on a small sphere; a portion q is moved to a second nearby sphere. What value of q/Q maximises the force between them?
>
> > [!success]- Mark scheme
> > F ∝ q(Q − q) [1]; dF/dq = Q − 2q = 0, so q/Q = 1/2 [1].

> [!question] Q2 · 2 marks · EM Practice W01a Q3
> What separation gives a force of 5.70 N between q₁ = 26.0 μC and q₂ = −47.0 μC?
>
> > [!success]- Mark scheme
> > r = √(k|q₁q₂|/F) [1] = √(8.99 × 10⁹ × 26 × 10⁻⁶ × 47 × 10⁻⁶ / 5.70) = 1.39 m [1].

> [!question] Q3 · 1 mark · EM Practice W01a Q4
> A lightning return stroke carries 2.5 × 10⁴ A for 20 μs. How much charge is transferred?
>
> > [!success]- Mark scheme
> > q = It = 2.5 × 10⁴ × 20 × 10⁻⁶ = 0.50 C [1].

> [!question] Q4 · 2 marks · EM Practice W01a Q5
> Find the force between +3.00 μC and −1.50 μC 12.0 cm apart.
>
> > [!success]- Mark scheme
> > F = k|q₁q₂|/r² = 8.99 × 10⁹ × 4.5 × 10⁻¹² / 0.0144 [1] = 2.81 N (attractive) [1].

> [!question] Q5 · 4 marks · EM Practice W01a Q6
> Two equally charged particles 3.2 mm apart are released from rest; their initial accelerations are 7.0 and 9.0 m s⁻². The first has mass 6.3 × 10⁻⁷ kg. Find the second's mass and the charge on each.
>
> > [!success]- Mark scheme
> > Equal and opposite forces: m₂ = m₁a₁/a₂ = 6.3 × 10⁻⁷ × 7/9 = 4.9 × 10⁻⁷ kg [2]. F = m₁a₁ = 4.41 × 10⁻⁶ N = kq²/r², so q = r√(F/k) = 3.2 × 10⁻³ × √(4.41 × 10⁻⁶/8.99 × 10⁹) = 7.1 × 10⁻¹¹ C [2].

> [!question] Q6 · 4 marks · EM Practice W01a Q9
> Two identical conducting spheres 50.0 cm apart attract with 0.108 N. They're joined by a wire, which is then removed, and now they repel with 0.0360 N. The net charge is positive. Find the original charges.
>
> > [!success]- Mark scheme
> > Before: q₁q₂ = −Fr²/k = −3.00 × 10⁻¹² C² [1]. After sharing each has (q₁ + q₂)/2 and [(q₁ + q₂)/2]² = 1.00 × 10⁻¹², so q₁ + q₂ = 2.00 × 10⁻⁶ C [1]. Solve q² − 2 × 10⁻⁶ q − 3 × 10⁻¹² = 0 [1]: −1.00 μC and +3.00 μC [1].

> [!question] Q7 · 3 marks · EM Practice W01a Q14
> Two water drops each carry −1.00 × 10⁻¹⁶ C, 1.00 cm apart. Find the force and the number of excess electrons on each.
>
> > [!success]- Mark scheme
> > F = k q²/r² = 8.99 × 10⁹ × 10⁻³²/10⁻⁴ = 8.99 × 10⁻¹⁹ N [2]. n = q/e = 10⁻¹⁶/1.602 × 10⁻¹⁹ = 625 electrons [1].

> [!question] Q8 · 2 marks · EM Practice W01a Q16
> Find the force between Na⁺ and Cl⁻ ions 2.82 × 10⁻¹⁰ m apart in a salt crystal.
>
> > [!success]- Mark scheme
> > F = ke²/r² = 8.99 × 10⁹ × (1.602 × 10⁻¹⁹)² / (2.82 × 10⁻¹⁰)² [1] = 2.90 × 10⁻⁹ N [1].

> [!question] Q9 · 2 marks · EM Practice W01a Q18
> A current of 0.300 A flows through your chest for 2.00 min. How many electrons pass?
>
> > [!success]- Mark scheme
> > q = It = 0.300 × 120 = 36.0 C [1]; n = 36/1.602 × 10⁻¹⁹ = 2.25 × 10²⁰ [1].

> [!question] Q10 · 2 marks · EM Practice W01b Q3
> A Pu-239 nucleus has 94 protons spread uniformly through a sphere of radius 6.64 fm. Find the field at its surface.
>
> > [!success]- Mark scheme
> > Outside a spherical distribution it acts like a point charge: E = k(94e)/R² [1] = 8.99 × 10⁹ × 1.506 × 10⁻¹⁷/(6.64 × 10⁻¹⁵)² = 3.07 × 10²¹ N C⁻¹, radially outward [1].

> [!question] Q11 · 1 mark · EM Practice W01b Q5
> A point charge makes a field of 2.0 N C⁻¹ at 50 cm. What is its charge?
>
> > [!success]- Mark scheme
> > q = Er²/k = 2.0 × 0.25/8.99 × 10⁹ = 5.6 × 10⁻¹¹ C [1].

> [!question] Q12 · 5 marks · EM Practice W01b Q14
> A ring of charge Q = 4.00 μC and radius R = 2.00 cm lies in the xy-plane. Find E at (a) z = 0 and (b) z → ∞, (c) the z where E is maximum, and (d) that maximum.
>
> > [!success]- Mark scheme
> > E = kQz/(z² + R²)${}^{3/2}$. (a) 0 [1]. (b) 0 [1]. (c) dE/dz = 0 gives z = R/√2 = 1.41 cm [1]. (d) $E_{\text{max}}$ = kQ(R/√2)/(3R²/2)${}^{3/2}$ = 0.385 kQ/R² [1] = 0.385 × 8.99 × 10⁷ = 3.46 × 10⁷ N C⁻¹ [1].

> [!question] Q13 · 2 marks · EM Practice W01b Q15
> A disk of radius 2.5 cm has σ = 5.3 μC m⁻². Find the field on its axis 12 cm away.
>
> > [!success]- Mark scheme
> > E = (σ/2ε₀)(1 − z/√(z² + R²)) [1] = 2.99 × 10⁵ × (1 − 0.12/0.1226) = 6.3 × 10³ N C⁻¹ [1].

> [!question] Q14 · 2 marks · EM Practice W01b Q16
> At what distance along the axis of a charged disk of radius 0.600 m is the field half its value at the centre?
>
> > [!success]- Mark scheme
> > Need 1 − z/√(z² + R²) = 1/2, so z/√(z² + R²) = 1/2 [1], z = R/√3 = 0.346 m [1].

> [!question] Q15 · 3 marks · EM Practice W01b Q18
> In Millikan's experiment an oil drop of radius 1.64 μm and density 0.851 g cm⁻³ is held still by a downward field of 1.92 × 10⁵ N C⁻¹. Find its charge in units of e.
>
> > [!success]- Mark scheme
> > m = ρ(4/3)πr³ = 851 × 4.19 × (1.64 × 10⁻⁶)³ = 1.57 × 10⁻¹⁴ kg [1]. qE = mg so q = 1.54 × 10⁻¹³/1.92 × 10⁵ = 8.0 × 10⁻¹⁹ C [1] = 5e (the drop is negative, since the force is upwards against a downward field) [1].

> [!question] Q16 · 4 marks · EM Practice W01b Q19
> An electron at 5.00 × 10⁶ m s⁻¹ moves along a field line into a retarding field of 1.00 × 10³ N C⁻¹. (a) How far does it go before stopping? (b) How long does that take? (c) If the field region is only 8.00 mm long, what fraction of its KE is lost?
>
> > [!success]- Mark scheme
> > a = eE/m = 1.76 × 10¹⁴ m s⁻² [1]. (a) d = v²/2a = 7.12 cm [1]. (b) t = v/a = 2.84 × 10⁻⁸ s [1]. (c) KE lost ∝ distance: 8.00/71.2 = 11.2 % [1].

> [!question] Q17 · 3 marks · EM Practice W01b Q20
> A dipole of charges ±2e separated by 0.78 nm is in a 3.4 × 10⁶ N C⁻¹ field. Find the torque when p is parallel, perpendicular and antiparallel to E.
>
> > [!success]- Mark scheme
> > p = 2e × 0.78 × 10⁻⁹ = 2.50 × 10⁻²⁸ C m [1]. τ = pE sin θ: parallel 0, perpendicular 8.5 × 10⁻²² N m, antiparallel 0 [2].

> [!question] Q18 · 6 marks
> Derive the electric field on the axis of a uniformly charged disk of radius R and surface density σ, and show it reduces to the correct limits for z ≫ R and R ≫ z.
>
> > [!success]- Mark scheme
> > Rings of radius r, width dr: dq = σ2πr dr; only axial components survive [1]. $dE_{z}$ = (σz/2ε₀) r dr/(r² + z²)${}^{3/2}$ [1]. Integrating 0 → R: E = (σ/2ε₀)(1 − z/√(z² + R²)) [2]. R ≫ z: E → σ/2ε₀ (infinite sheet) [1]. z ≫ R: binomial expansion gives E → Q/(4πε₀z²) (point charge) [1].

> [!question] Q19 · 4 marks
> Show that the field on the axis of a dipole falls off as 1/z³ at large distances.
>
> > [!success]- Mark scheme
> > E = kq[1/(z − d/2)² − 1/(z + d/2)²] [1]. Factor kq/z² and expand for d ≪ z: (1 ∓ d/2z)⁻² ≈ 1 ± d/z [1]. Bracket ≈ 2d/z [1], so E ≈ 2kqd/z³ = p/(2πε₀z³) [1].

> [!question] Q20 · 3 marks
> Explain why a dipole in a uniform field feels a torque but no net force, and state where its energy is lowest.
>
> > [!success]- Mark scheme
> > The forces on +q and −q are qE and −qE, equal and opposite, so they sum to zero [1]. They act at different points, forming a couple with torque τ = p × E = pE sin θ [1]. U = −pE cos θ is lowest when p is aligned with E (stable equilibrium) [1].

> [!question] Q21 · 4 marks
> List four properties of electric field lines.
>
> > [!success]- Mark scheme
> > They start on positive and end on negative charges (or infinity) [1]. The field is tangent to them [1]. Their density shows field strength [1]. They never cross [1].

> [!question] Q22 · 3 marks · EM Homework 1 Q1ab
> Point charges +q₁ at (−a, 0) and +q₂ at (+a, 0). (a) Find the field at the origin. (b) If q₁ = q and q₂ = 3q, where on the x-axis are the two fields equal and opposite?
>
> > [!success]- Mark scheme
> > (a) E = (q₁ − q₂)/(4πε₀a²) î [1]. (b) Need q/(a + x)² = 3q/(a − x)², giving x² + 4ax + a² = 0, x = (−2 ± √3)a [1]; only x = −0.268a has the fields opposite (at −3.73a they point the same way) [1].

> [!question] Q23 · 4 marks · EM Homework 1 Q1c
> Two charges +q sit at (±a, 0). A charge Q of mass m is displaced slightly to (x, 0), x ≪ a. Show it moves in SHM with f = (1/2π)√(qQ/(πε₀a³m)) i.e. f = [qQ/(4π³ε₀a³m)]${}^{1/2}$.
>
> > [!success]- Mark scheme
> > Net force F = (qQ/4πε₀)[1/(a + x)² − 1/(a − x)²] [1]. Expand for x ≪ a: (1 ± x/a)⁻² ≈ 1 ∓ 2x/a, so F ≈ −qQx/(πε₀a³) [1]: a restoring force ∝ −x, so SHM [1]. ω² = qQ/(πε₀a³m), f = ω/2π = [qQ/(4π³ε₀a³m)]${}^{1/2}$ [1].

> [!question] Q24 · 4 marks · EM Homework 1 Q4
> A plastic wire with charge density λ is bent into a quarter circle of radius r (subtending 90° at the centre, symmetric about the y-axis). Show the field at the centre is λ/(2√2 πε₀r).
>
> > [!success]- Mark scheme
> > Element dq = λr dθ gives |dE| = λ dθ/(4πε₀r) [1]. x-components cancel by symmetry [1]. $E_{y}$ = (λ/4πε₀r)$\int _{45°}^{135°}$ sin θ dθ = (λ/4πε₀r)√2 [1] = λ/(2√2 πε₀r), pointing in −y (away from the arc) [1].

> [!question] Q25 · 4 marks · EM PST1 Q1
> Three positive charges sit at three corners of a square of side d. Take axes along the diagonals through the centre: Q1 = Q at the +x corner, Q3 = 2Q at the −x corner, Q2 = 3Q at the +y corner. Find E at the centre, and say where a fourth charge Q4 = Q must go to make the field there zero.
>
> > [!success]- Mark scheme
> > Each charge is d/√2 from the centre, so each field has size $Q_{i}$/(4πε₀ · d²/2) = $Q_{i}$/(2πε₀d²), pointing away from its charge [1]. E = [(−Q1 + Q3) î − Q2 ĵ]/(2πε₀d²) = Q(î − 3ĵ)/(2πε₀d²), size √10 Q/(2πε₀d²) [1]. Q4 must give the opposite field, Q(−î + 3ĵ)/(2πε₀d²), so it sits on the line through the centre along (î − 3ĵ) direction (its field points away from it) [1]. Q/(4πε₀r²) = √10 Q/(2πε₀d²) gives r = d/√(2√10) ≈ 0.40d [1].

> [!question] Q26 · 4 marks · EM PST1 Q4
> A sheet of charge lies in the plane z = −3 m over −2 ≤ x ≤ 2 m, −2 ≤ y ≤ 2 m, with σ = 2(x² + y² + 9)${}^{3/2}$ nC m⁻². Find E at the origin.
>
> > [!success]- Mark scheme
> > The vector from a source point (x, y, −3) to the origin is (−x, −y, 3), with length (x² + y² + 9)${}^{1/2}$ [1]. dE = σ dA (−x, −y, 3)/(4πε₀ (x² + y² + 9)${}^{3/2}$) = (2 × 10⁻⁹/4πε₀)(−x, −y, 3) dx dy, because the density cancels the denominator [1]. The x and y parts integrate to zero by symmetry [1]. $E_{z}$ = 8.99 × 10⁹ × 2 × 10⁻⁹ × 3 × (4 × 4) = 864 V m⁻¹, so E = 864 k̂ V m⁻¹ [1].

> [!question] Q27 · 3 marks · EM PST1 Q2
> Show that the volume of a spherical shell with inner radius r₁ and outer radius r₂ is (4/3)π(r₂³ − r₁³), first by subtracting spheres and then by integrating dV in spherical coordinates.
>
> > [!success]- Mark scheme
> > Subtraction: (4/3)πr₂³ − (4/3)πr₁³ [1]. Integration: dV = r² sin θ dr dθ dφ [1]; ∫r² dr from r₁ to r₂ = (r₂³ − r₁³)/3, ∫sin θ dθ from 0 to π = 2, ∫dφ = 2π, giving (4/3)π(r₂³ − r₁³) [1].

> [!question] Q28 · 8 marks · EM Exam 2022-23 Q5
> A dipole of moment 0.5 e nm sits in a uniform field of 4.0 × 10⁴ N C⁻¹. Find the torque and potential energy when it is (i) parallel to the field and (ii) at 30° to it.
>
> > [!success]- Mark scheme
> > p = 0.5 × 1.602 × 10⁻¹⁹ × 10⁻⁹ = 8.0 × 10⁻²⁹ C m [1]. τ = pE sin θ: (i) 0 [1]; (ii) 1.6 × 10⁻²⁴ N m [2]. U = −pE cos θ: (i) −3.2 × 10⁻²⁴ J [2]; (ii) −2.77 × 10⁻²⁴ J [2].

> [!question] Q29 · 10 marks · EM Exam 2022-23 Q7a
> Charges of +4 μC sit at x = 0 and x = 8 m. Find E at (i) x = −2 m and (ii) x = 2 m. (iii) Where on the axis is E zero? (iv) Sketch $E_{x}$ between them.
>
> > [!success]- Mark scheme
> > kq = 8.99 × 10⁹ × 4 × 10⁻⁶ = 3.6 × 10⁴ N m² C⁻¹ [1]. (i) Both point in −x: E = −(3.6 × 10⁴/4 + 3.6 × 10⁴/100) = −9.35 × 10³ î N C⁻¹ [3]. (ii) 3.6 × 10⁴/4 − 3.6 × 10⁴/36 = +7.99 × 10³ î N C⁻¹ [3]. (iii) By symmetry, x = 4 m [1]. (iv) $E_{x}$ is large and positive near x = 0, falls through zero at 4 m, large and negative near 8 m [2].

## True or false?
- Charge is quantised in units of e. → **True**. q = ne.
- Coulomb's force falls off as 1/r. → **False**. It's inverse square, 1/r².
- The force on a charge from several others is the vector sum of the individual forces. → **True**. Superposition.
- Electric field lines can cross. → **False**. The field has one direction at each point.
- A dipole in a uniform field feels no net force. → **True**. The two forces cancel; there is only a torque.
- A dipole's field falls off as 1/r² far away. → **False**. It falls as 1/r³.
- The field of an infinite charged sheet doesn't depend on distance. → **True**. E = σ/2ε₀.
- The field at the centre of a charged ring is a maximum. → **False**. It is zero; the maximum is at z = R/√2.
- Far from a charged disk, its field looks like a point charge's. → **True**. Expand the disk formula for z ≫ R.
- Touching two identical conducting spheres shares their total charge equally. → **True**. By symmetry.
- Electrons accelerate in the direction of E. → **False**. F = qE with q negative, so opposite to E.
- A dipole's potential energy is lowest when p is parallel to E. → **True**. U = −pE cos θ.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
