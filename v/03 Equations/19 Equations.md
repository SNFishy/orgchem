---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 19
page: "eqns"
tags: ["oc/ch19", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 19"]]})
```

> [!tabs]
> [[19 Source Notes|Source]] [[19 Simple Notes|Simple]] [[19 Mechanisms|Mechanisms]] [[19 Flashcards|Flashcards]] [[19 Practice Questions|Questions]] [[19 Exam Paper|Paper]] [[19 Definitions|Defs]] **Eqns** [[18 Equations|◀ 18]] [[20 Equations|20 ▶]]

# 19 · Equations

> [!lede]
> Chapter 19: Aldehydes and Ketones: Nucleophilic Addition Reactions

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Hydration equilibrium constant
$$ K_{\text{hyd}} = \frac{[\mathrm{R_{2}C(OH)_{2}}]}{[\mathrm{R_{2}C{=}O}]} $$
where $[\ ]$ = equilibrium concentrations (mol dm⁻³); $K_{\text{hyd}}$ is dimensionless because water (the solvent) is left out.
Use it to compare how favourable hydrate formation is. Example: methanal is 99.9 % hydrate → $K_{\text{hyd}} = 99.9/0.1 \approx 1 \times 10^{3}$; propanone is 0.1 % hydrate → $K_{\text{hyd}} \approx 1 \times 10^{-3}$; pyruvic acid (60 % hydrate) → $K_{\text{hyd}} = 1.5$.

### Free energy and the position of equilibrium
$$ \Delta G^\circ = -RT \ln K $$
where $\Delta G^\circ$ = standard free-energy change (J mol⁻¹), $R$ = 8.314 J K⁻¹ mol⁻¹, $T$ = temperature (K), $K$ = equilibrium constant (dimensionless).
Use it to turn an equilibrium position into an energy. Example: propanone hydration at 298 K, $K = 1\times10^{-3}$ → $\Delta G^\circ = -8.314 \times 298 \times \ln(10^{-3}) = +17$ kJ mol⁻¹ (unfavourable); methanal, $K = 10^{3}$ → −17 kJ mol⁻¹.

### Fraction of amine that is unprotonated (pH-rate profile of imine formation)
$$ f_{\mathrm{RNH_{2}}} = \frac{1}{1 + 10^{\,\mathrm{p}K_a(\mathrm{RNH_{3}^{+}}) - \mathrm{pH}}} $$
where $f$ = fraction of amine present as free (nucleophilic) base (no unit), p$K_a$ of the conjugate acid (no unit), pH (no unit). It is the Henderson–Hasselbalch equation, pH = p$K_a$ + log([B]/[BH⁺]), rearranged.
Explains the pH ≈ 4.5 optimum. Example: hydroxylamine (p$K_a$ of NH₃OH⁺ ≈ 6.0) at pH 4.5 → $f = 1/(1+10^{1.5}) = 0.031$, i.e. ~3 % free; at pH 2 only 0.01 % is free, so the addition step stops.

### Degree of unsaturation (double-bond equivalents)
$$ \text{DoU} = \frac{2C + 2 + N - H - X}{2} $$
where $C$, $H$, $N$, $X$ = numbers of carbon, hydrogen, nitrogen and halogen atoms (O and S ignored).
First step in every "propose a structure" problem: each ring, C=C or C=O counts 1. Example: C₉H₁₀O → (20 − 10)/2 = **5** (benzene ring 4 + C=O 1, e.g. propiophenone).

### Wavenumber
$$ \tilde{\nu} = \frac{1}{\lambda} $$
where $\tilde\nu$ = wavenumber (cm⁻¹), $\lambda$ = wavelength (cm).
IR positions are quoted as wavenumbers. Example: a C=O band at 1715 cm⁻¹ corresponds to $\lambda = 1/1715 = 5.83\times10^{-4}$ cm = 5.83 µm.

### Carbonyl stretching frequency (Hooke's law)
$$ \tilde{\nu} = \frac{1}{2\pi c}\sqrt{\frac{k}{\mu}}, \qquad \mu = \frac{m_1 m_2}{m_1 + m_2} $$
where $c$ = speed of light (cm s⁻¹), $k$ = bond force constant (N m⁻¹), $\mu$ = reduced mass (kg).
Explains the trends in Table 19.2: conjugation gives C=O more single-bond character (smaller $k$) → lower $\tilde\nu$ (1715 → ~1685 cm⁻¹); angle strain in small rings stiffens C=O → higher $\tilde\nu$ (cyclohexanone 1715, cyclopentanone 1750, cyclobutanone 1785 cm⁻¹).

### IR rules of thumb for C=O (Table 19.2)
$$ \tilde\nu_{\text{C=O}} \approx \tilde\nu_{\text{sat}} - 25\text{ to }30\ \text{cm}^{-1}\ (\text{conjugated}) ; \quad +35\ \text{cm}^{-1}\ (\text{5-ring}) $$
where $\tilde\nu_{\text{sat}}$ = 1730 cm⁻¹ (saturated aldehyde) or 1715 cm⁻¹ (saturated ketone / cyclohexanone).
Use to predict where a carbonyl absorbs. Example: 2-hexenal (conjugated aldehyde) → 1730 − 25 ≈ **1705 cm⁻¹**; 2,2-dimethylcyclopentanone → **1750 cm⁻¹**.

### Chemical shift
$$ \delta = \frac{\nu_{\text{sample}} - \nu_{\text{TMS}}}{\nu_{\text{spectrometer}}} \times 10^{6} $$
where $\nu$ = frequencies (Hz); $\delta$ in ppm.
Aldehyde CHO ≈ 9.5–10 δ; H on Cα 2.0–2.3 δ; C=O carbon 190–215 δ. Example: on a 300 MHz instrument a CHO proton 2937 Hz downfield of TMS is at 2937/300 = **9.79 δ** (ethanal).

### n + 1 rule
$$ \text{number of lines} = n + 1 $$
where $n$ = number of equivalent neighbouring ¹H on adjacent carbons.
Example: the CHO proton of ethanal has three CH₃ neighbours → quartet (J ≈ 3 Hz); the CH₃ has one CHO neighbour → doublet. A methyl ketone CH₃CO– has no neighbours → singlet.

### McLafferty fragment mass
$$ m/z(\text{fragment}) = M_r(\text{molecular ion}) - M_r(\text{alkene lost}) $$
where masses are in u (m/z for singly charged ions).
Example: 5-methylhexan-2-one (M = 114) loses 2-methylpropene (C₄H₈, 56) → **m/z 58**. α cleavage: CH₃CO⁺ = 43.

### Enantiomeric excess
$$ \%\,ee = \frac{n_{\text{major}} - n_{\text{minor}}}{n_{\text{major}} + n_{\text{minor}}} \times 100 = \frac{[\alpha]_{\text{observed}}}{[\alpha]_{\text{pure}}} \times 100 $$
where $n$ = amounts of the enantiomers (mol), $[\alpha]$ = specific rotation (° dm⁻¹ g⁻¹ cm³).
Example: Sharpless epoxidation of geraniol, 98 % (2S,3S) : 2 % (2R,3R) → ee = 98 − 2 = **96 %**.

### Atom economy
$$ \text{atom economy} = \frac{M_r(\text{desired product})}{\sum M_r(\text{all reactants})} \times 100\% $$
where $M_r$ = relative formula mass (no unit).
Additions (NaBH₄ aside, HCN, H₂O, Grignard) are high; the Wittig reaction is poor because Ph₃P=O (M = 278) is wasted. Example: cyclohexanone (98.1) + Ph₃P=CH₂ (276.3) → methylenecyclohexane (96.2): 96.2/374.4 × 100 = **25.7 %**.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
