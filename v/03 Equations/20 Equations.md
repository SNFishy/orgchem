---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 20
page: "eqns"
tags: ["oc/ch20", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 20"]]})
```

> [!tabs]
> [[20 Source Notes|Source]] [[20 Simple Notes|Simple]] [[20 Mechanisms|Mechanisms]] [[20 Flashcards|Flashcards]] [[20 Practice Questions|Questions]] [[20 Exam Paper|Paper]] [[20 Definitions|Defs]] **Eqns** [[19 Equations|◀ 19]] [[21 Equations|21 ▶]]

# 20 · Equations

> [!lede]
> Chapter 20: Carboxylic Acids and Nitriles

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Acidity constant
$$ K_a = \frac{[\mathrm{H_{3}O^{+}}][\mathrm{RCO_{2}^{-}}]}{[\mathrm{RCO_{2}H}]} $$
where $[\ ]$ = equilibrium concentrations (mol dm⁻³); $K_a$ has units of mol dm⁻³ (often quoted without units).
Use it to compare acid strengths: larger $K_a$ = stronger acid. Ethanoic acid $K_a = 1.75\times10^{-5}$ mol dm⁻³; trifluoroacetic acid 0.59 – about 33 000 times stronger.

### pKa and Ka interconversion
$$ \mathrm{p}K_a = -\log_{10}K_a \qquad K_a = 10^{-\mathrm{p}K_a} $$
where $K_a$ in mol dm⁻³, p$K_a$ dimensionless.
Use whenever data are given one way and needed the other. Example: lactic acid $K_a = 8.4\times10^{-4}$ → p$K_a$ = 3.08; citric acid p$K_a$ = 3.14 → $K_a = 7.2\times10^{-4}$.

### pH of a weak acid (approximation)
$$ [\mathrm{H^{+}}] \approx \sqrt{K_a\,c} \qquad \mathrm{pH} = -\log_{10}[\mathrm{H^{+}}] $$
where $c$ = concentration of acid (mol dm⁻³), $[\mathrm{H^{+}}]$ in mol dm⁻³.
Valid when dissociation is small (< ~5%) and the water contribution is ignored. Example: 0.10 mol dm⁻³ ethanoic acid: $[\mathrm{H^{+}}] = \sqrt{1.75\times10^{-5}\times0.10} = 1.32\times10^{-3}$, pH = 2.88.

### Percentage dissociation of a weak acid (unbuffered)
$$ \alpha = \frac{x}{c}\times 100\%, \qquad \frac{x^2}{c-x} = K_a $$
where $x$ = $[\mathrm{A^{-}}] = [\mathrm{H_{3}O^{+}}]$ at equilibrium (mol dm⁻³), $c$ = initial acid concentration (mol dm⁻³).
For weak acids ($x \ll c$), $\alpha \approx \sqrt{K_a/c}\times100\%$: ethanoic acid at 0.10 mol dm⁻³ → 1.3%. For a strong-ish acid (dichloroacetic, $K_a = 3.32\times10^{-2}$) solve the quadratic: $x = 0.0434$, so ≈ 43% dissociated at 0.10 mol dm⁻³.

### Henderson–Hasselbalch equation
$$ \mathrm{pH} = \mathrm{p}K_a + \log_{10}\frac{[\mathrm{A^{-}}]}{[\mathrm{HA}]} $$
where $[\mathrm{A^{-}}]$, $[\mathrm{HA}]$ = concentrations of dissociated and undissociated acid (mol dm⁻³), pH and p$K_a$ dimensionless.
Use for buffered solutions (including cells). When pH = p$K_a$, [A⁻] = [HA]. Each pH unit above the p$K_a$ multiplies [A⁻]/[HA] by 10.

### Percentage dissociated in a buffer
$$ \%\,\mathrm{A^{-}} = \frac{10^{(\mathrm{pH}-\mathrm{p}K_a)}}{1 + 10^{(\mathrm{pH}-\mathrm{p}K_a)}}\times100\% $$
where the symbols are as above (all dimensionless).
Derived from Henderson–Hasselbalch plus [A⁻] + [HA] = total. Example: ethanoic acid (p$K_a$ 4.76) at pH 7.3: ratio = $10^{2.54}$ = 347 → 99.7% dissociated. Glycolic acid (3.83) at pH 4.50: ratio 4.68 → 82% A⁻, 18% HA.

### Relative acid strength from pKa difference
$$ \frac{K_a(1)}{K_a(2)} = 10^{\,\mathrm{p}K_a(2) - \mathrm{p}K_a(1)} $$
where p$K_a$(1), p$K_a$(2) = p$K_a$ values of the two acids.
Example: ethanoic acid (4.76) vs ethanol (≈16): $10^{11}$ – the carboxylic acid is about 10¹¹ times stronger.

### Position of an acid–base equilibrium
$$ K_{eq} = 10^{\,\mathrm{p}K_a(\text{product acid}) - \mathrm{p}K_a(\text{reactant acid})} $$
where both p$K_a$ values refer to the acids on either side of HA + B⁻ ⇌ A⁻ + HB.
Use to predict whether a base will deprotonate an acid: RCO₂H (≈4.8) + HCO₃⁻ → RCO₂⁻ + H₂CO₃ (6.4): $K \approx 10^{1.6}$, so carboxylic acids (but not phenols, ≈10) dissolve in NaHCO₃(aq) with fizzing.

### Carbon count in chain-extension syntheses
$$ \mathrm{RX} \xrightarrow{\ \mathrm{CN^{-}}\ \text{or}\ \mathrm{Mg/CO_{2}}\ } \mathrm{RCO_{2}H}: \quad n_C(\text{product}) = n_C(\text{RX}) + 1 $$
where $n_C$ = number of carbon atoms.
Both the nitrile route and Grignard carboxylation add one carbon; KMnO₄ oxidation of an alkylbenzene, oxidation of RCH₂OH and nitrile → amine keep the same number.

### IR and NMR diagnostic values
$$ \tilde\nu(\mathrm{O{-}H,\ acid}) = 2500\text{–}3300\ \mathrm{cm^{-1}}\ (\text{very broad}); \quad \tilde\nu(\mathrm{C{=}O}) = 1710\text{–}1760\ \mathrm{cm^{-1}}; \quad \tilde\nu(\mathrm{C{\equiv}N}) \approx 2250\ \mathrm{cm^{-1}} $$
where $\tilde\nu$ = wavenumber (cm⁻¹).
¹H NMR: CO₂H ≈ 10–12 δ (broad singlet, disappears with D₂O); ¹³C NMR: CO₂H 165–185 δ, C≡N 115–130 δ (Data Book T3.3, T3.4).

### Wavenumber
$$ \tilde\nu = \frac{1}{\lambda} $$
where $\tilde\nu$ in cm⁻¹ and $\lambda$ = wavelength in cm.
Conjugation lowers the C=O stretch by 20–30 cm⁻¹ (benzoic acid dimer ≈ 1690 cm⁻¹; nitrile 2250 → 2230 cm⁻¹ when conjugated).

### Degree of unsaturation
$$ \text{DoU} = \frac{2C + 2 + N - H - X}{2} $$
where C, H, N, X = numbers of carbon, hydrogen, nitrogen and halogen atoms (O ignored).
First step with every unknown: a CO₂H uses 1, a C≡N uses 2. Example: C₄H₇N → (8 + 2 + 1 − 7)/2 = 2 → a nitrile (butanenitrile).

### Atom economy
$$ \text{atom economy} = \frac{M_r(\text{desired product})}{\sum M_r(\text{reactants})}\times100\% $$
where $M_r$ = relative formula mass (no units).
Example: CH₃CN + 2H₂O + HCl → CH₃CO₂H + NH₄Cl: 60.0/(41.0 + 36.0 + 36.5) × 100 = 52.9%.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
