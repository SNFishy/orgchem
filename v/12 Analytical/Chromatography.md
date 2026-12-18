---
cssclasses: ["oc-wide", "oc-site", "oc-tabbed", "oc-field-analytical"]
tags: ["oc/field/analytical"]
field: analytical
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Analytical", "Analytical"], [null, "Chromatography"]]})
```

> [!tabs]
> **Overview** [[75 Source Notes|Textbook]] [[75 Simple Notes|Simple]] [[75 Flashcards|Flashcards]] [[75 Practice Questions|Questions]] [[75 Exam Paper|Paper]] [[74 Simple Notes|◀ 4]] [[76 Simple Notes|6 ▶]]

# 🧻 Chromatography

> [!lede]
> TLC, Rf values and gas chromatography with retention times. <span class='oc-spec'>Spec 6.3.1</span>

## Notes
- All chromatography has a **stationary phase** and a **mobile phase**; components separate by different **adsorption** (TLC) or **solubility/partition** (GC).
- **TLC**: a plate coated with silica or alumina; Rf = distance moved by spot ÷ distance moved by solvent front. Compare Rf values with known substances under the same conditions.
- **Gas chromatography**: an inert carrier gas (mobile) through a column with a liquid stationary phase. **Retention time** identifies a component; **peak area** shows the relative amount. Often coupled to MS (GC–MS) for identification.

## Key equations
- `Rf = distance moved by spot ÷ distance moved by solvent front`

## Exam tips
- Similar compounds can have similar Rf values.
- Calibration curves turn GC peak areas into concentrations.

## Questions
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qx", {"field": "analytical", "topic": "Chromatography"})
```


> [!pagefoot]
> [[Combined techniques|← Combined techniques]] · [[Analytical|Analytical topics]] · [[Organic tests|Organic tests →]]
