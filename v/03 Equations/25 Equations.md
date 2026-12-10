---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 25
page: "eqns"
tags: ["oc/ch25", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 25"]]})
```

> [!tabs]
> [[25 Source Notes|Source]] [[25 Simple Notes|Simple]] [[25 Mechanisms|Mechanisms]] [[25 Flashcards|Flashcards]] [[25 Practice Questions|Questions]] [[25 Exam Paper|Paper]] [[25 Definitions|Defs]] **Eqns** [[24 Equations|◀ 24]] [[26 Equations|26 ▶]]

# 25 · Equations

> [!lede]
> Chapter 25: Biomolecules: Carbohydrates

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Number of stereoisomers
$$ N_{\text{stereoisomers}} = 2^{n} \qquad N_{\text{D}} = N_{\text{L}} = 2^{n-1} $$
where $n$ = number of chirality centres (no units); $N_{\text{D}}$, $N_{\text{L}}$ = numbers of D and L sugars.
Use for open-chain sugars without internal symmetry (meso forms reduce the count). An aldose with $c$ carbons has $n = c-2$ centres; a 2-ketose has $n = c-3$. Example: aldoheptose, $n = 5$ → 32 stereoisomers, 16 D + 16 L.

### Photosynthesis (overall)
$$ 6\,\mathrm{CO_{2}} + 6\,\mathrm{H_{2}O} \xrightarrow{h\nu} \mathrm{C_{6}H_{12}O_{6}} + 6\,\mathrm{O_{2}} $$
where the amounts are in mol; molar masses CO₂ 44.0, H₂O 18.0, C₆H₁₂O₆ 180.0, O₂ 32.0 g mol⁻¹.
Use for mole/mass calculations on glucose formation or combustion (the reverse reaction). Example: 1.00 kg glucose (5.55 mol) needs 33.3 mol = 1.47 kg CO₂.

### Specific rotation
$$ [\alpha]_\mathrm{D} = \frac{\alpha}{l\,c} $$
where $\alpha$ = observed rotation (degrees), $l$ = path length (dm), $c$ = concentration (g cm⁻³); [α]D is quoted without units (formally deg dm⁻¹ cm³ g⁻¹), at the sodium D line (589 nm).
Use to compare sugar samples. Example: 0.100 g cm⁻³ α-D-glucose in a 1.00 dm tube: α = 112.2 × 1.00 × 0.100 = +11.2°.

### Specific rotation of an equilibrium mixture of anomers
$$ [\alpha]_\text{mix} = x_\alpha[\alpha]_\alpha + (1-x_\alpha)[\alpha]_\beta \quad\Rightarrow\quad x_\alpha = \frac{[\alpha]_\text{mix}-[\alpha]_\beta}{[\alpha]_\alpha-[\alpha]_\beta} $$
where $x_\alpha$ = mole fraction of the α anomer (no units, ×100 for %); [α] values are specific rotations.
Use for mutarotation (ignores the tiny open-chain fraction). Glucose: $x_\alpha = (52.6-18.7)/(112.2-18.7) = 0.363$ → 36% α, 64% β (book: 37 : 63).

### Equilibrium constant and free energy of anomerisation
$$ K = \frac{[\beta]}{[\alpha]} \qquad \Delta G^\circ = -RT\ln K $$
where $K$ is dimensionless, $R$ = 8.314 J K⁻¹ mol⁻¹, $T$ in K, $\Delta G^\circ$ in J mol⁻¹.
Use to turn an anomer ratio into an energy difference. Glucose at 298 K: $K = 63/37 = 1.70$ → $\Delta G^\circ = -1.3$ kJ mol⁻¹ (β favoured).

### Rotation of invert sugar
$$ [\alpha]_\text{invert} = \tfrac12\left([\alpha]_\text{glucose,eq} + [\alpha]_\text{fructose,eq}\right) $$
where the specific rotations are those of the equilibrium (mutarotated) monosaccharides, for an equimolar (1 : 1) mixture by mass.
Use for sucrose hydrolysis: ½(+52.7 + (−92)) ≈ −20, close to the observed −22.0 – the sign "inverts" from +66.5.

### Glycoside condensation and polysaccharide molar mass
$$ n\,\mathrm{C_{6}H_{12}O_{6}} \rightarrow \mathrm{H{-}(C_{6}H_{10}O_{5})_{n}{-}OH} + (n-1)\,\mathrm{H_{2}O} \qquad M \approx 162\,n + 18 $$
where $n$ = number of glucose units (degree of polymerisation); $M$ in g mol⁻¹; 162 = mass of one C₆H₁₀O₅ residue.
Use to estimate chain length or water released. Example: cellulose of $M = 1.62\times10^{6}$ g mol⁻¹ has $n \approx 10\,000$ glucose units; disaccharides (n = 2) have M = 342 g mol⁻¹ (C₁₂H₂₂O₁₁).

### Methylation analysis count
$$ \text{free OH groups in a glycoside unit} = \text{number of O–CH}_3 \text{ groups after } \mathrm{CH_{3}I/Ag_{2}O} \text{ then hydrolysis} $$
where the counts are per monosaccharide unit (no units).
Use to locate glycoside links: a non-methylated –OH after hydrolysis marks a link (or ring) position. Gentiobiose → 2,3,4,6-tetra-O-methyl- + 2,3,4-tri-O-methylglucose, so the link is 1→6.

### Percentage yield and atom economy
$$ \%\ \text{yield} = \frac{n_\text{actual}}{n_\text{theoretical}}\times100 \qquad \text{atom economy} = \frac{M_\text{desired product}}{\sum M_\text{all products}}\times100 $$
where $n$ in mol, $M$ in g mol⁻¹.
Use for sugar derivatisations. Example: α-D-glucopyranose (180.2) + 5 CH₃I → pentamethyl ether (250.3) – 85% yield means 0.85 mol per mol of glucose.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
