---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/MM3", "phys/MM3/W09"]
module: "MM3"
lecture: 9
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W09"]]})
```
> [!tabs]
> [[MM3 W09 - Special Relativity I Lorentz Transformation|Notes]] [[MM3 W09 Slides|Slides]] **Defs** [[MM3 W09 Equations|Eqns]] [[MM3 W09 Derivations|Derivs]] [[MM3 W09 Flashcards|Cards]] [[MM3 W09 Questions|Questions]] [[MM3 W08 Definitions|◀ W08]] [[MM3 W10 Definitions|W10 ▶]]

# W09 · Definitions

> [!lede]
> Special Relativity I: Lorentz Transformation · 28 definitions · test yourself: [[MM3 Definition Test|🔤 Definition Test]] · [[MM3 Definition Recall|🧠 Recall]] · [[MM3 Fill the Gap|✏️ Fill the Gap]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 9, "page": "defs"})
```
- **Luminiferous aether**: The physical medium that 19th-century physics assumed light waves must oscillate in. No experiment has ever detected it.
- **Michelson–Morley experiment**: An interferometer with two perpendicular arms, rotated to look for a fringe shift caused by the Earth's motion through the aether. It finds no shift.
- **Inertial system**: A system of coordinates such that all isolated bodies move with uniform velocity in it.
- **Inertial observer**: An observer for whom all isolated bodies move with uniform velocity; an observer at rest in an inertial system.
- **Einstein's first postulate**: The laws of physics have the same form in all inertial systems.
- **Einstein's second postulate**: The velocity of light in empty space is a universal constant, the same for all observers.
- **Event**: Something that happens at a particular point in space at a particular time, specified by (t, x, y, z).
- **Galilean transformation**: The pre-Einstein relation between inertial frames: t′ = t, x′ = x, y′ = y, z′ = z − vt.
- **Lorentz transformation**: The linear transformation between inertial frames that keeps the speed of light the same: ct′ = γ(ct − βz), z′ = γ(z − βct), x′ = x, y′ = y.
- **Lorentz factor**: γ = 1/√(1 − v²/c²). It is always at least 1 and tends to 1 at low speed.
- **Beta (β)**: The speed as a fraction of the speed of light, β = v/c.
- **Boost**: A change from one inertial frame to another moving at constant velocity relative to it.
- **Four-vector**: An object which transforms via the Lorentz matrices when boosted between inertial frames.
- **Metric**: The matrix that sits in the middle of a scalar product and encodes the geometry. For special relativity G = diag(1, −1, −1, −1).
- **Minkowski space-time**: Flat space-time with three space dimensions and one time dimension, described by the metric diag(1, −1, −1, −1).
- **Lorentz invariant**: A quantity with the same value in every inertial frame, for example the scalar product of two four-vectors.
- **Rest length**: The length of an object measured in the frame in which it is at rest.
- **Length contraction**: A moving object is measured to be shorter along its direction of motion: L = L₀/γ.
- **Proper time**: The time measured in the rest frame of the clock or object itself.
- **Time dilation**: A moving clock is measured to run slow: Δt = γΔt₀.
- **Relativity of simultaneity**: Two events that are simultaneous for one inertial observer are in general not simultaneous for another.
- **Spacetime interval**: q² = (cΔt)² − Δx² − Δy² − Δz² between two events. It is the same in all inertial frames.
- **Time-like interval**: q² > 0. A signal slower than light can connect the events, their time order is the same in every frame, and there is a frame where they are at the same place.
- **Space-like interval**: q² < 0. Nothing can travel between the events, their time order depends on the frame, and there is a frame where they are simultaneous.
- **Light-like interval**: q² = 0. Only something travelling at the speed of light can connect the events.
- **Relativistic Doppler effect**: The change in observed frequency and wavelength of light due to relative motion of source and observer, including time dilation.
- **Red shift**: The lowering of frequency (lengthening of wavelength) of light from a receding source.
- **Transverse Doppler effect**: The frequency shift f = f₀/γ for a source moving perpendicular to the line of sight. It comes from time dilation alone.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
