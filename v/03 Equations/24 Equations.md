---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 24
page: "eqns"
tags: ["oc/ch24", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 24"]]})
```

> [!tabs]
> [[24 Source Notes|Source]] [[24 Simple Notes|Simple]] [[24 Mechanisms|Mechanisms]] [[24 Flashcards|Flashcards]] [[24 Practice Questions|Questions]] [[24 Exam Paper|Paper]] [[24 Definitions|Defs]] **Eqns** [[23 Equations|◀ 23]] [[25 Equations|25 ▶]]

# 24 · Equations

> [!lede]
> Chapter 24: Amines and Heterocycles

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Basicity constant of an amine
$$ K_b = \frac{[\mathrm{RNH_{3}^{+}}][\mathrm{OH^{-}}]}{[\mathrm{RNH_{2}}]} \qquad \mathrm{p}K_b = -\log_{10}K_b $$
where $[\ ]$ = equilibrium concentrations (mol dm⁻³); $K_b$ in mol dm⁻³; p$K_b$ dimensionless.
Use to compare base strength directly: larger $K_b$ (smaller p$K_b$) = stronger base. Methylamine $K_b = 4.4\times10^{-4}$, p$K_b$ = 3.36.

### Acidity constant of the ammonium ion
$$ K_a = \frac{[\mathrm{RNH_{2}}][\mathrm{H_{3}O^{+}}]}{[\mathrm{RNH_{3}^{+}}]} \qquad \mathrm{p}K_a = -\log_{10}K_a $$
where concentrations in mol dm⁻³; $K_a$ in mol dm⁻³.
The usual way to quote amine basicity: **larger p$K_a$ of RNH₃⁺ = stronger base**. CH₃NH₃⁺ 10.64; C₆H₅NH₃⁺ 4.63; pyridinium 5.25; pyrrolinium 0.4.

### Relationship between Ka and Kb
$$ K_a \times K_b = K_w = 1.00\times10^{-14}\ \mathrm{mol^{2}\,dm^{-6}} \qquad \mathrm{p}K_a + \mathrm{p}K_b = 14.00 $$
where $K_w$ = ionic product of water at 25 °C.
Convert one to the other. Benzylammonium p$K_a$ = 9.33 → benzylamine p$K_b$ = 14.00 − 9.33 = 4.67.

### Henderson–Hasselbalch equation for an amine
$$ \mathrm{pH} = \mathrm{p}K_a + \log_{10}\frac{[\mathrm{RNH_{2}}]}{[\mathrm{RNH_{3}^{+}}]} $$
where p$K_a$ is that of RNH₃⁺; concentrations in mol dm⁻³.
Use for buffered (e.g. cellular, pH 7.3) solutions. Methylamine at pH 7.3: log ratio = 7.3 − 10.64 = −3.34, ratio = 4.6 × 10⁻⁴ → 99.95% protonated.

### Percentage protonated at a given pH
$$ \%\,\mathrm{protonated} = \frac{100}{1 + 10^{\,(\mathrm{pH}-\mathrm{p}K_a)}} $$
where pH and p$K_a$ (of the conjugate acid) are dimensionless.
Quick version of Henderson–Hasselbalch. Histidine imidazole (p$K_a$ 6.0) at pH 7.3: 100/(1 + 10^1.3) = 4.8% protonated (≈ 4–5%). Pyrimidine (p$K_a$ 1.3) at pH 7.3: 10⁻⁴ % – essentially all neutral.

### pH of a solution of a weak base (amine)
$$ [\mathrm{OH^{-}}] \approx \sqrt{K_b\,c} \qquad \mathrm{pOH} = -\log_{10}[\mathrm{OH^{-}}] \qquad \mathrm{pH} = 14.00 - \mathrm{pOH} $$
where $c$ = amine concentration (mol dm⁻³).
Valid when only a small fraction is protonated. 0.10 mol dm⁻³ CH₃NH₂: [OH⁻] = √(4.4×10⁻⁴ × 0.10) = 6.6 × 10⁻³, pOH 2.18, pH 11.82.

### Ratio of basicities from pKa values
$$ \frac{K_b(\mathrm{A})}{K_b(\mathrm{B})} = 10^{\,\mathrm{p}K_a(\mathrm{AH^{+}}) - \mathrm{p}K_a(\mathrm{BH^{+}})} $$
where p$K_a$ values are of the conjugate (ammonium) acids.
Each p$K_a$ unit = factor of 10. m-Nitroaniline (2.5) vs p-nitroaniline (1.0): 10^1.5 ≈ 30 times more basic. Methylamine vs aniline: 10^6.0 ≈ 10⁶.

### Nitrogen rule (mass spectrometry)
$$ M_r\ \text{odd} \iff \text{odd number of N atoms} $$
where $M_r$ = nominal molecular mass (integer masses C 12, H 1, N 14, O 16).
An odd molecular-ion m/z suggests 1 or 3 N. Morphine C₁₇H₁₉NO₃: M = 285 (odd, one N).

### Degree of unsaturation with nitrogen
$$ \mathrm{DoU} = \frac{2C + 2 + N - H - X}{2} $$
where C, H, N, X = numbers of carbon, hydrogen, nitrogen and halogen atoms.
Each N adds one H to the saturated formula. C₆H₁₅N: (12 + 2 + 1 − 15)/2 = 0 (saturated amine); C₈H₁₁N: (16 + 2 + 1 − 11)/2 = 4 (a benzene ring).

### α-Cleavage fragment masses (amines)
$$ m/z(\text{iminium}) = M - m(\text{radical lost}) $$
where $M$ = molecular-ion mass; the radical is the alkyl group on the carbon next to the C–N carbon.
N-Ethylpropylamine (M = 87): loss of •CH₂CH₃ (29) → 58; loss of •CH₃ (15) → 72. Primary RCH₂NH₂ amines give CH₂=NH₂⁺ at m/z 30.

### Hofmann / Curtius carbon count
$$ \mathrm{R{-}CO{-}Y} \longrightarrow \mathrm{R{-}NH_{2}} + \mathrm{CO_{2}} \qquad n_\mathrm{C}(\text{amine}) = n_\mathrm{C}(\text{acid derivative}) - 1 $$
where Y = NH₂ (Hofmann, Br₂/NaOH) or N₃ (Curtius).
To design one: replace the –NH₂ of the target by –CO₂H to find the acid you need (cyclohexylamine ← cyclohexanecarboxylic acid).

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
