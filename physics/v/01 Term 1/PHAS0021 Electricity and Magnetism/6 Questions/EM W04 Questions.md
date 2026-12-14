---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
tags: ["phys/EM", "phys/EM/W04"]
module: "EM"
lecture: 4
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W04"]]})
```
> [!tabs]
> [[EM W04 - Capacitors|Notes]] [[EM W04 Slides|Slides]] [[EM W04 Definitions|Defs]] [[EM W04 Equations|Eqns]] [[EM W04 Derivations|Derivs]] [[EM W04 Flashcards|Cards]] **Questions** [[EM W03 Questions|◀ W03]] [[EM W05 Questions|W05 ▶]]

# W04 · Questions

> [!lede]
> 17 exam-style questions and 10 true/false checks for Capacitors. Practise them interactively in the [[EM Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 4, "page": "qs"})
```
> [!question] Q1 · 3 marks · EM Practice W04 Q1
> Two conductors with ±70 pC have a 20 V potential difference. (a) Find C. (b) If the charges become ±200 pC, what is C? (c) And ΔV?
>
> > [!success]- Mark scheme
> > (a) C = 70 pC/20 V = 3.5 pF [1]. (b) Still 3.5 pF: geometry only [1]. (c) ΔV = 200/3.5 = 57 V [1].

> [!question] Q2 · 2 marks · EM Practice W04 Q3
> A parallel-plate capacitor has circular plates of radius 8.20 cm, 1.30 mm apart. Find C and the charge at 120 V.
>
> > [!success]- Mark scheme
> > C = ε₀πr²/d = 8.85 × 10⁻¹² × π × 0.082²/1.3 × 10⁻³ = 144 pF [1]. q = CV = 1.73 × 10⁻⁸ C [1].

> [!question] Q3 · 3 marks · EM Practice W04 Q4
> A spherical capacitor has radii 38.0 mm and 40.0 mm. (a) Find C. (b) What plate area would a parallel-plate capacitor with the same gap and C need?
>
> > [!success]- Mark scheme
> > (a) C = 4πε₀ab/(b − a) = 0.038 × 0.040/(8.99 × 10⁹ × 0.002) = 84.5 pF [2]. (b) A = Cd/ε₀ = 84.5 × 10⁻¹² × 0.002/8.85 × 10⁻¹² = 1.91 × 10⁻² m² [1].

> [!question] Q4 · 2 marks · EM Practice W04 Q5
> Two mercury drops of radius 2.00 mm merge. What is the capacitance of the new drop?
>
> > [!success]- Mark scheme
> > Volume doubles: R′ = $2^{1/3}$ × 2.00 = 2.52 mm [1]. C = 4πε₀R′ = 2.8 × 10⁻¹³ F [1].

> [!question] Q5 · 1 mark · EM Practice W04 Q6
> How many 1.00 μF capacitors in parallel are needed to store 1.00 C at 110 V?
>
> > [!success]- Mark scheme
> > n = q/(CV) = 1/(10⁻⁶ × 110) ≈ 9.09 × 10³ [1].

> [!question] Q6 · 2 marks · EM Practice W04 Q10
> Two 6.0 μF parallel-plate capacitors are in parallel across a 10 V battery. One is squeezed to half its plate separation. How much extra charge does the battery supply?
>
> > [!success]- Mark scheme
> > Halving d doubles its C to 12 μF [1]; extra charge = ΔC × V = 6 μF × 10 V = 60 μC (which is also the increase in total stored charge) [1].

> [!question] Q7 · 3 marks · EM Practice W04 Q11
> A 100 pF capacitor charged to 50 V is disconnected and joined in parallel with an uncharged capacitor; the voltage falls to 35 V. Find the second capacitance.
>
> > [!success]- Mark scheme
> > Charge is conserved: Q = 100 pF × 50 V = 5.0 nC [1]. Q = (100 pF + C₂) × 35 V [1], so C₂ = 42.9 pF [1].

> [!question] Q8 · 2 marks · EM Practice W04 Q13
> What capacitance stores 10 kW h at 1000 V?
>
> > [!success]- Mark scheme
> > U = 10 × 3.6 × 10⁶ = 3.6 × 10⁷ J [1]; C = 2U/V² = 72 F [1].

> [!question] Q9 · 1 mark · EM Practice W04 Q14
> How much energy is stored in 1.00 m³ of air by the fair-weather field of 150 V m⁻¹?
>
> > [!success]- Mark scheme
> > u = ½ε₀E² = ½ × 8.85 × 10⁻¹² × 150² = 9.96 × 10⁻⁸ J [1].

> [!question] Q10 · 5 marks
> Derive the capacitance of a cylindrical (coaxial) capacitor of inner radius a, outer radius b and length L.
>
> > [!success]- Mark scheme
> > Gaussian cylinder a < r < b: E2πrL = q/ε₀ [1], so E = q/(2πε₀Lr) [1]. ΔV = $\int _{a}^{b}$ E dr [1] = (q/2πε₀L) ln(b/a) [1]. C = q/ΔV = 2πε₀L/ln(b/a) [1].

> [!question] Q11 · 4 marks
> Derive the capacitance of two concentric spheres and show that an isolated sphere has C = 4πε₀R.
>
> > [!success]- Mark scheme
> > Between the spheres E = q/(4πε₀r²) [1]. ΔV = (q/4πε₀)(1/a − 1/b) [1], so C = 4πε₀ab/(b − a) [1]. As b → ∞, ab/(b − a) → a, giving 4πε₀a [1].

