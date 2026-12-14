---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/PS", "phys/PS/L08"]
module: "PS"
lecture: 8
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L08"]]})
```
> [!tabs]
> [[PS L08 - The Sun and Solar Wind|Notes]] [[PS L08 Slides|Slides]] [[PS L08 Definitions|Defs]] **Eqns** [[PS L08 Derivations|Derivs]] [[PS L08 Flashcards|Cards]] [[PS L08 Questions|Questions]] [[PS L07 Equations|◀ L07]] [[PS L09 Equations|L09 ▶]]

# L08 · Equations

> [!lede]
> The Sun and Solar Wind · 8 equations · test yourself: [[PS Equation Recall|🧮 Recall]] · [[PS Equation Match|🎯 Match]] · [[PS Symbols and Units|📏 Symbols]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 8, "page": "eqns"})
```
> [!tip] Test yourself on this sheet
> [[Formula Sheet Quiz|📄 Formula Sheet Quiz]] blanks out parts of these equations. [[Numeric Drill|🔢 Numeric Drill]] gives you calculations with new numbers each time.

### Ideal gas pressure
$$
P = N k_B T
$$
- $P$: pressure (Pa)
- $N$: number density (m⁻³)
- $k_B$: Boltzmann constant (J K⁻¹)
- $T$: temperature (K)

### Magnetic pressure
$$
P_B = \frac{B^2}{2\mu_0}
$$
- $P_B$: magnetic pressure (Pa)
- $B$: magnetic field (T)
- $\mu_0$: permeability of free space (H m⁻¹)

### Sunspot pressure balance
$$
P_{\text{spot}} + \frac{B_{\text{spot}}^2}{2\mu_0} = P_{\text{phot}}
$$
- $P_{\text{spot}}$: gas pressure inside the spot (Pa)
- $P_{\text{phot}}$: photospheric gas pressure (Pa)

### Sunspot temperature
$$
T_{\text{spot}} \approx T_{\text{phot}}\left(1 - \frac{B_{\text{spot}}^2}{2\mu_0 P_{\text{phot}}}\right)
$$

*Assumes equal number densities inside and outside ($N_{i}$ ≈ $N_{o}$).*

### Hα wavelength
$$
\lambda_{H\alpha} = 656.3\ \text{nm}\quad (n = 3 \to 2)
$$

### Fusion rate temperature dependence
$$
\varepsilon_{pp} \propto T^4,\qquad \varepsilon_{CNO} \propto T^{17}
$$

*Background only.*

### Solar wind travel time
$$
t = \frac{d}{v}
$$
- $d$: distance travelled (m)
- $v$: solar wind or CME speed (m s⁻¹)

### Solar wind density falloff
$$
n(r) = n_{1\,\text{AU}}\left(\frac{1\ \text{AU}}{r}\right)^2
$$

*Constant speed, radial flow: density falls as 1/r², so dynamic pressure ρV² does too.*


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
