---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/PS", "phys/PS/L05"]
module: "PS"
lecture: 5
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L05"]]})
```
> [!tabs]
> [[PS L05 - Planetary Rings|Notes]] [[PS L05 Slides|Slides]] [[PS L05 Definitions|Defs]] [[PS L05 Equations|Eqns]] **Derivs** [[PS L05 Flashcards|Cards]] [[PS L05 Questions|Questions]] [[PS L04 Derivations|◀ L04]] [[PS L06 Derivations|L06 ▶]]

# L05 · Derivations

> [!lede]
> Planetary Rings · 2 derivations · practise them: [[PS Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 5, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "PS", "lec": 5})
```

## Written out in full
### Where is a resonance with a moon?
*Goal: Find the radius where a particle's period is p/q of a moon's.*

1. Kepler's third law: P² ∝ r³, so P ∝ $r^{3/2}$.
2. Require $P_{\text{particle}}$ = (p/q) $P_{\text{moon}}$.
3. So ($r_{\text{res}}$/$r_{\text{moon}}$)${}^{3/2}$ = p/q.
4. Hence $r_{\text{res}}$ = $r_{\text{moon}}$ (p/q)${}^{2/3}$.
5. Example: 2:1 with Mimas (r ≈ 185 500 km): r = 185 500 × (1/2)${}^{2/3}$ ≈ 117 000 km, the outer edge of the B ring.

$$
r_{\text{res}} = r_{\text{moon}}(p/q)^{2/3}
$$

### Why a radial spoke shears
*Goal: Show a radial line of orbiting particles can't stay radial.*

1. Angular speed of an orbiting particle: ω = √(GM/r³).
2. So ω decreases with r: dω/dr = −(3/2)ω/r.
3. After time t, a particle at r has moved angle ω(r)t; inner particles get ahead.
4. The line tilts into a trailing spiral, so radial spokes are temporary (unless driven by something corotating with Saturn).

$$
\omega \propto r^{-3/2}
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
