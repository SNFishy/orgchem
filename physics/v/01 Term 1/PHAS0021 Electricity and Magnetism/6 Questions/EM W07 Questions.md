---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
tags: ["phys/EM", "phys/EM/W07"]
module: "EM"
lecture: 7
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W07"]]})
```
> [!tabs]
> [[EM W07 - Magnetic Fields due to Currents and Magnetism in Matter|Notes]] [[EM W07 Slides|Slides]] [[EM W07 Definitions|Defs]] [[EM W07 Equations|Eqns]] [[EM W07 Derivations|Derivs]] [[EM W07 Flashcards|Cards]] **Questions** [[EM W06 Questions|◀ W06]] [[EM W08 Questions|W08 ▶]]

# W07 · Questions

> [!lede]
> 22 exam-style questions and 12 true/false checks for Magnetic Fields due to Currents and Magnetism in Matter. Practise them interactively in the [[EM Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 7, "page": "qs"})
```
> [!question] Q1 · 2 marks · EM Practice W07 Q1
> A compass is 6.1 m below a power line carrying 100 A. Find the line's field there. Will it seriously affect the compass if Earth's horizontal field is 20 μT?
>
> > [!success]- Mark scheme
> > B = μ₀I/(2πr) = 2 × 10⁻⁷ × 100/6.1 = 3.3 μT [1]. That's ~16 % of Earth's field: a noticeable error, so yes [1].

> [!question] Q2 · 2 marks · EM Practice W07 Q2
> Earth's 39 μT field is horizontal and points north. The net field is zero 8.0 cm above a long horizontal wire. Find the current's size and direction.
>
> > [!success]- Mark scheme
> > μ₀I/(2πr) = 39 μT ⇒ I = 39 × 10⁻⁶ × 0.08/(2 × 10⁻⁷) = 16 A [1]. The wire's field above it must point south, so the current flows from west to east [1].

