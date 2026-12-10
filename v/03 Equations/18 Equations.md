---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 18
page: "eqns"
tags: ["oc/ch18", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 18"]]})
```

> [!tabs]
> [[18 Source Notes|Source]] [[18 Simple Notes|Simple]] [[18 Mechanisms|Mechanisms]] [[18 Flashcards|Flashcards]] [[18 Practice Questions|Questions]] [[18 Exam Paper|Paper]] [[18 Definitions|Defs]] **Eqns** [[17 Equations|◀ 17]] [[19 Equations|19 ▶]]

# 18 · Equations

> [!lede]
> Chapter 18: Ethers and Epoxides; Thiols and Sulfides

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Degree of unsaturation (rings + π bonds)
$$ \text{DoU} = \frac{2C + 2 + N - H - X}{2} $$
where $C$, $H$, $N$, $X$ = numbers of carbon, hydrogen, nitrogen and halogen atoms (dimensionless; O and S are ignored).
Use it first in every "unknown ether/epoxide" problem: an ether or epoxide oxygen adds nothing, but the ring of a cyclic ether counts 1. Example: C₄H₈O (Problem 18-18) → (10 − 8)/2 = **1**, so one ring (oxolane or an epoxide) or one C=C.

### Acid dissociation constant and pKa (thiols vs alcohols)
$$ K_a = \frac{[\mathrm{RS^{-}}][\mathrm{H_{3}O^{+}}]}{[\mathrm{RSH}]}, \qquad \mathrm{p}K_a = -\log_{10} K_a $$
where $K_a$ = acid dissociation constant (mol dm⁻³), concentrations in mol dm⁻³.
Use it to compare acid strengths: CH₃SH (pKa 10.3) vs CH₃OH (pKa 15.5) → ratio of $K_a$ = 10^(15.5 − 10.3) = 10^5.2 ≈ **1.6 × 10⁵**, so thiols are deprotonated by NaOH and alcohols are not (Data Book T6.5).

### Position of an acid–base equilibrium
$$ \log_{10} K_{\text{eq}} = \mathrm{p}K_a(\text{acid on the right}) - \mathrm{p}K_a(\text{acid on the left}) $$
where $K_{\text{eq}}$ = equilibrium constant for HA + B⁻ ⇌ A⁻ + HB (dimensionless).
Use it to choose a base for making alkoxides or thiolates. RSH (10.3) + HO⁻ ⇌ RS⁻ + H₂O (15.7): log K = 15.7 − 10.3 = 5.4, so the thiolate forms completely. ROH (16) + HO⁻: log K ≈ −0.3, which is why NaH (H₂, pKa about 35) is used for alcohols.

### pH of a weak acid solution
$$ [\mathrm{H^{+}}] = \sqrt{K_a \times c}, \qquad \mathrm{pH} = -\log_{10}[\mathrm{H^{+}}] $$
where $c$ = concentration of the weak acid (mol dm⁻³) and $K_a$ in mol dm⁻³.
Use it for thiol or phenol solutions. Example: 0.10 mol dm⁻³ CH₃SH, $K_a$ = 5.0 × 10⁻¹¹ → [H⁺] = 2.2 × 10⁻⁶ → pH = **5.65**.

### Statistical product ratio from mixed-alcohol dehydration
$$ \text{ROR} : \text{ROR}' : \text{R}'\text{OR}' = p^2 : 2pq : q^2 $$
where $p$, $q$ = mole fractions of the two alcohols (dimensionless, $p + q = 1$), assuming equal reactivity.
Use it to explain why acid dehydration only makes symmetrical ethers. Example: ethanol + propan-1-ol 1 : 1 → diethyl : ethyl propyl : dipropyl ether = **1 : 2 : 1** (Problem 18-2).

### Crown ether naming
$$ x\text{-crown-}y, \qquad x = 3y \ \text{for } (\mathrm{CH_{2}CH_{2}O})_y $$
where $x$ = total number of ring atoms and $y$ = number of oxygen atoms.
Use it to name or draw a crown ether. Example: (CH₂CH₂O)₆ has 18 ring atoms → **18-crown-6** (binds K⁺); 15-crown-5 binds Na⁺; 12-crown-4 binds Li⁺.

### Binding selectivity from free energy
$$ \Delta G^\circ = -RT\ln K, \qquad \Delta\Delta G^\circ = -RT\ln\frac{K_1}{K_2} $$
where $R$ = 8.314 J K⁻¹ mol⁻¹, $T$ = temperature (K), and $K$ = binding constant (dm³ mol⁻¹).
Use it to turn an ion selectivity into an energy. Valinomycin binds K⁺ 10⁴ times better than Na⁺ → ΔΔG° = −8.314 × 310 × ln 10⁴ = **−23.7 kJ mol⁻¹** at 310 K.

### Zeisel methoxyl determination
$$ n(\mathrm{OCH_{3}}) = n(\mathrm{AgI}) = \frac{m(\mathrm{AgI})}{M(\mathrm{AgI})}, \qquad \text{number of OCH}_3 = \frac{n(\mathrm{AgI})}{m_{\text{sample}}/M_{\text{sample}}} $$
where $m$ = mass (g), $M$ = molar mass (g mol⁻¹; AgI = 234.8).
Each OCH₃ gives one CH₃I (HI cleavage), which gives one AgI. Example (Problem 18-62): 1.60 g AgI / 234.8 = 6.81 × 10⁻³ mol; vanillin 1.06 g / 152 = 6.97 × 10⁻³ mol → ratio 0.98 → **one** OCH₃.

### Percentage yield
$$ \%\ \text{yield} = \frac{n(\text{product obtained})}{n(\text{product theoretical})} \times 100 $$
where $n$ = amount (mol).
Example: 3.60 g glucose (0.0200 mol) → if 4.25 g of the pentamethyl ether (M = 250) forms, n = 0.0170 mol → **85.0%** (the book's figure for the Ag₂O/CH₃I methylation).

### Atom economy
$$ \text{atom economy} = \frac{M(\text{desired product})}{\sum M(\text{all products})} \times 100 $$
where $M$ = molar mass (g mol⁻¹) taken from the balanced equation.
Use it to compare epoxide routes. Ethene + ½O₂ → oxirane (Ag catalyst) has **100%** atom economy. The chlorohydrin route (C₂H₄ + Cl₂ + Ca(OH)₂ → C₂H₄O + CaCl₂ + H₂O) has 44/(44 + 111 + 18) = **25.4%**.

### Ether IR and NMR ranges
$$ \tilde\nu(\text{C–O}) = 1050\text{–}1150\ \mathrm{cm^{-1}};\quad \delta_H(\text{H–C–O}) = 3.4\text{–}4.5;\quad \delta_H(\text{epoxide}) = 2.5\text{–}3.5;\quad \delta_C(\text{C–O}) = 50\text{–}80 $$
where $\tilde\nu$ = wavenumber (cm⁻¹) and δ = chemical shift (ppm, relative to TMS).
Use them to spot an ether when there is no O–H (3200–3550 cm⁻¹) and no C=O (about 1700 cm⁻¹). Aryl alkyl ethers show two C–O bands (about 1050 and 1250 cm⁻¹). Data Book T3.3 and T3.4.

### n + 1 splitting rule
$$ \text{multiplicity} = n + 1 $$
where $n$ = number of equivalent H on neighbouring carbons (dimensionless).
Example: dipropyl ether, CH₃CH₂CH₂O–: OCH₂ at δ 3.4 is a triplet (2 neighbours), the middle CH₂ is a sextet (5), and CH₃ is a triplet (2).

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
