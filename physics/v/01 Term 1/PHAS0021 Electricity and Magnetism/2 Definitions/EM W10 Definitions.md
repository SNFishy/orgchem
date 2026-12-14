---
cssclasses: ["oc-page", "oc-site", "oc-book"]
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
> [[EM W10 - RLC Circuits and Maxwell's Equations|Notes]] [[EM W10 Slides|Slides]] **Defs** [[EM W10 Equations|Eqns]] [[EM W10 Derivations|Derivs]] [[EM W10 Flashcards|Cards]] [[EM W10 Questions|Questions]] [[EM W09 Definitions|◀ W09]]

# W10 · Definitions

> [!lede]
> RLC Circuits and Maxwell's Equations · 10 definitions · test yourself: [[EM Definition Test|🔤 Definition Test]] · [[EM Definition Recall|🧠 Recall]] · [[EM Fill the Gap|✏️ Fill the Gap]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 10, "page": "defs"})
```
- **Impedance**: The total effective opposition of an AC circuit to current, Z = √(R² + ($X_{L}$ − $X_{C}$)²), measured in ohms.
- **Phase constant**: The angle φ by which the current lags the driving EMF, with tan φ = ($X_{L}$ − $X_{C}$)/R.
- **Resonance (RLC)**: The condition $X_{L}$ = $X_{C}$, at ω = 1/√(LC), where the impedance is a minimum (Z = R) and the current a maximum.
- **Quality factor**: Q = ω₀L/R: a measure of how sharp a resonance is, equal to 2π times the stored energy divided by the energy lost per cycle.
- **rms value**: The root-mean-square of an oscillating quantity; for a sinusoid it is the amplitude divided by √2.
- **Power factor**: cos φ in $P_{\text{avg}}$ = $\varepsilon _{\text{rms}}$ $I_{\text{rms}}$ cos φ; equal to 1 at resonance.
- **Maxwell's equations**: The four laws (Gauss for E, Gauss for B, Faraday, Ampère–Maxwell) that together describe all classical electric and magnetic fields.
- **Electromagnetic wave**: A self-sustaining wave of perpendicular, in-phase E and B fields travelling at c = 1/√(μ₀ε₀) in vacuum.
- **Inductive circuit**: An AC circuit with $X_{L}$ > $X_{C}$, in which the current lags the EMF.
- **Capacitive circuit**: An AC circuit with $X_{C}$ > $X_{L}$, in which the current leads the EMF.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
