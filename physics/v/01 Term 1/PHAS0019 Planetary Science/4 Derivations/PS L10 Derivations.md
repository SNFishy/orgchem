---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/PS", "phys/PS/L10"]
module: "PS"
lecture: 10
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L10"]]})
```
> [!tabs]
> [[PS L10 - Planetary Atmospheres|Notes]] [[PS L10 Slides|Slides]] [[PS L10 Definitions|Defs]] [[PS L10 Equations|Eqns]] **Derivs** [[PS L10 Flashcards|Cards]] [[PS L10 Questions|Questions]] [[PS L09 Derivations|◀ L09]] [[PS L11 Derivations|L11 ▶]]

# L10 · Derivations

> [!lede]
> Planetary Atmospheres · 6 derivations · practise them: [[PS Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 10, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "PS", "lec": 10})
```

## Written out in full
### Effective temperature of a planet
*Goal: Find the equilibrium temperature of a planet heated by the Sun.*

1. Assume an isothermal sphere of radius a that reflects a fraction A of sunlight and radiates as a blackbody.
2. The flux at R AU is F/R², and the planet intercepts it over its projected disk πa². Absorbed power: πa²F(1 − A)/R².
3. It radiates from its whole surface: emitted power $4\pi a²\sigma T_{e}$⁴.
4. In equilibrium, absorbed = emitted: $4\pi a²\sigma T_{e}$⁴ = πa²F(1 − A)/R².
5. The radius cancels: $T_{e}$⁴ = F(1 − A)/(4σR²).

$$
T_e = \left[\frac{F(1-A)}{4\sigma R^2}\right]^{1/4}
$$

### The solar constant
*Goal: Find the solar power per unit area at Earth.*

1. Treat the Sun as a blackbody at 5780 K: power per area σT⁴.
2. Multiply by its surface area 4πR☉²: L = 5.67 × 10⁻⁸ × 5780⁴ × 4π × (6.955 × 10⁸)² ≈ 3.85 × 10²⁶ W.
3. This passes through a sphere of radius 1 AU = 1.496 × 10¹¹ m.
4. F = L/(4π(1 AU)²) ≈ 1370 W m⁻².

$$
F = \frac{\sigma T_\odot^4 R_\odot^2}{d^2} \approx 1370\ \text{W m}^{-2}
$$

### Pressure falls exponentially with height
*Goal: Show p = $p₀e^{-z/H}$ with H = kT/(mg).*

1. Hydrostatic equilibrium: dp/dz = −ρg.
2. Ideal gas: p = (N/V)kT and ρ = (N/V)m, so ρ = pm/(kT).
3. dp/dz = −(mg/kT)p, i.e. dp/p = −(mg/kT)dz.
4. Integrate from the surface (p₀ at z = 0): ln(p/p₀) = −mgz/(kT), taking T and g constant.
5. p = $p₀e^{-z/H}$ with H = kT/(mg). (No need to learn this derivation; know the result.)

$$
p = p_0 e^{-z/H},\quad H = \frac{kT}{mg}
$$

### Mass of an atmosphere from its surface pressure
*Goal: Get the total mass of an atmosphere from p₀.*

1. Pressure at the surface is the weight of the air above per unit area: p₀ = $M_{a}$tm g / (4πR²).
2. Rearrange: $M_{a}$tm = 4πR²p₀/g.
3. Earth: 4π(6.37 × 10⁶)² × 1.0 × 10⁵ / 9.81 ≈ 5.2 × 10¹⁸ kg.

$$
M_{atm} = \frac{4\pi R^2 p_0}{g}
$$

### Why rising air cools
*Goal: Explain the adiabatic lapse rate.*

1. A rising air parcel moves into lower pressure, so it expands.
2. Expanding pushes the surrounding air back: the parcel does work.
3. The parcel is big, so it exchanges almost no heat with its surroundings: the process is adiabatic.
4. The work comes from its internal (kinetic) energy, so its temperature drops.
5. For dry air this gives about 10 °C per km on Earth (g/$c_{p}$): the dry adiabatic lapse rate.

$$
\Gamma_d = -\frac{dT}{dz} = \frac{g}{c_p} \approx 10\ \text{K km}^{-1}
$$

### Westerly thermal wind in both hemispheres
*Goal: Explain why the thermal wind blows west to east in both hemispheres.*

1. The equator is heated more than the poles, so warm air near the equator gives higher pressure aloft.
2. The pressure-gradient force pushes air poleward: north in the north, south in the south.
3. Coriolis deflects to the right in the north, so northward air turns east.
4. Coriolis deflects to the left in the south, so southward air also turns east.
5. Both the pressure gradient and Coriolis flip across the equator, so the wind is westerly (towards the east) in both: the jet streams.

$$
\text{PGF poleward} + \text{Coriolis} \Rightarrow \text{westerly jets in both hemispheres}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
