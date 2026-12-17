---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
tags: ["phys/EM", "phys/EM/W10"]
module: "EM"
lecture: 10
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W10"]]})
```
> [!tabs]
> [[EM W10 - RLC Circuits and Maxwell's Equations|Notes]] [[EM W10 Slides|Slides]] [[EM W10 Definitions|Defs]] [[EM W10 Equations|Eqns]] [[EM W10 Derivations|Derivs]] [[EM W10 Flashcards|Cards]] **Questions** [[EM W09 Questions|◀ W09]]

# W10 · Questions

> [!lede]
> 14 exam-style questions and 8 true/false checks for RLC Circuits and Maxwell's Equations. Practise them interactively in the [[EM Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 10, "page": "qs"})
```
> [!question] Q1 · 3 marks · EM Practice W10 Q1
> A coil (88 mH, unknown R) and a 0.94 μF capacitor are in series with a 930 Hz source; the phase difference is 75°. Find the coil's resistance.
>
> > [!success]- Mark scheme
> > $X_{L}$ = 2πfL = 514 Ω, $X_{C}$ = 1/(2πfC) = 182 Ω [1]. tan φ = ($X_{L}$ − $X_{C}$)/R [1] ⇒ R = 332/tan 75° = 89 Ω [1].

> [!question] Q2 · 2 marks · EM Practice W10 Q3
> A motor has effective resistance 32.0 Ω and inductive reactance 45.0 Ω; the source amplitude is 420 V. Find the current amplitude.
>
> > [!success]- Mark scheme
> > Z = √(32² + 45²) = 55.2 Ω [1]; I = 420/55.2 = 7.61 A [1].

> [!question] Q3 · 4 marks · EM Practice W10 Q5
> An RC circuit has R = 200 Ω, C = 15.0 μF, f = 60.0 Hz and $\varepsilon _{m}$ = 36.0 V. Find Z, φ and I, and describe the phasor diagram.
>
> > [!success]- Mark scheme
> > $X_{C}$ = 1/(2π × 60 × 15 × 10⁻⁶) = 177 Ω [1]. Z = √(200² + 177²) = 267 Ω [1]. φ = tan⁻¹(−177/200) = −41.5° (current leads) [1]. I = 0.135 A; phasor: $V_{R}$ along I, $V_{C}$ 90° behind it, ε the resultant [1].

> [!question] Q4 · 2 marks · EM Practice W10 Q6
> A voltmeter reads the same across L, C and R in a series circuit driven at 100 V rms. What does it read?
>
> > [!success]- Mark scheme
> > $V_{L}$ = $V_{C}$, so their phasors cancel [1]; the whole source voltage is across R: 100 V each [1].

> [!question] Q5 · 2 marks · EM Practice W10 Q7
> An air conditioner on 120 V rms acts like 12.0 Ω in series with 1.30 Ω inductive reactance. Find Z and the average power.
>
> > [!success]- Mark scheme
> > Z = √(12² + 1.3²) = 12.1 Ω [1]. P = $I_{\text{rms}}$²R = (120/12.07)² × 12 = 1.19 kW [1].

> [!question] Q6 · 1 mark · EM Practice W10 Q8
> What's the peak value of a 100 V rms AC voltage?
>
> > [!success]- Mark scheme
> > V = √2 × 100 = 141 V [1].

> [!question] Q7 · 4 marks · EM Homework 4 Q5
> A series RLC circuit has R = 500 Ω, C = 2000 pF and L = 15 mH. Find the resonant angular frequency and the quality factor, and say how the phase of the inductor voltage relative to ε changes from low to high frequency.
>
> > [!success]- Mark scheme
> > ω₀ = 1/√(LC) = 1.83 × 10⁵ rad s⁻¹ (≈ 29 kHz) [1]. Q = (1/R)√(L/C) = 5.5 [1]. $V_{L}$ leads I by 90° and the phase of I is −φ, so $V_{L}$ relative to ε is 90° − φ [1]: 180° at low ω (φ → −90°), 90° at ω₀, 0° at high ω (φ → +90°) [1].

