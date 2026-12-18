---
cssclasses: ["oc-wide", "oc-site", "oc-tabbed", "oc-field-physical"]
tags: ["oc/field/physical"]
field: physical
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Physical", "Physical"], [null, "Enthalpy"]]})
```

> [!tabs]
> **Overview** [[60 Source Notes|Textbook]] [[60 Simple Notes|Simple]] [[60 Flashcards|Flashcards]] [[60 Practice Questions|Questions]] [[60 Exam Paper|Paper]] [[59 Simple Notes|◀ 9]] [[61 Simple Notes|11 ▶]]

# 🔥 Enthalpy

> [!lede]
> Exothermic and endothermic reactions, standard enthalpy changes, calorimetry, bond enthalpies and Hess's law. <span class='oc-spec'>Spec 3.2.1</span>

## Notes
- **ΔH** is the heat energy change at constant pressure. **Exothermic**: ΔH negative, temperature of the surroundings rises. **Endothermic**: ΔH positive.
- **Activation energy (Ea)**: the minimum energy needed for a reaction to happen.
- **Standard conditions**: 100 kPa, 298 K, solutions at 1 mol dm⁻³, substances in their standard states.
- **ΔrH⦵** (reaction, as written), **ΔfH⦵** (1 mol of compound from its elements), **ΔcH⦵** (complete combustion of 1 mol), **ΔneutH⦵** (formation of 1 mol of water from neutralisation).
- **Calorimetry**: q = mcΔT, then ΔH = −q ÷ n (in kJ mol⁻¹). Errors: heat loss, incomplete combustion, evaporation.
- **Average bond enthalpy**: energy to break 1 mol of a bond in gaseous molecules, averaged. ΔH = Σ(bonds broken) − Σ(bonds made).
- **Hess's law**: the enthalpy change is independent of the route. ΔrH = ΣΔfH(products) − ΣΔfH(reactants), or ΔrH = ΣΔcH(reactants) − ΣΔcH(products).

## Key equations
- `q = mcΔT`
- `ΔH = −q ÷ n`
- `ΔH = Σ(bonds broken) − Σ(bonds made)`
- `ΔrH = ΣΔfH(products) − ΣΔfH(reactants)`
- `ΔrH = ΣΔcH(reactants) − ΣΔcH(products)`

## Worked example
> [!example] Worked example
> Combustion of 0.50 g of methanol (M = 32.0) heats 100 g of water by 18.0 K. q = 100 × 4.18 × 18.0 = 7524 J; n = 0.0156 mol; ΔcH = −7.524 ÷ 0.0156 = **−482 kJ mol⁻¹**.

## Exam tips
- m in q = mcΔT is the mass of water heated, not the fuel.
- Always include the sign of ΔH.
- ΔfH of an element in its standard state is zero.

## Questions
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qx", {"field": "physical", "topic": "Enthalpy"})
```


> [!pagefoot]
> [[Intermolecular forces|← Intermolecular forces]] · [[Physical|Physical topics]] · [[Rates|Rates →]]
