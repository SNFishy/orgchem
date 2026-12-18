---
cssclasses: ["oc-page", "oc-site", "oc-simple", "oc-field-physical"]
chapter: 60
field: "physical"
topic: "Enthalpy"
tags: ["oc/field/physical", "oc/ch60"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Physical", "Physical"], ["Enthalpy", "Enthalpy"], [null, "Simple"]]})
```

> [!tabs]
> [[Enthalpy|Overview]] [[60 Source Notes|Textbook]] **Simple** [[60 Flashcards|Flashcards]] [[60 Practice Questions|Questions]] [[60 Exam Paper|Paper]] [[59 Simple Notes|◀]] [[61 Simple Notes|▶]]

# Enthalpy: simple notes

> [!lede]
> The must-knows in plain words. Read this first, then the textbook notes for the full story.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 60, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 60})
```

## What enthalpy is
**Enthalpy (H)** is the heat energy stored in a substance. We cannot measure it directly, but we can measure the **enthalpy change, ΔH**: the heat energy given out or taken in during a reaction at **constant pressure**.

- **Exothermic**: heat is **given out** to the surroundings. The surroundings **get hotter**. ΔH is **negative**. Examples: combustion, neutralisation, respiration.
- **Endothermic**: heat is **taken in** from the surroundings. The surroundings **get colder**. ΔH is **positive**. Examples: thermal decomposition, photosynthesis, dissolving ammonium nitrate.

## Enthalpy profile diagrams
These show the energy of the reactants and products, and the hump between them.
- For an **exothermic** reaction, the products are **lower** than the reactants.
- For an **endothermic** reaction, the products are **higher**.
- The **activation energy, Ea**, is the energy from the reactants up to the top of the hump. It is the **minimum energy** needed for a reaction to happen.

## Standard conditions
To compare values fairly, we use **standard conditions**:
- **100 kPa** pressure
- **298 K** (25 °C)
- **1 mol dm⁻³** for solutions
- every substance in its **standard state** (its normal state at 298 K and 100 kPa)

The symbol ΔH° (with a plimsoll ° sign) means a standard enthalpy change.

## Definitions to learn word for word
- **Standard enthalpy change of reaction, ΔrH°**: the enthalpy change for a reaction in the **molar quantities shown in the equation**, under standard conditions.
- **Standard enthalpy change of combustion, ΔcH°**: the enthalpy change when **1 mole** of a substance **reacts completely with oxygen**, under standard conditions.
- **Standard enthalpy change of formation, ΔfH°**: the enthalpy change when **1 mole** of a compound is **formed from its elements** in their standard states, under standard conditions. ΔfH° of any **element** in its standard state is **zero**.
- **Standard enthalpy change of neutralisation, ΔneutH°**: the enthalpy change when an acid and a base react to form **1 mole of water**, under standard conditions.

## Measuring enthalpy changes: q = mcΔT
**q = m × c × ΔT**
- q = heat energy in **joules**
- m = mass of the **water or solution** being heated (not the fuel!) in grams. For solutions, assume 1 cm³ = 1 g.
- c = specific heat capacity, **4.18 J g⁻¹ K⁻¹** for water
- ΔT = temperature change in **K** (same size as °C)

Then **ΔH = −q ÷ n**, where n is the moles of the substance that reacted, and convert from J to **kJ**. The minus sign is there because if the water gets hotter (q positive), the reaction gave out heat, so ΔH is negative.

**Worked example.** Burning 0.46 g of ethanol (M = 46) heats 200 g of water by 12.5 K.
- q = 200 × 4.18 × 12.5 = 10 450 J = 10.45 kJ.
- n = 0.46 ÷ 46 = 0.010 mol.
- ΔcH = −10.45 ÷ 0.010 = **−1045 kJ mol⁻¹**.

The data-book value is −1367 kJ mol⁻¹. Experiments give smaller values because of **heat loss** to the surroundings, **incomplete combustion**, and **evaporation** of the fuel.

## Hess's law
**Hess's law:** the enthalpy change for a reaction is the **same whatever route** is taken, as long as the start and end are the same. This lets us calculate enthalpy changes we cannot measure directly.

**Using enthalpies of formation:**
**ΔrH = ΣΔfH(products) − ΣΔfH(reactants)**

**Using enthalpies of combustion:**
**ΔrH = ΣΔcH(reactants) − ΣΔcH(products)**

(Notice the order is swapped.)

**Worked example.** Find ΔrH for CH₄ + 2O₂ → CO₂ + 2H₂O. ΔfH: CH₄ −75, CO₂ −394, H₂O −286 kJ mol⁻¹ (O₂ is 0).
- ΔrH = [−394 + 2(−286)] − [−75]
- = −966 + 75 = **−891 kJ mol⁻¹**.

## Bond enthalpies
**Average bond enthalpy** is the energy needed to break **one mole** of a particular bond in **gaseous** molecules, averaged over many compounds.
- **Breaking** bonds **takes in** energy (endothermic).
- **Making** bonds **gives out** energy (exothermic).

**ΔH = Σ(bonds broken) − Σ(bonds made)**

If more energy is released making bonds than is used breaking them, ΔH is negative (exothermic).

Answers from average bond enthalpies are only **approximate**, because the real bond strength varies from molecule to molecule, and bond enthalpies apply only to **gases**.

## Exam traps
- Always give the **sign** of ΔH and the units (kJ mol⁻¹).
- In q = mcΔT, m is the mass of **water**, not the fuel.
- Convert J to kJ by dividing by 1000.
- ΔfH of an element (O₂, H₂, C) is **zero**.
- Hess cycles: formation is **products − reactants**; combustion is **reactants − products**.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 60, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Enthalpy|← Enthalpy overview]] · [[Physical|Physical topics]] · [[Physical Exams|Physical papers]]
