---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 22
page: "eqns"
tags: ["oc/ch22", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 22"]]})
```

> [!tabs]
> [[22 Source Notes|Source]] [[22 Simple Notes|Simple]] [[22 Mechanisms|Mechanisms]] [[22 Flashcards|Flashcards]] [[22 Practice Questions|Questions]] [[22 Exam Paper|Paper]] [[22 Definitions|Defs]] **Eqns** [[21 Equations|◀ 21]] [[23 Equations|23 ▶]]

# 22 · Equations

> [!lede]
> Chapter 22: Carbonyl Alpha-Substitution Reactions

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Rate law for acid-catalysed α-halogenation
$$ \text{rate} = k\,[\text{ketone}]\,[\mathrm{H^{+}}] $$
where rate in mol dm⁻³ s⁻¹; $k$ = rate constant (dm³ mol⁻¹ s⁻¹); concentrations in mol dm⁻³. No $[\mathrm{X_{2}}]$ term (zero order in halogen).
Use it to argue that enol formation is the rate-determining step. Doubling [Br₂] leaves the rate unchanged; doubling [H⁺] doubles it. Chlorination, bromination, iodination and D-exchange of one ketone all have the same $k$.

### Acid dissociation constant and pKa
$$ K_a = \frac{[\mathrm{H_{3}O^{+}}][\mathrm{A^{-}}]}{[\mathrm{HA}]}, \qquad \mathrm{p}K_a = -\log_{10} K_a $$
where $K_a$ in mol dm⁻³; p$K_a$ dimensionless.
Use to compare α-H acidity: propanone p$K_a$ 19.3 → $K_a = 5\times10^{-20}$; pentane-2,4-dione p$K_a$ 9 → $K_a = 1\times10^{-9}$.

### Relative acidity from a pKa difference
$$ \frac{K_a(1)}{K_a(2)} = 10^{\,\mathrm{p}K_a(2)-\mathrm{p}K_a(1)} $$
where p$K_a$(1), p$K_a$(2) are those of the two acids (dimensionless).
Propanone (19.3) vs ethane (≈ 60): ratio = $10^{40.7}$ ≈ $10^{40}$ – the "factor of 10⁴⁰" in the text.

### Equilibrium constant for deprotonation by a base
$$ \mathrm{HA} + \mathrm{B^{-}} \rightleftharpoons \mathrm{A^{-}} + \mathrm{HB}, \qquad K = \frac{K_a(\mathrm{HA})}{K_a(\mathrm{HB})} = 10^{\,\mathrm{p}K_a(\mathrm{HB})-\mathrm{p}K_a(\mathrm{HA})} $$
where HA = carbonyl compound, HB = conjugate acid of the base; $K$ dimensionless.
Use to decide whether a base forms an enolate completely. Propanone + LDA: $K = 10^{36-19.3} = 10^{16.7}$ (complete). Propanone + ethoxide: $K = 10^{16-19.3} = 5\times10^{-4}$ (only a trace). Diethyl malonate + ethoxide: $K = 10^{16-13} = 10^{3}$ (essentially complete).

### Tautomeric equilibrium constant and ΔG°
$$ K_T = \frac{[\text{enol}]}{[\text{keto}]}, \qquad \Delta G^\circ = -RT\ln K_T $$
where $R$ = 8.314 J K⁻¹ mol⁻¹, $T$ in K, $\Delta G^\circ$ in J mol⁻¹.
Cyclohexanone (0.0001% enol): $K_T = 1\times10^{-6}$, $\Delta G^\circ = -8.314\times298\times\ln(10^{-6}) = +34$ kJ mol⁻¹. Pentane-2,4-dione (76% enol): $K_T = 76/24 = 3.2$, $\Delta G^\circ = -2.9$ kJ mol⁻¹.

### Carbon count in malonic and acetoacetic ester syntheses
$$ \mathrm{RX} \rightarrow \mathrm{RCH_{2}CO_{2}H}\ (n_C = n_R + 2) \qquad \mathrm{RX} \rightarrow \mathrm{RCH_{2}COCH_{3}}\ (n_C = n_R + 3) $$
where $n_R$ = number of carbons in the alkyl group from the halide (two alkylations: add both R groups).
Heptanoic acid (7 C) needs a C₅ halide (1-bromopentane); pentan-2-one (5 C) needs a C₂ halide (bromoethane).

### Haloform reaction stoichiometry
$$ \mathrm{RCOCH_{3}} + 3\,\mathrm{X_{2}} + 4\,\mathrm{OH^{-}} \rightarrow \mathrm{RCO_{2}^{-}} + \mathrm{CHX_{3}} + 3\,\mathrm{X^{-}} + 3\,\mathrm{H_{2}O} $$
where X = Cl, Br or I.
Use for mole/mass calculations: 1.00 g propanone (0.0172 mol) gives at most 0.0172 mol CHI₃ = 6.78 g (M = 393.7 g mol⁻¹), needing 0.0517 mol I₂.

### Mass increase on deuterium exchange
$$ M(\text{deuterated}) = M(\text{original}) + n\,(m_\mathrm{D} - m_\mathrm{H}) \approx M + n $$
where $n$ = number of exchangeable (acidic) H atoms; $m_\mathrm{D} - m_\mathrm{H}$ = 1.006 g mol⁻¹.
Cyclohexanone (M = 98) + NaOD/D₂O → M = 102, so $n$ = 4 α hydrogens.

### Atom economy
$$ \text{atom economy} = \frac{M_r(\text{desired product})}{\sum M_r(\text{all reactants})}\times 100\% $$
where $M_r$ = relative formula mass (no units).
CH₃COCH₃ + Br₂ → CH₃COCH₂Br + HBr: 137.0 / (58.1 + 159.8) × 100 = 62.9%.

### Enantiomeric excess after (partial) racemisation
$$ \%\,ee = \frac{[\alpha]_{\text{observed}}}{[\alpha]_{\text{pure enantiomer}}}\times 100 $$
where $[\alpha]$ = specific rotation (° dm⁻¹ g⁻¹ cm³).
Enolisation at an α stereocentre (e.g. (R)-2-methylcyclohexanone with acid or base) drives ee towards 0% (racemic mixture, $[\alpha]_{obs}=0$).

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
