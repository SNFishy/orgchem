---
cssclasses: ["oc-page", "oc-site", "oc-book", "oc-field-analytical"]
chapter: 71
field: "analytical"
topic: "Mass spectrometry"
tags: ["oc/field/analytical", "oc/ch71"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Analytical", "Analytical"], ["Mass spectrometry", "Mass spectrometry"], [null, "Textbook"]]})
```

> [!tabs]
> [[Mass spectrometry|Overview]] **Textbook** [[71 Simple Notes|Simple]] [[71 Flashcards|Flashcards]] [[71 Practice Questions|Questions]] [[71 Exam Paper|Paper]] [[72 Source Notes|▶]]

# Mass spectrometry: textbook notes

> [!lede]
> The full story, from the specification up to first-year university. Sections marked **Beyond the spec** are stretch reading.


## 1. Electron impact ionisation
In electron impact (EI), a beam of 70 eV electrons hits gaseous molecules and removes an electron: M + e⁻ → M⁺• + 2e⁻. The molecular ion is a **radical cation** (one unpaired electron). EI gives a lot of fragmentation, which helps identify structure but sometimes leaves the molecular ion very small. Softer methods such as **electrospray ionisation (ESI)** add a proton, giving [M+H]⁺ at m/z = Mr + 1 with little fragmentation; ESI is used for large biomolecules.

## 2. Why fragments form where they do
Bonds break to give the most **stable cation**. Tertiary carbocations, acylium ions (R–C≡O⁺) and benzylic or allylic cations are especially stable, so they give big peaks. For example, 2-methylpropane gives a base peak at m/z 43, (CH₃)₂CH⁺, from loss of a methyl radical.

Characteristic fragmentations:
- **Alcohols** lose water (M − 18) and give CH₂OH⁺ (31) if primary.
- **Ketones** cleave next to C=O (α-cleavage) to give acylium ions.
- **Carboxylic acids** show COOH⁺ (45) and M − 17 (loss of OH).
- **Alkylbenzenes** give the tropylium ion C₇H₇⁺ at m/z 91.

## 3. Isotope peaks
The M+1 peak height relative to M gives an estimate of the number of carbon atoms: n ≈ (height of M+1 ÷ height of M) × 100 ÷ 1.1. Chlorine gives M : M+2 = 3 : 1; two chlorines give M : M+2 : M+4 = 9 : 6 : 1; bromine 1 : 1; two bromines 1 : 2 : 1.

## 4. High-resolution mass spectrometry
Exact masses distinguish molecules with the same nominal mass: CO 27.9949, N₂ 28.0061, C₂H₄ 28.0313. Measuring m/z to four decimal places gives the molecular formula directly.

## 5. Beyond the spec: the McLafferty rearrangement and tandem MS
Carbonyl compounds with a γ-hydrogen undergo the **McLafferty rearrangement**: a six-membered transition state transfers the γ-H to oxygen and breaks the β-bond, losing an alkene. Butanal gives a peak at m/z 44. **Tandem mass spectrometry (MS/MS)** selects one ion, fragments it further, and is used in proteomics to sequence peptides.

> [!pagefoot]
> [[Mass spectrometry|← Mass spectrometry overview]] · [[Analytical|Analytical topics]] · [[Analytical Exams|Analytical papers]]
