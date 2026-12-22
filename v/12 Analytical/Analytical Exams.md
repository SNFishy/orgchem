---
cssclasses: ["oc-wide", "oc-site", "oc-hub", "oc-field-analytical"]
field: "analytical"
tags: ["oc/exam-prep"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Analytical", "Analytical"], [null, "Exams"]]})
```

> [!subnav]
> **Overview** [[Analytical Paper 1|Full Papers]] [[Mini Papers|Mini Papers]] [[Mock Exams|Mock]] [[Exam Prep|All exams]] [[Mistake Log|Mistake Log]]

# Analytical exams

> [!lede]
> 6 OCR-style 100-mark papers and 8 topic papers

> [!about]- How this page works
> Type your answers straight into any paper: each part is auto-marked against the mark scheme, you can change any mark, and the total fills itself in. Tick a box below each time you finish a go at a paper and type your score, up to 5 goes each. The mini paper button builds a fresh 30-mark paper from the analytical question bank.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/cards", {"items": [["Analytical Paper 1", "📝", "6 full 100-mark papers"], ["Mini Papers", "⏱️", "30 min, 30 marks, mixed"], ["Mock Exams", "⏱️", "Pick topics + length, grade estimate"], ["Question Bank", "❓", "165 analytical questions"], ["Analytical", "📚", "8 topics with notes, cards and questions"], ["Mistake Log", "🧾", "Every question you dropped marks on"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {summary: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/exam-prep", {"papers": "all", "field": "analytical", "modules": [{"code": "ANG1", "name": "Spectroscopy · topics 1–4", "short": "Spectroscopy", "icon": "🧱", "color": "#60a5fa", "ch": [71, 74]}, {"code": "ANG2", "name": "Separation and tests · topics 5–6", "short": "Separation and tests", "icon": "🔬", "color": "#34d399", "ch": [75, 76]}, {"code": "ANG3", "name": "Practical skills · topics 7–8", "short": "Practical skills", "icon": "⚗️", "color": "#f472b6", "ch": [77, 78]}, {"code": "ANFULL", "name": "Full 100-mark papers", "short": "Full papers", "icon": "📝", "color": "#f5c542", "syn": true}], "extra": [{"code": "AN1", "paper": "12 Analytical/Papers/Analytical Paper 1.md", "ms": "12 Analytical/Papers/Analytical Paper 1 Mark Scheme.md", "title": "Mass spectrometry and infrared spectroscopy", "chapter": null}, {"code": "AN2", "paper": "12 Analytical/Papers/Analytical Paper 2.md", "ms": "12 Analytical/Papers/Analytical Paper 2 Mark Scheme.md", "title": "NMR spectroscopy", "chapter": null}, {"code": "AN3", "paper": "12 Analytical/Papers/Analytical Paper 3.md", "ms": "12 Analytical/Papers/Analytical Paper 3 Mark Scheme.md", "title": "Combined techniques and structure determination", "chapter": null}, {"code": "AN4", "paper": "12 Analytical/Papers/Analytical Paper 4.md", "ms": "12 Analytical/Papers/Analytical Paper 4 Mark Scheme.md", "title": "Chromatography and organic tests", "chapter": null}, {"code": "AN5", "paper": "12 Analytical/Papers/Analytical Paper 5.md", "ms": "12 Analytical/Papers/Analytical Paper 5 Mark Scheme.md", "title": "Practical skills, uncertainty and analysis", "chapter": null}, {"code": "AN6", "paper": "12 Analytical/Papers/Analytical Paper 6.md", "ms": "12 Analytical/Papers/Analytical Paper 6 Mark Scheme.md", "title": "Challenge paper: beyond the spec (Olympiad and first-year university)", "chapter": null}]})
```


## Mini papers
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fmini", {"bank": "_Data/qbank-analytical.json", "field": "analytical", "label": "analytical", "n": 8})
```


> [!pagefoot]
> [[Analytical|← Analytical topics]] [[Exam Prep|All exams]]
