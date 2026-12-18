---
cssclasses: ["oc-page", "oc-site", "oc-simple", "oc-field-analytical"]
chapter: 72
field: "analytical"
topic: "Infrared spectroscopy"
tags: ["oc/field/analytical", "oc/ch72"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Analytical", "Analytical"], ["Infrared spectroscopy", "Infrared spectroscopy"], [null, "Simple"]]})
```

> [!tabs]
> [[Infrared spectroscopy|Overview]] [[72 Source Notes|Textbook]] **Simple** [[72 Flashcards|Flashcards]] [[72 Practice Questions|Questions]] [[72 Exam Paper|Paper]] [[71 Simple Notes|◀]] [[73 Simple Notes|▶]]

# Infrared spectroscopy: simple notes

> [!lede]
> The must-knows in plain words. Read this first, then the textbook notes for the full story.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 72, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 72})
```

## What infrared spectroscopy does
Covalent bonds are not rigid: they **vibrate**, stretching and bending like springs. Each kind of bond vibrates at its own natural frequency. When infrared (IR) radiation of **exactly that frequency** hits the molecule, the bond **absorbs** it and vibrates more strongly.

An **IR spectrometer** shines a range of IR frequencies through a sample and records which ones are absorbed. Each absorption shows up as a **downward dip** (a "peak" or "trough") on the spectrum.

## Reading the spectrum
- The x-axis is **wavenumber** in **cm⁻¹**, running from about **4000 on the left to 500 on the right**. (Wavenumber is proportional to frequency.)
- The y-axis is **transmittance (%)**. A dip means IR has been **absorbed**.
- What a bond absorbs depends on its **strength** and the **masses** of the atoms. Stronger bonds and lighter atoms absorb at **higher** wavenumbers.

## Key absorptions to learn
| Bond | Where | Wavenumber (cm⁻¹) | What it looks like |
|---|---|---|---|
| **O–H** | alcohols | 3200–3600 | **broad** |
| **O–H** | carboxylic acids | 2500–3300 | **very broad**, often overlapping C–H |
| **N–H** | amines, amides | 3300–3500 | medium, sometimes two spikes |
| **C–H** | almost all organic compounds | 2850–3100 | sharp |
| **C≡N** | nitriles | 2220–2260 | sharp, medium |
| **C=O** | aldehydes, ketones, acids, esters | **1630–1820** | **strong and sharp** |
| **C=C** | alkenes | 1620–1680 | medium |
| **C–O** | alcohols, esters, acids | 1000–1300 | strong |

The data sheet in the exam gives you these values, but you need to know what the shapes look like and how to use them.

## Identifying functional groups
Look for these combinations:
- **Alcohol**: broad O–H at 3200–3600 **and** C–O at 1000–1300. **No** C=O.
- **Carboxylic acid**: very broad O–H at 2500–3300 **and** C=O at about 1700.
- **Aldehyde or ketone**: strong C=O at about 1700, **no** O–H.
- **Ester**: C=O at about 1740 **and** C–O at 1000–1300, **no** O–H.

## The fingerprint region
The area **below about 1500 cm⁻¹** is the **fingerprint region**. It contains a complicated pattern of absorptions that is **unique to each compound**, like a human fingerprint. To identify a compound for certain, you compare its fingerprint region with a **database** of known spectra.

## Following reactions with IR
IR is great for checking whether a reaction has worked.
- **Oxidising a primary alcohol to a carboxylic acid**: the broad alcohol O–H changes to the very broad acid O–H, and a **new C=O** appears at about 1700.
- **Oxidising a secondary alcohol to a ketone**: the O–H **disappears** and a **C=O appears**.

## IR and the environment
- **Breathalysers** use IR to measure ethanol in breath. They detect the C–H or O–H absorptions of ethanol, and the size of the absorption shows how much is there.
- **Greenhouse gases** (CO₂, H₂O, CH₄) absorb IR radiation given off by the Earth's surface, because their bonds vibrate at IR frequencies. This traps heat and causes global warming.
- IR sensors monitor **pollutants** such as CO and NOₓ in car exhausts.

## Worked example
A compound C₃H₆O shows a strong absorption at 1715 cm⁻¹ and no broad absorption above 3000 cm⁻¹. What could it be?
- 1715 cm⁻¹ is a **C=O**.
- No O–H, so it is not an alcohol or acid.
- C₃H₆O with C=O: **propanone** (a ketone) or **propanal** (an aldehyde). NMR or a chemical test would tell them apart.

## Exam traps
- Name the **bond** and give the **wavenumber range**, for example "C=O at 1630–1820 cm⁻¹".
- Alcohol O–H is **broad**; acid O–H is **very broad** and at **lower** wavenumber.
- Almost every organic molecule has a C–H absorption, so it is not very useful for identifying groups.
- The fingerprint region is for **comparing with a database**, not for picking out functional groups.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 72, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Infrared spectroscopy|← Infrared spectroscopy overview]] · [[Analytical|Analytical topics]] · [[Analytical Exams|Analytical papers]]
