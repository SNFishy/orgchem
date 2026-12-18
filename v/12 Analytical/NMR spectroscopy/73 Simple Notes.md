---
cssclasses: ["oc-page", "oc-site", "oc-simple", "oc-field-analytical"]
chapter: 73
field: "analytical"
topic: "NMR spectroscopy"
tags: ["oc/field/analytical", "oc/ch73"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Analytical", "Analytical"], ["NMR spectroscopy", "NMR spectroscopy"], [null, "Simple"]]})
```

> [!tabs]
> [[NMR spectroscopy|Overview]] [[73 Source Notes|Textbook]] **Simple** [[73 Flashcards|Flashcards]] [[73 Practice Questions|Questions]] [[73 Exam Paper|Paper]] [[72 Simple Notes|◀]] [[74 Simple Notes|▶]]

# NMR spectroscopy: simple notes

> [!lede]
> The must-knows in plain words. Read this first, then the textbook notes for the full story.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 73, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 73})
```

## What NMR does
**Nuclear magnetic resonance (NMR)** spectroscopy shows you the **different environments** of certain atoms in a molecule. It is the most powerful tool chemists have for working out structures.

Two kinds are used at A level:
- **¹³C NMR**: shows the different **carbon** environments.
- **¹H NMR** (proton NMR): shows the different **hydrogen** environments, how many hydrogens are in each, and what is next to them.

## How it works, in short
Nuclei of ¹H and ¹³C behave like tiny magnets. In a strong magnetic field they line up, and radio waves of the right frequency can flip them. The exact frequency depends on the **electrons around each nucleus**, which **shield** it from the field. Different environments are shielded by different amounts, so they absorb at different frequencies. These show up as peaks at different **chemical shifts (δ)**, measured in **ppm**.

## The standard: TMS
All chemical shifts are measured relative to **tetramethylsilane (TMS)**, Si(CH₃)₄, which is given **δ = 0**. TMS is used because:
- all **12 hydrogens** (and 4 carbons) are in the **same environment**, giving **one strong, sharp peak**,
- the peak is **away from** nearly all other peaks,
- it is **inert** (doesn't react) and **volatile** (easy to remove after).

## Solvents
Samples are dissolved in **deuterated solvents** such as **CDCl₃**. Deuterium (²H) does not give a peak in ¹H NMR, so the solvent doesn't swamp the spectrum.

## ¹³C NMR
- **Number of peaks = number of different carbon environments.**
- The **chemical shift** shows what each carbon is joined to.

| Type of carbon | δ (ppm) |
|---|---|
| C–C (alkyl) | 5–55 |
| C–O (alcohol, ether, ester) | 50–70 |
| C=C (alkene) and aromatic | 110–160 |
| C=O (ester, acid) | 160–185 |
| C=O (aldehyde, ketone) | 190–220 |

**Example:** propan-1-ol, CH₃CH₂CH₂OH, has **3** carbon environments (all different), so **3 peaks**. Propan-2-ol, CH₃CH(OH)CH₃, has only **2**, because the two CH₃ groups are equivalent by symmetry.

**Spotting equivalent carbons:** look for **symmetry**. Carbons that can be swapped by a mirror or rotation are in the same environment.

## ¹H NMR: four kinds of information
**1. Number of peaks = number of different hydrogen environments.**

**2. Chemical shift (δ)** shows what kind of hydrogen it is.

| Type of H | δ (ppm) |
|---|---|
| R–CH₃, R–CH₂–R | 0.5–2.0 |
| H–C–C=O (next to a carbonyl) | 2.0–3.0 |
| H–C–O (next to oxygen) | 3.3–4.3 |
| O–H (alcohol) | 1.0–5.0 (variable) |
| H on a benzene ring | 6.5–8.0 |
| aldehyde H, –CHO | 9.0–10.0 |
| carboxylic acid O–H | 10–12 |

**3. Relative peak area (integration)** shows the **ratio of hydrogens** in each environment. Peak areas of 3 : 2 mean, for example, a CH₃ and a CH₂.

**4. Splitting pattern** shows how many hydrogens are on the **neighbouring carbon**. Use the **n + 1 rule**:
- A peak is split into **n + 1** lines, where **n** is the number of H atoms on the **adjacent carbon(s)**.

| Neighbouring H | Splitting | Name |
|---|---|---|
| 0 | 1 line | singlet |
| 1 | 2 lines | doublet |
| 2 | 3 lines | triplet |
| 3 | 4 lines | quartet |

**Example: ethyl group, –CH₂CH₃.** The CH₃ is next to a CH₂ (2 H), so it is a **triplet**. The CH₂ is next to a CH₃ (3 H), so it is a **quartet**. A triplet (area 3) plus a quartet (area 2) almost always means an **ethyl group**.

## O–H and N–H protons and D₂O
O–H and N–H protons usually show up as **broad singlets** (they don't split or get split). To prove a peak is O–H or N–H, shake the sample with **D₂O**. The H is swapped for D, which doesn't show in ¹H NMR, so the O–H peak **disappears**.

## Worked example
A compound C₂H₄O₂ shows two ¹H NMR peaks: a singlet at δ 2.1 (area 3) and a singlet at δ 11.5 (area 1).
- δ 11.5, area 1, singlet: a **COOH** proton.
- δ 2.1, area 3, singlet: a **CH₃** next to a C=O, with no H on the neighbouring carbon.
- The compound is **ethanoic acid, CH₃COOH**.

## Exam traps
- Count environments using **symmetry**; equivalent groups give one peak.
- The n + 1 rule counts H on the **neighbouring carbon**, not on the carbon itself.
- O–H peaks are **singlets** and disappear with **D₂O**.
- Peak **area** gives the **ratio**, not always the exact number.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 73, page: "Simple", compact: true})
```

> [!pagefoot]
> [[NMR spectroscopy|← NMR spectroscopy overview]] · [[Analytical|Analytical topics]] · [[Analytical Exams|Analytical papers]]
