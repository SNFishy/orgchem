---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W08"]
module: "EM"
lecture: 8
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W08"]]})
```
> [!tabs]
> [[EM W08 - Electromagnetic Induction|Notes]] [[EM W08 Slides|Slides]] **Defs** [[EM W08 Equations|Eqns]] [[EM W08 Derivations|Derivs]] [[EM W08 Flashcards|Cards]] [[EM W08 Questions|Questions]] [[EM W07 Definitions|◀ W07]] [[EM W09 Definitions|W09 ▶]]

# W08 · Definitions

> [!lede]
> Electromagnetic Induction · 14 definitions · test yourself: [[EM Definition Test|🔤 Definition Test]] · [[EM Definition Recall|🧠 Recall]] · [[EM Fill the Gap|✏️ Fill the Gap]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 8, "page": "defs"})
```
- **Magnetic flux**: The amount of magnetic field passing through a surface, $\Phi _{B}$ = ∫B·da, measured in webers.
- **Weber**: The unit of magnetic flux: 1 Wb = 1 T m².
- **Gauss's law for magnetism**: The net magnetic flux through any closed surface is zero (∇·B = 0), so there are no magnetic monopoles.
- **Stokes' theorem**: The line integral of a vector field round a closed path equals the flux of its curl through any surface bounded by the path.
- **Displacement current**: The term ε₀ $d\Phi _{E}$/dt, which acts like a current in producing magnetic fields wherever the electric flux changes (e.g. between capacitor plates).
- **Ampère–Maxwell law**: ∮B·ds = μ₀I + μ₀ε₀ $d\Phi _{E}$/dt: magnetic fields are produced by conduction currents and by changing electric fields.
- **Faraday's law of induction**: The EMF induced around a closed loop equals minus the rate of change of magnetic flux through it: ε = −$d\Phi _{B}$/dt.
- **Lenz's law**: An induced current flows in the direction whose magnetic field opposes the change in flux that caused it.
- **Induced electric field**: A non-conservative electric field created by a changing magnetic field, with ∮E·ds ≠ 0.
- **Motional EMF**: The EMF induced in a conductor moving through a magnetic field, e.g. ε = Blv for a bar sliding on rails.
- **Self-inductance**: The property of a circuit by which a changing current induces a back EMF in the circuit itself, ε = −L dI/dt.
- **Henry**: The unit of inductance: 1 H = 1 V s A⁻¹.
- **Back EMF**: The EMF induced in a coil by its own changing current, opposing that change.
- **Thomson's ring (ring launcher)**: An aluminium ring that jumps off a coil when the current is switched on, because the induced current's field opposes the coil's.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
