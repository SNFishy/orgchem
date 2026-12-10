---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 5
page: "eqns"
tags: ["oc/ch05", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 5"]]})
```

> [!tabs]
> [[05 Source Notes|Source]] [[05 Simple Notes|Simple]] [[05 Mechanisms|Mechanisms]] [[05 Flashcards|Flashcards]] [[05 Practice Questions|Questions]] [[05 Exam Paper|Paper]] [[05 Definitions|Defs]] **Eqns** [[04 Equations|◀ 4]] [[06 Equations|6 ▶]]

# 5 · Equations

> [!lede]
> Chapter 5: Stereochemistry at Tetrahedral Centers

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Specific rotation
$$ [\alpha]_D = \frac{\alpha}{l \times c} $$
where $[\alpha]_D$ = specific rotation (deg cm³ g⁻¹ dm⁻¹, usually quoted without units), $\alpha$ = observed rotation (degrees; + clockwise, − anticlockwise), $l$ = path length (dm; 1 dm = 10 cm), $c$ = concentration (g cm⁻³, i.e. g mL⁻¹), measured with the sodium D line (589.6 nm).
Use it to convert a polarimeter reading into a constant characteristic of the compound. Example (Problem 5-6): coniine, $c$ = 1.50 g/10.0 cm³ = 0.150 g cm⁻³, $l$ = 0.500 dm, $\alpha$ = +1.21° → $[\alpha]_D$ = 1.21/(0.500 × 0.150) = +16.1.

### Observed rotation
$$ \alpha = [\alpha]_D \times l \times c $$
where symbols as above ($\alpha$ in degrees, $l$ in dm, $c$ in g cm⁻³).
Use it to predict the reading for a known compound. Worked Example 5.2: cocaine, $[\alpha]_D$ = −16, $l$ = 5.00 cm = 0.500 dm, $c$ = 1.20 g/7.50 cm³ = 0.160 g cm⁻³ → $\alpha$ = −16 × 0.500 × 0.160 = −1.3°. Doubling either $c$ or $l$ doubles $\alpha$.

### Concentration for polarimetry
$$ c = \frac{m}{V} $$
where $c$ = concentration (g cm⁻³), $m$ = mass of the chiral solute (g), $V$ = volume of solution (cm³ = mL).
Note the units: g cm⁻³, not mol dm⁻³. 0.250 g in 25.0 cm³ → $c$ = 0.0100 g cm⁻³.

### Maximum number of stereoisomers
$$ N_{\text{max}} = 2^{n} $$
where $N_{\max}$ = maximum number of stereoisomers (no unit), $n$ = number of chirality centres (no unit).
An upper limit: meso forms reduce the count. Morphine, $n$ = 5 → 32; threonine, $n$ = 2 → 4 (two pairs of enantiomers); tartaric acid, $n$ = 2 but only 3 (the 2R,3S and 2S,3R forms are the same meso compound). Erythronolide B, $n$ = 10 → 1024.

### Number of pairs of enantiomers
$$ N_{\text{pairs}} = \frac{N_{\text{chiral}}}{2} $$
where $N_{\text{chiral}}$ = number of chiral stereoisomers (no unit), $N_{\text{pairs}}$ = number of enantiomeric pairs (no unit).
Every chiral stereoisomer has exactly one enantiomer; every other stereoisomer of it is a diastereomer. Threonine: 4 chiral stereoisomers → 2 pairs; each isomer has 1 enantiomer and 2 diastereomers.

### Enantiomeric excess (optical purity)
$$ \%\,ee = \frac{|n_R - n_S|}{n_R + n_S} \times 100 = \frac{[\alpha]_{\text{observed}}}{[\alpha]_{\text{pure enantiomer}}} \times 100 $$
where $n_R, n_S$ = amounts (mol, or %) of each enantiomer, $[\alpha]$ = specific rotations (no unit as usually quoted).
Use it to describe a partly resolved sample: a racemate has 0 % ee, a single enantiomer 100 % ee. A lactic acid sample with $[\alpha]_D$ = +1.91 (pure (+) = +3.82) has 50 % ee.

### Composition from % ee
$$ \%\,\text{major} = \frac{100 + \%ee}{2}, \qquad \%\,\text{minor} = \frac{100 - \%ee}{2} $$
where percentages are mole percentages of each enantiomer (no unit).
50 % ee → 75 % major : 25 % minor (the 25 % minor cancels 25 % of the major, leaving a 50 % excess).

### Rotation of an enantiomer mixture
$$ \alpha_{\text{mix}} = \alpha_{\text{pure}} \times \frac{\%\,ee}{100} $$
where $\alpha_{\text{mix}}$, $\alpha_{\text{pure}}$ = observed rotations (degrees) at the same $l$ and total $c$.
A racemate (0 % ee) gives $\alpha$ = 0°, as do achiral and meso compounds.

### Swapping rule for R/S
$$ \text{one swap of any two groups} \;\Rightarrow\; R \leftrightarrow S; \qquad \text{two swaps} \;\Rightarrow\; \text{configuration unchanged} $$
where a "swap" = exchanging the positions of two substituents in a drawing (no unit).
Use it when the lowest-ranked group is on a wedge or in the plane: swap it with the group on the dash, assign R/S, then reverse the answer. In a Fischer projection, if H is on a horizontal (towards-viewer) bond, read 1 → 2 → 3 and reverse.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
