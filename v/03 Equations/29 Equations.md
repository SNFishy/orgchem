---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 29
page: "eqns"
tags: ["oc/ch29", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 29"]]})
```

> [!tabs]
> [[29 Source Notes|Source]] [[29 Simple Notes|Simple]] [[29 Mechanisms|Mechanisms]] [[29 Flashcards|Flashcards]] [[29 Practice Questions|Questions]] [[29 Exam Paper|Paper]] [[29 Definitions|Defs]] **Eqns** [[28 Equations|◀ 28]] [[30 Equations|30 ▶]]

# 29 · Equations

> [!lede]
> Chapter 29: The Organic Chemistry of Metabolic Pathways

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Free-energy change and equilibrium constant
$$ \Delta G^{\circ\prime} = -RT\ln K^{\prime}_{\mathrm{eq}} $$
where $\Delta G^{\circ\prime}$ = standard free-energy change at pH 7 (J mol⁻¹), $R$ = 8.314 J K⁻¹ mol⁻¹, $T$ = temperature (K), $K'_{\mathrm{eq}}$ = equilibrium constant at pH 7 (no unit).
Use it to convert between a biochemical ΔG°′ and how far a step goes. Example: glucose + HOPO₃²⁻, ΔG°′ = +13.8 kJ mol⁻¹ at 310 K gives $K = e^{-13800/(8.314\times310)} = 4.7\times10^{-3}$ – essentially no reaction.

### Free-energy change under cellular (non-standard) conditions
$$ \Delta G = \Delta G^{\circ\prime} + RT\ln Q $$
where $\Delta G$ = actual free-energy change (J mol⁻¹), $Q$ = reaction quotient [products]/[reactants] using the cell's concentrations (no unit), other symbols as above.
Use it to explain why steps with ΔG°′ ≈ 0 (e.g. glycolysis steps 8 and 9, aldolase) run in whichever direction the cell's concentrations push them.

### Coupled reactions: free energies add
$$ \Delta G^{\circ\prime}_{\mathrm{overall}} = \Delta G^{\circ\prime}_{1} + \Delta G^{\circ\prime}_{2} \qquad K_{\mathrm{overall}} = K_1K_2 $$
where $\Delta G^{\circ\prime}_1$, $\Delta G^{\circ\prime}_2$ = free-energy changes of the two reactions sharing a common intermediate (kJ mol⁻¹), $K$ = equilibrium constants (no unit).
Use it whenever ATP "drives" a step. Example: glucose + HOPO₃²⁻ (+13.8) plus ATP + H₂O → ADP + HOPO₃²⁻ (−30.5) gives glucose + ATP → glucose 6-phosphate + ADP, ΔG°′ = **−16.7 kJ mol⁻¹**.

### ATP hydrolysis
$$ \mathrm{ATP} + \mathrm{H_{2}O} \longrightarrow \mathrm{ADP} + \mathrm{HOPO_{3}^{2-}} + \mathrm{H^{+}}\qquad \Delta G^{\circ\prime} = -30.5\ \mathrm{kJ\,mol^{-1}} $$
where ATP/ADP = adenosine tri-/diphosphate, HOPO₃²⁻ = hydrogen phosphate (Pᵢ).
The reference value used to judge whether ATP can drive a phosphorylation (any step needing less than ~+30 kJ mol⁻¹).

### β-Oxidation of a saturated, even-numbered fatty acid
$$ n_{\text{acetyl CoA}} = \frac{n_C}{2} \qquad n_{\text{passages}} = \frac{n_C}{2} - 1 $$
where $n_C$ = number of carbon atoms in the fatty acid (even), $n_{\text{acetyl CoA}}$ = acetyl CoA molecules formed, $n_{\text{passages}}$ = turns of the β-oxidation spiral.
Use it for "how many acetyl CoA / passages" questions. Example: palmitic acid (C₁₆) → 8 acetyl CoA in 7 passages; myristic acid (C₁₄) → 7 in 6. An odd-chain acid gives $(n_C-3)/2$ acetyl CoA + 1 propionyl CoA.

### Each β-oxidation passage
$$ \mathrm{C}_{n}\text{-acyl CoA} + \mathrm{FAD} + \mathrm{NAD^{+}} + \mathrm{H_{2}O} + \mathrm{HSCoA} \longrightarrow \mathrm{C}_{n-2}\text{-acyl CoA} + \mathrm{CH_{3}COSCoA} + \mathrm{FADH_{2}} + \mathrm{NADH} + \mathrm{H^{+}} $$
where $n$ = number of carbons in the acyl chain.
Use it to count reduced coenzymes: palmitoyl CoA (7 passages) gives 7 FADH₂ + 7 NADH.

### Glycolysis (overall)
$$ \text{glucose} + 2\,\mathrm{NAD^{+}} + 2\,\mathrm{ADP} + 2\,\mathrm{P_{i}} \longrightarrow 2\,\text{pyruvate} + 2\,\mathrm{NADH} + 2\,\mathrm{H^{+}} + 2\,\mathrm{ATP} + 2\,\mathrm{H_{2}O} $$
where Pᵢ = HOPO₃²⁻.
Net 2 ATP per glucose (2 used in steps 1 and 3, 4 made in steps 7 and 10). With pyruvate dehydrogenase, 1 glucose → 2 acetyl CoA + 2 CO₂.

### Citric acid cycle (overall)
$$ \text{acetyl CoA} + 3\,\mathrm{NAD^{+}} + \mathrm{FAD} + \mathrm{GDP} + \mathrm{P_{i}} + 2\,\mathrm{H_{2}O} \longrightarrow 2\,\mathrm{CO_{2}} + \mathrm{HSCoA} + 3\,\mathrm{NADH} + 2\,\mathrm{H^{+}} + \mathrm{FADH_{2}} + \mathrm{GTP} $$
Use it to count CO₂ and reduced coenzymes per acetyl group (2 C in → 2 CO₂ out).

### Gluconeogenesis (overall)
$$ 2\,\text{pyruvate} + 4\,\mathrm{ATP} + 2\,\mathrm{GTP} + 2\,\mathrm{NADH} + 2\,\mathrm{H^{+}} + 4\,\mathrm{H_{2}O} \longrightarrow \text{glucose} + 4\,\mathrm{ADP} + 2\,\mathrm{GDP} + 6\,\mathrm{P_{i}} + 2\,\mathrm{NAD^{+}} $$
Making glucose costs 6 "high-energy" phosphates, whereas glycolysis yields only 2 – the difference is why both directions are favourable.

### Mass of product from moles (yield-type metabolic calculations)
$$ m = n \times M \qquad n = \frac{m}{M} $$
where $m$ = mass (g), $n$ = amount (mol), $M$ = molar mass (g mol⁻¹).
Example: 100.0 g glucose ($M$ = 180.2) = 0.555 mol → 1.110 mol acetyl CoA × 809.6 g mol⁻¹ = **899 g** acetyl CoA.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
