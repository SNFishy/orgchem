---
cssclasses: ["oc-page", "oc-site", "oc-book", "oc-field-analytical"]
chapter: 75
field: "analytical"
topic: "Chromatography"
tags: ["oc/field/analytical", "oc/ch75"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Analytical", "Analytical"], ["Chromatography", "Chromatography"], [null, "Textbook"]]})
```

> [!tabs]
> [[Chromatography|Overview]] **Textbook** [[75 Simple Notes|Simple]] [[75 Flashcards|Flashcards]] [[75 Practice Questions|Questions]] [[75 Exam Paper|Paper]] [[74 Source Notes|◀]] [[76 Source Notes|▶]]

# Chromatography: textbook notes

> [!lede]
> The full story, from the specification up to first-year university. Sections marked **Beyond the spec** are stretch reading.


## 1. The partition principle
All chromatography relies on a dynamic equilibrium of each solute between two phases. The **partition coefficient** K = [solute]stationary/[solute]mobile. A large K means the solute spends more time in the stationary phase and moves slowly. In TLC on silica, the mechanism is mainly **adsorption**: polar groups hydrogen-bond to surface Si–OH groups.

## 2. Choosing a solvent (eluent)
A more polar eluent competes more effectively for the silica surface and moves all spots further (higher Rf). Mixtures of hexane and ethyl acetate are common; the ratio is adjusted until Rf values lie between 0.2 and 0.8. **Reversed-phase** chromatography uses a non-polar stationary phase (C18 chains) and polar eluents; there, non-polar compounds move slowest.

## 3. Gas chromatography in detail
Column temperature can be ramped to separate a mixture with a wide boiling range. Detectors include the flame ionisation detector (FID, very sensitive for organics) and the mass spectrometer. Internal standards correct for injection variations.

## 4. HPLC
High-performance liquid chromatography pumps the eluent at high pressure through a column of very fine particles, giving fast, high-resolution separations of non-volatile compounds such as drugs, proteins and dyes.

## 5. Beyond the spec: theory of separation
Column efficiency is described by the number of **theoretical plates**, N = 16(t_R/w)², where w is peak width at the base. The **van Deemter equation**, H = A + B/u + Cu, relates plate height to flow rate u through eddy diffusion (A), longitudinal diffusion (B) and mass-transfer resistance (C), so there is an optimum flow rate. **Chiral chromatography** uses a chiral stationary phase to separate enantiomers, vital in drug manufacture.

> [!pagefoot]
> [[Chromatography|← Chromatography overview]] · [[Analytical|Analytical topics]] · [[Analytical Exams|Analytical papers]]
