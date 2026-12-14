---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/PS", "phys/PS/L09"]
module: "PS"
lecture: 9
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L09"]]})
```
> [!tabs]
> [[PS L09 - Planetary Magnetospheres|Notes]] [[PS L09 Slides|Slides]] [[PS L09 Definitions|Defs]] [[PS L09 Equations|Eqns]] **Derivs** [[PS L09 Flashcards|Cards]] [[PS L09 Questions|Questions]] [[PS L08 Derivations|◀ L08]] [[PS L10 Derivations|L10 ▶]]

# L09 · Derivations

> [!lede]
> Planetary Magnetospheres · 3 derivations · practise them: [[PS Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 9, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "PS", "lec": 9})
```

## Written out in full
### Gyroradius and gyrofrequency
*Goal: Find the radius and angular frequency of gyration in a uniform B.*

1. The magnetic force qv⊥B is perpendicular to v, so it supplies the centripetal force.
2. qv⊥B = mv⊥²/$r_{g}$.
3. So $r_{g}$ = mv⊥/(qB).
4. $\omega _{g}$ = v⊥/$r_{g}$ = qB/m, which doesn't depend on speed.

$$
r_g = \frac{m v_\perp}{qB},\quad \omega_g = \frac{qB}{m}
$$

### Mirror point
*Goal: Find where a trapped particle bounces.*

1. μ = ½mv⊥²/B = ½mv² sin²α / B is conserved.
2. The magnetic force does no work, so v is constant.
3. Hence sin²α/B = constant along the path.
4. At the mirror point v∥ = 0, so α = 90° and sin²α = 1: sin²α₀/B₀ = 1/$B_{m}$.
5. $B_{m}$ = B₀/sin²α₀. Small α₀ particles go deeper; if $B_{m}$ exceeds the field at the top of the atmosphere they are lost (the loss cone).

$$
B_m = \frac{B_0}{\sin^2\alpha_0}
$$

### Moon orbital period from the field period (Exam 2023 Q9)
*Goal: Get a moon's orbital period from the period of Jupiter's field seen at the moon.*

1. Jupiter rotates (9.925 h) in the same sense as the moon orbits, so the moon sees the field pattern repeat more slowly.
2. Relative angular speed: 2π/$P_{\text{syn}}$ = 2π/$P_{\text{rot}}$ − 2π/$P_{\text{orb}}$.
3. Io: 1/$P_{\text{orb}}$ = 1/9.925 − 1/12.952, so $P_{\text{orb}}$ ≈ 42.5 h.
4. Europa: 1/$P_{\text{orb}}$ = 1/9.925 − 1/11.223, so $P_{\text{orb}}$ ≈ 85.8 h.
5. Ratio 85.8/42.5 ≈ 2.02: a 2:1 resonance.

$$
\frac{1}{P_{\text{orb}}} = \frac{1}{P_{\text{rot}}} - \frac{1}{P_{\text{syn}}}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
