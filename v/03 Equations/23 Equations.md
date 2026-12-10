---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 23
page: "eqns"
tags: ["oc/ch23", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 23"]]})
```

> [!tabs]
> [[23 Source Notes|Source]] [[23 Simple Notes|Simple]] [[23 Mechanisms|Mechanisms]] [[23 Flashcards|Flashcards]] [[23 Practice Questions|Questions]] [[23 Exam Paper|Paper]] [[23 Definitions|Defs]] **Eqns** [[22 Equations|◀ 22]] [[24 Equations|24 ▶]]

# 23 · Equations

> [!lede]
> Chapter 23: Carbonyl Condensation Reactions

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### pKa and Ka of an α hydrogen
$$ \mathrm{p}K_a = -\log_{10}K_a \qquad K_a = \frac{[\text{enolate}][\mathrm{H_{3}O^{+}}]}{[\text{carbonyl compound}]} $$
where $K_a$ in mol dm⁻³; p$K_a$ dimensionless.
Use it to rank donors: ethyl ethanoate ≈ 25, propanone ≈ 19, ethanal ≈ 17, ethyl acetoacetate ≈ 11, pentane-2,4-dione ≈ 9, diethyl malonate ≈ 13. A lower p$K_a$ means more enolate at equilibrium.

### Equilibrium constant for deprotonation by a base
$$ K_{eq} = \frac{K_a(\text{carbonyl})}{K_a(\text{conjugate acid of base})} = 10^{\,\mathrm{p}K_a(\mathrm{HB}) - \mathrm{p}K_a(\text{carbonyl})} $$
where p$K_a$(HB) is that of the base's conjugate acid (EtOH ≈ 16, H₂O 15.7, diisopropylamine ≈ 36); $K_{eq}$ dimensionless.
Use it to decide whether a base gives a little enolate (condensation) or all enolate (α-alkylation). Example: EtO⁻ + ethyl ethanoate: $10^{16-25} = 10^{-9}$ (tiny amount – fine for Claisen); EtO⁻ + ethyl acetoacetate: $10^{16-11} = 10^{5}$ (complete – drives the Claisen); LDA + propanone: $10^{36-19}=10^{17}$ (complete).

### Standard free energy and equilibrium constant
$$ \Delta G^\circ = -RT\ln K $$
where $\Delta G^\circ$ in J mol⁻¹, $R$ = 8.314 J K⁻¹ mol⁻¹, $T$ in K, $K$ dimensionless.
Use it for the reversible aldol and Claisen equilibria. Example: an aldol with $K = 0.020$ at 298 K has $\Delta G^\circ = -8.314\times298\times\ln 0.020 = +9.7$ kJ mol⁻¹ (unfavourable – typical of ketones, so dehydration or deprotonation is needed to pull it over).

### Mass relationship for an aldol condensation
$$ M_r(\text{enone}) = M_r(\text{donor}) + M_r(\text{acceptor}) - M_r(\mathrm{H_{2}O}) $$
where $M_r$ = relative molecular mass (no units); $M_r(\mathrm{H_{2}O}) = 18.0$.
Use it to check a product formula. Example: 2 × butanal (72.0) − 18.0 = 126.0 = 2-ethylhex-2-enal, C₈H₁₄O. The aldol *addition* product has $M_r$ = sum of the reactants (144.0).

### Mass relationship for a Claisen condensation
$$ M_r(\beta\text{-keto ester}) = M_r(\text{ester 1}) + M_r(\text{ester 2}) - M_r(\mathrm{R'OH}) $$
where R′OH is the alcohol expelled (EtOH, $M_r$ 46.0).
Example: 2 × ethyl ethanoate (88.0) − 46.0 = 130.0 = ethyl 3-oxobutanoate, C₆H₁₀O₃.

### Atom economy
$$ \text{atom economy} = \frac{M_r(\text{desired product})}{\sum M_r(\text{all reactants})}\times 100\% $$
where $M_r$ values are taken with their stoichiometric coefficients.
Condensations lose only small molecules, so their atom economy is high: 2 CH₃CHO → CH₃CH=CHCHO + H₂O: $70.0/88.0\times100 = 79.5\%$.

### Percentage yield
$$ \%\ \text{yield} = \frac{n(\text{product obtained})}{n(\text{theoretical})}\times 100\% $$
where $n$ in mol (or use masses scaled by $M_r$); remember the stoichiometry (two moles of the self-condensing reactant give one mole of product).
Example: 10.0 g cyclohexanone (0.102 mol) gives at most 0.0510 mol cyclohexylidenecyclohexanone ($M_r$ 178.3, 9.09 g); 8.36 g obtained → 92.0%.

### Ring-size rules for intramolecular condensations
$$ \text{aldol: } 1,n\text{-diketone} \rightarrow (n+1)\text{-membered ring} \qquad \text{Dieckmann: } 1,n\text{-diester} \rightarrow (n-1)\text{-membered ring} $$
where $n$ = locant of the second carbonyl carbon when the first is carbon 1 (aldol numbering starts at the carbonyl carbon; for diesters both carbonyl carbons are chain ends).
Use it to predict ring size: hexane-2,5-dione (a 1,4-diketone) → 5-membered ring; heptane-2,6-dione (1,5) → 6-membered; diethyl hexanedioate (1,6-diester) → 5-membered; diethyl heptanedioate (1,7) → 6-membered. Rings of 5 or 6 are strongly preferred.

### Degree of unsaturation
$$ \text{DoU} = \frac{2C + 2 + N - H - X}{2} $$
where C, H, N, X = numbers of carbon, hydrogen, nitrogen and halogen atoms (O ignored).
Each aldol condensation adds one C=C (one degree), each ring closure one more. Example: 3-methylcyclopent-2-enone C₆H₈O: (12 + 2 − 8)/2 = 3 (ring + C=C + C=O).

### Henderson–Hasselbalch (fraction of donor as enolate)
$$ \mathrm{pH} = \mathrm{p}K_a + \log_{10}\frac{[\text{enolate}]}{[\text{carbonyl}]} $$
where concentrations in mol dm⁻³.
Useful for biological condensations at pH 7.4: a thioester α-H (p$K_a$ ≈ 21) is essentially un-ionised (ratio $10^{-13.6}$), which is why enzymes use acid/base catalysis, enamines or decarboxylation (malonyl ACP) to make the nucleophile.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
