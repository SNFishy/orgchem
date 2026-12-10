---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 27
page: "eqns"
tags: ["oc/ch27", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 27"]]})
```

> [!tabs]
> [[27 Source Notes|Source]] [[27 Simple Notes|Simple]] [[27 Mechanisms|Mechanisms]] [[27 Flashcards|Flashcards]] [[27 Practice Questions|Questions]] [[27 Exam Paper|Paper]] [[27 Definitions|Defs]] **Eqns** [[26 Equations|◀ 26]] [[28 Equations|28 ▶]]

# 27 · Equations

> [!lede]
> Chapter 27: Biomolecules: Lipids

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Saponification stoichiometry
$$ \text{triacylglycerol} + 3\,\mathrm{NaOH} \rightarrow \text{glycerol} + 3\,\mathrm{RCO_{2}Na} \qquad n(\mathrm{NaOH}) = 3\,n(\text{fat}) = \frac{3\,m(\text{fat})}{M(\text{fat})} $$
where $n$ = amount (mol), $m$ = mass (g), $M$ = molar mass (g mol⁻¹).
Use it for any "how much alkali / how much soap" calculation. Example: 10.0 g glyceryl tristearate ($M$ = 891.5) → $n$ = 0.01122 mol → 0.03365 mol NaOH = 1.35 g NaOH, and 0.03365 mol sodium stearate ($M$ = 306.5) = 10.3 g soap (theoretical).

### Saponification value
$$ \text{SV} = \frac{3 \times 56.1 \times 1000}{M_{\text{fat}}} $$
where SV = saponification value (mg KOH per g of fat), 56.1 = $M$(KOH) in g mol⁻¹, $M_{\text{fat}}$ = mean molar mass of the triacylglycerol (g mol⁻¹).
A small SV means long chains (large $M$). Example: tristearin, $M$ = 891.5 → SV = 189 mg g⁻¹; tributyrin (C4 chains, $M$ = 302) → SV = 557 mg g⁻¹.

### Iodine value (measure of unsaturation)
$$ \text{IV} = \frac{n_{\mathrm{C=C}} \times 253.8 \times 100}{M_{\text{fat}}} $$
where IV = iodine value (g I₂ absorbed per 100 g of fat), $n_{\mathrm{C=C}}$ = number of C=C per molecule, 253.8 = $M$(I₂) in g mol⁻¹, $M_{\text{fat}}$ in g mol⁻¹.
Each C=C adds one I₂ (or Br₂). Example: glyceryl trioleate ($M$ = 885.4, 3 C=C) → IV = 3 × 253.8 × 100 / 885.4 = 86; tristearin → 0. Oils have high IV, animal fats low IV.

### Degree of unsaturation (double-bond equivalents)
$$ \text{DoU} = \frac{2C + 2 + N - H - X}{2} $$
where $C, H, N, X$ = numbers of carbon, hydrogen, nitrogen and halogen atoms (O and S are ignored); DoU = rings + π bonds (no unit).
Use it to decode a lipid formula, then hydrogenation data to split rings from C=C. Example: cembrene C₂₀H₃₂: DoU = (42 − 32)/2 = 5; it takes up 4 H₂, so 4 C=C + 1 ring.

### Fatty-acid shorthand and the omega number
$$ \omega = N_{\mathrm{C}} - x_{\text{last}} $$
where $N_{\mathrm{C}}$ = total carbons in the chain (C1 = CO₂H carbon), $x_{\text{last}}$ = lower locant of the C=C nearest the CH₃ end; written C$N$:$d$ ($d$ = number of C=C).
Example: linolenic acid, C18:3 (Δ9,12,15) → ω = 18 − 15 = 3, an omega-3 acid; linoleic C18:2 (Δ9,12) → ω-6; EPA C20:5 (Δ5,8,11,14,17) → ω-3.

### Isoprene (terpenoid) rule
$$ N_{\mathrm{C}} = 5n $$
where $N_{\mathrm{C}}$ = carbons in the terpenoid skeleton, $n$ = number of C5 (isoprene / IPP) units.
$n$ = 2 monoterpenoid (C10, from GPP), 3 sesquiterpenoid (C15, FPP), 4 diterpenoid (C20, GGPP), 6 triterpenoid (C30, squalene), 8 tetraterpenoid (C40). Example: lanosterol C₃₀ → 6 units (two FPP joined tail-to-tail). Steroids lose carbons later (cholesterol C27).

### Maximum number of stereoisomers
$$ N_{\text{stereo}} \le 2^{n} $$
where $n$ = number of stereogenic units (chirality centres + stereogenic C=C bonds); fewer if meso forms exist or rings constrain the geometry.
Example: lanosterol has 7 chirality centres → up to 2⁷ = 128 stereoisomers, yet the cyclase makes only one.

### Conformational equilibrium (axial ⇌ equatorial)
$$ \Delta G^\circ = -RT\ln K, \qquad K = \frac{[\text{equatorial}]}{[\text{axial}]} $$
where $\Delta G^\circ$ = free-energy difference (J mol⁻¹, negative when equatorial is favoured), $R$ = 8.314 J K⁻¹ mol⁻¹, $T$ = temperature (K).
Explains why equatorial OH groups dominate (where the ring can flip) and are esterified faster. Example: CH₃ on cyclohexane, $\Delta G^\circ$ = −7.6 kJ mol⁻¹ → $K$ = e^{7600/(8.314×298)} ≈ 21 (95 % equatorial). In a steroid the rings cannot flip, so the ratio is fixed by the skeleton.

### Concentration conversion for blood lipids
$$ c\,(\mathrm{mmol\,dm^{-3}}) = \frac{c\,(\mathrm{mg\,dL^{-1}}) \times 10}{M} $$
where $c$ = concentration, $M$ = molar mass (g mol⁻¹); 1 dL = 0.1 dm³.
Example: cholesterol ($M$ = 386.7) at the 200 mg dL⁻¹ "desirable" limit = 2000/386.7 = 5.2 mmol dm⁻³ (the UK guideline is < 5 mmol dm⁻³).

### Percentage yield and atom economy
$$ \%\,\text{yield} = \frac{\text{actual amount of product}}{\text{theoretical amount}} \times 100, \qquad \text{atom economy} = \frac{M(\text{desired product})}{\sum M(\text{all products})} \times 100 $$
where amounts in mol (or masses in g, if the same species), $M$ in g mol⁻¹.
Example (soap making): tristearin + 3 NaOH → glycerol (92.1) + 3 sodium stearate (3 × 306.5 = 919.5); atom economy for soap = 919.5 / (919.5 + 92.1) × 100 = 90.9 %.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