> [!question] Q8 · 5 marks · EM Homework 4 Q4
> For a series RLC circuit, explain where energy is stored and lost, how Z depends on ω, and how the current's phase and the average power vary with frequency.
>
> > [!success]- Mark scheme
> > Energy is stored alternately in C's electric field and L's magnetic field and dissipated only in R [1]. Z = √(R² + (ωL − 1/ωC)²) is large at low ω (capacitive) and high ω (inductive), with minimum R at ω₀ = 1/√LC [1]. Below resonance the current leads ε, at resonance it is in phase, above it lags [1]. $P_{\text{avg}}$ = $\varepsilon _{\text{rms}}$²R/Z² peaks at resonance and → 0 in both limits [1]. Q = ω₀L/R measures the sharpness [1].

> [!question] Q9 · 5 marks
> Starting from Maxwell's equations in vacuum, show that E satisfies a wave equation and find the wave speed.
>
> > [!success]- Mark scheme
> > Vacuum: ∇·E = 0, ∇ × E = −∂B/∂t, ∇ × B = μ₀ε₀∂E/∂t [1]. Curl of Faraday: ∇ × (∇ × E) = −μ₀ε₀∂²E/∂t² [1]. Identity ∇ × (∇ × E) = ∇(∇·E) − ∇²E = −∇²E [1]. So ∇²E = μ₀ε₀∂²E/∂t² [1], a wave with speed 1/√(μ₀ε₀) = 3.0 × 10⁸ m s⁻¹ = c [1].

> [!question] Q10 · 4 marks
> Write down Maxwell's four equations in integral form and explain in words what each tells us.
>
> > [!success]- Mark scheme
> > ∮E·da = $Q_{\text{enc}}$/ε₀: charges are sources/sinks of E [1]. ∮B·da = 0: no monopoles, B lines are closed [1]. ∮E·ds = −$d\Phi _{B}$/dt: a changing magnetic flux induces a circulating E [1]. ∮B·ds = μ₀I + $\mu ₀\varepsilon ₀d\Phi _{E}$/dt: currents and changing electric flux produce circulating B [1].

> [!question] Q11 · 6 marks · EM PST4 Q4
> For a series RLC circuit driven by an AC source: (a) where is energy stored and where is it lost? (b) How does Z depend on ω? (c) Describe the phasors well below, at and well above resonance. (d) What power is delivered at very low and very high ω? (e) Use Q = 2π × (energy stored)/(energy lost per period) to find Q in terms of L, R, C.
>
> > [!success]- Mark scheme
> > (a) Energy swaps between the capacitor's E field and the inductor's B field; only the resistor dissipates it [1]. (b) Z = √(R² + (ωL − 1/ωC)²): large at low ω (capacitive) and high ω (inductive), minimum Z = R at ω₀ = 1/√(LC) [1]. (c) Below resonance $V_{C}$ dominates and I leads ℰ; at resonance $V_{L}$ and $V_{C}$ cancel and I is in phase; above it $V_{L}$ dominates and I lags [1]. (d) P̄ = $\mathcal{E}_{\text{rms}}$²R/Z², which tends to 0 in both limits because Z → ∞ [1]. (e) Stored ½LI₀², lost per period ½I₀²R × 2π/ω₀ [1], so Q = ω₀L/R = (1/R)√(L/C) [1].

> [!question] Q12 · 6 marks · EM PST4 Q5
> A series RLC circuit has R = 500 Ω, C = 2000 pF, L = 15 mH, driven by ℰ = $\mathcal{E}_{\text{max}}$ sin ωt. (a) Find ω₀. (b) Write $\Delta V_{L}$(t). (c) Give the phase of $V_{L}$ relative to ℰ at low and high ω. (d, e) Describe how its phase and amplitude vary with ω.
>
> > [!success]- Mark scheme
> > (a) ω₀ = 1/√(15 × 10⁻³ × 2 × 10⁻⁹) = 1.83 × 10⁵ rad s⁻¹ [1]. (b) I = ($\mathcal{E}_{\text{max}}$/Z) sin(ωt − φ), tan φ = ($X_{L}$ − $X_{C}$)/R; $\Delta V_{L}$ = ($\mathcal{E}_{\text{max}}$ $X_{L}$/Z) sin(ωt − φ + π/2) [1]. (c) Low ω: φ → −90°, so $V_{L}$ leads ℰ by 180°; high ω: φ → +90°, so $V_{L}$ is in phase [1]. (d) The phase falls smoothly from 180° to 0°, through 90° at ω₀ [1]. (e) Amplitude $\mathcal{E}_{\text{max}}$ ωL/Z rises from 0, peaks near ω₀ at about $Q\mathcal{E}_{\text{max}}$ with Q = (1/R)√(L/C) ≈ 5.5, then falls to $\mathcal{E}_{\text{max}}$ at high ω [2].

