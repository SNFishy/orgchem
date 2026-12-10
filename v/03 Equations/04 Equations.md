---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 4
page: "eqns"
tags: ["oc/ch04", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 4"]]})
```

> [!tabs]
> [[04 Source Notes|Source]] [[04 Simple Notes|Simple]] [[04 Mechanisms|Mechanisms]] [[04 Flashcards|Flashcards]] [[04 Practice Questions|Questions]] [[04 Exam Paper|Paper]] [[04 Definitions|Defs]] **Eqns** [[03 Equations|◀ 3]] [[05 Equations|5 ▶]]

# 4 · Equations

> [!lede]
> Chapter 4: Organic Compounds: Cycloalkanes and Their Stereochemistry

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### General formula of a cycloalkane
$$ \text{C}_n\text{H}_{2n} \quad (\text{one ring, no } \pi \text{ bonds}) $$
where $n$ = number of carbon atoms in the ring (no unit).
Use it to recognise or count cycloalkanes, and to see that a cycloalkane is isomeric with an alkene: e.g. $n = 6$ gives C₆H₁₂ (cyclohexane, also hex-1-ene).

### Degree of unsaturation (rings + π bonds)
$$ \text{DoU} = \frac{2C + 2 + N - H - X}{2} $$
where $C$, $H$, $N$, $X$ = numbers of carbon, hydrogen, nitrogen and halogen atoms (no units).
Each ring counts as one degree of unsaturation, just like a π bond. Example: C₁₀H₁₈ (decalin) → (20 + 2 − 18)/2 = 2 → two rings (no C=C, as it is saturated).

### Combustion of a cycloalkane
$$ (\text{CH}_2)_n + \tfrac{3n}{2}\,\text{O}_2 \longrightarrow n\,\text{CO}_2 + n\,\text{H}_2\text{O} $$
where $n$ = ring size (no unit).
Use it to balance combustion equations and to relate the heat released to the number of CH₂ units. Cyclohexane: C₆H₁₂ + 9O₂ → 6CO₂ + 6H₂O.

### Ring strain energy from heats of combustion
$$ E_\text{strain} = n\left(\frac{\Delta H_\text{comb}}{n} - 658.6\ \text{kJ mol}^{-1}\right) $$
where $E_\text{strain}$ = total strain energy (kJ mol⁻¹); $\Delta H_\text{comb}$ = heat of combustion of the cycloalkane, as a positive heat released (kJ mol⁻¹); $n$ = number of CH₂ units; 658.6 kJ mol⁻¹ = strain-free heat of combustion per CH₂ from long-chain alkanes.
Use it to compare ring stabilities. Cyclopropane releases 2091 kJ mol⁻¹: 3 × (697.0 − 658.6) = 115 kJ mol⁻¹ of strain.

### Torsional strain from eclipsing interactions
$$ E_\text{tors} = N_\text{ecl} \times 4.0\ \text{kJ mol}^{-1} $$
where $E_\text{tors}$ = torsional strain (kJ mol⁻¹); $N_\text{ecl}$ = number of H↔H eclipsing interactions (no unit); 4.0 kJ mol⁻¹ = cost of one H↔H eclipsing (from ethane).
Use it for planar or nearly planar rings. Cyclopropane: 6 × 4.0 = 24 kJ mol⁻¹ (21% of its 115 kJ mol⁻¹). Planar cyclopentane: 10 × 4.0 = 40 kJ mol⁻¹.

### Steric strain of an axial substituent
$$ E_\text{axial} = 2 \times E_{1,3}(\text{Y}\leftrightarrow\text{H}) $$
where $E_\text{axial}$ = strain of an axial group Y relative to equatorial (kJ mol⁻¹); $E_{1,3}$ = Table 4.1 value for one 1,3-diaxial interaction of Y with H (kJ mol⁻¹); factor 2 because Y meets the axial H on both C3 and C5.
Use it to find how much the equatorial conformer is favoured. CH₃: 2 × 3.8 = 7.6 kJ mol⁻¹; C(CH₃)₃: 2 × 11.4 = 22.8 kJ mol⁻¹.

### Conformational analysis (additivity of strain)
$$ E_\text{conf} = \sum (\text{1,3-diaxial interactions}) + \sum (\text{gauche interactions}) ; \qquad \Delta E = E_\text{conf,B} - E_\text{conf,A} $$
where $E_\text{conf}$ = total steric strain of one chair (kJ mol⁻¹); $\Delta E$ = energy difference between the two chairs (kJ mol⁻¹).
Use it for di- and trisubstituted rings. trans-1,2-Dimethylcyclohexane: diaxial 4 × 3.8 = 15.2, diequatorial 1 gauche = 3.8 → ΔE = 11.4 kJ mol⁻¹.

### Equilibrium between conformers
$$ \Delta E = -RT\ln K \qquad\Longleftrightarrow\qquad K = \frac{[\text{equatorial}]}{[\text{axial}]} = e^{\Delta E/RT} $$
where $\Delta E$ = energy difference between conformers, magnitude (J mol⁻¹); $R$ = 8.314 J K⁻¹ mol⁻¹; $T$ = temperature (K); $K$ = equilibrium constant (no unit).
Use it to turn a strain energy into a ratio. Methylcyclohexane at 298 K: $K = e^{7600/(8.314 \times 298)} = 21.5$.

### Percentage of each conformer
$$ \%\,\text{axial} = \frac{100}{1+K} \qquad \%\,\text{equatorial} = \frac{100\,K}{1+K} $$
where $K$ = [equatorial]/[axial] (no unit).
Use it after the previous equation. Methylcyclohexane: 100/(1 + 21.5) = 4.4% axial, 95.6% equatorial (the book's "95:5"). Bromocyclohexane (ΔE = 2.0 kJ mol⁻¹): K = 2.24 → 31% axial.

### Bicycloalkane name and carbon count
$$ \text{bicyclo}[x.y.z]\text{alkane:}\quad n_\text{C} = x + y + z + 2 $$
where $x \ge y \ge z$ = numbers of carbons in the three bridges joining the two bridgehead atoms; $n_\text{C}$ = total carbon count (no units).
Use it to name or check bicyclic structures: bicyclo[2.2.1]heptane (norbornane) has 2 + 2 + 1 + 2 = 7 C; decalin is bicyclo[4.4.0]decane.

### Number of cis–trans isomers of a ring
$$ N_\text{cis–trans} \le 2^{\,s-1} $$
where $s$ = number of ring carbons carrying two *different* groups (stereogenic ring carbons) (no unit).
Use it as an upper limit; symmetry reduces the number. 1,2-Dimethylcyclohexane: s = 2 → 2 isomers (cis, trans). 1,3,5-Trimethylcyclohexane: s = 3 → at most 4, but symmetry leaves only 2.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
