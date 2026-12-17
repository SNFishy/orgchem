---
cssclasses: ["oc-page", "oc-site", "oc-book"]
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
> **Notes** [[EM W04 Slides|Slides]] [[EM W04 Definitions|Defs]] [[EM W04 Equations|Eqns]] [[EM W04 Derivations|Derivs]] [[EM W04 Flashcards|Cards]] [[EM W04 Questions|Questions]] [[EM W03 - Electric Potential and Potential Energy|◀ W03]] [[EM W05 - Dielectrics, Current, Resistance and Circuits|W05 ▶]]

# W04 · Capacitors

> [!lede]
> **Sources:** [[EM Summary Checklist Week 4 (original).xlsx|EM Summary Checklist Week 4 (original)]] · [[EM Practice W04 - Capacitors - Solutions.pdf|EM Practice W04 - Capacitors - Solutions]] · [[EM Practice W04 - Capacitors - Questions.pdf|EM Practice W04 - Capacitors - Questions]] · [[EM W04 - Capacitors.pdf|EM W04 - Capacitors]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 4, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "EM", "lec": 4, "strip": true, "word": "week"})
```
> [!summary] In one line
> A capacitor is two conductors with equal and opposite charge; its capacitance C = Q/ΔV depends only on geometry (bigger area, smaller gap = bigger C); you find C by Gauss → E → integrate for ΔV → divide; series capacitors add as reciprocals, parallel ones simply add, and the stored energy is ½CV² = ½ε₀E² per unit volume.

## 1. Conductors recap
- At equilibrium charges are stationary, so F = 0 and **E = 0 inside**.
- No sideways field at the surface (charges would slide), so **E is perpendicular to the surface** just outside.
- Gauss: no field inside ⇒ no net charge inside ⇒ all net charge on the surface. Just outside: **E = σ/ε₀**.
- Two oppositely charged plates brought together: the charges move to the **inner faces**; fields from the two plates **add between them (E = σ/ε₀)** and **cancel outside (E = 0)**.

## 2. Capacitance
- **Capacitor**: two conductors carrying **+q and −q** (q is the charge on ONE plate; the net charge is 0).
- **C = q/ΔV**: charge stored per volt. Unit: **farad**, F = C V⁻¹. Depends only on **geometry** (and the material between), not on q or V.
- Parallel plates (area A, gap d): **C = ε₀A/d**. Bigger area and smaller gap ⇒ bigger C. (Huge capacitances: enormous effective area and tiny gaps, as in supercapacitors.)
- **Capacitor vs battery**: a capacitor stores charge/energy in an electric field and releases it quickly; a battery uses chemistry to keep a fixed emf and delivers energy steadily.

## 3. The method for any capacitor
1. **Gauss's law** for E between the conductors.
2. **Integrate** E from the − plate to the + plate to get ΔV (taking ΔV positive).
3. **C = q/ΔV**.
| Capacitor | Gauss gives | ΔV | C |
|---|---|---|---|
| **Parallel plate** | E = q/(ε₀A) | Ed = qd/(ε₀A) | **ε₀A/d** |
| **Spherical** (radii a < b) | E = q/(4πε₀r²) | (q/4πε₀)(1/a − 1/b) | **4πε₀ab/(b − a)** |
| **Isolated sphere** (b → ∞) | | q/(4πε₀a) | **4πε₀a** |
| **Cylindrical / coaxial** (length L) | E = q/(2πε₀Lr) | (q/2πε₀L) ln(b/a) | **2πε₀L/ln(b/a)** |

## 4. Pulling the plates apart
| | Battery **disconnected** (Q fixed) | Battery **connected** (ΔV fixed) |
|---|---|---|
| Q, σ | Same | Halves if d doubles |
| E = σ/ε₀ | **Same** | Halves |
| ΔV = Ed | **Increases** | Same |
| C = ε₀A/d | Decreases | Decreases |
| U | Increases (½Q²/C: you did work) | Halves (½CV²); your work + capacitor's loss both go into the battery |
- Gravity analogy for the disconnected case: lifting a ball higher gives it more energy but the force on it (mg) stays the same.

## 5. Combining capacitors
- **Series**: same charge q on each (charge from the battery induces equal charge on each plate in turn); voltages add.
$$\frac{1}{C_{\text{eq}}} = \frac{1}{C_1} + \frac{1}{C_2} + \cdots$$
  $C_{\text{eq}}$ is **smaller** than the smallest one. Two identical ones: V/2 each, charge q each.
- **Parallel**: same ΔV across each; charges add, splitting in proportion to C.
$$C_{\text{eq}} = C_1 + C_2 + \cdots$$
  (Like merging the plates into one bigger capacitor.) Two identical ones: V each, q/2 each.
- (Opposite of resistors!)

## 6. Energy stored
- Moving charge onto a capacitor gets harder as it charges; the average voltage while charging is half the final one:
$$U = \tfrac12 QV = \tfrac12 CV^2 = \frac{Q^2}{2C}$$
- The energy is stored **in the field**. For parallel plates, with C = ε₀A/d and V = Ed: U = ½ε₀E² × (Ad), so the **energy density** is
$$u = \tfrac12\varepsilon_0E^2$$
  This holds for any electric field.

> [!check] Can you…
> - explain why E is zero inside a conductor and perpendicular at its surface?
> - explain why the field of two oppositely charged plates is σ/ε₀ between and 0 outside?
> - derive C for parallel-plate, spherical, isolated-sphere and cylindrical capacitors?
> - predict what happens to Q, V, E and U when plates are pulled apart with and without a battery?
> - combine capacitors in series and parallel?
> - derive U = ½CV² and u = ½ε₀E²?

## 🚦 Rate this week
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[EM Specification|E&M specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "EM", "lec": 4})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