> [!question] Q12 · 4 marks
> The plates of an isolated charged parallel-plate capacitor are pulled apart. What happens to Q, E, ΔV and the stored energy? How is it different if the battery stays connected?
>
> > [!success]- Mark scheme
> > Isolated: Q and σ are fixed, so E = σ/ε₀ is unchanged; ΔV = Ed increases; U = Q²/2C increases (from your work) [2]. Connected: ΔV is fixed; C falls, so Q falls; E = ΔV/d falls; U = ½CV² falls, with charge pushed back into the battery [2].

> [!question] Q13 · 2 marks
> Two identical capacitors are connected (a) in series, (b) in parallel to a battery of voltage V that supplies charge q. What's the voltage and charge on each?
>
> > [!success]- Mark scheme
> > Series: V/2 each, charge q on each (induced plate by plate) [1]. Parallel: V across each, q/2 on each [1].

> [!question] Q14 · 3 marks
> Show that the energy stored in a parallel-plate capacitor can be written as ½ε₀E² times its volume.
>
> > [!success]- Mark scheme
> > U = ½CV² [1]; C = ε₀A/d, V = Ed [1], so U = ½(ε₀A/d)E²d² = ½ε₀E²(Ad) [1].

> [!question] Q15 · 12 marks · EM Exam 2024-25 Q1
> A 60 μF parallel-plate capacitor with plate separation 2.0 mm is charged to 12 V, removed from the battery, then pulled apart to 3.5 mm. (a) Find the charge. (b) Find the initial energy. (c) Say what happens to V, E and C. (d) Find the change in stored energy.
>
> > [!success]- Mark scheme
> > (a) Q = CV = 720 μC [2]. (b) U = ½CV² = 4320 μJ [3]. (c) Q is fixed once isolated. C ∝ 1/d falls; V = Q/C rises; E = σ/ε₀ stays the same because σ is unchanged [3]. (d) V' = 12 × 3.5/2 = 21 V, U' = ½QV' = 7560 μJ, so ΔU = +3240 μJ (the work you did pulling the plates apart) [4].

> [!question] Q16 · 22 marks · EM Exam 2022-23 Q8
> A cylindrical capacitor has an inner wire (radius R₁, length L, charge +Q) and an outer shell (radius R₂, charge −Q). (a) Find E everywhere. (b) Find the energy density. (c) Integrate over shells 2πrL dr to find the energy. (d) Compare with U = ½CV². (e) The gap is filled with resistivity ρ: (i) find the resistance between them; (ii) find I for ρ = 30 Ω m, R₁ = 1.5 cm, R₂ = 2.5 cm, L = 50 cm, V = 10 V.
>
> > [!success]- Mark scheme
> > (a) E = Q/(2πε₀rL) between them, 0 for r < R₁ and r > R₂ [4]. (b) u = ½ε₀E² = Q²/(8π²ε₀r²L²) [2]. (c) U = ∫ u 2πrL dr = (Q²/4πε₀L) ln(R₂/R₁) [4]. (d) C = 2πε₀L/ln(R₂/R₁), and ½Q²/C gives the same U [4]. (e)(i) dR = ρ dr/(2πrL), so R = (ρ/2πL) ln(R₂/R₁) [4]. (ii) R = (30/π) ln(5/3) = 4.88 Ω, I = 2.05 A [4].

> [!question] Q17 · 25 marks · EM Exam 2021-22 Q3
> (a) Write Gauss's law in integral form. (b) Find E around a rod with charge per length +λ. (c) Explain the method of images. (d) A rod of radius a with +λ is a distance d from a grounded conducting plane. Find E along the perpendicular line from the rod to the plane. (e) Find the potential difference between rod and plane. (f) Find the capacitance per unit length.
>
> > [!success]- Mark scheme
> > (a) ∮E · dS = $Q_{\text{enc}}$/ε₀ [2]. (b) E = λ/(2πε₀r) r̂ [3]. (c) Replace the conductor by imaginary charges placed so the conductor's surface stays an equipotential; the field in the real region is then the same, by uniqueness [4]. (d) An image rod −λ at distance 2d: E = λ/(2πε₀r) + λ/(2πε₀(2d − r)) [6]. (e) Integrate from r = a to the plane at r = d: V = (λ/2πε₀) ln((2d − a)/a) [6]. (f) $C_{l}$ = λ/V = 2πε₀/ln((2d − a)/a) [4].

## True or false?
- Capacitance depends only on geometry and the material between the plates. → **True**. Not on Q or V.
- Capacitors in series add like C₁ + C₂. → **False**. That's parallel; in series reciprocals add.
- Series capacitors all carry the same charge. → **True**. Induced plate by plate.
- Doubling the plate separation doubles C. → **False**. C = ε₀A/d halves.
- With the battery disconnected, pulling the plates apart leaves E unchanged. → **True**. σ stays the same.
- The field outside an ideal parallel-plate capacitor is σ/ε₀. → **False**. It is zero outside; σ/ε₀ between.
- The energy stored in a field is ½ε₀E² per unit volume. → **True**. For any electric field.
- A capacitor's stored energy is QV. → **False**. It's ½QV: the average voltage while charging is V/2.
- An isolated sphere has capacitance 4πε₀R. → **True**. Let the outer sphere go to infinity.
- The equivalent capacitance in series is smaller than the smallest capacitor. → **True**. 1/$C_{\text{eq}}$ > 1/$C_{i}$.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
