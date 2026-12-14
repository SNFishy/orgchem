---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
tags: ["phys/EM", "phys/EM/W02"]
module: "EM"
lecture: 2
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W02"]]})
```
> [!tabs]
> [[EM W02 - Electric Flux and Gauss's Law|Notes]] [[EM W02 Slides|Slides]] [[EM W02 Definitions|Defs]] [[EM W02 Equations|Eqns]] [[EM W02 Derivations|Derivs]] [[EM W02 Flashcards|Cards]] **Questions** [[EM W01 Questions|◀ W01]] [[EM W03 Questions|W03 ▶]]

# W02 · Questions

> [!lede]
> 24 exam-style questions and 11 true/false checks for Electric Flux and Gauss's Law. Practise them interactively in the [[EM Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 2, "page": "qs"})
```
> [!question] Q1 · 2 marks · EM Practice W02 Q1
> A square 3.2 mm on a side is in a uniform field of 1800 N C⁻¹ at 35° to its normal. Find the flux magnitude.
>
> > [!success]- Mark scheme
> > Φ = EA cos θ = 1800 × (3.2 × 10⁻³)² × cos 35° [1] = 1.5 × 10⁻² N m² C⁻¹ (negative if the field points inward through an outward normal) [1].

> [!question] Q2 · 2 marks · EM Practice W02 Q4
> A proton is d/2 above the centre of a square of side d. What is the flux through the square?
>
> > [!success]- Mark scheme
> > The square is one face of a cube of side d centred on the proton; by symmetry each face gets 1/6 of the total [1]: Φ = e/(6ε₀) = 3.0 × 10⁻⁹ N m² C⁻¹ [1].

> [!question] Q3 · 1 mark · EM Practice W02 Q6
> A 1.8 μC charge is at the centre of a cube 55 cm on a side. What's the net flux through its surface?
>
> > [!success]- Mark scheme
> > Φ = q/ε₀ = 1.8 × 10⁻⁶/8.85 × 10⁻¹² = 2.0 × 10⁵ N m² C⁻¹; the cube size doesn't matter [1].

> [!question] Q4 · 4 marks · EM Practice W02 Q7
> A 2.5 m × 3.0 m × 2.0 m bathroom has a field of 600 N C⁻¹ pointing inwards perpendicular to every wall, floor and ceiling. Find the charge density in the air and the number of excess electrons per m³.
>
> > [!success]- Mark scheme
> > Total area = 2(7.5 + 5 + 6) = 37 m²; Φ = −600 × 37 = −2.22 × 10⁴ N m² C⁻¹ [1]. q = ε₀Φ = −1.97 × 10⁻⁷ C [1]. ρ = q/V = −1.97 × 10⁻⁷/15 = −1.3 × 10⁻⁸ C m⁻³ [1]; n = 1.3 × 10⁻⁸/e = 8.2 × 10¹⁰ m⁻³ [1].

> [!question] Q5 · 2 marks · EM Practice W02 Q12
> A charge q sits at one corner of a Gaussian cube. What is the flux through (a) each of the three faces meeting at that corner and (b) each of the other three faces?
>
> > [!success]- Mark scheme
> > (a) Zero: the field lies along those faces, parallel to them [1]. (b) Eight such cubes would surround q, so this cube gets q/8ε₀, shared equally by the three far faces: q/(24ε₀) each [1].

> [!question] Q6 · 2 marks · EM Practice W02 Q14
> A conducting sphere of diameter 1.2 m has surface charge density 8.1 μC m⁻². Find its charge and the flux leaving its surface.
>
> > [!success]- Mark scheme
> > Q = σ4πr² = 8.1 × 10⁻⁶ × 4π × 0.36 = 3.7 × 10⁻⁵ C [1]. Φ = Q/ε₀ = 4.1 × 10⁶ N m² C⁻¹ [1].

> [!question] Q7 · 2 marks · EM Practice W02 Q16
> An electron is released 9.0 cm from a long rod with λ = 6.0 μC m⁻¹. Find its initial acceleration.
>
> > [!success]- Mark scheme
> > E = λ/(2πε₀r) = 1.2 × 10⁶ N C⁻¹ [1]; a = eE/m = 2.1 × 10¹⁷ m s⁻² [1].

