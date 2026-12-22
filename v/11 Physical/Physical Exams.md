---
cssclasses: ["oc-wide", "oc-site", "oc-hub", "oc-field-physical"]
field: "physical"
tags: ["oc/exam-prep"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Physical", "Physical"], [null, "Exams"]]})
```

> [!subnav]
> **Overview** [[Physical Paper 1|Full Papers]] [[Mini Papers|Mini Papers]] [[Mock Exams|Mock]] [[Exam Prep|All exams]] [[Mistake Log|Mistake Log]]

# Physical exams

> [!lede]
> 6 OCR-style 100-mark papers and 15 topic papers

> [!about]- How this page works
> Type your answers straight into any paper: each part is auto-marked against the mark scheme, you can change any mark, and the total fills itself in. Tick a box below each time you finish a go at a paper and type your score, up to 5 goes each. The mini paper button builds a fresh 30-mark paper from the physical question bank.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/cards", {"items": [["Physical Paper 1", "📝", "6 full 100-mark papers"], ["Mini Papers", "⏱️", "30 min, 30 marks, mixed"], ["Mock Exams", "⏱️", "Pick topics + length, grade estimate"], ["Question Bank", "❓", "296 physical questions"], ["Physical", "📚", "15 topics with notes, cards and questions"], ["Mistake Log", "🧾", "Every question you dropped marks on"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {summary: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/exam-prep", {"papers": "all", "field": "physical", "modules": [{"code": "PHG1", "name": "Foundations · topics 1–4", "short": "Foundations", "icon": "🧱", "color": "#60a5fa", "ch": [51, 54]}, {"code": "PHG2", "name": "Electrons and bonding · topics 5–9", "short": "Electrons and bonding", "icon": "🔬", "color": "#34d399", "ch": [55, 59]}, {"code": "PHG3", "name": "Energy, rates and equilibrium · topics 10–12", "short": "Energy, rates and equilibrium", "icon": "⚗️", "color": "#f472b6", "ch": [60, 62]}, {"code": "PHG4", "name": "A2 physical chemistry · topics 13–15", "short": "A2 physical chemistry", "icon": "🧪", "color": "#fb923c", "ch": [63, 65]}, {"code": "PHFULL", "name": "Full 100-mark papers", "short": "Full papers", "icon": "📝", "color": "#f5c542", "syn": true}], "extra": [{"code": "PH1", "paper": "11 Physical/Papers/Physical Paper 1.md", "ms": "11 Physical/Papers/Physical Paper 1 Mark Scheme.md", "title": "Atoms, moles, acids and redox", "chapter": null}, {"code": "PH2", "paper": "11 Physical/Papers/Physical Paper 2.md", "ms": "11 Physical/Papers/Physical Paper 2 Mark Scheme.md", "title": "Electrons, bonding, shapes and intermolecular forces", "chapter": null}, {"code": "PH3", "paper": "11 Physical/Papers/Physical Paper 3.md", "ms": "11 Physical/Papers/Physical Paper 3 Mark Scheme.md", "title": "Enthalpy, rates and equilibrium", "chapter": null}, {"code": "PH4", "paper": "11 Physical/Papers/Physical Paper 4.md", "ms": "11 Physical/Papers/Physical Paper 4 Mark Scheme.md", "title": "pH, buffers, lattice enthalpy, entropy and electrode potentials", "chapter": null}, {"code": "PH5", "paper": "11 Physical/Papers/Physical Paper 5.md", "ms": "11 Physical/Papers/Physical Paper 5 Mark Scheme.md", "title": "Mixed physical chemistry (synoptic)", "chapter": null}, {"code": "PH6", "paper": "11 Physical/Papers/Physical Paper 6.md", "ms": "11 Physical/Papers/Physical Paper 6 Mark Scheme.md", "title": "Challenge paper: beyond the spec (Olympiad and first-year university)", "chapter": null}]})
```


## Mini papers
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fmini", {"bank": "_Data/qbank-physical.json", "field": "physical", "label": "physical", "n": 15})
```


> [!pagefoot]
> [[Physical|← Physical topics]] [[Exam Prep|All exams]]
