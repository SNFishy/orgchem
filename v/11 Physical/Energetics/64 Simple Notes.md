---
cssclasses: ["oc-page", "oc-site", "oc-simple", "oc-field-physical"]
chapter: 64
field: "physical"
topic: "Energetics"
tags: ["oc/field/physical", "oc/ch64"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Physical", "Physical"], ["Energetics", "Energetics"], [null, "Simple"]]})
```

> [!tabs]
> [[Energetics|Overview]] [[64 Source Notes|Textbook]] **Simple** [[64 Flashcards|Flashcards]] [[64 Practice Questions|Questions]] [[64 Exam Paper|Paper]] [[63 Simple Notes|◀]] [[65 Simple Notes|▶]]

# Energetics: simple notes

> [!lede]
> The must-knows in plain words. Read this first, then the textbook notes for the full story.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 64, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 64})
```

## Lattice enthalpy
**Lattice enthalpy (ΔLEH)** is the enthalpy change when **one mole of an ionic compound** is **formed from its gaseous ions** under standard conditions.

Na⁺(g) + Cl⁻(g) → NaCl(s)   ΔLEH = −787 kJ mol⁻¹

It is always **exothermic** (negative), because oppositely charged ions attract and release energy as they come together. The **more negative** the lattice enthalpy, the **stronger** the ionic bonding.

**What makes it more exothermic?**
- **Smaller ions**: the charges are closer together.
- **Higher charges**: the attraction is stronger.

So MgO (−3791 kJ mol⁻¹) is far more exothermic than NaCl (−787 kJ mol⁻¹).

## The other enthalpy changes in a Born–Haber cycle
- **Enthalpy of atomisation (ΔatH)**: forming **1 mole of gaseous atoms** from the element in its standard state. Na(s) → Na(g); ½Cl₂(g) → Cl(g). Always **endothermic**.
- **First ionisation energy (IE₁)**: removing one electron from each atom in 1 mole of gaseous atoms. Na(g) → Na⁺(g) + e⁻. **Endothermic**.
- **First electron affinity (EA₁)**: adding one electron to each atom in 1 mole of gaseous atoms. Cl(g) + e⁻ → Cl⁻(g). Usually **exothermic**.
- **Second electron affinity**: O⁻(g) + e⁻ → O²⁻(g). **Endothermic**, because you are pushing an electron onto an ion that is already negative, and it repels.

## Born–Haber cycles
A Born–Haber cycle is a Hess cycle for making an ionic compound. You cannot measure lattice enthalpy directly, so you calculate it.

For NaCl, the two routes from the elements to NaCl(s) must have the same total enthalpy change:

**ΔfH = ΔatH(Na) + IE₁(Na) + ΔatH(Cl) + EA₁(Cl) + ΔLEH**

Rearrange to find the missing value:

**ΔLEH = ΔfH − [ΔatH(Na) + IE₁(Na) + ΔatH(Cl) + EA₁(Cl)]**

**Worked example (KCl).** ΔfH −437; ΔatH(K) +89; IE₁ +419; ΔatH(Cl) +122; EA₁ −349 kJ mol⁻¹.
- Sum of the other steps = 89 + 419 + 122 − 349 = +281.
- ΔLEH = −437 − 281 = **−718 kJ mol⁻¹**.

For a compound like MgCl₂, remember: **two** ionisation energies for Mg (to make Mg²⁺) and **two** lots of chlorine atomisation and electron affinity (2Cl).

## Dissolving ionic compounds
- **Enthalpy change of solution (ΔsolH)**: 1 mole of an ionic solid dissolves in water. NaCl(s) → Na⁺(aq) + Cl⁻(aq).
- **Enthalpy change of hydration (ΔhydH)**: 1 mole of **gaseous** ions dissolves in water. Na⁺(g) → Na⁺(aq). Always **exothermic**: water molecules are attracted to the ion (the δ− oxygen to cations, the δ+ hydrogens to anions).

**ΔsolH = −ΔLEH + ΣΔhydH**

(Breaking the lattice is the reverse of lattice enthalpy, so it gets a minus sign.)

Smaller, more highly charged ions have **more exothermic** hydration enthalpies.

## Entropy
**Entropy (S)** is a measure of **disorder**: how spread out the particles and their energy are. Units: **J K⁻¹ mol⁻¹** (note **joules**, not kJ).

- **Gases** have much higher entropy than liquids, and liquids more than **solids**: S(solid) < S(liquid) < S(gas).
- Entropy **increases** when: a solid melts, a liquid boils, a solid dissolves, or a reaction makes **more gas molecules**.

**ΔS = ΣS(products) − ΣS(reactants)**

## Gibbs free energy: is a reaction feasible?
A reaction is **feasible** (can happen on its own) if **ΔG is zero or negative**.

**ΔG = ΔH − TΔS**
- ΔG and ΔH in **kJ mol⁻¹**
- T in **K**
- ΔS must be **converted to kJ K⁻¹ mol⁻¹** (divide by 1000)

| ΔH | ΔS | Feasible? |
|---|---|---|
| negative | positive | always |
| positive | negative | never |
| negative | negative | at **low** temperatures |
| positive | positive | at **high** temperatures |

**The temperature at which a reaction becomes feasible:** set ΔG = 0, so **T = ΔH ÷ ΔS** (with ΔS in kJ).

**Worked example.** CaCO₃ → CaO + CO₂: ΔH = +178 kJ mol⁻¹, ΔS = +161 J K⁻¹ mol⁻¹.
- T = 178 ÷ 0.161 = **1106 K**. Above this temperature, limestone decomposes.

## Feasible does not mean fast
A reaction can have a negative ΔG and still not happen, because the **activation energy is too high** and the rate is extremely slow. Diamond turning into graphite is feasible, but it doesn't happen at room temperature.

## Exam traps
- Lattice enthalpy is formation of the solid **from gaseous ions** (exothermic).
- Convert ΔS from **J to kJ** before using ΔG = ΔH − TΔS.
- In Born–Haber cycles for MX₂ compounds, **double** the non-metal steps.
- Second electron affinity is **endothermic**.
- "Feasible" is about thermodynamics; "fast" is about kinetics.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 64, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Energetics|← Energetics overview]] · [[Physical|Physical topics]] · [[Physical Exams|Physical papers]]