> [!question] Q3 · 2 marks · EM Practice W07 Q8
> A uniform current density of 15 A m⁻² flows along +z. Find ∮B·ds around the triangle (4d,0,0) → (4d,3d,0) → (0,0,0) → back, with d = 20 cm.
>
> > [!success]- Mark scheme
> > Area = ½ × 4d × 3d = 6d² = 0.24 m², so $I_{\text{enc}}$ = 3.6 A [1]. ∮B·ds = $\mu ₀I_{\text{enc}}$ = 4.5 × 10⁻⁶ T m (sign set by the loop's direction: this one is anticlockwise seen from +z, so positive) [1].

> [!question] Q4 · 4 marks · EM Practice W07 Q9
> A long cylindrical conductor of radius 2.00 cm carries a uniform 170 A. Find B at r = 0, 1.00, 2.00 and 4.00 cm.
>
> > [!success]- Mark scheme
> > r = 0: 0 [1]. r = 1 cm: μ₀Ir/(2πa²) = 0.85 mT [1]. r = 2 cm: μ₀I/(2πa) = 1.7 mT [1]. r = 4 cm: μ₀I/(2πr) = 0.85 mT [1].

> [!question] Q5 · 2 marks
> Two long parallel wires 5.0 cm apart carry 10 A and 20 A in the same direction. Find the force per metre and say whether it is attractive or repulsive.
>
> > [!success]- Mark scheme
> > F/L = μ₀I₁I₂/(2πd) = 2 × 10⁻⁷ × 200/0.05 = 8.0 × 10⁻⁴ N m⁻¹ [1], attractive (parallel currents) [1].

> [!question] Q6 · 2 marks
> A solenoid 0.50 m long has 1000 turns and carries 2.0 A. Find the field inside.
>
> > [!success]- Mark scheme
> > n = 2000 m⁻¹ [1]; B = μ₀nI = 4π × 10⁻⁷ × 2000 × 2 = 5.0 mT [1].

> [!question] Q7 · 5 marks
> Use Ampère's law to find the field inside and outside a long straight wire of radius R carrying uniform current I, and sketch B(r).
>
> > [!success]- Mark scheme
> > Circular Amperian loop: ∮B·ds = B2πr by symmetry [1]. Outside: $I_{\text{enc}}$ = I, B = μ₀I/2πr [1]. Inside: $I_{\text{enc}}$ = Ir²/R² [1], B = μ₀Ir/2πR² [1]. Sketch: linear rise to the surface, 1/r fall outside [1].

> [!question] Q8 · 4 marks
> Derive the field inside a long ideal solenoid with n turns per unit length.
>
> > [!success]- Mark scheme
> > Rectangular loop of length h, one long side inside along the axis, one outside [1]. Only the inside side contributes: ∮B·ds = Bh (B ≈ 0 outside, B ⟂ short sides) [1]. $I_{\text{enc}}$ = nhI [1]. B = μ₀nI [1].

> [!question] Q9 · 3 marks
> Derive the force per unit length between two long parallel wires and explain why parallel currents attract.
>
> > [!success]- Mark scheme
> > B from wire a at wire b: $\mu ₀I_{a}$/2πd [1]; F = $I_{b}$ $LB_{a}$ gives F/L = $\mu ₀I_{a}$ $I_{b}$/2πd [1]. With both currents the same way, the right-hand rule makes F = $I_{b}$L × $B_{a}$ point towards wire a: attraction [1].

> [!question] Q10 · 4 marks
> Explain diamagnetism, paramagnetism and ferromagnetism at the atomic level, giving the sign and size of $\chi _{m}$ for each.
>
> > [!success]- Mark scheme
> > Diamagnetic: no permanent atomic dipoles; the field alters electron orbits, inducing dipoles that oppose it; $\chi _{m}$ small and negative (e.g. water, bismuth) [1]. Paramagnetic: permanent dipoles partly align with the field against thermal motion; $\chi _{m}$ small and positive (Al, O₂) [1]. Ferromagnetic: dipoles align together in domains; the field grows aligned domains; $\chi _{m}$ ≫ 1 (Fe, Ni, Co) [1]. Above the Curie temperature ferromagnets become paramagnetic [1].

> [!question] Q11 · 2 marks
> A diamagnetic and a paramagnetic sphere are placed near the pole of a bar magnet. What happens to each?
>
> > [!success]- Mark scheme
> > The diamagnetic sphere is pushed away from the pole (its induced dipole opposes the field, so it moves to weaker field) [1]. The paramagnetic sphere is attracted towards the pole [1].

> [!question] Q12 · 2 marks
> Why does the magnetisation of a paramagnet increase as it is cooled, and what limits it?
>
> > [!success]- Mark scheme
> > Thermal motion randomises the dipoles; lower T means less disorder, so more alignment: M = CB₀/T (Curie's law) [1]. It can't exceed saturation, $M_{\text{max}}$ = nμ, when all dipoles are aligned [1].

> [!question] Q13 · 2 marks
> Why are huge solenoids and toroids used in particle detectors such as CMS and ATLAS?
>
> > [!success]- Mark scheme
> > They produce strong, well-known fields over large volumes [1], so charged particles curve and their momentum can be found from the radius, r = p/(qB) [1].

> [!question] Q14 · 4 marks · EM Homework 4 Q1
> An ideal toroid has N turns, inner radius a, outer radius b and current I. Find B for r < a, a < r < b and r > b, and justify your choice of Amperian loop.
>
> > [!success]- Mark scheme
> > Circular loop of radius r centred on the axis: by symmetry B is tangential and constant on it, so ∮B·ds = 2πrB [1]. r < a: $I_{\text{enc}}$ = 0, B = 0 [1]. a < r < b: $I_{\text{enc}}$ = NI, B = μ₀NI/(2πr) [1]. r > b: each turn crosses the surface twice in opposite directions, $I_{\text{enc}}$ = 0, B = 0 [1].

> [!question] Q15 · 5 marks · EM PST4 Q1
> A coaxial cable has a solid core of radius a carrying I (uniform density) and a sheath from b to c carrying I back. Use Ampère's law to find B for r ≤ a, a < r ≤ b, b < r ≤ c and r > c.
>
> > [!success]- Mark scheme
> > Circular loop of radius r: B · 2πr = $\mu ₀I_{\text{enc}}$ [1]. r ≤ a: $I_{\text{enc}}$ = Ir²/a², B = μ₀Ir/(2πa²) [1]. a < r ≤ b: B = μ₀I/(2πr) [1]. b < r ≤ c: $I_{\text{enc}}$ = I(c² − r²)/(c² − b²), B = μ₀I(c² − r²)/(2πr(c² − b²)) [1]. r > c: $I_{\text{enc}}$ = 0, B = 0 [1].

> [!question] Q16 · 6 marks · EM PST4 Q2
> A particle of susceptibility $\chi _{m}$ and volume V sits in a field B. Find the field inside, M, m and the interaction energy. If B = bz ẑ, find the force. What happens to a paramagnetic ($\chi _{m}$) and a diamagnetic (−$\chi _{m}$) particle?
>
> > [!success]- Mark scheme
> > Induced field inside $B_{\text{int}}$ = $\chi _{m}$ B [1]; M = $\chi _{m}$ B/μ₀ [1]; m = MV = $\chi _{m}$ V B/μ₀ [1]. Official solution: U = −m·B = −$\chi _{m}$ V B²/μ₀, so with B = bz, U = −($\chi _{m}$ V b²/μ₀)z² [1] and F = −∂U/∂z = 2($\chi _{m}$ V b²/μ₀) z [1]. Paramagnetic and diamagnetic particles feel opposite forces: the paramagnet is pushed towards stronger field (away from z = 0), the diamagnet towards weaker field (trapped near z = 0) [1]. (A more careful treatment uses U = −½m·B for an induced moment, halving U and F; the official answer leaves out the ½.)

> [!question] Q17 · 4 marks · EM PST4 Q3
> An HOPG flake has χ∥ = −0.85 × 10⁻⁴ in its planes and χ⊥ = −4.5 × 10⁻⁴ perpendicular to them. In the flake's frame B = B₀(sin θ cos φ, sin θ sin φ, cos θ). Which orientation does it take?
>
> > [!success]- Mark scheme
> > m = (V/μ₀)χB with χ = diag(χ∥, χ∥, χ⊥), so m = (VB₀/μ₀)(χ∥ sin θ cos φ, χ∥ sin θ sin φ, χ⊥ cos θ) [1]. U = −m·B = −(VB₀²/μ₀)[χ∥ + (χ⊥ − χ∥) cos²θ] [1]. For HOPG χ⊥ − χ∥ < 0, so U is lowest when cos θ = 0, θ = π/2, for any φ [1]. The normal to the graphite planes (the direction of larger negative susceptibility) turns perpendicular to B: the planes lie along the field [1].

> [!question] Q18 · 6 marks · EM Exam 2022-23 Q1
> Name three classes of magnetic material and explain briefly what decides how each responds near a bar magnet.
>
> > [!success]- Mark scheme
> > Diamagnetic: no permanent atomic moments; the field induces moments opposing it (χ < 0, tiny), so it is weakly repelled [2]. Paramagnetic: permanent atomic moments that partly line up with the field against thermal disorder (χ > 0, small), so it is weakly attracted [2]. Ferromagnetic: moments coupled by exchange into domains that align strongly (χ ≫ 1, hysteresis), so it is strongly attracted [2].

> [!question] Q19 · 7 marks · EM Exam 2022-23 Q4
> A solenoid 10 cm long, radius 1 cm, 100 turns, carries 1 A. (a) State Ampère's law, define the terms and use it to find B in an ideal solenoid. (b) Calculate B inside.
>
> > [!success]- Mark scheme
> > (a) ∮B · ds = $\mu ₀I_{\text{enc}}$, with ds a path element and $I_{\text{enc}}$ the current threading the loop [2]. Rectangular loop with one side length h inside: only the inside side contributes, Bh = μ₀(N/ℓ)hI, so B = μ₀nI = μ₀NI/ℓ [3]. (b) B = 4π × 10⁻⁷ × 100 × 1/0.1 = 1.26 × 10⁻³ T [2].

> [!question] Q20 · 14 marks · EM Exam 2020-21 Q3b
> An insulating ring of radius R with total charge Q spins at ω about its axis. (i) Find B at the centre. (ii) Express the magnetic moment m in terms of the on-axis field B. (iii) Model Earth as a dipole with B = 6 × 10⁻⁵ T at the north pole and $R_{E}$ = 6.4 × 10³ km. Find $m_{E}$.
>
> > [!success]- Mark scheme
> > (i) I = Qω/2π, and a loop gives B = μ₀I/(2R) = μ₀Qω/(4πR) [4]. (ii) On axis, B = μ₀IR²/(2(x² + R²)${}^{3/2}$) and m = IπR², so m = 2π(x² + R²)${}^{3/2}$B/μ₀ [4]. (iii) For R ≪ x = $R_{E}$: $m_{E}$ = $2\pi R_{E}$³B/μ₀ = 2π(6.4 × 10⁶)³ × 6 × 10⁻⁵/(4π × 10⁻⁷) = 7.86 × 10²² A m² [6].

> [!question] Q21 · 6 marks · EM Exam 2019-20 Q2b
> A loop's on-axis field is B = μ₀IR²/(2(x² + R²)${}^{3/2}$). Model Earth as a small dipole and estimate $m_{E}$ if B = 6.0 × 10⁻⁵ T at the north pole and $R_{E}$ = 6.4 × 10³ km.
>
> > [!success]- Mark scheme
> > For x = $R_{E}$ ≫ R, B ≈ μ₀IR²/($2R_{E}$³) = μ₀m/($2\pi R_{E}$³) with m = IπR² [3]. $m_{E}$ = $2\pi R_{E}$³B/μ₀ = 7.86 × 10²² A m² [3].

> [!question] Q22 · 5 marks · EM Exam 2019-20 Q2c
> B crosses a boundary from a material with μ₁ = 3.5 (at 20° to the normal) into one with μ₂ = 2.5. Find the new angle to the normal.
>
> > [!success]- Mark scheme
> > $B_{\text{normal}}$ is continuous and $H_{\text{tangential}}$ is continuous, so tan θ₂/tan θ₁ = μ₂/μ₁ [3]. tan θ₂ = tan 20° × 2.5/3.5 = 0.260, θ₂ = 14.6° [2].

## True or false?
- Parallel currents attract. → **True**. Antiparallel currents repel.
- The field inside a long ideal solenoid depends on the radius. → **False**. B = μ₀nI only.
- The field outside an ideal toroid is zero. → **True**. No net current is enclosed.
- The field inside a wire carrying a uniform current is zero. → **False**. It rises linearly with r.
- Ampère's law is always true but only useful with symmetry. → **True**. Like Gauss's law.
- Diamagnetic materials have $\chi _{m}$ > 0. → **False**. $\chi _{m}$ is small and negative.
- All materials are diamagnetic to some extent. → **True**. It's usually swamped by para- or ferromagnetism.
- Paramagnetism gets stronger at higher temperature. → **False**. Curie's law: M ∝ 1/T.
- Above the Curie temperature a ferromagnet becomes paramagnetic. → **True**. Domains break up.
- A superconductor is a perfect diamagnet. → **True**. $\chi _{m}$ = −1, the Meissner effect.
- The field of an infinite current sheet falls off with distance. → **False**. B = μ₀K/2, constant.
- Soft ferromagnets are used in transformer cores. → **True**. They magnetise and demagnetise easily.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
