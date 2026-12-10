---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 6
page: "mechanisms"
mechanisms: 14
tags: ["oc/ch06", "oc/mechanisms", "mech/acid-base", "mech/alpha-substitution", "mech/biological-enzymatic", "mech/e1", "mech/e2", "mech/electrophilic-addition", "mech/electrophilic-aromatic-substitution", "mech/hydrolysis", "mech/nucleophilic-acyl-substitution-addition-elimination", "mech/radical-addition", "mech/radical-substitution", "mech/sn1", "mech/sn2"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 6"]]})
```

> [!tabs]
> [[06 Source Notes|Source]] [[06 Simple Notes|Simple]] **Mechanisms** [[06 Flashcards|Flashcards]] [[06 Practice Questions|Questions]] [[06 Exam Paper|Paper]] [[06 Definitions|Defs]] [[06 Equations|Eqns]] [[05 Mechanisms|◀ 5]] [[07 Mechanisms|7 ▶]]

# 6 · Mechanisms

> [!lede]
> Every mechanism in chapter 6, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 6, strip: true})
```

> [!hero] 14 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (14)
> - [[#Electrophilic addition of HBr to ethene|Electrophilic addition of HBr to ethene]]
> - [[#Electrophilic addition of HBr to 2-methylpropene|Electrophilic addition of HBr to 2-methylpropene]]
> - [[#Reaction of an acetone carbanion (enolate) with bromomethane|Reaction of an acetone carbanion (enolate) with bromomethane]]
> - [[#Protonation of ethene by the oxonium ion H3O+|Protonation of ethene by the oxonium ion H3O+]]
> - [[#Radical chlorination of methane|Radical chlorination of methane]]
> - [[#Radical steps in prostaglandin H2 biosynthesis (truncated models)|Radical steps in prostaglandin H2 biosynthesis (truncated models)]]
> - [[#Acid-catalysed isomerisation of isopropylidenecyclohexane|Acid-catalysed isomerisation of isopropylidenecyclohexane]]
> - [[#Hydrolysis of 2-chloro-2-methylpropane (three-step SN1)|Hydrolysis of 2-chloro-2-methylpropane (three-step SN1)]]
> - [[#Elimination of HBr from bromoethane by methoxide (one step, E2)|Elimination of HBr from bromoethane by methoxide (one step, E2)]]
> - [[#Reaction of ammonia with ethanoyl chloride (acetyl chloride)|Reaction of ammonia with ethanoyl chloride (acetyl chloride)]]
> - [[#Biosynthesis of α-terpineol from the neryl/geranyl carbocation|Biosynthesis of α-terpineol from the neryl/geranyl carbocation]]
> - [[#Hydration of cis-aconitate to isocitrate (citric acid cycle step)|Hydration of cis-aconitate to isocitrate (citric acid cycle step)]]
> - [[#Ring opening of 2-methyloxirane by HCl|Ring opening of 2-methyloxirane by HCl]]
> - [[#H/D exchange of benzene with DCl|H/D exchange of benzene with DCl]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch06-hbr-addition-ethene", "name": "Electrophilic addition of HBr to ethene", "mols": [{"sdf": "07 Molecules/sdf/67f56ffc88.sdf", "svg": "07 Molecules/_svg/67f56ffc88.svg", "name": "ethene (ethylene)", "role": "reactant", "dashed": [], "note": "07 Molecules/ethene"}, {"sdf": "07 Molecules/sdf/a67736c3a1.sdf", "svg": "07 Molecules/_svg/a67736c3a1.svg", "name": "hydrogen bromide", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen bromide"}, {"sdf": "07 Molecules/sdf/ec17da2c83.sdf", "svg": "07 Molecules/_svg/ec17da2c83.svg", "name": "ethyl cation (carbocation intermediate)", "role": "intermediate", "dashed": [], "note": "07 Molecules/ethyl cation (carbocation intermediate)"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/bromide ion"}, {"sdf": "07 Molecules/sdf/8e04728ac6.sdf", "svg": "07 Molecules/_svg/8e04728ac6.svg", "name": "TS of step 1: π bond and H–Br partly broken, C–H partly formed", "role": "transition state", "dashed": [[1, 2], [2, 3]], "note": "07 Molecules/TS of step 1 - π bond and H–Br partly broken, C–H partly formed"}, {"sdf": "07 Molecules/sdf/6950681a7a.sdf", "svg": "07 Molecules/_svg/6950681a7a.svg", "name": "bromoethane", "role": "product", "dashed": [], "note": "07 Molecules/bromoethane"}]}, {"id": "ch06-hbr-addition-2-methylpropene", "name": "Electrophilic addition of HBr to 2-methylpropene", "mols": [{"sdf": "07 Molecules/sdf/62b5354df5.sdf", "svg": "07 Molecules/_svg/62b5354df5.svg", "name": "2-methylpropene", "role": "reactant", "dashed": [], "note": "07 Molecules/2-methylpropene"}, {"sdf": "07 Molecules/sdf/a67736c3a1.sdf", "svg": "07 Molecules/_svg/a67736c3a1.svg", "name": "hydrogen bromide", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen bromide"}, {"sdf": "07 Molecules/sdf/c0f2e6b5d4.sdf", "svg": "07 Molecules/_svg/c0f2e6b5d4.svg", "name": "2-methylpropan-2-yl (tert-butyl) cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-methylpropan-2-yl (tert-butyl) cation"}, {"sdf": "07 Molecules/sdf/55ff8bb00c.sdf", "svg": "07 Molecules/_svg/55ff8bb00c.svg", "name": "TS of step 1", "role": "transition state", "dashed": [[3, 4], [4, 5]], "note": "07 Molecules/TS of step 1"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/bromide ion"}, {"sdf": "07 Molecules/sdf/a515b82344.sdf", "svg": "07 Molecules/_svg/a515b82344.svg", "name": "2-bromo-2-methylpropane", "role": "product", "dashed": [], "note": "07 Molecules/2-bromo-2-methylpropane"}]}, {"id": "ch06-enolate-methylation", "name": "Reaction of an acetone carbanion (enolate) with bromomethane", "mols": [{"sdf": "07 Molecules/sdf/f2be215928.sdf", "svg": "07 Molecules/_svg/f2be215928.svg", "name": "acetone carbanion (enolate, carbon form)", "role": "reactant", "dashed": [], "note": "07 Molecules/propanone anion (carbanion form)"}, {"sdf": "07 Molecules/sdf/a5afdd832c.sdf", "svg": "07 Molecules/_svg/a5afdd832c.svg", "name": "bromomethane", "role": "reagent", "dashed": [], "note": "07 Molecules/bromomethane"}, {"sdf": "07 Molecules/sdf/118f123dba.sdf", "svg": "07 Molecules/_svg/118f123dba.svg", "name": "SN2-like TS: C···C forming, C···Br breaking", "role": "transition state", "dashed": [[3, 4], [4, 5]], "note": "07 Molecules/SN2-like TS - C···C forming, C···Br breaking"}, {"sdf": "07 Molecules/sdf/fd1937b363.sdf", "svg": "07 Molecules/_svg/fd1937b363.svg", "name": "butan-2-one", "role": "product", "dashed": [], "note": "07 Molecules/butan-2-one (prochiral ketone)"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "product", "dashed": [], "note": "07 Molecules/bromide ion"}]}, {"id": "ch06-ethene-protonation-hydronium", "name": "Protonation of ethene by the oxonium ion H3O+", "mols": [{"sdf": "07 Molecules/sdf/67f56ffc88.sdf", "svg": "07 Molecules/_svg/67f56ffc88.svg", "name": "ethene", "role": "reactant", "dashed": [], "note": "07 Molecules/ethene"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium (hydronium) ion", "role": "reagent", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/ec17da2c83.sdf", "svg": "07 Molecules/_svg/ec17da2c83.svg", "name": "ethyl cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/ethyl cation (carbocation intermediate)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "product", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/ede30c6579.sdf", "svg": "07 Molecules/_svg/ede30c6579.svg", "name": "TS: C···H forming, H···O breaking", "role": "transition state", "dashed": [[1, 2], [2, 3]], "note": "07 Molecules/TS - C···H forming, H···O breaking"}]}, {"id": "ch06-radical-chlorination-methane", "name": "Radical chlorination of methane", "mols": [{"sdf": "07 Molecules/sdf/5541731c38.sdf", "svg": "07 Molecules/_svg/5541731c38.svg", "name": "chlorine", "role": "reagent", "dashed": [], "note": "07 Molecules/chlorine"}, {"sdf": "07 Molecules/sdf/7cf0630f76.sdf", "svg": "07 Molecules/_svg/7cf0630f76.svg", "name": "chlorine radical (atom)", "role": "intermediate", "dashed": [], "note": "07 Molecules/chlorine radical"}, {"sdf": "07 Molecules/sdf/0975004822.sdf", "svg": "07 Molecules/_svg/0975004822.svg", "name": "Cl–Cl stretching apart", "role": "transition state", "dashed": [[0, 1]], "note": "07 Molecules/Cl–Cl stretching apart"}, {"sdf": "07 Molecules/sdf/32096c2e0e.sdf", "svg": "07 Molecules/_svg/32096c2e0e.svg", "name": "methane", "role": "reactant", "dashed": [], "note": "07 Molecules/methane"}, {"sdf": "07 Molecules/sdf/eaf79acb88.sdf", "svg": "07 Molecules/_svg/eaf79acb88.svg", "name": "methyl radical", "role": "intermediate", "dashed": [], "note": "07 Molecules/methyl radical"}, {"sdf": "07 Molecules/sdf/d0375f5ac5.sdf", "svg": "07 Molecules/_svg/d0375f5ac5.svg", "name": "hydrogen chloride", "role": "product", "dashed": [], "note": "07 Molecules/hydrogen chloride (Brønsted–Lowry acid)"}, {"sdf": "07 Molecules/sdf/336cb26253.sdf", "svg": "07 Molecules/_svg/336cb26253.svg", "name": "TS: Cl···H···CH3", "role": "transition state", "dashed": [[0, 1], [1, 2]], "note": "07 Molecules/TS for H-atom abstraction (Cl···H···CH3)"}, {"sdf": "07 Molecules/sdf/255dea9faa.sdf", "svg": "07 Molecules/_svg/255dea9faa.svg", "name": "chloromethane", "role": "product", "dashed": [], "note": "07 Molecules/chloromethane"}, {"sdf": "07 Molecules/sdf/adf86197d3.sdf", "svg": "07 Molecules/_svg/adf86197d3.svg", "name": "TS: H3C···Cl···Cl", "role": "transition state", "dashed": [[0, 1], [1, 2]], "note": "07 Molecules/TS - H3C···Cl···Cl"}]}, {"id": "ch06-prostaglandin-radical-cyclisation", "name": "Radical steps in prostaglandin H2 biosynthesis (truncated models)", "mols": [{"sdf": "07 Molecules/sdf/f20fe57396.sdf", "svg": "07 Molecules/_svg/f20fe57396.svg", "name": "hepta-2,5-diene (truncated model of arachidonic acid C8–C14)", "role": "reactant", "dashed": [], "note": "07 Molecules/hepta-2,5-diene (truncated model of arachidonic acid C8–C14)"}, {"sdf": "07 Molecules/sdf/0922803902.sdf", "svg": "07 Molecules/_svg/0922803902.svg", "name": "hydroxyl radical (truncated model of the Fe–O· radical)", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxyl radical (truncated model of the Fe–O· radical)"}, {"sdf": "07 Molecules/sdf/a5e0149ae9.sdf", "svg": "07 Molecules/_svg/a5e0149ae9.svg", "name": "pentadienyl-type carbon radical", "role": "intermediate", "dashed": [], "note": "07 Molecules/pentadienyl-type carbon radical"}, {"sdf": "07 Molecules/sdf/af45fefdac.sdf", "svg": "07 Molecules/_svg/af45fefdac.svg", "name": "dioxygen (triplet diradical)", "role": "reagent", "dashed": [], "note": "07 Molecules/dioxygen (triplet diradical)"}, {"sdf": "07 Molecules/sdf/5b931cb4e2.sdf", "svg": "07 Molecules/_svg/5b931cb4e2.svg", "name": "peroxyl radical (truncated model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/peroxyl radical (truncated model) (5b93)"}, {"sdf": "07 Molecules/sdf/5276116adc.sdf", "svg": "07 Molecules/_svg/5276116adc.svg", "name": "peroxyl radical (truncated model, C9–C11 region)", "role": "intermediate", "dashed": [], "note": "07 Molecules/peroxyl radical (truncated model, C9–C11 region)"}, {"sdf": "07 Molecules/sdf/29d5d48174.sdf", "svg": "07 Molecules/_svg/29d5d48174.svg", "name": "cyclic peroxide carbon radical (truncated model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/cyclic peroxide carbon radical (truncated model)"}, {"sdf": "07 Molecules/sdf/dd15e21dbb.sdf", "svg": "07 Molecules/_svg/dd15e21dbb.svg", "name": "endoperoxide carbon radical (truncated model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/endoperoxide carbon radical (truncated model)"}, {"sdf": "07 Molecules/sdf/aca75ed27b.sdf", "svg": "07 Molecules/_svg/aca75ed27b.svg", "name": "bicyclic endoperoxide radical, PGG2 core (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/bicyclic endoperoxide radical, PGG2 core (truncated model)"}]}, {"id": "ch06-isopropylidenecyclohexane-isomerisation", "name": "Acid-catalysed isomerisation of isopropylidenecyclohexane", "mols": [{"sdf": "07 Molecules/sdf/2dc103ce78.sdf", "svg": "07 Molecules/_svg/2dc103ce78.svg", "name": "isopropylidenecyclohexane (propan-2-ylidenecyclohexane)", "role": "reactant", "dashed": [], "note": "07 Molecules/isopropylidenecyclohexane (propan-2-ylidenecyclohexane)"}, {"sdf": "07 Molecules/sdf/ac741137c0.sdf", "svg": "07 Molecules/_svg/ac741137c0.svg", "name": "proton (acid catalyst)", "role": "catalyst", "dashed": [], "note": "07 Molecules/proton (acid catalyst)"}, {"sdf": "07 Molecules/sdf/d590332641.sdf", "svg": "07 Molecules/_svg/d590332641.svg", "name": "1-(propan-2-yl)cyclohexyl cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/1-(propan-2-yl)cyclohexyl cation"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water (base)", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/b55639ab4d.sdf", "svg": "07 Molecules/_svg/b55639ab4d.svg", "name": "1-(propan-2-yl)cyclohexene (1-isopropylcyclohexene)", "role": "product", "dashed": [], "note": "07 Molecules/1-(propan-2-yl)cyclohexene (1-isopropylcyclohexene)"}]}, {"id": "ch06-sn1-hydrolysis-2-chloro-2-methylpropane", "name": "Hydrolysis of 2-chloro-2-methylpropane (three-step SN1)", "mols": [{"sdf": "07 Molecules/sdf/45924ab309.sdf", "svg": "07 Molecules/_svg/45924ab309.svg", "name": "2-chloro-2-methylpropane", "role": "reactant", "dashed": [], "note": "07 Molecules/2-chloro-2-methylpropane"}, {"sdf": "07 Molecules/sdf/c0f2e6b5d4.sdf", "svg": "07 Molecules/_svg/c0f2e6b5d4.svg", "name": "tert-butyl cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-methylpropan-2-yl (tert-butyl) cation"}, {"sdf": "07 Molecules/sdf/825a95e02d.sdf", "svg": "07 Molecules/_svg/825a95e02d.svg", "name": "chloride ion", "role": "product", "dashed": [], "note": "07 Molecules/chloride ion – conjugate base"}, {"sdf": "07 Molecules/sdf/0385311bd8.sdf", "svg": "07 Molecules/_svg/0385311bd8.svg", "name": "TS: C···Cl stretched, charge separating", "role": "transition state", "dashed": [[1, 4]], "note": "07 Molecules/TS - C···Cl stretched, charge separating"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/cec726d448.sdf", "svg": "07 Molecules/_svg/cec726d448.svg", "name": "protonated 2-methylpropan-2-ol (oxonium ion)", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated 2-methylpropan-2-ol (oxonium ion)"}, {"sdf": "07 Molecules/sdf/8ec5351bef.sdf", "svg": "07 Molecules/_svg/8ec5351bef.svg", "name": "2-methylpropan-2-ol", "role": "product", "dashed": [], "note": "07 Molecules/2-methylpropan-2-ol"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion H3O+", "role": "product", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}]}, {"id": "ch06-e2-methoxide-bromoethane", "name": "Elimination of HBr from bromoethane by methoxide (one step, E2)", "mols": [{"sdf": "07 Molecules/sdf/0f51cbdb89.sdf", "svg": "07 Molecules/_svg/0f51cbdb89.svg", "name": "methoxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/methoxide ion"}, {"sdf": "07 Molecules/sdf/6950681a7a.sdf", "svg": "07 Molecules/_svg/6950681a7a.svg", "name": "bromoethane", "role": "reactant", "dashed": [], "note": "07 Molecules/bromoethane"}, {"sdf": "07 Molecules/sdf/650acb7541.sdf", "svg": "07 Molecules/_svg/650acb7541.svg", "name": "E2 TS: O···H···C, C···Br partial, C=C forming", "role": "transition state", "dashed": [[1, 2], [2, 3], [4, 5]], "note": "07 Molecules/E2 TS - O···H···C, C···Br partial, C=C forming"}, {"sdf": "07 Molecules/sdf/67f56ffc88.sdf", "svg": "07 Molecules/_svg/67f56ffc88.svg", "name": "ethene", "role": "product", "dashed": [], "note": "07 Molecules/ethene"}, {"sdf": "07 Molecules/sdf/550729bf89.sdf", "svg": "07 Molecules/_svg/550729bf89.svg", "name": "methanol", "role": "product", "dashed": [], "note": "07 Molecules/methanol"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "product", "dashed": [], "note": "07 Molecules/bromide ion"}]}, {"id": "ch06-ammonia-acetyl-chloride", "name": "Reaction of ammonia with ethanoyl chloride (acetyl chloride)", "mols": [{"sdf": "07 Molecules/sdf/86fdcb62ab.sdf", "svg": "07 Molecules/_svg/86fdcb62ab.svg", "name": "ethanoyl chloride (acetyl chloride)", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanoyl chloride (acetyl chloride)"}, {"sdf": "07 Molecules/sdf/b51a60734d.sdf", "svg": "07 Molecules/_svg/b51a60734d.svg", "name": "ammonia", "role": "reagent", "dashed": [], "note": "07 Molecules/ammonia (base)"}, {"sdf": "07 Molecules/sdf/a50136f0b2.sdf", "svg": "07 Molecules/_svg/a50136f0b2.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (a501)"}, {"sdf": "07 Molecules/sdf/5449be4061.sdf", "svg": "07 Molecules/_svg/5449be4061.svg", "name": "N-protonated ethanamide", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-protonated ethanamide"}, {"sdf": "07 Molecules/sdf/7dc2217bd8.sdf", "svg": "07 Molecules/_svg/7dc2217bd8.svg", "name": "ethanamide (acetamide)", "role": "product", "dashed": [], "note": "07 Molecules/ethanamide (acetamide)"}, {"sdf": "07 Molecules/sdf/df10cbaf2b.sdf", "svg": "07 Molecules/_svg/df10cbaf2b.svg", "name": "ammonium ion", "role": "product", "dashed": [], "note": "07 Molecules/ammonium ion – conjugate acid"}]}, {"id": "ch06-alpha-terpineol-biosynthesis", "name": "Biosynthesis of α-terpineol from the neryl/geranyl carbocation", "mols": [{"sdf": "07 Molecules/sdf/f923af073a.sdf", "svg": "07 Molecules/_svg/f923af073a.svg", "name": "neryl cation (allylic carbocation)", "role": "reactant", "dashed": [], "note": "07 Molecules/neryl cation (allylic carbocation)"}, {"sdf": "07 Molecules/sdf/15af3ff656.sdf", "svg": "07 Molecules/_svg/15af3ff656.svg", "name": "α-terpinyl cation (isomeric carbocation)", "role": "intermediate", "dashed": [], "note": "07 Molecules/α-terpinyl cation (isomeric carbocation)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/4aba3632d7.sdf", "svg": "07 Molecules/_svg/4aba3632d7.svg", "name": "protonated α-terpineol", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated α-terpineol"}, {"sdf": "07 Molecules/sdf/85cdb864ac.sdf", "svg": "07 Molecules/_svg/85cdb864ac.svg", "name": "α-terpineol", "role": "product", "dashed": [], "note": "07 Molecules/α-terpineol"}]}, {"id": "ch06-aconitase-hydration", "name": "Hydration of cis-aconitate to isocitrate (citric acid cycle step)", "mols": [{"sdf": "07 Molecules/sdf/3f3cbf24a2.sdf", "svg": "07 Molecules/_svg/3f3cbf24a2.svg", "name": "cis-aconitate", "role": "reactant", "dashed": [], "note": "07 Molecules/cis-aconitate (3f3c)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/5503ebb98f.sdf", "svg": "07 Molecules/_svg/5503ebb98f.svg", "name": "protonated isocitrate", "role": "product", "dashed": [], "note": "07 Molecules/protonated isocitrate"}]}, {"id": "ch06-epoxide-hcl-opening", "name": "Ring opening of 2-methyloxirane by HCl", "mols": [{"sdf": "07 Molecules/sdf/8556413b2b.sdf", "svg": "07 Molecules/_svg/8556413b2b.svg", "name": "2-methyloxirane", "role": "reactant", "dashed": [], "note": "07 Molecules/2-methyloxirane"}, {"sdf": "07 Molecules/sdf/d0375f5ac5.sdf", "svg": "07 Molecules/_svg/d0375f5ac5.svg", "name": "hydrogen chloride", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen chloride (Brønsted–Lowry acid)"}, {"sdf": "07 Molecules/sdf/c0272bc2c8.sdf", "svg": "07 Molecules/_svg/c0272bc2c8.svg", "name": "protonated epoxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated epoxide (c027)"}, {"sdf": "07 Molecules/sdf/825a95e02d.sdf", "svg": "07 Molecules/_svg/825a95e02d.svg", "name": "chloride ion", "role": "reagent", "dashed": [], "note": "07 Molecules/chloride ion – conjugate base"}, {"sdf": "07 Molecules/sdf/bfb332b5ee.sdf", "svg": "07 Molecules/_svg/bfb332b5ee.svg", "name": "SN2-type TS: Cl···C forming, C···O breaking", "role": "transition state", "dashed": [[2, 3], [2, 4]], "note": "07 Molecules/SN2-type TS - Cl···C forming, C···O breaking"}, {"sdf": "07 Molecules/sdf/df44c083ac.sdf", "svg": "07 Molecules/_svg/df44c083ac.svg", "name": "1-chloropropan-2-ol", "role": "product", "dashed": [], "note": "07 Molecules/1-chloropropan-2-ol"}]}, {"id": "ch06-benzene-dcl-exchange", "name": "H/D exchange of benzene with DCl", "mols": [{"sdf": "07 Molecules/sdf/8448043181.sdf", "svg": "07 Molecules/_svg/8448043181.svg", "name": "benzene", "role": "reactant", "dashed": [], "note": "07 Molecules/benzene"}, {"sdf": "07 Molecules/sdf/ba0baab856.sdf", "svg": "07 Molecules/_svg/ba0baab856.svg", "name": "deuterium chloride", "role": "reagent", "dashed": [], "note": "07 Molecules/deuterium chloride"}, {"sdf": "07 Molecules/sdf/874e64e470.sdf", "svg": "07 Molecules/_svg/874e64e470.svg", "name": "arenium ion (carbocation intermediate)", "role": "intermediate", "dashed": [], "note": "07 Molecules/arenium ion (carbocation intermediate)"}, {"sdf": "07 Molecules/sdf/825a95e02d.sdf", "svg": "07 Molecules/_svg/825a95e02d.svg", "name": "chloride ion (base)", "role": "reagent", "dashed": [], "note": "07 Molecules/chloride ion – conjugate base"}, {"sdf": "07 Molecules/sdf/ab91893e2a.sdf", "svg": "07 Molecules/_svg/ab91893e2a.svg", "name": "deuteriobenzene", "role": "product", "dashed": [], "note": "07 Molecules/deuteriobenzene"}, {"sdf": "07 Molecules/sdf/d0375f5ac5.sdf", "svg": "07 Molecules/_svg/d0375f5ac5.svg", "name": "hydrogen chloride", "role": "product", "dashed": [], "note": "07 Molecules/hydrogen chloride (Brønsted–Lowry acid)"}]}]})
```


## Electrophilic addition of HBr to ethene

<div class="mx-meta"><b>electrophilic addition</b> · HBr · room temperature · §6.4</div>
<div class="mx-eq">ethene + HBr → bromoethane</div>

The nucleophilic C=C π bond attacks the electrophilic H of HBr, giving a carbocation and bromide; bromide then bonds to the positive carbon. Step 1 (carbocation formation) is the slow, rate-determining step.

> [!why] Key points
> Every polar step is nucleophile (electron-rich) → electrophile (electron-poor).
> The carbocation is an intermediate (energy minimum), not a transition state.
> Overall K_eq ≈ 7.1 × 10⁷ at 298 K, ΔG° ≈ −44.8 kJ mol⁻¹, ΔG‡ (step 1) ≈ 140 kJ mol⁻¹.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch06-hbr-addition-ethene"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Protonation of the alkene (rate-determining)
> ![[mech-ch06-hbr-addition-ethene-s1-7ab140ea87.svg]]
> > [!step] Electrons
> > The π electrons of the C=C bond (nucleophile) attack the δ+ hydrogen of HBr (electrophile), forming a new C–H bond. At the same time the H–Br bonding pair moves onto Br (heterolytic fission), giving Br⁻ and a primary carbocation with a vacant p orbital.
>
> *3D:* [[07 Molecules/ethene|ethene (ethylene)]] · [[07 Molecules/hydrogen bromide|hydrogen bromide]] · [[07 Molecules/ethyl cation (carbocation intermediate)|ethyl cation (carbocation intermediate)]] · [[07 Molecules/bromide ion|bromide ion]] · [[07 Molecules/TS of step 1 - π bond and H–Br partly broken, C–H partly formed|TS of step 1: π bond and H–Br partly broken, C–H partly formed]]
>
>
> ### Step 2: Bromide attacks the carbocation
> ![[mech-ch06-hbr-addition-ethene-s2-d23b2ea663.svg]]
> > [!step] Electrons
> > A lone pair on the bromide ion (nucleophile) is donated to the positively charged carbon (electrophile), forming the C–Br bond and the neutral addition product.
>
> *3D:* [[07 Molecules/ethyl cation (carbocation intermediate)|ethyl cation]] · [[07 Molecules/bromide ion|bromide ion]] · [[07 Molecules/bromoethane|bromoethane]]


## Electrophilic addition of HBr to 2-methylpropene

<div class="mx-meta"><b>electrophilic addition</b> · HBr · room temperature · §6.4 (Problem 6-5)</div>
<div class="mx-eq">2-methylpropene + HBr → 2-bromo-2-methylpropane</div>

Protonation of the C=C at the CH₂ end gives the tertiary 2-methylpropan-2-yl (tert-butyl) cation, which is captured by bromide. The more stable tertiary carbocation decides which product forms (Markovnikov orientation, explained in Chapter 7).

> [!why] Key points
> The alternative primary carbocation (CH₃)₂CHCH₂⁺ would give 1-bromo-2-methylpropane, but it is far less stable, so this product is barely formed (Problems 6-47, 6-48).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch06-hbr-addition-2-methylpropene"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Protonation to give the tertiary carbocation
> ![[mech-ch06-hbr-addition-2-methylpropene-s1-52574dac62.svg]]
> > [!step] Electrons
> > The π electrons attack H of HBr, bonding H to the CH2 carbon; the H–Br bonding pair goes to Br. The positive charge ends up on the carbon carrying two methyl groups (a tertiary carbocation).
>
> *3D:* [[07 Molecules/2-methylpropene|2-methylpropene]] · [[07 Molecules/hydrogen bromide|hydrogen bromide]] · [[07 Molecules/2-methylpropan-2-yl (tert-butyl) cation|2-methylpropan-2-yl (tert-butyl) cation]] · [[07 Molecules/TS of step 1|TS of step 1]]
>
>
> ### Step 2: Bromide captures the carbocation
> ![[mech-ch06-hbr-addition-2-methylpropene-s2-b41362e2ef.svg]]
> > [!step] Electrons
> > A bromide lone pair forms a bond to the positive tertiary carbon.
>
> *3D:* [[07 Molecules/2-methylpropan-2-yl (tert-butyl) cation|tert-butyl cation]] · [[07 Molecules/bromide ion|bromide ion]] · [[07 Molecules/2-bromo-2-methylpropane|2-bromo-2-methylpropane]]


## Reaction of an acetone carbanion (enolate) with bromomethane

<div class="mx-meta"><b>SN2, alpha substitution</b> · CH₃Br · carbanion pre-formed with a strong base · §6.5 (Worked Example 6.2)</div>
<div class="mx-eq">CH₃COCH₂⁻ + CH₃Br → CH₃COCH₂CH₃ (butan-2-one) + Br⁻</div>

The lone pair on the negatively charged carbon attacks the δ+ carbon of bromomethane while the C–Br bond breaks, so the octet rule is kept. Charge is conserved: the negative charge moves from carbon to bromide.

> [!why] Key points
> Rules 1–4 of Section 6.5 in one example: nucleophile → electrophile; negative nucleophile becomes neutral; neutral electrophile's leaving atom becomes negative; octet rule obeyed.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch06-enolate-methylation"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Nucleophilic carbon attacks CH3Br; bromide leaves
> ![[mech-ch06-enolate-methylation-s1-a0bdb63bcd.svg]]
> > [!step] Electrons
> > Arrow 1 starts at the carbanion lone pair and points at the carbon of CH3Br (new C–C bond). Arrow 2 starts at the C–Br bond and ends on Br, which leaves as Br⁻ so that carbon never has ten electrons.
>
> *3D:* [[07 Molecules/propanone anion (carbanion form)|acetone carbanion (enolate, carbon form)]] · [[07 Molecules/bromomethane|bromomethane]] · [[07 Molecules/SN2-like TS - C···C forming, C···Br breaking|SN2-like TS: C···C forming, C···Br breaking]] · [[07 Molecules/butan-2-one (prochiral ketone)|butan-2-one]] · [[07 Molecules/bromide ion|bromide ion]]


## Protonation of ethene by the oxonium ion H3O+

<div class="mx-meta"><b>electrophilic addition, acid–base</b> · H₃O⁺ · aqueous acid · §6.5 (Rule 4)</div>
<div class="mx-eq">ethene + H₃O⁺ → ethyl cation + H₂O</div>

When the π electrons move to the H of H₃O⁺, the H–O bond must break at the same time (hydrogen can hold only two electrons), so the electrons go onto oxygen and neutral water is released.

> [!why] Key points
> This is the first step of acid-catalysed hydration of alkenes (Chapter 8).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch06-ethene-protonation-hydronium"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: π bond attacks H; O–H bond breaks
> ![[mech-ch06-ethene-protonation-hydronium-s1-4f9ba504e5.svg]]
> > [!step] Electrons
> > Arrow 1 from the middle of the C=C to H; arrow 2 from the H–O bond onto O. The positive charge moves from oxygen to carbon (charge conserved).
>
> *3D:* [[07 Molecules/ethene|ethene]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium (hydronium) ion]] · [[07 Molecules/ethyl cation (carbocation intermediate)|ethyl cation]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/TS - C···H forming, H···O breaking|TS: C···H forming, H···O breaking]]


## Radical chlorination of methane

<div class="mx-meta"><b>radical substitution</b> · Cl₂ · ultraviolet light (or heat) · §6.6</div>
<div class="mx-eq">CH₄ + Cl₂ → CH₃Cl + HCl</div>

UV light splits Cl₂ homolytically into chlorine atoms (initiation). Two propagation steps then repeat in a chain: Cl· abstracts H from CH₄, and ·CH₃ abstracts Cl from Cl₂, regenerating Cl·. Any two radicals combining ends a chain (termination).

> [!why] Key points
> Propagation steps (a) + (b) add up to the overall equation; each regenerates the radical the other needs, so it is a chain reaction.
> Further substitution gives CH₂Cl₂, CHCl₃ and CCl₄; alkanes with several kinds of H give mixtures (Problems 6-8, 6-35 to 6-38).
> Data Book average bond enthalpies: ΔH(a) = 413 − 432 = −19 kJ mol⁻¹; ΔH(b) = 243 − 346 = −103 kJ mol⁻¹.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch06-radical-chlorination-methane"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Initiation: homolytic fission of Cl2
> ![[mech-ch06-radical-chlorination-methane-s1-a2cc52787f.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: UV light breaks the weak Cl–Cl bond (243 kJ mol⁻¹) homolytically, one electron going to each chlorine atom.
>
> *3D:* [[07 Molecules/chlorine|chlorine]] · [[07 Molecules/chlorine radical|chlorine radical (atom)]] · [[07 Molecules/Cl–Cl stretching apart|Cl–Cl stretching apart]]
>
>
> ### Step 2: Propagation (a): Cl· abstracts a hydrogen atom
> ![[mech-ch06-radical-chlorination-methane-s2-fb1b586568.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the unpaired electron on Cl pairs with one electron of the C–H bond to make H–Cl; the other C–H electron stays on carbon, giving a methyl radical.
>
> *3D:* [[07 Molecules/chlorine radical|chlorine radical]] · [[07 Molecules/methane|methane]] · [[07 Molecules/methyl radical|methyl radical]] · [[07 Molecules/hydrogen chloride (Brønsted–Lowry acid)|hydrogen chloride]] · [[07 Molecules/TS for H-atom abstraction (Cl···H···CH3)|TS: Cl···H···CH3]]
>
>
> ### Step 3: Propagation (b): ·CH3 abstracts a chlorine atom
> ![[mech-ch06-radical-chlorination-methane-s3-520e0c23a7.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the methyl radical pairs its electron with one Cl–Cl electron to make the C–Cl bond; the other electron stays on the second Cl, regenerating a chlorine radical that restarts step (a).
>
> *3D:* [[07 Molecules/methyl radical|methyl radical]] · [[07 Molecules/chlorine|chlorine]] · [[07 Molecules/chloromethane|chloromethane]] · [[07 Molecules/TS - H3C···Cl···Cl|TS: H3C···Cl···Cl]]
>
>
> ### Step 4: Termination: two radicals combine
> ![[mech-ch06-radical-chlorination-methane-s4-fdb22516de.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: one electron from each radical forms the new bond. Other terminations: 2Cl· → Cl2 and 2·CH3 → C2H6.
>
> *3D:* [[07 Molecules/methyl radical|methyl radical]] · [[07 Molecules/chlorine radical|chlorine radical]] · [[07 Molecules/chloromethane|chloromethane]]


## Radical steps in prostaglandin H2 biosynthesis (truncated models)

<div class="mx-meta"><b>radical substitution, radical addition, biological / enzymatic</b> · iron–oxygen radical of cyclooxygenase, O₂ · enzyme (cyclooxygenase, COX) active site, 37 °C · §6.6 (and Problem 6-9)</div>
<div class="mx-eq">arachidonic acid + 2 O₂ → prostaglandin G₂/H₂ (endoperoxide with a cyclopentane ring)</div>

An iron-bound oxygen radical abstracts a bis-allylic H atom from arachidonic acid (radical substitution). The carbon radical adds O₂, the resulting peroxyl radical adds to a C=C in the same molecule to form the O–O bridge, and the new carbon radical adds to another C=C to close the cyclopentane ring (radical additions).

> [!why] Key points
> Truncated models: arachidonic acid chains are cut to methyl groups; the Fe–O· of cyclooxygenase is represented by HO·.
> The C13 radical then adds a second O₂ at C15 to give PGG₂, which is reduced to PGH₂.
> Aspirin and ibuprofen work by blocking this enzyme (COX).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch06-prostaglandin-radical-cyclisation"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Hydrogen-atom abstraction (radical substitution)
> ![[mech-ch06-prostaglandin-radical-cyclisation-s1-2d37d5f179.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the oxygen radical (modelled here as HO·) pairs with one electron of the weak bis-allylic C–H bond; the other electron stays on carbon, giving a resonance-stabilised pentadienyl radical.
>
> *3D:* [[07 Molecules/hepta-2,5-diene (truncated model of arachidonic acid C8–C14)|hepta-2,5-diene (truncated model of arachidonic acid C8–C14)]] · [[07 Molecules/hydroxyl radical (truncated model of the Fe–O· radical)|hydroxyl radical (truncated model of the Fe–O· radical)]] · [[07 Molecules/pentadienyl-type carbon radical|pentadienyl-type carbon radical]]
>
>
> ### Step 2: Carbon radical adds O2
> ![[mech-ch06-prostaglandin-radical-cyclisation-s2-0e36a883a0.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: ground-state O2 is a diradical; one of its unpaired electrons pairs with the carbon radical's electron to make a C–O bond, leaving a peroxyl radical (R–O–O·). (In the enzyme the radical first shifts along the allylic system to C11.)
>
> *3D:* [[07 Molecules/pentadienyl-type carbon radical|carbon radical (truncated model)]] · [[07 Molecules/dioxygen (triplet diradical)|dioxygen (triplet diradical)]] · [[07 Molecules/peroxyl radical (truncated model) (5b93)|peroxyl radical (truncated model)]]
>
>
> ### Step 3: Peroxyl radical adds to a C=C (forms the O–O bridge)
> ![[mech-ch06-prostaglandin-radical-cyclisation-s3-b138f54040.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the O· electron and one π electron form the new C–O bond; the other π electron stays on the neighbouring carbon, giving a new carbon radical and a five-membered 1,2-dioxolane ring (radical addition).
>
> *3D:* [[07 Molecules/peroxyl radical (truncated model, C9–C11 region)|peroxyl radical (truncated model, C9–C11 region)]] · [[07 Molecules/cyclic peroxide carbon radical (truncated model)|cyclic peroxide carbon radical (truncated model)]]
>
>
> ### Step 4: Carbon radical adds to a C=C (closes the cyclopentane ring)
> ![[mech-ch06-prostaglandin-radical-cyclisation-s4-efcf99b969.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the C8 radical electron and one electron of the C12=C13 π bond form the C8–C12 bond, closing the five-membered carbocycle; the remaining π electron leaves a radical on C13 (allylic in the real molecule). This is the answer to Problem 6-9.
>
> *3D:* [[07 Molecules/endoperoxide carbon radical (truncated model)|endoperoxide carbon radical (truncated model)]] · [[07 Molecules/bicyclic endoperoxide radical, PGG2 core (truncated model)|bicyclic endoperoxide radical, PGG2 core (truncated model)]]


## Acid-catalysed isomerisation of isopropylidenecyclohexane

<div class="mx-meta"><b>electrophilic addition, E1, acid–base</b> · H⁺ (strong acid catalyst) · strong acid, room temperature (slow) · §6.10 (Problems 6-25, 6-26)</div>
<div class="mx-eq">isopropylidenecyclohexane ⇌ 1-(propan-2-yl)cyclohexene (1-isopropylcyclohexene); K ≈ 70/30 ≈ 2.3</div>

The exocyclic C=C is protonated on the isopropyl carbon to give a tertiary ring carbocation; loss of H⁺ from an adjacent ring CH₂ then forms the endocyclic double bond. The acid is regenerated, so it is a catalyst.

> [!why] Key points
> K_eq ≈ 2.3 → ΔG° ≈ −2.1 kJ mol⁻¹. Slow at room temperature → ΔG‡ ≈ 80–100 kJ mol⁻¹.
> The trisubstituted endocyclic alkene is slightly more stable than the tetrasubstituted exocyclic one because of ring strain in the exocyclic system.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch06-isopropylidenecyclohexane-isomerisation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Protonation gives a tertiary carbocation
> ![[mech-ch06-isopropylidenecyclohexane-isomerisation-s1-0c48dbed2d.svg]]
> > [!step] Electrons
> > The π electrons of the exocyclic C=C bond to H⁺ on the isopropylidene carbon, leaving a positive charge on the ring carbon (tertiary carbocation).
>
> *3D:* [[07 Molecules/isopropylidenecyclohexane (propan-2-ylidenecyclohexane)|isopropylidenecyclohexane (propan-2-ylidenecyclohexane)]] · [[07 Molecules/proton (acid catalyst)|proton (acid catalyst)]] · [[07 Molecules/1-(propan-2-yl)cyclohexyl cation|1-(propan-2-yl)cyclohexyl cation]]
>
>
> ### Step 2: Loss of H+ from a ring CH2 forms the endocyclic alkene
> ![[mech-ch06-isopropylidenecyclohexane-isomerisation-s2-893323a1ec.svg]]
> > [!step] Electrons
> > A base (water) removes a proton from a ring carbon next to C⁺; the C–H bonding pair becomes the new ring C=C π bond. The proton released regenerates the acid catalyst.
>
> *3D:* [[07 Molecules/1-(propan-2-yl)cyclohexyl cation|tertiary carbocation]] · [[07 Molecules/water (Brønsted–Lowry base)|water (base)]] · [[07 Molecules/1-(propan-2-yl)cyclohexene (1-isopropylcyclohexene)|1-(propan-2-yl)cyclohexene (1-isopropylcyclohexene)]]


## Hydrolysis of 2-chloro-2-methylpropane (three-step SN1)

<div class="mx-meta"><b>SN1, hydrolysis</b> · H₂O · water, room temperature (slow) · §General problems (Problems 6-40, 6-41)</div>
<div class="mx-eq">(CH₃)₃CCl + 2 H₂O → (CH₃)₃COH + H₃O⁺ + Cl⁻</div>

The C–Cl bond ionises (slowest step) to the tertiary carbocation, water adds to the cation, and a second water molecule removes a proton from the oxonium ion. K ≈ 1, so ΔG° ≈ 0.

> [!why] Key points
> Step 1 slowest > step 2 > step 3 fastest, so step 1 has the highest transition state. Full SN1 treatment in Chapter 11.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch06-sn1-hydrolysis-2-chloro-2-methylpropane"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Ionisation of the C–Cl bond (rate-determining)
> ![[mech-ch06-sn1-hydrolysis-2-chloro-2-methylpropane-s1-f61d874d15.svg]]
> > [!step] Electrons
> > Heterolytic fission: both C–Cl bonding electrons move onto the more electronegative chlorine, giving chloride and the tertiary carbocation.
>
> *3D:* [[07 Molecules/2-chloro-2-methylpropane|2-chloro-2-methylpropane]] · [[07 Molecules/2-methylpropan-2-yl (tert-butyl) cation|tert-butyl cation]] · [[07 Molecules/chloride ion – conjugate base|chloride ion]] · [[07 Molecules/TS - C···Cl stretched, charge separating|TS: C···Cl stretched, charge separating]]
>
>
> ### Step 2: Water attacks the carbocation
> ![[mech-ch06-sn1-hydrolysis-2-chloro-2-methylpropane-s2-b51a78d60d.svg]]
> > [!step] Electrons
> > A lone pair on the oxygen of water (neutral nucleophile) bonds to C⁺; oxygen becomes positively charged (Rule 2).
>
> *3D:* [[07 Molecules/2-methylpropan-2-yl (tert-butyl) cation|tert-butyl cation]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/protonated 2-methylpropan-2-ol (oxonium ion)|protonated 2-methylpropan-2-ol (oxonium ion)]]
>
>
> ### Step 3: Deprotonation by a second water molecule
> ![[mech-ch06-sn1-hydrolysis-2-chloro-2-methylpropane-s3-4f6807d11b.svg]]
> > [!step] Electrons
> > Water uses a lone pair to remove H⁺ from the oxonium ion; the O–H bonding pair stays on the alcohol oxygen, which becomes neutral.
>
> *3D:* [[07 Molecules/protonated 2-methylpropan-2-ol (oxonium ion)|oxonium ion]] · [[07 Molecules/water (Brønsted–Lowry base)|water (base)]] · [[07 Molecules/2-methylpropan-2-ol|2-methylpropan-2-ol]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion H3O+]]


## Elimination of HBr from bromoethane by methoxide (one step, E2)

<div class="mx-meta"><b>E2</b> · CH₃O⁻ (e.g. NaOCH₃) · methanol, heat · §General problems (Problem 6-43)</div>
<div class="mx-eq">CH₃O⁻ + CH₃CH₂Br → CH₂=CH₂ + CH₃OH + Br⁻</div>

In a single concerted step methoxide removes a proton from the carbon next to C–Br, the C–H electrons form the π bond, and bromide leaves. Bonds broken: C–H and C–Br; bonds formed: O–H and C=C π.

> [!why] Key points
> Elimination is the reverse of HBr addition. Methoxide can also substitute (SN2) to give methoxyethane; Chapter 11 covers the competition.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch06-e2-methoxide-bromoethane"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted removal of H+ and loss of Br−
> ![[mech-ch06-e2-methoxide-bromoethane-s1-047cc03e79.svg]]
> > [!step] Electrons
> > Arrow 1: O⁻ lone pair to H. Arrow 2: C–H bonding pair moves in to become the C=C π bond. Arrow 3: C–Br bonding pair leaves with Br.
>
> *3D:* [[07 Molecules/methoxide ion|methoxide ion]] · [[07 Molecules/bromoethane|bromoethane]] · [[07 Molecules/E2 TS - O···H···C, C···Br partial, C=C forming|E2 TS: O···H···C, C···Br partial, C=C forming]] · [[07 Molecules/ethene|ethene]] · [[07 Molecules/methanol|methanol]] · [[07 Molecules/bromide ion|bromide ion]]


## Reaction of ammonia with ethanoyl chloride (acetyl chloride)

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination)</b> · NH₃ (2 equivalents) · room temperature · §General problems (Problem 6-44)</div>
<div class="mx-eq">CH₃COCl + 2 NH₃ → CH₃CONH₂ (ethanamide, acetamide) + NH₄Cl</div>

Ammonia adds to the carbonyl carbon to give a tetrahedral intermediate; the C=O reforms and expels chloride; a second NH₃ removes a proton from nitrogen.

> [!why] Key points
> Addition–elimination is the general mechanism of acyl chloride reactions (Chapter 21).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch06-ammonia-acetyl-chloride"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Nucleophilic addition to C=O
> ![[mech-ch06-ammonia-acetyl-chloride-s1-8135dce920.svg]]
> > [!step] Electrons
> > The N lone pair attacks the δ+ carbonyl carbon (C–N bond forms); the C=O π electrons move onto oxygen. Bonds formed: C–N; bond broken: C=O π.
>
> *3D:* [[07 Molecules/ethanoyl chloride (acetyl chloride)|ethanoyl chloride (acetyl chloride)]] · [[07 Molecules/ammonia (base)|ammonia]] · [[07 Molecules/tetrahedral intermediate (a501)|tetrahedral intermediate]]
>
>
> ### Step 2: C=O reforms; chloride leaves
> ![[mech-ch06-ammonia-acetyl-chloride-s2-91ec7e1339.svg]]
> > [!step] Electrons
> > An O⁻ lone pair reforms the C=O π bond and, to keep the carbon octet, the C–Cl bonding pair leaves as Cl⁻. Bond formed: C=O π; bond broken: C–Cl.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (a501)|tetrahedral intermediate]] · [[07 Molecules/N-protonated ethanamide|N-protonated ethanamide]]
>
>
> ### Step 3: Deprotonation by a second ammonia
> ![[mech-ch06-ammonia-acetyl-chloride-s3-b277b424b8.svg]]
> > [!step] Electrons
> > A second NH3 removes H⁺ from the positive nitrogen; the N–H bonding pair stays on the amide nitrogen. Bond formed: N–H of NH4⁺; bond broken: N–H of the cation.
>
> *3D:* [[07 Molecules/N-protonated ethanamide|N-protonated ethanamide]] · [[07 Molecules/ammonia (base)|ammonia (base)]] · [[07 Molecules/ethanamide (acetamide)|ethanamide (acetamide)]] · [[07 Molecules/ammonium ion – conjugate acid|ammonium ion]]


## Biosynthesis of α-terpineol from the neryl/geranyl carbocation

<div class="mx-meta"><b>electrophilic addition, biological / enzymatic</b> · H₂O · terpene synthase enzyme · §General problems (Problem 6-45)</div>
<div class="mx-eq">neryl (allylic) cation → α-terpinyl cation → α-terpineol</div>

The trisubstituted C=C at the far end of the chain acts as an internal nucleophile and attacks the allylic CH₂⁺ carbon, closing a six-membered ring and giving a tertiary carbocation (the isomeric cation). Water adds to it and loses H⁺ to give α-terpineol.

> [!why] Key points
> Ring closure needs the cis (Z, neryl) geometry about C2=C3; it converts a primary-like allylic cation into a tertiary cation.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch06-alpha-terpineol-biosynthesis"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Ring closure: C=C attacks CH2+ (isomeric carbocation forms)
> ![[mech-ch06-alpha-terpineol-biosynthesis-s1-a1b690b5ca.svg]]
> > [!step] Electrons
> > The π electrons of the C6=C7 bond attack the positive CH2 carbon (C1), forming the C1–C6 bond and a cyclohexene ring. The positive charge moves to C7, which carries two methyl groups (tertiary).
>
> *3D:* [[07 Molecules/neryl cation (allylic carbocation)|neryl cation (allylic carbocation)]] · [[07 Molecules/α-terpinyl cation (isomeric carbocation)|α-terpinyl cation (isomeric carbocation)]]
>
>
> ### Step 2: Water attacks the tertiary carbocation
> ![[mech-ch06-alpha-terpineol-biosynthesis-s2-4fb6cfdb9f.svg]]
> > [!step] Electrons
> > An oxygen lone pair of water bonds to C⁺, giving an oxonium ion.
>
> *3D:* [[07 Molecules/α-terpinyl cation (isomeric carbocation)|α-terpinyl cation]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 3: Loss of H+ gives α-terpineol
> ![[mech-ch06-alpha-terpineol-biosynthesis-s3-db31004e2f.svg]]
> > [!step] Electrons
> > A base (water or an enzyme base) removes H⁺ from the oxonium ion; the O–H electrons stay on oxygen.
>
> *3D:* [[07 Molecules/protonated α-terpineol|protonated α-terpineol]] · [[07 Molecules/water (Brønsted–Lowry base)|water (base)]] · [[07 Molecules/α-terpineol|α-terpineol]]


## Hydration of cis-aconitate to isocitrate (citric acid cycle step)

<div class="mx-meta"><b>electrophilic addition, biological / enzymatic</b> · H₂O, H₃O⁺ (enzyme acid) · aconitase enzyme, pH ≈ 7, 37 °C · §6.5 (Problem 6-7)</div>
<div class="mx-eq">cis-aconitate + H₂O → isocitrate</div>

As drawn in the book, water's O lone pair attacks one alkene carbon while the C=C π electrons pick up H⁺ from H₃O⁺ at the other carbon; the oxonium product then loses H⁺ to give isocitrate.

> [!why] Key points
> Loss of H⁺ from the –OH₂⁺ group then gives isocitrate.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch06-aconitase-hydration"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Water adds to one carbon, H+ to the other
> ![[mech-ch06-aconitase-hydration-s1-45fa318d95.svg]]
> > [!step] Electrons
> > Arrow 1: water's O lone pair to the CH carbon. Arrow 2: C=C π electrons to the H of H3O⁺. Arrow 3: H–O bond electrons onto oxygen, releasing water. The product is the O-protonated isocitrate shown in the book's answer.
>
> *3D:* [[07 Molecules/cis-aconitate (3f3c)|cis-aconitate]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid)]] · [[07 Molecules/protonated isocitrate|protonated isocitrate]]


## Ring opening of 2-methyloxirane by HCl

<div class="mx-meta"><b>SN2, acid–base</b> · HCl · room temperature · §Polar reactions (Problem 6-33b)</div>
<div class="mx-eq">2-methyloxirane (propylene oxide) + HCl → 1-chloropropan-2-ol</div>

The epoxide oxygen is protonated by HCl, making the ring carbons much more electrophilic; chloride then attacks the less hindered CH₂ carbon and the C–O bond breaks, opening the strained ring.

> [!why] Key points
> Epoxide chemistry is covered in Chapter 18.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch06-epoxide-hcl-opening"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Protonation of the epoxide oxygen
> ![[mech-ch06-epoxide-hcl-opening-s1-b8998551fe.svg]]
> > [!step] Electrons
> > An oxygen lone pair takes H⁺ from HCl; the H–Cl bonding pair goes to Cl, giving chloride and a protonated epoxide (oxonium ion).
>
> *3D:* [[07 Molecules/2-methyloxirane|2-methyloxirane]] · [[07 Molecules/hydrogen chloride (Brønsted–Lowry acid)|hydrogen chloride]] · [[07 Molecules/protonated epoxide (c027)|protonated epoxide]]
>
>
> ### Step 2: Chloride opens the ring
> ![[mech-ch06-epoxide-hcl-opening-s2-3d19f5cc08.svg]]
> > [!step] Electrons
> > A chloride lone pair attacks the CH2 carbon (δ+); the C–O bonding pair moves onto the positive oxygen, which becomes the neutral OH group.
>
> *3D:* [[07 Molecules/protonated epoxide (c027)|protonated epoxide]] · [[07 Molecules/chloride ion – conjugate base|chloride ion]] · [[07 Molecules/SN2-type TS - Cl···C forming, C···O breaking|SN2-type TS: Cl···C forming, C···O breaking]] · [[07 Molecules/1-chloropropan-2-ol|1-chloropropan-2-ol]]


## H/D exchange of benzene with DCl

<div class="mx-meta"><b>electrophilic aromatic substitution</b> · DCl · acid · §Polar reactions (Problem 6-33a)</div>
<div class="mx-eq">C₆H₆ + DCl ⇌ C₆H₅D + HCl</div>

A π bond of benzene attacks D of DCl to give a carbocation intermediate (arenium ion); chloride then removes H⁺ from the same carbon, restoring the aromatic ring with D in place of H.

> [!why] Key points
> Same two-step pattern (addition of E⁺, then loss of H⁺) as all electrophilic aromatic substitutions (Chapter 16).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch06-benzene-dcl-exchange"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: π electrons attack D (arenium ion forms)
> ![[mech-ch06-benzene-dcl-exchange-s1-fc7f9958a4.svg]]
> > [!step] Electrons
> > Electrons from one ring π bond form a C–D bond; the D–Cl bonding pair goes onto Cl. The ring carbon next door is left positive (delocalised over three ring carbons).
>
> *3D:* [[07 Molecules/benzene|benzene]] · [[07 Molecules/deuterium chloride|deuterium chloride]] · [[07 Molecules/arenium ion (carbocation intermediate)|arenium ion (carbocation intermediate)]]
>
>
> ### Step 2: Chloride removes H+; aromaticity restored
> ![[mech-ch06-benzene-dcl-exchange-s2-aa8dc1202b.svg]]
> > [!step] Electrons
> > Chloride's lone pair bonds to the H on the sp³ carbon; the C–H bonding pair moves into the ring to re-form the π bond and the aromatic sextet.
>
> *3D:* [[07 Molecules/arenium ion (carbocation intermediate)|arenium ion]] · [[07 Molecules/chloride ion – conjugate base|chloride ion (base)]] · [[07 Molecules/deuteriobenzene|deuteriobenzene]] · [[07 Molecules/hydrogen chloride (Brønsted–Lowry acid)|hydrogen chloride]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
