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
> [[PS L08 - The Sun and Solar Wind|Notes]] [[PS L08 Slides|Slides]] [[PS L08 Definitions|Defs]] [[PS L08 Equations|Eqns]] **Derivs** [[PS L08 Flashcards|Cards]] [[PS L08 Questions|Questions]] [[PS L07 Derivations|◀ L07]] [[PS L09 Derivations|L09 ▶]]

# L08 · Derivations

> [!lede]
> The Sun and Solar Wind · 1 derivations · practise them: [[PS Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 8, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "PS", "lec": 8})
```

## Written out in full
### Sunspot temperature from pressure balance
*Goal: Show a sunspot is cooler than the photosphere.*

1. Model the spot as a vertical cylinder with field $B_{\text{spot}}$ along its axis; the field outside is negligible.
2. Ideal gas: $P_{\text{spot}}$ = $N_{i}$ $k_{B}$ $T_{\text{spot}}$ and $P_{\text{phot}}$ = $N_{o}$ $k_{B}$ $T_{\text{phot}}$.
3. Total pressure balances across the boundary: $P_{\text{spot}}$ + $B_{\text{spot}}$²/2μ₀ = $P_{\text{phot}}$.
4. Divide by $P_{\text{phot}}$: $P_{\text{spot}}$/$P_{\text{phot}}$ = 1 − $B_{\text{spot}}$²/($2\mu ₀P_{\text{phot}}$).
5. Substitute the gas law: $T_{\text{spot}}$/$T_{\text{phot}}$ = ($N_{o}$/$N_{i}$)(1 − $B_{\text{spot}}$²/($2\mu ₀P_{\text{phot}}$)).
6. With $N_{i}$ ≈ $N_{o}$, $T_{\text{spot}}$ ≈ $T_{\text{phot}}$(1 − $B_{\text{spot}}$²/$2\mu ₀P_{\text{phot}}$) < $T_{\text{phot}}$: magnetic pressure takes part of the load, so less thermal pressure (lower T) is needed. Cooler means darker.

$$
T_{\text{spot}} \approx T_{\text{phot}}\left(1 - \frac{B_{\text{spot}}^2}{2\mu_0 P_{\text{phot}}}\right)
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
