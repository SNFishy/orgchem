---
cssclasses: ["oc-wide", "oc-site", "oc-tabbed", "oc-field-analytical"]
tags: ["oc/field/analytical"]
field: analytical
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Analytical", "Analytical"], [null, "NMR spectroscopy"]]})
```

> [!tabs]
> **Overview** [[73 Source Notes|Textbook]] [[73 Simple Notes|Simple]] [[73 Flashcards|Flashcards]] [[73 Practice Questions|Questions]] [[73 Exam Paper|Paper]] [[72 Simple Notes|◀ 2]] [[74 Simple Notes|4 ▶]]

# 🧲 NMR spectroscopy

> [!lede]
> ¹³C and ¹H NMR: environments, chemical shift, integration, splitting and D₂O exchange. <span class='oc-spec'>Spec 6.3.2</span>

## Notes
- **¹³C NMR**: one peak per carbon environment; chemical shift shows the type (C=O 160–220 ppm, aromatic 110–160, C–O 50–90, alkyl 0–50).
- **¹H NMR**: number of peaks = number of H environments; **relative peak area (integration)** = ratio of H atoms; **chemical shift** = environment.
- **Splitting (n + 1 rule)**: a signal is split into n + 1 peaks by n H on adjacent carbons. Singlet, doublet, triplet, quartet…
- **TMS** (Si(CH₃)₄) is the standard at δ = 0. Solvents such as CDCl₃ contain no ¹H.
- **D₂O shake**: O–H and N–H peaks disappear (H exchanges with D).

## Worked example
> [!example] Worked example
> Ethyl group: a triplet (CH₃, 3H) at ~1.2 ppm and a quartet (CH₂, 2H).

## Exam tips
- O–H and N–H usually appear as broad singlets (no splitting).
- Use the data sheet for shift ranges.

## In the book
- **Chapter 13: Structure Determination - Nuclear Magnetic Resonance Spectroscopy** · [[01 Chapters/13 Structure Determination - Nuclear Magnetic Resonance Spectroscopy/13 Simple Notes|Simple notes]] · [[01 Chapters/13 Structure Determination - Nuclear Magnetic Resonance Spectroscopy/13 Source Notes|Full notes]] · [[01 Chapters/13 Structure Determination - Nuclear Magnetic Resonance Spectroscopy/13 Practice Questions|Questions]] · [[01 Chapters/13 Structure Determination - Nuclear Magnetic Resonance Spectroscopy/13 Flashcards|Flashcards]]

## Questions
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qx", {"field": "analytical", "topic": "NMR spectroscopy"})
```


> [!pagefoot]
> [[Infrared spectroscopy|← Infrared spectroscopy]] · [[Analytical|Analytical topics]] · [[Combined techniques|Combined techniques →]]
