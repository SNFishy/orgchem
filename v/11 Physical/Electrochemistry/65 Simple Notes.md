---
cssclasses: ["oc-page", "oc-site", "oc-simple", "oc-field-physical"]
chapter: 65
field: "physical"
topic: "Electrochemistry"
tags: ["oc/field/physical", "oc/ch65"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Physical", "Physical"], ["Electrochemistry", "Electrochemistry"], [null, "Simple"]]})
```

> [!tabs]
> [[Electrochemistry|Overview]] [[65 Source Notes|Textbook]] **Simple** [[65 Flashcards|Flashcards]] [[65 Practice Questions|Questions]] [[65 Exam Paper|Paper]] [[64 Simple Notes|◀]]

# Electrochemistry: simple notes

> [!lede]
> The must-knows in plain words. Read this first, then the textbook notes for the full story.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 65, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 65})
```

## Redox and electricity
In a redox reaction, electrons move from the reducing agent to the oxidising agent. If you **separate** the two halves of the reaction and connect them with a wire, the electrons flow **through the wire**, and you get an **electric current**. That is how batteries work.

## Half-cells
A **half-cell** is one half of the redox reaction.
- **Metal / metal ion**: a metal rod dipped in a solution of its ions, such as Zn in Zn²⁺(aq). The equilibrium is Zn²⁺ + 2e⁻ ⇌ Zn.
- **Ions of the same element in two oxidation states**: a **platinum** electrode in a solution containing both, such as Fe³⁺ and Fe²⁺. Platinum is **inert** and conducts, but doesn't react.
- **Gas**: hydrogen gas bubbled over platinum in a solution of H⁺.

## Electrochemical cells
Two half-cells are joined by:
- a **wire** (with a high-resistance voltmeter), which carries **electrons**, and
- a **salt bridge**, which carries **ions** and completes the circuit. It is usually filter paper soaked in **potassium nitrate** solution. KNO₃ is used because its ions don't react or form precipitates with the solutions.

## The standard hydrogen electrode
Voltages are measured against a reference: the **standard hydrogen electrode (SHE)**.
- **Hydrogen gas at 100 kPa**, bubbled over a **platinum** electrode,
- in **1.00 mol dm⁻³ H⁺** (for example HCl),
- at **298 K**.

Its potential is defined as **0.00 V**.

## Standard electrode potential, E°
The **standard electrode potential** of a half-cell is the **voltage** measured when it is connected to the **standard hydrogen electrode**, under standard conditions (298 K, 100 kPa, 1 mol dm⁻³).

E° values are always written for the **reduction** half-equation:
- Zn²⁺ + 2e⁻ ⇌ Zn   E° = −0.76 V
- Cu²⁺ + 2e⁻ ⇌ Cu   E° = +0.34 V
- Ag⁺ + e⁻ ⇌ Ag   E° = +0.80 V

## What E° values tell you
- **More positive E°**: the species on the left is **more easily reduced**, so it is a **stronger oxidising agent** (it grabs electrons). Ag⁺ is a stronger oxidising agent than Cu²⁺.
- **More negative E°**: the species on the right is **more easily oxidised**, so it is a **stronger reducing agent** (it gives electrons away). Zn is a stronger reducing agent than Cu.

## Working out the cell potential
**E°cell = E°(more positive) − E°(more negative)**

or E°cell = E°(positive electrode) − E°(negative electrode).

**Worked example.** A Zn/Zn²⁺ half-cell (−0.76 V) joined to Cu/Cu²⁺ (+0.34 V).
- E°cell = +0.34 − (−0.76) = **+1.10 V**.
- The **more negative** half-cell (zinc) is **oxidised**: Zn → Zn²⁺ + 2e⁻. It is the **negative** electrode.
- The **more positive** half-cell (copper) is **reduced**: Cu²⁺ + 2e⁻ → Cu. It is the **positive** electrode.
- **Electrons flow** through the wire **from zinc to copper**.
- Overall: Zn + Cu²⁺ → Zn²⁺ + Cu.

## Predicting whether a reaction happens
A reaction is **feasible** if **E°cell is positive**. A quick way: the species with the **more positive** E° (on the left of its half-equation) will react with the species with the **less positive** E° (on the right of its half-equation). This is sometimes called the "anticlockwise rule".

**Limitations of predictions:**
- The reaction might be **too slow** (high activation energy) to notice.
- Conditions might **not be standard** (different concentrations change the voltage).

## Cells, batteries and fuel cells
- **Primary cells** are used once and thrown away (most alkaline batteries).
- **Secondary (rechargeable) cells** can be recharged because the reactions are **reversible** (lithium-ion cells in phones, lead-acid car batteries).
- **Fuel cells** turn the energy from a **fuel and oxygen** straight into electricity. A hydrogen fuel cell's overall reaction is **2H₂ + O₂ → 2H₂O**.
  - **Advantages:** only water is produced; more efficient than burning fuel.
  - **Disadvantages:** hydrogen is **flammable** and hard to **store** (needs high pressure or very low temperature); most hydrogen is made using **fossil fuels**.

## Exam traps
- Always write E° half-equations as **reductions** (electrons on the left).
- E°cell = **positive − negative**, and it should be a positive number.
- The salt bridge carries **ions**; the wire carries **electrons**.
- Use **platinum** electrodes when there is no solid metal in the half-equation.
- A positive E°cell means **feasible**, not necessarily **fast**.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 65, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Electrochemistry|← Electrochemistry overview]] · [[Physical|Physical topics]] · [[Physical Exams|Physical papers]]
