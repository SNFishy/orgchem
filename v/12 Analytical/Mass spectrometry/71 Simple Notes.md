---
cssclasses: ["oc-page", "oc-site", "oc-simple", "oc-field-analytical"]
chapter: 71
field: "analytical"
topic: "Mass spectrometry"
tags: ["oc/field/analytical", "oc/ch71"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Analytical", "Analytical"], ["Mass spectrometry", "Mass spectrometry"], [null, "Simple"]]})
```

> [!tabs]
> [[Mass spectrometry|Overview]] [[71 Source Notes|Textbook]] **Simple** [[71 Flashcards|Flashcards]] [[71 Practice Questions|Questions]] [[71 Exam Paper|Paper]] [[72 Simple Notes|▶]]

# Mass spectrometry: simple notes

> [!lede]
> The must-knows in plain words. Read this first, then the textbook notes for the full story.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 71, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 71})
```

## What a mass spectrometer tells you
A mass spectrometer measures the **mass of molecules and their fragments**. For an organic compound it gives you two big clues:
1. The **relative molecular mass (Mr)** of the compound, from the **molecular ion peak**.
2. Pieces of the **structure**, from the **fragment peaks**.

## How the spectrum is made
1. The sample is vaporised and **ionised**: an electron is knocked off each molecule, making a **molecular ion, M⁺**. For example, butane C₄H₁₀ becomes C₄H₁₀⁺.
2. The ions are accelerated and separated by their **mass-to-charge ratio (m/z)**. Since almost all ions have a charge of +1, m/z is simply the **mass** of the ion.
3. A detector records how many ions arrive at each m/z. The result is a bar chart of **relative abundance against m/z**.

## The molecular ion peak
The **molecular ion peak** (M⁺) is the peak with the **highest m/z** (ignoring the tiny M+1 peak just after it). Its m/z value equals the **Mr** of the compound.

**Example:** if the furthest-right main peak is at m/z = 58, the compound has Mr = 58. That could be butane (C₄H₁₀) or propanone (C₃H₆O); the other evidence decides which.

## The M+1 peak
You will usually see a **small peak one unit after** the molecular ion. It comes from molecules containing one atom of **carbon-13** (about 1.1% of all carbon). It is not the molecular ion; always look at the big peak before it.

## Fragmentation
The molecular ion has extra energy, so some of them **break apart**. Each break gives:
- a **positive fragment ion**, which is detected, and
- a **neutral radical**, which is not detected (it has no charge).

M⁺ → X⁺ + Y•

The **base peak** is the **tallest** peak in the spectrum, given 100% abundance. It is the most stable (most common) fragment, not necessarily the molecular ion.

## Common fragments to learn
| m/z | Fragment | What it suggests |
|---|---|---|
| 15 | CH₃⁺ | a methyl group |
| 29 | C₂H₅⁺ (or CHO⁺) | an ethyl group (or an aldehyde) |
| 31 | CH₂OH⁺ | a primary alcohol |
| 43 | C₃H₇⁺ or CH₃CO⁺ | a propyl group, or a methyl ketone |
| 45 | COOH⁺ | a carboxylic acid |
| 57 | C₄H₉⁺ | a butyl group |
| 77 | C₆H₅⁺ | a benzene ring |

You can also look at the **differences** between peaks: a gap of 15 means a CH₃ was lost; a gap of 29 means C₂H₅ was lost.

## Worked example
A compound has a molecular ion at m/z 72 and a big peak at m/z 43. It contains C, H and O.
- Mr = 72. C₄H₈O fits (4 × 12 + 8 + 16 = 72).
- m/z 43 could be **CH₃CO⁺**, suggesting a methyl ketone.
- 72 − 43 = 29, so a C₂H₅ group was lost.
- The compound is likely **butanone, CH₃COCH₂CH₃**.

## Isotope patterns with halogens
Chlorine and bromine have two common isotopes, which give tell-tale patterns:
- **One Cl atom**: M and **M+2** peaks in a **3 : 1** ratio (³⁵Cl : ³⁷Cl).
- **One Br atom**: M and **M+2** peaks in a **1 : 1** ratio (⁷⁹Br : ⁸¹Br).

If you see two molecular ion peaks two units apart, think halogen.

## Exam traps
- The molecular ion is the **highest m/z** big peak, not the tallest peak.
- Fragment ions must have a **+** charge. Write them as CH₃⁺, not CH₃.
- In a fragmentation equation, one product is an **ion** and the other a **radical**.
- The small M+1 peak is from **¹³C**; don't mistake it for M⁺.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 71, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Mass spectrometry|← Mass spectrometry overview]] · [[Analytical|Analytical topics]] · [[Analytical Exams|Analytical papers]]
