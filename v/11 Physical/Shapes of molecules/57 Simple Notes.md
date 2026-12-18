---
cssclasses: ["oc-page", "oc-site", "oc-simple", "oc-field-physical"]
chapter: 57
field: "physical"
topic: "Shapes of molecules"
tags: ["oc/field/physical", "oc/ch57"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Physical", "Physical"], ["Shapes of molecules", "Shapes of molecules"], [null, "Simple"]]})
```

> [!tabs]
> [[Shapes of molecules|Overview]] [[57 Source Notes|Textbook]] **Simple** [[57 Flashcards|Flashcards]] [[57 Practice Questions|Questions]] [[57 Exam Paper|Paper]] [[56 Simple Notes|◀]] [[58 Simple Notes|▶]]

# Shapes of molecules: simple notes

> [!lede]
> The must-knows in plain words. Read this first, then the textbook notes for the full story.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 57, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 57})
```

## The one big rule
The shape of a molecule depends on the **electron pairs around the central atom**. Electron pairs are all negative, so they **repel each other** and spread out **as far apart as possible**. This idea is called **VSEPR** (valence shell electron pair repulsion).

Two kinds of electron pair matter:
- **Bonding pairs**: shared in a bond.
- **Lone pairs**: not in a bond.

**Lone pairs repel more strongly than bonding pairs**, because they are held closer to the central atom and spread out more. The order is: lone–lone > lone–bond > bond–bond. Each lone pair squeezes the bond angle by about **2.5°**.

## How to work out a shape
1. Find the number of **outer electrons** on the central atom (its group number).
2. Add **one electron for each atom bonded** to it (for single bonds).
3. Adjust for charge: **add** one electron for each negative charge, **subtract** one for each positive charge.
4. **Divide by 2** to get the number of electron pairs.
5. Number of **bonding pairs** = number of bonded atoms. **Lone pairs** = total pairs − bonding pairs.
6. Use the table to name the shape and give the bond angle.

**Double bonds count as one bonding region** for working out the shape (in CO₂, each C=O is one region).

## Shapes to learn
| Bonding pairs | Lone pairs | Shape | Bond angle | Example |
|---|---|---|---|---|
| 2 | 0 | linear | 180° | CO₂, BeCl₂ |
| 3 | 0 | trigonal planar | 120° | BF₃, SO₃ |
| 4 | 0 | tetrahedral | 109.5° | CH₄, NH₄⁺ |
| 3 | 1 | pyramidal | 107° | NH₃, PH₃ |
| 2 | 2 | non-linear (bent) | 104.5° | H₂O, H₂S |
| 5 | 0 | trigonal bipyramidal | 120° and 90° | PCl₅ |
| 6 | 0 | octahedral | 90° | SF₆ |

## Worked examples
**NH₃**
- N has 5 outer electrons; 3 H add 3; total 8, so **4 pairs**.
- 3 bonding pairs, **1 lone pair**.
- Shape: **pyramidal**, **107°**.
- Why 107° and not 109.5°? The lone pair repels the bonding pairs more strongly and pushes them closer together.

**H₂O**
- O has 6; 2 H add 2; total 8, so 4 pairs.
- 2 bonding, **2 lone pairs**.
- Shape: **non-linear**, **104.5°** (two lone pairs squeeze it more than one).

**NH₄⁺**
- N has 5; 4 H add 4; subtract 1 for the + charge; total 8, so 4 pairs.
- 4 bonding, 0 lone.
- Shape: **tetrahedral**, **109.5°**.

**SF₆**
- S has 6; 6 F add 6; total 12, so 6 pairs, all bonding.
- Shape: **octahedral**, **90°**.

## Drawing 3D shapes
- A normal line is a bond **in the plane of the paper**.
- A **solid wedge** is a bond **coming towards you**.
- A **dashed wedge** is a bond **going away from you**.

A tetrahedral molecule like CH₄ is drawn with two normal lines, one wedge and one dash.

## Ions with lone pairs
- **NH₂⁻**: 5 + 2 + 1 = 8, 4 pairs; 2 bonding, 2 lone; **bent, 104.5°**.
- **H₃O⁺**: 6 + 3 − 1 = 8, 4 pairs; 3 bonding, 1 lone; **pyramidal, 107°**.

## Exam traps
- Always give **both** the shape name **and** the bond angle.
- To explain an angle, say "**lone pairs repel more than bonding pairs**", and say how many lone pairs there are.
- "Bent" and "non-linear" are both fine for water; "V-shaped" is too.
- Name the shape from the **atoms**, not the electron pairs: NH₃ is pyramidal, even though its electron pairs point to the corners of a tetrahedron.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 57, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Shapes of molecules|← Shapes of molecules overview]] · [[Physical|Physical topics]] · [[Physical Exams|Physical papers]]
