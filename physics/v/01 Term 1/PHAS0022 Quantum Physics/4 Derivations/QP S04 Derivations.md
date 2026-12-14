---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/QP", "phys/QP/S04"]
module: "QP"
lecture: 4
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S04"]]})
```
> [!tabs]
> [[QP S04 - One-Dimensional Time-Independent Problems|Notes]] [[QP S04 Slides|Slides]] [[QP S04 Definitions|Defs]] [[QP S04 Equations|Eqns]] **Derivs** [[QP S04 Flashcards|Cards]] [[QP S04 Questions|Questions]] [[QP S03 Derivations|◀ S03]] [[QP S05 Derivations|S05 ▶]]

# S04 · Derivations

> [!lede]
> One-Dimensional Time-Independent Problems · 6 derivations · practise them: [[QP Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 4, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "QP", "lec": 4})
```

## Written out in full
### Infinite square well
*Goal: Eₙ = ħ²π²n²/8ma², ψₙ normalised*

1. Inside ψ = A cos kx + B sin kx; ψ(±a) = 0.
2. Adding and subtracting: 2A cos ka = 0 and 2B sin ka = 0.
3. B = 0, cos ka = 0: ka = nπ/2, n odd. Or A = 0, sin ka = 0: ka = nπ/2, n even.
4. E = ħ²k²/2m = ħ²π²n²/(8ma²).
5. Normalise: |A|²∫cos² = |A|²a = 1, so A = B = 1/√a.

$$
E_n = \frac{\hbar^2\pi^2n^2}{8ma^2}
$$

### Probability flux
*Goal: Γ = −(iħ/2m)(Ψ*Ψ' − ΨΨ*')*

1. Γ(a) − Γ(b) = d/dt ∫ₐᵇ Ψ*Ψ dx = ∫(Ψ*∂Ψ/∂t + Ψ∂Ψ*/∂t)dx.
2. Replace ∂Ψ/∂t and ∂Ψ*/∂t using the TDSE and its conjugate; the V terms cancel.
3. Left with (iħ/2m)∫(Ψ*Ψ'' − ΨΨ*'')dx.
4. Integrate by parts: the ∫Ψ'Ψ*' terms cancel, leaving [Ψ*Ψ' − ΨΨ*'] from a to b.
5. Read off the flux at each end.

$$
\Gamma = -\frac{i\hbar}{2m}\left(\Psi^*\Psi' - \Psi\Psi^{*\prime}\right)
$$

### Potential step, E > V₀
*Goal: R and T*

1. $\psi _{I}$ = $e^{ikx}$ + $Be^{-ikx}$, $\psi _{\text{II}}$ = $Fe^{ik_{\text{II}}x}$.
2. ψ continuous: 1 + B = F. ψ' continuous: k(1 − B) = $k_{\text{II}}$ F.
3. Solve: F = 2k/(k + $k_{\text{II}}$), B = (k − $k_{\text{II}}$)/(k + $k_{\text{II}}$).
4. R = |B|²; T = ($k_{\text{II}}$/k)|F|² because the flux includes the velocity.

$$
T = \frac{4kk_{II}}{(k+k_{II})^2}
$$

### Potential step, E < V₀
*Goal: R = 1*

1. $\psi _{I}$ = $e^{ikx}$ + $Be^{-ikx}$, $\psi _{\text{II}}$ = $De^{-\kappa x}$.
2. 1 + B = D and ik(1 − B) = −κD.
3. D = 2k/(k + iκ), B = (k − iκ)/(k + iκ).
4. |B|² = (k − iκ)(k + iκ)/((k + iκ)(k − iκ)) = 1.
5. $\psi _{\text{II}}$ is real so carries no flux: T = 0.

$$
R = 1,\ T = 0
$$

### Harmonic oscillator to Hermite's equation
*Goal: H'' − 2yH' + (α − 1)H = 0*

1. TISE: −(ħ²/2m)ψ'' + ½mω₀²x²ψ = Eψ; multiply by 2/ħω₀.
2. Put y = √(mω₀/ħ)x (so d²/dx² = (mω₀/ħ)d²/dy²) and α = 2E/ħω₀: ψ'' + (α − y²)ψ = 0.
3. Large y: yⁿ$e^{-y²/2}$ works, so try ψ = $He^{-y²/2}$.
4. ψ'' = $e^{-y²/2}$(H'' − 2yH' + (y² − 1)H).
5. Substitute; the y² terms cancel.

$$
H'' - 2yH' + (\alpha-1)H = 0
$$

### Oscillator energies
*Goal: Eₙ = (n + ½)ħω₀*

1. Series H = Σaₚyᵖ gives aₚ₊₂ = (2p − α + 1)aₚ/((p + 1)(p + 2)).
2. An infinite series grows like $e^{y²}$, ruining normalisation.
3. So it must stop at p = n: α = 2n + 1.
4. α = 2E/ħω₀.

$$
E_n = \hbar\omega_0(n + \tfrac12)
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
