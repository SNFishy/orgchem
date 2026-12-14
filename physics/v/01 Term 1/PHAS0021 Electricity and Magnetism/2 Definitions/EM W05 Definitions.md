---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W05"]
module: "EM"
lecture: 5
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W05"]]})
```
> [!tabs]
> [[EM W05 - Dielectrics, Current, Resistance and Circuits|Notes]] [[EM W05 Slides|Slides]] **Defs** [[EM W05 Equations|Eqns]] [[EM W05 Derivations|Derivs]] [[EM W05 Flashcards|Cards]] [[EM W05 Questions|Questions]] [[EM W04 Definitions|◀ W04]] [[EM W06 Definitions|W06 ▶]]

# W05 · Definitions

> [!lede]
> Dielectrics, Current, Resistance and Circuits · 23 definitions · test yourself: [[EM Definition Test|🔤 Definition Test]] · [[EM Definition Recall|🧠 Recall]] · [[EM Fill the Gap|✏️ Fill the Gap]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 5, "page": "defs"})
```
- **Polar molecule**: A molecule with a permanent electric dipole moment, because one atom pulls electrons more strongly.
- **Non-polar molecule**: A molecule with no permanent dipole, such as a symmetric diatomic (H₂, O₂) or a single atom (He).
- **Dielectric**: An insulating material placed in an electric field that becomes polarised but has no free charges.
- **Polarisation**: The electric dipole moment per unit volume of a material.
- **Electric susceptibility**: The constant χ in P = χε₀E, measuring how easily a material polarises.
- **Relative permittivity**: $\varepsilon _{r}$ = ε/ε₀ = 1 + χ: the factor by which a material reduces fields and increases capacitance.
- **Permittivity**: ε = $\varepsilon _{r}$ε₀: a measure of how a medium responds to and reduces an electric field.
- **Electric current**: The rate of flow of charge, I = dq/dt, measured in amperes.
- **Drift velocity**: The small average velocity of charge carriers along a conductor due to an applied field.
- **Current density**: A vector J = $nqv_{d}$ equal to the current per unit area perpendicular to the flow.
- **Continuity equation**: ∇·J = −∂ρ/∂t, expressing local conservation of charge.
- **Resistance**: The ratio of potential difference to current, R = V/I, measured in ohms.
- **Ohm's law**: For an ohmic conductor the current is proportional to the potential difference, V = IR (or J = σE).
- **Resistivity**: A material property ρ such that R = ρL/A, measured in Ω m.
- **Conductivity**: The reciprocal of resistivity, σ = 1/ρ.
- **Conductance**: The reciprocal of resistance, G = 1/R.
- **Electrical power**: The rate of energy transfer, P = IV = I²R = V²/R.
- **EMF**: The work done per unit charge by a source in moving charge around a circuit against the electric field.
- **Internal resistance**: The resistance inside a real source, causing the terminal voltage to differ from the emf when current flows.
- **Kirchhoff's loop rule**: The sum of potential changes around any closed loop is zero; a statement of energy conservation.
- **Kirchhoff's junction rule**: The total current entering a junction equals the total current leaving it; a statement of charge conservation.
- **Time constant (RC)**: τ = RC, the time for a charging capacitor's current to fall to 1/e of its initial value.
- **Alternating current**: Current that periodically reverses direction; used for power distribution because transformers step its voltage easily.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
