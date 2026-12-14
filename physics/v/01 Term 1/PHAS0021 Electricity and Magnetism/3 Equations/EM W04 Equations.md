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
> [[EM W04 - Capacitors|Notes]] [[EM W04 Slides|Slides]] [[EM W04 Definitions|Defs]] **Eqns** [[EM W04 Derivations|Derivs]] [[EM W04 Flashcards|Cards]] [[EM W04 Questions|Questions]] [[EM W03 Equations|◀ W03]] [[EM W05 Equations|W05 ▶]]

# W04 · Equations

> [!lede]
> Capacitors · 10 equations · test yourself: [[EM Equation Recall|🧮 Recall]] · [[EM Equation Match|🎯 Match]] · [[EM Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 4, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Capacitance definition
$$
q = C\,\Delta V
$$
- $q$: charge on one plate (C)
- $C$: capacitance (F)
- $\Delta V$: potential difference (V)

### Parallel-plate capacitance
$$
C = \frac{\varepsilon_0 A}{d}
$$
- $A$: plate area (m²)
- $d$: separation (m)

### Field between parallel plates
$$
E = \frac{\sigma}{\varepsilon_0} = \frac{q}{\varepsilon_0 A}
$$

### Spherical capacitance
$$
C = 4\pi\varepsilon_0\frac{ab}{b-a}
$$
- $a$: inner radius (m)
- $b$: outer radius (m)

### Isolated sphere capacitance
$$
C = 4\pi\varepsilon_0 R
$$

### Cylindrical capacitance
$$
C = \frac{2\pi\varepsilon_0 L}{\ln(b/a)}
$$
- $L$: length (m)

### Capacitors in series
$$
\frac{1}{C_{\text{eq}}} = \sum_i \frac{1}{C_i}
$$

### Capacitors in parallel
$$
C_{\text{eq}} = \sum_i C_i
$$

### Energy stored in a capacitor
$$
U = \tfrac12 CV^2 = \tfrac12 QV = \frac{Q^2}{2C}
$$

### Electric energy density
$$
u = \tfrac12\varepsilon_0E^2
$$
- $u$: energy density (J m⁻³)


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
