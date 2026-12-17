---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/QP", "phys/QP/S01"]
module: "QP"
lecture: 1
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S01"]]})
```
> [!tabs]
> **Notes** [[QP S01 Slides|Slides]] [[QP S01 Definitions|Defs]] [[QP S01 Equations|Eqns]] [[QP S01 Derivations|Derivs]] [[QP S01 Flashcards|Cards]] [[QP S01 Questions|Questions]] [[QP S02 - Steps towards Wave Mechanics|S02 ▶]]

# S01 · Recap of Key Concepts

> [!lede]
> **Sources:** [[QP PS Week 1 - Solutions.pdf|QP PS Week 1 - Solutions]] · [[QP PS Week 1 - Questions.pdf|QP PS Week 1 - Questions]] · [[QP Section 1 - Recap of Key Concepts.pdf|QP Section 1 - Recap of Key Concepts]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 1, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "QP", "lec": 1, "strip": true, "word": "section"})
```
> [!summary] In one line
> Light behaves as particles (photons with E = ħω and p = ħk: photoelectric effect, Compton scattering), matter behaves as waves (de Broglie λ = h/p: double slit with electrons, atoms and molecules), and this wave–particle duality forces the uncertainty principle Δx $\Delta p_{x}$ ≥ ħ/2.

## 1. Energy formulas you must know
| Thing | Energy |
|---|---|
| Photon (massless) | **E = pc** |
| Slow particle | **E = p²/2m** |
| Relativistic particle | **E = √(m²c⁴ + p²c²)** |
- **ħ = h/2π** = 1.0546 × 10⁻³⁴ J s = 6.58 × 10⁻¹⁶ eV s. Angular frequency **ω = 2πf**.
- 1 eV = 1.602 × 10⁻¹⁹ J.

## 2. Photoelectric effect
- Light on a metal ejects **photo-electrons**, but only above a **threshold frequency**.
- Current ∝ intensity; electron energy depends on **frequency, not intensity**. Classical waves can't explain that.
- **Einstein (1905)**: light comes in **photons** of energy **E = hf = ħω**. One photon gives all its energy to one electron, which escapes if the energy beats the **work function φ**:
$$E_{K,\max} = \hbar\omega - \varphi$$
- Used today in **XPS** (X-ray photoelectron spectroscopy, e.g. at the Diamond Light Source): photoelectron energies reveal the chemical environment of surface atoms.

## 3. Compton scattering
- X-rays scattering off **free electrons** come out with a **longer wavelength**; classical EM predicts no shift. This shows photons carry **momentum** too.
- Treat it as an **elastic, relativistic collision**: conserve momentum (p₀ = p₁ + $p_{e}$) and energy (E₀ + $m_{e}$c² = E₁ + $E_{e}$), with E = pc for the photon and E = √(m²c⁴ + p²c²) for the electron.
$$\Delta\lambda = \lambda_C(1 - \cos\theta),\qquad \lambda_C = \frac{h}{m_ec} = 2.43\ \text{pm}$$
- There is also an **unshifted peak**: photons scattering off **tightly bound** electrons recoil the whole atom, and the huge mass makes the shift negligible.
- We use **X-rays** because Δλ is only ~pm; it would be invisible against visible wavelengths.
- A **free electron can't absorb a photon** outright: energy and momentum conservation together force E₀ = 0.

## 4. Momentum of a photon
- E = pc and E = hf ⇒ **p = h/λ**. With wave number **k = 2π/λ**:
$$\mathbf p = \hbar\mathbf k,\qquad E = \hbar\omega$$

## 5. De Broglie matter waves
- **De Broglie**: any object with momentum p has wavelength **λ = h/p**, with the same E = ħω and p = ħk as photons.
- Example: a 100 eV electron has λ = h/√($2mE_{K}$) ≈ 0.12 nm, about the spacing of atoms in a crystal, so electrons diffract off crystals.
- The wavelength is set by **momentum**, not by the object's size.

## 6. Double slit experiment
- Coherent waves (light **or** particles) through two slits give interference fringes.
- Fringes still build up when **one particle at a time** goes through: a particle "interferes with itself".
- You can't predict where one particle lands; the **probability** is proportional to the intensity of the pattern.
- Finding out **which slit** it went through destroys the pattern.
- Bright fringes: d sin θₙ = nλ. Small angles (screen at distance D):
$$y_n \approx \frac{nD\lambda}{d},\qquad \Delta y \approx \frac{D\lambda}{d}$$
- Done with electrons, neutrons, He atoms (1991) and even C₆₀ molecules (1999).

## 7. Wave–particle duality summary
- **Light**: shows diffraction and interference (wave), but is always detected as whole photons; the number detected ∝ field strength squared.
- **Matter**: shows diffraction and interference too, always detected as whole particles; the number ∝ wave intensity.

## 8. The uncertainty principle
$$\Delta x\,\Delta p_x \ge \frac{\hbar}{2}$$
(and the same for y and z).
- It is **not** about clumsy measurements disturbing things. Even in principle, x and $p_{x}$ can't both be sharper than this. Think of the uncertainties as **errors in prediction**.
- Why: definite p means definite λ, which is a **plane wave spread over all space**. To localise the particle you add many waves with different k (a **wave packet**). The tighter the packet, the wider the spread of momenta; a perfectly localised particle needs an infinite spread of p.

> [!check] Can you…
> - write the photon, classical and relativistic energy formulas?
> - describe the photoelectric effect and use $E_{K}$,max = ħω − φ?
> - derive Δλ = $\lambda _{C}$(1 − cos θ) from energy and momentum conservation?
> - show p = ħk for a photon and state de Broglie's relations?
> - describe the double slit with single particles and derive Δy = Dλ/d?
> - state the uncertainty principle and explain it with a wave packet?

## 🚦 Rate this section
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[QP Specification|Quantum specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "QP", "lec": 1})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
