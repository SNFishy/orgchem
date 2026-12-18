---
cssclasses: ["oc-wide", "oc-site", "oc-tabbed", "oc-field-physical"]
tags: ["oc/field/physical"]
field: physical
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Physical", "Physical"], [null, "Electrochemistry"]]})
```

> [!tabs]
> **Overview** [[65 Source Notes|Textbook]] [[65 Simple Notes|Simple]] [[65 Flashcards|Flashcards]] [[65 Practice Questions|Questions]] [[65 Exam Paper|Paper]] [[64 Simple Notes|◀ 14]]

# 🔋 Electrochemistry

> [!lede]
> Redox titrations, electrode potentials, the standard hydrogen electrode, cells and feasibility. <span class='oc-spec'>Spec 5.2.3</span>

## Notes
- **Half-cells**: metal/metal ion, or two ions of the same element with a Pt electrode. Connected by a wire and a salt bridge (KNO₃).
- **Standard electrode potential E⦵**: the e.m.f. of a half-cell against the **standard hydrogen electrode** (H₂ at 100 kPa, 1 mol dm⁻³ H⁺, Pt, 298 K).
- **E(cell) = E(positive) − E(negative)**. The more positive half-cell is reduced (it gains electrons).
- **Feasibility**: a reaction is feasible if E(cell) is positive. It may still be too slow, or non-standard concentrations may change the outcome.
- **Redox titrations**: MnO₄⁻ (self-indicating, purple → colourless) with Fe²⁺ (1 : 5); iodine–thiosulfate with starch (2S₂O₃²⁻ + I₂ → S₄O₆²⁻ + 2I⁻).
- **Cells**: non-rechargeable, rechargeable (lithium ion) and fuel cells (H₂/O₂: water is the only product).

## Key equations
- `E(cell) = E(positive) − E(negative)`
- `MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O`
- `2S₂O₃²⁻ + I₂ → S₄O₆²⁻ + 2I⁻`

## Worked example
> [!example] Worked example
> Zn²⁺/Zn (−0.76 V) and Cu²⁺/Cu (+0.34 V): E(cell) = 0.34 − (−0.76) = **1.10 V**; zinc is oxidised.

## Exam tips
- Anticlockwise rule: the more positive half-equation goes forwards.
- Fuel cells need a constant supply of fuel and oxygen.

## Questions
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qx", {"field": "physical", "topic": "Electrochemistry"})
```


> [!pagefoot]
> [[Energetics|← Energetics]] · [[Physical|Physical topics]]
