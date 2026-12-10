---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 31
page: "eqns"
tags: ["oc/ch31", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 31"]]})
```

> [!tabs]
> [[31 Source Notes|Source]] [[31 Simple Notes|Simple]] [[31 Mechanisms|Mechanisms]] [[31 Flashcards|Flashcards]] [[31 Practice Questions|Questions]] [[31 Exam Paper|Paper]] [[31 Definitions|Defs]] **Eqns** [[30 Equations|◀ 30]]

# 31 · Equations

> [!lede]
> Chapter 31: Synthetic Polymers

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Degree of polymerisation
$$ n = \frac{M_r(\text{polymer})}{M_r(\text{repeat unit})} $$
where $n$ = number of repeat units per chain (dimensionless), $M_r$ = relative molecular mass (no units; or molar mass in g mol⁻¹).
Use it to link chain length and molar mass. HDPE with 5000 ethene units: $M_r = 5000 \times 28.0 = 140\,000$ (inside the book's 100 000–200 000 range).

### Number-average molar mass
$$ M_n = \frac{\sum_i N_i M_i}{\sum_i N_i} $$
where $N_i$ = number (or moles) of chains with molar mass $M_i$ (g mol⁻¹); $M_n$ in g mol⁻¹.
Real samples contain chains of many lengths, so molar masses are averages. 2 mol of 100 000 + 1 mol of 400 000 → $M_n = 200\,000$ g mol⁻¹.

### Weight-average molar mass and dispersity
$$ M_w = \frac{\sum_i N_i M_i^2}{\sum_i N_i M_i} \qquad Đ = \frac{M_w}{M_n} \ge 1 $$
where $M_w$ in g mol⁻¹; $Đ$ (dispersity) is dimensionless.
$Đ$ = 1 for perfectly uniform chains; living anionic polymerisation gives $Đ \approx 1.05$, radical polymerisation 1.5–3. Same example: $M_w = (2\times10^{10}+1.6\times10^{11})/(6\times10^5) = 3.0\times10^5$, $Đ = 1.5$.

### Carothers equation (step-growth)
$$ \bar X_n = \frac{1}{1-p} $$
where $\bar X_n$ = number-average degree of polymerisation (monomer units per chain), $p$ = fraction of functional groups that have reacted (0–1).
Shows why step-growth needs very high conversion: p = 0.95 gives only 20 units; p = 0.99 gives 100; p = 0.999 gives 1000. Chain-growth gives long chains even at low conversion.

### Carothers equation with unequal stoichiometry
$$ \bar X_n = \frac{1+r}{1+r-2rp}, \qquad r = \frac{N_A}{N_B} \le 1 $$
where $N_A$, $N_B$ = moles of the two types of functional group (e.g. –CO₂H and –NH₂), $p$ = fraction of A groups reacted.
Even a 1% excess of one monomer (r = 0.99) limits $\bar X_n$ to 199 at complete reaction (p = 1) – why nylon is made from the 1:1 "nylon salt".

### Enthalpy of polymerisation from bond enthalpies
$$ \Delta H_p \approx E(\mathrm{C{=}C}) - 2E(\mathrm{C{-}C}) $$
where $E$ = mean bond enthalpy (kJ mol⁻¹, Data Book T4.6), $\Delta H_p$ per mole of monomer (kJ mol⁻¹).
Each monomer converts one C=C into two C–C σ bonds (one new bond on each side). Ethene: 612 − 2(347) = −82 kJ mol⁻¹ (measured ≈ −93): polymerisation is exothermic.

### Ceiling temperature
$$ \Delta G_p = \Delta H_p - T\Delta S_p, \qquad T_c = \frac{\Delta H_p}{\Delta S_p} $$
where $\Delta G_p$, $\Delta H_p$ in kJ mol⁻¹, $\Delta S_p$ in kJ K⁻¹ mol⁻¹ (negative: many molecules → one), $T$ and $T_c$ in K.
Above $T_c$ depolymerisation is favoured (e.g. polycyclopentadiene breaks back to cyclopentadiene on strong heating, Problem 31-26). For ethene, ΔH = −93 kJ mol⁻¹, ΔS ≈ −0.155 kJ K⁻¹ mol⁻¹ → $T_c$ = −93/−0.155 ≈ 600 K (≈ 330 °C).

### Atom economy of a condensation polymerisation
$$ \text{atom economy} = \frac{M_r(\text{repeat unit})}{\sum M_r(\text{monomers in one repeat unit})} \times 100\% $$
where all $M_r$ values are in g mol⁻¹.
Nylon 6,6: repeat unit C₁₂H₂₂N₂O₂ (226.3); monomers 146.1 + 116.2 = 262.3 → 86.3%. Addition (chain-growth) polymers have 100% atom economy.

### Mass of by-product in step-growth
$$ n(\text{by-product}) = (\text{number of links formed}) \approx 2n \;\text{for}\; n\,\text{A–A} + n\,\text{B–B} $$
where $n$ = moles of each difunctional monomer.
For 1.00 mol adipic acid + 1.00 mol hexane-1,6-diamine, ≈ 2.00 mol H₂O (36.0 g) is lost.

### Monomer reactivity rules (qualitative)
$$ \text{EDG on C=C} \Rightarrow \text{cationic}; \qquad \text{EWG on C=C} \Rightarrow \text{anionic} $$
where EDG = electron-donating group (alkyl, aryl, –OR), EWG = electron-withdrawing group (–CN, –CO₂R, –NO₂, aryl).
Cationic reactivity: CH₂=CHPh > CH₂=CHCH₃ > CH₂=CHCl > CH₂=CHCO₂CH₃; anionic: CH₂=CHCN > CH₂=CHPh > CH₂=CHCH₃.

### Tacticity and chirality-centre count
$$ \text{chirality centres per chain} \approx n \;\text{(one per CH}_2\text{=CHR unit)} $$
where $n$ = degree of polymerisation; each –CH(R)– backbone carbon is a stereocentre unless R = H or the carbon carries two identical groups (CH₂=CCl₂ → none).
Used to decide whether a polymer can have tacticity (Problem 31-4).

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
