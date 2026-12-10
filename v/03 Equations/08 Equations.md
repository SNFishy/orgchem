---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 8
page: "eqns"
tags: ["oc/ch08", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 8"]]})
```

> [!tabs]
> [[08 Source Notes|Source]] [[08 Simple Notes|Simple]] [[08 Mechanisms|Mechanisms]] [[08 Flashcards|Flashcards]] [[08 Practice Questions|Questions]] [[08 Exam Paper|Paper]] [[08 Definitions|Defs]] **Eqns** [[07 Equations|◀ 7]] [[09 Equations|9 ▶]]

# 8 · Equations

> [!lede]
> Chapter 8: Alkenes: Reactions and Synthesis

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Degree of unsaturation (double-bond equivalents)
$$ \text{DoU} = \frac{2C + 2 + N - H - X}{2} $$
where $C$, $H$, $N$, $X$ = numbers of carbon, hydrogen, nitrogen and halogen atoms in the molecular formula (dimensionless; O and S are ignored).
Use it first in every "unknown alkene" problem: each ring or C=C counts 1, each C≡C counts 2. Example: α-terpinene C₁₀H₁₆ → (22 − 16)/2 = **3**.

### Rings from hydrogenation data
$$ n_{\text{rings}} = \text{DoU} - n_{\text{C=C}}, \qquad n_{\text{C=C}} = \frac{n(\mathrm{H_{2}})\ \text{absorbed}}{n(\text{alkene})} $$
where $n(\mathrm{H_{2}})$ and $n(\text{alkene})$ are amounts in mol.
Catalytic hydrogenation (Pd/C) reduces C=C but not aromatic rings, so moles of H₂ taken up per mole = number of C=C. Example: C₁₀H₁₆ takes up 1 mol H₂ → 1 C=C, 3 − 1 = 2 rings.

### Molar volume of H₂ uptake
$$ n(\mathrm{H_{2}}) = \frac{V}{V_m}, \qquad V_m = 24.0\ \mathrm{dm^{3}\,mol^{-1}}\ \text{(RTP)} $$
where $V$ = volume of H₂ absorbed (dm³), $V_m$ = molar gas volume (dm³ mol⁻¹).
Use to turn a measured gas uptake into a number of C=C bonds. Example: 0.010 mol of an alkene absorbs 480 cm³ H₂ → 0.020 mol → 2 C=C.

### Enthalpy of hydrogenation from bond enthalpies
$$ \Delta_r H = \sum E(\text{bonds broken}) - \sum E(\text{bonds made}) = [E(\mathrm{C{=}C}) + E(\mathrm{H{-}H})] - [E(\mathrm{C{-}C}) + 2E(\mathrm{C{-}H})] $$
where $E$ = mean bond enthalpy (kJ mol⁻¹, Data Book T4.6).
Example (ethene, Data Book values): (612 + 436) − (347 + 2 × 413) = **−125 kJ mol⁻¹** (measured ≈ −137 kJ mol⁻¹; mean bond enthalpies are approximate). The same method gives ΔH for X₂ or H₂O addition.

### Atom economy
$$ \text{atom economy} = \frac{M_r(\text{desired product})}{\sum M_r(\text{all reactants})} \times 100\% $$
where $M_r$ = relative formula mass (no unit).
Simple additions (H₂, X₂, HX, H₂O, polymerisation) have 100% atom economy; ozonolysis, epoxidation with mCPBA (makes ArCO₂H) and eliminations have less.

### Percentage yield
$$ \%\ \text{yield} = \frac{n(\text{product obtained})}{n(\text{product theoretical})} \times 100\% $$
where $n$ = amount (mol).
Example: 0.050 mol cyclohexene gives 4.25 g trans-cyclohexane-1,2-diol ($M_r$ 116.0) = 0.0366 mol → **73.3%**.

### Degree of polymerisation
$$ n = \frac{M_r(\text{polymer})}{M_r(\text{repeat unit})} $$
where $n$ = number of monomer units per chain (no unit), $M_r$ in g mol⁻¹ (or u).
Example: poly(ethene) of $M_r = 6.0\times10^6$ → $n = 6.0\times10^6 / 28.0 ≈ 2.1\times10^5$ (the book's "200,000 monomer units").

### Specific rotation
$$ [\alpha]_D = \frac{\alpha}{l \times c} $$
where $\alpha$ = observed rotation (degrees), $l$ = path length (dm), $c$ = concentration (g cm⁻³).
A racemic product (new chirality centre from achiral reactants, Section 8.12) has $\alpha = 0$; a chiral, single-enantiomer reactant gives unequal diastereomers and $\alpha \neq 0$ (Section 8.13).

### Enantiomeric excess
$$ \%\ ee = \frac{|n_R - n_S|}{n_R + n_S}\times 100\% = \frac{[\alpha]_{\text{observed}}}{[\alpha]_{\text{pure enantiomer}}}\times 100\% $$
where $n_R$, $n_S$ = amounts of each enantiomer (mol).
Laboratory additions to achiral alkenes give ee = 0; enzyme reactions (aconitase → only (2R,3S)-isocitrate) give ee ≈ 100%.

### Number of stereoisomers
$$ N_{\max} = 2^{n} $$
where $n$ = number of chirality centres (and stereogenic C=C bonds).
Use to count possible products, e.g. 4-methylhexan-2-ol from hydration of 4-methylhex-1-ene has 2 centres → up to 4 stereoisomers (two diastereomeric pairs). Fewer if a meso form exists (butane-2,3-diol: 3).

### Ozonolysis carbon bookkeeping
$$ \text{C}_n\ \text{alkene} \xrightarrow{\ \mathrm{O_{3}};\ \mathrm{Zn}\ } \text{fragments with } \textstyle\sum C = n,\quad \text{one new C=O per former alkene carbon} $$
where $n$ = number of carbon atoms.
Join the two carbonyl carbons with C=C (and remove the O atoms) to reconstruct the alkene; a cyclic alkene gives one dicarbonyl fragment. Acidic KMnO₄ instead gives RCO₂H from RCH= and CO₂ from H₂C=.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
