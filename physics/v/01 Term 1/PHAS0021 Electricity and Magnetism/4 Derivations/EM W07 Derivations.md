---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W07"]
module: "EM"
lecture: 7
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W07"]]})
```
> [!tabs]
> [[EM W07 - Magnetic Fields due to Currents and Magnetism in Matter|Notes]] [[EM W07 Slides|Slides]] [[EM W07 Definitions|Defs]] [[EM W07 Equations|Eqns]] **Derivs** [[EM W07 Flashcards|Cards]] [[EM W07 Questions|Questions]] [[EM W06 Derivations|◀ W06]] [[EM W08 Derivations|W08 ▶]]

# W07 · Derivations

> [!lede]
> Magnetic Fields due to Currents and Magnetism in Matter · 5 derivations · practise them: [[EM Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 7, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "EM", "lec": 7})
```

## Written out in full
### Force between two parallel wires
*Goal: Find the force per unit length between wires carrying $I_{a}$ and $I_{b}$ a distance d apart.*

1. Wire a makes $B_{a}$ = $\mu ₀I_{a}$/(2πd) at wire b, perpendicular to wire b.
2. Force on length L of wire b: F = $I_{b}$L × $B_{a}$, magnitude $I_{b}$ $LB_{a}$.
3. F/L = $\mu ₀I_{a}$ $I_{b}$/(2πd).
4. Right-hand rules: parallel currents attract, antiparallel repel.

$$
\frac{F}{L} = \frac{\mu_0 I_aI_b}{2\pi d}
$$

### Field inside and outside a long wire
*Goal: Use Ampère's law for a wire of radius R carrying uniform current I.*

1. Circular Amperian loop radius r; B is tangent and constant on it: ∮B·ds = B2πr.
2. Outside (r ≥ R): $I_{\text{enc}}$ = I ⇒ B = μ₀I/(2πr).
3. Inside (r < R): $I_{\text{enc}}$ = I r²/R² ⇒ B2πr = μ₀Ir²/R² ⇒ B = μ₀Ir/(2πR²).
4. B rises linearly to μ₀I/2πR at the surface, then falls as 1/r.

$$
B = \frac{\mu_0 Ir}{2\pi R^2}\ (r<R)
$$

### Solenoid field
*Goal: Show B = μ₀nI inside a long solenoid.*

1. Rectangular Amperian loop, length h along the axis inside, the far side outside.
2. B is uniform and axial inside, ≈ 0 outside, and perpendicular to the short sides: ∮B·ds = Bh.
3. Turns enclosed: nh, so $I_{\text{enc}}$ = nhI.
4. Bh = μ₀nhI ⇒ B = μ₀nI, independent of position inside.

$$
B = \mu_0 nI
$$

### Toroid field
*Goal: Find B inside a toroid of N turns.*

1. Circular Amperian loop of radius r inside the windings: ∮B·ds = B2πr.
2. It encloses N turns: $I_{\text{enc}}$ = NI.
3. B = μ₀NI/(2πr); outside or in the hole $I_{\text{enc}}$ = 0 so B = 0.

$$
B = \frac{\mu_0 NI}{2\pi r}
$$

### Infinite current sheet
*Goal: Find B near a sheet with current K per unit width.*

1. Rectangular loop of length L straddling the sheet; B is parallel to the sheet, opposite above and below.
2. ∮B·ds = 2BL; $I_{\text{enc}}$ = KL.
3. 2BL = μ₀KL ⇒ B = μ₀K/2, independent of distance.

$$
B = \frac{\mu_0 K}{2}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
