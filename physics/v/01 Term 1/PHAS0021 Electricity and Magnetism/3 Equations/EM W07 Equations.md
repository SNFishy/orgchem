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
> [[EM W07 - Magnetic Fields due to Currents and Magnetism in Matter|Notes]] [[EM W07 Slides|Slides]] [[EM W07 Definitions|Defs]] **Eqns** [[EM W07 Derivations|Derivs]] [[EM W07 Flashcards|Cards]] [[EM W07 Questions|Questions]] [[EM W06 Equations|◀ W06]] [[EM W08 Equations|W08 ▶]]

# W07 · Equations

> [!lede]
> Magnetic Fields due to Currents and Magnetism in Matter · 11 equations · test yourself: [[EM Equation Recall|🧮 Recall]] · [[EM Equation Match|🎯 Match]] · [[EM Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 7, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Force per length between parallel wires
$$
\frac{F}{L} = \frac{\mu_0 I_aI_b}{2\pi d}
$$
- $F/L$: force per unit length (N m⁻¹)
- $I_a,I_b$: currents (A)
- $d$: separation (m)

*Parallel currents attract, antiparallel repel.*

### Ampère's law
$$
\oint\mathbf{B}\cdot d\mathbf{s} = \mu_0 I_{\text{enc}}
$$

### Field outside a long wire (Ampère)
$$
B = \frac{\mu_0 I}{2\pi r}
$$

### Field inside a long wire (uniform current)
$$
B = \frac{\mu_0 I r}{2\pi R^2}
$$
- $R$: wire radius (m)
- $r$: distance from the axis (r < R) (m)

### Solenoid field
$$
B = \mu_0 nI
$$
- $n$: turns per unit length (m⁻¹)

### Toroid field
$$
B = \frac{\mu_0 NI}{2\pi r}
$$
- $N$: total number of turns (none)
- $r$: radius inside the toroid (m)

### Infinite current sheet
$$
B = \frac{\mu_0 K}{2}
$$
- $K$: current per unit width (A m⁻¹)

### Field in a magnetic material
$$
\mathbf{B} = (1+\chi_m)\mathbf{B}_0 = \mu_r\mathbf{B}_0
$$

### Magnetisation
$$
\mathbf{M} = \frac{\sum\boldsymbol\mu}{V}
$$

### Curie's law
$$
M = C\frac{B_0}{T}
$$
- $C$: Curie constant (K A T⁻¹ m⁻¹)
- $T$: temperature (K)

### Saturation magnetisation
$$
M_{\max} = n\mu
$$
- $n$: dipoles per unit volume (m⁻³)
- $\mu$: dipole moment of each (A m²)


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
