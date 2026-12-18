---
cssclasses: ["oc-page", "oc-site", "oc-simple", "oc-field-physical"]
chapter: 52
field: "physical"
topic: "Amount of substance"
tags: ["oc/field/physical", "oc/ch52"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Physical", "Physical"], ["Amount of substance", "Amount of substance"], [null, "Simple"]]})
```

> [!tabs]
> [[Amount of substance|Overview]] [[52 Source Notes|Textbook]] **Simple** [[52 Flashcards|Flashcards]] [[52 Practice Questions|Questions]] [[52 Exam Paper|Paper]] [[51 Simple Notes|◀]] [[53 Simple Notes|▶]]

# Amount of substance: simple notes

> [!lede]
> The must-knows in plain words. Read this first, then the textbook notes for the full story.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 52, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 52})
```

## The mole
Chemists count particles in **moles**. One mole is **6.02 × 10²³** particles. This number is the **Avogadro constant, N_A**. It is chosen so that one mole of an element has a mass in grams equal to its relative atomic mass: one mole of carbon-12 weighs exactly 12 g.

- **Number of particles = moles × N_A**.
- One mole of H₂O contains 6.02 × 10²³ molecules, but 3 × 6.02 × 10²³ atoms (two H and one O per molecule).

## Moles from mass
**n = m ÷ M**
- n = amount in moles
- m = mass in grams
- M = molar mass in g mol⁻¹ (the Mr with units)

**Example:** 9.00 g of water (M = 18.0) is 9.00 ÷ 18.0 = **0.500 mol**.

To find M, add up the Ar values: CaCO₃ = 40.1 + 12.0 + 3 × 16.0 = 100.1 g mol⁻¹.

## Moles of gases
At **room temperature and pressure (RTP)**, one mole of **any** gas takes up **24.0 dm³** (24 000 cm³). This is because gas molecules are so far apart that their own size does not matter.
- **n = volume (dm³) ÷ 24.0**

For other conditions, use the **ideal gas equation**:

**pV = nRT**
- p = pressure in **pascals (Pa)**
- V = volume in **cubic metres (m³)**
- n = moles
- R = 8.314 J mol⁻¹ K⁻¹
- T = temperature in **kelvin (K)**

**Unit conversions you must get right:**
- kPa → Pa: × 1000
- cm³ → m³: × 10⁻⁶
- dm³ → m³: × 10⁻³
- °C → K: + 273

**Worked example.** What volume does 0.200 mol of gas take up at 27 °C and 150 kPa?
- T = 300 K, p = 150 000 Pa.
- V = nRT ÷ p = 0.200 × 8.314 × 300 ÷ 150 000 = **3.33 × 10⁻³ m³** (3.33 dm³).

## Moles in solutions
**n = c × V**
- c = concentration in mol dm⁻³
- V = volume in **dm³** (divide cm³ by 1000)

**Example:** 25.0 cm³ of 0.100 mol dm⁻³ HCl contains 0.100 × 0.0250 = **2.50 × 10⁻³ mol**.

## Empirical and molecular formulae
- The **empirical formula** is the **simplest whole-number ratio** of atoms in a compound.
- The **molecular formula** is the **actual** number of atoms of each element in one molecule.

**To find an empirical formula:**
1. Write down the mass or percentage of each element.
2. Divide each by its Ar.
3. Divide all the answers by the smallest one.
4. If needed, multiply to get whole numbers.

**Worked example.** A compound is 40.0% C, 6.7% H and 53.3% O.
- C: 40.0 ÷ 12.0 = 3.33; H: 6.7 ÷ 1.0 = 6.7; O: 53.3 ÷ 16.0 = 3.33.
- Divide by 3.33: C 1, H 2, O 1. Empirical formula **CH₂O**.
- If Mr = 60, then 60 ÷ 30 = 2, so the molecular formula is **C₂H₄O₂**.

## Water of crystallisation
Some salts contain water molecules in their crystals, such as CuSO₄·5H₂O. To find the number of water molecules:
1. Heat the hydrated salt **to constant mass** so all the water is driven off.
2. Mass of water = mass before − mass after.
3. Find the moles of anhydrous salt and the moles of water.
4. Divide to get the ratio.

## Reacting masses
1. Write the **balanced equation**.
2. Work out the **moles** of the substance you know.
3. Use the **ratio** from the equation.
4. Convert to **mass, volume or concentration** as asked.

## Percentage yield and atom economy
- **Percentage yield** = actual amount of product ÷ theoretical amount × 100. It is less than 100% because of incomplete reactions, side reactions and losses when you filter, transfer or purify.
- **Atom economy** = Mr of the desired product ÷ total Mr of all products × 100. It tells you how much of the reactants ends up in the product you want. Addition reactions have 100% atom economy; reactions that make by-products have less.

A process can have a **high yield** but a **low atom economy** (lots of waste by-product), or the other way round. Green chemistry aims for both to be high.

## Exam traps
- Convert units **before** you put numbers into pV = nRT.
- Give your answer to the **same number of significant figures** as the least precise data.
- In atom economy, use the **balanced equation**, including big numbers in front of formulae.
- Volumes of solution must be in **dm³** for n = cV.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 52, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Amount of substance|← Amount of substance overview]] · [[Physical|Physical topics]] · [[Physical Exams|Physical papers]]
