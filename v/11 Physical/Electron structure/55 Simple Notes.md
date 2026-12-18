---
cssclasses: ["oc-page", "oc-site", "oc-simple", "oc-field-physical"]
chapter: 55
field: "physical"
topic: "Electron structure"
tags: ["oc/field/physical", "oc/ch55"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Physical", "Physical"], ["Electron structure", "Electron structure"], [null, "Simple"]]})
```

> [!tabs]
> [[Electron structure|Overview]] [[55 Source Notes|Textbook]] **Simple** [[55 Flashcards|Flashcards]] [[55 Practice Questions|Questions]] [[55 Exam Paper|Paper]] [[54 Simple Notes|◀]] [[56 Simple Notes|▶]]

# Electron structure: simple notes

> [!lede]
> The must-knows in plain words. Read this first, then the textbook notes for the full story.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 55, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 55})
```

## Shells, sub-shells and orbitals
Electrons are arranged around the nucleus in **energy levels**. The main levels are **shells**, numbered n = 1, 2, 3, 4… Shell 1 is closest to the nucleus and lowest in energy.

Each shell is split into **sub-shells**, labelled **s, p, d and f**:
- Shell 1 has only an s sub-shell (1s).
- Shell 2 has s and p (2s, 2p).
- Shell 3 has s, p and d (3s, 3p, 3d).
- Shell 4 has s, p, d and f.

Each sub-shell is made of **orbitals**. An **orbital** is a region where there is a high chance of finding an electron, and **each orbital holds a maximum of 2 electrons, with opposite spins**.

| Sub-shell | Number of orbitals | Maximum electrons |
|---|---|---|
| s | 1 | 2 |
| p | 3 | 6 |
| d | 5 | 10 |
| f | 7 | 14 |

A shell can hold **2n²** electrons: 2 in shell 1, 8 in shell 2, 18 in shell 3, 32 in shell 4.

## Shapes of orbitals
- **s orbitals** are **spherical**. There is one in every shell.
- **p orbitals** are **dumbbell-shaped**. There are three, pointing along the x, y and z axes at right angles to each other.

## The filling order
Electrons go into the **lowest energy** sub-shell available first. The order is:

**1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p → 5s → 4d…**

The surprising one is that **4s fills before 3d**, because 4s is slightly lower in energy in potassium and calcium.

Two more rules:
- **Pauli principle:** an orbital holds at most two electrons, and they must have **opposite spins** (shown as ↑↓).
- **Hund's rule:** in a set of orbitals with the same energy (such as the three 2p orbitals), electrons go in **one at a time with parallel spins** before they pair up. This keeps them as far apart as possible and reduces repulsion.

## Writing configurations
Count the electrons and fill the sub-shells in order.
- H: 1s¹
- C: 1s² 2s² 2p²
- Na: 1s² 2s² 2p⁶ 3s¹, or in short form **[Ne] 3s¹**
- Cl: 1s² 2s² 2p⁶ 3s² 3p⁵
- Fe: 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s², or **[Ar] 3d⁶ 4s²**

The short form uses the previous noble gas in square brackets.

## Electrons-in-boxes
Each box is an orbital; arrows are electrons. Nitrogen's 2p sub-shell has three electrons:

2p: [↑] [↑] [↑]

They are **unpaired**, one in each orbital, with parallel spins (Hund's rule). Oxygen has a fourth 2p electron, which must pair up: [↑↓] [↑] [↑].

## The two exceptions
- **Chromium:** [Ar] **3d⁵ 4s¹** (not 3d⁴ 4s²).
- **Copper:** [Ar] **3d¹⁰ 4s¹** (not 3d⁹ 4s²).

A **half-full** or **completely full** d sub-shell is extra stable, so one electron moves from 4s into 3d.

## Ions
- For **s- and p-block** elements, add or remove electrons from the outer sub-shell. Na⁺: 1s² 2s² 2p⁶. Cl⁻: 1s² 2s² 2p⁶ 3s² 3p⁶.
- For **transition metals**, remove the **4s electrons first**, then 3d. Fe²⁺: [Ar] 3d⁶. Fe³⁺: [Ar] 3d⁵. Cu²⁺: [Ar] 3d⁹.

## Linking to the periodic table
The block an element is in tells you which sub-shell its outer electrons are in:
- s-block (groups 1, 2): outer electrons in s.
- p-block (groups 13–18): outer electrons in p.
- d-block: filling d.

## Worked example
Write the configuration of S²⁻ and say which noble gas it matches.
- S has 16 electrons; S²⁻ has 18.
- **1s² 2s² 2p⁶ 3s² 3p⁶**, the same as **argon**.

## Exam traps
- 4s fills **before** 3d, but transition metal ions **lose 4s first**.
- Learn the **Cr** and **Cu** exceptions.
- Electrons in boxes: fill singly first, **then** pair, with opposite spins in a pair.
- Superscripts in a configuration must add up to the **total number of electrons**.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 55, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Electron structure|← Electron structure overview]] · [[Physical|Physical topics]] · [[Physical Exams|Physical papers]]
