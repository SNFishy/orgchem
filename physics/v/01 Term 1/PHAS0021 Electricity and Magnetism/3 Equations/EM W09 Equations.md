---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W09"]
module: "EM"
lecture: 9
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W09"]]})
```
> [!tabs]
> [[EM W09 - RL, LC and AC Circuits|Notes]] [[EM W09 Slides|Slides]] [[EM W09 Definitions|Defs]] **Eqns** [[EM W09 Derivations|Derivs]] [[EM W09 Flashcards|Cards]] [[EM W09 Questions|Questions]] [[EM W08 Equations|◀ W08]] [[EM W10 Equations|W10 ▶]]

# W09 · Equations

> [!lede]
> RL, LC and AC Circuits · 13 equations · test yourself: [[EM Equation Recall|🧮 Recall]] · [[EM Equation Match|🎯 Match]] · [[EM Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 9, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### RL rise
$$
I(t) = \frac{\varepsilon}{R}\left(1 - e^{-tR/L}\right)
$$

### RL decay
$$
I(t) = I_0e^{-tR/L}
$$

### Inductive time constant
$$
\tau_L = \frac{L}{R}
$$

### Energy in an inductor
$$
U_B = \tfrac12 LI^2
$$

### Magnetic energy density
$$
u_B = \frac{B^2}{2\mu_0}
$$

### LC equation
$$
L\frac{d^2q}{dt^2} + \frac{q}{C} = 0
$$

### LC angular frequency
$$
\omega_0 = \frac{1}{\sqrt{LC}}
$$

### LC total energy
$$
U = \frac{Q^2}{2C} = \tfrac12 LI_{\max}^2
$$

### Damped RLC charge
$$
q(t) = Qe^{-Rt/2L}\cos(\omega't+\phi)
$$

### Damped frequency
$$
\omega' = \sqrt{\omega_0^2 - \left(\frac{R}{2L}\right)^2}
$$

### Capacitive reactance
$$
X_C = \frac{1}{\omega_dC}
$$

### Inductive reactance
$$
X_L = \omega_dL
$$

### Transformer ratio
$$
\frac{V_s}{V_p} = \frac{N_s}{N_p},\qquad \frac{I_s}{I_p} = \frac{N_p}{N_s}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
