---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W01"]
module: "EM"
lecture: 1
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W01"]]})
```
> [!tabs]
> **Notes** [[EM W01 Slides|Slides]] [[EM W01 Definitions|Defs]] [[EM W01 Equations|Eqns]] [[EM W01 Derivations|Derivs]] [[EM W01 Flashcards|Cards]] [[EM W01 Questions|Questions]] [[EM W02 - Electric Flux and Gauss's Law|W02 ▶]]

# W01 · Charge, Coulomb's Law and Electric Field

> [!lede]
> **Sources:** [[EM Practice W01a - Charge and Coulomb's Law - Solutions.pdf|EM Practice W01a - Charge and Coulomb's Law - Solutions]] · [[EM Practice W01b - Electric Field - Solutions.pdf|EM Practice W01b - Electric Field - Solutions]] · [[EM Practice W01a - Charge and Coulomb's Law - Questions.pdf|EM Practice W01a - Charge and Coulomb's Law - Questions]] · [[EM Practice W01b - Electric Field - Questions.pdf|EM Practice W01b - Electric Field - Questions]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 1, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "EM", "lec": 1, "strip": true, "word": "week"})
```
> [!summary] In one line
> Charge comes in whole multiples of e and is conserved; two charges push or pull with Coulomb's inverse-square force; the electric field E = F/q tells you the force per unit charge anywhere, and you find it for any shape by adding up (integrating) the fields of tiny pieces.

## 1. Electric charge
- Two kinds: **positive** and **negative**. Like charges repel, unlike attract.
- **Quantised**: every charge is a whole number of **e = 1.602 × 10⁻¹⁹ C**: q = ne.
- **Conserved**: the total charge of an isolated system never changes (you can only move it around).
- **Conductors** let charge move freely (metals: electrons move); **insulators** don't. Touching two identical conducting spheres shares their total charge **equally**.
- **Current** is charge flow: I = dq/dt, so q = It for a steady current.

## 2. Coulomb's law
- Force between two point charges:
$$\mathbf{F}_{12} = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r^2}\hat{\mathbf{r}}_{12}$$
- k = 1/4πε₀ = 8.99 × 10⁹ N m² C⁻², ε₀ = 8.85 × 10⁻¹² F m⁻¹.
- Inverse square, along the line joining the charges, obeys Newton's third law.
- **Superposition**: the force on a charge from many others is the **vector sum** of each pair force. Always draw a diagram and add components.
- Shell theorem: a uniformly charged spherical shell acts like a point charge at its centre for points outside, and gives **zero** force inside.

## 3. The electric field
- **E = F/q₀**: force per unit positive test charge (N C⁻¹ = V m⁻¹). The field exists whether or not the test charge is there.
- Point charge: **E = kq/r²**, radially outward for +q, inward for −q.
- Superposition again: add the vector fields from each charge.
- **Field lines**: start on + charges, end on − charges; the field is tangent to them; closer lines mean a stronger field; they never cross. The number of lines leaving a charge ∝ its charge.

## 4. The electric dipole
- Charges +q and −q separated by d. **Dipole moment p = qd**, pointing from − to +.
- Far along the axis (z ≫ d): **E = 2kp/z³** (falls off as 1/z³, faster than a point charge because the two fields nearly cancel).
- In a uniform field a dipole feels **no net force** but a **torque τ = p × E** (|τ| = pE sin θ) that turns it to line up with E.
- Potential energy **U = −p·E = −pE cos θ**: lowest when aligned (θ = 0), highest when anti-aligned. Work to rotate: W = $U_{f}$ − $U_{i}$.

## 5. Continuous charge distributions
- Densities: line **λ = dq/dl** (C m⁻¹), surface **σ = dq/dA** (C m⁻²), volume **ρ = dq/dV** (C m⁻³).
- Recipe:
  1. Split into small pieces dq (= λ dl, σ dA or ρ dV).
  2. Write dE = k dq/r² for one piece, with its direction.
  3. Use **symmetry** to kill components that cancel.
  4. Integrate the surviving component.
- **Ring** (charge Q, radius R) on its axis: E = kQz/(z² + R²)${}^{3/2}$. Zero at the centre and at infinity, maximum at z = R/√2.
- **Disk** (σ, radius R) on its axis: build from rings with dq = σ 2πr dr:
$$E_z = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{z}{\sqrt{z^2+R^2}}\right)$$
  - z ≫ R: becomes kQ/z² (looks like a point charge).
  - R ≫ z (infinite sheet): **E = σ/2ε₀**, independent of distance.
- **Infinite line** (λ): E = λ/(2πε₀r) (easier with Gauss's law next week).

## 6. A charge moving in a field
- F = qE, so **a = qE/m**: uniform field ⇒ constant acceleration, so use the suvat equations (like projectiles in gravity).
- Electrons accelerate opposite to E. Example: Millikan's oil drop is held still when qE = mg, showing charge is quantised.

> [!tip] Exam habits
> - Convert μC, nC, cm before substituting.
> - For several charges, draw each force/field vector, then add x and y components.
> - Check limits: a finite object should look like a point charge from far away.

> [!check] Can you…
> - state Coulomb's law and use superposition with vectors?
> - define E and sketch field lines for a point charge, a dipole and two like charges?
> - derive the field on the axis of a ring and a disk, and check the limits?
> - find the torque and potential energy of a dipole in a uniform field?
> - work out the motion of a charge in a uniform field?

## 🚦 Rate this week
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[EM Specification|E&M specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "EM", "lec": 1})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
