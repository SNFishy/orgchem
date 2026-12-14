---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/QP", "phys/QP/S05"]
module: "QP"
lecture: 5
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S05"]]})
```
> [!tabs]
> [[QP S05 - Periodic Potentials and Band Structure|Notes]] [[QP S05 Slides|Slides]] **Defs** [[QP S05 Equations|Eqns]] [[QP S05 Derivations|Derivs]] [[QP S05 Flashcards|Cards]] [[QP S05 Questions|Questions]] [[QP S04 Definitions|◀ S04]] [[QP S06 Definitions|S06 ▶]]

# S05 · Definitions

> [!lede]
> Periodic Potentials and Band Structure · 18 definitions · test yourself: [[QP Definition Test|🔤 Definition Test]] · [[QP Definition Recall|🧠 Recall]] · [[QP Fill the Gap|✏️ Fill the Gap]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 5, "page": "defs"})
```
- **Born–Oppenheimer approximation**: Treating the nuclei as fixed while solving for the electrons' motion.
- **Independent electron approximation**: Ignoring electron–electron interactions, so each electron moves in the potential of the fixed ions.
- **Dispersion relation**: E as a function of k; for free electrons E = ħ²k²/2m.
- **Crystal momentum**: ħk, where k is the Bloch wave number labelling an electron state in a crystal.
- **Pauli exclusion principle**: No two electrons can have all their quantum numbers the same, so each spatial level holds at most two (spin up and down).
- **Fermi level**: The highest filled level when electrons fill the lowest states; its energy is the Fermi energy $E_{F}$.
- **Fermi energy**: The energy of the highest occupied state at zero temperature; $E_{F}$ = (ħ²π²/8m)(N/L)² in 1D.
- **Periodic potential**: A potential that repeats after a fixed distance a: V(x + a) = V(x).
- **Periodic boundary conditions**: ψ(x + Na) = ψ(x): a chain of N cells treated as a ring.
- **Bloch's theorem**: In a periodic potential, ψ(x) = u(x)$e^{ikx}$ with u(x + a) = u(x); equivalently ψ(x + a) = ψ(x)$e^{ika}$.
- **Bloch function**: A wave function of the form u(x)$e^{ikx}$, a plane wave modulated by a lattice-periodic function.
- **Kronig–Penney model**: A 1D crystal model with a periodic array of square barriers (or delta functions), which shows band formation.
- **Allowed band**: A range of energies where the Kronig–Penney condition has solutions (|LHS| ≤ 1).
- **Band gap**: A range of energies with no allowed states, opening at k = nπ/a.
- **Zone edge**: The k values nπ/a where the band gaps open.
- **Metal**: A solid with a partly filled band, so there are empty states just above the Fermi level and it conducts.
- **Semiconductor**: A solid whose bands are filled up to a modest gap (≲ 3 eV), so it conducts only once electrons are given at least the gap energy.
- **Insulator**: A solid whose bands are filled up to a large gap (≳ 3 eV), e.g. diamond.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
