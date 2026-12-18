---
cssclasses: ["oc-page", "oc-site", "oc-simple", "oc-field-analytical"]
chapter: 74
field: "analytical"
topic: "Combined techniques"
tags: ["oc/field/analytical", "oc/ch74"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Analytical", "Analytical"], ["Combined techniques", "Combined techniques"], [null, "Simple"]]})
```

> [!tabs]
> [[Combined techniques|Overview]] [[74 Source Notes|Textbook]] **Simple** [[74 Flashcards|Flashcards]] [[74 Practice Questions|Questions]] [[74 Exam Paper|Paper]] [[73 Simple Notes|◀]] [[75 Simple Notes|▶]]

# Combined techniques: simple notes

> [!lede]
> The must-knows in plain words. Read this first, then the textbook notes for the full story.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 74, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 74})
```

## Why combine techniques?
No single technique tells you everything. Each one gives a different piece of the puzzle:

| Technique | What it tells you |
|---|---|
| **Elemental analysis** (% by mass) | the **empirical formula** |
| **Mass spectrometry** | the **Mr** (from M⁺), so the **molecular formula**, plus fragments |
| **Infrared spectroscopy** | the **functional groups** (O–H, C=O, etc.) |
| **¹³C NMR** | the number of **carbon environments** and what they are bonded to |
| **¹H NMR** | hydrogen **environments**, **ratios** and **neighbours** |

Putting them together lets you deduce the full structure with confidence.

## A step-by-step method
1. **Empirical formula** from the percentages: divide each by Ar, then by the smallest.
2. **Molecular formula**: use the molecular ion peak (Mr) from the mass spectrum.
3. **Degree of unsaturation** (rings + double bonds): for CₓHᵧ, DoU = (2x + 2 − y) ÷ 2. Ignore O; treat halogens as H; for each N subtract one H. A value of 1 means one C=C, one C=O or one ring; 4 or more suggests a benzene ring.
4. **IR**: pick out O–H, C=O, N–H, C=C.
5. **¹³C NMR**: count carbon environments and look for C=O (160–220 ppm), C–O (50–70) or aromatic carbons (110–160).
6. **¹H NMR**: use the shifts, areas and splitting to build fragments (for example a triplet + quartet = ethyl).
7. **Put the fragments together** and check the structure against **every** piece of evidence.

## Worked example
A compound contains 54.5% C, 9.1% H and 36.4% O. Its mass spectrum has M⁺ at 88. IR shows a strong absorption at 1740 cm⁻¹ and none at 2500–3600 cm⁻¹. ¹H NMR: δ 4.1 (quartet, 2H), δ 2.0 (singlet, 3H), δ 1.3 (triplet, 3H).

**Step 1. Empirical formula.**
C 54.5 ÷ 12 = 4.54; H 9.1 ÷ 1 = 9.1; O 36.4 ÷ 16 = 2.28. Divide by 2.28: C 2, H 4, O 1 → **C₂H₄O** (mass 44).

**Step 2. Molecular formula.** 88 ÷ 44 = 2 → **C₄H₈O₂**.

**Step 3. DoU** = (2 × 4 + 2 − 8) ÷ 2 = **1**, so one C=O or C=C.

**Step 4. IR.** 1740 cm⁻¹ = **C=O**; no O–H. With two oxygens and no O–H, it is probably an **ester**.

**Step 5. ¹H NMR.**
- δ 4.1, quartet, 2H: a CH₂ next to **oxygen** (high shift) and next to a CH₃ (quartet).
- δ 1.3, triplet, 3H: a CH₃ next to a CH₂. Together with the quartet: an **ethyl group on oxygen, –OCH₂CH₃**.
- δ 2.0, singlet, 3H: a CH₃ next to **C=O**, with no neighbouring H.

**Step 6. Structure:** **ethyl ethanoate, CH₃COOCH₂CH₃**. It fits every piece of data.

## Telling isomers apart
Isomers have the same molecular formula and Mr, so mass spectrometry alone can't separate them. NMR usually can.
- **Propan-1-ol vs propan-2-ol**: ¹³C NMR shows 3 peaks vs 2 peaks.
- **Propanal vs propanone**: ¹H NMR of propanal has an **aldehyde peak at δ 9–10**; propanone has **one singlet** only (both CH₃ groups are equivalent).

## Exam traps
- Show your **working** for each technique; marks are given for each deduction.
- Use **all** the data and check your final structure against each piece.
- Explain each ¹H NMR peak with **shift, area and splitting**.
- Remember that the degree of unsaturation counts **rings and π bonds**.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 74, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Combined techniques|← Combined techniques overview]] · [[Analytical|Analytical topics]] · [[Analytical Exams|Analytical papers]]
