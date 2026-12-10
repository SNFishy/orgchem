---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 3
page: "eqns"
tags: ["oc/ch03", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 3"]]})
```

> [!tabs]
> [[03 Source Notes|Source]] [[03 Simple Notes|Simple]] [[03 Mechanisms|Mechanisms]] [[03 Flashcards|Flashcards]] [[03 Practice Questions|Questions]] [[03 Exam Paper|Paper]] [[03 Definitions|Defs]] **Eqns** [[02 Equations|◀ 2]] [[04 Equations|4 ▶]]

# 3 · Equations

> [!lede]
> Chapter 3: Organic Compounds: Alkanes and Their Stereochemistry

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### General formula of alkanes
$$ \mathrm{C}_n\mathrm{H}_{2n+2} $$
where $n$ = number of carbon atoms (a positive integer, no unit).
Use it to check that a formula is a saturated open-chain alkane, or to find the formula of an alkane from its carbon count: decane, $n = 10$, is C₁₀H₂₂. (A ring or a double bond removes 2 H: cycloalkanes and alkenes are $\mathrm{C}_n\mathrm{H}_{2n}$.)

### Degree of unsaturation (double-bond equivalents)
$$ \text{DoU} = \frac{2C + 2 + N - H - X}{2} $$
where $C$, $H$, $N$, $X$ = numbers of carbon, hydrogen, nitrogen and halogen atoms in the formula (oxygen and sulfur are ignored); DoU has no unit and counts rings + π bonds.
Use it before drawing isomers for a formula: C₄H₈O₂ has DoU = (8 + 2 − 8)/2 = 1, so every isomer has one C=O, one C=C or one ring.

### Torsional/steric strain as a sum of interactions
$$ E_{\text{strain}} = \sum_i n_i\,E_i $$
where $E_{\text{strain}}$ = strain energy of a conformation relative to a strain-free reference (kJ mol⁻¹), $n_i$ = number of interactions of type $i$, $E_i$ = cost of one such interaction (kJ mol⁻¹, Table 3.5).
Use it to estimate the energy of any eclipsed or gauche conformation. Eclipsed butane (CH₃/H, CH₃/H, H/H): $2(6.0) + 4.0 = 16$ kJ mol⁻¹.

### Energy costs of interactions in alkane conformers (Table 3.5)
$$ E(\mathrm{H{\leftrightarrow}H\ eclipsed}) = 4.0,\quad E(\mathrm{H{\leftrightarrow}CH_{3}\ eclipsed}) = 6.0,\quad E(\mathrm{CH_{3}{\leftrightarrow}CH_{3}\ eclipsed}) = 11,\quad E(\mathrm{CH_{3}{\leftrightarrow}CH_{3}\ gauche}) = 3.8 $$
where each value is in kJ mol⁻¹ (1.0, 1.4, 2.6 and 0.9 kcal mol⁻¹).
Derivation: ethane barrier 12 = 3 × 4.0; propane barrier 14 = 2(4.0) + 6.0; butane CH₃/CH₃-eclipsed 19 = 2(4.0) + 11. An H↔Br eclipsing cost from a 15 kJ mol⁻¹ barrier in bromoethane = 15 − 2(4.0) = 7.0 kJ mol⁻¹.

### Conformer populations from an energy difference
$$ \Delta G^\circ = -RT\ln K \qquad\Longleftrightarrow\qquad K = \frac{[\text{more stable}]}{[\text{less stable}]} = e^{\Delta E/RT} $$
where $\Delta G^\circ$ or $\Delta E$ = energy difference between conformers (J mol⁻¹), $R$ = 8.314 J K⁻¹ mol⁻¹, $T$ = temperature (K), $K$ = equilibrium ratio (no unit).
Use it to turn strain energies into percentages. Butane anti vs one gauche at 298 K: $K = e^{3800/(8.314\times298)} = 4.6$; with two gauche forms, anti = 4.6/(4.6 + 2) ≈ 70 %.

### Energy unit conversion
$$ 1\ \text{kcal} = 4.184\ \text{kJ} $$
where kcal = kilocalorie, kJ = kilojoule.
The book quotes both: 12 kJ mol⁻¹ ÷ 4.184 = 2.9 kcal mol⁻¹ (ethane barrier).

### Enthalpy change from bond enthalpies
$$ \Delta_r H = \sum E(\text{bonds broken}) - \sum E(\text{bonds formed}) $$
where $E$ = mean bond enthalpy (kJ mol⁻¹, Data Book T4.6), $\Delta_r H$ in kJ mol⁻¹.
Use it for combustion or halogenation of alkanes. CH₄ + 2O₂ → CO₂ + 2H₂O(g): broken 4(413) + 2(498) = 2648; formed 2(805) + 4(464) = 3466; $\Delta_r H$ = −818 kJ mol⁻¹ (measured $\Delta_c H$ = −890 kJ mol⁻¹, water liquid).

### Complete combustion of an alkane
$$ \mathrm{C}_n\mathrm{H}_{2n+2} + \tfrac{3n+1}{2}\,\mathrm{O}_2 \longrightarrow n\,\mathrm{CO}_2 + (n+1)\,\mathrm{H_{2}O} $$
where $n$ = number of carbons; coefficients are in moles.
Use it to balance combustion equations quickly: octane, $n = 8$, needs 12.5 mol O₂ per mole.

### Empirical and molecular formula
$$ \text{molecular formula} = k \times \text{empirical formula},\qquad k = \frac{M_r}{M_r(\text{empirical formula})} $$
where $M_r$ = relative molecular mass (no unit), $k$ = whole number.
Use it when a compound is identified from % composition, e.g. an alkane 83.3 % C, $M_r$ = 72: C:H = 6.94 : 16.7 = 5 : 12 → C₅H₁₂ ($k$ = 1).

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
