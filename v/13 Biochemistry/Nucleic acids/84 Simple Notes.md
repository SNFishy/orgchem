---
cssclasses: ["oc-page", "oc-site", "oc-simple", "oc-field-biochem"]
chapter: 84
field: "biochem"
topic: "Nucleic acids"
tags: ["oc/field/biochem", "oc/ch84"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Biochemistry", "Biochemistry"], ["Nucleic acids", "Nucleic acids"], [null, "Simple"]]})
```

> [!tabs]
> [[Nucleic acids|Overview]] [[84 Source Notes|Textbook]] **Simple** [[84 Flashcards|Flashcards]] [[84 Practice Questions|Questions]] [[84 Exam Paper|Paper]] [[83 Simple Notes|◀]] [[85 Simple Notes|▶]]

# Nucleic acids: simple notes

> [!lede]
> The must-knows in plain words. Read this first, then the textbook notes for the full story.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 84, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 84})
```

## What nucleic acids do
**DNA** (deoxyribonucleic acid) stores genetic information. **RNA** (ribonucleic acid) carries that information and helps make proteins. Both are **polymers** made from units called **nucleotides**.

## Nucleotides: the building blocks
Every nucleotide has three parts:
1. A **phosphate group**.
2. A **pentose sugar** (five carbons): **deoxyribose** in DNA, **ribose** in RNA. Deoxyribose has one fewer oxygen: it has **H instead of OH on carbon 2**.
3. A nitrogen-containing **base**.

## The bases
| Base | Type | In DNA? | In RNA? |
|---|---|---|---|
| Adenine (A) | purine (two rings) | yes | yes |
| Guanine (G) | purine (two rings) | yes | yes |
| Cytosine (C) | pyrimidine (one ring) | yes | yes |
| Thymine (T) | pyrimidine (one ring) | yes | no |
| Uracil (U) | pyrimidine (one ring) | no | yes |

## Building the chain
Nucleotides join by **condensation**: the phosphate of one nucleotide links to the **3′ carbon** of the next sugar, losing **water**. These links are **phosphodiester bonds**. The result is a **sugar–phosphate backbone** with the bases sticking out.

The chain has two different ends: a **5′ end** (phosphate) and a **3′ end** (–OH on the sugar).

## The double helix
DNA has **two strands** wound into a **double helix**:
- The strands run in **opposite directions** (**antiparallel**): one 5′→3′, the other 3′→5′.
- The backbones are on the **outside**; the bases point **inwards**.
- Bases pair by **hydrogen bonds**:
  - **A pairs with T**, using **2** hydrogen bonds.
  - **G pairs with C**, using **3** hydrogen bonds.
- A purine always pairs with a pyrimidine, so the gap between the backbones is always the same width.

This is called **complementary base pairing**. If one strand reads 5′-ATGC-3′, the other reads 3′-TACG-5′.

**Why it matters:** the strands can separate (hydrogen bonds are weak) and each can act as a template to copy DNA.

## DNA melting
Heating DNA separates the strands. DNA with more **G–C pairs** needs a **higher temperature**, because G–C pairs have **three** hydrogen bonds instead of two.

## RNA
- Single-stranded (usually).
- Sugar is **ribose**.
- Uses **uracil** instead of thymine (U pairs with A).
- Types: **mRNA** (copy of a gene), **tRNA** (brings amino acids), **rRNA** (part of ribosomes).

## Cisplatin: a drug that targets DNA
**Cisplatin**, cis-[Pt(NH₃)₂Cl₂], is an anticancer drug.
1. Inside the cell, a Cl⁻ ligand is replaced by water (**ligand substitution**).
2. Platinum then bonds to a **nitrogen atom on guanine** (a dative bond), usually to two neighbouring guanines on the same strand.
3. This **kinks** the DNA, so the cell cannot copy it and **cannot divide**. The cell dies.

**Side effects:** it also damages healthy cells that divide quickly (e.g. hair, gut lining), causing hair loss and nausea. **Transplatin** (the trans isomer) does not work, because the two Cl⁻ groups are too far apart to bind neighbouring guanines.

## Quick checks
- Nucleotide = phosphate + sugar + base.
- **A–T (2), G–C (3)** hydrogen bonds.
- DNA strands are **antiparallel**.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 84, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Nucleic acids|← Nucleic acids overview]] · [[Biochemistry|Biochemistry topics]] · [[Biochemistry Exams|Biochemistry papers]]
