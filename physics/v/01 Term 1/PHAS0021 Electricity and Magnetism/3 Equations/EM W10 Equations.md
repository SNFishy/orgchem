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
> [[EM W10 - RLC Circuits and Maxwell's Equations|Notes]] [[EM W10 Slides|Slides]] [[EM W10 Definitions|Defs]] **Eqns** [[EM W10 Derivations|Derivs]] [[EM W10 Flashcards|Cards]] [[EM W10 Questions|Questions]] [[EM W09 Equations|◀ W09]]

# W10 · Equations

> [!lede]
> RLC Circuits and Maxwell's Equations · 12 equations · test yourself: [[EM Equation Recall|🧮 Recall]] · [[EM Equation Match|🎯 Match]] · [[EM Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 10, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Impedance of a series RLC circuit
$$
Z = \sqrt{R^2 + (X_L - X_C)^2}
$$

### Current amplitude
$$
I = \frac{\varepsilon_m}{Z}
$$

### Phase constant
$$
\tan\phi = \frac{X_L - X_C}{R}
$$

### Resonant frequency
$$
\omega_0 = \frac{1}{\sqrt{LC}}
$$

### Quality factor
$$
Q = \frac{\omega_0L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}}
$$

### rms values
$$
I_{\text{rms}} = \frac{I}{\sqrt2},\qquad V_{\text{rms}} = \frac{V}{\sqrt2}
$$

### Average power
$$
P_{\text{avg}} = I_{\text{rms}}^2R = \varepsilon_{\text{rms}}I_{\text{rms}}\cos\phi
$$

### Average power vs frequency
$$
P_{\text{avg}} = \frac{\varepsilon_{\text{rms}}^2R}{Z^2}
$$

### Wave equation for E
$$
\nabla^2\mathbf{E} = \mu_0\varepsilon_0\frac{\partial^2\mathbf{E}}{\partial t^2}
$$

### Speed of light
$$
c = \frac{1}{\sqrt{\mu_0\varepsilon_0}}
$$

### Field ratio in an EM wave
$$
E = cB
$$

### Impedance of a parallel RLC circuit
$$
\frac{1}{|Z_P|} = \sqrt{\frac{1}{R^2} + \left(\frac{1}{\omega L} - \omega C\right)^2},\qquad |Z_P| = \frac{\omega R}{\sqrt{\omega^2 + (CR)^2(\omega^2 - \omega_0^2)^2}}
$$
- $Z_P$: impedance of R, L and C in parallel (Ω)
- $\omega_0$: resonant frequency 1/√(LC) (rad s⁻¹)

*From Homework 5. Maximum (= R) at ω₀, tends to 0 at low and high ω: the opposite of the series circuit.*


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