> [!question] Q13 · 30 marks · EM Exam 2024-25 Q6
> (a) State the reactances of L and C. (b) Give the phase of V relative to I for each of L, R, C. (c) Draw the phasor diagram and explain how it gives the total voltage. (d) State the total impedance and name it. (e) At f = 50 Hz, I leads V by 45°; sketch I and V against t with I = 0 at t = 0. (f) Find C if I = 1 A, $V_{R}$ = 3 V and $V_{L}$ = 8 V. (g) Find ω₀ if L = 10 mH.
>
> > [!success]- Mark scheme
> > (a) $X_{L}$ = ωL, $X_{C}$ = 1/(ωC) [2]. (b) $V_{L}$ leads I by π/2; $V_{R}$ in phase; $V_{C}$ lags I by π/2 [3]. (c) Phasors $V_{R}$ along I, $V_{L}$ 90° ahead, $V_{C}$ 90° behind; the total V is their vector sum at angle φ to I, which turns a trig sum into geometry [9]. (d) Z = √(R² + (ωL − 1/ωC)²), the impedance [3]. (e) Two sinusoids at 50 Hz, V shifted 45° (2.5 ms) behind I [4]. (f) Official answer: C = 6.36 × 10⁻⁴ F (uses $X_{C}$ = 5 Ω). Careful: for I to lead by 45° you need $V_{C}$ − $V_{L}$ = $V_{R}$, i.e. $V_{C}$ = 11 V, giving C = 2.9 × 10⁻⁴ F; know both [6]. (g) ω₀ = 1/√(LC) = 397 rad s⁻¹ with the official C [3].

> [!question] Q14 · 10 marks · EM Homework 5 Q2
> For a series RLC circuit driven at ω: (a) give $X_{C}$ and $X_{L}$; (b) find |$Z_{S}$|(ω) and its value at ω = 1/√(LC); (c) sketch |$Z_{S}$| from ω ≪ ω₀ to ω ≫ ω₀; (d) repeat for R, L and C in parallel and compare.
>
> > [!success]- Mark scheme
> > (a) $X_{C}$ = 1/(ωC), $X_{L}$ = ωL [1]. (b) |$Z_{S}$| = √(R² + (ωL − 1/ωC)²) [1]; at ω₀ = 1/√(LC), ωL = 1/(ωC) so |$Z_{S}$| = R [1]. (c) Writing |$Z_{S}$| = √(R² + (1/ωC)²(ω²/ω₀² − 1)²): → ∞ as ω → 0, minimum R at ω₀, → ∞ as ω → ∞; a V-shaped dip on a log axis [2]. (d) Parallel: 1/|$Z_{P}$| = √(1/R² + (1/(ωL) − ωC)²) [2], i.e. |$Z_{P}$| = ωR/√(ω² + (CR)²(ω² − ω₀²)²) [1]: → 0 at both ends (L shorts low frequencies, C shorts high ones), maximum R at ω₀ [1]. Both reach R at the same ω₀, but the series circuit has a minimum there and the parallel one a maximum [1].

## True or false?
- At resonance the impedance of a series RLC circuit equals R. → **True**. $X_{L}$ = $X_{C}$ cancel.
- Above resonance a series RLC circuit is capacitive. → **False**. Above resonance $X_{L}$ > $X_{C}$: inductive, current lags.
- Only the resistor dissipates energy on average in an AC circuit. → **True**. L and C store and return energy.
- The rms value of a sinusoid is its peak divided by 2. → **False**. Peak divided by √2.
- Maxwell's equations predict EM waves at c = 1/√(μ₀ε₀). → **True**. Light is an EM wave.
- In an EM wave E and B are 90° out of phase. → **False**. They're in phase and perpendicular.
- The power factor is cos φ. → **True**. $P_{\text{avg}}$ = $\varepsilon _{\text{rms}}$ $I_{\text{rms}}$ cos φ.
- A higher Q factor means a sharper resonance. → **True**. Q = ω₀L/R.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
