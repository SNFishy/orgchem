---
cssclasses: ["oc-wide", "oc-site", "oc-hub", "oc-field-biochem"]
field: "biochem"
tags: ["oc/exam-prep"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Biochemistry", "Biochemistry"], [null, "Exams"]]})
```

> [!subnav]
> **Overview** [[Biochemistry Paper 1|Full Papers]] [[Mini Papers|Mini Papers]] [[Mock Exams|Mock]] [[Exam Prep|All exams]] [[Mistake Log|Mistake Log]]

# Biochemistry exams

> [!lede]
> 6 OCR-style 100-mark papers and 7 topic papers

> [!about]- How this page works
> Type your answers straight into any paper: each part is auto-marked against the mark scheme, you can change any mark, and the total fills itself in. Tick a box below each time you finish a go at a paper and type your score, up to 5 goes each. The mini paper button builds a fresh 30-mark paper from the biochemistry question bank.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/cards", {"items": [["Biochemistry Paper 1", "📝", "6 full 100-mark papers"], ["Mini Papers", "⏱️", "30 min, 30 marks, mixed"], ["Mock Exams", "⏱️", "Pick topics + length, grade estimate"], ["Question Bank", "❓", "142 biochemistry questions"], ["Biochemistry", "📚", "7 topics with notes, cards and questions"], ["Mistake Log", "🧾", "Every question you dropped marks on"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {summary: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/exam-prep", {"papers": "all", "field": "biochem", "modules": [{"code": "BCG1", "name": "Biomolecules · topics 1–4", "short": "Biomolecules", "icon": "🧱", "color": "#60a5fa", "ch": [81, 84]}, {"code": "BCG2", "name": "How life works · topics 5–7", "short": "How life works", "icon": "🔬", "color": "#34d399", "ch": [85, 87]}, {"code": "BCFULL", "name": "Full 100-mark papers", "short": "Full papers", "icon": "📝", "color": "#f5c542", "syn": true}], "extra": [{"code": "BC1", "paper": "13 Biochemistry/Papers/Biochemistry Paper 1.md", "ms": "13 Biochemistry/Papers/Biochemistry Paper 1 Mark Scheme.md", "title": "Amino acids, proteins and enzymes", "chapter": null}, {"code": "BC2", "paper": "13 Biochemistry/Papers/Biochemistry Paper 2.md", "ms": "13 Biochemistry/Papers/Biochemistry Paper 2 Mark Scheme.md", "title": "Carbohydrates and lipids", "chapter": null}, {"code": "BC3", "paper": "13 Biochemistry/Papers/Biochemistry Paper 3.md", "ms": "13 Biochemistry/Papers/Biochemistry Paper 3 Mark Scheme.md", "title": "Nucleic acids and medicinal chemistry", "chapter": null}, {"code": "BC4", "paper": "13 Biochemistry/Papers/Biochemistry Paper 4.md", "ms": "13 Biochemistry/Papers/Biochemistry Paper 4 Mark Scheme.md", "title": "Metabolism and energy", "chapter": null}, {"code": "BC5", "paper": "13 Biochemistry/Papers/Biochemistry Paper 5.md", "ms": "13 Biochemistry/Papers/Biochemistry Paper 5 Mark Scheme.md", "title": "Synoptic biochemistry (mixed topics)", "chapter": null}, {"code": "BC6", "paper": "13 Biochemistry/Papers/Biochemistry Paper 6.md", "ms": "13 Biochemistry/Papers/Biochemistry Paper 6 Mark Scheme.md", "title": "Challenge paper: beyond the spec (Olympiad and first-year university)", "chapter": null}]})
```


## Mini papers
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fmini", {"bank": "_Data/qbank-biochem.json", "field": "biochem", "label": "biochemistry", "n": 7})
```


> [!pagefoot]
> [[Biochemistry|← Biochemistry topics]] [[Exam Prep|All exams]]