> [!question] Q8 · 2 marks · EM Practice W02 Q17
> A thin-walled metal tube of radius 3.00 cm carries λ = 2.00 × 10⁻⁸ C m⁻¹. Find E at r = R/2 and r = 2R.
>
> > [!success]- Mark scheme
> > Inside: no enclosed charge, E = 0 [1]. Outside: E = λ/(2πε₀ × 0.06) = 6.0 × 10³ N C⁻¹ [1].

> [!question] Q9 · 2 marks · EM Practice W02 Q18
> Two large parallel metal plates carry ±7.00 × 10⁻²² C m⁻² on their inner faces. Find E to the left, to the right and between them.
>
> > [!success]- Mark scheme
> > Outside the fields of the two sheets cancel: 0 on both sides [1]. Between they add: σ/ε₀ = 7.9 × 10⁻¹¹ N C⁻¹, pointing from + to − [1].

> [!question] Q10 · 3 marks · EM Practice W02 Q19
> A hole of radius 1.80 cm is cut in an infinite sheet with σ = 4.50 pC m⁻². Find E on the axis at z = 2.56 cm.
>
> > [!success]- Mark scheme
> > Superposition: infinite sheet minus a disk the size of the hole [1]: E = σ/2ε₀ − (σ/2ε₀)(1 − z/√(z² + R²)) = (σ/2ε₀) z/√(z² + R²) [1] = 0.254 × 0.818 = 0.208 N C⁻¹ along +z [1].

> [!question] Q11 · 2 marks · EM Practice W02 Q21
> Concentric shells of radii 10.0 cm and 15.0 cm carry 4.00 × 10⁻⁸ C and 2.00 × 10⁻⁸ C. Find E at r = 12.0 cm and 20.0 cm.
>
> > [!success]- Mark scheme
> > r = 12 cm encloses only the inner shell: E = k × 4 × 10⁻⁸/0.12² = 2.5 × 10⁴ N C⁻¹ [1]. r = 20 cm encloses both: E = k × 6 × 10⁻⁸/0.2² = 1.35 × 10⁴ N C⁻¹ [1].

> [!question] Q12 · 5 marks
> Use Gauss's law to find the field inside and outside a uniformly charged solid sphere of radius a and total charge Q, and sketch E(r).
>
> > [!success]- Mark scheme
> > Spherical Gaussian surface radius r: ∮E·da = E4πr² [1]. Outside: $Q_{\text{enc}}$ = Q, E = Q/(4πε₀r²) [1]. Inside: $Q_{\text{enc}}$ = Qr³/a³ [1], E = Qr/(4πε₀a³) [1]. Sketch: linear rise to a maximum at r = a, then 1/r² fall [1].

> [!question] Q13 · 4 marks
> Use Gauss's law to find the field of an infinite line of charge λ. Why doesn't the length of your Gaussian surface matter?
>
> > [!success]- Mark scheme
> > Cylinder radius r, length l coaxial with the line; E radial, so the ends contribute 0 and the side gives E2πrl [2]. $Q_{\text{enc}}$ = λl, so E = λ/(2πε₀r) [1]. l cancels: a longer cylinder encloses proportionally more charge and has proportionally more area [1].

> [!question] Q14 · 4 marks
> Explain why the electric field inside a conductor in equilibrium is zero and why any net charge must lie on its surface.
>
> > [!success]- Mark scheme
> > Free charges move in response to any field, shifting until their own field exactly cancels the external one, so E = 0 inside at equilibrium [2]. Then the flux through any Gaussian surface drawn inside the metal is zero [1], so by Gauss's law the enclosed charge is zero: all net charge sits on the outer surface [1].

> [!question] Q15 · 2 marks
> Gauss's law is true for any closed surface. Why can't we always use it to find E?
>
> > [!success]- Mark scheme
> > The integral ∮E·da only simplifies to E × area if E has the same magnitude everywhere on the surface and is everywhere parallel or perpendicular to it [1]; without that symmetry we can't take E out of the integral, so we only learn the total flux, not E [1].

