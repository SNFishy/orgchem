---
cssclasses: ["oc-page", "oc-site", "oc-simple", "oc-field-physical"]
chapter: 51
field: "physical"
topic: "Atomic structure"
tags: ["oc/field/physical", "oc/ch51"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Physical", "Physical"], ["Atomic structure", "Atomic structure"], [null, "Simple"]]})
```

> [!tabs]
> [[Atomic structure|Overview]] [[51 Source Notes|Textbook]] **Simple** [[51 Flashcards|Flashcards]] [[51 Practice Questions|Questions]] [[51 Exam Paper|Paper]] [[52 Simple Notes|▶]]

# Atomic structure: simple notes

> [!lede]
> The must-knows in plain words. Read this first, then the textbook notes for the full story.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 51, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 51})
```

## What is inside an atom
An atom has a tiny, dense **nucleus** in the middle, containing **protons** and **neutrons**. Around it, much further out, are **electrons** arranged in shells. The nucleus is about 100 000 times smaller than the whole atom, but it holds almost all of the mass.

| Particle | Relative mass | Relative charge | Where it is |
|---|---|---|---|
| Proton | 1 | +1 | nucleus |
| Neutron | 1 | 0 | nucleus |
| Electron | 1/1836 | −1 | shells around the nucleus |

An atom is neutral because it has the **same number of protons and electrons**: their charges cancel.

## Atomic number and mass number
- **Atomic number (Z)** is the number of **protons**. It decides which element the atom is. Every carbon atom has 6 protons; any atom with 6 protons is carbon.
- **Mass number (A)** is the number of **protons + neutrons**.
- So the number of **neutrons = A − Z**.

In the symbol ²³₁₁Na, the top number (23) is the mass number and the bottom number (11) is the atomic number. Sodium-23 has 11 protons, 11 electrons and 12 neutrons.

## Isotopes
**Isotopes** are atoms of the **same element** (same number of protons) with **different numbers of neutrons**, so they have different mass numbers.

Chlorine has two common isotopes: ³⁵Cl (17 protons, 18 neutrons) and ³⁷Cl (17 protons, 20 neutrons).

Isotopes have the **same chemical properties** because they have the **same number of electrons** arranged in the same way, and chemistry is all about electrons. They have slightly different **physical properties**, such as mass and density, because neutrons add mass.

## Ions
An **ion** is an atom (or group of atoms) that has gained or lost electrons, so it has a charge.
- A **positive ion** has **lost** electrons: Na → Na⁺ (11 protons, 10 electrons).
- A **negative ion** has **gained** electrons: Cl → Cl⁻ (17 protons, 18 electrons).

The number of protons never changes when an ion forms. Only electrons move.

**Example:** ³²S²⁻ has 16 protons, 32 − 16 = 16 neutrons, and 16 + 2 = **18 electrons**.

## Relative masses
Atoms are far too light to weigh in grams, so we compare them with a standard: the **carbon-12 atom**, which is given a mass of exactly 12.
- **Relative isotopic mass**: the mass of **one atom of an isotope** compared with **1/12 of the mass of a carbon-12 atom**.
- **Relative atomic mass (Ar)**: the **weighted mean mass** of an atom of an element compared with **1/12 of the mass of a carbon-12 atom**.

"Weighted mean" means the average takes into account how common each isotope is. If 75% of chlorine atoms are ³⁵Cl, the average will be much closer to 35 than to 37.

## Calculating Ar from abundances
**Ar = Σ(isotopic mass × abundance) ÷ Σ(abundance)**

**Worked example.** Chlorine is 75% ³⁵Cl and 25% ³⁷Cl.
- Ar = (35 × 75 + 37 × 25) ÷ 100
- = (2625 + 925) ÷ 100
- = **35.5**

That is why the periodic table gives chlorine 35.5, not a whole number.

## Mass spectrometry
A **mass spectrometer** measures the masses of isotopes and how common each one is.
1. The sample is **ionised** to make positive ions.
2. The ions are **accelerated** by an electric field so they all have the same kinetic energy.
3. They **drift** down a flight tube. **Lighter ions travel faster** and reach the detector first.
4. The **detector** records the **mass-to-charge ratio (m/z)** and the **abundance** of each ion.

The result is a **mass spectrum**: a bar chart of abundance against m/z. Each peak for an element is an isotope, and you can use the heights to calculate Ar.

**Molecules give extra peaks.** Chlorine gas, Cl₂, gives peaks at m/z 70 (³⁵Cl³⁵Cl), 72 (³⁵Cl³⁷Cl) and 74 (³⁷Cl³⁷Cl) in the ratio **9 : 6 : 1**.

## Exam traps
- The Ar definition needs **both** "weighted mean" **and** "1/12 of the mass of a carbon-12 atom".
- Isotopes have the same chemistry because of the same **electron configuration**, not the same "number of protons" alone.
- When working out electrons in an ion, **add** electrons for a negative charge and **subtract** for a positive one.
- Give Ar to the number of decimal places asked for, usually one.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 51, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Atomic structure|← Atomic structure overview]] · [[Physical|Physical topics]] · [[Physical Exams|Physical papers]]
