---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/EM", "phys/EM/W08"]
module: "EM"
lecture: 8
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "W08"]]})
```
> [!tabs]
> [[EM W08 - Electromagnetic Induction|Notes]] [[EM W08 Slides|Slides]] [[EM W08 Definitions|Defs]] [[EM W08 Equations|Eqns]] **Derivs** [[EM W08 Flashcards|Cards]] [[EM W08 Questions|Questions]] [[EM W07 Derivations|◀ W07]] [[EM W09 Derivations|W09 ▶]]

# W08 · Derivations

> [!lede]
> Electromagnetic Induction · 7 derivations · practise them: [[EM Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "EM", "lec": 8, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "EM", "lec": 8})
```

## Written out in full
### Flux through a rectangular loop near a long wire
*Goal: Find $\Phi _{B}$ through a loop (sides b parallel and e perpendicular to the wire, near side at distance c).*

1. B = μ₀I/(2πr) depends only on r, so use strips parallel to the wire: da = b dr.
2. $\Phi _{B}$ = $\int _{c}^{c+e}$ (μ₀I/2πr) b dr.
3. = (μ₀Ib/2π) ln[(c + e)/c].

$$
\Phi_B = \frac{\mu_0 Ib}{2\pi}\ln\left(1+\frac{e}{c}\right)
$$

### Displacement current equals conduction current
*Goal: Show $I_{d}$ = I between the plates of a charging capacitor.*

1. Between the plates E = Q/(ε₀A), so $\Phi _{E}$ = EA = Q/ε₀.
2. $I_{d}$ = ε₀ $d\Phi _{E}$/dt = dQ/dt = I.
3. Surface S₁ (cut by the wire) sees conduction current I; surface S₂ (between the plates) sees $I_{d}$ = I, so the Ampère–Maxwell law gives the same answer for both.

$$
I_d = \frac{dQ}{dt} = I
$$

### Differential form of Faraday's law
*Goal: Show ∇ × E = −∂B/∂t.*

1. Faraday: ∮E·ds = −d/dt ∫B·da.
2. Stokes on the left: ∫(∇ × E)·da.
3. The surface is fixed, so the time derivative moves inside: −∫(∂B/∂t)·da.
4. True for every surface, so the integrands match: ∇ × E = −∂B/∂t.

$$
\nabla\times\mathbf{E} = -\frac{\partial\mathbf{B}}{\partial t}
$$

### EMF of a sliding bar
*Goal: Find the EMF and current for a bar of length l moving at v on rails in field B.*

1. Area of the circuit: lx, so $\Phi _{B}$ = Blx.
2. ε = −$d\Phi _{B}$/dt = −Bl dx/dt = −Blv.
3. I = Blv/R; by Lenz the current opposes the growing flux, and the force IlB on the bar opposes the motion.

$$
\mathcal{E} = Blv
$$

### EMF of a rotating bar
*Goal: Find the EMF between the ends of a bar of length l spinning at ω about one end.*

1. A piece dr at radius r moves at v = ωr.
2. Its motional EMF: dε = Bv dr = Bωr dr.
3. ε = $B\omega \int ₀^{l}$ r dr = ½Bωl².

$$
\mathcal{E} = \tfrac12 B\omega l^2
$$

### Inductance of a solenoid
*Goal: Show L = μ₀N²A/l.*

1. B = μ₀NI/l inside.
2. Flux through one turn: BA = μ₀NAI/l; through all N turns: μ₀N²AI/l.
3. ε = −dΦ/dt = −(μ₀N²A/l) dI/dt.
4. Compare with ε = −L dI/dt: L = μ₀N²A/l.

$$
L = \frac{\mu_0N^2A}{l}
$$

### No magnetic monopoles from Biot–Savart
*Goal: Show ∇·B = 0.*

1. dB = (μ₀I/4π) ds × r̂/r².
2. ∇·(P × Q) = Q·(∇ × P) − P·(∇ × Q), with P = ds (∇ × ds = 0) and Q = r̂/r².
3. r̂/r² = −∇(1/r), and the curl of a gradient is zero, so ∇·dB = 0.
4. Summing all elements: ∇·B = 0, and by the divergence theorem ∮B·da = 0.

$$
\nabla\cdot\mathbf{B} = 0
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
