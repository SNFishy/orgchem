---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 14
page: "mechanisms"
mechanisms: 16
tags: ["oc/ch14", "oc/mechanisms", "mech/acid-base", "mech/biological-enzymatic", "mech/condensation", "mech/e1", "mech/e2", "mech/electrophilic-addition", "mech/nucleophilic-addition", "mech/pericyclic", "mech/radical-polymerisation", "mech/rearrangement", "mech/sn1"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 14"]]})
```

> [!tabs]
> [[14 Source Notes|Source]] [[14 Simple Notes|Simple]] **Mechanisms** [[14 Flashcards|Flashcards]] [[14 Practice Questions|Questions]] [[14 Exam Paper|Paper]] [[14 Definitions|Defs]] [[14 Equations|Eqns]] [[13 Mechanisms|◀ 13]] [[15 Mechanisms|15 ▶]]

# 14 · Mechanisms

> [!lede]
> Every mechanism in chapter 14, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 14, strip: true})
```

> [!hero] 16 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (16)
> - [[#E2 elimination of HBr from 3-bromocyclohexene (making a conjugated diene)|E2 elimination of HBr from 3-bromocyclohexene (making a conjugated diene)]]
> - [[#Acid-catalysed double dehydration of 3-methylbutane-1,3-diol to isoprene|Acid-catalysed double dehydration of 3-methylbutane-1,3-diol to isoprene]]
> - [[#1,2-Addition of HBr to buta-1,3-diene (kinetic control)|1,2-Addition of HBr to buta-1,3-diene (kinetic control)]]
> - [[#1,4-Addition of HBr to buta-1,3-diene (thermodynamic control)|1,4-Addition of HBr to buta-1,3-diene (thermodynamic control)]]
> - [[#Addition of Br2 to buta-1,3-diene (1,2- and 1,4-dibromides)|Addition of Br2 to buta-1,3-diene (1,2- and 1,4-dibromides)]]
> - [[#HCl addition to 2-methylcyclohexa-1,3-diene (Worked Example 14.1)|HCl addition to 2-methylcyclohexa-1,3-diene (Worked Example 14.1)]]
> - [[#Equilibration of 3-bromobut-1-ene and 1-bromobut-2-ene via the allylic cation (Problem 14-5)|Equilibration of 3-bromobut-1-ene and 1-bromobut-2-ene via the allylic cation (Problem 14-5)]]
> - [[#Diels–Alder reaction of buta-1,3-diene with but-3-en-2-one|Diels–Alder reaction of buta-1,3-diene with but-3-en-2-one]]
> - [[#Endo Diels–Alder reaction of cyclopenta-1,3-diene with maleic anhydride|Endo Diels–Alder reaction of cyclopenta-1,3-diene with maleic anhydride]]
> - [[#Dimerisation of cyclopenta-1,3-diene (self Diels–Alder)|Dimerisation of cyclopenta-1,3-diene (self Diels–Alder)]]
> - [[#Intramolecular Diels–Alder in lovastatin biosynthesis (truncated model)|Intramolecular Diels–Alder in lovastatin biosynthesis (truncated model)]]
> - [[#Radical (1,4) polymerisation of buta-1,3-diene|Radical (1,4) polymerisation of buta-1,3-diene]]
> - [[#Acid-catalysed (cationic) polymerisation of buta-1,3-diene (Problem 14-12)|Acid-catalysed (cationic) polymerisation of buta-1,3-diene (Problem 14-12)]]
> - [[#Formation of rhodopsin: 11-cis-retinal + lysine of opsin → protonated imine (truncated model)|Formation of rhodopsin: 11-cis-retinal + lysine of opsin → protonated imine (truncated model)]]
> - [[#Light-driven cis→trans isomerisation of the C11=C12 bond in rhodopsin (truncated model)|Light-driven cis→trans isomerisation of the C11=C12 bond in rhodopsin (truncated model)]]
> - [[#Photolysis of a diazonaphthoquinone (photoresist): N2 loss, Wolff rearrangement, hydration of the ketene|Photolysis of a diazonaphthoquinone (photoresist): N2 loss, Wolff rearrangement, hydration of the ketene]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch14-e2-3-bromocyclohexene", "name": "E2 elimination of HBr from 3-bromocyclohexene (making a conjugated diene)", "mols": [{"sdf": "07 Molecules/sdf/c3a0eca798.sdf", "svg": "07 Molecules/_svg/c3a0eca798.svg", "name": "3-bromocyclohexene", "role": "reactant", "dashed": [], "note": "07 Molecules/3-bromocyclohexene"}, {"sdf": "07 Molecules/sdf/50d8c3e5e5.sdf", "svg": "07 Molecules/_svg/50d8c3e5e5.svg", "name": "tert-butoxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/tert-butoxide ion"}, {"sdf": "07 Molecules/sdf/ec89491d0f.sdf", "svg": "07 Molecules/_svg/ec89491d0f.svg", "name": "E2 transition state", "role": "transition state", "dashed": [[1, 0], [6, 7], [7, 8]], "note": "07 Molecules/E2 transition state (ec89)"}, {"sdf": "07 Molecules/sdf/069dd1de66.sdf", "svg": "07 Molecules/_svg/069dd1de66.svg", "name": "cyclohexa-1,3-diene", "role": "product", "dashed": [], "note": "07 Molecules/cyclohexa-1,3-diene"}, {"sdf": "07 Molecules/sdf/8ec5351bef.sdf", "svg": "07 Molecules/_svg/8ec5351bef.svg", "name": "2-methylpropan-2-ol", "role": "product", "dashed": [], "note": "07 Molecules/2-methylpropan-2-ol"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "product", "dashed": [], "note": "07 Molecules/bromide ion"}]}, {"id": "ch14-isoprene-double-dehydration", "name": "Acid-catalysed double dehydration of 3-methylbutane-1,3-diol to isoprene", "mols": [{"sdf": "07 Molecules/sdf/c93c2250aa.sdf", "svg": "07 Molecules/_svg/c93c2250aa.svg", "name": "3-methylbutane-1,3-diol", "role": "reactant", "dashed": [], "note": "07 Molecules/3-methylbutane-1,3-diol"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid catalyst)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/9d7b77657b.sdf", "svg": "07 Molecules/_svg/9d7b77657b.svg", "name": "4-hydroxy-2-methylbutan-2-yl cation (3°)", "role": "intermediate", "dashed": [], "note": "07 Molecules/4-hydroxy-2-methylbutan-2-yl cation (3°)"}, {"sdf": "07 Molecules/sdf/d2aee78778.sdf", "svg": "07 Molecules/_svg/d2aee78778.svg", "name": "3-methylbut-2-en-1-ol", "role": "intermediate", "dashed": [], "note": "07 Molecules/3-methylbut-2-en-1-ol"}, {"sdf": "07 Molecules/sdf/8b28c2aaa6.sdf", "svg": "07 Molecules/_svg/8b28c2aaa6.svg", "name": "2-methylbut-3-en-2-yl cation (tertiary allylic)", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-methylbut-3-en-2-yl cation (tertiary allylic)"}, {"sdf": "07 Molecules/sdf/61cc4c46b3.sdf", "svg": "07 Molecules/_svg/61cc4c46b3.svg", "name": "2-methylbuta-1,3-diene (isoprene)", "role": "product", "dashed": [], "note": "07 Molecules/2-methylbuta-1,3-diene (isoprene)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "product", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}]}, {"id": "ch14-hbr-butadiene-1-2-addition", "name": "1,2-Addition of HBr to buta-1,3-diene (kinetic control)", "mols": [{"sdf": "07 Molecules/sdf/df1f2b7087.sdf", "svg": "07 Molecules/_svg/df1f2b7087.svg", "name": "buta-1,3-diene", "role": "reactant", "dashed": [], "note": "07 Molecules/buta-1,3-diene"}, {"sdf": "07 Molecules/sdf/a67736c3a1.sdf", "svg": "07 Molecules/_svg/a67736c3a1.svg", "name": "hydrogen bromide", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen bromide"}, {"sdf": "07 Molecules/sdf/34e0282952.sdf", "svg": "07 Molecules/_svg/34e0282952.svg", "name": "but-3-en-2-yl cation (allylic)", "role": "intermediate", "dashed": [], "note": "07 Molecules/but-3-en-2-yl cation (allylic)"}, {"sdf": "07 Molecules/sdf/8197f25093.sdf", "svg": "07 Molecules/_svg/8197f25093.svg", "name": "TS for protonation", "role": "transition state", "dashed": [[0, 1], [1, 2]], "note": "07 Molecules/TS for protonation (8197)"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/bromide ion"}, {"sdf": "07 Molecules/sdf/d88f676c99.sdf", "svg": "07 Molecules/_svg/d88f676c99.svg", "name": "3-bromobut-1-ene (1,2 adduct, kinetic product)", "role": "product", "dashed": [], "note": "07 Molecules/3-bromobut-1-ene (1,2 adduct, kinetic product)"}]}, {"id": "ch14-hbr-butadiene-1-4-addition", "name": "1,4-Addition of HBr to buta-1,3-diene (thermodynamic control)", "mols": [{"sdf": "07 Molecules/sdf/df1f2b7087.sdf", "svg": "07 Molecules/_svg/df1f2b7087.svg", "name": "buta-1,3-diene", "role": "reactant", "dashed": [], "note": "07 Molecules/buta-1,3-diene"}, {"sdf": "07 Molecules/sdf/a67736c3a1.sdf", "svg": "07 Molecules/_svg/a67736c3a1.svg", "name": "hydrogen bromide", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen bromide"}, {"sdf": "07 Molecules/sdf/34e0282952.sdf", "svg": "07 Molecules/_svg/34e0282952.svg", "name": "but-3-en-2-yl cation (allylic)", "role": "intermediate", "dashed": [], "note": "07 Molecules/but-3-en-2-yl cation (allylic)"}, {"sdf": "07 Molecules/sdf/8197f25093.sdf", "svg": "07 Molecules/_svg/8197f25093.svg", "name": "TS for protonation", "role": "transition state", "dashed": [[0, 1], [1, 2]], "note": "07 Molecules/TS for protonation (8197)"}, {"sdf": "07 Molecules/sdf/e3bd1aedcc.sdf", "svg": "07 Molecules/_svg/e3bd1aedcc.svg", "name": "allylic cation, resonance form with + on C4", "role": "intermediate", "dashed": [], "note": "07 Molecules/allylic cation, resonance form with + on C4"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/bromide ion"}, {"sdf": "07 Molecules/sdf/e447a5e44a.sdf", "svg": "07 Molecules/_svg/e447a5e44a.svg", "name": "(E)-1-bromobut-2-ene (1,4 adduct, thermodynamic product)", "role": "product", "dashed": [], "note": "07 Molecules/(E)-1-bromobut-2-ene (1,4 adduct, thermodynamic product)"}]}, {"id": "ch14-br2-butadiene", "name": "Addition of Br2 to buta-1,3-diene (1,2- and 1,4-dibromides)", "mols": [{"sdf": "07 Molecules/sdf/df1f2b7087.sdf", "svg": "07 Molecules/_svg/df1f2b7087.svg", "name": "buta-1,3-diene", "role": "reactant", "dashed": [], "note": "07 Molecules/buta-1,3-diene"}, {"sdf": "07 Molecules/sdf/3b7add12ce.sdf", "svg": "07 Molecules/_svg/3b7add12ce.svg", "name": "bromine", "role": "reagent", "dashed": [], "note": "07 Molecules/bromine"}, {"sdf": "07 Molecules/sdf/6151e46e32.sdf", "svg": "07 Molecules/_svg/6151e46e32.svg", "name": "1-bromobut-3-en-2-yl cation (allylic)", "role": "intermediate", "dashed": [], "note": "07 Molecules/1-bromobut-3-en-2-yl cation (allylic)"}, {"sdf": "07 Molecules/sdf/d65177830c.sdf", "svg": "07 Molecules/_svg/d65177830c.svg", "name": "allylic cation (other resonance form)", "role": "intermediate", "dashed": [], "note": "07 Molecules/allylic cation (other resonance form)"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/bromide ion"}, {"sdf": "07 Molecules/sdf/a850acb37f.sdf", "svg": "07 Molecules/_svg/a850acb37f.svg", "name": "(E)-1,4-dibromobut-2-ene (1,4 adduct)", "role": "product", "dashed": [], "note": "07 Molecules/(E)-1,4-dibromobut-2-ene (1,4 adduct)"}, {"sdf": "07 Molecules/sdf/7793f0f717.sdf", "svg": "07 Molecules/_svg/7793f0f717.svg", "name": "3,4-dibromobut-1-ene (1,2 adduct)", "role": "product", "dashed": [], "note": "07 Molecules/3,4-dibromobut-1-ene (1,2 adduct)"}]}, {"id": "ch14-hcl-2-methylcyclohexa-1-3-diene", "name": "HCl addition to 2-methylcyclohexa-1,3-diene (Worked Example 14.1)", "mols": [{"sdf": "07 Molecules/sdf/31d8850bee.sdf", "svg": "07 Molecules/_svg/31d8850bee.svg", "name": "2-methylcyclohexa-1,3-diene", "role": "reactant", "dashed": [], "note": "07 Molecules/2-methylcyclohexa-1,3-diene"}, {"sdf": "07 Molecules/sdf/d0375f5ac5.sdf", "svg": "07 Molecules/_svg/d0375f5ac5.svg", "name": "hydrogen chloride", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen chloride (Brønsted–Lowry acid)"}, {"sdf": "07 Molecules/sdf/91f800a303.sdf", "svg": "07 Molecules/_svg/91f800a303.svg", "name": "1-methylcyclohex-2-en-1-yl cation (3° allylic)", "role": "intermediate", "dashed": [], "note": "07 Molecules/1-methylcyclohex-2-en-1-yl cation (3° allylic)"}, {"sdf": "07 Molecules/sdf/74f32228f6.sdf", "svg": "07 Molecules/_svg/74f32228f6.svg", "name": "protonation TS", "role": "transition state", "dashed": [[0, 1], [1, 2]], "note": "07 Molecules/protonation TS (74f3)"}, {"sdf": "07 Molecules/sdf/825a95e02d.sdf", "svg": "07 Molecules/_svg/825a95e02d.svg", "name": "chloride ion", "role": "reagent", "dashed": [], "note": "07 Molecules/chloride ion – conjugate base"}, {"sdf": "07 Molecules/sdf/292d702016.sdf", "svg": "07 Molecules/_svg/292d702016.svg", "name": "allylic cation, + on C4 resonance form", "role": "intermediate", "dashed": [], "note": "07 Molecules/allylic cation, + on C4 resonance form"}, {"sdf": "07 Molecules/sdf/d6b3672e35.sdf", "svg": "07 Molecules/_svg/d6b3672e35.svg", "name": "3-chloro-1-methylcyclohexene (1,4 adduct)", "role": "product", "dashed": [], "note": "07 Molecules/3-chloro-1-methylcyclohexene (1,4 adduct)"}]}, {"id": "ch14-allylic-bromide-equilibration", "name": "Equilibration of 3-bromobut-1-ene and 1-bromobut-2-ene via the allylic cation (Problem 14-5)", "mols": [{"sdf": "07 Molecules/sdf/d88f676c99.sdf", "svg": "07 Molecules/_svg/d88f676c99.svg", "name": "3-bromobut-1-ene", "role": "reactant", "dashed": [], "note": "07 Molecules/3-bromobut-1-ene (1,2 adduct, kinetic product)"}, {"sdf": "07 Molecules/sdf/34e0282952.sdf", "svg": "07 Molecules/_svg/34e0282952.svg", "name": "allylic cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/but-3-en-2-yl cation (allylic)"}, {"sdf": "07 Molecules/sdf/e3bd1aedcc.sdf", "svg": "07 Molecules/_svg/e3bd1aedcc.svg", "name": "allylic cation (+ on C4)", "role": "intermediate", "dashed": [], "note": "07 Molecules/allylic cation, resonance form with + on C4"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/bromide ion"}, {"sdf": "07 Molecules/sdf/e447a5e44a.sdf", "svg": "07 Molecules/_svg/e447a5e44a.svg", "name": "1-bromobut-2-ene", "role": "product", "dashed": [], "note": "07 Molecules/(E)-1-bromobut-2-ene (1,4 adduct, thermodynamic product)"}]}, {"id": "ch14-diels-alder-butadiene-mvk", "name": "Diels–Alder reaction of buta-1,3-diene with but-3-en-2-one", "mols": [{"sdf": "07 Molecules/sdf/df1f2b7087.sdf", "svg": "07 Molecules/_svg/df1f2b7087.svg", "name": "buta-1,3-diene (s-cis conformation)", "role": "reactant", "dashed": [], "note": "07 Molecules/buta-1,3-diene"}, {"sdf": "07 Molecules/sdf/db83e0d3d1.sdf", "svg": "07 Molecules/_svg/db83e0d3d1.svg", "name": "but-3-en-2-one (dienophile)", "role": "reagent", "dashed": [], "note": "07 Molecules/but-3-en-2-one (methyl vinyl ketone)"}, {"sdf": "07 Molecules/sdf/7aa61004c9.sdf", "svg": "07 Molecules/_svg/7aa61004c9.svg", "name": "cyclic (aromatic-like) six-membered TS", "role": "transition state", "dashed": [[3, 4], [0, 5]], "note": "07 Molecules/cyclic (aromatic-like) six-membered TS"}, {"sdf": "07 Molecules/sdf/b05ed2d907.sdf", "svg": "07 Molecules/_svg/b05ed2d907.svg", "name": "1-(cyclohex-3-en-1-yl)ethan-1-one", "role": "product", "dashed": [], "note": "07 Molecules/1-(cyclohex-3-en-1-yl)ethan-1-one"}]}, {"id": "ch14-diels-alder-cyclopentadiene-maleic-anhydride", "name": "Endo Diels–Alder reaction of cyclopenta-1,3-diene with maleic anhydride", "mols": [{"sdf": "07 Molecules/sdf/e1c9c84bff.sdf", "svg": "07 Molecules/_svg/e1c9c84bff.svg", "name": "cyclopenta-1,3-diene (fixed s-cis)", "role": "reactant", "dashed": [], "note": "07 Molecules/cyclopenta-1,3-diene (fixed s-cis)"}, {"sdf": "07 Molecules/sdf/b5ca56e429.sdf", "svg": "07 Molecules/_svg/b5ca56e429.svg", "name": "maleic anhydride (dienophile)", "role": "reagent", "dashed": [], "note": "07 Molecules/maleic anhydride (dienophile)"}, {"sdf": "07 Molecules/sdf/9027a25c3d.sdf", "svg": "07 Molecules/_svg/9027a25c3d.svg", "name": "endo transition state", "role": "transition state", "dashed": [[4, 5], [1, 11]], "note": "07 Molecules/endo transition state"}, {"sdf": "07 Molecules/sdf/f556254205.sdf", "svg": "07 Molecules/_svg/f556254205.svg", "name": "endo adduct (cis-5-norbornene-endo-2,3-dicarboxylic anhydride)", "role": "product", "dashed": [], "note": "07 Molecules/endo adduct (cis-5-norbornene-endo-2,3-dicarboxylic anhydride)"}]}, {"id": "ch14-cyclopentadiene-dimerisation", "name": "Dimerisation of cyclopenta-1,3-diene (self Diels–Alder)", "mols": [{"sdf": "07 Molecules/sdf/e1c9c84bff.sdf", "svg": "07 Molecules/_svg/e1c9c84bff.svg", "name": "cyclopentadiene (diene)", "role": "reactant", "dashed": [], "note": "07 Molecules/cyclopenta-1,3-diene (fixed s-cis)"}, {"sdf": "07 Molecules/sdf/3f3971dd06.sdf", "svg": "07 Molecules/_svg/3f3971dd06.svg", "name": "cyclic TS", "role": "transition state", "dashed": [[4, 5], [1, 9]], "note": "07 Molecules/cyclic TS"}, {"sdf": "07 Molecules/sdf/d2b0e863c3.sdf", "svg": "07 Molecules/_svg/d2b0e863c3.svg", "name": "endo-dicyclopentadiene", "role": "product", "dashed": [], "note": "07 Molecules/endo-dicyclopentadiene"}]}, {"id": "ch14-lovastatin-intramolecular-diels-alder", "name": "Intramolecular Diels–Alder in lovastatin biosynthesis (truncated model)", "mols": [{"sdf": "07 Molecules/sdf/21ddc5c31a.sdf", "svg": "07 Molecules/_svg/21ddc5c31a.svg", "name": "S-methyl dodeca-2,8,10-trienethioate (truncated model of the triene)", "role": "reactant", "dashed": [], "note": "07 Molecules/S-methyl dodeca-2,8,10-trienethioate (truncated model of the triene)"}, {"sdf": "07 Molecules/sdf/fc10c449b8.sdf", "svg": "07 Molecules/_svg/fc10c449b8.svg", "name": "intramolecular cyclic TS", "role": "transition state", "dashed": [[4, 13], [5, 10]], "note": "07 Molecules/intramolecular cyclic TS"}, {"sdf": "07 Molecules/sdf/d79ea36507.sdf", "svg": "07 Molecules/_svg/d79ea36507.svg", "name": "decalin thioester (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/decalin thioester (truncated model)"}]}, {"id": "ch14-radical-polymerisation-butadiene", "name": "Radical (1,4) polymerisation of buta-1,3-diene", "mols": [{"sdf": "07 Molecules/sdf/d2afebce69.sdf", "svg": "07 Molecules/_svg/d2afebce69.svg", "name": "tert-butoxyl radical (model initiator In•)", "role": "reagent", "dashed": [], "note": "07 Molecules/tert-butoxyl radical (model initiator In•)"}, {"sdf": "07 Molecules/sdf/df1f2b7087.sdf", "svg": "07 Molecules/_svg/df1f2b7087.svg", "name": "buta-1,3-diene", "role": "reactant", "dashed": [], "note": "07 Molecules/buta-1,3-diene"}, {"sdf": "07 Molecules/sdf/9cac700c48.sdf", "svg": "07 Molecules/_svg/9cac700c48.svg", "name": "allylic radical (resonance form 1)", "role": "intermediate", "dashed": [], "note": "07 Molecules/allylic radical (resonance form 1)"}, {"sdf": "07 Molecules/sdf/06bedb656f.sdf", "svg": "07 Molecules/_svg/06bedb656f.svg", "name": "allylic radical (resonance form 2)", "role": "intermediate", "dashed": [], "note": "07 Molecules/allylic radical (resonance form 2)"}, {"sdf": "07 Molecules/sdf/1ef51c31e2.sdf", "svg": "07 Molecules/_svg/1ef51c31e2.svg", "name": "growing poly(butadiene) chain (2 units, shown capped)", "role": "product", "dashed": [], "note": "07 Molecules/growing poly(butadiene) chain (2 units, shown capped)"}]}, {"id": "ch14-acid-polymerisation-butadiene", "name": "Acid-catalysed (cationic) polymerisation of buta-1,3-diene (Problem 14-12)", "mols": [{"sdf": "07 Molecules/sdf/df1f2b7087.sdf", "svg": "07 Molecules/_svg/df1f2b7087.svg", "name": "buta-1,3-diene", "role": "reactant", "dashed": [], "note": "07 Molecules/buta-1,3-diene"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "acid (H3O⁺ as model)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/e3bd1aedcc.sdf", "svg": "07 Molecules/_svg/e3bd1aedcc.svg", "name": "allylic cation (+ on C4 form)", "role": "intermediate", "dashed": [], "note": "07 Molecules/allylic cation, resonance form with + on C4"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water (base)", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/d521ba3733.sdf", "svg": "07 Molecules/_svg/d521ba3733.svg", "name": "short chain (2 units) after loss of H⁺", "role": "product", "dashed": [], "note": "07 Molecules/short chain (2 units) after loss of H⁺"}]}, {"id": "ch14-rhodopsin-imine-formation", "name": "Formation of rhodopsin: 11-cis-retinal + lysine of opsin → protonated imine (truncated model)", "mols": [{"sdf": "07 Molecules/sdf/4babcc5e44.sdf", "svg": "07 Molecules/_svg/4babcc5e44.svg", "name": "(E)-but-2-enal (truncated model of 11-cis-retinal)", "role": "reactant", "dashed": [], "note": "07 Molecules/(E)-but-2-enal (truncated model of 11-cis-retinal)"}, {"sdf": "07 Molecules/sdf/5065f3689a.sdf", "svg": "07 Molecules/_svg/5065f3689a.svg", "name": "methylamine (truncated model of the lysine side chain)", "role": "reagent", "dashed": [], "note": "07 Molecules/methylamine (truncated model of the lysine side chain)"}, {"sdf": "07 Molecules/sdf/af246c58aa.sdf", "svg": "07 Molecules/_svg/af246c58aa.svg", "name": "carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/carbinolamine (af24)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "acid catalyst (H3O⁺ model)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/4f91828279.sdf", "svg": "07 Molecules/_svg/4f91828279.svg", "name": "protonated carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated carbinolamine (4f91)"}, {"sdf": "07 Molecules/sdf/a477035298.sdf", "svg": "07 Molecules/_svg/a477035298.svg", "name": "protonated imine (Schiff base) – truncated model of rhodopsin's chromophore", "role": "product", "dashed": [], "note": "07 Molecules/protonated imine (Schiff base) – truncated model of rhodopsin's chromo"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "product", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}]}, {"id": "ch14-rhodopsin-photoisomerisation", "name": "Light-driven cis→trans isomerisation of the C11=C12 bond in rhodopsin (truncated model)", "mols": [{"sdf": "07 Molecules/sdf/b10e5c4cf4.sdf", "svg": "07 Molecules/_svg/b10e5c4cf4.svg", "name": "11-cis iminium (truncated model of rhodopsin chromophore)", "role": "reactant", "dashed": [], "note": "07 Molecules/11-cis iminium (truncated model of rhodopsin chromophore)"}, {"sdf": "07 Molecules/sdf/c8f05ca94f.sdf", "svg": "07 Molecules/_svg/c8f05ca94f.svg", "name": "twisted excited state drawn as a 1,2-diradical (formal)", "role": "intermediate", "dashed": [], "note": "07 Molecules/twisted excited state drawn as a 1,2-diradical (formal)"}, {"sdf": "07 Molecules/sdf/c142185809.sdf", "svg": "07 Molecules/_svg/c142185809.svg", "name": "all-trans iminium (truncated model of metarhodopsin II chromophore)", "role": "product", "dashed": [], "note": "07 Molecules/all-trans iminium (truncated model of metarhodopsin II chromophore)"}]}, {"id": "ch14-diazoquinone-wolff-rearrangement", "name": "Photolysis of a diazonaphthoquinone (photoresist): N2 loss, Wolff rearrangement, hydration of the ketene", "mols": [{"sdf": "07 Molecules/sdf/756dd186bb.sdf", "svg": "07 Molecules/_svg/756dd186bb.svg", "name": "2-diazonaphthalen-1(2H)-one (diazonaphthoquinone)", "role": "reactant", "dashed": [], "note": "07 Molecules/2-diazonaphthalen-1(2H)-one (diazonaphthoquinone)"}, {"sdf": "07 Molecules/sdf/c55c89e729.sdf", "svg": "07 Molecules/_svg/c55c89e729.svg", "name": "α-keto carbene", "role": "intermediate", "dashed": [], "note": "07 Molecules/α-keto carbene"}, {"sdf": "07 Molecules/sdf/f26271e147.sdf", "svg": "07 Molecules/_svg/f26271e147.svg", "name": "indenylidene ketene", "role": "intermediate", "dashed": [], "note": "07 Molecules/indenylidene ketene"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/c96691da77.sdf", "svg": "07 Molecules/_svg/c96691da77.svg", "name": "water–ketene adduct (zwitterion)", "role": "intermediate", "dashed": [], "note": "07 Molecules/water–ketene adduct (zwitterion)"}, {"sdf": "07 Molecules/sdf/2aa86a77a6.sdf", "svg": "07 Molecules/_svg/2aa86a77a6.svg", "name": "1H-indene-1-carboxylic acid", "role": "product", "dashed": [], "note": "07 Molecules/1H-indene-1-carboxylic acid"}]}]})
```


## E2 elimination of HBr from 3-bromocyclohexene (making a conjugated diene)

<div class="mx-meta"><b>E2</b> · KOC(CH₃)₃ (potassium tert-butoxide) · (CH₃)₃COH solvent, warm · §14.1</div>
<div class="mx-eq">3-bromocyclohexene + (CH₃)₃CO⁻ → cyclohexa-1,3-diene + (CH₃)₃COH + Br⁻</div>

A bulky strong base removes a β-hydrogen anti-periplanar to the C–Br bond while bromide leaves in the same concerted step. The new C=C forms next to the existing one, so the product is the conjugated diene (76%). The allylic bromide is made first from cyclohexene by NBS radical bromination.

> [!why] Key points
> One step, second order: rate = k[RBr][base].
> H and Br must be anti-periplanar (both axial in the half-chair).
> The conjugated diene is formed because it is the more stable product.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch14-e2-3-bromocyclohexene"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted removal of H⁺ and loss of Br⁻
> ![[mech-ch14-e2-3-bromocyclohexene-s1-a6db180efa.svg]]
> > [!step] Electrons
> > A lone pair on the tert-butoxide O removes the H on C6; the C–H bonding pair becomes the new C=C π bond and the C–Br bonding pair leaves with bromide. H and Br are anti-periplanar.
>
> *3D:* [[07 Molecules/3-bromocyclohexene|3-bromocyclohexene]] · [[07 Molecules/tert-butoxide ion|tert-butoxide ion]] · [[07 Molecules/E2 transition state (ec89)|E2 transition state]] · [[07 Molecules/cyclohexa-1,3-diene|cyclohexa-1,3-diene]] · [[07 Molecules/2-methylpropan-2-ol|2-methylpropan-2-ol]] · [[07 Molecules/bromide ion|bromide ion]]


## Acid-catalysed double dehydration of 3-methylbutane-1,3-diol to isoprene

<div class="mx-meta"><b>E1, acid–base</b> · H⁺ catalyst (or Al₂O₃) · heat · §14.1</div>
<div class="mx-eq">3-methylbutane-1,3-diol → 2-methylbuta-1,3-diene (isoprene) + 2 H₂O</div>

Each OH is protonated and lost as water to give a carbocation, which then loses H⁺ (E1). The tertiary OH goes first; the second ionisation gives a resonance-stabilised allylic cation, and loss of H⁺ from a methyl group creates the conjugated diene.

> [!why] Key points
> Industrial route to isoprene for synthetic rubber.
> Both dehydrations are E1: the slow step is loss of water to form a carbocation.
> The second carbocation is allylic, so the primary alcohol still reacts by E1.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch14-isoprene-double-dehydration"})
```

> [!steps]- Curly arrows · 6 steps
> ### Step 1: Protonation of the tertiary OH
> ![[mech-ch14-isoprene-double-dehydration-s1-993bf63784.svg]]
> > [!step] Electrons
> > A lone pair on the tertiary OH takes H⁺ from the acid (H3O⁺), turning OH into a good leaving group (H2O).
>
> *3D:* [[07 Molecules/3-methylbutane-1,3-diol|3-methylbutane-1,3-diol]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid catalyst)]]
>
>
> ### Step 2: Loss of water: tertiary carbocation (rate-determining)
> ![[mech-ch14-isoprene-double-dehydration-s2-e8dcbf0873.svg]]
> > [!step] Electrons
> > The C–O bond breaks heterolytically, both electrons going to O; water leaves and a tertiary carbocation forms.
>
> *3D:* [[07 Molecules/4-hydroxy-2-methylbutan-2-yl cation (3°)|4-hydroxy-2-methylbutan-2-yl cation (3°)]]
>
>
> ### Step 3: Loss of H⁺ gives an alkene
> ![[mech-ch14-isoprene-double-dehydration-s3-e64ae6d11b.svg]]
> > [!step] Electrons
> > Water removes a proton from the carbon next to C⁺; the C–H electrons form the C=C (more substituted alkene, Zaitsev). The acid catalyst is regenerated.
>
> *3D:* [[07 Molecules/3-methylbut-2-en-1-ol|3-methylbut-2-en-1-ol]]
>
>
> ### Step 4: Protonation of the primary (allylic) OH
> ![[mech-ch14-isoprene-double-dehydration-s4-2d88a5e126.svg]]
> > [!step] Electrons
> > The second OH is protonated in the same way.
>
> *3D:* [[07 Molecules/3-methylbut-2-en-1-ol|3-methylbut-2-en-1-ol]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]]
>
>
> ### Step 5: Ionisation to a resonance-stabilised allylic cation
> ![[mech-ch14-isoprene-double-dehydration-s5-96ced2d072.svg]]
> > [!step] Electrons
> > Water leaves; the neighbouring π bond shifts towards C1, so the positive charge is delocalised over C1 and C3 (drawn here on the tertiary carbon). A primary OH can only ionise this easily because the cation is allylic.
>
> *3D:* [[07 Molecules/2-methylbut-3-en-2-yl cation (tertiary allylic)|2-methylbut-3-en-2-yl cation (tertiary allylic)]]
>
>
> ### Step 6: Loss of H⁺ from a methyl group
> ![[mech-ch14-isoprene-double-dehydration-s6-c54e7323d8.svg]]
> > [!step] Electrons
> > Water removes a methyl H; the C–H electrons form the second C=C, conjugated with the first.
>
> *3D:* [[07 Molecules/2-methylbut-3-en-2-yl cation (tertiary allylic)|2-methylbut-3-en-2-yl cation]] · [[07 Molecules/2-methylbuta-1,3-diene (isoprene)|2-methylbuta-1,3-diene (isoprene)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]


## 1,2-Addition of HBr to buta-1,3-diene (kinetic control)

<div class="mx-meta"><b>electrophilic addition</b> · HBr (1 equivalent) · 0 °C or below (kinetic control) · §14.2–14.3</div>
<div class="mx-eq">buta-1,3-diene + HBr → 3-bromobut-1-ene (71% at 0 °C) + 1-bromobut-2-ene (29%)</div>

Protonation at C1 gives an allylic cation whose + charge is shared by C2 and C4. Bromide attacks C2 – the carbon nearer to Br⁻ just after protonation and carrying more of the positive charge – so the 1,2 adduct forms faster and dominates at low temperature.

> [!why] Key points
> 1,2 adduct = kinetic product: lower activation energy, forms faster.
> At 0 °C the reaction is effectively irreversible, so the product ratio reflects the relative rates (71 : 29).
> Only ONE intermediate (the allylic cation) leads to both products.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch14-hbr-butadiene-1-2-addition"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Protonation at C1 gives an allylic cation (rate-determining)
> ![[mech-ch14-hbr-butadiene-1-2-addition-s1-3fc872e5e2.svg]]
> > [!step] Electrons
> > The C1=C2 π electrons attack the δ+ H of H–Br; the H–Br bonding pair leaves as Br⁻. Protonating the terminal carbon gives a secondary ALLYLIC cation (resonance-stabilised), not a primary non-allylic one.
>
> *3D:* [[07 Molecules/buta-1,3-diene|buta-1,3-diene]] · [[07 Molecules/hydrogen bromide|hydrogen bromide]] · [[07 Molecules/but-3-en-2-yl cation (allylic)|but-3-en-2-yl cation (allylic)]] · [[07 Molecules/TS for protonation (8197)|TS for protonation]]
>
>
> ### Step 2: Bromide attacks C2 (1,2-addition)
> ![[mech-ch14-hbr-butadiene-1-2-addition-s2-dac44aada4.svg]]
> > [!step] Electrons
> > A lone pair on Br⁻ forms a bond to C2, the secondary carbon that carries most of the positive charge. H and Br have added across C1 and C2.
>
> *3D:* [[07 Molecules/but-3-en-2-yl cation (allylic)|allylic cation]] · [[07 Molecules/bromide ion|bromide ion]] · [[07 Molecules/3-bromobut-1-ene (1,2 adduct, kinetic product)|3-bromobut-1-ene (1,2 adduct, kinetic product)]]


## 1,4-Addition of HBr to buta-1,3-diene (thermodynamic control)

<div class="mx-meta"><b>electrophilic addition</b> · HBr (1 equivalent) · 40 °C (thermodynamic control) · §14.2–14.3</div>
<div class="mx-eq">buta-1,3-diene + HBr → 1-bromobut-2-ene (85% at 40 °C) + 3-bromobut-1-ene (15%)</div>

The same allylic cation is drawn in its other resonance form, with + on C4. Bromide attacks C4, so H and Br add to C1 and C4 and the double bond moves to C2=C3. The disubstituted internal alkene is more stable, so this product wins when the reaction is reversible (40 °C).

> [!why] Key points
> 1,4 adduct = thermodynamic product: disubstituted C=C is more stable than the monosubstituted C=C of the 1,2 adduct.
> At 40 °C the C–Br bond of the products re-ionises (see the interconversion mechanism), so the mixture equilibrates to 15 : 85.
> E and Z isomers of the 1,4 adduct both form.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch14-hbr-butadiene-1-4-addition"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Protonation at C1 gives an allylic cation (rate-determining)
> ![[mech-ch14-hbr-butadiene-1-4-addition-s1-3fc872e5e2.svg]]
> > [!step] Electrons
> > The C1=C2 π electrons attack the δ+ H of H–Br; the H–Br bonding pair leaves as Br⁻. Protonating the terminal carbon gives a secondary ALLYLIC cation (resonance-stabilised), not a primary non-allylic one.
>
> *3D:* [[07 Molecules/buta-1,3-diene|buta-1,3-diene]] · [[07 Molecules/hydrogen bromide|hydrogen bromide]] · [[07 Molecules/but-3-en-2-yl cation (allylic)|but-3-en-2-yl cation (allylic)]] · [[07 Molecules/TS for protonation (8197)|TS for protonation]]
>
>
> ### Step 2: Resonance: the positive charge is also on C4
> ![[mech-ch14-hbr-butadiene-1-4-addition-s2-602de27c07.svg]]
> > [!step] Electrons
> > Moving the C3=C4 π electrons towards C2 gives the second resonance form; the real cation is a hybrid with + shared by C2 and C4 (not two different species).
>
> *3D:* [[07 Molecules/but-3-en-2-yl cation (allylic)|allylic cation, resonance form with + on C2]] · [[07 Molecules/allylic cation, resonance form with + on C4|allylic cation, resonance form with + on C4]]
>
>
> ### Step 3: Bromide attacks C4 (1,4-addition)
> ![[mech-ch14-hbr-butadiene-1-4-addition-s3-b242920371.svg]]
> > [!step] Electrons
> > Br⁻ bonds to C4. The product has its C=C between C2 and C3.
>
> *3D:* [[07 Molecules/bromide ion|bromide ion]] · [[07 Molecules/(E)-1-bromobut-2-ene (1,4 adduct, thermodynamic product)|(E)-1-bromobut-2-ene (1,4 adduct, thermodynamic product)]]


## Addition of Br2 to buta-1,3-diene (1,2- and 1,4-dibromides)

<div class="mx-meta"><b>electrophilic addition</b> · Br₂ (1 equivalent) · 20 °C, inert solvent · §14.2</div>
<div class="mx-eq">buta-1,3-diene + Br₂ → 3,4-dibromobut-1-ene (55%) + 1,4-dibromobut-2-ene (45%)</div>

Br₂ is polarised by the diene's π electrons; Br⁺ adds to C1 giving an allylic cation (bromonium-like interactions are ignored in the book's picture), and Br⁻ then attacks C2 or C4.

> [!why] Key points
> Same pattern as HBr: one allylic cation, two sites of attack.
> Compare NBS allylic bromination (Ch 10), which goes through an allylic RADICAL and also gives mixtures.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch14-br2-butadiene"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Electrophilic attack on Br2
> ![[mech-ch14-br2-butadiene-s1-b522eb914c.svg]]
> > [!step] Electrons
> > The π electrons of C1=C2 attack the δ+ end of the induced Brδ+–Brδ− dipole; the Br–Br bond breaks heterolytically and Br⁻ leaves.
>
> *3D:* [[07 Molecules/buta-1,3-diene|buta-1,3-diene]] · [[07 Molecules/bromine|bromine]] · [[07 Molecules/1-bromobut-3-en-2-yl cation (allylic)|1-bromobut-3-en-2-yl cation (allylic)]]
>
>
> ### Step 2: Resonance form with + on C4
> ![[mech-ch14-br2-butadiene-s2-275da3149c.svg]]
> > [!step] Electrons
> > The positive charge is delocalised over C2 and C4 of the allylic cation.
>
> *3D:* [[07 Molecules/allylic cation (other resonance form)|allylic cation (other resonance form)]]
>
>
> ### Step 3: Bromide attacks C4 (1,4 adduct) – or C2 (1,2 adduct)
> ![[mech-ch14-br2-butadiene-s3-fe739d274e.svg]]
> > [!step] Electrons
> > Br⁻ bonds to C4 giving 1,4-dibromobut-2-ene; attack at C2 (other resonance form) gives 3,4-dibromobut-1-ene.
>
> *3D:* [[07 Molecules/bromide ion|bromide ion]] · [[07 Molecules/(E)-1,4-dibromobut-2-ene (1,4 adduct)|(E)-1,4-dibromobut-2-ene (1,4 adduct)]] · [[07 Molecules/3,4-dibromobut-1-ene (1,2 adduct)|3,4-dibromobut-1-ene (1,2 adduct)]]


## HCl addition to 2-methylcyclohexa-1,3-diene (Worked Example 14.1)

<div class="mx-meta"><b>electrophilic addition</b> · HCl (1 equivalent) · ether, room temperature · §14.2</div>
<div class="mx-eq">2-methylcyclohexa-1,3-diene + HCl → 3-chloro-3-methylcyclohexene (1,2) + 3-chloro-1-methylcyclohexene (1,4) (+ minor 6-chloro-1-methylcyclohexene)</div>

Protonation at C1 gives a TERTIARY allylic cation (+ on C2 and C4), which is preferred over protonation at C4 (secondary allylic cation). Cl⁻ attacks C2 (1,2) or C4 (1,4).

> [!why] Key points
> Protonation at C4 instead gives a symmetrical SECONDARY allylic cation whose 1,2 and 1,4 adducts are the same: 6-chloro-1-methylcyclohexene (minor).
> Strategy: protonate each end of the diene, draw both resonance forms, attach Cl⁻ to each + carbon.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch14-hcl-2-methylcyclohexa-1-3-diene"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Protonation at C1: tertiary allylic cation
> ![[mech-ch14-hcl-2-methylcyclohexa-1-3-diene-s1-9491cb1491.svg]]
> > [!step] Electrons
> > The C1=C2 π electrons take H⁺ from HCl, putting the + charge on C2, which is tertiary and allylic.
>
> *3D:* [[07 Molecules/2-methylcyclohexa-1,3-diene|2-methylcyclohexa-1,3-diene]] · [[07 Molecules/hydrogen chloride (Brønsted–Lowry acid)|hydrogen chloride]] · [[07 Molecules/1-methylcyclohex-2-en-1-yl cation (3° allylic)|1-methylcyclohex-2-en-1-yl cation (3° allylic)]] · [[07 Molecules/protonation TS (74f3)|protonation TS]]
>
>
> ### Step 2: Cl⁻ attacks C2 (1,2 adduct)
> ![[mech-ch14-hcl-2-methylcyclohexa-1-3-diene-s2-8d54418eef.svg]]
> > [!step] Electrons
> > Cl⁻ bonds to the tertiary carbon C2: 3-chloro-3-methylcyclohexene.
>
> *3D:* [[07 Molecules/chloride ion – conjugate base|chloride ion]]
>
>
> ### Step 3: Other resonance form: Cl⁻ attacks C4 (1,4 adduct)
> ![[mech-ch14-hcl-2-methylcyclohexa-1-3-diene-s3-c0b9f54088.svg]]
> > [!step] Electrons
> > In the resonance form with + on C4, Cl⁻ bonds to C4: 3-chloro-1-methylcyclohexene.
>
> *3D:* [[07 Molecules/allylic cation, + on C4 resonance form|allylic cation, + on C4 resonance form]] · [[07 Molecules/3-chloro-1-methylcyclohexene (1,4 adduct)|3-chloro-1-methylcyclohexene (1,4 adduct)]]


## Equilibration of 3-bromobut-1-ene and 1-bromobut-2-ene via the allylic cation (Problem 14-5)

<div class="mx-meta"><b>SN1</b> · HBr (present), heat · 40 °C · §14.3</div>
<div class="mx-eq">3-bromobut-1-ene ⇌ 1-bromobut-2-ene (15 : 85 at equilibrium)</div>

At 40 °C the C–Br bond ionises (SN1-like) because the cation formed is allylic and stabilised. Br⁻ can return to either end, so the two adducts interconvert and the more stable 1,4 adduct accumulates.

> [!why] Key points
> This is why the 0 °C product mixture (71 : 29) changes to 15 : 85 when warmed to 40 °C with HBr.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch14-allylic-bromide-equilibration"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Ionisation of the 1,2 adduct
> ![[mech-ch14-allylic-bromide-equilibration-s1-3ec0b99123.svg]]
> > [!step] Electrons
> > The C–Br bond breaks heterolytically; bromide leaves and the allylic cation re-forms.
>
> *3D:* [[07 Molecules/3-bromobut-1-ene (1,2 adduct, kinetic product)|3-bromobut-1-ene]] · [[07 Molecules/but-3-en-2-yl cation (allylic)|allylic cation]]
>
>
> ### Step 2: Resonance
> ![[mech-ch14-allylic-bromide-equilibration-s2-602de27c07.svg]]
> > [!step] Electrons
> > Delocalisation puts the positive charge on C4.
>
> *3D:* [[07 Molecules/allylic cation, resonance form with + on C4|allylic cation (+ on C4)]]
>
>
> ### Step 3: Recombination at C4
> ![[mech-ch14-allylic-bromide-equilibration-s3-b242920371.svg]]
> > [!step] Electrons
> > Br⁻ bonds to C4, giving the more stable 1,4 adduct. All steps are reversible at 40 °C.
>
> *3D:* [[07 Molecules/bromide ion|bromide ion]] · [[07 Molecules/(E)-1-bromobut-2-ene (1,4 adduct, thermodynamic product)|1-bromobut-2-ene]]


## Diels–Alder reaction of buta-1,3-diene with but-3-en-2-one

<div class="mx-meta"><b>pericyclic</b> · but-3-en-2-one (methyl vinyl ketone) – dienophile · heat (e.g. benzene, 100 °C) · §14.4</div>
<div class="mx-eq">buta-1,3-diene + but-3-en-2-one → 1-(cyclohex-3-en-1-yl)ethan-1-one</div>

A [4+2] cycloaddition: in ONE step, through a cyclic six-membered transition state, the ends of the s-cis diene (C1, C4) bond to the two dienophile carbons, and the old C2–C3 single bond becomes a double bond. Three π bonds are replaced by two σ bonds and one π bond.

> [!why] Key points
> C1, C4 of the diene and both dienophile carbons rehybridise sp2 → sp3; C2, C3 stay sp2.
> The diene must be s-cis.
> Electron-withdrawing C=O on the dienophile speeds the reaction.
> Two C–C bonds and a ring made in one step; 100% atom economy.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch14-diels-alder-butadiene-mvk"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted cycloaddition (cyclic transition state)
> ![[mech-ch14-diels-alder-butadiene-mvk-s1-372ceb8243.svg]]
> > [!step] Electrons
> > Three arrows in a circle: the C1=C2 π pair forms the new C2=C3 π bond, the C3=C4 π pair forms the new C4–C5 σ bond, and the C5=C6 π pair forms the new C6–C1 σ bond. Both new σ bonds form at the same time (head-on overlap of p orbitals). Not polar, not radical – pericyclic.
>
> *3D:* [[07 Molecules/buta-1,3-diene|buta-1,3-diene (s-cis conformation)]] · [[07 Molecules/but-3-en-2-one (methyl vinyl ketone)|but-3-en-2-one (dienophile)]] · [[07 Molecules/cyclic (aromatic-like) six-membered TS|cyclic (aromatic-like) six-membered TS]] · [[07 Molecules/1-(cyclohex-3-en-1-yl)ethan-1-one|1-(cyclohex-3-en-1-yl)ethan-1-one]]


## Endo Diels–Alder reaction of cyclopenta-1,3-diene with maleic anhydride

<div class="mx-meta"><b>pericyclic</b> · maleic anhydride (furan-2,5-dione) · room temperature (ethyl acetate) · §14.5</div>
<div class="mx-eq">cyclopenta-1,3-diene + maleic anhydride → endo-bicyclo[2.2.1]hept-5-ene-2,3-dicarboxylic anhydride</div>

Cyclopentadiene is locked s-cis and is very reactive. The dienophile lies underneath the diene so that its C=O groups sit under the diene π system (better orbital overlap), giving only the ENDO adduct; the cis relationship of the dienophile's substituents is kept (stereospecific).

> [!why] Key points
> Endo = substituent syn (cis) to the LARGER of the other two bridges (here the CH=CH bridge).
> The exo adduct is not formed.
> Stereospecific: cis dienophile → cis substituents in the product.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch14-diels-alder-cyclopentadiene-maleic-anhydride"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted endo cycloaddition
> ![[mech-ch14-diels-alder-cyclopentadiene-maleic-anhydride-s1-55f8fe9e2c.svg]]
> > [!step] Electrons
> > The same cyclic three-arrow electron shift as any Diels–Alder. The anhydride ring approaches from below the diene with its C=O groups pointing towards the diene's C2=C3; in the product the anhydride is syn to the new C=C bridge (endo) and anti to the CH2 bridge.
>
> *3D:* [[07 Molecules/cyclopenta-1,3-diene (fixed s-cis)|cyclopenta-1,3-diene (fixed s-cis)]] · [[07 Molecules/maleic anhydride (dienophile)|maleic anhydride (dienophile)]] · [[07 Molecules/endo transition state|endo transition state]] · [[07 Molecules/endo adduct (cis-5-norbornene-endo-2,3-dicarboxylic anhydride)|endo adduct (cis-5-norbornene-endo-2,3-dicarboxylic anhydride)]]


## Dimerisation of cyclopenta-1,3-diene (self Diels–Alder)

<div class="mx-meta"><b>pericyclic</b> · none (neat) · 25 °C; reversed (retro-Diels–Alder) by heating to ~170 °C · §14.5</div>
<div class="mx-eq">2 cyclopenta-1,3-diene → endo-dicyclopentadiene (bicyclopentadiene)</div>

One molecule acts as the diene and one C=C of a second molecule acts as the dienophile. The endo adduct forms. Heating cracks the dimer back to the monomer, so cyclopentadiene is stored as its dimer and distilled fresh.

> [!why] Key points
> Cyclopentadiene is so reactive because it is permanently s-cis with C1 and C4 close together.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch14-cyclopentadiene-dimerisation"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted [4+2] cycloaddition
> ![[mech-ch14-cyclopentadiene-dimerisation-s1-2385bfdbe8.svg]]
> > [!step] Electrons
> > The diene molecule's C1 and C4 bond to C5 and C6 of the second molecule in one cyclic step; the second molecule's other C=C becomes a substituent ring positioned endo.
>
> *3D:* [[07 Molecules/cyclopenta-1,3-diene (fixed s-cis)|cyclopentadiene (diene)]] · [[07 Molecules/cyclic TS|cyclic TS]] · [[07 Molecules/endo-dicyclopentadiene|endo-dicyclopentadiene]]


## Intramolecular Diels–Alder in lovastatin biosynthesis (truncated model)

<div class="mx-meta"><b>pericyclic, biological / enzymatic</b> · enzyme (LovB, a Diels–Alderase activity) · Aspergillus terreus, physiological · §14.5</div>
<div class="mx-eq">thioester triene → octahydronaphthalene (decalin) thioester → … → lovastatin</div>

The diene and the dienophile (an α,β-unsaturated thioester) are in the same chain; a four-carbon tether lets them meet, so the cycloaddition builds two rings at once (a decalin). Model: methyl groups of the real precursor omitted.

> [!why] Key points
> Biological Diels–Alder reactions are rare.
> Intramolecular: entropy cost is low because both partners are in one molecule.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch14-lovastatin-intramolecular-diels-alder"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Intramolecular cycloaddition
> ![[mech-ch14-lovastatin-intramolecular-diels-alder-s1-f1cf61a35e.svg]]
> > [!step] Electrons
> > The diene (C8–C11) and the electron-poor C2=C3 (conjugated with C=O of the thioester) react in one cyclic step: C3–C8 closes the first six-membered ring (with the tether) and C2–C11 the second; a new C9=C10 double bond is left in the ring.
>
> *3D:* [[07 Molecules/S-methyl dodeca-2,8,10-trienethioate (truncated model of the triene)|S-methyl dodeca-2,8,10-trienethioate (truncated model of the triene)]] · [[07 Molecules/intramolecular cyclic TS|intramolecular cyclic TS]] · [[07 Molecules/decalin thioester (truncated model)|decalin thioester (truncated model)]]


## Radical (1,4) polymerisation of buta-1,3-diene

<div class="mx-meta"><b>radical polymerisation</b> · radical initiator In• (e.g. from a peroxide) · heat or light to start the initiator · §14.6</div>
<div class="mx-eq">n CH₂=CH–CH=CH₂ → –[CH₂–CH=CH–CH₂]n– (cis or trans polybutadiene)</div>

The initiator radical adds to C1, giving a resonance-stabilised allylic radical. Its C4 end adds to C1 of the next monomer, so each unit is joined 1,4 and keeps one C=C (between C2 and C3) – the double bonds in rubber.

> [!why] Key points
> Every repeat unit contains one C=C, which can be cis (Z) or trans (E).
> Natural rubber = Z-polyisoprene; gutta-percha = E-polyisoprene; neoprene = poly(chloroprene).
> Termination: two radicals combine or disproportionate (Ch 8).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch14-radical-polymerisation-butadiene"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Initiation: In• adds to C1
> ![[mech-ch14-radical-polymerisation-butadiene-s1-7f0c59483a.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the unpaired electron on the initiator (tert-butoxyl radical used as the model In•) pairs with one π electron to form the In–C1 bond; the other π electron stays on C2, giving an allylic radical.
>
> *3D:* [[07 Molecules/tert-butoxyl radical (model initiator In•)|tert-butoxyl radical (model initiator In•)]] · [[07 Molecules/buta-1,3-diene|buta-1,3-diene]]
>
>
> ### Step 2: Allylic radical: unpaired electron also on C4
> ![[mech-ch14-radical-polymerisation-butadiene-s2-f6a40214f7.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement shows the resonance: the radical is delocalised over C2 and C4 (here numbered 3 and 5), so the chain end can react at C4.
>
> *3D:* [[07 Molecules/allylic radical (resonance form 1)|allylic radical (resonance form 1)]] · [[07 Molecules/allylic radical (resonance form 2)|allylic radical (resonance form 2)]]
>
>
> ### Step 3: Propagation: 1,4 addition to the next monomer
> ![[mech-ch14-radical-polymerisation-butadiene-s3-fbaf837c7a.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the C4 radical end bonds to C1 of a new butadiene; a new allylic radical is formed and the chain grows by four carbons with a C=C in the middle of each unit.
>
> *3D:* [[07 Molecules/buta-1,3-diene|buta-1,3-diene (next monomer)]] · [[07 Molecules/growing poly(butadiene) chain (2 units, shown capped)|growing poly(butadiene) chain (2 units, shown capped)]]


## Acid-catalysed (cationic) polymerisation of buta-1,3-diene (Problem 14-12)

<div class="mx-meta"><b>electrophilic addition</b> · H⁺ (strong acid or Lewis acid initiator) · low temperature, non-nucleophilic counter-ion · §14.6</div>
<div class="mx-eq">n CH₂=CH–CH=CH₂ → –[CH₂–CH=CH–CH₂]n–</div>

H⁺ adds to C1 to give an allylic cation; a C=C of another monomer attacks the C4 end of that cation (1,4), giving a new allylic cation one unit longer. Repeating this builds the chain; loss of H⁺ ends it.

> [!why] Key points
> Same logic as electrophilic addition: electrophile = the growing carbocation, nucleophile = the monomer's π bond.
> Each unit keeps one C=C.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch14-acid-polymerisation-butadiene"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Initiation: protonation
> ![[mech-ch14-acid-polymerisation-butadiene-s1-12a2d5b4c2.svg]]
> > [!step] Electrons
> > C1=C2 π electrons take H⁺; an allylic cation forms (+ on C2 and C4).
>
> *3D:* [[07 Molecules/buta-1,3-diene|buta-1,3-diene]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|acid (H3O⁺ as model)]]
>
>
> ### Step 2: Propagation: monomer attacks the C4 end of the allylic cation
> ![[mech-ch14-acid-polymerisation-butadiene-s2-7703c07d26.svg]]
> > [!step] Electrons
> > Drawing the cation with + on C4, the π electrons of C1=C2 of a second butadiene form a bond to C4. The new cation is again allylic, so the process repeats (1,4 enchainment).
>
> *3D:* [[07 Molecules/allylic cation, resonance form with + on C4|allylic cation (+ on C4 form)]] · [[07 Molecules/buta-1,3-diene|buta-1,3-diene]]
>
>
> ### Step 3: Termination: loss of H⁺
> ![[mech-ch14-acid-polymerisation-butadiene-s3-f1c9c167ad.svg]]
> > [!step] Electrons
> > Eventually a base (e.g. water) removes an H⁺ from the carbon next to C⁺; the C–H electrons form a C=C, ending the chain with a conjugated diene unit.
>
> *3D:* [[07 Molecules/water (Brønsted–Lowry base)|water (base)]] · [[07 Molecules/short chain (2 units) after loss of H⁺|short chain (2 units) after loss of H⁺]]


## Formation of rhodopsin: 11-cis-retinal + lysine of opsin → protonated imine (truncated model)

<div class="mx-meta"><b>nucleophilic addition, condensation, biological / enzymatic</b> · opsin (lysine side-chain –NH₂) · rod cells of the retina, physiological pH · §14.9</div>
<div class="mx-eq">11-cis-retinal (R–CHO) + opsin–NH₂ → rhodopsin (R–CH=N⁺H–opsin) + H₂O</div>

The aldehyde of 11-cis-retinal condenses with the NH₂ of a lysine in opsin: nucleophilic addition gives a carbinolamine, which loses water to give an imine (Schiff base). In rhodopsin the imine N is protonated, which extends the conjugated chromophore. Model: retinal = (E)-but-2-enal, lysine = methylamine.

> [!why] Key points
> This is the general aldehyde + primary amine → imine condensation (Ch 19).
> The protonated imine extends conjugation, so rhodopsin absorbs visible light (~500 nm).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch14-rhodopsin-imine-formation"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Nucleophilic addition of the amine
> ![[mech-ch14-rhodopsin-imine-formation-s1-f1f5663e0f.svg]]
> > [!step] Electrons
> > The N lone pair attacks the δ+ carbonyl carbon; the C=O π electrons move onto O.
>
> *3D:* [[07 Molecules/(E)-but-2-enal (truncated model of 11-cis-retinal)|(E)-but-2-enal (truncated model of 11-cis-retinal)]] · [[07 Molecules/methylamine (truncated model of the lysine side chain)|methylamine (truncated model of the lysine side chain)]]
>
>
> ### Step 2: Proton transfer N → O
> ![[mech-ch14-rhodopsin-imine-formation-s2-9d14965953.svg]]
> > [!step] Electrons
> > O⁻ takes a proton from N⁺ to give the neutral carbinolamine.
>
> *3D:* [[07 Molecules/carbinolamine (af24)|carbinolamine]]
>
>
> ### Step 3: Protonation of OH
> ![[mech-ch14-rhodopsin-imine-formation-s3-fc15a8c23d.svg]]
> > [!step] Electrons
> > Acid catalysis converts OH into a good leaving group.
>
> *3D:* [[07 Molecules/oxonium (hydronium) ion – conjugate acid|acid catalyst (H3O⁺ model)]]
>
>
> ### Step 4: Loss of water gives the iminium ion
> ![[mech-ch14-rhodopsin-imine-formation-s4-ac1229396c.svg]]
> > [!step] Electrons
> > The N lone pair pushes out water, forming C=N⁺. In rhodopsin the protonated imine (iminium) is kept.
>
> *3D:* [[07 Molecules/protonated carbinolamine (4f91)|protonated carbinolamine]] · [[07 Molecules/protonated imine (Schiff base) – truncated model of rhodopsin's chromo|protonated imine (Schiff base) – truncated model of rhodopsin's chromophore]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]


## Light-driven cis→trans isomerisation of the C11=C12 bond in rhodopsin (truncated model)

<div class="mx-meta"><b>rearrangement, biological / enzymatic</b> · visible light (hν) · rod cell; occurs in ~2 × 10⁻¹³ s · §14.9</div>
<div class="mx-eq">rhodopsin (11-cis) → metarhodopsin II (all-trans)</div>

Absorbing a photon promotes a π electron from the HOMO to the LUMO (π → π*). In the excited state the C11=C12 π bond is effectively broken, so rotation about it is free; the molecule relaxes into the trans geometry. The change of shape triggers the nerve impulse. Drawn formally as π-bond homolysis and recombination.

> [!why] Key points
> In the dark this isomerisation would take ~1100 years.
> all-trans-Retinal is released and enzymatically isomerised back to 11-cis-retinal.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch14-rhodopsin-photoisomerisation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Photoexcitation breaks the C11=C12 π bond
> ![[mech-ch14-rhodopsin-photoisomerisation-s1-8936242fbf.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement used as a formal picture: hν promotes a π electron (π → π*), so the C11–C12 bond loses its π character; the two carbons are now joined only by a σ bond and can rotate.
>
> *3D:* [[07 Molecules/11-cis iminium (truncated model of rhodopsin chromophore)|11-cis iminium (truncated model of rhodopsin chromophore)]]
>
>
> ### Step 2: Rotation and re-formation of the π bond (trans)
> ![[mech-ch14-rhodopsin-photoisomerisation-s2-b2307b6699.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: after a 180° twist about C11–C12 the two electrons pair again, giving the more stable trans (E) double bond.
>
> *3D:* [[07 Molecules/twisted excited state drawn as a 1,2-diradical (formal)|twisted excited state drawn as a 1,2-diradical (formal)]] · [[07 Molecules/all-trans iminium (truncated model of metarhodopsin II chromophore)|all-trans iminium (truncated model of metarhodopsin II chromophore)]]


## Photolysis of a diazonaphthoquinone (photoresist): N2 loss, Wolff rearrangement, hydration of the ketene

<div class="mx-meta"><b>rearrangement, nucleophilic addition</b> · UV light (hν), H₂O · exposure through a mask, water vapour · §Chemistry Matters (photolithography)</div>
<div class="mx-eq">2-diazonaphthalen-1(2H)-one + H₂O → 1H-indene-1-carboxylic acid (base-soluble) + N₂</div>

UV light expels N₂ to give a carbene next to C=O; an aryl–C bond migrates to the carbene carbon (Wolff rearrangement, ring contraction) to give a ketene, which adds water to give a carboxylic acid. The acid dissolves in dilute base, so exposed resist washes away.

> [!why] Key points
> Unexposed resist (diazoquinone + novolac) is insoluble in base; exposed resist contains a carboxylic acid and dissolves.
> The Wolff rearrangement is a 1,2-shift to an electron-deficient carbon, like a carbocation rearrangement.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch14-diazoquinone-wolff-rearrangement"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Loss of N2 gives a carbene
> ![[mech-ch14-diazoquinone-wolff-rearrangement-s1-4b01f7cbf5.svg]]
> > [!step] Electrons
> > On absorbing UV light the C=N bond breaks with the electrons staying on C2 (a carbene, 6 valence electrons) while N4's lone pair forms the N≡N triple bond; N2 gas is lost.
>
> *3D:* [[07 Molecules/2-diazonaphthalen-1(2H)-one (diazonaphthoquinone)|2-diazonaphthalen-1(2H)-one (diazonaphthoquinone)]]
>
>
> ### Step 2: Wolff rearrangement: ring contraction to a ketene
> ![[mech-ch14-diazoquinone-wolff-rearrangement-s2-a3414f8e71.svg]]
> > [!step] Electrons
> > The aryl carbon C8a migrates with its bonding pair from the carbonyl carbon to the electron-deficient carbene carbon; the carbene lone pair forms a C=C to the old carbonyl carbon, giving a ketene (C=C=O) and a five-membered ring.
>
> *3D:* [[07 Molecules/α-keto carbene|α-keto carbene]] · [[07 Molecules/indenylidene ketene|indenylidene ketene]]
>
>
> ### Step 3: Water adds to the ketene
> ![[mech-ch14-diazoquinone-wolff-rearrangement-s3-f1266ef37a.svg]]
> > [!step] Electrons
> > A lone pair on water attacks the central (sp) carbon of the ketene; the C=C π electrons move onto C2 (an enolate-type carbanion).
>
> *3D:* [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 4: Proton transfer gives the carboxylic acid
> ![[mech-ch14-diazoquinone-wolff-rearrangement-s4-bfaf112967.svg]]
> > [!step] Electrons
> > C2 picks up a proton (in practice via the solvent) and the oxonium loses it, giving the neutral carboxylic acid.
>
> *3D:* [[07 Molecules/water–ketene adduct (zwitterion)|water–ketene adduct (zwitterion)]] · [[07 Molecules/1H-indene-1-carboxylic acid|1H-indene-1-carboxylic acid]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
