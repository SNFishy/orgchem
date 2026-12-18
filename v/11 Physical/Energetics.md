---
cssclasses: ["oc-wide", "oc-site", "oc-tabbed", "oc-field-physical"]
tags: ["oc/field/physical"]
field: physical
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Physical", "Physical"], [null, "Energetics"]]})
```

> [!tabs]
> **Overview** [[64 Source Notes|Textbook]] [[64 Simple Notes|Simple]] [[64 Flashcards|Flashcards]] [[64 Practice Questions|Questions]] [[64 Exam Paper|Paper]] [[63 Simple Notes|◀ 13]] [[65 Simple Notes|15 ▶]]

# 🌡️ Energetics

> [!lede]
> Lattice enthalpy, Born–Haber cycles, enthalpies of solution and hydration, entropy and free energy. <span class='oc-spec'>Spec 5.2.1 / 5.2.2</span>

## Notes
- **Lattice enthalpy (ΔLEH)**: the enthalpy change when 1 mol of an ionic compound forms from its gaseous ions (exothermic). More negative for smaller, more highly charged ions.
- **Born–Haber cycle**: ΔfH = ΔatH(metal) + IE(s) + ΔatH(non-metal) + EA(s) + ΔLEH. Rearrange to find the unknown.
- **Enthalpy of solution**: 1 mol of solute dissolves. ΔsolH = −ΔLEH + ΣΔhydH.
- **Enthalpy of hydration**: 1 mol of gaseous ions dissolves in water (exothermic; more negative for small, highly charged ions).
- **Entropy (S)**: dispersal of energy and particles. Gases ≫ liquids > solids. ΔS = ΣS(products) − ΣS(reactants).
- **Free energy**: ΔG = ΔH − TΔS (ΔS in kJ K⁻¹ mol⁻¹). Feasible when ΔG ≤ 0. Feasible above T = ΔH ÷ ΔS when both are positive.
- Feasibility says nothing about rate: a feasible reaction may have a large Ea.

## Key equations
- `ΔG = ΔH − TΔS`
- `ΔS = ΣS(products) − ΣS(reactants)`
- `ΔsolH = −ΔLEH + ΣΔhydH`

## Worked example
> [!example] Worked example
> ΔH = +178 kJ mol⁻¹, ΔS = +161 J K⁻¹ mol⁻¹ (CaCO₃ decomposition): feasible above 178 000 ÷ 161 = **1106 K**.

## Exam tips
- Second electron affinities are endothermic (adding e⁻ to a negative ion).
- Convert J to kJ for ΔS before using ΔG = ΔH − TΔS.

## Questions
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qx", {"field": "physical", "topic": "Energetics"})
```


> [!pagefoot]
> [[Acids, bases and pH|← Acids, bases and pH]] · [[Physical|Physical topics]] · [[Electrochemistry|Electrochemistry →]]
