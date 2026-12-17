---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W03"]
module: "EM"
lecture: 3
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W03"]]})
```
> [!tabs]
> **Notes** [[EM W03 Slides|Slides]] [[EM W03 Definitions|Defs]] [[EM W03 Equations|Eqns]] [[EM W03 Derivations|Derivs]] [[EM W03 Flashcards|Cards]] [[EM W03 Questions|Questions]] [[EM W02 - Electric Flux and Gauss's Law|◀ W02]] [[EM W04 - Capacitors|W04 ▶]]

# W03 · Electric Potential and Potential Energy

> [!lede]
> **Sources:** [[EM Summary Checklist Week 3 (original).xlsx|EM Summary Checklist Week 3 (original)]] · [[EM Practice W03 - Electric Potential - Solutions.pdf|EM Practice W03 - Electric Potential - Solutions]] · [[EM Practice W03 - Electric Potential - Questions.pdf|EM Practice W03 - Electric Potential - Questions]] · [[EM W03 - Electric Potential and Potential Energy.pdf|EM W03 - Electric Potential and Potential Energy]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 3, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "EM", "lec": 3, "strip": true, "word": "week"})
```
> [!summary] In one line
> Potential energy U is the energy a charge has because of other charges; potential V is that energy per coulomb (a scalar, so it just adds up); E points downhill in V (E = −∇V), and you can get V from E by integrating, or E from V by differentiating.

## 1. The big picture: four linked quantities
| | Involves both charges | Per coulomb of the test charge |
|---|---|---|
| **Vector (force-like)** | Force **F = kq₁q₂/r²** | Field **E = kq₁/r²** |
| **Scalar (energy-like)** | Potential energy **U = kq₁q₂/r** | Potential **V = kq₁/r** |
- Divide by q₂ to go from F → E or U → V; multiply by q₂ to go back.
- Integrate (with a minus sign) to go from F → U or E → V; differentiate (with a minus sign) to go back.

## 2. Electric potential energy
- Work done **by the field** moving q from a to b: W = ∫ F·ds = q∫E·ds.
- To push a charge we must apply an equal and opposite force, so the work **we** do is W = −q∫ₐᵇ E·ds = ΔU.
- For a point charge q₁: W = (q₁q₂/4πε₀)(1/$r_{b}$ − 1/$r_{a}$). It depends only on the **start and end points**, not the path: the electrostatic force is **conservative**.
- Pushing a proton towards another positive charge: we do positive work, the field does negative work, and U increases.
- **System of point charges**: bring them in one at a time from infinity and add the work for every **pair**:
$$U = \frac{1}{4\pi\varepsilon_0}\sum_{\text{pairs}}\frac{q_iq_j}{r_{ij}} = \frac{1}{2}\cdot\frac{1}{4\pi\varepsilon_0}\sum_{i\ne j}\frac{q_iq_j}{r_{ij}}$$
  (the ½ stops each pair being counted twice).
- **Uniformly charged sphere** (build it shell by shell): U = (3/5) Q²/(4πε₀a).

## 3. Electric potential
- **V = U/q**: potential energy per coulomb. Units J C⁻¹ = **volts**. Only **differences** matter; we usually set V(∞) = 0.
- **Potential difference** ΔV = energy change per coulomb between two points: ΔU = qΔV. (1 eV = energy of one electron charge through 1 V = 1.602 × 10⁻¹⁹ J.)
- From the field: **V(b) − V(a) = −∫ₐᵇ E·ds**, so V(b) = −$\int _{\infty}^{b}$ E·ds.
- Point charge: **V = kq/r**.
- Many charges: **V = Σ $kq_{j}$/$r_{j}$**. V is a **scalar**, so just add the numbers (signs matter, directions don't). Unlike E, potentials can't cancel by geometry, only by sign.
- **Continuous**: V = (1/4πε₀)∫dq/r = (1/4πε₀)∫ρ dτ/r. Usually much easier than integrating the vector E.

## 4. Field from potential: E = −∇V
- Since F = −∇U and F = qE, U = qV: **E = −∇V**.
- E points from high to low potential (the way a + charge would roll "downhill"); E is perpendicular to **equipotentials** and strongest where they are close together. Uniform field: E = ΔV/d.
- Gradient in different coordinates:
  - Cartesian: ∇V = (∂V/∂x, ∂V/∂y, ∂V/∂z)
  - Cylindrical (ρ, φ, z): ∇V = ∂V/∂ρ ρ̂ + (1/ρ)∂V/∂φ φ̂ + ∂V/∂z ẑ
  - Spherical (r, θ, φ): ∇V = ∂V/∂r r̂ + (1/r)∂V/∂θ θ̂ + (1/(r sin θ))∂V/∂φ φ̂
- **Inside a conductor E = 0, so V is constant** (not necessarily zero). The whole conductor is one equipotential.

## 5. The dipole potential
- Molecules like water have a **permanent** dipole (oxygen pulls electrons). Others get an **induced** dipole in an applied field; how easily is the **polarisability** (bulk version: susceptibility).
- Charges ±q at ±d (separation 2d), dipole moment **p = 2qd** (from − to +).
- Using the cosine rule and the binomial expansion (1 + x)${}^{-1/2}$ ≈ 1 − x/2 for r ≫ d:
$$V_{\text{dipole}} = \frac{1}{4\pi\varepsilon_0}\frac{p\cos\theta}{r^2}$$
- Falls as 1/r² (one power faster than a point charge). Zero on the perpendicular bisector (θ = 90°).

## 6. Worked continuous examples
- **Ring** (Q, radius a), on axis: every bit is the same distance away, so V = Q/(4πε₀√(x² + a²)). Then $E_{x}$ = −dV/dx = Qx/[4πε₀(x² + a²)${}^{3/2}$] (matches last week, with much less work).
- **Disk** (σ, radius a), on axis: rings of charge σ2πr dr; substitute u = x² + r²:
$$V = \frac{\sigma}{2\varepsilon_0}\left(\sqrt{x^2+a^2} - x\right),\qquad E_x = -\frac{dV}{dx} = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{x}{\sqrt{x^2+a^2}}\right)$$

## 7. Lightning sense
- Safest place in a storm: **inside a car** (a conducting shell: no field inside, so no current through you; don't touch the doors). Rubber soles are too thin to matter; trees, towers and metal rods are terrible ideas.

> [!check] Can you…
> - explain the difference between U and V, and between F and E?
> - derive U for two point charges and V(b) − V(a) = −∫E·ds?
> - find U for a group of charges by summing over pairs?
> - derive the dipole potential using the binomial expansion?
> - find V then E for a ring and a disk on axis?
> - use E = −∇V in Cartesian, cylindrical and spherical coordinates?

## 🚦 Rate this week
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[EM Specification|E&M specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "EM", "lec": 3})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
