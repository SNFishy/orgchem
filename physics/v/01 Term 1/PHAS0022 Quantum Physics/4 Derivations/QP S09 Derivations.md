---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/QP", "phys/QP/S09"]
module: "QP"
lecture: 9
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S09"]]})
```
> [!tabs]
> [[QP S09 - Electron Spin and Total Angular Momentum|Notes]] [[QP S09 Slides|Slides]] [[QP S09 Definitions|Defs]] [[QP S09 Equations|Eqns]] **Derivs** [[QP S09 Flashcards|Cards]] [[QP S09 Questions|Questions]] [[QP S08 Derivations|◀ S08]] [[QP S10 Derivations|S10 ▶]]

# S09 · Derivations

> [!lede]
> Electron Spin and Total Angular Momentum · 4 derivations · practise them: [[QP Derivation Builder|🧩 Derivation Builder]] · [[Derivation Player|▶ all modules player]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 9, "page": "ders"})
```
## ▶ Play them line by line
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/derivplay", {"mod": "QP", "lec": 9})
```

## Written out in full
### Orbital magnetic moment of a current loop
*Goal: μ = −($\mu _{B}$/ħ)L*

1. The electron passes a point once per orbit, so the current is $I = -ev/(2\pi r)$.
2. Magnetic moment $\mu = IA = \dfrac{-ev}{2\pi r}\pi r^2 = -\dfrac{evr}{2}$.
3. Multiply top and bottom by $m_e$: $\mu = -\dfrac{e}{2m_e}(m_e v r) = -\dfrac{e}{2m_e}L$.
4. Insert $\hbar/\hbar$ and define $\mu_B = e\hbar/2m_e$.

$$
\vec\mu = -\frac{\mu_B}{\hbar}\vec L
$$

### Zeeman splitting
*Goal: ΔE = m $\mu _{B}$ $B_{z}$*

1. Energy of a moment in a field: $V = -\vec\mu\cdot\vec B = (\mu_B/\hbar)\vec L\cdot\vec B$.
2. For $\vec B = B_z\hat z$ the operator is $\hat H_{\text{mag}} = (\mu_B/\hbar)B_z\hat L_z$.
3. $\psi_{nlm}$ is an eigenfunction of $\hat L_z$ with eigenvalue $m\hbar$.
4. So $\hat H\psi_{nlm} = (E_n^{(0)} + m\mu_B B_z)\psi_{nlm}$.

$$
\Delta E = m\mu_B B_z
$$

### Stern–Gerlach force
*Goal: F = $\mu _{z}$ ∂B/∂z*

1. In a field $B(z)\hat z$ the energy is $V(z) = (\mu_B/\hbar)B(z)L_z$.
2. Force $F = -\partial V/\partial z = -(\mu_B L_z/\hbar)\,\partial B/\partial z$.
3. Recognise $\mu_z = -(\mu_B/\hbar)L_z$.

$$
F = \mu_z\frac{\partial B}{\partial z}
$$

### Spin ½ and g = 2 from Stern–Gerlach
*Goal: s = ½, $g_{s}$ = 2*

1. Two beams means two allowed values of $m_s$: $2s + 1 = 2$, so $s = \tfrac12$ and $m_s = \pm\tfrac12$.
2. The spin moment along z is $\mu_{s,z} = -g_s\mu_B m_s$.
3. The measured moments are $\pm\mu_B$, so $g_s\cdot\tfrac12 = 1$.

$$
s = \tfrac12,\quad g_s = 2
$$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
