---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 16
page: "eqns"
tags: ["oc/ch16", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 16"]]})
```

> [!tabs]
> [[16 Source Notes|Source]] [[16 Simple Notes|Simple]] [[16 Mechanisms|Mechanisms]] [[16 Flashcards|Flashcards]] [[16 Practice Questions|Questions]] [[16 Exam Paper|Paper]] [[16 Definitions|Defs]] **Eqns** [[15 Equations|◀ 15]] [[17 Equations|17 ▶]]

# 16 · Equations

> [!lede]
> Chapter 16: Chemistry of Benzene: Electrophilic Aromatic Substitution

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Relative rate and activation energy
$$ \frac{k_1}{k_2} = e^{-(\Delta G^{\ddagger}_1-\Delta G^{\ddagger}_2)/RT} $$
where $k_1, k_2$ = rate constants of two competing substitutions (same units), $\Delta G^{\ddagger}$ = free energy of activation (J mol⁻¹), $R$ = 8.314 J K⁻¹ mol⁻¹, $T$ = temperature (K).
Use it to turn "OH makes nitration 1000 times faster" into an energy: $\Delta\Delta G^{\ddagger} = RT\ln 1000 = 8.314 \times 298 \times 6.91 \approx 17$ kJ mol⁻¹ lower barrier for phenol.

### Partial rate factor
$$ f_{\text{pos}} = \frac{6\,k_{\text{ArY}}}{k_{\text{benzene}}}\times\frac{x_{\text{pos}}}{n_{\text{pos}}} $$
where $k_{\text{ArY}}/k_{\text{benzene}}$ = overall relative rate (dimensionless), $x_{\text{pos}}$ = fraction of product substituted at that position, $n_{\text{pos}}$ = number of such positions (2 for ortho or meta, 1 for para), 6 = number of positions in benzene.
Use it to compare one position with one position of benzene. Toluene nitrates ~25× faster than benzene with 3% meta: $f_m = 6 \times 25 \times 0.03/2 \approx 2$ (meta still slightly activated); para (34%): $f_p = 6\times25\times0.34 \approx 51$.

### Statistical ortho : para ratio
$$ \frac{\text{ortho}}{\text{para}}_{\text{statistical}} = \frac{2}{1} $$
where 2 and 1 are the numbers of ortho and para positions on a monosubstituted ring.
Use it to judge sterics: toluene nitration gives 63% o : 34% p (≈ 1.9 : 1, close to statistical), but tert-butylbenzene gives mostly para because ortho attack is hindered.

### Acid dissociation constant and pKa
$$ K_a = \frac{[\mathrm{ArO^{-}}][\mathrm{H^{+}}]}{[\mathrm{ArOH}]} \qquad \mathrm{p}K_a = -\log_{10} K_a $$
where concentrations are in mol dm⁻³, $K_a$ in mol dm⁻³, p$K_a$ dimensionless.
Use it for substituent effects on phenol acidity (Problem 16-75): phenol 9.89, 4-nitrophenol 7.15 → $K_a$ ratio $= 10^{9.89-7.15} = 10^{2.74} \approx 550$.

### Henderson–Hasselbalch (fraction ionised)
$$ \mathrm{pH} = \mathrm{p}K_a + \log_{10}\frac{[\mathrm{A^{-}}]}{[\mathrm{HA}]} $$
where [A⁻], [HA] in mol dm⁻³.
Use it to see why phenols dissolve in NaOH but not NaHCO₃, and why 4-nitrophenol (p$K_a$ 7.15) is half ionised at pH 7.15 (yellow phenoxide – an indicator).

### Bond dissociation energy and radical stability
$$ \Delta(\text{stability}) = D(\text{R–H})_{\text{reference}} - D(\text{ArCH}_2\text{–H}) $$
where $D$ = homolytic bond dissociation energy (kJ mol⁻¹, Table 6.3 / Data Book 4.6).
Use it for Problem 16-19: Table 6.3 gives benzylic C–H ≈ 368 kJ mol⁻¹ against ≈ 420 kJ mol⁻¹ for a primary C–H, so the benzyl radical is ≈ 52 kJ mol⁻¹ more stable than a primary radical – about the same as allyl (≈ 369 kJ mol⁻¹).

### Enthalpy change from bond energies
$$ \Delta H \approx \sum D(\text{bonds broken}) - \sum D(\text{bonds formed}) $$
where $D$ = mean bond enthalpies (kJ mol⁻¹, Data Book 4.6).
Use it for propagation steps of benzylic bromination: ArCH₂–H + Br• → ArCH₂• + H–Br, ΔH ≈ 368 − 366 ≈ +2 kJ mol⁻¹ (almost thermoneutral, so fast at the benzylic position; for a primary C–H it would be ≈ +54 kJ mol⁻¹).

### Aromatic stabilisation and the course of reaction
$$ \Delta H_{\text{addition}} \approx \Delta H_{\text{substitution}} + E_{\text{arom}}, \qquad E_{\text{arom}}(\text{benzene}) \approx 150\ \text{kJ mol}^{-1} $$
where $E_{\text{arom}}$ = aromatic stabilisation energy lost if the ring is not restored.
Use it to explain why Br₂/FeBr₃ substitutes rather than adds: substitution keeps ~150 kJ mol⁻¹ that addition would lose, turning an endergonic addition into an exergonic substitution.

### Degree of unsaturation of an aromatic compound
$$ \text{DoU} = \frac{2C + 2 + N - H - X}{2} $$
where C, H, N, X = numbers of carbon, hydrogen, nitrogen and halogen atoms (O, S ignored).
A benzene ring = 4 (one ring + three C=C). E.g. C₈H₉Br (bromoethylbenzene): (16 + 2 − 9 − 1)/2 = 4 → just the ring.

### Combinatorial library size (split synthesis)
$$ N = n^{k} $$
where $n$ = number of building blocks used at each step, $k$ = number of split–combine steps, $N$ = number of different compounds.
Use it for Figure 16.23: 4 building blocks, 3 steps → 4³ = 64; 10 steps → 4¹⁰ = 1 048 576 (> 1 million).

### Percentage yield of a multistep synthesis
$$ \text{overall yield} = \prod_i y_i \times 100\% $$
where $y_i$ = fractional yield of step $i$.
Use it to compare routes in Section 16.10: four steps at 80% each give 0.8⁴ = 41% overall – shorter routes and steps that avoid isomer separation win.

### Vector addition of bond dipoles
$$ \mu_{\text{para}} \approx \mu_1 + \mu_2 \ (\text{same direction}),\qquad \mu_{\text{para}} \approx |\mu_1 - \mu_2| \ (\text{opposed}) $$
where μ = dipole moment (debye, D).
Use it for Problem 16-73: aniline 1.53 D + bromobenzene 1.52 D ≈ 3.05 D ≈ observed 2.91 D for 4-bromoaniline, so the two dipoles reinforce.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
