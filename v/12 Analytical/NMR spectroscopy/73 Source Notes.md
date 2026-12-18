---
cssclasses: ["oc-page", "oc-site", "oc-book", "oc-field-analytical"]
chapter: 73
field: "analytical"
topic: "NMR spectroscopy"
tags: ["oc/field/analytical", "oc/ch73"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Analytical", "Analytical"], ["NMR spectroscopy", "NMR spectroscopy"], [null, "Textbook"]]})
```

> [!tabs]
> [[NMR spectroscopy|Overview]] **Textbook** [[73 Simple Notes|Simple]] [[73 Flashcards|Flashcards]] [[73 Practice Questions|Questions]] [[73 Exam Paper|Paper]] [[72 Source Notes|◀]] [[74 Source Notes|▶]]

# NMR spectroscopy: textbook notes

> [!lede]
> The full story, from the specification up to first-year university. Sections marked **Beyond the spec** are stretch reading.


## 1. Nuclear spin
Nuclei with an odd number of protons or neutrons, such as ¹H and ¹³C, have spin I = ½. In an applied field B₀ they take two orientations (aligned, α, and opposed, β), separated by ΔE = γħB₀. Radio-frequency radiation of the matching frequency (the Larmor frequency, around 400 MHz for ¹H in a 9.4 T magnet) causes resonance.

## 2. Shielding and chemical shift
Electrons circulating around a nucleus create a small field opposing B₀, so the nucleus feels a slightly smaller field. Electronegative neighbours pull electron density away (**deshielding**), shifting the signal to higher δ. δ = (ν − ν_TMS)/ν_spectrometer × 10⁶, which makes δ independent of the magnet strength. Aromatic protons are strongly deshielded by the **ring current** of the π electrons; aldehyde protons by both the C=O electronegativity and its magnetic anisotropy.

## 3. Spin–spin coupling
Neighbouring non-equivalent protons (usually three bonds apart, H–C–C–H) split each other's signals. The spacing is the **coupling constant J** (in Hz), typically 7 Hz for free-rotating alkyl chains. Peak intensities follow **Pascal's triangle**: a quartet is 1 : 3 : 3 : 1. Equivalent protons do not split each other, which is why the CH₃ in CH₃Cl is a singlet.

## 4. ¹³C NMR
¹³C is only 1.1% abundant, so carbon–carbon coupling is rarely seen. Spectra are usually **proton-decoupled**, so each carbon environment gives a single line. Peak heights are not reliably proportional to numbers of carbons.

## 5. Solving structures
Combine all the evidence: molecular formula and degree of unsaturation; IR for functional groups; ¹³C for the number of carbon environments; ¹H for environments, ratios and neighbours; mass spectrum for Mr and fragments.

## 6. Beyond the spec: complex coupling and 2D NMR
Protons coupled to two different sets of neighbours give multiplets such as a **doublet of doublets** when the J values differ. Alkene protons show cis J ≈ 10 Hz and trans J ≈ 16 Hz, which distinguishes E and Z isomers. **DEPT** experiments distinguish CH₃, CH₂, CH and quaternary carbons. **2D NMR** methods (COSY, HSQC, HMBC) map which protons couple and which protons sit on which carbons, allowing the full structure of natural products to be solved. MRI scanners use the same physics on water protons in the body.

> [!pagefoot]
> [[NMR spectroscopy|← NMR spectroscopy overview]] · [[Analytical|Analytical topics]] · [[Analytical Exams|Analytical papers]]
