---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 9
page: "eqns"
tags: ["oc/ch09", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 9"]]})
```

> [!tabs]
> [[09 Source Notes|Source]] [[09 Simple Notes|Simple]] [[09 Mechanisms|Mechanisms]] [[09 Flashcards|Flashcards]] [[09 Practice Questions|Questions]] [[09 Exam Paper|Paper]] [[09 Definitions|Defs]] **Eqns** [[08 Equations|◀ 8]] [[10 Equations|10 ▶]]

# 9 · Equations

> [!lede]
> Chapter 9: Alkynes: An Introduction to Organic Synthesis

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Degree of unsaturation (double-bond equivalents)
$$ \text{DoU} = \frac{2C + 2 + N - H - X}{2} $$
where $C$, $H$, $N$, $X$ = numbers of carbon, hydrogen, nitrogen and halogen atoms in the molecular formula (dimensionless counts; O and S are ignored). Each ring or C=C counts 1, each C≡C counts 2.
Use it first on any "unknown hydrocarbon" problem. Example: $\mathrm{C_{6}H_{10}}$ → $(12+2-10)/2 = 2$, e.g. one C≡C (hex-1-yne) or two C=C or a ring + C=C.

### Hydrogen uptake on hydrogenation
$$ n(\mathrm{H_{2}})_{\text{Pd/C}} = 2\,n(\mathrm{C{\equiv}C}) + n(\mathrm{C{=}C}) \qquad n(\mathrm{H_{2}})_{\text{Lindlar}} = n(\mathrm{C{\equiv}C}) $$
where $n$ = moles (or equivalents) per mole of compound; rings take up no $\mathrm{H_{2}}$, so $\text{rings} = \text{DoU} - n(\mathrm{H_{2}})_{\text{Pd/C}}$.
Use with DoU to count triple bonds, double bonds and rings. Example: $\mathrm{C_{8}H_{10}}$ (DoU 4) takes 1 H₂ (Lindlar) and 3 H₂ (Pd) → 1 C≡C, 1 C=C, 1 ring.

### Acid dissociation constant and pKa
$$ K_a = \frac{[\mathrm{H_{3}O^{+}}][\mathrm{A^{-}}]}{[\mathrm{HA}]} \qquad \mathrm{p}K_a = -\log_{10} K_a $$
where $K_a$ in mol dm⁻³; concentrations in mol dm⁻³; p$K_a$ dimensionless.
Lower p$K_a$ = stronger acid. Ethyne p$K_a$ = 25 → $K_a = 10^{-25}$ mol dm⁻³; ethene 44; methane ≈ 60; NH₃ 35 (Data Book T6.5 for aqueous acids).

### Equilibrium constant of a proton transfer from pKa values
$$ K_{eq} = 10^{\,\mathrm{p}K_a(\text{acid formed}) - \mathrm{p}K_a(\text{acid used up})} $$
where both p$K_a$ values are dimensionless; $K_{eq}$ is dimensionless.
A base deprotonates an acid effectively if its conjugate acid has the higher p$K_a$. Example: $\mathrm{HC{\equiv}CH + NH_{2}^{-} \rightleftharpoons HC{\equiv}C^{-} + NH_{3}}$: $K = 10^{35-25} = 10^{10}$ (complete). With HO⁻: $K = 10^{15.7-25} \approx 5\times10^{-10}$ (no reaction).

### Gibbs energy and equilibrium
$$ \Delta G^\circ = -RT \ln K $$
where $\Delta G^\circ$ in J mol⁻¹, $R = 8.314$ J K⁻¹ mol⁻¹, $T$ in K, $K$ dimensionless.
Converts the keto–enol or acid–base equilibrium position into energy. Example: $K = 10^{10}$ at 298 K → $\Delta G^\circ = -8.314 \times 298 \times \ln 10^{10} = -57$ kJ mol⁻¹.

### Percentage s character of a hybrid orbital
$$ \%\,s = \frac{1}{1 + n} \times 100\% \quad \text{for an } sp^n \text{ orbital} $$
where $n$ = 1, 2 or 3 (dimensionless).
sp = 50%, sp² = 33%, sp³ = 25%: more s character → lone pair nearer the nucleus → more stable anion → more acidic C–H (alkyne > alkene > alkane).

### Enthalpy change from mean bond enthalpies
$$ \Delta_r H = \sum E(\text{bonds broken}) - \sum E(\text{bonds formed}) $$
where $E$ = mean bond enthalpy in kJ mol⁻¹ (Data Book T4.6: C≡C 838, C=C 612, C–C 347, C–H 413, H–H 436, Br–Br 193, C–Br 290, H–Br 366).
Example: $\mathrm{HC{\equiv}CH + H_{2} \rightarrow H_{2}C{=}CH_{2}}$: $(838 + 436) - (612 + 2\times413) = -164$ kJ mol⁻¹; the second step $\mathrm{C_{2}H_{4} + H_{2} \rightarrow C_{2}H_{6}}$: $(612+436)-(347+826) = -125$ kJ mol⁻¹ — the first step is more exothermic, as the book states.

### Percentage yield and overall yield of a multistep synthesis
$$ \%\,\text{yield} = \frac{n(\text{product obtained})}{n(\text{product theoretical})}\times 100\% \qquad \text{overall yield} = Y_1 \times Y_2 \times \dots \times Y_k $$
where $n$ in mol; $Y_i$ = fractional yield of step $i$.
Why short routes matter: four steps of 80% each give $0.8^4 = 41\%$ overall.

### Atom economy
$$ \text{atom economy} = \frac{M_r(\text{desired product})}{\sum M_r(\text{all reactants})} \times 100\% $$
where $M_r$ = relative formula masses (dimensionless), using the balanced equation.
Example: $\mathrm{C_{6}H_{5}CHBrCHBrC_{6}H_{5} + 2KOH \rightarrow C_{6}H_{5}C{\equiv}CC_{6}H_{5} + 2KBr + 2H_{2}O}$: $178.2 / (340.0 + 2\times56.1) \times 100 = 39.4\%$.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
