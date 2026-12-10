---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 8
page: "mechanisms"
mechanisms: 17
tags: ["oc/ch08", "oc/mechanisms", "mech/acid-base", "mech/addition-other", "mech/biological-enzymatic", "mech/conjugate-addition", "mech/electrophilic-addition", "mech/elimination-other", "mech/hydrolysis", "mech/oxidation", "mech/pericyclic", "mech/radical-addition", "mech/radical-polymerisation", "mech/reduction", "mech/sn2"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 8"]]})
```

> [!tabs]
> [[08 Source Notes|Source]] [[08 Simple Notes|Simple]] **Mechanisms** [[08 Flashcards|Flashcards]] [[08 Practice Questions|Questions]] [[08 Exam Paper|Paper]] [[08 Definitions|Defs]] [[08 Equations|Eqns]] [[07 Mechanisms|◀ 7]] [[09 Mechanisms|9 ▶]]

# 8 · Mechanisms

> [!lede]
> Every mechanism in chapter 8, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 8, strip: true})
```

> [!hero] 17 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (17)
> - [[#Bromination of cyclopentene via a bromonium ion|Bromination of cyclopentene via a bromonium ion]]
> - [[#Bromohydrin formation from propene (Br2 / H2O)|Bromohydrin formation from propene (Br2 / H2O)]]
> - [[#Acid-catalysed hydration of 2-methylpropene|Acid-catalysed hydration of 2-methylpropene]]
> - [[#Oxymercuration–demercuration of propene|Oxymercuration–demercuration of propene]]
> - [[#Hydroboration of 1-methylcyclopentene|Hydroboration of 1-methylcyclopentene]]
> - [[#Catalytic hydrogenation of 1,2-dimethylcyclohexene on a metal surface|Catalytic hydrogenation of 1,2-dimethylcyclohexene on a metal surface]]
> - [[#Biological reduction of trans-crotonyl ACP by NADPH|Biological reduction of trans-crotonyl ACP by NADPH]]
> - [[#Epoxidation of cis-but-2-ene with mCPBA|Epoxidation of cis-but-2-ene with mCPBA]]
> - [[#Epoxide formation from a halohydrin with base|Epoxide formation from a halohydrin with base]]
> - [[#Acid-catalysed hydrolysis of an epoxide to a trans-1,2-diol|Acid-catalysed hydrolysis of an epoxide to a trans-1,2-diol]]
> - [[#Hydroxylation of 1,2-dimethylcyclopentene with OsO4|Hydroxylation of 1,2-dimethylcyclopentene with OsO4]]
> - [[#Ozonolysis of 2-methylbut-2-ene (Criegee mechanism)|Ozonolysis of 2-methylbut-2-ene (Criegee mechanism)]]
> - [[#Cleavage of a 1,2-diol by periodic acid|Cleavage of a 1,2-diol by periodic acid]]
> - [[#Dichlorocarbene from chloroform and addition to cyclohexene|Dichlorocarbene from chloroform and addition to cyclohexene]]
> - [[#Radical chain polymerisation of ethene|Radical chain polymerisation of ethene]]
> - [[#Chain termination by disproportionation|Chain termination by disproportionation]]
> - [[#Prostaglandin biosynthesis: radical additions to O2 and C=C (truncated model)|Prostaglandin biosynthesis: radical additions to O2 and C=C (truncated model)]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch08-br2-addition-cyclopentene", "name": "Bromination of cyclopentene via a bromonium ion", "mols": [{"sdf": "07 Molecules/sdf/92df7aa0bf.sdf", "svg": "07 Molecules/_svg/92df7aa0bf.svg", "name": "cyclopentene", "role": "reactant", "dashed": [], "note": "07 Molecules/cyclopentene"}, {"sdf": "07 Molecules/sdf/3b7add12ce.sdf", "svg": "07 Molecules/_svg/3b7add12ce.svg", "name": "bromine", "role": "reagent", "dashed": [], "note": "07 Molecules/bromine"}, {"sdf": "07 Molecules/sdf/5478ae2ea9.sdf", "svg": "07 Molecules/_svg/5478ae2ea9.svg", "name": "cyclopentene bromonium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/cyclopentene bromonium ion"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/bromide ion"}, {"sdf": "07 Molecules/sdf/6331f111f7.sdf", "svg": "07 Molecules/_svg/6331f111f7.svg", "name": "trans-1,2-dibromocyclopentane (one enantiomer of the racemate)", "role": "product", "dashed": [], "note": "07 Molecules/trans-1,2-dibromocyclopentane (one enantiomer of the racemate)"}]}, {"id": "ch08-bromohydrin-propene", "name": "Bromohydrin formation from propene (Br2 / H2O)", "mols": [{"sdf": "07 Molecules/sdf/4e859b5324.sdf", "svg": "07 Molecules/_svg/4e859b5324.svg", "name": "propene", "role": "reactant", "dashed": [], "note": "07 Molecules/propene"}, {"sdf": "07 Molecules/sdf/3b7add12ce.sdf", "svg": "07 Molecules/_svg/3b7add12ce.svg", "name": "bromine", "role": "reagent", "dashed": [], "note": "07 Molecules/bromine"}, {"sdf": "07 Molecules/sdf/0f3b116e97.sdf", "svg": "07 Molecules/_svg/0f3b116e97.svg", "name": "propene bromonium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/propene bromonium ion"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/317cce127e.sdf", "svg": "07 Molecules/_svg/317cce127e.svg", "name": "protonated bromohydrin", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated bromohydrin"}, {"sdf": "07 Molecules/sdf/afee1270d8.sdf", "svg": "07 Molecules/_svg/afee1270d8.svg", "name": "1-bromopropan-2-ol", "role": "product", "dashed": [], "note": "07 Molecules/1-bromopropan-2-ol"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "product", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}]}, {"id": "ch08-acid-hydration-2-methylpropene", "name": "Acid-catalysed hydration of 2-methylpropene", "mols": [{"sdf": "07 Molecules/sdf/62b5354df5.sdf", "svg": "07 Molecules/_svg/62b5354df5.svg", "name": "2-methylpropene", "role": "reactant", "dashed": [], "note": "07 Molecules/2-methylpropene"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid catalyst)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/8d8d7a0c0c.sdf", "svg": "07 Molecules/_svg/8d8d7a0c0c.svg", "name": "TS for protonation", "role": "transition state", "dashed": [[3, 4], [4, 5]], "note": "07 Molecules/TS for protonation (8d8d)"}, {"sdf": "07 Molecules/sdf/c0f2e6b5d4.sdf", "svg": "07 Molecules/_svg/c0f2e6b5d4.svg", "name": "tert-butyl cation (3° carbocation)", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-methylpropan-2-yl (tert-butyl) cation"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/cec726d448.sdf", "svg": "07 Molecules/_svg/cec726d448.svg", "name": "protonated 2-methylpropan-2-ol", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated 2-methylpropan-2-ol (oxonium ion)"}, {"sdf": "07 Molecules/sdf/8ec5351bef.sdf", "svg": "07 Molecules/_svg/8ec5351bef.svg", "name": "2-methylpropan-2-ol", "role": "product", "dashed": [], "note": "07 Molecules/2-methylpropan-2-ol"}]}, {"id": "ch08-oxymercuration-propene", "name": "Oxymercuration–demercuration of propene", "mols": [{"sdf": "07 Molecules/sdf/4e859b5324.sdf", "svg": "07 Molecules/_svg/4e859b5324.svg", "name": "propene", "role": "reactant", "dashed": [], "note": "07 Molecules/propene"}, {"sdf": "07 Molecules/sdf/365fc8a963.sdf", "svg": "07 Molecules/_svg/365fc8a963.svg", "name": "acetoxymercury cation (from Hg(OAc)2)", "role": "reagent", "dashed": [], "note": "07 Molecules/acetoxymercury cation (from Hg(OAc)2)"}, {"sdf": "07 Molecules/sdf/2797a1ffac.sdf", "svg": "07 Molecules/_svg/2797a1ffac.svg", "name": "mercurinium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/mercurinium ion (2797)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/6d16a6f19d.sdf", "svg": "07 Molecules/_svg/6d16a6f19d.svg", "name": "organomercury alcohol", "role": "intermediate", "dashed": [], "note": "07 Molecules/organomercury alcohol"}, {"sdf": "07 Molecules/sdf/cb604580a5.sdf", "svg": "07 Molecules/_svg/cb604580a5.svg", "name": "borohydride ion (NaBH4)", "role": "reagent", "dashed": [], "note": "07 Molecules/tetrahydridoborate ion (from NaBH4)"}, {"sdf": "07 Molecules/sdf/35326b933c.sdf", "svg": "07 Molecules/_svg/35326b933c.svg", "name": "propan-2-ol", "role": "product", "dashed": [], "note": "07 Molecules/propan-2-ol"}, {"sdf": "07 Molecules/sdf/6c04d5e239.sdf", "svg": "07 Molecules/_svg/6c04d5e239.svg", "name": "mercury metal", "role": "product", "dashed": [], "note": "07 Molecules/mercury metal"}]}, {"id": "ch08-hydroboration-1-methylcyclopentene", "name": "Hydroboration of 1-methylcyclopentene", "mols": [{"sdf": "07 Molecules/sdf/d27a4593a1.sdf", "svg": "07 Molecules/_svg/d27a4593a1.svg", "name": "1-methylcyclopentene", "role": "reactant", "dashed": [], "note": "07 Molecules/1-methylcyclopentene"}, {"sdf": "07 Molecules/sdf/ae4f281df5.sdf", "svg": "07 Molecules/_svg/ae4f281df5.svg", "name": "borane (as BH3·THF)", "role": "reagent", "dashed": [], "note": "07 Molecules/borane (as BH3·THF)"}, {"sdf": "07 Molecules/sdf/2e12eb4b45.sdf", "svg": "07 Molecules/_svg/2e12eb4b45.svg", "name": "four-centre hydroboration TS", "role": "transition state", "dashed": [[5, 6], [1, 7], [7, 6]], "note": "07 Molecules/four-centre hydroboration TS (2e12)"}, {"sdf": "07 Molecules/sdf/079aeaf9da.sdf", "svg": "07 Molecules/_svg/079aeaf9da.svg", "name": "(trans-2-methylcyclopentyl)borane", "role": "product", "dashed": [], "note": "07 Molecules/(trans-2-methylcyclopentyl)borane"}]}, {"id": "ch08-catalytic-hydrogenation", "name": "Catalytic hydrogenation of 1,2-dimethylcyclohexene on a metal surface", "mols": [{"sdf": "07 Molecules/sdf/40b2891efb.sdf", "svg": "07 Molecules/_svg/40b2891efb.svg", "name": "hydrogen", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen"}, {"sdf": "07 Molecules/sdf/45968b40f3.sdf", "svg": "07 Molecules/_svg/45968b40f3.svg", "name": "palladium surface atom", "role": "catalyst", "dashed": [], "note": "07 Molecules/palladium surface atom"}, {"sdf": "07 Molecules/sdf/52f77901b4.sdf", "svg": "07 Molecules/_svg/52f77901b4.svg", "name": "1,2-dimethylcyclohexene", "role": "reactant", "dashed": [], "note": "07 Molecules/1,2-dimethylcyclohexene"}, {"sdf": "07 Molecules/sdf/c5159ae13e.sdf", "svg": "07 Molecules/_svg/c5159ae13e.svg", "name": "half-hydrogenated surface intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/half-hydrogenated surface intermediate"}, {"sdf": "07 Molecules/sdf/7d1ecdebfe.sdf", "svg": "07 Molecules/_svg/7d1ecdebfe.svg", "name": "cis-1,2-dimethylcyclohexane", "role": "product", "dashed": [], "note": "07 Molecules/cis-1,2-dimethylcyclohexane"}]}, {"id": "ch08-nadph-reduction-crotonyl", "name": "Biological reduction of trans-crotonyl ACP by NADPH", "mols": [{"sdf": "07 Molecules/sdf/6f99667765.sdf", "svg": "07 Molecules/_svg/6f99667765.svg", "name": "NADPH (truncated model: 1-methyl-1,4-dihydronicotinamide)", "role": "reagent", "dashed": [], "note": "07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)"}, {"sdf": "07 Molecules/sdf/105a061e49.sdf", "svg": "07 Molecules/_svg/105a061e49.svg", "name": "trans-crotonyl ACP (truncated model: S-methyl thioester)", "role": "reactant", "dashed": [], "note": "07 Molecules/trans-crotonyl ACP (truncated model - S-methyl thioester)"}, {"sdf": "07 Molecules/sdf/dd2eba45a6.sdf", "svg": "07 Molecules/_svg/dd2eba45a6.svg", "name": "thioester enolate (truncated model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/thioester enolate (truncated model) (dd2e)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "HA (modelled as H3O⁺)", "role": "reagent", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/b04c3b09db.sdf", "svg": "07 Molecules/_svg/b04c3b09db.svg", "name": "butyryl ACP (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/butyryl ACP (truncated model)"}, {"sdf": "07 Molecules/sdf/6151129c3c.sdf", "svg": "07 Molecules/_svg/6151129c3c.svg", "name": "NADP⁺ (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)"}]}, {"id": "ch08-epoxidation-peroxyacid", "name": "Epoxidation of cis-but-2-ene with mCPBA", "mols": [{"sdf": "07 Molecules/sdf/0e4d74cd93.sdf", "svg": "07 Molecules/_svg/0e4d74cd93.svg", "name": "cis-but-2-ene", "role": "reactant", "dashed": [], "note": "07 Molecules/cis-but-2-ene"}, {"sdf": "07 Molecules/sdf/a6922b82f2.sdf", "svg": "07 Molecules/_svg/a6922b82f2.svg", "name": "meta-chloroperoxybenzoic acid", "role": "reagent", "dashed": [], "note": "07 Molecules/meta-chloroperoxybenzoic acid"}, {"sdf": "07 Molecules/sdf/3047334984.sdf", "svg": "07 Molecules/_svg/3047334984.svg", "name": "butterfly TS", "role": "transition state", "dashed": [[1, 4], [2, 4]], "note": "07 Molecules/butterfly TS"}, {"sdf": "07 Molecules/sdf/da9ae6b72f.sdf", "svg": "07 Molecules/_svg/da9ae6b72f.svg", "name": "cis-2,3-dimethyloxirane (meso)", "role": "product", "dashed": [], "note": "07 Molecules/cis-2,3-dimethyloxirane (meso)"}, {"sdf": "07 Molecules/sdf/cbf2addf00.sdf", "svg": "07 Molecules/_svg/cbf2addf00.svg", "name": "3-chlorobenzoic acid", "role": "product", "dashed": [], "note": "07 Molecules/3-chlorobenzoic acid"}]}, {"id": "ch08-halohydrin-to-epoxide", "name": "Epoxide formation from a halohydrin with base", "mols": [{"sdf": "07 Molecules/sdf/1355d038cc.sdf", "svg": "07 Molecules/_svg/1355d038cc.svg", "name": "trans-2-chlorocyclohexanol", "role": "reactant", "dashed": [], "note": "07 Molecules/trans-2-chlorocyclohexanol"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/7f20375224.sdf", "svg": "07 Molecules/_svg/7f20375224.svg", "name": "alkoxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/alkoxide (7f20)"}, {"sdf": "07 Molecules/sdf/377b9e8eb5.sdf", "svg": "07 Molecules/_svg/377b9e8eb5.svg", "name": "intramolecular SN2 TS", "role": "transition state", "dashed": [[0, 6], [6, 7]], "note": "07 Molecules/intramolecular SN2 TS (377b)"}, {"sdf": "07 Molecules/sdf/6d40f15e8b.sdf", "svg": "07 Molecules/_svg/6d40f15e8b.svg", "name": "cyclohexene oxide", "role": "product", "dashed": [], "note": "07 Molecules/cyclohexene oxide"}, {"sdf": "07 Molecules/sdf/825a95e02d.sdf", "svg": "07 Molecules/_svg/825a95e02d.svg", "name": "chloride ion", "role": "product", "dashed": [], "note": "07 Molecules/chloride ion – conjugate base"}]}, {"id": "ch08-epoxide-acid-hydrolysis", "name": "Acid-catalysed hydrolysis of an epoxide to a trans-1,2-diol", "mols": [{"sdf": "07 Molecules/sdf/6d40f15e8b.sdf", "svg": "07 Molecules/_svg/6d40f15e8b.svg", "name": "cyclohexene oxide", "role": "reactant", "dashed": [], "note": "07 Molecules/cyclohexene oxide"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/18ff82dea4.sdf", "svg": "07 Molecules/_svg/18ff82dea4.svg", "name": "protonated epoxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated epoxide (18ff)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/edbc933608.sdf", "svg": "07 Molecules/_svg/edbc933608.svg", "name": "ring-opening TS", "role": "transition state", "dashed": [[7, 8], [0, 7]], "note": "07 Molecules/ring-opening TS"}, {"sdf": "07 Molecules/sdf/3e3d955a3d.sdf", "svg": "07 Molecules/_svg/3e3d955a3d.svg", "name": "protonated diol", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated diol (3e3d)"}, {"sdf": "07 Molecules/sdf/3e7ee62bb4.sdf", "svg": "07 Molecules/_svg/3e7ee62bb4.svg", "name": "trans-cyclohexane-1,2-diol (racemic)", "role": "product", "dashed": [], "note": "07 Molecules/trans-cyclohexane-1,2-diol (racemic)"}]}, {"id": "ch08-oso4-hydroxylation", "name": "Hydroxylation of 1,2-dimethylcyclopentene with OsO4", "mols": [{"sdf": "07 Molecules/sdf/c719b1479b.sdf", "svg": "07 Molecules/_svg/c719b1479b.svg", "name": "1,2-dimethylcyclopentene", "role": "reactant", "dashed": [], "note": "07 Molecules/1,2-dimethylcyclopentene"}, {"sdf": "07 Molecules/sdf/508dfbe56e.sdf", "svg": "07 Molecules/_svg/508dfbe56e.svg", "name": "osmium tetroxide", "role": "reagent", "dashed": [], "note": "07 Molecules/osmium tetroxide"}, {"sdf": "07 Molecules/sdf/81b0dbfe15.sdf", "svg": "07 Molecules/_svg/81b0dbfe15.svg", "name": "[3+2] cycloaddition TS", "role": "transition state", "dashed": [[1, 11], [5, 7]], "note": "07 Molecules/[3+2] cycloaddition TS"}, {"sdf": "07 Molecules/sdf/5564c3f662.sdf", "svg": "07 Molecules/_svg/5564c3f662.svg", "name": "cyclic osmate ester", "role": "intermediate", "dashed": [], "note": "07 Molecules/cyclic osmate ester"}, {"sdf": "07 Molecules/sdf/c41a50fa30.sdf", "svg": "07 Molecules/_svg/c41a50fa30.svg", "name": "cis-1,2-dimethylcyclopentane-1,2-diol", "role": "product", "dashed": [], "note": "07 Molecules/cis-1,2-dimethylcyclopentane-1,2-diol"}]}, {"id": "ch08-ozonolysis", "name": "Ozonolysis of 2-methylbut-2-ene (Criegee mechanism)", "mols": [{"sdf": "07 Molecules/sdf/4ab0e50f6a.sdf", "svg": "07 Molecules/_svg/4ab0e50f6a.svg", "name": "2-methylbut-2-ene", "role": "reactant", "dashed": [], "note": "07 Molecules/2-methylbut-2-ene"}, {"sdf": "07 Molecules/sdf/21be9ceae2.sdf", "svg": "07 Molecules/_svg/21be9ceae2.svg", "name": "ozone", "role": "reagent", "dashed": [], "note": "07 Molecules/ozone"}, {"sdf": "07 Molecules/sdf/7f1cd5da8f.sdf", "svg": "07 Molecules/_svg/7f1cd5da8f.svg", "name": "cycloaddition TS", "role": "transition state", "dashed": [[1, 3], [6, 5]], "note": "07 Molecules/cycloaddition TS"}, {"sdf": "07 Molecules/sdf/ac33f816d5.sdf", "svg": "07 Molecules/_svg/ac33f816d5.svg", "name": "molozonide", "role": "intermediate", "dashed": [], "note": "07 Molecules/molozonide"}, {"sdf": "07 Molecules/sdf/a2fe2176ee.sdf", "svg": "07 Molecules/_svg/a2fe2176ee.svg", "name": "propanone", "role": "intermediate", "dashed": [], "note": "07 Molecules/propanone (acetone)"}, {"sdf": "07 Molecules/sdf/fd665d9d1c.sdf", "svg": "07 Molecules/_svg/fd665d9d1c.svg", "name": "carbonyl oxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/carbonyl oxide"}, {"sdf": "07 Molecules/sdf/00e1b424db.sdf", "svg": "07 Molecules/_svg/00e1b424db.svg", "name": "ozonide", "role": "intermediate", "dashed": [], "note": "07 Molecules/ozonide"}, {"sdf": "07 Molecules/sdf/df269a697b.sdf", "svg": "07 Molecules/_svg/df269a697b.svg", "name": "ethanal", "role": "product", "dashed": [], "note": "07 Molecules/ethanal (acetaldehyde)"}]}, {"id": "ch08-periodate-diol-cleavage", "name": "Cleavage of a 1,2-diol by periodic acid", "mols": [{"sdf": "07 Molecules/sdf/eb3f5169a1.sdf", "svg": "07 Molecules/_svg/eb3f5169a1.svg", "name": "2,3-dimethylbutane-2,3-diol", "role": "reactant", "dashed": [], "note": "07 Molecules/2,3-dimethylbutane-2,3-diol"}, {"sdf": "07 Molecules/sdf/02b01a76a9.sdf", "svg": "07 Molecules/_svg/02b01a76a9.svg", "name": "periodic acid", "role": "reagent", "dashed": [], "note": "07 Molecules/periodic acid"}, {"sdf": "07 Molecules/sdf/4536de7ccd.sdf", "svg": "07 Molecules/_svg/4536de7ccd.svg", "name": "cyclic periodate ester", "role": "intermediate", "dashed": [], "note": "07 Molecules/cyclic periodate ester"}, {"sdf": "07 Molecules/sdf/a2fe2176ee.sdf", "svg": "07 Molecules/_svg/a2fe2176ee.svg", "name": "propanone (2 equiv)", "role": "product", "dashed": [], "note": "07 Molecules/propanone (acetone)"}, {"sdf": "07 Molecules/sdf/e9d4f501bb.sdf", "svg": "07 Molecules/_svg/e9d4f501bb.svg", "name": "iodic acid", "role": "product", "dashed": [], "note": "07 Molecules/iodic acid"}]}, {"id": "ch08-dichlorocarbene-cyclopropanation", "name": "Dichlorocarbene from chloroform and addition to cyclohexene", "mols": [{"sdf": "07 Molecules/sdf/71cb997515.sdf", "svg": "07 Molecules/_svg/71cb997515.svg", "name": "chloroform (trichloromethane)", "role": "reactant", "dashed": [], "note": "07 Molecules/chloroform (trichloromethane)"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/c113742f08.sdf", "svg": "07 Molecules/_svg/c113742f08.svg", "name": "trichloromethanide anion", "role": "intermediate", "dashed": [], "note": "07 Molecules/trichloromethanide anion"}, {"sdf": "07 Molecules/sdf/36a45fa1e3.sdf", "svg": "07 Molecules/_svg/36a45fa1e3.svg", "name": "cyclohexene", "role": "reactant", "dashed": [], "note": "07 Molecules/cyclohexene"}, {"sdf": "07 Molecules/sdf/1cff3b9bb3.sdf", "svg": "07 Molecules/_svg/1cff3b9bb3.svg", "name": "dichlorocarbene", "role": "intermediate", "dashed": [], "note": "07 Molecules/dichlorocarbene"}, {"sdf": "07 Molecules/sdf/b56d7026f4.sdf", "svg": "07 Molecules/_svg/b56d7026f4.svg", "name": "carbene addition TS", "role": "transition state", "dashed": [[3, 1], [8, 1]], "note": "07 Molecules/carbene addition TS"}, {"sdf": "07 Molecules/sdf/e4e02cd733.sdf", "svg": "07 Molecules/_svg/e4e02cd733.svg", "name": "7,7-dichlorobicyclo[4.1.0]heptane", "role": "product", "dashed": [], "note": "07 Molecules/7,7-dichlorobicyclo[4.1.0]heptane"}]}, {"id": "ch08-radical-polymerisation-ethene", "name": "Radical chain polymerisation of ethene", "mols": [{"sdf": "07 Molecules/sdf/e6c4b72a12.sdf", "svg": "07 Molecules/_svg/e6c4b72a12.svg", "name": "benzoyl peroxide", "role": "reagent", "dashed": [], "note": "07 Molecules/benzoyl peroxide"}, {"sdf": "07 Molecules/sdf/a2587e5102.sdf", "svg": "07 Molecules/_svg/a2587e5102.svg", "name": "benzoyloxy radical", "role": "intermediate", "dashed": [], "note": "07 Molecules/benzoyloxy radical"}, {"sdf": "07 Molecules/sdf/1545434ad0.sdf", "svg": "07 Molecules/_svg/1545434ad0.svg", "name": "phenyl radical", "role": "intermediate", "dashed": [], "note": "07 Molecules/phenyl radical"}, {"sdf": "07 Molecules/sdf/67f56ffc88.sdf", "svg": "07 Molecules/_svg/67f56ffc88.svg", "name": "ethene", "role": "reactant", "dashed": [], "note": "07 Molecules/ethene"}, {"sdf": "07 Molecules/sdf/541a205eaa.sdf", "svg": "07 Molecules/_svg/541a205eaa.svg", "name": "growing chain radical", "role": "intermediate", "dashed": [], "note": "07 Molecules/growing chain radical"}, {"sdf": "07 Molecules/sdf/cbf9411d22.sdf", "svg": "07 Molecules/_svg/cbf9411d22.svg", "name": "chain radical (short model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/chain radical (short model)"}, {"sdf": "07 Molecules/sdf/05ee512fbf.sdf", "svg": "07 Molecules/_svg/05ee512fbf.svg", "name": "polymer chain (short model)", "role": "product", "dashed": [], "note": "07 Molecules/polymer chain (short model)"}]}, {"id": "ch08-radical-disproportionation", "name": "Chain termination by disproportionation", "mols": [{"sdf": "07 Molecules/sdf/c3319ce572.sdf", "svg": "07 Molecules/_svg/c3319ce572.svg", "name": "chain-end radical (short model)", "role": "reactant", "dashed": [], "note": "07 Molecules/chain-end radical (short model)"}, {"sdf": "07 Molecules/sdf/d46432d5b3.sdf", "svg": "07 Molecules/_svg/d46432d5b3.svg", "name": "saturated chain end (model)", "role": "product", "dashed": [], "note": "07 Molecules/saturated chain end (model)"}, {"sdf": "07 Molecules/sdf/b24334aa53.sdf", "svg": "07 Molecules/_svg/b24334aa53.svg", "name": "alkene chain end (model)", "role": "product", "dashed": [], "note": "07 Molecules/alkene chain end (model)"}]}, {"id": "ch08-prostaglandin-radical-cyclisation", "name": "Prostaglandin biosynthesis: radical additions to O2 and C=C (truncated model)", "mols": [{"sdf": "07 Molecules/sdf/9aca1fdd95.sdf", "svg": "07 Molecules/_svg/9aca1fdd95.svg", "name": "arachidonic acid (truncated model)", "role": "reactant", "dashed": [], "note": "07 Molecules/arachidonic acid (truncated model)"}, {"sdf": "07 Molecules/sdf/b2373d605d.sdf", "svg": "07 Molecules/_svg/b2373d605d.svg", "name": "Fe–O• radical (truncated model: methoxyl radical)", "role": "reagent", "dashed": [], "note": "07 Molecules/Fe–O• radical (truncated model - methoxyl radical)"}, {"sdf": "07 Molecules/sdf/af45fefdac.sdf", "svg": "07 Molecules/_svg/af45fefdac.svg", "name": "dioxygen (triplet diradical)", "role": "reagent", "dashed": [], "note": "07 Molecules/dioxygen (triplet diradical)"}, {"sdf": "07 Molecules/sdf/2d968a6b9b.sdf", "svg": "07 Molecules/_svg/2d968a6b9b.svg", "name": "peroxyl radical (truncated model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/peroxyl radical (truncated model) (2d96)"}, {"sdf": "07 Molecules/sdf/390a38e5fb.sdf", "svg": "07 Molecules/_svg/390a38e5fb.svg", "name": "C8 radical (truncated model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/C8 radical (truncated model)"}, {"sdf": "07 Molecules/sdf/a67cb8bdc9.sdf", "svg": "07 Molecules/_svg/a67cb8bdc9.svg", "name": "bicyclic allylic radical (truncated model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/bicyclic allylic radical (truncated model)"}, {"sdf": "07 Molecules/sdf/c12ae9a709.sdf", "svg": "07 Molecules/_svg/c12ae9a709.svg", "name": "PGG2-type hydroperoxide (truncated model, after H transfer)", "role": "product", "dashed": [], "note": "07 Molecules/PGG2-type hydroperoxide (truncated model, after H transfer)"}]}]})
```


## Bromination of cyclopentene via a bromonium ion

<div class="mx-meta"><b>electrophilic addition</b> · Br₂ · CH₂Cl₂ (or other inert solvent), room temperature, dark · §8.2</div>
<div class="mx-eq">cyclopentene + Br₂ → trans-1,2-dibromocyclopentane (racemic)</div>

The alkene π electrons attack Br₂ to give a bridged bromonium ion in one step; Br⁻ then opens the ring from the face opposite the bridging Br, so the two Br atoms add anti and only the trans dibromide forms.

> [!why] Key points
> Anti addition is the evidence for the bridged bromonium ion: a planar carbocation would give cis + trans.
> Attack at either carbon is equally likely, so the trans product is racemic.
> Cl₂ reacts the same way via a chloronium ion.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch08-br2-addition-cyclopentene"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Formation of the cyclic bromonium ion
> ![[mech-ch08-br2-addition-cyclopentene-s1-3f5ece8cf8.svg]]
> > [!step] Electrons
> > The π electrons of C=C attack the nearer Br of the (induced-dipole) Br–Br molecule; the Br–Br bonding pair leaves as Br⁻ and a lone pair on the attacked Br bonds to the other alkene carbon, giving a three-membered bromonium ion.
>
> *3D:* [[07 Molecules/cyclopentene|cyclopentene]] · [[07 Molecules/bromine|bromine]] · [[07 Molecules/cyclopentene bromonium ion|cyclopentene bromonium ion]]
>
>
> ### Step 2: Back-side (anti) attack of bromide
> ![[mech-ch08-br2-addition-cyclopentene-s2-45d29417f9.svg]]
> > [!step] Electrons
> > Br⁻ attacks one carbon of the bromonium ion from the face opposite the bridging Br (like an SN2 attack); the C–Br⁺ bond breaks and the ring opens, so the two Br atoms end up trans.
>
> *3D:* [[07 Molecules/cyclopentene bromonium ion|bromonium ion]] · [[07 Molecules/bromide ion|bromide ion]] · [[07 Molecules/trans-1,2-dibromocyclopentane (one enantiomer of the racemate)|trans-1,2-dibromocyclopentane (one enantiomer of the racemate)]]


## Bromohydrin formation from propene (Br2 / H2O)

<div class="mx-meta"><b>electrophilic addition</b> · Br₂, H₂O · Br₂ in water (or NBS in aqueous DMSO), room temperature · §8.3</div>
<div class="mx-eq">propene + Br₂ + H₂O → 1-bromopropan-2-ol + HBr</div>

The bromonium ion formed from Br₂ is intercepted by water (present in large excess) instead of Br⁻. Water opens the bridge at the more substituted carbon, which carries more of the positive charge, so OH ends up on C2 (Markovnikov) and Br on C1; addition is anti.

> [!why] Key points
> Regiochemistry: OH on the more substituted carbon (Markovnikov – the electrophile Br goes to the less substituted C).
> Stereochemistry: anti (trans in rings).
> NBS in aqueous DMSO is a safer source of Br₂.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch08-bromohydrin-propene"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Bromonium ion formation
> ![[mech-ch08-bromohydrin-propene-s1-2f813ef6d4.svg]]
> > [!step] Electrons
> > As in bromination, the π bond attacks Br2 and a bridged bromonium ion forms with loss of Br⁻.
>
> *3D:* [[07 Molecules/propene|propene]] · [[07 Molecules/bromine|bromine]]
>
>
> ### Step 2: Water opens the bromonium ion at the more substituted carbon
> ![[mech-ch08-bromohydrin-propene-s2-2c1193504b.svg]]
> > [!step] Electrons
> > A lone pair on water attacks C2 (the secondary carbon, which bears more δ+) from the side opposite Br; the C2–Br bond breaks. Oxygen now carries the positive charge.
>
> *3D:* [[07 Molecules/propene bromonium ion|propene bromonium ion]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 3: Deprotonation
> ![[mech-ch08-bromohydrin-propene-s3-5a6a352947.svg]]
> > [!step] Electrons
> > A second water molecule removes H⁺ from the oxonium ion, giving the neutral bromohydrin and H3O⁺.
>
> *3D:* [[07 Molecules/protonated bromohydrin|protonated bromohydrin]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/1-bromopropan-2-ol|1-bromopropan-2-ol]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]]


## Acid-catalysed hydration of 2-methylpropene

<div class="mx-meta"><b>electrophilic addition</b> · H₂O, H₂SO₄ (H₃O+) · dilute H₂SO₄/H₂O; industrially H₃PO₄ catalyst, steam, ~250–300 °C · §8.4</div>
<div class="mx-eq">2-methylpropene + H₂O → 2-methylpropan-2-ol</div>

Protonation of the alkene gives the more stable tertiary carbocation (rate-determining); water attacks it and loss of H⁺ regenerates the acid catalyst. Markovnikov orientation.

> [!why] Key points
> Same mechanism as HX addition, with H₂O as the nucleophile.
> With but-1-ene the planar 2° carbocation is attacked equally from both faces, giving racemic butan-2-ol (Section 8.12).
> Carbocation rearrangements are possible; high temperatures limit lab use.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch08-acid-hydration-2-methylpropene"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Protonation of the alkene (rate-determining)
> ![[mech-ch08-acid-hydration-2-methylpropene-s1-233153ad14.svg]]
> > [!step] Electrons
> > The π electrons attack H of H3O⁺, forming a C–H bond to the CH2 end; the O–H bonding pair stays on oxygen as water. The tertiary carbocation forms.
>
> *3D:* [[07 Molecules/2-methylpropene|2-methylpropene]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid catalyst)]] · [[07 Molecules/TS for protonation (8d8d)|TS for protonation]]
>
>
> ### Step 2: Water attacks the carbocation
> ![[mech-ch08-acid-hydration-2-methylpropene-s2-b51a78d60d.svg]]
> > [!step] Electrons
> > A lone pair on water bonds to the planar, positively charged carbon, giving a protonated alcohol (oxonium ion).
>
> *3D:* [[07 Molecules/2-methylpropan-2-yl (tert-butyl) cation|tert-butyl cation (3° carbocation)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 3: Deprotonation regenerates the catalyst
> ![[mech-ch08-acid-hydration-2-methylpropene-s3-381ec958ec.svg]]
> > [!step] Electrons
> > Water removes H⁺ from the oxonium ion, giving the alcohol and regenerating H3O⁺.
>
> *3D:* [[07 Molecules/protonated 2-methylpropan-2-ol (oxonium ion)|protonated 2-methylpropan-2-ol]] · [[07 Molecules/2-methylpropan-2-ol|2-methylpropan-2-ol]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (regenerated)]]


## Oxymercuration–demercuration of propene

<div class="mx-meta"><b>electrophilic addition, reduction</b> · Hg(OAc)₂, H₂O/THF, NaBH₄ · 1. Hg(OAc)₂, H₂O, THF, room temperature; 2. NaBH₄ · §8.4</div>
<div class="mx-eq">propene → propan-2-ol (Markovnikov, no rearrangement)</div>

Electrophilic Hg(OAc)⁺ adds to the alkene to give a bridged mercurinium ion; water opens it at the more substituted carbon (Markovnikov), and after loss of H⁺ the C–Hg bond is replaced by C–H using NaBH₄.

> [!why] Key points
> Overall Markovnikov addition of H–OH without carbocation rearrangement.
> In CH₃OH instead of water an ether forms (Problem 8-36).
> Mercury compounds are very toxic.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch08-oxymercuration-propene"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Formation of the mercurinium ion
> ![[mech-ch08-oxymercuration-propene-s1-e2238b9cde.svg]]
> > [!step] Electrons
> > The π electrons attack the electrophilic mercury of AcOHg⁺ (from Hg(OAc)2), giving a bridged mercurinium ion – analogous to a bromonium ion, so no free carbocation forms and no rearrangement occurs.
>
> *3D:* [[07 Molecules/propene|propene]] · [[07 Molecules/acetoxymercury cation (from Hg(OAc)2)|acetoxymercury cation (from Hg(OAc)2)]]
>
>
> ### Step 2: Water opens the mercurinium ion (Markovnikov)
> ![[mech-ch08-oxymercuration-propene-s2-cbdfb71a54.svg]]
> > [!step] Electrons
> > Water attacks the more substituted carbon (more δ+) anti to Hg; the C–Hg bond to that carbon breaks.
>
> *3D:* [[07 Molecules/mercurinium ion (2797)|mercurinium ion]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 3: Loss of a proton
> ![[mech-ch08-oxymercuration-propene-s3-d3338dbee3.svg]]
> > [!step] Electrons
> > Water removes H⁺ from the oxonium ion, giving a neutral organomercury alcohol.
>
> *3D:* [[07 Molecules/organomercury alcohol|organomercury alcohol]]
>
>
> ### Step 4: Demercuration with NaBH4 (simplified)
> ![[mech-ch08-oxymercuration-propene-s4-8b7b5b4e15.svg]]
> > [!step] Electrons
> > Borohydride replaces the C–Hg bond with C–H. Drawn here as a simple hydride transfer; the real demercuration is complex and goes through radicals (so stereochemistry at this carbon is not controlled).
>
> *3D:* [[07 Molecules/tetrahydridoborate ion (from NaBH4)|borohydride ion (NaBH4)]] · [[07 Molecules/propan-2-ol|propan-2-ol]] · [[07 Molecules/mercury metal|mercury metal]]


## Hydroboration of 1-methylcyclopentene

<div class="mx-meta"><b>addition (other)</b> · BH₃·THF · BH₃ in THF, room temperature; then H₂O₂, NaOH(aq) for oxidation · §8.5</div>
<div class="mx-eq">1-methylcyclopentene + BH₃ → (trans-2-methylcyclopentyl)borane → (after H₂O₂/OH⁻) trans-2-methylcyclopentanol</div>

B–H adds across C=C in a single concerted step through a four-centre transition state: B bonds to the less hindered, less substituted carbon and H to the more substituted one, from the same face (syn). Oxidation replaces B by OH with retention, so the overall result is syn, non-Markovnikov hydration.

> [!why] Key points
> No carbocation, so no rearrangement.
> BH₃ is a Lewis acid (6 valence electrons), stabilised as BH₃·THF; three alkenes add to give R₃B.
> Oxidation (H₂O₂, NaOH) replaces C–B by C–OH with retention → trans-2-methylcyclopentanol (racemic).
> Complementary to oxymercuration (Markovnikov).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch08-hydroboration-1-methylcyclopentene"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted syn addition of H–B (four-centre TS)
> ![[mech-ch08-hydroboration-1-methylcyclopentene-s1-3f31371cbc.svg]]
> > [!step] Electrons
> > The π electrons attack the empty p orbital on boron (forming C2–B) while the B–H bonding pair moves to C1 (forming C1–H). Both bonds form on the same face at the same time; B goes to the less crowded CH carbon, so the methyl and BH2 groups end up trans.
>
> *3D:* [[07 Molecules/1-methylcyclopentene|1-methylcyclopentene]] · [[07 Molecules/borane (as BH3·THF)|borane (as BH3·THF)]] · [[07 Molecules/four-centre hydroboration TS (2e12)|four-centre hydroboration TS]] · [[07 Molecules/(trans-2-methylcyclopentyl)borane|(trans-2-methylcyclopentyl)borane]]


## Catalytic hydrogenation of 1,2-dimethylcyclohexene on a metal surface

<div class="mx-meta"><b>reduction</b> · H₂, Pd/C (or PtO₂) · H₂ gas, Pd on charcoal, ethanol or ethanoic acid solvent, room temperature · §8.6</div>
<div class="mx-eq">1,2-dimethylcyclohexene + H₂ → cis-1,2-dimethylcyclohexane</div>

H₂ is adsorbed and split on the metal surface; the alkene π bond complexes to the metal and both H atoms are transferred, one after the other, from the surface to the same face of the alkene, so addition is syn. (Pd atoms stand for the catalyst surface.)

> [!why] Key points
> Heterogeneous catalysis: reaction occurs on the catalyst surface.
> Syn addition; the catalyst approaches the less hindered face (α-pinene gives a single product).
> Aromatic rings, C=O, esters and nitriles survive normal conditions.
> Partial hydrogenation of oils can isomerise cis C=C to trans (trans fats).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch08-catalytic-hydrogenation"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Dissociative adsorption of H2
> ![[mech-ch08-catalytic-hydrogenation-s1-fffabd3af9.svg]]
> > [!step] Electrons
> > Schematic: the H–H bond is broken on the metal surface and each H atom bonds to a surface metal atom (single-electron (fish-hook) movement shown).
>
> *3D:* [[07 Molecules/hydrogen|hydrogen]] · [[07 Molecules/palladium surface atom|palladium surface atom]]
>
>
> ### Step 2: Alkene complexes and the first H is transferred
> ![[mech-ch08-catalytic-hydrogenation-s2-45862241e1.svg]]
> > [!step] Electrons
> > The filled alkene π orbital interacts with a vacant metal orbital (π complex); one surface H is inserted into C5, leaving C6 σ-bonded to the metal (a half-hydrogenated intermediate).
>
> *3D:* [[07 Molecules/1,2-dimethylcyclohexene|1,2-dimethylcyclohexene]]
>
>
> ### Step 3: Second H is transferred; product leaves the surface
> ![[mech-ch08-catalytic-hydrogenation-s3-9ed2933d4a.svg]]
> > [!step] Electrons
> > The second H atom bonds to C6 from the same (metal) face and the C–metal bond breaks; the alkane desorbs. Both H atoms came from the surface, so they add syn.
>
> *3D:* [[07 Molecules/half-hydrogenated surface intermediate|half-hydrogenated surface intermediate]] · [[07 Molecules/cis-1,2-dimethylcyclohexane|cis-1,2-dimethylcyclohexane]]


## Biological reduction of trans-crotonyl ACP by NADPH

<div class="mx-meta"><b>biological / enzymatic, reduction, conjugate addition</b> · NADPH, HA (enzyme acid) · enoyl-ACP reductase, aqueous, 37 °C · §8.6</div>
<div class="mx-eq">trans-crotonyl ACP + NADPH + H⁺ → butyryl ACP + NADP⁺</div>

NADPH delivers a hydride ion to the β carbon of the α,β-unsaturated thioester (conjugate addition), giving an enolate anion; protonation at the α carbon by an acid HA completes the net addition of H₂. Truncated models: 1-methyl-1,4-dihydronicotinamide for NADPH and an S-methyl thioester for ACP.

> [!why] Key points
> Biological reductions of C=C need an adjacent C=O; the mechanism is not like catalytic hydrogenation.
> Step in fatty-acid biosynthesis (Section 29.4).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch08-nadph-reduction-crotonyl"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Hydride transfer from NADPH to the β carbon
> ![[mech-ch08-nadph-reduction-crotonyl-s1-0be082d5ac.svg]]
> > [!step] Electrons
> > The ring N lone pair pushes electrons round the dihydropyridine ring so that C4–H leaves as a hydride, which bonds to the β carbon of the C=C; the π electrons move to form an enolate with the negative charge on O. NADPH becomes aromatic NADP⁺.
>
> *3D:* [[07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)|NADPH (truncated model: 1-methyl-1,4-dihydronicotinamide)]] · [[07 Molecules/trans-crotonyl ACP (truncated model - S-methyl thioester)|trans-crotonyl ACP (truncated model: S-methyl thioester)]]
>
>
> ### Step 2: Protonation of the enolate at the α carbon
> ![[mech-ch08-nadph-reduction-crotonyl-s2-dbcaad4fcc.svg]]
> > [!step] Electrons
> > The enolate re-forms C=O and its C=C π electrons take H⁺ from the acid HA (modelled as H3O⁺) at the α carbon, giving the saturated thioester.
>
> *3D:* [[07 Molecules/thioester enolate (truncated model) (dd2e)|thioester enolate (truncated model)]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|HA (modelled as H3O⁺)]] · [[07 Molecules/butyryl ACP (truncated model)|butyryl ACP (truncated model)]] · [[07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)|NADP⁺ (truncated model)]]


## Epoxidation of cis-but-2-ene with mCPBA

<div class="mx-meta"><b>oxidation, pericyclic</b> · meta-chloroperoxybenzoic acid (mCPBA) · CH₂Cl₂, room temperature · §8.7</div>
<div class="mx-eq">cis-but-2-ene + RCO₃H → cis-2,3-dimethyloxirane + RCO₂H</div>

The peroxyacid transfers its terminal (OH) oxygen to the alkene in one concerted 'butterfly' step without intermediates; both C–O bonds form on the same face, so the reaction is syn and stereospecific (cis alkene → cis epoxide).

> [!why] Key points
> Syn addition: substituents keep their cis/trans relationship.
> The O transferred is the one farthest from C=O.
> Epoxides can also be made from halohydrins + base.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch08-epoxidation-peroxyacid"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted oxygen transfer
> ![[mech-ch08-epoxidation-peroxyacid-s1-771060d125.svg]]
> > [!step] Electrons
> > The π bond attacks the terminal O (farthest from C=O) while that O uses a lone pair to bond to the other carbon; the weak O–O bond breaks to form the new C=O, the old C=O oxygen picks up the H, and the O–H bonding pair returns to the transferred O. All bonds change at once.
>
> *3D:* [[07 Molecules/cis-but-2-ene|cis-but-2-ene]] · [[07 Molecules/meta-chloroperoxybenzoic acid|meta-chloroperoxybenzoic acid]] · [[07 Molecules/butterfly TS|butterfly TS]] · [[07 Molecules/cis-2,3-dimethyloxirane (meso)|cis-2,3-dimethyloxirane (meso)]] · [[07 Molecules/3-chlorobenzoic acid|3-chlorobenzoic acid]]


## Epoxide formation from a halohydrin with base

<div class="mx-meta"><b>acid–base, SN2</b> · NaOH · aqueous NaOH, room temperature · §8.7</div>
<div class="mx-eq">trans-2-chlorocyclohexan-1-ol + OH⁻ → cyclohexene oxide (7-oxabicyclo[4.1.0]heptane) + Cl⁻ + H₂O</div>

Hydroxide deprotonates the OH group; the alkoxide then displaces the neighbouring halide by an intramolecular SN2 reaction (back-side attack, so the O⁻ and Cl must be anti – i.e. trans in the ring).

> [!why] Key points
> Net elimination of HX from a halohydrin.
> SN2 mechanisms in detail: Chapter 11; epoxides: Chapter 18.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch08-halohydrin-to-epoxide"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Deprotonation of the alcohol
> ![[mech-ch08-halohydrin-to-epoxide-s1-e646e5c9f7.svg]]
> > [!step] Electrons
> > Hydroxide removes the O–H proton, giving an alkoxide ion and water.
>
> *3D:* [[07 Molecules/trans-2-chlorocyclohexanol|trans-2-chlorocyclohexanol]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]]
>
>
> ### Step 2: Intramolecular SN2 ring closure
> ![[mech-ch08-halohydrin-to-epoxide-s2-be2620afe7.svg]]
> > [!step] Electrons
> > The alkoxide O⁻ attacks the C–Cl carbon from the back side; Cl leaves as chloride and the three-membered ring closes.
>
> *3D:* [[07 Molecules/alkoxide (7f20)|alkoxide]] · [[07 Molecules/intramolecular SN2 TS (377b)|intramolecular SN2 TS]] · [[07 Molecules/cyclohexene oxide|cyclohexene oxide]] · [[07 Molecules/chloride ion – conjugate base|chloride ion]]


## Acid-catalysed hydrolysis of an epoxide to a trans-1,2-diol

<div class="mx-meta"><b>hydrolysis, acid–base</b> · H₃O⁺ · dilute aqueous acid (e.g. H₂SO₄), room temperature · §8.7</div>
<div class="mx-eq">cyclohexene oxide + H₂O → trans-cyclohexane-1,2-diol</div>

Protonation makes the epoxide oxygen a good leaving group; water attacks a ring carbon from the side opposite the C–O bond (like opening a bromonium ion), so the two OH groups end up trans.

> [!why] Key points
> Epoxidation + hydrolysis = anti hydroxylation (trans diol); OsO₄ gives the cis diol.
> Industrial route to ethane-1,2-diol (antifreeze).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch08-epoxide-acid-hydrolysis"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Protonation of the epoxide oxygen
> ![[mech-ch08-epoxide-acid-hydrolysis-s1-3023d70563.svg]]
> > [!step] Electrons
> > A lone pair on the epoxide O takes H⁺ from H3O⁺.
>
> *3D:* [[07 Molecules/cyclohexene oxide|cyclohexene oxide]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]]
>
>
> ### Step 2: Back-side attack of water opens the ring
> ![[mech-ch08-epoxide-acid-hydrolysis-s2-044c9f9a9a.svg]]
> > [!step] Electrons
> > Water attacks one ring carbon anti to the C–O⁺ bond; the strained C–O bond breaks and the ring opens with inversion at that carbon.
>
> *3D:* [[07 Molecules/protonated epoxide (18ff)|protonated epoxide]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/ring-opening TS|ring-opening TS]]
>
>
> ### Step 3: Deprotonation
> ![[mech-ch08-epoxide-acid-hydrolysis-s3-507607bd29.svg]]
> > [!step] Electrons
> > Water removes H⁺ to give the neutral trans diol and regenerate H3O⁺.
>
> *3D:* [[07 Molecules/protonated diol (3e3d)|protonated diol]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/trans-cyclohexane-1,2-diol (racemic)|trans-cyclohexane-1,2-diol (racemic)]]


## Hydroxylation of 1,2-dimethylcyclopentene with OsO4

<div class="mx-meta"><b>oxidation, pericyclic</b> · OsO₄ (catalytic) + NMO, or OsO₄ then NaHSO₃/H₂O · pyridine or acetone/water, room temperature · §8.7</div>
<div class="mx-eq">1,2-dimethylcyclopentene → cis-1,2-dimethylcyclopentane-1,2-diol</div>

OsO₄ adds to the C=C in one concerted step to give a cyclic osmate ester (both C–O bonds on the same face); cleavage of the Os–O bonds by aqueous NaHSO₃ (or NMO in the catalytic version) releases the cis-1,2-diol.

> [!why] Key points
> Syn dihydroxylation → cis diol (compare epoxide hydrolysis → trans).
> OsO₄ is toxic and expensive: use catalytic OsO₄ with NMO as co-oxidant.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch08-oso4-hydroxylation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Concerted cycloaddition to give the cyclic osmate
> ![[mech-ch08-oso4-hydroxylation-s1-7aff24fb3b.svg]]
> > [!step] Electrons
> > Three electron pairs move round a five-membered cycle: the C=C π bond forms C1–O3, an Os=O π pair moves onto Os (reducing Os(VIII) to Os(VI)), and the second Os=O π pair forms O5–C2. Both O atoms add to the same face (syn).
>
> *3D:* [[07 Molecules/1,2-dimethylcyclopentene|1,2-dimethylcyclopentene]] · [[07 Molecules/osmium tetroxide|osmium tetroxide]] · [[07 Molecules/[3+2] cycloaddition TS|[3+2] cycloaddition TS]]
>
>
> ### Step 2: Cleavage of the osmate ester
> ![[mech-ch08-oso4-hydroxylation-s2-3ccda87ed8.svg]]
> > [!step] Electrons
> > Aqueous NaHSO3 (or NMO, which also reoxidises Os to OsO4) cleaves the two Os–O bonds; the C–O bonds are untouched, so the cis stereochemistry is kept.
>
> *3D:* [[07 Molecules/cyclic osmate ester|cyclic osmate ester]] · [[07 Molecules/cis-1,2-dimethylcyclopentane-1,2-diol|cis-1,2-dimethylcyclopentane-1,2-diol]]


## Ozonolysis of 2-methylbut-2-ene (Criegee mechanism)

<div class="mx-meta"><b>oxidation, pericyclic</b> · O₃, Zn, CH₃CO₂H · 1. O₃, CH₂Cl₂, −78 °C; 2. Zn, ethanoic acid (reductive work-up) · §8.8</div>
<div class="mx-eq">(CH₃)₂C=CHCH₃ → propanone + ethanal</div>

Ozone adds across C=C to give a molozonide, which splits into a carbonyl compound and a carbonyl oxide; these recombine the other way round to give an ozonide, which is reduced by zinc to two carbonyl compounds.

> [!why] Key points
> Each alkene carbon becomes C=O: R₂C= → ketone, RCH= → aldehyde, H₂C= → methanal.
> KMnO₄ (acidic) cleaves C=C further: RCH= → carboxylic acid, H₂C= → CO₂.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch08-ozonolysis"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: 1,3-Dipolar cycloaddition: molozonide formation
> ![[mech-ch08-ozonolysis-s1-d3e6204d67.svg]]
> > [!step] Electrons
> > Concerted: a lone pair on the terminal O⁻ of ozone bonds to C1, the C=C π electrons bond C2 to the other terminal O, and the O=O π pair moves onto the central O, giving a 1,2,3-trioxolane (molozonide).
>
> *3D:* [[07 Molecules/2-methylbut-2-ene|2-methylbut-2-ene]] · [[07 Molecules/ozone|ozone]] · [[07 Molecules/cycloaddition TS|cycloaddition TS]]
>
>
> ### Step 2: Molozonide fragments
> ![[mech-ch08-ozonolysis-s2-3b0e0ea6f5.svg]]
> > [!step] Electrons
> > A retro-cycloaddition: the weak O–O bond and the C–C bond break, giving propanone and a carbonyl oxide.
>
> *3D:* [[07 Molecules/molozonide|molozonide]]
>
>
> ### Step 3: Recombination to the ozonide
> ![[mech-ch08-ozonolysis-s3-d4335481e3.svg]]
> > [!step] Electrons
> > The two fragments add together the other way round (another 1,3-dipolar cycloaddition) to give the more stable 1,2,4-trioxolane (ozonide).
>
> *3D:* [[07 Molecules/propanone (acetone)|propanone]] · [[07 Molecules/carbonyl oxide|carbonyl oxide]]
>
>
> ### Step 4: Reductive work-up with zinc
> ![[mech-ch08-ozonolysis-s4-31df21a958.svg]]
> > [!step] Electrons
> > Zn in ethanoic acid reduces the O–O bond of the (explosive) ozonide, releasing two carbonyl compounds without over-oxidising the aldehyde.
>
> *3D:* [[07 Molecules/ozonide|ozonide]] · [[07 Molecules/propanone (acetone)|propanone]] · [[07 Molecules/ethanal (acetaldehyde)|ethanal]]


## Cleavage of a 1,2-diol by periodic acid

<div class="mx-meta"><b>oxidation</b> · HIO₄ · H₂O, THF, room temperature · §8.8</div>
<div class="mx-eq">2,3-dimethylbutane-2,3-diol + HIO₄ → 2 propanone + HIO₃ + H₂O</div>

The diol forms a five-membered cyclic periodate ester with HIO₄; this fragments in a cyclic electron shift that breaks the C–C bond and gives two carbonyl groups while I(VII) is reduced to I(V).

> [!why] Key points
> OsO₄ hydroxylation + HIO₄ cleavage = same result as ozonolysis.
> A diol on a ring gives one open-chain dicarbonyl compound.
> Trans diols locked in rigid rings react very slowly (Problem 8-66).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch08-periodate-diol-cleavage"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Formation of the cyclic periodate ester
> ![[mech-ch08-periodate-diol-cleavage-s1-367863e507.svg]]
> > [!step] Electrons
> > Each OH oxygen bonds to iodine (addition to I=O then loss of water), giving a five-membered ring. This needs the two OH groups to be able to lie close together (cis or freely rotating).
>
> *3D:* [[07 Molecules/2,3-dimethylbutane-2,3-diol|2,3-dimethylbutane-2,3-diol]] · [[07 Molecules/periodic acid|periodic acid]]
>
>
> ### Step 2: Fragmentation of the cyclic periodate
> ![[mech-ch08-periodate-diol-cleavage-s2-0131e9c3d8.svg]]
> > [!step] Electrons
> > The C1–C2 bond electrons form the C1=O3 π bond, the O3–I bond pair moves onto iodine, and the O4–I bond pair forms the C2=O4 π bond – a cyclic shift that splits the ring into two C=O compounds and iodic acid.
>
> *3D:* [[07 Molecules/cyclic periodate ester|cyclic periodate ester]] · [[07 Molecules/propanone (acetone)|propanone (2 equiv)]] · [[07 Molecules/iodic acid|iodic acid]]


## Dichlorocarbene from chloroform and addition to cyclohexene

<div class="mx-meta"><b>acid–base, elimination (other), addition (other)</b> · CHCl₃, KOH · CHCl₃, KOH (strong base), alkene present · §8.9</div>
<div class="mx-eq">cyclohexene + CHCl₃ + KOH → 7,7-dichlorobicyclo[4.1.0]heptane + KCl + H₂O</div>

Hydroxide removes the acidic H of chloroform; the trichloromethanide anion expels Cl⁻ (α-elimination) to give dichlorocarbene, an sp² carbon with a lone pair and an empty p orbital, which adds to the C=C in one stereospecific step.

> [!why] Key points
> Carbene ≈ carbocation (sp², empty p) but neutral with a lone pair.
> cis alkene → cis cyclopropane; trans → trans.
> Simmons–Smith (CH₂I₂, Zn(Cu)) transfers CH₂ via the carbenoid ICH₂ZnI.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch08-dichlorocarbene-cyclopropanation"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Deprotonation of chloroform
> ![[mech-ch08-dichlorocarbene-cyclopropanation-s1-a817ae70d5.svg]]
> > [!step] Electrons
> > Hydroxide removes the H (made acidic by three electron-withdrawing Cl atoms); the C–H bonding pair stays on carbon, giving ⁻:CCl3.
>
> *3D:* [[07 Molecules/chloroform (trichloromethane)|chloroform (trichloromethane)]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]]
>
>
> ### Step 2: Loss of chloride gives dichlorocarbene
> ![[mech-ch08-dichlorocarbene-cyclopropanation-s2-f1c0fe1efc.svg]]
> > [!step] Electrons
> > The anion spontaneously expels Cl⁻, leaving neutral :CCl2 with only six valence electrons on carbon.
>
> *3D:* [[07 Molecules/trichloromethanide anion|trichloromethanide anion]]
>
>
> ### Step 3: Concerted addition of :CCl2 to the alkene
> ![[mech-ch08-dichlorocarbene-cyclopropanation-s3-1983e23b2b.svg]]
> > [!step] Electrons
> > The π electrons attack the empty p orbital of the carbene while the carbene's lone pair bonds to the other alkene carbon; both C–C bonds form in one step on the same face, so the alkene geometry is retained (stereospecific).
>
> *3D:* [[07 Molecules/cyclohexene|cyclohexene]] · [[07 Molecules/dichlorocarbene|dichlorocarbene]] · [[07 Molecules/carbene addition TS|carbene addition TS]] · [[07 Molecules/7,7-dichlorobicyclo[4.1.0]heptane|7,7-dichlorobicyclo[4.1.0]heptane]]


## Radical chain polymerisation of ethene

<div class="mx-meta"><b>radical polymerisation</b> · benzoyl peroxide (initiator) · high pressure (1000–3000 atm), 100–250 °C, trace of peroxide initiator · §8.10</div>
<div class="mx-eq">n CH₂=CH₂ → –(CH₂–CH₂)n– (poly(ethene))</div>

Initiation: the weak O–O bond of benzoyl peroxide breaks homolytically, the benzoyloxy radical loses CO₂ and the phenyl radical adds to ethene. Propagation: the carbon radical adds to ethene again and again. Termination: two radicals combine.

> [!why] Key points
> Substituted (vinyl) monomers add so that the more substituted (2°, more stable) radical forms → head-to-tail chains.
> Other terminations: disproportionation (Problem 8-19).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch08-radical-polymerisation-ethene"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: Initiation 1: homolysis of the O–O bond
> ![[mech-ch08-radical-polymerisation-ethene-s1-9c23873d55.svg]]
> > [!step] Electrons
> > On heating, the weak O–O bond breaks homolytically – one electron to each O (single-electron (fish-hook) movement) – giving two benzoyloxy radicals.
>
> *3D:* [[07 Molecules/benzoyl peroxide|benzoyl peroxide]]
>
>
> ### Step 2: Initiation 2: loss of CO2
> ![[mech-ch08-radical-polymerisation-ethene-s2-7cbfec78c2.svg]]
> > [!step] Electrons
> > Fish-hook arrows: the O radical electron and one electron of the C–C bond form a new C=O π bond; the other electron stays on the ring carbon, giving CO2 and a phenyl radical.
>
> *3D:* [[07 Molecules/benzoyloxy radical|benzoyloxy radical]]
>
>
> ### Step 3: Initiation 3: phenyl radical adds to ethene
> ![[mech-ch08-radical-polymerisation-ethene-s3-9f7f71a325.svg]]
> > [!step] Electrons
> > One π electron pairs with the radical electron to form a C–C bond; the other π electron stays on the far carbon (single-electron (fish-hook) movement).
>
> *3D:* [[07 Molecules/phenyl radical|phenyl radical]] · [[07 Molecules/ethene|ethene]]
>
>
> ### Step 4: Propagation
> ![[mech-ch08-radical-polymerisation-ethene-s4-02a469c306.svg]]
> > [!step] Electrons
> > The carbon radical adds to another ethene in the same way, lengthening the chain by two carbons and regenerating a radical at the chain end; repeated thousands of times.
>
> *3D:* [[07 Molecules/growing chain radical|growing chain radical]] · [[07 Molecules/ethene|ethene]]
>
>
> ### Step 5: Termination by combination
> ![[mech-ch08-radical-polymerisation-ethene-s5-18640f1abe.svg]]
> > [!step] Electrons
> > Two chain radicals each supply one electron (fish-hook arrows) to form a C–C bond, ending both chains.
>
> *3D:* [[07 Molecules/chain radical (short model)|chain radical (short model)]] · [[07 Molecules/polymer chain (short model)|polymer chain (short model)]]


## Chain termination by disproportionation

<div class="mx-meta"><b>radical polymerisation</b> · two chain radicals · during radical polymerisation · §8.10</div>
<div class="mx-eq">2 ~CH₂CH₂• → ~CH₂CH₃ + ~CH=CH₂</div>

One chain radical abstracts a hydrogen atom from the carbon next to the radical centre of another, giving a saturated chain end and an alkene chain end (Problem 8-19).

> [!why] Key points
> Unlike combination, disproportionation does not join chains, so the molar mass is lower.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch08-radical-disproportionation"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Hydrogen-atom transfer between two radicals
> ![[mech-ch08-radical-disproportionation-s1-75bd2a471f.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the radical electron of chain 1 pairs with one electron of a C–H bond β to the radical centre of chain 2; the other C–H electron pairs with the radical electron of chain 2 to make a C=C π bond.
>
> *3D:* [[07 Molecules/chain-end radical (short model)|chain-end radical (short model)]] · [[07 Molecules/saturated chain end (model)|saturated chain end (model)]] · [[07 Molecules/alkene chain end (model)|alkene chain end (model)]]


## Prostaglandin biosynthesis: radical additions to O2 and C=C (truncated model)

<div class="mx-meta"><b>biological / enzymatic, radical addition</b> · O₂ (2 equiv), enzyme Fe–O• radical · PGH synthase (cyclooxygenase), 37 °C · §8.11</div>
<div class="mx-eq">arachidonic acid + 2 O₂ → PGG₂ → PGH₂</div>

An enzyme iron–oxy radical abstracts the bis-allylic H from C13; the delocalised radical adds O₂ at C11; the peroxyl radical adds to the C8=C9 bond (endoperoxide); the C8 radical cyclises onto C12 (cyclopentane ring); the allylic C13/C15 radical adds a second O₂ at C15. Truncated model: C7 and C16 are methyl groups standing for the two chains; atom maps equal arachidonic acid numbering.

> [!why] Key points
> Steps 2 and 5: radical additions to O₂; steps 3 and 4: radical additions to C=C (book Fig 8.12).
> Double-bond geometry is not shown in the model.
> All catalysed by one enzyme, which controls which radical reacts where – lab radical reactions are much less selective.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch08-prostaglandin-radical-cyclisation"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: H-atom abstraction from C13
> ![[mech-ch08-prostaglandin-radical-cyclisation-s1-179204d654.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the enzyme's iron–oxy radical (modelled as CH3O•) takes a hydrogen atom from the doubly allylic C13, giving a delocalised pentadienyl radical (C11–C15).
>
> *3D:* [[07 Molecules/arachidonic acid (truncated model)|arachidonic acid (truncated model)]] · [[07 Molecules/Fe–O• radical (truncated model - methoxyl radical)|Fe–O• radical (truncated model: methoxyl radical)]]
>
>
> ### Step 2: Radical (resonance form at C11) adds O2
> ![[mech-ch08-prostaglandin-radical-cyclisation-s2-a5b8623b06.svg]]
> > [!step] Electrons
> > In the resonance form with the unpaired electron on C11, the radical pairs with one unpaired electron of O2 (a diradical) to form a C–O bond, giving a peroxyl radical (fish-hook arrows).
>
> *3D:* [[07 Molecules/dioxygen (triplet diradical)|dioxygen (triplet diradical)]]
>
>
> ### Step 3: Peroxyl radical adds to the C8=C9 double bond
> ![[mech-ch08-prostaglandin-radical-cyclisation-s3-cf7e5a180b.svg]]
> > [!step] Electrons
> > The O radical pairs with one π electron of C8=C9, forming the five-membered endoperoxide ring (C9–O–O–C11); the other π electron is left on C8 (fish-hook arrows).
>
> *3D:* [[07 Molecules/peroxyl radical (truncated model) (2d96)|peroxyl radical (truncated model)]]
>
>
> ### Step 4: C8 radical cyclises onto C12
> ![[mech-ch08-prostaglandin-radical-cyclisation-s4-1c9f149c69.svg]]
> > [!step] Electrons
> > The C8 radical adds to the C12=C13 double bond (fish-hook arrows), closing the cyclopentane ring of the prostaglandin skeleton and leaving an allylic radical at C13.
>
> *3D:* [[07 Molecules/C8 radical (truncated model)|C8 radical (truncated model)]]
>
>
> ### Step 5: Allylic radical (resonance form at C15) adds a second O2
> ![[mech-ch08-prostaglandin-radical-cyclisation-s5-f5d451b9e2.svg]]
> > [!step] Electrons
> > The radical in its C15 resonance form combines with O2 (fish-hook arrows). H-atom transfer gives the hydroperoxide PGG2, and reduction of the O–O–H to OH gives PGH2.
>
> *3D:* [[07 Molecules/bicyclic allylic radical (truncated model)|bicyclic allylic radical (truncated model)]] · [[07 Molecules/dioxygen (triplet diradical)|dioxygen]] · [[07 Molecules/PGG2-type hydroperoxide (truncated model, after H transfer)|PGG2-type hydroperoxide (truncated model, after H transfer)]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
