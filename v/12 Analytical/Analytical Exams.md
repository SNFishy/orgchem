---
cssclasses: ["oc-wide", "oc-site", "oc-hub", "oc-field-analytical"]
field: "analytical"
tags: ["oc/hub"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Analytical", "Analytical"], [null, "Exams"]]})
```

# 📈 Analytical exams

> [!lede]
> Six full papers in the OCR A style, each with a mark scheme and auto-marking, plus 30-mark mini papers built from the analytical question bank.

## Full papers
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/cards", {"items": [["Analytical Paper 1", "📝", "AN1 · Mass spectrometry and infrared spectroscopy · 100 marks · 135 min"], ["Analytical Paper 2", "📝", "AN2 · NMR spectroscopy · 100 marks · 135 min"], ["Analytical Paper 3", "📝", "AN3 · Combined techniques and structure determination · 100 marks · 135 min"], ["Analytical Paper 4", "📝", "AN4 · Chromatography and organic tests · 100 marks · 135 min"], ["Analytical Paper 5", "📝", "AN5 · Practical skills, uncertainty and analysis · 100 marks · 135 min"], ["Analytical Paper 6", "⭐", "AN6 · Challenge paper: beyond the spec (Olympiad and first-year university) · 100 marks · 135 min"]]})
```


## Mini papers
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fmini", {"bank": "_Data/qbank-analytical.json", "field": "analytical", "label": "analytical", "n": 8})
```


## Topic questions
- [[Mass spectrometry Questions|Mass spectrometry]]
- [[Infrared spectroscopy Questions|Infrared spectroscopy]]
- [[NMR spectroscopy Questions|NMR spectroscopy]]
- [[Combined techniques Questions|Combined techniques]]
- [[Chromatography Questions|Chromatography]]
- [[Organic tests Questions|Organic tests]]
- [[Practical skills Questions|Practical skills]]
- [[Uncertainty and errors Questions|Uncertainty and errors]]

> [!pagefoot]
> [[Analytical|← Analytical topics]] [[Exam Prep|All exams]]