> [!question] Q16 · 2 marks
> In a region E = (3x² î) N C⁻¹ (x in m). Find the charge density at x = 2 m.
>
> > [!success]- Mark scheme
> > ∇·E = ∂(3x²)/∂x = 6x = 12 N C⁻¹ m⁻¹ [1]; ρ = ε₀∇·E = 1.06 × 10⁻¹⁰ C m⁻³ [1].

> [!question] Q17 · 3 marks
> Why does only the outermost pie tin fly off a Van de Graaff dome at a time?
>
> > [!success]- Mark scheme
> > All charge on a conductor moves to its outer surface [1]. Only the top tin is on the outside of the combined conductor, so only it gains charge and is repelled [1]; the tins beneath are "inside" and stay neutral until the one above has gone [1].

> [!question] Q18 · 2 marks · EM Homework 1 Q2
> A point charge +Q sits near an open surface that subtends a solid angle of 0.5 sr at the charge. Find the flux through the surface.
>
> > [!success]- Mark scheme
> > The fraction of all field lines passing through is Ω/4π [1], so Φ = (Q/ε₀)(0.5/4π) = Q/(8πε₀) [1].

> [!question] Q19 · 2 marks · EM Homework 1 Q3
> A point charge +Q is at the centre of a hollow cube. Find the flux through each face and the solid angle each face subtends.
>
> > [!success]- Mark scheme
> > Total Q/ε₀ shared equally by six faces: Q/(6ε₀) each [1]. Each face subtends 4π/6 = 2π/3 sr [1].

> [!question] Q20 · 5 marks · EM Homework 2 Q2
> (a) State Gauss's law in words and integral form. (b) Two concentric thin conducting shells, radii R₁ < R₂; the inner one carries +Q. What must the outer carry for E = 0 outside? Find E inside the inner shell and the potential difference between the shells.
>
> > [!success]- Mark scheme
> > (a) The total flux out of any closed surface equals the enclosed charge over ε₀: ∮E·da = $Q_{\text{enc}}$/ε₀ [1]. (b) For E = 0 at r > R₂, $Q_{\text{enc}}$ = 0, so the outer shell carries −Q [1]. For r < R₁ no charge is enclosed: E = 0 [1]. Between: E = Q/(4πε₀r²) [1]; ΔV = V₁ − V₂ = (Q/4πε₀)(1/R₁ − 1/R₂) [1].

> [!question] Q21 · 5 marks · EM PST2 Q2
> A 1 cm silver cube sits in a uniform field E perpendicular to face A (density 10 500 kg m⁻³, atomic mass 108 u, one free electron per atom). (a) Describe the charge and field inside. (b) Use a Gaussian surface to find σ on face A. (c) Find the largest external field before a field appears inside.
>
> > [!success]- Mark scheme
> > (a) Free electrons move against E, leaving face A negative and the opposite face positive; their field cancels E, so $E_{\text{inside}}$ = 0 for any field the electrons can screen [1]. (b) A pillbox through face A: E outside, zero inside, so σ = ε₀E [1]. (c) Screening fails once every free electron has piled onto the face: n = 10 500/(108 × 1.67 × 10⁻²⁷) = 5.8 × 10²⁸ m⁻³ [1]; $\sigma _{\text{max}}$ = ned = 5.8 × 10²⁸ × 1.6 × 10⁻¹⁹ × 0.01 = 9.3 × 10⁷ C m⁻² [1]; $E_{\text{max}}$ = $\sigma _{\text{max}}$/ε₀ ≈ 1.06 × 10¹⁹ N C⁻¹ [1].

> [!question] Q22 · 20 marks · EM Exam 2023-24 Q5
> An infinite non-conducting slab of thickness T, centred on z = 0, has ρ = β|z|. (a) State Gauss's law in words and integral form. (b) With a cylindrical Gaussian surface along z, symmetric about z = 0, express E in terms of $q_{\text{int}}$ and $A_{\text{end}}$. (c) Find $q_{\text{int}}$(z). (d–f) Find E for z < −T/2, z > T/2 and −T/2 < z < T/2. (g) Show the fields match at the boundaries.
>
> > [!success]- Mark scheme
> > (a) The flux of E through a closed surface equals the enclosed charge over ε₀: ∮E · dA = $q_{\text{int}}$/ε₀ [3]. (b) Flux only leaves the two ends: $2EA_{\text{end}}$ = $q_{\text{int}}$/ε₀, so E = $q_{\text{int}}$/($2\varepsilon ₀A_{\text{end}}$) [3]. (c) $q_{\text{int}}$ = $2\beta A_{\text{end}}$ $\int ₀^{z}$ z' dz' = $\beta A_{\text{end}}$ z² [3]. (d, e) Outside, all charge is enclosed: $q_{\text{int}}$ = $\beta A_{\text{end}}$ T²/4, so |E| = βT²/(8ε₀), pointing away from the slab (−z below, +z above) [4]. (f) Inside, |E| = βz²/(2ε₀), pointing away from z = 0 [4]. (g) At |z| = T/2 the inside result gives β(T/2)²/(2ε₀) = βT²/(8ε₀), matching [3].

