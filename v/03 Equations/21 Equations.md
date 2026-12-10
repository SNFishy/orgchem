---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 21
page: "eqns"
tags: ["oc/ch21", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 21"]]})
```

> [!tabs]
> [[21 Source Notes|Source]] [[21 Simple Notes|Simple]] [[21 Mechanisms|Mechanisms]] [[21 Flashcards|Flashcards]] [[21 Practice Questions|Questions]] [[21 Exam Paper|Paper]] [[21 Definitions|Defs]] **Eqns** [[20 Equations|◀ 20]] [[22 Equations|22 ▶]]

# 21 · Equations

> [!lede]
> Chapter 21: Carboxylic Acid Derivatives: Nucleophilic Acyl Substitution Reactions

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Equilibrium constant for Fischer esterification
$$ K_c = \frac{[\mathrm{RCO_{2}R'}][\mathrm{H_{2}O}]}{[\mathrm{RCO_{2}H}][\mathrm{R'OH}]} $$
where all concentrations are equilibrium values in mol dm⁻³ ($K_c$ has no units because the moles on each side are equal, so amounts in mol can be used directly).
Use it to see why excess alcohol drives ester formation. Example ($K_c = 4.0$ for ethanoic acid + ethanol): 1 mol + 1 mol gives $x^2/(1-x)^2 = 4$, so $x = 0.67$ mol (67 %); 1 mol acid + 10 mol ethanol gives $3x^2 - 44x + 40 = 0$, so $x = 0.97$ mol (97 %).

### Free energy and equilibrium position
$$ \Delta G^\circ = -RT\ln K $$
where $\Delta G^\circ$ = standard free-energy change (J mol⁻¹), $R$ = 8.314 J K⁻¹ mol⁻¹, $T$ = temperature (K), $K$ = equilibrium constant (no units).
Fischer esterification has $K \approx 1$, so $\Delta G^\circ \approx 0$ and the reaction can be pushed either way. Saponification is driven by the very favourable acid–base step: carboxylic acid (pKa ≈ 5) + RO⁻ (ROH pKa ≈ 16) has $K \approx 10^{11}$, $\Delta G^\circ \approx -63$ kJ mol⁻¹ at 298 K.

### Equilibrium constant for a proton transfer from pKa values
$$ \log_{10} K = \mathrm{p}K_a(\text{acid on the right}) - \mathrm{p}K_a(\text{acid on the left}) $$
where p$K_a$ values (no units) are for the acid on each side of HA + B⁻ ⇌ A⁻ + HB.
Use to judge leaving-group ability and irreversible steps. RCO₂H + CH₃CH₂O⁻ ⇌ RCO₂⁻ + CH₃CH₂OH: log K = 16 − 5 = 11. Leaving groups: the lower the pKa of HY, the better Y⁻ leaves (HCl −7, RCO₂H 5, RSH 10, ROH 16, NH₃ 35).

### Wavenumber of an IR absorption
$$ \tilde\nu = \frac{1}{\lambda} \qquad \nu = c\,\tilde\nu $$
where $\tilde\nu$ = wavenumber (cm⁻¹), $\lambda$ = wavelength (cm), $\nu$ = frequency (Hz), $c$ = 3.00 × 10¹⁰ cm s⁻¹.
C=O stretches lie at 1650–1850 cm⁻¹: acid chloride ≈ 1810, anhydride 1820 + 1760, ester 1735, ketone 1715, aldehyde 1730, acid 1710, amide 1650–1690. Example: 1735 cm⁻¹ → λ = 5.76 µm.

### Bond stiffness and C=O stretching frequency (Hooke's law)
$$ \tilde\nu = \frac{1}{2\pi c}\sqrt{\frac{k}{\mu}}, \qquad \mu = \frac{m_1 m_2}{m_1+m_2} $$
where $k$ = force constant of the bond (N m⁻¹), $\mu$ = reduced mass (kg), $m_1, m_2$ = atom masses (kg), $c$ in cm s⁻¹.
Qualitative use: electron-withdrawing Y (Cl, OCOR) shortens/stiffens C=O (larger $k$) → higher wavenumber; resonance donation from N in amides lengthens/weakens C=O → lower wavenumber.

### Degree of unsaturation (double-bond equivalents)
$$ \text{DoU} = \frac{2C + 2 + N - H - X}{2} $$
where C, H, N, X = numbers of carbon, hydrogen, nitrogen and halogen atoms (O and S are ignored).
Use first when solving a structure from a formula. C₄H₇ClO: (8 + 2 − 7 − 1)/2 = 1 → one C=O (butanoyl chloride). C₁₀H₉NO₂: (20 + 2 + 1 − 9)/2 = 7 → benzene ring (4) + C≡N (2) + C=O (1).

### n + 1 rule (¹H NMR splitting)
$$ \text{number of peaks} = n + 1 $$
where $n$ = number of equivalent H atoms on adjacent carbons.
The ethyl group of an ethyl ester gives a quartet at ≈ 4.1 ppm (O–CH₂, 3 neighbours) and a triplet at ≈ 1.2 ppm (CH₃, 2 neighbours); the CH₃ of an acetate (CH₃CO–) is a singlet at ≈ 2.0 ppm.

### Percentage yield
$$ \%\ \text{yield} = \frac{\text{actual amount of product (mol)}}{\text{theoretical amount (mol)}} \times 100 $$
where amounts in mol (or masses in g if both refer to the same substance).
Example: 2.76 g salicylic acid (M = 138.1, 0.0200 mol) gives 3.06 g aspirin (M = 180.2, 0.0170 mol): 85.0 %.

### Atom economy
$$ \text{atom economy} = \frac{M_r(\text{desired product})}{\sum M_r(\text{all reactants})} \times 100 $$
where $M_r$ = relative formula mass, using the balanced equation.
Anhydrides "waste" half the molecule. Aspirin from salicylic acid + ethanoic anhydride: 180.2/(138.1 + 102.1) × 100 = 75.0 %; with ethanoyl chloride: 180.2/(138.1 + 78.5) = 83.2 % (but HCl is corrosive).

### Repeat unit and degree of polymerisation
$$ n = \frac{\bar M_r(\text{polymer})}{M_r(\text{repeat unit})} $$
where $\bar M_r$ = average relative molecular mass of the chains, $M_r$(repeat unit) for one repeat unit.
For a condensation polymer the repeat unit = monomers − small molecules lost. Nylon 66 repeat unit –NH(CH₂)₆NHCO(CH₂)₄CO– = C₁₂H₂₂N₂O₂, $M_r$ = 226.3: a 20 000 polymer has $n \approx 88$.

### Equivalents of amine for an amide from an acid chloride
$$ \mathrm{RCOCl} + 2\,\mathrm{R'NH_{2}} \rightarrow \mathrm{RCONHR'} + \mathrm{R'NH_{3}^{+}Cl^{-}} $$
where one equivalent is the nucleophile and the second neutralises HCl.
If the amine is valuable use 1 equivalent + 1 equivalent NaOH (or pyridine). Esters as starting materials need only one equivalent, because the leaving group RO⁻ is itself basic enough to take the proton.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
