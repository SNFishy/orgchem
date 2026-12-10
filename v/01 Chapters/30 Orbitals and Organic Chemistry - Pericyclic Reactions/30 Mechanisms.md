---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 30
page: "mechanisms"
mechanisms: 14
tags: ["oc/ch30", "oc/mechanisms", "mech/acid-base", "mech/addition-other", "mech/biological-enzymatic", "mech/pericyclic", "mech/rearrangement", "mech/tautomerism"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 30"]]})
```

> [!tabs]
> [[30 Source Notes|Source]] [[30 Simple Notes|Simple]] **Mechanisms** [[30 Flashcards|Flashcards]] [[30 Practice Questions|Questions]] [[30 Exam Paper|Paper]] [[30 Definitions|Defs]] [[30 Equations|Eqns]] [[29 Mechanisms|◀ 29]] [[31 Mechanisms|31 ▶]]

# 30 · Mechanisms

> [!lede]
> Every mechanism in chapter 30, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 30, strip: true})
```

> [!hero] 14 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (14)
> - [[#Thermal 6π electrocyclic ring-closure of (2E,4Z,6E)-octa-2,4,6-triene (disrotatory)|Thermal 6π electrocyclic ring-closure of (2E,4Z,6E)-octa-2,4,6-triene (disrotatory)]]
> - [[#Photochemical 6π electrocyclic ring-closure of (2E,4Z,6E)-octa-2,4,6-triene (conrotatory)|Photochemical 6π electrocyclic ring-closure of (2E,4Z,6E)-octa-2,4,6-triene (conrotatory)]]
> - [[#Thermal 4π electrocyclic ring-opening of trans-3,4-dimethylcyclobutene (conrotatory)|Thermal 4π electrocyclic ring-opening of trans-3,4-dimethylcyclobutene (conrotatory)]]
> - [[#Photochemical 4π electrocyclic ring-closure of (2E,4E)-hexa-2,4-diene (disrotatory)|Photochemical 4π electrocyclic ring-closure of (2E,4E)-hexa-2,4-diene (disrotatory)]]
> - [[#Diels–Alder [4 + 2] cycloaddition of buta-1,3-diene and diethyl maleate (suprafacial, stereospecific)|Diels–Alder [4 + 2] cycloaddition of buta-1,3-diene and diethyl maleate (suprafacial, stereospecific)]]
> - [[#Photochemical [2 + 2] cycloaddition of cyclohex-2-enone and 2-methylpropene|Photochemical [2 + 2] cycloaddition of cyclohex-2-enone and 2-methylpropene]]
> - [[#Suprafacial [1,5] sigmatropic deuterium shift in 5,5,5-trideuterio-(3Z)-penta-1,3-diene|Suprafacial [1,5] sigmatropic deuterium shift in 5,5,5-trideuterio-(3Z)-penta-1,3-diene]]
> - [[#[1,5] sigmatropic hydrogen shift in 5-methylcyclopenta-1,3-diene|[1,5] sigmatropic hydrogen shift in 5-methylcyclopenta-1,3-diene]]
> - [[#Claisen rearrangement of allyl phenyl ether to 2-allylphenol|Claisen rearrangement of allyl phenyl ether to 2-allylphenol]]
> - [[#Claisen rearrangement of allyl vinyl ether to pent-4-enal|Claisen rearrangement of allyl vinyl ether to pent-4-enal]]
> - [[#Cope rearrangement of (5E)-hepta-1,5-diene ⇌ 3-methylhexa-1,5-diene|Cope rearrangement of (5E)-hepta-1,5-diene ⇌ 3-methylhexa-1,5-diene]]
> - [[#Anionic oxy-Cope rearrangement of hexa-1,5-dien-3-ol (KH, then H₃O⁺) to hex-5-enal|Anionic oxy-Cope rearrangement of hexa-1,5-dien-3-ol (KH, then H₃O⁺) to hex-5-enal]]
> - [[#Biosynthesis of phenylpyruvate: Claisen rearrangement of chorismate to prephenate, then decarboxylation–dehydration|Biosynthesis of phenylpyruvate: Claisen rearrangement of chorismate to prephenate, then decarboxylation–dehydration]]
> - [[#Formation of vitamin D: photochemical 6π ring-opening then thermal [1,7] H shift (truncated model)|Formation of vitamin D: photochemical 6π ring-opening then thermal [1,7] H shift (truncated model)]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch30-octatriene-thermal-electrocyclisation", "name": "Thermal 6π electrocyclic ring-closure of (2E,4Z,6E)-octa-2,4,6-triene (disrotatory)", "mols": [{"sdf": "07 Molecules/sdf/164dd8fe5b.sdf", "svg": "07 Molecules/_svg/164dd8fe5b.svg", "name": "(2E,4Z,6E)-octa-2,4,6-triene", "role": "reactant", "dashed": [], "note": "07 Molecules/(2E,4Z,6E)-octa-2,4,6-triene"}, {"sdf": "07 Molecules/sdf/46f07d7b52.sdf", "svg": "07 Molecules/_svg/46f07d7b52.svg", "name": "cis-5,6-dimethylcyclohexa-1,3-diene", "role": "product", "dashed": [], "note": "07 Molecules/cis-5,6-dimethylcyclohexa-1,3-diene"}, {"sdf": "07 Molecules/sdf/6660ff2f30.sdf", "svg": "07 Molecules/_svg/6660ff2f30.svg", "name": "Disrotatory 6-membered cyclic TS (C2···C7 bond forming)", "role": "transition state", "dashed": [[1, 6]], "note": "07 Molecules/Disrotatory 6-membered cyclic TS (C2···C7 bond forming)"}]}, {"id": "ch30-octatriene-photochemical-electrocyclisation", "name": "Photochemical 6π electrocyclic ring-closure of (2E,4Z,6E)-octa-2,4,6-triene (conrotatory)", "mols": [{"sdf": "07 Molecules/sdf/164dd8fe5b.sdf", "svg": "07 Molecules/_svg/164dd8fe5b.svg", "name": "(2E,4Z,6E)-octa-2,4,6-triene", "role": "reactant", "dashed": [], "note": "07 Molecules/(2E,4Z,6E)-octa-2,4,6-triene"}, {"sdf": "07 Molecules/sdf/05b279c673.sdf", "svg": "07 Molecules/_svg/05b279c673.svg", "name": "trans-5,6-dimethylcyclohexa-1,3-diene", "role": "product", "dashed": [], "note": "07 Molecules/trans-5,6-dimethylcyclohexa-1,3-diene"}, {"sdf": "07 Molecules/sdf/016115c36d.sdf", "svg": "07 Molecules/_svg/016115c36d.svg", "name": "Conrotatory 6-membered cyclic TS (excited state)", "role": "transition state", "dashed": [[1, 6]], "note": "07 Molecules/Conrotatory 6-membered cyclic TS (excited state)"}]}, {"id": "ch30-dimethylcyclobutene-thermal-ring-opening", "name": "Thermal 4π electrocyclic ring-opening of trans-3,4-dimethylcyclobutene (conrotatory)", "mols": [{"sdf": "07 Molecules/sdf/4fbf5c6c16.sdf", "svg": "07 Molecules/_svg/4fbf5c6c16.svg", "name": "trans-3,4-dimethylcyclobut-1-ene", "role": "reactant", "dashed": [], "note": "07 Molecules/trans-3,4-dimethylcyclobut-1-ene"}, {"sdf": "07 Molecules/sdf/f8466f3528.sdf", "svg": "07 Molecules/_svg/f8466f3528.svg", "name": "(2E,4E)-hexa-2,4-diene", "role": "product", "dashed": [], "note": "07 Molecules/(2E,4E)-hexa-2,4-diene"}, {"sdf": "07 Molecules/sdf/d18e86d5a2.sdf", "svg": "07 Molecules/_svg/d18e86d5a2.svg", "name": "Conrotatory cyclic TS (C3···C4 σ bond breaking)", "role": "transition state", "dashed": [[2, 4]], "note": "07 Molecules/Conrotatory cyclic TS (C3···C4 σ bond breaking)"}]}, {"id": "ch30-hexadiene-photochemical-ring-closure", "name": "Photochemical 4π electrocyclic ring-closure of (2E,4E)-hexa-2,4-diene (disrotatory)", "mols": [{"sdf": "07 Molecules/sdf/f8466f3528.sdf", "svg": "07 Molecules/_svg/f8466f3528.svg", "name": "(2E,4E)-hexa-2,4-diene", "role": "reactant", "dashed": [], "note": "07 Molecules/(2E,4E)-hexa-2,4-diene"}, {"sdf": "07 Molecules/sdf/5c27266b25.sdf", "svg": "07 Molecules/_svg/5c27266b25.svg", "name": "cis-3,4-dimethylcyclobut-1-ene", "role": "product", "dashed": [], "note": "07 Molecules/cis-3,4-dimethylcyclobut-1-ene"}, {"sdf": "07 Molecules/sdf/2ff349222e.sdf", "svg": "07 Molecules/_svg/2ff349222e.svg", "name": "Disrotatory 4-membered cyclic TS (excited state)", "role": "transition state", "dashed": [[2, 4]], "note": "07 Molecules/Disrotatory 4-membered cyclic TS (excited state)"}]}, {"id": "ch30-diels-alder-maleate", "name": "Diels–Alder [4 + 2] cycloaddition of buta-1,3-diene and diethyl maleate (suprafacial, stereospecific)", "mols": [{"sdf": "07 Molecules/sdf/df1f2b7087.sdf", "svg": "07 Molecules/_svg/df1f2b7087.svg", "name": "buta-1,3-diene", "role": "reactant", "dashed": [], "note": "07 Molecules/buta-1,3-diene"}, {"sdf": "07 Molecules/sdf/814d3487cd.sdf", "svg": "07 Molecules/_svg/814d3487cd.svg", "name": "diethyl maleate", "role": "reactant", "dashed": [], "note": "07 Molecules/diethyl maleate"}, {"sdf": "07 Molecules/sdf/95a8571a34.sdf", "svg": "07 Molecules/_svg/95a8571a34.svg", "name": "diethyl cis-cyclohex-4-ene-1,2-dicarboxylate", "role": "product", "dashed": [], "note": "07 Molecules/diethyl cis-cyclohex-4-ene-1,2-dicarboxylate"}, {"sdf": "07 Molecules/sdf/3411016961.sdf", "svg": "07 Molecules/_svg/3411016961.svg", "name": "Boat-like suprafacial [4 + 2] TS (two σ bonds forming)", "role": "transition state", "dashed": [[0, 10], [3, 4]], "note": "07 Molecules/Boat-like suprafacial [4 + 2] TS (two σ bonds forming)"}]}, {"id": "ch30-photochemical-2-2-cycloaddition", "name": "Photochemical [2 + 2] cycloaddition of cyclohex-2-enone and 2-methylpropene", "mols": [{"sdf": "07 Molecules/sdf/a1181b2e79.sdf", "svg": "07 Molecules/_svg/a1181b2e79.svg", "name": "cyclohex-2-en-1-one", "role": "reactant", "dashed": [], "note": "07 Molecules/cyclohex-2-en-1-one"}, {"sdf": "07 Molecules/sdf/62b5354df5.sdf", "svg": "07 Molecules/_svg/62b5354df5.svg", "name": "2-methylpropene", "role": "reagent", "dashed": [], "note": "07 Molecules/2-methylpropene"}, {"sdf": "07 Molecules/sdf/c6a5e40f3a.sdf", "svg": "07 Molecules/_svg/c6a5e40f3a.svg", "name": "7,7-dimethylbicyclo[4.2.0]octan-2-one (cis-fused)", "role": "product", "dashed": [], "note": "07 Molecules/7,7-dimethylbicyclo[4.2.0]octan-2-one (cis-fused)"}, {"sdf": "07 Molecules/sdf/280d666eaa.sdf", "svg": "07 Molecules/_svg/280d666eaa.svg", "name": "Suprafacial [2 + 2] TS sketch (two σ bonds forming)", "role": "transition state", "dashed": [[5, 6], [10, 9]], "note": "07 Molecules/Suprafacial [2 + 2] TS sketch (two σ bonds forming)"}]}, {"id": "ch30-1-5-hydrogen-shift-pentadiene", "name": "Suprafacial [1,5] sigmatropic deuterium shift in 5,5,5-trideuterio-(3Z)-penta-1,3-diene", "mols": [{"sdf": "07 Molecules/sdf/b66978d0a3.sdf", "svg": "07 Molecules/_svg/b66978d0a3.svg", "name": "5,5,5-trideuterio-(3Z)-penta-1,3-diene", "role": "reactant", "dashed": [], "note": "07 Molecules/5,5,5-trideuterio-(3Z)-penta-1,3-diene"}, {"sdf": "07 Molecules/sdf/ac16298991.sdf", "svg": "07 Molecules/_svg/ac16298991.svg", "name": "1,1,5-trideuterio-(2Z)-penta-1,3-diene (same diene, label moved)", "role": "product", "dashed": [], "note": "07 Molecules/1,1,5-trideuterio-(2Z)-penta-1,3-diene (same diene, label moved)"}, {"sdf": "07 Molecules/sdf/d3d53505da.sdf", "svg": "07 Molecules/_svg/d3d53505da.svg", "name": "Cyclic 6-centre TS: D bridging C1 and C5 on one face", "role": "transition state", "dashed": [[4, 7], [7, 0]], "note": "07 Molecules/Cyclic 6-centre TS - D bridging C1 and C5 on one face"}]}, {"id": "ch30-1-5-hydrogen-shift-methylcyclopentadiene", "name": "[1,5] sigmatropic hydrogen shift in 5-methylcyclopenta-1,3-diene", "mols": [{"sdf": "07 Molecules/sdf/30f4711f58.sdf", "svg": "07 Molecules/_svg/30f4711f58.svg", "name": "5-methylcyclopenta-1,3-diene", "role": "reactant", "dashed": [], "note": "07 Molecules/5-methylcyclopenta-1,3-diene"}, {"sdf": "07 Molecules/sdf/54d432e3ce.sdf", "svg": "07 Molecules/_svg/54d432e3ce.svg", "name": "1-methylcyclopenta-1,3-diene", "role": "product", "dashed": [], "note": "07 Molecules/1-methylcyclopenta-1,3-diene"}, {"sdf": "07 Molecules/sdf/cf33853da2.sdf", "svg": "07 Molecules/_svg/cf33853da2.svg", "name": "[1,5] H-shift TS (H bridging C5 and C1 on one face)", "role": "transition state", "dashed": [[1, 6], [6, 5]], "note": "07 Molecules/[1,5] H-shift TS (H bridging C5 and C1 on one face)"}]}, {"id": "ch30-claisen-allyl-phenyl-ether", "name": "Claisen rearrangement of allyl phenyl ether to 2-allylphenol", "mols": [{"sdf": "07 Molecules/sdf/99ea8cb210.sdf", "svg": "07 Molecules/_svg/99ea8cb210.svg", "name": "allyl phenyl ether", "role": "reactant", "dashed": [], "note": "07 Molecules/allyl phenyl ether"}, {"sdf": "07 Molecules/sdf/2d4c6c4c4a.sdf", "svg": "07 Molecules/_svg/2d4c6c4c4a.svg", "name": "6-allylcyclohexa-2,4-dien-1-one", "role": "intermediate", "dashed": [], "note": "07 Molecules/6-allylcyclohexa-2,4-dienone (keto form)"}, {"sdf": "07 Molecules/sdf/6611e71ba4.sdf", "svg": "07 Molecules/_svg/6611e71ba4.svg", "name": "Chair-like 6-centre TS (O–C breaking, C–C forming)", "role": "transition state", "dashed": [[0, 1], [4, 3]], "note": "07 Molecules/Chair-like 6-centre TS (O–C breaking, C–C forming)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water (proton shuttle)", "role": "catalyst", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/1da203c4ec.sdf", "svg": "07 Molecules/_svg/1da203c4ec.svg", "name": "2-allylphenoxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-allylphenoxide"}, {"sdf": "07 Molecules/sdf/e7f77f7a9a.sdf", "svg": "07 Molecules/_svg/e7f77f7a9a.svg", "name": "2-allylphenol (o-allylphenol)", "role": "product", "dashed": [], "note": "07 Molecules/2-allylphenol (enol form, aromatic)"}]}, {"id": "ch30-claisen-allyl-vinyl-ether", "name": "Claisen rearrangement of allyl vinyl ether to pent-4-enal", "mols": [{"sdf": "07 Molecules/sdf/464396cebf.sdf", "svg": "07 Molecules/_svg/464396cebf.svg", "name": "allyl vinyl ether (3-(ethenyloxy)prop-1-ene)", "role": "reactant", "dashed": [], "note": "07 Molecules/allyl vinyl ether (3-(ethenyloxy)prop-1-ene)"}, {"sdf": "07 Molecules/sdf/2ef0cf3971.sdf", "svg": "07 Molecules/_svg/2ef0cf3971.svg", "name": "pent-4-enal", "role": "product", "dashed": [], "note": "07 Molecules/pent-4-enal"}, {"sdf": "07 Molecules/sdf/e1e1bea905.sdf", "svg": "07 Molecules/_svg/e1e1bea905.svg", "name": "Chair 6-centre TS", "role": "transition state", "dashed": [[2, 3], [0, 5]], "note": "07 Molecules/Chair 6-centre TS"}]}, {"id": "ch30-cope-rearrangement", "name": "Cope rearrangement of (5E)-hepta-1,5-diene ⇌ 3-methylhexa-1,5-diene", "mols": [{"sdf": "07 Molecules/sdf/da2a925c61.sdf", "svg": "07 Molecules/_svg/da2a925c61.svg", "name": "(5E)-hepta-1,5-diene", "role": "reactant", "dashed": [], "note": "07 Molecules/(5E)-hepta-1,5-diene"}, {"sdf": "07 Molecules/sdf/66c16abd53.sdf", "svg": "07 Molecules/_svg/66c16abd53.svg", "name": "3-methylhexa-1,5-diene", "role": "product", "dashed": [], "note": "07 Molecules/3-methylhexa-1,5-diene"}, {"sdf": "07 Molecules/sdf/8e27066b8f.sdf", "svg": "07 Molecules/_svg/8e27066b8f.svg", "name": "Chair TS (two allyl fragments, C3···C4 breaking, C1···C6 forming)", "role": "transition state", "dashed": [[2, 3], [0, 5]], "note": "07 Molecules/Chair TS (two allyl fragments, C3···C4 breaking, C1···C6 forming)"}]}, {"id": "ch30-oxy-cope-rearrangement", "name": "Anionic oxy-Cope rearrangement of hexa-1,5-dien-3-ol (KH, then H₃O⁺) to hex-5-enal", "mols": [{"sdf": "07 Molecules/sdf/9851f7dab9.sdf", "svg": "07 Molecules/_svg/9851f7dab9.svg", "name": "hexa-1,5-dien-3-ol", "role": "reactant", "dashed": [], "note": "07 Molecules/hexa-1,5-dien-3-ol"}, {"sdf": "07 Molecules/sdf/bf9231575a.sdf", "svg": "07 Molecules/_svg/bf9231575a.svg", "name": "hydride ion (from KH)", "role": "reagent", "dashed": [], "note": "07 Molecules/hydride ion (from NaH)"}, {"sdf": "07 Molecules/sdf/9b8ccae1a6.sdf", "svg": "07 Molecules/_svg/9b8ccae1a6.svg", "name": "potassium hexa-1,5-dien-3-olate (alkoxide)", "role": "intermediate", "dashed": [], "note": "07 Molecules/potassium hexa-1,5-dien-3-olate (alkoxide)"}, {"sdf": "07 Molecules/sdf/40b2891efb.sdf", "svg": "07 Molecules/_svg/40b2891efb.svg", "name": "hydrogen", "role": "product", "dashed": [], "note": "07 Molecules/hydrogen"}, {"sdf": "07 Molecules/sdf/7fb80592be.sdf", "svg": "07 Molecules/_svg/7fb80592be.svg", "name": "hexa-1,5-dien-1-olate (enolate)", "role": "intermediate", "dashed": [], "note": "07 Molecules/hexa-1,5-dien-1-olate (enolate)"}, {"sdf": "07 Molecules/sdf/1de5910001.sdf", "svg": "07 Molecules/_svg/1de5910001.svg", "name": "Chair TS of the anionic oxy-Cope", "role": "transition state", "dashed": [[2, 4], [0, 6]], "note": "07 Molecules/Chair TS of the anionic oxy-Cope"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "reagent", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/e97ec1a89e.sdf", "svg": "07 Molecules/_svg/e97ec1a89e.svg", "name": "hex-5-enal", "role": "product", "dashed": [], "note": "07 Molecules/hex-5-enal"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water (Brønsted–Lowry base)", "role": "product", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}]}, {"id": "ch30-chorismate-mutase-claisen", "name": "Biosynthesis of phenylpyruvate: Claisen rearrangement of chorismate to prephenate, then decarboxylation–dehydration", "mols": [{"sdf": "07 Molecules/sdf/616f495ec2.sdf", "svg": "07 Molecules/_svg/616f495ec2.svg", "name": "chorismate", "role": "reactant", "dashed": [], "note": "07 Molecules/chorismate"}, {"sdf": "07 Molecules/sdf/424077f468.sdf", "svg": "07 Molecules/_svg/424077f468.svg", "name": "prephenate", "role": "intermediate", "dashed": [], "note": "07 Molecules/prephenate"}, {"sdf": "07 Molecules/sdf/7e856f8609.sdf", "svg": "07 Molecules/_svg/7e856f8609.svg", "name": "Chair-like Claisen TS (enzyme-bound)", "role": "transition state", "dashed": [[6, 5], [0, 8]], "note": "07 Molecules/Chair-like Claisen TS (enzyme-bound)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "acid catalyst (HA, modelled as H₃O⁺)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/23229b5bf2.sdf", "svg": "07 Molecules/_svg/23229b5bf2.svg", "name": "phenylpyruvate (2-oxo-3-phenylpropanoate)", "role": "product", "dashed": [], "note": "07 Molecules/phenylpyruvate (2-oxo-3-phenylpropanoate)"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide", "role": "product", "dashed": [], "note": "07 Molecules/carbon dioxide"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water (Brønsted–Lowry base)", "role": "product", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}]}, {"id": "ch30-vitamin-d-photochemistry", "name": "Formation of vitamin D: photochemical 6π ring-opening then thermal [1,7] H shift (truncated model)", "mols": [{"sdf": "07 Molecules/sdf/1e8099e792.sdf", "svg": "07 Molecules/_svg/1e8099e792.svg", "name": "7-dehydrocholesterol (truncated model: rings C/D → CH₃)", "role": "reactant", "dashed": [], "note": "07 Molecules/7-dehydrocholesterol (truncated model - rings C-D → CH₃)"}, {"sdf": "07 Molecules/sdf/6230593f89.sdf", "svg": "07 Molecules/_svg/6230593f89.svg", "name": "previtamin D₃ (truncated model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/previtamin D₃ (truncated model)"}, {"sdf": "07 Molecules/sdf/563eab8f94.sdf", "svg": "07 Molecules/_svg/563eab8f94.svg", "name": "Ring-opening TS (C9···C10 σ bond breaking, conrotatory)", "role": "transition state", "dashed": [[7, 4]], "note": "07 Molecules/Ring-opening TS (C9···C10 σ bond breaking, conrotatory)"}, {"sdf": "07 Molecules/sdf/55c8e0b2f0.sdf", "svg": "07 Molecules/_svg/55c8e0b2f0.svg", "name": "cholecalciferol, vitamin D₃ (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/cholecalciferol, vitamin D₃ (truncated model)"}, {"sdf": "07 Molecules/sdf/acb2ef036c.sdf", "svg": "07 Molecules/_svg/acb2ef036c.svg", "name": "Helical 8-centre TS for the antarafacial [1,7] H shift", "role": "transition state", "dashed": [[14, 13], [13, 11]], "note": "07 Molecules/Helical 8-centre TS for the antarafacial [1,7] H shift"}]}]})
```


## Thermal 6π electrocyclic ring-closure of (2E,4Z,6E)-octa-2,4,6-triene (disrotatory)

<div class="mx-meta"><b>pericyclic</b> · heat (thermal, ground state) · §30.2–30.3</div>
<div class="mx-eq">(2E,4Z,6E)-octa-2,4,6-triene → cis-5,6-dimethylcyclohexa-1,3-diene</div>

Three electron pairs (two π bonds become π bonds in new positions, one π bond becomes the new σ bond) reorganise in one concerted step through a cyclic transition state. The ground-state HOMO of a triene (ψ3) has like-signed terminal lobes on the same face, so the ends rotate in opposite directions (disrotatory) and the two outward-pointing methyl groups end up cis.

> [!why] Key points
> Rule: thermal + odd number of electron pairs (3) → disrotatory.
> (2E,4Z,6Z)-octatriene gives trans-5,6-dimethylcyclohexa-1,3-diene by the same disrotatory motion (one methyl now points inwards).
> The triene ⇌ cyclohexadiene equilibrium favours the ring (a new σ bond replaces a weaker π bond, and a six-membered ring has little strain).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch30-octatriene-thermal-electrocyclisation"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted disrotatory ring-closure (6 π electrons)
> ![[mech-ch30-octatriene-thermal-electrocyclisation-s1-a2ae23c2a5.svg]]
> > [!step] Electrons
> > The C2=C3 π electrons move to C3=C4, the C4=C5 π electrons move to C5=C6, and the C6=C7 π electrons form the new C7–C2 σ bond – all at once, round a six-membered cyclic array. C2 and C7 rotate in opposite directions (one clockwise, one anticlockwise) so that the like-signed lobes of ψ3 overlap; both methyls (which point 'outwards' in the E,E-termini) finish on the same face.
>
> *3D:* [[07 Molecules/(2E,4Z,6E)-octa-2,4,6-triene|(2E,4Z,6E)-octa-2,4,6-triene]] · [[07 Molecules/cis-5,6-dimethylcyclohexa-1,3-diene|cis-5,6-dimethylcyclohexa-1,3-diene]] · [[07 Molecules/Disrotatory 6-membered cyclic TS (C2···C7 bond forming)|Disrotatory 6-membered cyclic TS (C2···C7 bond forming)]]


## Photochemical 6π electrocyclic ring-closure of (2E,4Z,6E)-octa-2,4,6-triene (conrotatory)

<div class="mx-meta"><b>pericyclic</b> · hν (UV light) · UV irradiation (excited state) · §30.4</div>
<div class="mx-eq">(2E,4Z,6E)-octa-2,4,6-triene → trans-5,6-dimethylcyclohexa-1,3-diene</div>

Absorbing a UV photon promotes one electron from ψ3 to ψ4*, which becomes the HOMO of the excited state. ψ4* has like-signed terminal lobes on opposite faces, so the ends must rotate in the same direction (conrotatory) – the opposite of the thermal reaction – and the methyls end up trans.

> [!why] Key points
> Rule: photochemical + odd number of electron pairs → conrotatory.
> Thermal and photochemical electrocyclic reactions of the same polyene always give opposite stereochemistry, because the ground-state HOMO and excited-state HOMO have opposite terminal symmetry.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch30-octatriene-photochemical-electrocyclisation"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted conrotatory ring-closure from the excited state
> ![[mech-ch30-octatriene-photochemical-electrocyclisation-s1-38f5ca949d.svg]]
> > [!step] Electrons
> > Same bond changes as the thermal reaction (C2=C3 → C3=C4, C4=C5 → C5=C6, C6=C7 → new C7–C2 σ bond), but now C2 and C7 rotate in the same direction (both clockwise or both anticlockwise) so that the like-signed lobes of the excited-state HOMO ψ4* overlap. One methyl rotates up while the other rotates down: trans product.
>
> *3D:* [[07 Molecules/(2E,4Z,6E)-octa-2,4,6-triene|(2E,4Z,6E)-octa-2,4,6-triene]] · [[07 Molecules/trans-5,6-dimethylcyclohexa-1,3-diene|trans-5,6-dimethylcyclohexa-1,3-diene]] · [[07 Molecules/Conrotatory 6-membered cyclic TS (excited state)|Conrotatory 6-membered cyclic TS (excited state)]]


## Thermal 4π electrocyclic ring-opening of trans-3,4-dimethylcyclobutene (conrotatory)

<div class="mx-meta"><b>pericyclic</b> · heat (thermal) · §30.3</div>
<div class="mx-eq">trans-3,4-dimethylcyclobutene → (2E,4E)-hexa-2,4-diene</div>

The strained cyclobutene ring opens by breaking the C3–C4 σ bond. Two electron pairs reorganise, and the ground-state HOMO of the diene (ψ2) has like-signed terminal lobes on opposite faces, so the reaction is conrotatory. Both methyls rotate outwards, giving the E,E-diene.

> [!why] Key points
> Rule: thermal + even number of electron pairs (2) → conrotatory.
> cis-3,4-Dimethylcyclobutene gives (2E,4Z)-hexa-2,4-diene by the same conrotatory motion (one methyl in, one out).
> The diene ⇌ cyclobutene equilibrium lies on the diene side (ring strain ≈ 110 kJ mol⁻¹), so the thermal reaction is seen as a ring-opening.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch30-dimethylcyclobutene-thermal-ring-opening"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted conrotatory ring-opening (4 electrons)
> ![[mech-ch30-dimethylcyclobutene-thermal-ring-opening-s1-13c1a0e39d.svg]]
> > [!step] Electrons
> > The C3–C4 σ bonding pair becomes the new C4=C1 π bond, while the old C1=C2 π electrons move into C2=C3. C3 and C4 rotate in the same sense (conrotatory). In the trans isomer, rotating both methyls outwards gives (2E,4E)-hexa-2,4-diene; the alternative conrotation (both inwards) would give the crowded 2Z,4Z isomer and is not seen.
>
> *3D:* [[07 Molecules/trans-3,4-dimethylcyclobut-1-ene|trans-3,4-dimethylcyclobut-1-ene]] · [[07 Molecules/(2E,4E)-hexa-2,4-diene|(2E,4E)-hexa-2,4-diene]] · [[07 Molecules/Conrotatory cyclic TS (C3···C4 σ bond breaking)|Conrotatory cyclic TS (C3···C4 σ bond breaking)]]


## Photochemical 4π electrocyclic ring-closure of (2E,4E)-hexa-2,4-diene (disrotatory)

<div class="mx-meta"><b>pericyclic</b> · hν (UV light) · UV irradiation · §30.4</div>
<div class="mx-eq">(2E,4E)-hexa-2,4-diene → cis-3,4-dimethylcyclobutene</div>

UV light promotes an electron from ψ2 to ψ3*. The excited-state HOMO ψ3* has like-signed terminal lobes on the same face, so ring-closure is disrotatory and the two outward-pointing methyls end up cis.

> [!why] Key points
> Rule: photochemical + even number of electron pairs → disrotatory.
> Under UV light the strained cyclobutene can be formed because light, not heat, supplies the energy; the cyclobutene does not absorb at the wavelength used, so it accumulates.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch30-hexadiene-photochemical-ring-closure"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Disrotatory ring-closure of the excited diene
> ![[mech-ch30-hexadiene-photochemical-ring-closure-s1-13f4ef3847.svg]]
> > [!step] Electrons
> > The C1=C4 π electrons form the new C4–C3 σ bond and the C3=C2 π electrons shift to C2=C1. The termini C3 and C4 rotate in opposite directions (disrotatory), so both methyls swing to the same face: cis-3,4-dimethylcyclobutene.
>
> *3D:* [[07 Molecules/(2E,4E)-hexa-2,4-diene|(2E,4E)-hexa-2,4-diene]] · [[07 Molecules/cis-3,4-dimethylcyclobut-1-ene|cis-3,4-dimethylcyclobut-1-ene]] · [[07 Molecules/Disrotatory 4-membered cyclic TS (excited state)|Disrotatory 4-membered cyclic TS (excited state)]]


## Diels–Alder [4 + 2] cycloaddition of buta-1,3-diene and diethyl maleate (suprafacial, stereospecific)

<div class="mx-meta"><b>pericyclic, addition (other)</b> · diethyl maleate (diethyl (Z)-but-2-enedioate) · room temperature (thermal) · §30.5–30.6</div>
<div class="mx-eq">buta-1,3-diene + diethyl maleate → diethyl cis-cyclohex-4-ene-1,2-dicarboxylate</div>

Three electron pairs move round a six-membered cyclic transition state. The diene LUMO (ψ3*) and alkene HOMO (π) – or diene HOMO and alkene LUMO – have matching terminal lobes on the same face of each component, so the reaction is suprafacial on both components and the cis relationship of the dienophile's ester groups is kept in the product.

> [!why] Key points
> Thermal + odd number of electron pairs (3) → suprafacial: allowed and easy.
> Diethyl fumarate (trans) gives only the trans-diester – the reaction is stereospecific.
> Compare the thermal [2 + 2] reaction (two pairs) which would need an antarafacial geometry and does not happen.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch30-diels-alder-maleate"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted suprafacial [4 + 2] cycloaddition
> ![[mech-ch30-diels-alder-maleate-s1-b5d83fae3f.svg]]
> > [!step] Electrons
> > The diene (s-cis conformation) approaches one face of the dienophile. The C5=C6 π electrons form the C6–C1 σ bond, the C1=C2 π electrons move to C2=C3, and the C3=C4 π electrons form the C4–C5 σ bond. Both new σ bonds form on the same face of each component (suprafacial–suprafacial), so the two CO₂Et groups, cis in the maleate, are cis in the cyclohexene.
>
> *3D:* [[07 Molecules/buta-1,3-diene|buta-1,3-diene]] · [[07 Molecules/diethyl maleate|diethyl maleate]] · [[07 Molecules/diethyl cis-cyclohex-4-ene-1,2-dicarboxylate|diethyl cis-cyclohex-4-ene-1,2-dicarboxylate]] · [[07 Molecules/Boat-like suprafacial [4 + 2] TS (two σ bonds forming)|Boat-like suprafacial [4 + 2] TS (two σ bonds forming)]]


## Photochemical [2 + 2] cycloaddition of cyclohex-2-enone and 2-methylpropene

<div class="mx-meta"><b>pericyclic, addition (other)</b> · 2-methylpropene, hν · UV irradiation · §30.6</div>
<div class="mx-eq">cyclohex-2-en-1-one + 2-methylpropene → 7,7-dimethylbicyclo[4.2.0]octan-2-one (40%)</div>

A thermal [2 + 2] cycloaddition would need an antarafacial (twisted) geometry and does not occur. Irradiation promotes an electron into ψ2*, whose lobes match the LUMO of the other alkene on the same face, so the photochemical reaction is suprafacial on both components and gives a cyclobutane with a cis ring fusion.

> [!why] Key points
> Photochemical + even number of pairs (2) → suprafacial: allowed.
> With enones the real reaction goes through the triplet excited state and a 1,4-diradical, so it is not strictly concerted – but the orbital argument explains why light is needed.
> One of the best methods for making four-membered rings.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch30-photochemical-2-2-cycloaddition"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Suprafacial–suprafacial [2 + 2] ring formation (excited state)
> ![[mech-ch30-photochemical-2-2-cycloaddition-s1-f186cecca0.svg]]
> > [!step] Electrons
> > Formal pericyclic picture: the enone C2=C3 π electrons form the C3–C5 σ bond and the alkene C4=C5 π electrons form the C4–C2 σ bond, both on the same face of each alkene. The CMe₂ carbon bonds to the β carbon (C3) of the enone. The ring fusion H atoms are cis.
>
> *3D:* [[07 Molecules/cyclohex-2-en-1-one|cyclohex-2-en-1-one]] · [[07 Molecules/2-methylpropene|2-methylpropene]] · [[07 Molecules/7,7-dimethylbicyclo[4.2.0]octan-2-one (cis-fused)|7,7-dimethylbicyclo[4.2.0]octan-2-one (cis-fused)]] · [[07 Molecules/Suprafacial [2 + 2] TS sketch (two σ bonds forming)|Suprafacial [2 + 2] TS sketch (two σ bonds forming)]]


## Suprafacial [1,5] sigmatropic deuterium shift in 5,5,5-trideuterio-(3Z)-penta-1,3-diene

<div class="mx-meta"><b>pericyclic, rearrangement</b> · heat · §30.8</div>
<div class="mx-eq">CH₂=CH–CH=CH–CD₃ ⇌ DCH₂–CH=CH–CH=CD₂ (deuterium scrambled between C₁ and C₅)</div>

A σ-bonded D (or H) atom moves from one end of a pentadienyl π system (C5) to the other (C1) across the same face. Three electron pairs (two π, one σ) are involved, so the thermal shift is suprafacial and fast.

> [!why] Key points
> [1,5] H shift: 3 electron pairs, thermal → suprafacial (allowed).
> A thermal [1,3] H shift (2 pairs) would need antarafacial migration across a 3-carbon system – geometrically impossible – so it is not observed.
> The (3Z) geometry is needed so that C1 and C5 can come close together.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch30-1-5-hydrogen-shift-pentadiene"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted [1,5] shift across one face of the diene
> ![[mech-ch30-1-5-hydrogen-shift-pentadiene-s1-63c1ebf036.svg]]
> > [!step] Electrons
> > The C5–D σ bonding pair forms the new D–C1 bond, the C1=C2 π electrons move to C2=C3, and the C3=C4 π electrons move to C4=C5. The D atom slides over one face of the planar (s-cis) diene, staying in contact with the π lobes throughout (suprafacial).
>
> *3D:* [[07 Molecules/5,5,5-trideuterio-(3Z)-penta-1,3-diene|5,5,5-trideuterio-(3Z)-penta-1,3-diene]] · [[07 Molecules/1,1,5-trideuterio-(2Z)-penta-1,3-diene (same diene, label moved)|1,1,5-trideuterio-(2Z)-penta-1,3-diene (same diene, label moved)]] · [[07 Molecules/Cyclic 6-centre TS - D bridging C1 and C5 on one face|Cyclic 6-centre TS: D bridging C1 and C5 on one face]]


## [1,5] sigmatropic hydrogen shift in 5-methylcyclopenta-1,3-diene

<div class="mx-meta"><b>pericyclic, rearrangement</b> · room temperature · §30.8</div>
<div class="mx-eq">5-methylcyclopenta-1,3-diene ⇌ 1-methylcyclopenta-1,3-diene ⇌ 2-methylcyclopenta-1,3-diene</div>

The ring holds the diene in the s-cis shape, so a suprafacial [1,5] H shift (H moving to the neighbouring ring carbon) is very fast even at room temperature. Repeated shifts give a mixture of 1-, 2- and 5-methyl isomers.

> [!why] Key points
> A second [1,5] shift from the new CH₂ moves the H again, giving 2-methylcyclopenta-1,3-diene.
> The same process scrambles a D label round indene (Problem 30-9).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch30-1-5-hydrogen-shift-methylcyclopentadiene"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Suprafacial [1,5] H shift round the ring
> ![[mech-ch30-1-5-hydrogen-shift-methylcyclopentadiene-s1-ca44202a8f.svg]]
> > [!step] Electrons
> > The C5–H σ electrons form the new H–C1 bond (C1 is the far end of the five-atom C5–C4=C3–C2=C1 system, which in the ring is next door to C5). The C1=C2 π electrons move to C2=C3 and the C3=C4 π electrons to C4=C5. C5 (bearing CH₃) becomes sp² – giving 1-methylcyclopenta-1,3-diene.
>
> *3D:* [[07 Molecules/5-methylcyclopenta-1,3-diene|5-methylcyclopenta-1,3-diene]] · [[07 Molecules/1-methylcyclopenta-1,3-diene|1-methylcyclopenta-1,3-diene]] · [[07 Molecules/[1,5] H-shift TS (H bridging C5 and C1 on one face)|[1,5] H-shift TS (H bridging C5 and C1 on one face)]]


## Claisen rearrangement of allyl phenyl ether to 2-allylphenol

<div class="mx-meta"><b>pericyclic, rearrangement, tautomerism</b> · heat (≈200–250 °C) · §30.8</div>
<div class="mx-eq">allyl phenyl ether (prop-2-enyloxybenzene) → 2-allylphenol (2-(prop-2-en-1-yl)phenol)</div>

A [3,3] sigmatropic rearrangement: the O–CH₂ σ bond breaks and a C–C bond forms between the far end of the allyl group and the ortho carbon, all through one six-membered (chair-like) cyclic transition state. The 6-allylcyclohexa-2,4-dienone formed then tautomerises to the aromatic phenol. The allyl group is transposed – a ¹⁴C label on the O–CH₂ carbon ends up on the terminal =CH₂.

> [!why] Key points
> If both ortho positions are blocked, the dienone cannot tautomerise; a second [3,3] (Cope) shift carries the allyl group to the para position (Problem 30-11).
> An allyl vinyl ether undergoes the same [3,3] shift to give a γ,δ-unsaturated carbonyl compound.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch30-claisen-allyl-phenyl-ether"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: [3,3] sigmatropic shift (rate-determining, concerted)
> ![[mech-ch30-claisen-allyl-phenyl-ether-s1-7a3c316787.svg]]
> > [!step] Electrons
> > The ring C1=C6 π electrons form the new C6–C10 σ bond to the terminal allyl carbon; the C9=C10 π electrons move to C8=C9; the O7–C8 σ bonding pair becomes the C1=O7 π bond. Six atoms (O7, C8, C9, C10, C6, C1) and three electron pairs are involved: thermal + odd → suprafacial, allowed.
>
> *3D:* [[07 Molecules/allyl phenyl ether|allyl phenyl ether]] · [[07 Molecules/6-allylcyclohexa-2,4-dienone (keto form)|6-allylcyclohexa-2,4-dien-1-one]] · [[07 Molecules/Chair-like 6-centre TS (O–C breaking, C–C forming)|Chair-like 6-centre TS (O–C breaking, C–C forming)]]
>
>
> ### Step 2: Tautomerisation: loss of the ring C–H proton (water as base)
> ![[mech-ch30-claisen-allyl-phenyl-ether-s2-4371b7522a.svg]]
> > [!step] Electrons
> > The non-aromatic dienone is a keto tautomer of a phenol. A base removes the H on C6; the C–H electrons form the C6=C1 π bond and the C1=O π electrons move onto oxygen, giving an aromatic phenoxide ion. Regaining aromaticity (~150 kJ mol⁻¹) drives this step.
>
> *3D:* [[07 Molecules/6-allylcyclohexa-2,4-dienone (keto form)|6-allylcyclohexa-2,4-dien-1-one]] · [[07 Molecules/water (Brønsted–Lowry base)|water (proton shuttle)]] · [[07 Molecules/2-allylphenoxide|2-allylphenoxide]]
>
>
> ### Step 3: O-protonation gives the phenol
> ![[mech-ch30-claisen-allyl-phenyl-ether-s3-1bb8638ac3.svg]]
> > [!step] Electrons
> > A lone pair on the phenoxide O takes a proton back from H₃O⁺, giving 2-allylphenol and regenerating water. Overall the H has moved from C6 to O (keto → enol tautomerism).
>
> *3D:* [[07 Molecules/2-allylphenoxide|2-allylphenoxide]] · [[07 Molecules/2-allylphenol (enol form, aromatic)|2-allylphenol (o-allylphenol)]] · [[07 Molecules/water (Brønsted–Lowry base)|water (Brønsted–Lowry base)]]


## Claisen rearrangement of allyl vinyl ether to pent-4-enal

<div class="mx-meta"><b>pericyclic, rearrangement</b> · heat (≈150–200 °C) · §30.7–30.8</div>
<div class="mx-eq">3-(ethenyloxy)prop-1-ene (allyl vinyl ether) → pent-4-enal</div>

[3,3] sigmatropic rearrangement of an allylic vinylic ether: the O–C(allyl) σ bond breaks, a new C–C σ bond joins the two terminal carbons, and the vinyl ether becomes a C=O group. The strong C=O bond formed makes the reaction essentially irreversible.

> [!why] Key points
> The product is a γ,δ-unsaturated aldehyde (C=O and C=C separated by two sp³ carbons).
> The aza- (N) version and the propargyl (alkyne) version follow the same pattern (Problems 30-15 and 30-33).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch30-claisen-allyl-vinyl-ether"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted [3,3] shift through a chair-like TS
> ![[mech-ch30-claisen-allyl-vinyl-ether-s1-212ff02b65.svg]]
> > [!step] Electrons
> > The O3–C4 σ bonding pair becomes the C4=C5 π bond, the C5=C6 π electrons form the new C6–C1 σ bond, and the C1=C2 π electrons become the C2=O3 π bond. Numbering each fragment from the σ bond that breaks (O is 1 of the vinyl ether, C4 is 1 of the allyl group), the new bond joins atom 3 to atom 3: a [3,3] shift. Three pairs, thermal → suprafacial on both fragments.
>
> *3D:* [[07 Molecules/allyl vinyl ether (3-(ethenyloxy)prop-1-ene)|allyl vinyl ether (3-(ethenyloxy)prop-1-ene)]] · [[07 Molecules/pent-4-enal|pent-4-enal]] · [[07 Molecules/Chair 6-centre TS|Chair 6-centre TS]]


## Cope rearrangement of (5E)-hepta-1,5-diene ⇌ 3-methylhexa-1,5-diene

<div class="mx-meta"><b>pericyclic, rearrangement</b> · heat (≈300 °C) · §30.8</div>
<div class="mx-eq">(5E)-hepta-1,5-diene ⇌ 3-methylhexa-1,5-diene</div>

A [3,3] sigmatropic rearrangement of an all-carbon 1,5-diene: the C3–C4 σ bond breaks and a new C1–C6 σ bond forms through a chair-like six-membered TS, converting one 1,5-diene into an isomeric 1,5-diene. Both components react suprafacially (three electron pairs, thermal).

> [!why] Key points
> Because reactant and product are both 1,5-dienes the equilibrium is often near 1:1; it is pushed over by ring strain (e.g. cis-1,2-divinylcyclobutane → cycloocta-1,5-diene) or by forming C=O (oxy-Cope).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch30-cope-rearrangement"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted [3,3] shift
> ![[mech-ch30-cope-rearrangement-s1-c901b56f0f.svg]]
> > [!step] Electrons
> > The C3–C4 σ bonding pair becomes the C2=C3 π bond, the C1=C2 π electrons form the new C1–C6 σ bond, and the C5=C6 π electrons shift to C4=C5. The new σ bond links the two ends of the 1,5-diene, so the methyl-bearing C6 becomes C3 of the product.
>
> *3D:* [[07 Molecules/(5E)-hepta-1,5-diene|(5E)-hepta-1,5-diene]] · [[07 Molecules/3-methylhexa-1,5-diene|3-methylhexa-1,5-diene]] · [[07 Molecules/Chair TS (two allyl fragments, C3···C4 breaking, C1···C6 forming)|Chair TS (two allyl fragments, C3···C4 breaking, C1···C6 forming)]]


## Anionic oxy-Cope rearrangement of hexa-1,5-dien-3-ol (KH, then H₃O⁺) to hex-5-enal

<div class="mx-meta"><b>pericyclic, rearrangement, acid–base</b> · KH, H₃O⁺ · 1. KH (strong base), THF, room temp; 2. H₃O⁺ work-up · §30.8</div>
<div class="mx-eq">hexa-1,5-dien-3-ol → hex-5-enal</div>

Deprotonation by KH gives an alkoxide, which speeds the Cope rearrangement enormously. The [3,3] shift converts the alkoxide into an enolate, and protonation then gives the enol which tautomerises to the aldehyde – an irreversible way of driving a Cope reaction.

> [!why] Key points
> Forming a C=O bond (≈ 740 kJ mol⁻¹ vs C=C ≈ 610) makes the overall reaction strongly downhill.
> Oxy-Cope in a ring gives ring expansion (Problem 30-31).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch30-oxy-cope-rearrangement"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Deprotonation by hydride (KH)
> ![[mech-ch30-oxy-cope-rearrangement-s1-bed843ce84.svg]]
> > [!step] Electrons
> > The hydride ion (from K⁺H⁻) uses its lone pair to remove the O–H proton; the O–H bonding pair stays on oxygen. H₂ gas is released, so this step is irreversible.
>
> *3D:* [[07 Molecules/hexa-1,5-dien-3-ol|hexa-1,5-dien-3-ol]] · [[07 Molecules/hydride ion (from NaH)|hydride ion (from KH)]] · [[07 Molecules/potassium hexa-1,5-dien-3-olate (alkoxide)|potassium hexa-1,5-dien-3-olate (alkoxide)]] · [[07 Molecules/hydrogen|hydrogen]]
>
>
> ### Step 2: [3,3] sigmatropic (Cope) shift of the alkoxide
> ![[mech-ch30-oxy-cope-rearrangement-s2-ddd933236e.svg]]
> > [!step] Electrons
> > Exactly the Cope pattern: the C3–C4 σ pair becomes the C2=C3 π bond (now part of an enolate, conjugated with O⁻), the C1=C2 π electrons make the C1–C6 σ bond, and the C5=C6 π electrons move to C4=C5. The O⁻ weakens the C3–C4 bond, so this runs at or near room temperature.
>
> *3D:* [[07 Molecules/potassium hexa-1,5-dien-3-olate (alkoxide)|alkoxide]] · [[07 Molecules/hexa-1,5-dien-1-olate (enolate)|hexa-1,5-dien-1-olate (enolate)]] · [[07 Molecules/Chair TS of the anionic oxy-Cope|Chair TS of the anionic oxy-Cope]]
>
>
> ### Step 3: Protonation of the enolate at carbon (via the enol) gives the aldehyde
> ![[mech-ch30-oxy-cope-rearrangement-s3-1f93b66e83.svg]]
> > [!step] Electrons
> > Work-up with aqueous acid: overall a proton ends up on C2 and the C=O bond re-forms. (In practice O-protonation first gives the enol, which then tautomerises; the net change is shown here in one step.)
>
> *3D:* [[07 Molecules/hexa-1,5-dien-1-olate (enolate)|enolate]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]] · [[07 Molecules/hex-5-enal|hex-5-enal]] · [[07 Molecules/water (Brønsted–Lowry base)|water (Brønsted–Lowry base)]]


## Biosynthesis of phenylpyruvate: Claisen rearrangement of chorismate to prephenate, then decarboxylation–dehydration

<div class="mx-meta"><b>pericyclic, biological / enzymatic, rearrangement</b> · chorismate mutase (enzyme), acid catalyst (HA) · bacteria, plants; physiological pH, enzyme-catalysed · §30.8</div>
<div class="mx-eq">chorismate → prephenate → phenylpyruvate + CO₂ + H₂O (→ phenylalanine by transamination)</div>

One of the few biological pericyclic reactions. Chorismate mutase holds the enol-pyruvyl ether of chorismate in a chair-like conformation and speeds up a [3,3] Claisen rearrangement ≈10⁶-fold. The prephenate formed then loses CO₂ and water in an aromatising elimination to give phenylpyruvate.

> [!why] Key points
> Phenylpyruvate is then converted into phenylalanine by reductive amination/transamination with glutamate (PLP-dependent; see Chapter 29).
> In tyrosine biosynthesis prephenate is instead oxidised (NAD⁺) with decarboxylation, keeping the 4-OH.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch30-chorismate-mutase-claisen"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Claisen [3,3] rearrangement (chorismate mutase)
> ![[mech-ch30-chorismate-mutase-claisen-s1-933f3463c1.svg]]
> > [!step] Electrons
> > The enol ether C8=C9 π electrons form the new C9–C1 σ bond to the ring carbon bearing CO₂⁻; the ring C1=C2 π electrons move to C2=C3; the C3–O7 σ bonding pair becomes the C8=O7 π bond (a ketone). Six atoms, three pairs, thermal → suprafacial: allowed.
>
> *3D:* [[07 Molecules/chorismate|chorismate]] · [[07 Molecules/prephenate|prephenate]] · [[07 Molecules/Chair-like Claisen TS (enzyme-bound)|Chair-like Claisen TS (enzyme-bound)]]
>
>
> ### Step 2: Decarboxylation with loss of water (aromatisation)
> ![[mech-ch30-chorismate-mutase-claisen-s2-1715544f49.svg]]
> > [!step] Electrons
> > A lone pair on the carboxylate O forms C=O (CO₂ leaves); the C1–CO₂ σ electrons move into the ring to make C1=C2; the C2=C3 π electrons move to C3=C4; and the C4–OH bond breaks, the OH being protonated by an acid (HA, modelled as H₃O⁺) so it leaves as water. Formation of the aromatic ring drives the step.
>
> *3D:* [[07 Molecules/prephenate|prephenate]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|acid catalyst (HA, modelled as H₃O⁺)]] · [[07 Molecules/phenylpyruvate (2-oxo-3-phenylpropanoate)|phenylpyruvate (2-oxo-3-phenylpropanoate)]] · [[07 Molecules/carbon dioxide|carbon dioxide]] · [[07 Molecules/water (Brønsted–Lowry base)|water (Brønsted–Lowry base)]]


## Formation of vitamin D: photochemical 6π ring-opening then thermal [1,7] H shift (truncated model)

<div class="mx-meta"><b>pericyclic, biological / enzymatic</b> · UVB light (295–300 nm) · skin; step 1 hν, step 2 spontaneous at body temperature · §Chemistry Matters</div>
<div class="mx-eq">7-dehydrocholesterol → previtamin D₃ → cholecalciferol (vitamin D₃)</div>

In the skin, UVB light opens ring B of 7-dehydrocholesterol by a photochemical conrotatory electrocyclic ring-opening (cyclohexadiene → hexatriene). The previtamin then undergoes a thermal antarafacial [1,7] sigmatropic H shift (four electron pairs) from the C19 methyl group to C9 to give vitamin D₃. Rings C and D are replaced by methyl groups in this truncated model.

> [!why] Key points
> Only step 1 needs light (UVB, 295–300 nm); step 2 happens slowly at body temperature.
> The liver and kidney then add two OH groups to give the active hormone calcitriol.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch30-vitamin-d-photochemistry"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Photochemical electrocyclic ring-opening of ring B (conrotatory)
> ![[mech-ch30-vitamin-d-photochemistry-s1-2a121efad8.svg]]
> > [!step] Electrons
> > Light promotes a π electron of the cyclohexa-1,3-diene. The C9–C10 σ bonding pair becomes the C9=C8 π bond, the C8=C7 π electrons shift to C7=C6, and the C6=C5 π electrons shift to C5=C10, giving a hexatriene with a Z central double bond. Photochemical + three pairs → conrotatory.
>
> *3D:* [[07 Molecules/7-dehydrocholesterol (truncated model - rings C-D → CH₃)|7-dehydrocholesterol (truncated model: rings C/D → CH₃)]] · [[07 Molecules/previtamin D₃ (truncated model)|previtamin D₃ (truncated model)]] · [[07 Molecules/Ring-opening TS (C9···C10 σ bond breaking, conrotatory)|Ring-opening TS (C9···C10 σ bond breaking, conrotatory)]]
>
>
> ### Step 2: Thermal [1,7] sigmatropic H shift (antarafacial)
> ![[mech-ch30-vitamin-d-photochemistry-s2-f510e53554.svg]]
> > [!step] Electrons
> > An H on the C19 methyl moves to C9 at the other end of the seven-atom system C19–C10=C5–C6=C7–C8=C9. The C19–H σ electrons form the new H–C9 bond, and each π bond moves one position: C9=C8 → C8=C7, C7=C6 → C6=C5, C5=C10 → C10=C19 (the exocyclic CH₂ of vitamin D). Four pairs, thermal → antarafacial: the H leaves from the top face and arrives on the bottom face – possible because the long, flexible triene can twist into a helix.
>
> *3D:* [[07 Molecules/previtamin D₃ (truncated model)|previtamin D₃ (truncated model)]] · [[07 Molecules/cholecalciferol, vitamin D₃ (truncated model)|cholecalciferol, vitamin D₃ (truncated model)]] · [[07 Molecules/Helical 8-centre TS for the antarafacial [1,7] H shift|Helical 8-centre TS for the antarafacial [1,7] H shift]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