> [!question] Q23 · 8 marks · EM Exam 2022-23 Q7b
> A non-conducting sphere of radius R has ρ = B/r inside and 0 outside. (i) Find the total charge using shells of thickness dr. (ii) Find $E_{r}$ inside and outside. (iii) Sketch $E_{r}$.
>
> > [!success]- Mark scheme
> > (i) dQ = (B/r) 4πr² dr, Q = $\int ₀^{R}$ 4πBr dr = 2πBR² [3]. (ii) Inside, Q(r) = 2πBr², so E = Q(r)/(4πε₀r²) = B/(2ε₀), constant [2]. Outside, E = 2πBR²/(4πε₀r²) = BR²/(2ε₀r²) [2]. (iii) Flat at B/2ε₀ up to R, then falling as 1/r² [1].

> [!question] Q24 · 25 marks · EM Exam 2019-20 Q1
> (a) Define electric flux and state Gauss's law in integral form. (b) A charge +Q sits at the centre of a regular tetrahedron. Find the flux through each face. (c) A long wire with charge per length λ lies on the z-axis. (i) Show E = λ/(2πε₀r) and give its direction for λ > 0. (ii) A second identical wire runs parallel at distance d: find the force per unit length on it. (iii) The second wire is turned to run along x, closest distance still d. Find the force on an element dx at distance x from the closest point. (iv) Show the total force is λ²/(2ε₀) and give its direction. (∫ du/(1 + u²) from −∞ to ∞ = π.)
>
> > [!success]- Mark scheme
> > (a) Φ = ∫E · dA; ∮E · dA = $Q_{\text{enc}}$/ε₀ [3]. (b) By symmetry each face gets a quarter: Q/(4ε₀) [3]. (c)(i) Gauss cylinder: E · 2πrL = λL/ε₀, radially outward [4]. (ii) F/L = λE = λ²/(2πε₀d), repulsive [3]. (iii) |dF| = λ² dx/(2πε₀√(x² + d²)), directed radially away from the first wire: along (−x î + d ĵ)/√(x² + d²) taking the second wire at y = d [5]. (iv) The x parts cancel by symmetry; $F_{y}$ = (λ²d/2πε₀)∫dx/(x² + d²) = (λ²d/2πε₀)(π/d) = λ²/(2ε₀), directly away from the first wire [7].

## True or false?
- Gauss's law holds for any closed surface. → **True**. It is only useful for finding E when there's symmetry.
- The flux through a Gaussian sphere around a point charge depends on its radius. → **False**. The r² cancels: Φ = Q/ε₀.
- Charges outside a closed surface contribute no net flux. → **True**. Their lines go in and come out again.
- The field inside a uniformly charged solid sphere is zero. → **False**. It rises linearly, E = ρr/3ε₀; it's zero inside a shell.
- The field inside a thin charged spherical shell is zero. → **True**. No enclosed charge.
- The field of an infinite line falls as 1/r². → **False**. It falls as 1/r.
- The field just outside a conductor is σ/ε₀. → **True**. Twice the isolated-sheet value.
- Excess charge on a conductor spreads through its volume. → **False**. It sits on the outer surface.
- Negative divergence of E means negative charge density. → **True**. A sink of field lines.
- Flux through a tilted surface is EA regardless of angle. → **False**. Φ = EA cos θ.
- Between two oppositely charged plates E = σ/ε₀ and outside it is zero. → **True**. The two sheets' fields add between and cancel outside.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
