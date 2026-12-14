---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/PS", "phys/PS/L06"]
module: "PS"
lecture: 6
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L06"]]})
```
> [!tabs]
> [[PS L06 - Planetary Interiors|Notes]] [[PS L06 Slides|Slides]] [[PS L06 Definitions|Defs]] [[PS L06 Equations|Eqns]] **Derivs** [[PS L06 Flashcards|Cards]] [[PS L06 Questions|Questions]] [[PS L05 Derivations|◀ L05]] [[PS L07 Derivations|L07 ▶]]

# L06 · Derivations

> [!lede]
> Planetary Interiors · 5 derivations · practise them: [[PS Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 6, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "PS", "lec": 6})
```

## Written out in full
### Radiometric age formula
*Goal: Find a sample's age from parent N and daughter n.*

1. Decay rate is proportional to N: dN/dt = −N/τ, so N = $N₀e^{-t/\tau }$.
2. Half-life: N/N₀ = ½ = $e^{-t½/\tau }$, so t½ = τ ln 2.
3. Each decay makes one daughter: n = N₀ − N = N₀(1 − $e^{-t/\tau }$).
4. Replace N₀ = $Ne^{t/\tau }$: n = N($e^{t/\tau }$ − 1).
5. Rearrange: $e^{t/\tau }$ = n/N + 1, so t = τ ln(n/N + 1).

$$
t = \tau\ln\left(\frac{n}{N}+1\right)
$$

### Gravitational energy of a uniform sphere
*Goal: Show U = −3GM²/5R.*

1. Build the sphere from shells of thickness dr: mass dm = 4πr²ρ dr.
2. Each shell's energy: dU = −G m(r) dm / r.
3. Constant density: m(r) = (4/3)πr³ρ.
4. dU = −G(4/3 πr³ρ)(4πr²ρ dr)/r = −(16/3)Gπ²ρ²r⁴ dr.
5. Integrate 0 → R: U = −(16/15)Gπ²ρ²R⁵.
6. Substitute ρ = 3M/4πR³: U = −3GM²/5R.

$$
U = -\frac{3GM^2}{5R}
$$

### Jupiter's contraction rate
*Goal: Estimate how fast Jupiter shrinks from its excess emission.*

1. U = −3GM²/5R, so dU/dt = (3GM²/5R²) dR/dt.
2. The excess power radiated (~6 × 10¹⁷ W) must come from this loss of U.
3. dR/dt = (5R²/3GM²) × 6 × 10¹⁷ with M = 1.9 × 10²⁷ kg, R = 7.0 × 10⁷ m.
4. dR/dt ≈ 2 × 10⁻¹¹ m s⁻¹ ≈ 0.6 mm per year.

$$
\frac{dR}{dt} \approx 0.6\ \text{mm yr}^{-1}
$$

### Hydrostatic equilibrium
*Goal: Derive dP/dr = −Gmρ/r².*

1. Take a slab of area dA, thickness dr, at radius r: mass ρ dA dr.
2. Downward forces: pressure from above P(r + dr)dA plus gravity Gm(r)ρ dA dr/r².
3. Upward force: pressure from below P(r)dA.
4. Balance: P(r)dA = P(r + dr)dA + Gmρ dA dr/r².
5. So P(r + dr) − P(r) = −Gmρ dr/r², giving dP/dr = −Gm(r)ρ(r)/r².

$$
\frac{dP}{dr} = -\frac{Gm(r)\rho(r)}{r^2}
$$

### Lower limit on central pressure
*Goal: Show $P_{c}$ > GM²/8πR⁴.*

1. Mass conservation dm = 4πr²ρ dr turns dP/dr into dP/dm = −Gm/(4πr⁴).
2. Integrate from centre (m = 0) to surface (m = M): $P_{c}$ − $P_{s}$ = $\int ₀^{M}$ Gm/(4πr⁴) dm.
3. Everywhere r < R, so 1/r⁴ > 1/R⁴: the integral > $\int ₀^{M}$ Gm/(4πR⁴) dm = GM²/(8πR⁴).
4. Surface pressure $P_{s}$ ≈ 0, so $P_{c}$ > GM²/8πR⁴.

$$
P_c > \frac{GM^2}{8\pi R^4}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
