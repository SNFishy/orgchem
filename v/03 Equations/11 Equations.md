---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 11
page: "eqns"
tags: ["oc/ch11", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 11"]]})
```

> [!tabs]
> [[11 Source Notes|Source]] [[11 Simple Notes|Simple]] [[11 Mechanisms|Mechanisms]] [[11 Flashcards|Flashcards]] [[11 Practice Questions|Questions]] [[11 Exam Paper|Paper]] [[11 Definitions|Defs]] **Eqns** [[10 Equations|◀ 10]] [[12 Equations|12 ▶]]

# 11 · Equations

> [!lede]
> Chapter 11: Reactions of Alkyl Halides: Nucleophilic Substitutions and Eliminations

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### SN2 rate equation (second order)
$$ \text{rate} = k[\text{RX}][\text{Nu}^-] $$
where rate in mol dm⁻³ s⁻¹; $k$ = second-order rate constant (dm³ mol⁻¹ s⁻¹); [RX], [Nu⁻] in mol dm⁻³.
Use it for 1° and 2° substrates with a good nucleophile. Doubling [Nu⁻] doubles the rate; halving [Nu⁻] while doubling [RX] leaves the rate unchanged (Problem 11-43).

### SN1 rate equation (first order)
$$ \text{rate} = k[\text{RX}] $$
where $k$ = first-order rate constant (s⁻¹); [RX] in mol dm⁻³. The nucleophile does not appear.
Use it for 3°, allylic and benzylic substrates in protic solvents. Tripling [RX] triples the rate, and changing [H₂O] or [EtOH] has (ideally) no effect.

### E2 and E1 rate equations
$$ \text{E2: rate} = k[\text{RX}][\text{base}] \qquad \text{E1: rate} = k[\text{RX}] $$
where the symbols and units are as above.
Use them to tell the mechanisms apart from kinetic data. E1 follows the same kinetics as SN1 because both share the ionisation step.

### Effect of changing concentrations
$$ \frac{\text{rate}_2}{\text{rate}_1} = \left(\frac{[\text{A}]_2}{[\text{A}]_1}\right)^{m}\left(\frac{[\text{B}]_2}{[\text{B}]_1}\right)^{n} $$
where $m$, $n$ = orders with respect to A and B (dimensionless).
SN2 with both reactants tripled: 3¹ × 3¹ = 9× faster. SN1 with [nucleophile] halved: 1 × (½)⁰ = no change.

### Activation energy and relative rate
$$ \frac{k_1}{k_2} = e^{-(\Delta G^\ddagger_1-\Delta G^\ddagger_2)/RT} $$
where $\Delta G^\ddagger$ = free energy of activation (J mol⁻¹); $R$ = 8.314 J K⁻¹ mol⁻¹; $T$ in K.
Use it to turn energy-diagram changes into rate factors. Lowering $\Delta G^\ddagger$ by 5.7 kJ mol⁻¹ at 298 K speeds a reaction ~10×, and by 30 kJ mol⁻¹ (methanol → HMPA for N₃⁻) ~2 × 10⁵×.

### Deuterium kinetic isotope effect
$$ \text{KIE} = \frac{k_\text{H}}{k_\text{D}} $$
where $k_\text{H}$, $k_\text{D}$ = rate constants for the C–H and C–D compounds (same units, so the ratio is dimensionless).
KIE ≈ 2–8 means the C–H bond breaks in the rate-limiting step (E2: 7.11 for 1-bromo-2-phenylethane). KIE ≈ 1 means it breaks after the rate-limiting step (E1, SN1).

### Percentage inversion and racemisation from optical rotation
$$ \%\ \text{net inversion} = \frac{[\alpha]_\text{observed}}{[\alpha]_\text{pure inverted product}}\times 100 \qquad \%\ \text{racemisation} = 100 - \%\ \text{net inversion} $$
where $[\alpha]$ = specific rotation (deg dm⁻¹ g⁻¹ cm³).
Problem 11-9: 5.3/53.6 × 100 = 9.9% inversion, so 90.1% racemisation. A racemised portion contains equal R and S, so 80% racemisation + 20% inversion = 40% R + 60% S.

### Enantiomeric excess
$$ \%\,ee = \frac{|n_R - n_S|}{n_R + n_S}\times 100 = \frac{[\alpha]_\text{observed}}{[\alpha]_\text{pure enantiomer}}\times 100 $$
where $n_R$, $n_S$ = amounts (mol) of each enantiomer.
40% R + 60% S → ee = 20% (S). This equals the % net inversion when an R substrate reacts.

### Specific rotation
$$ [\alpha]_\text{D} = \frac{\alpha}{l \times c} $$
where $\alpha$ = observed rotation (°); $l$ = path length (dm); $c$ = concentration (g cm⁻³).
Use it to follow the stereochemistry of a Walden cycle. α = +0.66° in a 1 dm tube at 0.020 g cm⁻³ gives [α]_D = +33.

### Atom economy
$$ \text{atom economy} = \frac{M_r(\text{desired product})}{\sum M_r(\text{all reactants})}\times 100\% $$
where $M_r$ = relative formula mass (stoichiometric amounts).
Green-chemistry measure (Chemistry Matters). CH₃CH₂Br + NaOH → CH₃CH₂OH + NaBr: 46.0/(108.9 + 40.0) × 100 = 30.9%.

### Percentage yield
$$ \%\ \text{yield} = \frac{\text{actual amount of product}}{\text{theoretical amount}}\times 100 $$
where amounts are in mol (or g, if both use the same units).
E.g. 0.050 mol 1-bromobutane → 3.70 g butan-1-ol (M = 74.1): 3.70/74.1 = 0.0499 mol, so the yield is ≈ 100%. A real SN2/E2 mixture gives less.

### Degree of unsaturation
$$ \text{DoU} = \frac{2C + 2 + N - H - X}{2} $$
where $C$, $H$, $N$, $X$ = numbers of C, H, N and halogen atoms.
Use it to count rings + π bonds in elimination products. C₁₆H₁₄ (Problem 11-71): (34 − 14)/2 = 10 = two benzene rings (8) + two C=C.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
