---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 14
page: "eqns"
tags: ["oc/ch14", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 14"]]})
```

> [!tabs]
> [[14 Source Notes|Source]] [[14 Simple Notes|Simple]] [[14 Mechanisms|Mechanisms]] [[14 Flashcards|Flashcards]] [[14 Practice Questions|Questions]] [[14 Exam Paper|Paper]] [[14 Definitions|Defs]] **Eqns** [[13 Equations|◀ 13]] [[15 Equations|15 ▶]]

# 14 · Equations

> [!lede]
> Chapter 14: Conjugated Compounds and Ultraviolet Spectroscopy

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Stabilisation (delocalisation) energy from heats of hydrogenation
$$ E_{\text{stab}} = n_{\text{C=C}}\,\Delta H^\circ_{\text{hydrog}}(\text{model alkene}) - \Delta H^\circ_{\text{hydrog}}(\text{diene}) $$
where $\Delta H^\circ_{\text{hydrog}}$ = enthalpy change of hydrogenation (kJ mol⁻¹, negative), $n_{\text{C=C}}$ = number of C=C bonds (no unit); a negative result means extra stability.
Use to compare a conjugated diene with "two separate alkenes". Example: buta-1,3-diene: 2 × (−126) − (−236) = **−16 kJ mol⁻¹** (16 kJ mol⁻¹ more stable than expected); penta-1,4-diene (−253 vs 2 × −126 = −252) shows none.

### Number of π molecular orbitals and nodes
$$ n_{\text{MO}} = n_{p}, \qquad n_{\text{bonding}} = n_{\text{antibonding}} = \tfrac{n_p}{2}, \qquad \text{nodes}(\psi_k) = k-1 $$
where $n_p$ = number of p atomic orbitals in the conjugated system (even), $k$ = MO number counted from the lowest (no units).
Use to build MO diagrams: buta-1,3-diene has 4 p orbitals → 4 MOs (ψ₁, ψ₂ bonding; ψ₃*, ψ₄* antibonding); HOMO = ψ₂ (1 node), LUMO = ψ₃* (2 nodes). Hexa-1,3,5-triene: 6 MOs, HOMO = ψ₃, LUMO = ψ₄*.

### Energy of a photon
$$ E = h\nu = \frac{hc}{\lambda} \qquad\text{and per mole}\qquad E_m = \frac{N_A h c}{\lambda} = \frac{0.1196\ \text{J m mol}^{-1}}{\lambda} $$
where $h$ = 6.626 × 10⁻³⁴ J s, $\nu$ = frequency (Hz), $c$ = 2.998 × 10⁸ m s⁻¹, $\lambda$ = wavelength (m), $N_A$ = 6.022 × 10²³ mol⁻¹ (Data Book T1.6).
Use to convert λmax into the HOMO–LUMO gap. Example: λ = 217 nm → 0.1196/(217 × 10⁻⁹) = 5.51 × 10⁵ J mol⁻¹ = **551 kJ mol⁻¹**; the 200–400 nm range is 598–299 kJ mol⁻¹ (far more than IR or NMR).

### Absorbance
$$ A = \log_{10}\frac{I_0}{I} $$
where $I_0$ = intensity of incident light, $I$ = intensity of transmitted light (same units; A has no unit).
Use to read a UV spectrum: A = 1 means 10% of the light gets through; A = 2 means 1%.

### Beer–Lambert law (molar absorptivity)
$$ A = \varepsilon\, c\, l \qquad\Longleftrightarrow\qquad \varepsilon = \frac{A}{c\,l}, \quad c = \frac{A}{\varepsilon\, l} $$
where $A$ = absorbance (no unit), $\varepsilon$ = molar absorptivity (L mol⁻¹ cm⁻¹ = dm³ mol⁻¹ cm⁻¹), $c$ = concentration (mol L⁻¹), $l$ = path length of the cell (cm).
Use to find a concentration from a UV absorbance. Example (β-carotene): ε = 138 000, l = 1.0 cm, A = 0.37 → c = 0.37/(138 000 × 1.0) = **2.7 × 10⁻⁶ mol L⁻¹**.

### Effect of conjugation and alkyl groups on λmax
$$ \lambda_{\max} \approx 217\ \text{nm} + 5\ \text{nm}\times(\text{alkyl groups on the diene}) + \approx 30\text{–}40\ \text{nm}\times(\text{extra conjugated C=C}) $$
where λmax in nm; 217 nm is the parent buta-1,3-diene.
A rule of thumb (simplified Woodward–Fieser rule; Problem 14-47): each alkyl substituent adds ~5 nm, each extra C=C in conjugation ~30–40 nm (butadiene 217, hexatriene 258, octatetraene 290 nm). Example: 2,3-dimethylbuta-1,3-diene ≈ 217 + 2 × 5 = **227 nm** (observed 226 nm).

### Wavelength–energy relationship for conjugation
$$ \Delta E_{\text{HOMO–LUMO}} \downarrow \;\Rightarrow\; \lambda_{\max} = \frac{hc}{\Delta E}\ \uparrow $$
where $\Delta E$ = HOMO–LUMO energy gap (J), λmax in m.
More conjugation → smaller gap → longer wavelength. With about 8 or more conjugated C=C bonds λmax enters the visible region (400–800 nm) and the compound is coloured; it appears in the complementary colour of the light absorbed (β-carotene, 11 C=C, λmax 455 nm, absorbs blue → looks orange).

### Product ratio under thermodynamic control
$$ K = \frac{[\text{1,4 adduct}]}{[\text{1,2 adduct}]}, \qquad \Delta G^\circ = -RT\ln K $$
where $K$ = equilibrium constant (no unit), $R$ = 8.314 J K⁻¹ mol⁻¹, $T$ = temperature (K), $\Delta G^\circ$ in J mol⁻¹.
Use only when the products are in equilibrium (thermodynamic control). Example: HBr + butadiene at 40 °C gives 85 : 15 → K = 5.67, ΔG° = −8.314 × 313 × ln 5.67 = **−4.5 kJ mol⁻¹** (1,4 adduct more stable). Under kinetic control the ratio instead reflects the difference in activation energies.

### Degree of unsaturation
$$ \text{DoU} = \frac{2C + 2 + N - H - X}{2} $$
where $C$, $H$, $N$, $X$ = numbers of C, H, N and halogen atoms (O ignored).
Use with hydrogenation and ozonolysis data to deduce polyene structures. Example: β-ocimene C₁₀H₁₆ → DoU = 3; hydrogenation gives acyclic C₁₀H₂₂ so it has **3 C=C** and no rings.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
