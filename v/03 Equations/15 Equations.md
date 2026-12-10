---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 15
page: "eqns"
tags: ["oc/ch15", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 15"]]})
```

> [!tabs]
> [[15 Source Notes|Source]] [[15 Simple Notes|Simple]] [[15 Mechanisms|Mechanisms]] [[15 Flashcards|Flashcards]] [[15 Practice Questions|Questions]] [[15 Exam Paper|Paper]] [[15 Definitions|Defs]] **Eqns** [[14 Equations|◀ 14]] [[16 Equations|16 ▶]]

# 15 · Equations

> [!lede]
> Chapter 15: Benzene and Aromaticity

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Hückel 4n + 2 rule
$$ N_\pi = 4n + 2 \quad (n = 0, 1, 2, \dots) \;\Rightarrow\; \text{aromatic}; \qquad N_\pi = 4n \;(\text{planar}) \;\Rightarrow\; \text{antiaromatic} $$
where $N_\pi$ = number of π electrons in the planar, monocyclic, fully conjugated ring (dimensionless), $n$ = a non-negative integer.
Use it to classify a ring after checking it is cyclic, planar and has a p orbital on every atom. Example: tropylium C₇H₇⁺ has 3 C=C → 6 π = 4(1) + 2 → aromatic; cyclobutadiene 4 π = 4(1) → antiaromatic.

### Counting π electrons in a ring
$$ N_\pi = 2\,n_{\pi\text{-bonds}} + 2\,n_{\text{p-lone pairs}} + 2\,n_{\text{C}^-} + 0\cdot n_{\text{C}^+} $$
where $n_{\pi\text{-bonds}}$ = ring double bonds, $n_{\text{p-lone pairs}}$ = heteroatom lone pairs in a p orbital (pyrrole-like N, furan O, thiophene S – one pair each), $n_{\text{C}^-}$ = carbanion centres, $n_{\text{C}^+}$ = carbocation centres (empty p orbital, 0 electrons). All are counts (dimensionless).
Pyridine-like N count only through their double bond. Example: imidazole = 2 × 2 + 2 (N–H lone pair) = 6; cyclopentadienyl cation = 2 × 2 + 0 = 4.

### Aromatic stabilisation energy from heats of hydrogenation
$$ E_{\text{stab}} = \Delta H_{\text{expected}} - \Delta H_{\text{observed}} = 3\,\Delta H_{\text{hydrog}}(\text{cyclohexene}) - \Delta H_{\text{hydrog}}(\text{benzene}) $$
where $\Delta H$ values are in kJ mol⁻¹ (negative, exothermic); $E_{\text{stab}}$ is reported as a positive energy in kJ mol⁻¹.
Example: 3(−118) − (−206) = −354 + 206 = −148 → benzene is **148 kJ mol⁻¹** more stable than "cyclohexatriene" (OCR textbooks use −120 and −208 → 152 kJ mol⁻¹).

### Enthalpy change from mean bond enthalpies
$$ \Delta_r H = \sum E(\text{bonds broken}) - \sum E(\text{bonds formed}) $$
where $E$ = mean bond enthalpy (kJ mol⁻¹, Data Book T4.6).
Use it to estimate ΔH for a localised "Kekulé" structure and compare with experiment; the gap is the delocalisation energy. Example: hydrogenating one C=C: [E(C=C) 612 + E(H–H) 436] − [E(C–C) 348 + 2E(C–H) 2 × 412] = −124 kJ mol⁻¹.

### Degree of unsaturation
$$ \text{DoU} = \frac{2C + 2 + N - H - X}{2} $$
where $C, H, N, X$ = numbers of carbon, hydrogen, nitrogen and halogen atoms (O and S ignored).
A benzene ring accounts for **4** (one ring + three C=C), so DoU ≥ 4 in an unknown suggests an aromatic ring. Example: C₈H₁₀ → (18 − 10)/2 = 4 → a benzene ring with only saturated side chains (xylene or ethylbenzene).

### Bond order from resonance forms
$$ \text{bond order} = 1 + \frac{\text{number of resonance forms in which the bond is double}}{\text{total number of resonance forms}} $$
where all quantities are counts; bond order is dimensionless. Higher bond order → shorter bond.
Benzene: 1 + 1/2 = 1.5 (139 pm). Naphthalene: C1–C2 double in 2 of 3 forms → 1.67 (136 pm); C2–C3 in 1 of 3 → 1.33 (139 pm).

### Energies of cyclic π MOs (Frost circle)
$$ E_k = \alpha + 2\beta\cos\!\left(\frac{2\pi k}{N}\right), \qquad k = 0, \pm1, \pm2, \dots $$
where $N$ = ring size, $\alpha$ = energy of an isolated carbon p orbital (kJ mol⁻¹), $\beta$ = resonance (overlap) integral (negative, kJ mol⁻¹), $k$ = MO index.
It shows why there is one lowest MO and then degenerate pairs ($\pm k$ give equal energies), the origin of 4n + 2. Benzene ($N$ = 6): $\alpha + 2\beta$, $\alpha + \beta$ (×2), $\alpha - \beta$ (×2), $\alpha - 2\beta$.

### Acid dissociation constant and pKa
$$ K_a = \frac{[\mathrm{H^{+}}][\mathrm{A^{-}}]}{[\mathrm{HA}]}, \qquad \mathrm{p}K_a = -\log_{10} K_a $$
where concentrations are in mol dm⁻³ and $K_a$ in mol dm⁻³.
Compares C–H acidities: cyclopentadiene pKa ≈ 16 vs cycloheptatriene ≈ 36 vs alkanes ≈ 50 (Data Book T6.5 for common acids). Example: the difference of 34 pKa units between cyclopentadiene and an alkane means a ratio of $K_a$ values of $10^{34}$ – the effect of forming an aromatic anion.

### Chemical shift
$$ \delta = \frac{\nu_{\text{sample}} - \nu_{\text{TMS}}}{\nu_{\text{spectrometer}}} \times 10^{6} $$
where $\nu$ values are frequencies in Hz; $\delta$ in ppm.
Aromatic ¹H δ 6.5–8.0, benzylic δ 2.3–3.0, aromatic ¹³C δ 110–140 (Data Book T3.4). Example: a proton 2190 Hz from TMS on a 300 MHz spectrometer → δ = 7.30.

### n + 1 rule (spin–spin splitting)
$$ \text{number of peaks} = n + 1 $$
where $n$ = number of equivalent H on neighbouring carbons.
Isopropylbenzene: CH (6 neighbours) → septet; CH₃ (1 neighbour) → doublet; the p-disubstituted ring gives two apparent doublets.

### Wavenumber and photon energy
$$ \tilde\nu = \frac{1}{\lambda}, \qquad E = h\nu = \frac{hc}{\lambda} $$
where $\tilde\nu$ in cm⁻¹, $\lambda$ = wavelength (cm for $\tilde\nu$, m for $E$), $h$ = 6.63 × 10⁻³⁴ J s, $c$ = 3.00 × 10⁸ m s⁻¹, $E$ in J (× $N_A$ for J mol⁻¹).
Used for IR bands (aromatic C–H at 3030 cm⁻¹ ↔ λ = 3.30 μm) and UV bands. Example: benzene's 255 nm band → $E = hcN_A/\lambda$ = 469 kJ mol⁻¹.

### Beer–Lambert law
$$ A = \varepsilon c l $$
where $A$ = absorbance (no units), $\varepsilon$ = molar absorption coefficient (dm³ mol⁻¹ cm⁻¹), $c$ = concentration (mol dm⁻³), $l$ = path length (cm).
Used with aromatic UV bands. Example: 1-phenylbut-1-ene, ε = 15 800 at 250 nm; $c$ = 5.0 × 10⁻⁵ mol dm⁻³ in a 1 cm cell → $A$ = 0.79.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
