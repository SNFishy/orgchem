---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W02"]
module: "EM"
lecture: 2
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W02"]]})
```
> [!tabs]
> **Notes** [[EM W02 Slides|Slides]] [[EM W02 Definitions|Defs]] [[EM W02 Equations|Eqns]] [[EM W02 Derivations|Derivs]] [[EM W02 Flashcards|Cards]] [[EM W02 Questions|Questions]] [[EM W01 - Charge, Coulomb's Law and Electric Field|◀ W01]] [[EM W03 - Electric Potential and Potential Energy|W03 ▶]]

# W02 · Electric Flux and Gauss's Law

> [!lede]
> **Sources:** [[EM Summary Checklist Week 2 (original).xlsx|EM Summary Checklist Week 2 (original)]] · [[EM Practice W02 - Electric Flux and Gauss's Law - Solutions.pdf|EM Practice W02 - Electric Flux and Gauss's Law - Solutions]] · [[EM Practice W02 - Electric Flux and Gauss's Law - Questions.pdf|EM Practice W02 - Electric Flux and Gauss's Law - Questions]] · [[EM W02 - Electric Flux and Gauss's Law.pdf|EM W02 - Electric Flux and Gauss's Law]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 2, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "EM", "lec": 2, "strip": true, "word": "week"})
```
> [!summary] In one line
> Flux counts how many field lines pass through a surface; Gauss's law says the total flux out of any closed surface equals the charge inside divided by ε₀, which (with a clever symmetric surface) gives E for spheres, lines and planes in two lines, and tells us conductors keep E = 0 inside with all their charge on the surface.

## 1. Electric flux
- **Flux** = the amount of "something" passing through an area. **Electric flux ∝ number of field lines through a surface** (the field E ∝ lines per unit area).
- Flat surface, uniform field: **Φ = E·A = EA cos θ**, with θ the angle between E and the surface's **normal n̂**. If E isn't perpendicular to the surface you must take the dot product, or you'd overcount.
- General: **Φ = ∫ E·da**, with da = n̂ da.
- Closed surface: the normal points **outwards**. Lines going out count +, lines coming in count −.
- Dot product: a·b = |a||b| cos θ = $a_{x}$ $b_{x}$ + $a_{y}$ $b_{y}$ + $a_{z}$ $b_{z}$.

## 2. Gauss's law
$$\oint \mathbf{E}\cdot d\mathbf{a} = \frac{Q_{\text{enc}}}{\varepsilon_0}$$
- The net flux through **any closed surface** equals the charge **enclosed** over ε₀.
- Why it's true: for a point charge at the centre of a sphere, E = kQ/R² and area = 4πR², so Φ = Q/ε₀: the R² cancels, so the **distance doesn't matter**. Any other closed shape around the charge catches the same field lines (same solid angle 4π), so the **shape doesn't matter**. Charges outside send lines in and then out again, contributing zero. Superposition then gives Q → $Q_{\text{enc}}$.
- Double the charge, double the flux.
- Gauss's law is **always true**, but only **useful for finding E** when symmetry makes E constant in size and either parallel or perpendicular to the surface everywhere, so E comes out of the integral.

## 3. The Gauss's law recipe
1. Spot the symmetry (spherical, cylindrical, planar).
2. Choose a **Gaussian surface** that matches it, through the point where you want E.
3. LHS: ∮E·da = E × (area where E ⟂ surface); faces where E is along the surface give 0.
4. RHS: $Q_{\text{enc}}$/ε₀ (integrate ρ dV if the density varies).
5. Solve for E.

## 4. Standard results
| Charge distribution | Gaussian surface | Field |
|---|---|---|
| Point charge / anything spherical, outside | Sphere radius r | E = Q/(4πε₀r²) |
| Uniform solid sphere (radius a), **inside** | Sphere r < a; $Q_{\text{enc}}$ = Q r³/a³ | **E = ρr/(3ε₀) = Qr/(4πε₀a³)**: rises linearly |
| Thin spherical shell, inside | Sphere r < a; $Q_{\text{enc}}$ = 0 | **E = 0** |
| Infinite line (λ) | Cylinder radius r, length l (ends give 0) | **E = λ/(2πε₀r)** |
| Infinite thin sheet (σ) | "Pillbox" cylinder through the sheet (flux out of both ends) | **E = σ/(2ε₀)**, same at any distance |
| Charged conductor surface | Pillbox with one end inside the metal | **E = σ/ε₀** just outside |
| Two oppositely charged plates | — | σ/ε₀ between, 0 outside |
- The length l and the pillbox area cancel, as they should.

## 5. Conductors
- Free charges move until they **cancel any field inside**: **E = 0 inside a conductor** at equilibrium.
- Then Φ = 0 through any Gaussian surface inside the metal, so $**Q_{\text{enc}}$ = 0**: **all net charge sits on the outer surface**.
- The field just outside is perpendicular to the surface, E = σ/ε₀.
- A cavity inside an empty conductor has E = 0: this is the **Faraday cage** (why a person in a zapped metal cage is safe and why phones lose signal in a lift).
- **Insulators** only partly cancel an external field by shifting electron clouds: $E_{\text{inside}}$ = $E_{\text{external}}$/$\varepsilon _{r}$. Gauss's law still holds, but charge isn't forced to the surface.
- **Van de Graaff generator**: friction (triboelectric effect) charges a belt; charge carried inside the dome moves to its **outer** surface, so it keeps building up. Sparks happen when the field ionises the air. Outer pie tins fly off one at a time because only the outermost conductor holds the charge.

## 6. Differential form
- Apply Gauss's law to a tiny box dx dy dz: the net flux out is ($\partial E_{x}$/∂x + $\partial E_{y}$/∂y + $\partial E_{z}$/∂z) dx dy dz = ρ dx dy dz/ε₀.
$$\nabla\cdot\mathbf{E} = \frac{\rho}{\varepsilon_0}$$
- **Divergence** = net outflow per unit volume. Positive = source (positive charge); negative = sink (negative charge).
- Use it when E varies over the surface so the integral form doesn't simplify, or to find ρ from a given E.
- If more flux goes in than out, the enclosed charge is negative.

> [!tip] Multiply or integrate?
> If the charge density is constant, Q = ρV. If it varies with position, split into small dV and integrate Q = ∫ρ dV.

> [!check] Can you…
> - define flux and calculate it for a tilted surface?
> - show Gauss's law from Coulomb's law for a point charge and explain why surface shape and size don't matter?
> - use Gauss's law for a solid sphere (inside and outside), a shell, a line and a plane?
> - explain why E = 0 inside a conductor and charge sits on the surface?
> - derive and use ∇·E = ρ/ε₀?

## 🚦 Rate this week
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[EM Specification|E&M specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "EM", "lec": 2})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
