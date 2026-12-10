---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 17
page: "eqns"
tags: ["oc/ch17", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 17"]]})
```

> [!tabs]
> [[17 Source Notes|Source]] [[17 Simple Notes|Simple]] [[17 Mechanisms|Mechanisms]] [[17 Flashcards|Flashcards]] [[17 Practice Questions|Questions]] [[17 Exam Paper|Paper]] [[17 Definitions|Defs]] **Eqns** [[16 Equations|◀ 16]] [[18 Equations|18 ▶]]

# 17 · Equations

> [!lede]
> Chapter 17: Alcohols and Phenols

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Acidity constant of an alcohol or phenol
$$ K_a = \frac{[\mathrm{H_{3}O^{+}}][\mathrm{RO^{-}}]}{[\mathrm{ROH}]} $$
where $[\mathrm{H_{3}O^{+}}]$, $[\mathrm{RO^{-}}]$, $[\mathrm{ROH}]$ = equilibrium concentrations (mol dm⁻³); $K_a$ in mol dm⁻³.
Use to compare acid strength: larger $K_a$ = stronger acid. Ethanol $K_a = 1.0\times10^{-16}$; phenol $1.3\times10^{-10}$.

### pKa
$$ \mathrm{p}K_a = -\log_{10} K_a \qquad K_a = 10^{-\mathrm{p}K_a} $$
where $K_a$ = acidity constant (mol dm⁻³); p$K_a$ is dimensionless.
Smaller p$K_a$ = stronger acid. Example: CF₃CH₂OH p$K_a$ 12.43 vs ethanol 16.00 → ratio $10^{16.00-12.43} = 10^{3.57} \approx 3700$ times more acidic (the book's figure).

### Relative acidity of two acids
$$ \frac{K_a(\text{A})}{K_a(\text{B})} = 10^{\,\mathrm{p}K_a(\text{B}) - \mathrm{p}K_a(\text{A})} $$
where p$K_a$(A), p$K_a$(B) = p$K_a$ values of the two acids (dimensionless).
Each unit of p$K_a$ is a factor of 10. Phenol (9.89) vs ethanol (16.00): $10^{6.1} \approx 10^6$ – "about a million times more acidic".

### Position of an acid–base equilibrium
$$ K_{eq} = \frac{K_a(\text{acid on left})}{K_a(\text{acid on right})} = 10^{\,\mathrm{p}K_a(\text{right}) - \mathrm{p}K_a(\text{left})} $$
where the "acid on right" is the conjugate acid formed (dimensionless $K_{eq}$).
Decides whether a base deprotonates an alcohol: phenol (9.9) + OH⁻ → PhO⁻ + H₂O (15.7): $K_{eq}\approx10^{5.8}$, goes to completion; ethanol (16) + HCO₃⁻ → H₂CO₃ (6.4): $K_{eq}\approx10^{-9.6}$, no reaction.

### pH of a weak acid solution (phenol)
$$ [\mathrm{H^{+}}] = \sqrt{K_a \times [\mathrm{HA}]}, \qquad \mathrm{pH} = -\log_{10}[\mathrm{H^{+}}] $$
where $[\mathrm{HA}]$ = initial acid concentration (mol dm⁻³); assumes little dissociation and $[\mathrm{H^{+}}] = [\mathrm{A^{-}}]$.
Example: 0.10 mol dm⁻³ phenol, $K_a = 1.29\times10^{-10}$: $[\mathrm{H^{+}}] = 3.6\times10^{-6}$, pH = 5.44.

### Henderson–Hasselbalch (fraction ionised)
$$ \mathrm{pH} = \mathrm{p}K_a + \log_{10}\frac{[\mathrm{A^{-}}]}{[\mathrm{HA}]} $$
where $[\mathrm{A^{-}}]$ and $[\mathrm{HA}]$ = concentrations of phenoxide and phenol (mol dm⁻³).
Tells you whether a phenol is extracted into aqueous base: at pH 12, phenol (p$K_a$ 9.9) is ≈ 99% ionised ($[\mathrm{A^{-}}]/[\mathrm{HA}] = 10^{2.1}$).

### ΔG° and acid dissociation
$$ \Delta G^\circ = -RT\ln K_a = 2.303\,RT\,\mathrm{p}K_a $$
where $R$ = 8.314 J K⁻¹ mol⁻¹, $T$ = temperature (K), $\Delta G^\circ$ in J mol⁻¹.
A more stable conjugate base (phenoxide) lowers $\Delta G^\circ$ of dissociation. At 298 K each p$K_a$ unit = 5.7 kJ mol⁻¹, so phenol vs ethanol (6.1 units) ≈ 35 kJ mol⁻¹.

### Oxidation-level bookkeeping (alcohol → carbonyl)
$$ \mathrm{RCH_{2}OH} \xrightarrow{-2\mathrm{H}} \mathrm{RCHO} \xrightarrow{+\mathrm{O}} \mathrm{RCO_{2}H}, \qquad \mathrm{R_{2}CHOH} \xrightarrow{-2\mathrm{H}} \mathrm{R_{2}C{=}O} $$
where each arrow is a two-electron oxidation; [O] or [H] notation is used in balanced A-level equations.
Example: CH₃CH₂OH + [O] → CH₃CHO + H₂O; CH₃CH₂OH + 2[O] → CH₃COOH + H₂O. A 3° alcohol has no H on the C–OH carbon, so it cannot lose 2H.

### Degree of unsaturation (alcohols, ethers)
$$ \text{DoU} = \frac{2C + 2 + N - H - X}{2} $$
where $C$, $H$, $N$, $X$ = numbers of carbon, hydrogen, nitrogen and halogen atoms (O is ignored).
First step in every "propose a structure" problem. C₈H₁₀O → (18 − 10)/2 = 4 → a benzene ring (e.g. 1-phenylethanol).

### Percentage yield
$$ \%\ \text{yield} = \frac{n(\text{product obtained})}{n(\text{product theoretical})}\times 100 $$
where $n$ = amount (mol), with the theoretical amount from the limiting reagent and the balanced equation.
Example: 7.40 g butan-1-ol (0.100 mol) gives 10.96 g 1-bromobutane (0.0800 mol, $M$ = 137.0) → 80.0%.

### Atom economy
$$ \text{atom economy} = \frac{M(\text{desired product})}{\sum M(\text{all reactants})}\times 100 $$
where $M$ = molar mass (g mol⁻¹) using the stoichiometric equation.
Cumene process: C₆H₅C(CH₃)₂OOH (152.2) → C₆H₅OH (94.1) + (CH₃)₂CO (58.1); for phenol alone 61.8%, but 100% if acetone is also counted as a useful product.

### n + 1 rule (and OH exchange)
$$ \text{number of lines} = n + 1 $$
where $n$ = number of equivalent H on neighbouring carbons (dimensionless).
CH₂OH of propan-1-ol: neighbour CH₂ → triplet at δ 3.58. OH protons exchange fast in CDCl₃, so they are not counted as neighbours and appear as singlets; in DMSO they couple (ethanol OH → triplet).

### Key IR wavenumbers
$$ \tilde\nu = \frac{1}{\lambda} $$
where $\tilde\nu$ = wavenumber (cm⁻¹), $\lambda$ = wavelength (cm).
Alcohol O–H 3300–3400 (broad, H-bonded) or ≈ 3600 (free); C–O ≈ 1050; phenol O–H ≈ 3500; C=O 1700–1720 (product of oxidation).

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
