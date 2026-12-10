---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 26
page: "eqns"
tags: ["oc/ch26", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 26"]]})
```

> [!tabs]
> [[26 Source Notes|Source]] [[26 Simple Notes|Simple]] [[26 Mechanisms|Mechanisms]] [[26 Flashcards|Flashcards]] [[26 Practice Questions|Questions]] [[26 Exam Paper|Paper]] [[26 Definitions|Defs]] **Eqns** [[25 Equations|◀ 25]] [[27 Equations|27 ▶]]

# 26 · Equations

> [!lede]
> Chapter 26: Biomolecules: Amino Acids, Peptides, and Proteins

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Henderson–Hasselbalch equation
$$ \mathrm{pH} = \mathrm{p}K_a + \log_{10}\frac{[\mathrm{A^{-}}]}{[\mathrm{HA}]} $$
where pH and p$K_a$ are dimensionless; $[\mathrm{A^{-}}]$ and $[\mathrm{HA}]$ = equilibrium concentrations of the deprotonated and protonated forms (mol dm⁻³; only their ratio matters).
Use it for each ionisable group of an amino acid separately, choosing the p$K_a$ closest to the pH. Alanine at pH 9.00 (p$K_{a2}$ = 9.69): $\log([\mathrm{A^{-}}]/[\mathrm{HA}]) = -0.69$, ratio = 0.204, so 17% anion and 83% zwitterion.

### Acid dissociation constant and pKa
$$ K_a = \frac{[\mathrm{H_{3}O^{+}}][\mathrm{A^{-}}]}{[\mathrm{HA}]}, \qquad \mathrm{p}K_a = -\log_{10}K_a $$
where $K_a$ in mol dm⁻³; concentrations in mol dm⁻³.
Each amino acid has p$K_{a1}$ ≈ 2 (–CO₂H of the cation) and p$K_{a2}$ ≈ 9–10 (–NH₃⁺ of the zwitterion), plus p$K_{a3}$ for an ionisable side chain. Alanine p$K_{a1}$ = 2.34 → $K_{a1} = 4.6\times10^{-3}$ mol dm⁻³.

### Fraction deprotonated at a given pH
$$ \frac{[\mathrm{A^{-}}]}{[\mathrm{HA}]+[\mathrm{A^{-}}]} = \frac{1}{1+10^{\,\mathrm{p}K_a-\mathrm{pH}}} $$
where pH, p$K_a$ dimensionless; result is a fraction (×100 for %).
Quick way to get percentages from the Henderson–Hasselbalch ratio. pH = p$K_a$ → 50%; one unit above → 91%; two units above → 99%.

### Isoelectric point of a neutral amino acid
$$ \mathrm{p}I = \tfrac12\left(\mathrm{p}K_{a1} + \mathrm{p}K_{a2}\right) $$
where p$K_{a1}$ = α-CO₂H, p$K_{a2}$ = α-NH₃⁺ (dimensionless).
For the 13 amino acids with a non-ionising side chain. Alanine: ½(2.34 + 9.69) = 6.01.

### Isoelectric point of acidic and basic amino acids
$$ \mathrm{p}I_{\text{acidic}} = \tfrac12(\text{two lowest p}K_a), \qquad \mathrm{p}I_{\text{basic}} = \tfrac12(\text{two highest p}K_a) $$
where the p$K_a$ values are those of the α-CO₂H, side chain and α-NH₃⁺ groups.
Average the two p$K_a$ values on either side of the neutral (net 0) species. Aspartic acid: ½(1.88 + 3.65) = 2.77; lysine: ½(8.95 + 10.53) = 9.74. Cys and Tyr (weakly acidic side chains) also use the two lowest values.

### Net charge from pH and pI
$$ \mathrm{pH} < \mathrm{p}I \Rightarrow \text{net charge} > 0; \qquad \mathrm{pH} = \mathrm{p}I \Rightarrow 0; \qquad \mathrm{pH} > \mathrm{p}I \Rightarrow \text{net charge} < 0 $$
where pI = isoelectric point of the amino acid or protein.
Predicts electrophoresis: positive species move to the cathode (−), negative to the anode (+), species at their pI do not move. Haemoglobin (pI 6.8) is positive at pH 5.3 and negative at pH 7.3.

### Minimum molar mass from elemental analysis
$$ M_{\min} = \frac{A_r(\text{X})}{\text{mass fraction of X}} = \frac{A_r(\text{X}) \times 100}{\%\,\text{X}} $$
where $A_r$(X) = relative atomic mass of the element (g mol⁻¹, Data Book), % X = mass percentage; $M$ in g mol⁻¹.
Gives the molar mass if the protein contains just one atom of X (the true value is a whole-number multiple). Cytochrome c, 0.43% Fe: 55.85/0.0043 ≈ 1.3 × 10⁴ g mol⁻¹.

### Number of possible sequences
$$ N = \frac{n!}{n_1!\,n_2!\cdots} $$
where $n$ = number of residues, $n_1, n_2\ldots$ = numbers of each repeated amino acid (all dimensionless).
Counts the distinct linear peptides from a given composition. Val, Tyr, Gly: 3! = 6; Ser, Leu₂, Pro: 4!/2! = 12.

### Enantiomeric excess
$$ \%\,ee = \frac{|n_S - n_R|}{n_S + n_R}\times 100\% = \%\text{major} - \%\text{minor} $$
where $n_S$, $n_R$ = amounts (mol) of each enantiomer.
Measures the success of an enantioselective synthesis. Knowles' Rh–DiPAMP hydrogenation: 98.7% (S)-phenylalanine, 1.3% (R) → 97.4% ee.

### Turnover number
$$ k_{\text{cat}} = \frac{\text{moles of substrate converted per unit time}}{\text{moles of enzyme}} $$
where $k_{\text{cat}}$ (turnover number) in s⁻¹.
Typical ≈ 10³ s⁻¹; carbonic anhydrase ≈ 6 × 10⁵ s⁻¹. Example: 2.0 × 10⁻⁹ mol enzyme converting 1.2 × 10⁻³ mol substrate per minute → $k_{\text{cat}} = 6.0\times10^5$ min⁻¹ = 1.0 × 10⁴ s⁻¹.

### Rate enhancement and lowering of activation energy
$$ \frac{k_{\text{cat}}}{k_{\text{uncat}}} = e^{\Delta\Delta G^{\ddagger}/RT} \qquad \Delta\Delta G^{\ddagger} = RT\ln\frac{k_{\text{cat}}}{k_{\text{uncat}}} $$
where $\Delta\Delta G^{\ddagger}$ = lowering of the free energy of activation (J mol⁻¹), $R$ = 8.314 J K⁻¹ mol⁻¹, $T$ in K.
Links rate acceleration to transition-state stabilisation. A 10⁶-fold acceleration at 310 K needs $\Delta\Delta G^{\ddagger}$ = 8.314 × 310 × ln 10⁶ ≈ 35.6 kJ mol⁻¹; glycosidases (10¹⁷) ≈ 101 kJ mol⁻¹.

### Length of an α helix
$$ L = \frac{n}{3.6}\times 0.54\ \text{nm} = n \times 0.15\ \text{nm} $$
where $n$ = number of residues in the helix, $L$ = helix length (nm); 3.6 residues per turn, pitch 0.54 nm (5.4 Å).
A 36-residue helix makes 10 turns and is 5.4 nm long.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
