---
cssclasses: ["oc-wide", "oc-site", "oc-tabbed", "oc-field-physical"]
tags: ["oc/field/physical"]
field: physical
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Physical", "Physical"], [null, "Amount of substance"]]})
```

> [!tabs]
> **Overview** [[52 Source Notes|Textbook]] [[52 Simple Notes|Simple]] [[52 Flashcards|Flashcards]] [[52 Practice Questions|Questions]] [[52 Exam Paper|Paper]] [[51 Simple Notes|◀ 1]] [[53 Simple Notes|3 ▶]]

# ⚖️ Amount of substance

> [!lede]
> Moles, molar mass, gas volumes, concentrations, empirical formulae, yield and atom economy. <span class='oc-spec'>Spec 2.1.3</span>

## Notes
- **The mole**: the amount containing 6.02 × 10²³ particles (the Avogadro constant, N<sub>A</sub>).
- **Molar mass** M (g mol⁻¹) = Mr. **n = m ÷ M**.
- **Gases at RTP** (298 K, 101 kPa): 1 mol occupies 24.0 dm³. **n = V ÷ 24.0** (V in dm³).
- **Ideal gas equation**: pV = nRT, with p in Pa, V in m³, T in K and R = 8.314 J mol⁻¹ K⁻¹.
- **Solutions**: n = c × V, with V in dm³ (divide cm³ by 1000).
- **Empirical formula**: the simplest whole-number ratio of atoms. Divide each mass (or %) by Ar, then divide by the smallest.
- **Molecular formula**: the actual number of atoms; molecular formula = empirical formula × (Mr ÷ empirical mass).
- **Water of crystallisation**: heat to constant mass; mass lost = water. Find the mole ratio of anhydrous salt to water.
- **Percentage yield** = actual ÷ theoretical × 100. **Atom economy** = mass of desired product ÷ total mass of reactants × 100 (from the balanced equation).

## Key equations
- `n = m ÷ M`
- `n = c × V(dm³)`
- `n = V(dm³) ÷ 24.0 at RTP`
- `pV = nRT`
- `% yield = actual ÷ theoretical × 100`
- `atom economy = M(desired) ÷ ΣM(reactants) × 100`

## Worked example
> [!example] Worked example
> What mass of CaO forms from 25.0 g of CaCO₃ (CaCO₃ → CaO + CO₂)? n(CaCO₃) = 25.0 ÷ 100.1 = 0.250 mol, so n(CaO) = 0.250 mol and m = 0.250 × 56.1 = **14.0 g**.

## Exam tips
- Convert cm³ → dm³ ÷ 1000; dm³ → m³ ÷ 1000; kPa → Pa × 1000; °C → K + 273.
- Use the balanced equation's ratio before converting back to mass or volume.
- High atom economy means less waste: addition reactions are 100%.

## Questions
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qx", {"field": "physical", "topic": "Amount of substance"})
```


> [!pagefoot]
> [[Atomic structure|← Atomic structure]] · [[Physical|Physical topics]] · [[Acids and titrations|Acids and titrations →]]
