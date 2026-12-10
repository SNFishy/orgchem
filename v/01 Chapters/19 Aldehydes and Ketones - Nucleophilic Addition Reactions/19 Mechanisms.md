---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 19
page: "mechanisms"
mechanisms: 18
tags: ["oc/ch19", "oc/mechanisms", "mech/acid-base", "mech/biological-enzymatic", "mech/condensation", "mech/conjugate-addition", "mech/elimination-other", "mech/nucleophilic-addition", "mech/organometallic", "mech/oxidation", "mech/pericyclic", "mech/rearrangement", "mech/reduction", "mech/sn2", "mech/tautomerism"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 19"]]})
```

> [!tabs]
> [[19 Source Notes|Source]] [[19 Simple Notes|Simple]] **Mechanisms** [[19 Flashcards|Flashcards]] [[19 Practice Questions|Questions]] [[19 Exam Paper|Paper]] [[19 Definitions|Defs]] [[19 Equations|Eqns]] [[18 Mechanisms|◀ 18]] [[20 Mechanisms|20 ▶]]

# 19 · Mechanisms

> [!lede]
> Every mechanism in chapter 19, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 19, strip: true})
```

> [!hero] 18 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (18)
> - [[#Base-catalysed hydration of ethanal|Base-catalysed hydration of ethanal]]
> - [[#Acid-catalysed hydration of propanone|Acid-catalysed hydration of propanone]]
> - [[#Cyanohydrin formation from benzaldehyde and HCN|Cyanohydrin formation from benzaldehyde and HCN]]
> - [[#Reduction of propanone by NaBH4|Reduction of propanone by NaBH4]]
> - [[#Addition of methylmagnesium bromide to cyclohexanone|Addition of methylmagnesium bromide to cyclohexanone]]
> - [[#Imine formation from propanone and methylamine|Imine formation from propanone and methylamine]]
> - [[#Enamine formation from propanone and dimethylamine|Enamine formation from propanone and dimethylamine]]
> - [[#Wolff–Kishner reduction of acetophenone (from the hydrazone)|Wolff–Kishner reduction of acetophenone (from the hydrazone)]]
> - [[#Acid-catalysed acetal formation from cyclohexanone and methanol|Acid-catalysed acetal formation from cyclohexanone and methanol]]
> - [[#Preparation of a phosphorus ylide (methylenetriphenylphosphorane)|Preparation of a phosphorus ylide (methylenetriphenylphosphorane)]]
> - [[#Wittig reaction of cyclohexanone with methylenetriphenylphosphorane|Wittig reaction of cyclohexanone with methylenetriphenylphosphorane]]
> - [[#Cannizzaro reaction of benzaldehyde|Cannizzaro reaction of benzaldehyde]]
> - [[#Biological reduction of pyruvate to (S)-lactate by NADH|Biological reduction of pyruvate to (S)-lactate by NADH]]
> - [[#Conjugate (1,4-) addition of methylamine to but-3-en-2-one|Conjugate (1,4-) addition of methylamine to but-3-en-2-one]]
> - [[#Base-catalysed conjugate addition of water to pent-3-en-2-one|Base-catalysed conjugate addition of water to pent-3-en-2-one]]
> - [[#Conjugate addition of lithium dimethylcuprate to cyclohex-2-en-1-one|Conjugate addition of lithium dimethylcuprate to cyclohex-2-en-1-one]]
> - [[#McLafferty rearrangement of the 5-methylhexan-2-one molecular ion|McLafferty rearrangement of the 5-methylhexan-2-one molecular ion]]
> - [[#α Cleavage of the 5-methylhexan-2-one molecular ion|α Cleavage of the 5-methylhexan-2-one molecular ion]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch19-hydration-base", "name": "Base-catalysed hydration of ethanal", "mols": [{"sdf": "07 Molecules/sdf/df269a697b.sdf", "svg": "07 Molecules/_svg/df269a697b.svg", "name": "ethanal", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanal"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/hydroxide ion"}, {"sdf": "07 Molecules/sdf/2befea30ab.sdf", "svg": "07 Molecules/_svg/2befea30ab.svg", "name": "TS: HO⁻ approaching C (≈105° to C=O)", "role": "transition state", "dashed": [[1, 2]], "note": "07 Molecules/TS - HO⁻ approaching C (≈105° to C=O)"}, {"sdf": "07 Molecules/sdf/ec368147bf.sdf", "svg": "07 Molecules/_svg/ec368147bf.svg", "name": "tetrahedral alkoxide intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral alkoxide intermediate"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water"}, {"sdf": "07 Molecules/sdf/72f4e53aee.sdf", "svg": "07 Molecules/_svg/72f4e53aee.svg", "name": "ethane-1,1-diol (hydrate)", "role": "product", "dashed": [], "note": "07 Molecules/ethane-1,1-diol (hydrate)"}]}, {"id": "ch19-hydration-acid", "name": "Acid-catalysed hydration of propanone", "mols": [{"sdf": "07 Molecules/sdf/a2fe2176ee.sdf", "svg": "07 Molecules/_svg/a2fe2176ee.svg", "name": "propanone", "role": "reactant", "dashed": [], "note": "07 Molecules/propanone"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid catalyst)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium ion (acid catalyst)"}, {"sdf": "07 Molecules/sdf/03ce864a16.sdf", "svg": "07 Molecules/_svg/03ce864a16.svg", "name": "protonated propanone", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated propanone"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water"}, {"sdf": "07 Molecules/sdf/21d721e4b5.sdf", "svg": "07 Molecules/_svg/21d721e4b5.svg", "name": "TS: water adding to protonated C=O", "role": "transition state", "dashed": [[1, 5]], "note": "07 Molecules/TS - water adding to protonated C=O"}, {"sdf": "07 Molecules/sdf/3b8a18b742.sdf", "svg": "07 Molecules/_svg/3b8a18b742.svg", "name": "protonated gem diol", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated gem diol"}, {"sdf": "07 Molecules/sdf/4f75347a6b.sdf", "svg": "07 Molecules/_svg/4f75347a6b.svg", "name": "propane-2,2-diol (hydrate)", "role": "product", "dashed": [], "note": "07 Molecules/propane-2,2-diol (hydrate)"}]}, {"id": "ch19-cyanohydrin", "name": "Cyanohydrin formation from benzaldehyde and HCN", "mols": [{"sdf": "07 Molecules/sdf/da3341b60b.sdf", "svg": "07 Molecules/_svg/da3341b60b.svg", "name": "benzaldehyde", "role": "reactant", "dashed": [], "note": "07 Molecules/benzaldehyde"}, {"sdf": "07 Molecules/sdf/838cefda6b.sdf", "svg": "07 Molecules/_svg/838cefda6b.svg", "name": "cyanide ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/cyanide ion"}, {"sdf": "07 Molecules/sdf/21595a8ef2.sdf", "svg": "07 Molecules/_svg/21595a8ef2.svg", "name": "TS: NC⁻ adding to C=O", "role": "transition state", "dashed": [[6, 7]], "note": "07 Molecules/TS - NC⁻ adding to C=O"}, {"sdf": "07 Molecules/sdf/c17e0965d1.sdf", "svg": "07 Molecules/_svg/c17e0965d1.svg", "name": "alkoxide intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/alkoxide intermediate"}, {"sdf": "07 Molecules/sdf/b21508bf51.sdf", "svg": "07 Molecules/_svg/b21508bf51.svg", "name": "hydrogen cyanide", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen cyanide"}, {"sdf": "07 Molecules/sdf/6798f02927.sdf", "svg": "07 Molecules/_svg/6798f02927.svg", "name": "2-hydroxy-2-phenylethanenitrile (mandelonitrile)", "role": "product", "dashed": [], "note": "07 Molecules/2-hydroxy-2-phenylethanenitrile (mandelonitrile)"}]}, {"id": "ch19-hydride-reduction", "name": "Reduction of propanone by NaBH4", "mols": [{"sdf": "07 Molecules/sdf/a2fe2176ee.sdf", "svg": "07 Molecules/_svg/a2fe2176ee.svg", "name": "propanone", "role": "reactant", "dashed": [], "note": "07 Molecules/propanone"}, {"sdf": "07 Molecules/sdf/cb604580a5.sdf", "svg": "07 Molecules/_svg/cb604580a5.svg", "name": "tetrahydridoborate ion (from NaBH4)", "role": "reagent", "dashed": [], "note": "07 Molecules/tetrahydridoborate ion (from NaBH4)"}, {"sdf": "07 Molecules/sdf/db5cdf3e51.sdf", "svg": "07 Molecules/_svg/db5cdf3e51.svg", "name": "TS: B–H–C hydride transfer", "role": "transition state", "dashed": [[1, 3], [3, 4]], "note": "07 Molecules/TS - B–H–C hydride transfer"}, {"sdf": "07 Molecules/sdf/f13de1f501.sdf", "svg": "07 Molecules/_svg/f13de1f501.svg", "name": "propan-2-olate (alkoxide)", "role": "intermediate", "dashed": [], "note": "07 Molecules/propan-2-olate (alkoxide)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (work-up)", "role": "reagent", "dashed": [], "note": "07 Molecules/oxonium ion (acid catalyst)"}, {"sdf": "07 Molecules/sdf/35326b933c.sdf", "svg": "07 Molecules/_svg/35326b933c.svg", "name": "propan-2-ol", "role": "product", "dashed": [], "note": "07 Molecules/propan-2-ol"}]}, {"id": "ch19-grignard-addition", "name": "Addition of methylmagnesium bromide to cyclohexanone", "mols": [{"sdf": "07 Molecules/sdf/acffc76e58.sdf", "svg": "07 Molecules/_svg/acffc76e58.svg", "name": "cyclohexanone", "role": "reactant", "dashed": [], "note": "07 Molecules/cyclohexanone"}, {"sdf": "07 Molecules/sdf/546db3f6fe.sdf", "svg": "07 Molecules/_svg/546db3f6fe.svg", "name": "methylmagnesium bromide", "role": "reagent", "dashed": [], "note": "07 Molecules/methylmagnesium bromide"}, {"sdf": "07 Molecules/sdf/052c7e20aa.sdf", "svg": "07 Molecules/_svg/052c7e20aa.svg", "name": "TS: CH3 transfer from Mg to C", "role": "transition state", "dashed": [[0, 1], [4, 0]], "note": "07 Molecules/TS - CH3 transfer from Mg to C"}, {"sdf": "07 Molecules/sdf/41cef0477d.sdf", "svg": "07 Molecules/_svg/41cef0477d.svg", "name": "1-methylcyclohexan-1-olate (as its Mg salt)", "role": "intermediate", "dashed": [], "note": "07 Molecules/1-methylcyclohexan-1-olate (as its Mg salt)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (work-up)", "role": "reagent", "dashed": [], "note": "07 Molecules/oxonium ion (acid catalyst)"}, {"sdf": "07 Molecules/sdf/2da32db796.sdf", "svg": "07 Molecules/_svg/2da32db796.svg", "name": "1-methylcyclohexan-1-ol", "role": "product", "dashed": [], "note": "07 Molecules/1-methylcyclohexan-1-ol"}]}, {"id": "ch19-imine-formation", "name": "Imine formation from propanone and methylamine", "mols": [{"sdf": "07 Molecules/sdf/a2fe2176ee.sdf", "svg": "07 Molecules/_svg/a2fe2176ee.svg", "name": "propanone", "role": "reactant", "dashed": [], "note": "07 Molecules/propanone"}, {"sdf": "07 Molecules/sdf/5065f3689a.sdf", "svg": "07 Molecules/_svg/5065f3689a.svg", "name": "methylamine", "role": "reagent", "dashed": [], "note": "07 Molecules/methylamine"}, {"sdf": "07 Molecules/sdf/5059dc5fc9.sdf", "svg": "07 Molecules/_svg/5059dc5fc9.svg", "name": "zwitterionic tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/zwitterionic tetrahedral intermediate"}, {"sdf": "07 Molecules/sdf/5ac7b761bc.sdf", "svg": "07 Molecules/_svg/5ac7b761bc.svg", "name": "carbinolamine (2-(methylamino)propan-2-ol)", "role": "intermediate", "dashed": [], "note": "07 Molecules/carbinolamine (2-(methylamino)propan-2-ol)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid catalyst)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium ion (acid catalyst)"}, {"sdf": "07 Molecules/sdf/6b9dde1790.sdf", "svg": "07 Molecules/_svg/6b9dde1790.svg", "name": "protonated carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated carbinolamine"}, {"sdf": "07 Molecules/sdf/1b1b9f6741.sdf", "svg": "07 Molecules/_svg/1b1b9f6741.svg", "name": "TS: C–OH2⁺ bond breaking", "role": "transition state", "dashed": [[1, 3]], "note": "07 Molecules/TS - C–OH2⁺ bond breaking"}, {"sdf": "07 Molecules/sdf/e6d03ff0b8.sdf", "svg": "07 Molecules/_svg/e6d03ff0b8.svg", "name": "iminium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/iminium ion"}, {"sdf": "07 Molecules/sdf/f3b00cfe9b.sdf", "svg": "07 Molecules/_svg/f3b00cfe9b.svg", "name": "N-methylpropan-2-imine", "role": "product", "dashed": [], "note": "07 Molecules/N-methylpropan-2-imine"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "product", "dashed": [], "note": "07 Molecules/water"}]}, {"id": "ch19-enamine-formation", "name": "Enamine formation from propanone and dimethylamine", "mols": [{"sdf": "07 Molecules/sdf/a2fe2176ee.sdf", "svg": "07 Molecules/_svg/a2fe2176ee.svg", "name": "propanone", "role": "reactant", "dashed": [], "note": "07 Molecules/propanone"}, {"sdf": "07 Molecules/sdf/8af840d1e6.sdf", "svg": "07 Molecules/_svg/8af840d1e6.svg", "name": "dimethylamine", "role": "reagent", "dashed": [], "note": "07 Molecules/dimethylamine"}, {"sdf": "07 Molecules/sdf/f7b4bd7bd5.sdf", "svg": "07 Molecules/_svg/f7b4bd7bd5.svg", "name": "zwitterionic tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/zwitterionic tetrahedral intermediate"}, {"sdf": "07 Molecules/sdf/85ec939668.sdf", "svg": "07 Molecules/_svg/85ec939668.svg", "name": "carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/carbinolamine"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid catalyst)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium ion (acid catalyst)"}, {"sdf": "07 Molecules/sdf/5714d71b66.sdf", "svg": "07 Molecules/_svg/5714d71b66.svg", "name": "protonated carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated carbinolamine"}, {"sdf": "07 Molecules/sdf/d17843a571.sdf", "svg": "07 Molecules/_svg/d17843a571.svg", "name": "TS: C–OH2⁺ bond breaking", "role": "transition state", "dashed": [[1, 3]], "note": "07 Molecules/TS - C–OH2⁺ bond breaking"}, {"sdf": "07 Molecules/sdf/f7a931819f.sdf", "svg": "07 Molecules/_svg/f7a931819f.svg", "name": "iminium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/iminium ion"}, {"sdf": "07 Molecules/sdf/4eef1be147.sdf", "svg": "07 Molecules/_svg/4eef1be147.svg", "name": "N,N-dimethylprop-1-en-2-amine (enamine)", "role": "product", "dashed": [], "note": "07 Molecules/N,N-dimethylprop-1-en-2-amine (enamine)"}]}, {"id": "ch19-wolff-kishner", "name": "Wolff–Kishner reduction of acetophenone (from the hydrazone)", "mols": [{"sdf": "07 Molecules/sdf/854a9b988f.sdf", "svg": "07 Molecules/_svg/854a9b988f.svg", "name": "acetophenone hydrazone", "role": "intermediate", "dashed": [], "note": "07 Molecules/acetophenone hydrazone"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion"}, {"sdf": "07 Molecules/sdf/787cfb5fb3.sdf", "svg": "07 Molecules/_svg/787cfb5fb3.svg", "name": "hydrazone anion (carbanion form)", "role": "intermediate", "dashed": [], "note": "07 Molecules/hydrazone anion (carbanion form)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water"}, {"sdf": "07 Molecules/sdf/93a9868878.sdf", "svg": "07 Molecules/_svg/93a9868878.svg", "name": "alkyldiazene", "role": "intermediate", "dashed": [], "note": "07 Molecules/alkyldiazene"}, {"sdf": "07 Molecules/sdf/3b08739b05.sdf", "svg": "07 Molecules/_svg/3b08739b05.svg", "name": "TS: N–H and C–N bonds breaking", "role": "transition state", "dashed": [[1, 8], [9, 10], [10, 11]], "note": "07 Molecules/TS - N–H and C–N bonds breaking"}, {"sdf": "07 Molecules/sdf/26b63439f6.sdf", "svg": "07 Molecules/_svg/26b63439f6.svg", "name": "1-phenylethyl carbanion", "role": "intermediate", "dashed": [], "note": "07 Molecules/1-phenylethyl carbanion"}, {"sdf": "07 Molecules/sdf/5a8607cf49.sdf", "svg": "07 Molecules/_svg/5a8607cf49.svg", "name": "ethylbenzene", "role": "product", "dashed": [], "note": "07 Molecules/ethylbenzene"}, {"sdf": "07 Molecules/sdf/de205a25a8.sdf", "svg": "07 Molecules/_svg/de205a25a8.svg", "name": "nitrogen", "role": "product", "dashed": [], "note": "07 Molecules/nitrogen"}]}, {"id": "ch19-acetal-formation", "name": "Acid-catalysed acetal formation from cyclohexanone and methanol", "mols": [{"sdf": "07 Molecules/sdf/acffc76e58.sdf", "svg": "07 Molecules/_svg/acffc76e58.svg", "name": "cyclohexanone", "role": "reactant", "dashed": [], "note": "07 Molecules/cyclohexanone"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "acid catalyst (modelled as H3O⁺)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium ion (acid catalyst)"}, {"sdf": "07 Molecules/sdf/aa8d1c8a89.sdf", "svg": "07 Molecules/_svg/aa8d1c8a89.svg", "name": "protonated cyclohexanone", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated cyclohexanone"}, {"sdf": "07 Molecules/sdf/550729bf89.sdf", "svg": "07 Molecules/_svg/550729bf89.svg", "name": "methanol", "role": "reagent", "dashed": [], "note": "07 Molecules/methanol"}, {"sdf": "07 Molecules/sdf/1b3754e6fb.sdf", "svg": "07 Molecules/_svg/1b3754e6fb.svg", "name": "protonated hemiacetal", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated hemiacetal"}, {"sdf": "07 Molecules/sdf/45bb3c7adf.sdf", "svg": "07 Molecules/_svg/45bb3c7adf.svg", "name": "hemiacetal (1-methoxycyclohexan-1-ol)", "role": "intermediate", "dashed": [], "note": "07 Molecules/hemiacetal (1-methoxycyclohexan-1-ol)"}, {"sdf": "07 Molecules/sdf/1dadfaf45b.sdf", "svg": "07 Molecules/_svg/1dadfaf45b.svg", "name": "protonated hemiacetal", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated hemiacetal"}, {"sdf": "07 Molecules/sdf/bd21df99d4.sdf", "svg": "07 Molecules/_svg/bd21df99d4.svg", "name": "TS: C–OH2⁺ bond breaking", "role": "transition state", "dashed": [[1, 0]], "note": "07 Molecules/TS - C–OH2⁺ bond breaking"}, {"sdf": "07 Molecules/sdf/f96c9da95c.sdf", "svg": "07 Molecules/_svg/f96c9da95c.svg", "name": "oxonium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/oxonium ion"}, {"sdf": "07 Molecules/sdf/0a0c3656d6.sdf", "svg": "07 Molecules/_svg/0a0c3656d6.svg", "name": "protonated acetal", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated acetal"}, {"sdf": "07 Molecules/sdf/88af3e1292.sdf", "svg": "07 Molecules/_svg/88af3e1292.svg", "name": "1,1-dimethoxycyclohexane (acetal)", "role": "product", "dashed": [], "note": "07 Molecules/1,1-dimethoxycyclohexane (acetal)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "product", "dashed": [], "note": "07 Molecules/water"}]}, {"id": "ch19-ylide-preparation", "name": "Preparation of a phosphorus ylide (methylenetriphenylphosphorane)", "mols": [{"sdf": "07 Molecules/sdf/02837811ac.sdf", "svg": "07 Molecules/_svg/02837811ac.svg", "name": "triphenylphosphine", "role": "reagent", "dashed": [], "note": "07 Molecules/triphenylphosphine"}, {"sdf": "07 Molecules/sdf/a5afdd832c.sdf", "svg": "07 Molecules/_svg/a5afdd832c.svg", "name": "bromomethane", "role": "reactant", "dashed": [], "note": "07 Molecules/bromomethane"}, {"sdf": "07 Molecules/sdf/09ce42ff84.sdf", "svg": "07 Molecules/_svg/09ce42ff84.svg", "name": "SN2 TS: P···C···Br", "role": "transition state", "dashed": [[6, 19], [19, 20]], "note": "07 Molecules/SN2 TS - P···C···Br"}, {"sdf": "07 Molecules/sdf/2019b0ec1c.sdf", "svg": "07 Molecules/_svg/2019b0ec1c.svg", "name": "methyltriphenylphosphonium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/methyltriphenylphosphonium ion"}, {"sdf": "07 Molecules/sdf/8241470607.sdf", "svg": "07 Molecules/_svg/8241470607.svg", "name": "butyl anion (from BuLi)", "role": "reagent", "dashed": [], "note": "07 Molecules/butyl anion (from BuLi)"}, {"sdf": "07 Molecules/sdf/d7b2aef2ba.sdf", "svg": "07 Molecules/_svg/d7b2aef2ba.svg", "name": "methylenetriphenylphosphorane (ylide)", "role": "product", "dashed": [], "note": "07 Molecules/methylenetriphenylphosphorane (ylide)"}, {"sdf": "07 Molecules/sdf/56900fb1d3.sdf", "svg": "07 Molecules/_svg/56900fb1d3.svg", "name": "butane", "role": "product", "dashed": [], "note": "07 Molecules/butane"}]}, {"id": "ch19-wittig", "name": "Wittig reaction of cyclohexanone with methylenetriphenylphosphorane", "mols": [{"sdf": "07 Molecules/sdf/acffc76e58.sdf", "svg": "07 Molecules/_svg/acffc76e58.svg", "name": "cyclohexanone", "role": "reactant", "dashed": [], "note": "07 Molecules/cyclohexanone"}, {"sdf": "07 Molecules/sdf/d7b2aef2ba.sdf", "svg": "07 Molecules/_svg/d7b2aef2ba.svg", "name": "methylenetriphenylphosphorane (ylide)", "role": "reagent", "dashed": [], "note": "07 Molecules/methylenetriphenylphosphorane (ylide)"}, {"sdf": "07 Molecules/sdf/c3155f35dd.sdf", "svg": "07 Molecules/_svg/c3155f35dd.svg", "name": "[2+2]-like TS forming C–C and O–P", "role": "transition state", "dashed": [[0, 6], [26, 7]], "note": "07 Molecules/[2+2]-like TS forming C–C and O–P"}, {"sdf": "07 Molecules/sdf/e10c4b515b.sdf", "svg": "07 Molecules/_svg/e10c4b515b.svg", "name": "oxaphosphetane", "role": "intermediate", "dashed": [], "note": "07 Molecules/oxaphosphetane"}, {"sdf": "07 Molecules/sdf/ebd3201dc2.sdf", "svg": "07 Molecules/_svg/ebd3201dc2.svg", "name": "TS: oxaphosphetane fragmentation", "role": "transition state", "dashed": [[0, 26], [6, 7]], "note": "07 Molecules/TS - oxaphosphetane fragmentation"}, {"sdf": "07 Molecules/sdf/5b18687b3a.sdf", "svg": "07 Molecules/_svg/5b18687b3a.svg", "name": "methylenecyclohexane", "role": "product", "dashed": [], "note": "07 Molecules/methylenecyclohexane"}, {"sdf": "07 Molecules/sdf/5c4f2c834a.sdf", "svg": "07 Molecules/_svg/5c4f2c834a.svg", "name": "triphenylphosphine oxide", "role": "product", "dashed": [], "note": "07 Molecules/triphenylphosphine oxide"}]}, {"id": "ch19-cannizzaro", "name": "Cannizzaro reaction of benzaldehyde", "mols": [{"sdf": "07 Molecules/sdf/da3341b60b.sdf", "svg": "07 Molecules/_svg/da3341b60b.svg", "name": "benzaldehyde", "role": "reactant", "dashed": [], "note": "07 Molecules/benzaldehyde"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion"}, {"sdf": "07 Molecules/sdf/71bd59a8e0.sdf", "svg": "07 Molecules/_svg/71bd59a8e0.svg", "name": "tetrahedral alkoxide intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral alkoxide intermediate"}, {"sdf": "07 Molecules/sdf/2f8e7396a0.sdf", "svg": "07 Molecules/_svg/2f8e7396a0.svg", "name": "TS: hydride transfer C···H···C", "role": "transition state", "dashed": [[6, 9], [9, 10]], "note": "07 Molecules/TS - hydride transfer C···H···C"}, {"sdf": "07 Molecules/sdf/aaba64840a.sdf", "svg": "07 Molecules/_svg/aaba64840a.svg", "name": "benzoic acid", "role": "intermediate", "dashed": [], "note": "07 Molecules/benzoic acid"}, {"sdf": "07 Molecules/sdf/a05a4eafe0.sdf", "svg": "07 Molecules/_svg/a05a4eafe0.svg", "name": "phenylmethoxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/phenylmethoxide"}, {"sdf": "07 Molecules/sdf/2e995b372a.sdf", "svg": "07 Molecules/_svg/2e995b372a.svg", "name": "benzoate ion", "role": "product", "dashed": [], "note": "07 Molecules/benzoate ion"}, {"sdf": "07 Molecules/sdf/24703bb682.sdf", "svg": "07 Molecules/_svg/24703bb682.svg", "name": "phenylmethanol (benzyl alcohol)", "role": "product", "dashed": [], "note": "07 Molecules/phenylmethanol (benzyl alcohol)"}]}, {"id": "ch19-nadh-reduction-pyruvate", "name": "Biological reduction of pyruvate to (S)-lactate by NADH", "mols": [{"sdf": "07 Molecules/sdf/6f99667765.sdf", "svg": "07 Molecules/_svg/6f99667765.svg", "name": "NADH (truncated model: 1-methyl-1,4-dihydronicotinamide)", "role": "reagent", "dashed": [], "note": "07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)"}, {"sdf": "07 Molecules/sdf/5e8e4752c6.sdf", "svg": "07 Molecules/_svg/5e8e4752c6.svg", "name": "pyruvate", "role": "reactant", "dashed": [], "note": "07 Molecules/pyruvate"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "H–A, enzyme acid (modelled as H3O⁺)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium ion (acid catalyst)"}, {"sdf": "07 Molecules/sdf/8d7858a98e.sdf", "svg": "07 Molecules/_svg/8d7858a98e.svg", "name": "TS: hydride transfer C4···H···C (truncated model)", "role": "transition state", "dashed": [[4, 5], [5, 6]], "note": "07 Molecules/TS - hydride transfer C4···H···C (truncated model)"}, {"sdf": "07 Molecules/sdf/c5fd0317ac.sdf", "svg": "07 Molecules/_svg/c5fd0317ac.svg", "name": "(S)-lactate", "role": "product", "dashed": [], "note": "07 Molecules/(S)-lactate"}, {"sdf": "07 Molecules/sdf/6151129c3c.sdf", "svg": "07 Molecules/_svg/6151129c3c.svg", "name": "NAD⁺ (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/NAD⁺ (truncated model)"}]}, {"id": "ch19-conjugate-addition-amine", "name": "Conjugate (1,4-) addition of methylamine to but-3-en-2-one", "mols": [{"sdf": "07 Molecules/sdf/db83e0d3d1.sdf", "svg": "07 Molecules/_svg/db83e0d3d1.svg", "name": "but-3-en-2-one", "role": "reactant", "dashed": [], "note": "07 Molecules/but-3-en-2-one"}, {"sdf": "07 Molecules/sdf/5065f3689a.sdf", "svg": "07 Molecules/_svg/5065f3689a.svg", "name": "methylamine", "role": "reagent", "dashed": [], "note": "07 Molecules/methylamine"}, {"sdf": "07 Molecules/sdf/2b768e6ffa.sdf", "svg": "07 Molecules/_svg/2b768e6ffa.svg", "name": "TS: N···Cβ bond forming", "role": "transition state", "dashed": [[2, 1]], "note": "07 Molecules/TS - N···Cβ bond forming"}, {"sdf": "07 Molecules/sdf/3e0f1ae0d9.sdf", "svg": "07 Molecules/_svg/3e0f1ae0d9.svg", "name": "enolate zwitterion", "role": "intermediate", "dashed": [], "note": "07 Molecules/enolate zwitterion"}, {"sdf": "07 Molecules/sdf/d893dd69e2.sdf", "svg": "07 Molecules/_svg/d893dd69e2.svg", "name": "protonated β-amino ketone", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated β-amino ketone"}, {"sdf": "07 Molecules/sdf/19bed058b2.sdf", "svg": "07 Molecules/_svg/19bed058b2.svg", "name": "4-(methylamino)butan-2-one", "role": "product", "dashed": [], "note": "07 Molecules/4-(methylamino)butan-2-one"}]}, {"id": "ch19-conjugate-addition-water", "name": "Base-catalysed conjugate addition of water to pent-3-en-2-one", "mols": [{"sdf": "07 Molecules/sdf/a6f0be60d9.sdf", "svg": "07 Molecules/_svg/a6f0be60d9.svg", "name": "pent-3-en-2-one", "role": "reactant", "dashed": [], "note": "07 Molecules/pent-3-en-2-one"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/hydroxide ion"}, {"sdf": "07 Molecules/sdf/84abc8889a.sdf", "svg": "07 Molecules/_svg/84abc8889a.svg", "name": "TS: HO···Cβ bond forming", "role": "transition state", "dashed": [[1, 2]], "note": "07 Molecules/TS - HO···Cβ bond forming"}, {"sdf": "07 Molecules/sdf/75a22586fc.sdf", "svg": "07 Molecules/_svg/75a22586fc.svg", "name": "enolate ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/enolate ion"}, {"sdf": "07 Molecules/sdf/59457c8f2e.sdf", "svg": "07 Molecules/_svg/59457c8f2e.svg", "name": "4-hydroxypentan-2-one (β-hydroxy ketone)", "role": "product", "dashed": [], "note": "07 Molecules/4-hydroxypentan-2-one (β-hydroxy ketone)"}]}, {"id": "ch19-cuprate-conjugate-addition", "name": "Conjugate addition of lithium dimethylcuprate to cyclohex-2-en-1-one", "mols": [{"sdf": "07 Molecules/sdf/a1181b2e79.sdf", "svg": "07 Molecules/_svg/a1181b2e79.svg", "name": "cyclohex-2-en-1-one", "role": "reactant", "dashed": [], "note": "07 Molecules/cyclohex-2-en-1-one"}, {"sdf": "07 Molecules/sdf/257720a972.sdf", "svg": "07 Molecules/_svg/257720a972.svg", "name": "dimethylcuprate ion (from (CH3)2CuLi)", "role": "reagent", "dashed": [], "note": "07 Molecules/dimethylcuprate ion (from (CH3)2CuLi)"}, {"sdf": "07 Molecules/sdf/b6dda62348.sdf", "svg": "07 Molecules/_svg/b6dda62348.svg", "name": "copper-containing intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/copper-containing intermediate"}, {"sdf": "07 Molecules/sdf/292a50686c.sdf", "svg": "07 Molecules/_svg/292a50686c.svg", "name": "enolate ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/enolate ion"}, {"sdf": "07 Molecules/sdf/4b78076e8c.sdf", "svg": "07 Molecules/_svg/4b78076e8c.svg", "name": "3-methylcyclohexan-1-one", "role": "product", "dashed": [], "note": "07 Molecules/3-methylcyclohexan-1-one"}]}, {"id": "ch19-mclafferty", "name": "McLafferty rearrangement of the 5-methylhexan-2-one molecular ion", "mols": [{"sdf": "07 Molecules/sdf/19b08d8170.sdf", "svg": "07 Molecules/_svg/19b08d8170.svg", "name": "molecular ion of 5-methylhexan-2-one (radical cation), m/z 114", "role": "reactant", "dashed": [], "note": "07 Molecules/molecular ion of 5-methylhexan-2-one (radical cation), m-z 114"}, {"sdf": "07 Molecules/sdf/89ca7aa6cf.sdf", "svg": "07 Molecules/_svg/89ca7aa6cf.svg", "name": "six-membered cyclic TS", "role": "transition state", "dashed": [[2, 3], [4, 3], [8, 7]], "note": "07 Molecules/six-membered cyclic TS"}, {"sdf": "07 Molecules/sdf/34b471248b.sdf", "svg": "07 Molecules/_svg/34b471248b.svg", "name": "enol radical cation, m/z 58", "role": "product", "dashed": [], "note": "07 Molecules/enol radical cation, m-z 58"}, {"sdf": "07 Molecules/sdf/62b5354df5.sdf", "svg": "07 Molecules/_svg/62b5354df5.svg", "name": "2-methylpropene (neutral, not detected)", "role": "product", "dashed": [], "note": "07 Molecules/2-methylpropene (neutral, not detected)"}]}, {"id": "ch19-alpha-cleavage", "name": "α Cleavage of the 5-methylhexan-2-one molecular ion", "mols": [{"sdf": "07 Molecules/sdf/19b08d8170.sdf", "svg": "07 Molecules/_svg/19b08d8170.svg", "name": "molecular ion (radical cation), m/z 114", "role": "reactant", "dashed": [], "note": "07 Molecules/molecular ion of 5-methylhexan-2-one (radical cation), m-z 114"}, {"sdf": "07 Molecules/sdf/3bd5967cfa.sdf", "svg": "07 Molecules/_svg/3bd5967cfa.svg", "name": "ethanoyl (acylium) cation, m/z 43", "role": "product", "dashed": [], "note": "07 Molecules/ethanoyl (acylium) cation, m-z 43"}, {"sdf": "07 Molecules/sdf/2027ce47d3.sdf", "svg": "07 Molecules/_svg/2027ce47d3.svg", "name": "3-methylbutyl radical (neutral, not detected)", "role": "product", "dashed": [], "note": "07 Molecules/3-methylbutyl radical (neutral, not detected)"}]}]})
```


## Base-catalysed hydration of ethanal

<div class="mx-meta"><b>nucleophilic addition</b> · H₂O, OH⁻ (catalyst) · aqueous NaOH (catalytic), room temperature; reversible · §19.5</div>
<div class="mx-eq">ethanal + H₂O ⇌ ethane-1,1-diol (gem diol / hydrate)</div>

Hydroxide ion, a much better nucleophile than water, adds to the carbonyl carbon to give a tetrahedral alkoxide ion; water then protonates the alkoxide and regenerates OH⁻. Every step is reversible.

> [!why] Key points
> Base makes the NUCLEOPHILE better (H₂O → OH⁻).
> Equilibrium: methanal ~99.9% hydrate, propanone ~0.1% hydrate – bulky, electron-donating alkyl groups favour the carbonyl form.
> Aldehyde oxidation to carboxylic acids goes through this hydrate, which is oxidised like an alcohol (Section 19.3).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch19-hydration-base"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Hydroxide adds to the carbonyl carbon
> ![[mech-ch19-hydration-base-s1-e3824efaca.svg]]
> > [!step] Electrons
> > A lone pair on OH⁻ forms a bond to the δ+ carbonyl carbon; the C=O π electrons move onto oxygen. Carbon rehybridises sp² → sp³ and a tetrahedral alkoxide ion forms.
>
> *3D:* [[07 Molecules/ethanal|ethanal]] · [[07 Molecules/hydroxide ion|hydroxide ion]] · [[07 Molecules/TS - HO⁻ approaching C (≈105° to C=O)|TS: HO⁻ approaching C (≈105° to C=O)]]
>
>
> ### Step 2: Water protonates the alkoxide
> ![[mech-ch19-hydration-base-s2-9210504488.svg]]
> > [!step] Electrons
> > The alkoxide oxygen takes H⁺ from water, giving the neutral gem diol and regenerating the hydroxide catalyst.
>
> *3D:* [[07 Molecules/tetrahedral alkoxide intermediate|tetrahedral alkoxide intermediate]] · [[07 Molecules/water|water]] · [[07 Molecules/ethane-1,1-diol (hydrate)|ethane-1,1-diol (hydrate)]] · [[07 Molecules/hydroxide ion|hydroxide ion (regenerated)]]


## Acid-catalysed hydration of propanone

<div class="mx-meta"><b>nucleophilic addition, acid–base</b> · H₂O, H₃O⁺ (catalyst) · dilute aqueous acid; reversible · §19.5</div>
<div class="mx-eq">propanone + H₂O ⇌ propane-2,2-diol</div>

Protonation of the carbonyl oxygen makes the carbonyl carbon far more electrophilic, so the weak nucleophile water can add; loss of H⁺ from the added water gives the gem diol and regenerates H₃O⁺.

> [!why] Key points
> Acid makes the ELECTROPHILE better (C=O → C=OH⁺).
> The same pattern (protonate O, add neutral nucleophile, lose H⁺) is used in hemiacetal, acetal and imine formation.
> With H2¹⁸O the label is incorporated into the carbonyl group because hydrate formation is reversible (Problem 19-8).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch19-hydration-acid"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Protonation of the carbonyl oxygen
> ![[mech-ch19-hydration-acid-s1-ee6f7c889f.svg]]
> > [!step] Electrons
> > A lone pair on the carbonyl O takes H⁺ from H3O⁺. The protonated carbonyl is a resonance hybrid with + charge on carbon – a much better electrophile.
>
> *3D:* [[07 Molecules/propanone|propanone]] · [[07 Molecules/oxonium ion (acid catalyst)|oxonium ion (acid catalyst)]]
>
>
> ### Step 2: Water adds to the activated carbonyl carbon
> ![[mech-ch19-hydration-acid-s2-8b4a89d2e7.svg]]
> > [!step] Electrons
> > A lone pair on water bonds to the carbonyl carbon; the C=O π electrons neutralise the positive oxygen. The added water now carries the + charge.
>
> *3D:* [[07 Molecules/protonated propanone|protonated propanone]] · [[07 Molecules/water|water]] · [[07 Molecules/TS - water adding to protonated C=O|TS: water adding to protonated C=O]]
>
>
> ### Step 3: Deprotonation gives the gem diol
> ![[mech-ch19-hydration-acid-s3-1c0ca7365e.svg]]
> > [!step] Electrons
> > Water removes H⁺ from the oxonium ion, giving the neutral hydrate and regenerating H3O⁺.
>
> *3D:* [[07 Molecules/protonated gem diol|protonated gem diol]] · [[07 Molecules/propane-2,2-diol (hydrate)|propane-2,2-diol (hydrate)]] · [[07 Molecules/oxonium ion (acid catalyst)|oxonium ion (regenerated)]]


## Cyanohydrin formation from benzaldehyde and HCN

<div class="mx-meta"><b>nucleophilic addition</b> · HCN, KCN or a little base (catalyst) · HCN with catalytic CN⁻ (e.g. KCN), ~pH 8–9, room temperature; reversible · §19.6</div>
<div class="mx-eq">benzaldehyde + HCN → 2-hydroxy-2-phenylethanenitrile (mandelonitrile)</div>

Cyanide ion adds to the carbonyl carbon to give a tetrahedral alkoxide, which takes H⁺ from HCN, giving the cyanohydrin and regenerating CN⁻. Base is needed because HCN itself is a poor nucleophile.

> [!why] Key points
> The planar C=O is attacked equally from both faces, so a racemic cyanohydrin forms from an aldehyde or unsymmetrical ketone.
> Unusual: one of the few H–Y additions where the equilibrium favours the adduct; hindered ketones (2,2,6-trimethylcyclohexanone) do not react well.
> The CN group can be reduced (LiAlH₄ → CH₂NH₂) or hydrolysed (H₃O⁺, heat → CO₂H).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch19-cyanohydrin"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Cyanide adds to the carbonyl carbon
> ![[mech-ch19-cyanohydrin-s1-1e2a30e85d.svg]]
> > [!step] Electrons
> > The lone pair on the carbon of CN⁻ bonds to the δ+ carbonyl carbon (forming a new C–C bond); the π electrons move onto oxygen, giving an alkoxide ion.
>
> *3D:* [[07 Molecules/benzaldehyde|benzaldehyde]] · [[07 Molecules/cyanide ion|cyanide ion]] · [[07 Molecules/TS - NC⁻ adding to C=O|TS: NC⁻ adding to C=O]]
>
>
> ### Step 2: Protonation by HCN regenerates cyanide
> ![[mech-ch19-cyanohydrin-s2-2a9065b061.svg]]
> > [!step] Electrons
> > The alkoxide takes H⁺ from a molecule of HCN, forming the neutral cyanohydrin and a fresh cyanide ion (catalytic cycle).
>
> *3D:* [[07 Molecules/alkoxide intermediate|alkoxide intermediate]] · [[07 Molecules/hydrogen cyanide|hydrogen cyanide]] · [[07 Molecules/2-hydroxy-2-phenylethanenitrile (mandelonitrile)|2-hydroxy-2-phenylethanenitrile (mandelonitrile)]]


## Reduction of propanone by NaBH4

<div class="mx-meta"><b>nucleophilic addition, reduction</b> · NaBH₄, then H₃O⁺ (or the alcohol solvent) · NaBH₄ in ethanol or methanol, room temperature; then aqueous acid work-up · §19.7</div>
<div class="mx-eq">propanone + 'H⁻' then H⁺ → propan-2-ol</div>

BH₄⁻ acts as a hydride (H⁻) donor: H⁻ adds to the carbonyl carbon to give an alkoxide, which is protonated in a separate step. The reaction is effectively irreversible because H⁻ is a very poor leaving group.

> [!why] Key points
> Aldehydes → primary alcohols; ketones → secondary alcohols.
> LiAlH₄ works the same way but is far more reactive (dry ether, separate aqueous work-up) and also reduces esters and acids.
> NaBH₄ does not reduce isolated C=C bonds.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch19-hydride-reduction"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Hydride transfer from BH4⁻ to the carbonyl carbon
> ![[mech-ch19-hydride-reduction-s1-b1b50a140f.svg]]
> > [!step] Electrons
> > The B–H bonding pair is delivered as hydride to the δ+ carbon; the C=O π electrons move onto oxygen, giving an alkoxide (in practice it binds to boron as an alkoxyborate).
>
> *3D:* [[07 Molecules/propanone|propanone]] · [[07 Molecules/tetrahydridoborate ion (from NaBH4)|tetrahydridoborate ion (from NaBH4)]] · [[07 Molecules/TS - B–H–C hydride transfer|TS: B–H–C hydride transfer]]
>
>
> ### Step 2: Protonation of the alkoxide
> ![[mech-ch19-hydride-reduction-s2-993b5345c3.svg]]
> > [!step] Electrons
> > Aqueous acid (or the alcohol solvent) protonates the alkoxide to give the secondary alcohol.
>
> *3D:* [[07 Molecules/propan-2-olate (alkoxide)|propan-2-olate (alkoxide)]] · [[07 Molecules/oxonium ion (acid catalyst)|oxonium ion (work-up)]] · [[07 Molecules/propan-2-ol|propan-2-ol]]


## Addition of methylmagnesium bromide to cyclohexanone

<div class="mx-meta"><b>nucleophilic addition, organometallic</b> · CH₃MgBr in dry ether, then H₃O⁺ · anhydrous ether or THF; then dilute aqueous acid work-up in a separate step · §19.7</div>
<div class="mx-eq">cyclohexanone + CH₃MgBr, then H₃O⁺ → 1-methylcyclohexan-1-ol</div>

Mg²⁺ coordinates to the carbonyl oxygen (Lewis-acid activation) and the carbanion-like methyl group adds to the carbonyl carbon, forming a new C–C bond and a magnesium alkoxide; aqueous acid then gives the tertiary alcohol. Irreversible because a carbanion cannot be expelled.

> [!why] Key points
> Methanal → 1° alcohol; other aldehydes → 2° alcohols; ketones → 3° alcohols.
> Water must be absent during step 1: it would protonate the Grignard reagent to an alkane.
> α,β-Unsaturated ketones: Grignard reagents give 1,2-addition, cuprates give 1,4-addition.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch19-grignard-addition"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Methyl adds to the Mg-complexed carbonyl
> ![[mech-ch19-grignard-addition-s1-ea45191ada.svg]]
> > [!step] Electrons
> > Mg²⁺ first complexes to the carbonyl O, making the carbon more electrophilic. The polar C–Mg bonding pair (C δ−) then attacks the carbonyl carbon and the π electrons move onto O, giving a magnesium alkoxide (shown as the free alkoxide + MgBr⁺).
>
> *3D:* [[07 Molecules/cyclohexanone|cyclohexanone]] · [[07 Molecules/methylmagnesium bromide|methylmagnesium bromide]] · [[07 Molecules/TS - CH3 transfer from Mg to C|TS: CH3 transfer from Mg to C]]
>
>
> ### Step 2: Acid work-up protonates the alkoxide
> ![[mech-ch19-grignard-addition-s2-4669de44c0.svg]]
> > [!step] Electrons
> > Dilute aqueous acid, added in a separate step, protonates the alkoxide to give the alcohol (and Mg²⁺ salts).
>
> *3D:* [[07 Molecules/1-methylcyclohexan-1-olate (as its Mg salt)|1-methylcyclohexan-1-olate (as its Mg salt)]] · [[07 Molecules/oxonium ion (acid catalyst)|oxonium ion (work-up)]] · [[07 Molecules/1-methylcyclohexan-1-ol|1-methylcyclohexan-1-ol]]


## Imine formation from propanone and methylamine

<div class="mx-meta"><b>nucleophilic addition, condensation</b> · CH₃NH₂ (primary amine), acid catalyst · weak acid, best at pH ≈ 4–5; water often removed; reversible · §19.8</div>
<div class="mx-eq">propanone + CH₃NH₂ ⇌ N-methylpropan-2-imine + H₂O</div>

The amine adds to C=O; proton transfer gives a neutral carbinolamine; acid protonates the OH so water can leave (E1-like) to give an iminium ion; loss of H⁺ from N gives the imine. The dehydration is rate-limiting.

> [!why] Key points
> Rate is greatest at pH 4–5: too acidic and the amine is all protonated (RNH₃⁺, not nucleophilic); too basic and the OH is not protonated for step 4.
> With NH₂OH the product is an oxime; with 2,4-dinitrophenylhydrazine, a 2,4-DNP (orange precipitate – test for C=O).
> Every step is reversible: excess aqueous acid hydrolyses imines back to the carbonyl compound + amine (Problem 19-11).
> In cells imines are 'Schiff bases', e.g. PLP + amino acids.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch19-imine-formation"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: Nucleophilic addition of the amine
> ![[mech-ch19-imine-formation-s1-a40cced4d9.svg]]
> > [!step] Electrons
> > The nitrogen lone pair bonds to the carbonyl carbon; the π electrons move onto O, giving a dipolar tetrahedral intermediate.
>
> *3D:* [[07 Molecules/propanone|propanone]] · [[07 Molecules/methylamine|methylamine]]
>
>
> ### Step 2: Proton transfer N → O gives the carbinolamine
> ![[mech-ch19-imine-formation-s2-e3f4cd9a4e.svg]]
> > [!step] Electrons
> > A proton moves from the positive nitrogen to the negative oxygen (in practice relayed through solvent), giving the neutral amino alcohol – the carbinolamine.
>
> *3D:* [[07 Molecules/zwitterionic tetrahedral intermediate|zwitterionic tetrahedral intermediate]]
>
>
> ### Step 3: Acid protonates the OH group
> ![[mech-ch19-imine-formation-s3-a9fd431672.svg]]
> > [!step] Electrons
> > The acid catalyst protonates the hydroxyl O, turning a poor leaving group (OH⁻) into a good one (H2O).
>
> *3D:* [[07 Molecules/carbinolamine (2-(methylamino)propan-2-ol)|carbinolamine (2-(methylamino)propan-2-ol)]] · [[07 Molecules/oxonium ion (acid catalyst)|oxonium ion (acid catalyst)]]
>
>
> ### Step 4: Loss of water gives the iminium ion (rate-limiting)
> ![[mech-ch19-imine-formation-s4-86600033a3.svg]]
> > [!step] Electrons
> > The nitrogen lone pair pushes in to form C=N while the C–O bond breaks and water leaves (E1-like), giving a resonance-stabilised iminium ion.
>
> *3D:* [[07 Molecules/protonated carbinolamine|protonated carbinolamine]] · [[07 Molecules/TS - C–OH2⁺ bond breaking|TS: C–OH2⁺ bond breaking]]
>
>
> ### Step 5: Deprotonation of N gives the imine
> ![[mech-ch19-imine-formation-s5-67f3ece18e.svg]]
> > [!step] Electrons
> > Water removes the N–H proton, giving the neutral imine and regenerating the acid catalyst.
>
> *3D:* [[07 Molecules/iminium ion|iminium ion]] · [[07 Molecules/N-methylpropan-2-imine|N-methylpropan-2-imine]] · [[07 Molecules/water|water]]


## Enamine formation from propanone and dimethylamine

<div class="mx-meta"><b>nucleophilic addition, condensation</b> · (CH₃)₂NH (secondary amine), acid catalyst · weak acid (pH ≈ 4–5), water removed; reversible · §19.8</div>
<div class="mx-eq">propanone + (CH₃)₂NH ⇌ N,N-dimethylprop-1-en-2-amine + H₂O</div>

Identical to imine formation up to the iminium ion. Because the iminium nitrogen of a secondary amine has no H to lose, a proton is lost from the α carbon instead, giving C=C–N (an enamine).

> [!why] Key points
> Primary amine → imine (C=N–R); secondary amine → enamine (C=C–NR₂).
> Same pH-rate profile as imine formation (maximum near pH 4.5).
> In the enamine the N lone pair sits in a p orbital parallel to the C=C p orbitals (conjugation), so the α carbon is nucleophilic (Chapter 23).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch19-enamine-formation"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: Nucleophilic addition of the secondary amine
> ![[mech-ch19-enamine-formation-s1-2bb8523f47.svg]]
> > [!step] Electrons
> > The N lone pair attacks the carbonyl carbon; the π electrons move onto O.
>
> *3D:* [[07 Molecules/propanone|propanone]] · [[07 Molecules/dimethylamine|dimethylamine]]
>
>
> ### Step 2: Proton transfer gives the carbinolamine
> ![[mech-ch19-enamine-formation-s2-a40058795a.svg]]
> > [!step] Electrons
> > The N–H proton is transferred to O (via solvent), giving a neutral carbinolamine.
>
> *3D:* [[07 Molecules/zwitterionic tetrahedral intermediate|zwitterionic tetrahedral intermediate]]
>
>
> ### Step 3: Protonation of the OH group
> ![[mech-ch19-enamine-formation-s3-ccb8deef53.svg]]
> > [!step] Electrons
> > The acid catalyst converts –OH into the good leaving group –OH2⁺.
>
> *3D:* [[07 Molecules/carbinolamine|carbinolamine]] · [[07 Molecules/oxonium ion (acid catalyst)|oxonium ion (acid catalyst)]]
>
>
> ### Step 4: Loss of water gives the iminium ion
> ![[mech-ch19-enamine-formation-s4-bcf0e9d997.svg]]
> > [!step] Electrons
> > The N lone pair forms C=N⁺ as water leaves (E1-like).
>
> *3D:* [[07 Molecules/protonated carbinolamine|protonated carbinolamine]] · [[07 Molecules/TS - C–OH2⁺ bond breaking|TS: C–OH2⁺ bond breaking]]
>
>
> ### Step 5: Loss of an α-hydrogen gives the enamine
> ![[mech-ch19-enamine-formation-s5-fd067803d0.svg]]
> > [!step] Electrons
> > No N–H is available, so water removes H⁺ from the neighbouring (α) carbon; the C–H electrons form the C=C bond and the C=N⁺ π electrons return to nitrogen.
>
> *3D:* [[07 Molecules/iminium ion|iminium ion]] · [[07 Molecules/N,N-dimethylprop-1-en-2-amine (enamine)|N,N-dimethylprop-1-en-2-amine (enamine)]]


## Wolff–Kishner reduction of acetophenone (from the hydrazone)

<div class="mx-meta"><b>reduction, acid–base, tautomerism</b> · H₂NNH₂ (hydrazine), KOH · hydrazine, KOH, heat (e.g. ~200 °C in a high-boiling solvent such as ethane-1,2-diol or DMSO) · §19.9</div>
<div class="mx-eq">acetophenone + H₂NNH₂, KOH → ethylbenzene + N₂ + H₂O</div>

The ketone first forms a hydrazone (as in imine formation). Base removes an N–H proton; the anion is reprotonated on carbon, moving the double bond to N=N. A second deprotonation expels N₂ to give a carbanion, which is protonated by water to give the alkane. Loss of very stable N₂ drives the reaction.

> [!why] Key points
> Net change: C=O → CH₂. Works for alkyl and aryl ketones and aldehydes under strongly basic conditions.
> Complementary to Clemmensen (Zn/Hg, HCl – acidic) and to H₂/Pd for aryl ketones only.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch19-wolff-kishner"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Deprotonation of the hydrazone N–H (carbanion resonance form)
> ![[mech-ch19-wolff-kishner-s1-88d7715793.svg]]
> > [!step] Electrons
> > Hydroxide removes a weakly acidic N–H proton. The hydrazone anion is allylic-like: drawing its resonance form puts the double bond between the nitrogens and the negative charge on carbon. (The hydrazone itself is formed from the ketone and H2NNH2 by the imine mechanism.)
>
> *3D:* [[07 Molecules/acetophenone hydrazone|acetophenone hydrazone]] · [[07 Molecules/hydroxide ion|hydroxide ion]]
>
>
> ### Step 2: Protonation on carbon
> ![[mech-ch19-wolff-kishner-s2-7c9a74b36c.svg]]
> > [!step] Electrons
> > Water protonates the carbon end of the anion, giving a neutral alkyldiazene (R–N=N–H): the double bond has migrated from C=N to N=N.
>
> *3D:* [[07 Molecules/hydrazone anion (carbanion form)|hydrazone anion (carbanion form)]] · [[07 Molecules/water|water]]
>
>
> ### Step 3: Second deprotonation and loss of N2
> ![[mech-ch19-wolff-kishner-s3-2062eb79d1.svg]]
> > [!step] Electrons
> > Hydroxide removes the remaining N–H proton and, at the same time, the C–N bond breaks: N2 gas leaves and an alkyl (here benzylic) carbanion forms. The great stability of N≡N drives this step.
>
> *3D:* [[07 Molecules/alkyldiazene|alkyldiazene]] · [[07 Molecules/hydroxide ion|hydroxide ion]] · [[07 Molecules/TS - N–H and C–N bonds breaking|TS: N–H and C–N bonds breaking]]
>
>
> ### Step 4: Protonation of the carbanion
> ![[mech-ch19-wolff-kishner-s4-ec0f83bbb6.svg]]
> > [!step] Electrons
> > Water protonates the carbanion, giving the alkane and regenerating hydroxide.
>
> *3D:* [[07 Molecules/1-phenylethyl carbanion|1-phenylethyl carbanion]] · [[07 Molecules/ethylbenzene|ethylbenzene]] · [[07 Molecules/nitrogen|nitrogen]]


## Acid-catalysed acetal formation from cyclohexanone and methanol

<div class="mx-meta"><b>nucleophilic addition, condensation</b> · CH₃OH (2 equivalents), HCl or TsOH (catalyst) · anhydrous acid catalyst; remove water (e.g. Dean–Stark distillation) to drive forward; excess aqueous acid reverses it · §19.10</div>
<div class="mx-eq">cyclohexanone + 2 CH₃OH ⇌ 1,1-dimethoxycyclohexane + H₂O</div>

Acid-catalysed addition of one alcohol gives a hemiacetal; protonation of its OH and E1-like loss of water gives a resonance-stabilised oxonium ion, which adds a second alcohol molecule. Loss of H⁺ gives the acetal. Every step is reversible.

> [!why] Key points
> Acetals are stable to base, hydride reagents, Grignard reagents and H₂/catalyst but are hydrolysed by aqueous acid – ideal protecting groups.
> With 1 equivalent of ethane-1,2-diol the same steps give a cyclic acetal (1,3-dioxolane); the second addition is intramolecular.
> Sugars (e.g. glucose) exist as cyclic hemiacetals formed by internal addition of an OH to the C=O.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch19-acetal-formation"})
```

> [!steps]- Curly arrows · 7 steps
> ### Step 1: Protonation of the carbonyl oxygen
> ![[mech-ch19-acetal-formation-s1-b12133ef4a.svg]]
> > [!step] Electrons
> > The acid catalyst protonates the carbonyl O, making the carbon strongly electrophilic.
>
> *3D:* [[07 Molecules/cyclohexanone|cyclohexanone]] · [[07 Molecules/oxonium ion (acid catalyst)|acid catalyst (modelled as H3O⁺)]]
>
>
> ### Step 2: First methanol adds
> ![[mech-ch19-acetal-formation-s2-2c3ef134be.svg]]
> > [!step] Electrons
> > A lone pair on methanol O bonds to the activated carbonyl carbon; the π electrons neutralise the oxygen.
>
> *3D:* [[07 Molecules/protonated cyclohexanone|protonated cyclohexanone]] · [[07 Molecules/methanol|methanol]]
>
>
> ### Step 3: Deprotonation gives the hemiacetal
> ![[mech-ch19-acetal-formation-s3-e4a03fa800.svg]]
> > [!step] Electrons
> > A base (methanol) removes H⁺ from the added oxygen, giving the neutral hemiacetal (an OH and an OR on the same carbon).
>
> *3D:* [[07 Molecules/protonated hemiacetal|protonated hemiacetal]]
>
>
> ### Step 4: Protonation of the hemiacetal OH
> ![[mech-ch19-acetal-formation-s4-b7961c54c9.svg]]
> > [!step] Electrons
> > The hydroxyl group is protonated, making it a good leaving group (H2O).
>
> *3D:* [[07 Molecules/hemiacetal (1-methoxycyclohexan-1-ol)|hemiacetal (1-methoxycyclohexan-1-ol)]]
>
>
> ### Step 5: Loss of water gives an oxonium ion
> ![[mech-ch19-acetal-formation-s5-e5a772f96c.svg]]
> > [!step] Electrons
> > A lone pair on the methoxy O pushes in to form C=O⁺ as water departs (E1-like), giving a resonance-stabilised oxonium (oxocarbenium) ion.
>
> *3D:* [[07 Molecules/protonated hemiacetal|protonated hemiacetal]] · [[07 Molecules/TS - C–OH2⁺ bond breaking|TS: C–OH2⁺ bond breaking]]
>
>
> ### Step 6: Second methanol adds
> ![[mech-ch19-acetal-formation-s6-643d96023e.svg]]
> > [!step] Electrons
> > Methanol attacks the electrophilic carbon of the oxonium ion.
>
> *3D:* [[07 Molecules/oxonium ion|oxonium ion]] · [[07 Molecules/methanol|methanol]]
>
>
> ### Step 7: Deprotonation gives the acetal
> ![[mech-ch19-acetal-formation-s7-aef861875c.svg]]
> > [!step] Electrons
> > Loss of H⁺ gives the neutral acetal and regenerates the acid catalyst.
>
> *3D:* [[07 Molecules/protonated acetal|protonated acetal]] · [[07 Molecules/1,1-dimethoxycyclohexane (acetal)|1,1-dimethoxycyclohexane (acetal)]] · [[07 Molecules/water|water]]


## Preparation of a phosphorus ylide (methylenetriphenylphosphorane)

<div class="mx-meta"><b>SN2, acid–base</b> · (C₆H₅)₃P, CH₃Br, butyllithium · 1. PPh₃ + CH₃Br (SN₂); 2. BuLi in THF · §19.11</div>
<div class="mx-eq">Ph₃P + CH₃Br → Ph₃P⁺CH₃ Br⁻; then BuLi → Ph₃P⁺–CH₂⁻ (Ph₃P=CH₂) + butane</div>

Triphenylphosphine is a good nucleophile and displaces bromide from a primary halide by SN2. The positive phosphorus makes the adjacent C–H weakly acidic, so a strong base (BuLi) removes it to give the neutral, dipolar ylide.

> [!why] Key points
> Use primary (and some secondary) halides – SN2 step.
> The ylide carbon is nucleophilic; the C–H acidity comes from the adjacent P⁺.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch19-ylide-preparation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: SN2 attack of triphenylphosphine on bromomethane
> ![[mech-ch19-ylide-preparation-s1-4ab29ddab7.svg]]
> > [!step] Electrons
> > The phosphorus lone pair attacks carbon from the side opposite Br; Br⁻ leaves in the same concerted step, giving methyltriphenylphosphonium bromide.
>
> *3D:* [[07 Molecules/triphenylphosphine|triphenylphosphine]] · [[07 Molecules/bromomethane|bromomethane]] · [[07 Molecules/SN2 TS - P···C···Br|SN2 TS: P···C···Br]]
>
>
> ### Step 2: Deprotonation by butyllithium gives the ylide
> ![[mech-ch19-ylide-preparation-s2-38ca4e3433.svg]]
> > [!step] Electrons
> > The butyl carbanion of BuLi removes a proton from the carbon next to P⁺; the C–H electrons stay on carbon, giving the ylide Ph3P⁺–CH2⁻ (resonance form Ph3P=CH2) and butane.
>
> *3D:* [[07 Molecules/methyltriphenylphosphonium ion|methyltriphenylphosphonium ion]] · [[07 Molecules/butyl anion (from BuLi)|butyl anion (from BuLi)]] · [[07 Molecules/methylenetriphenylphosphorane (ylide)|methylenetriphenylphosphorane (ylide)]] · [[07 Molecules/butane|butane]]


## Wittig reaction of cyclohexanone with methylenetriphenylphosphorane

<div class="mx-meta"><b>nucleophilic addition, pericyclic, elimination (other)</b> · (C₆H₅)₃P=CH₂, THF · THF, room temperature (ylide made in situ with BuLi) · §19.11</div>
<div class="mx-eq">cyclohexanone + Ph₃P=CH₂ → methylenecyclohexane + Ph₃P=O</div>

The nucleophilic ylide carbon adds to the carbonyl carbon while O bonds to P, forming a four-membered oxaphosphetane (either in one cycloaddition step or via a betaine). The oxaphosphetane collapses to the alkene and triphenylphosphine oxide; the very strong P=O bond drives the reaction.

> [!why] Key points
> The C=C forms exactly where the C=O was – no positional isomers (compare Grignard + dehydration, which gives a ~9:1 mixture with 1-methylcyclohexene).
> E/Z mixtures are possible; tetrasubstituted alkenes cannot be made (steric hindrance).
> Used industrially, e.g. BASF vitamin A synthesis.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch19-wittig"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Cycloaddition: ylide adds to C=O to form an oxaphosphetane
> ![[mech-ch19-wittig-s1-c986e3be87.svg]]
> > [!step] Electrons
> > The ylide carbanion attacks the carbonyl carbon and the carbonyl oxygen bonds to the positive phosphorus, giving a four-membered C–C–P–O ring. (Alternatively, addition first gives a dipolar betaine, which then closes.)
>
> *3D:* [[07 Molecules/cyclohexanone|cyclohexanone]] · [[07 Molecules/methylenetriphenylphosphorane (ylide)|methylenetriphenylphosphorane (ylide)]] · [[07 Molecules/[2+2]-like TS forming C–C and O–P|[2+2]-like TS forming C–C and O–P]]
>
>
> ### Step 2: Oxaphosphetane collapses to alkene + Ph3P=O
> ![[mech-ch19-wittig-s2-a40abbc7b7.svg]]
> > [!step] Electrons
> > In a cyclic (retro-[2+2]) process the C–P bond electrons become the new C=C π bond and the C–O bond electrons become the P=O π bond.
>
> *3D:* [[07 Molecules/oxaphosphetane|oxaphosphetane]] · [[07 Molecules/TS - oxaphosphetane fragmentation|TS: oxaphosphetane fragmentation]] · [[07 Molecules/methylenecyclohexane|methylenecyclohexane]] · [[07 Molecules/triphenylphosphine oxide|triphenylphosphine oxide]]


## Cannizzaro reaction of benzaldehyde

<div class="mx-meta"><b>nucleophilic addition, oxidation, reduction</b> · concentrated NaOH(aq) · heat with concentrated aqueous NaOH; aldehyde must have no α-hydrogen; then acidify to obtain the acid · §19.12</div>
<div class="mx-eq">2 benzaldehyde + OH⁻ → benzoate + phenylmethanol (benzyl alcohol)</div>

OH⁻ adds to one aldehyde to give a tetrahedral alkoxide. Its negative oxygen pushes back down, expelling hydride ion, which is transferred directly to a second aldehyde molecule. One aldehyde is oxidised (to the acid), the other reduced (to the alcohol) – a disproportionation.

> [!why] Key points
> One of the few cases where an aldehyde tetrahedral intermediate expels a 'leaving group' (H⁻).
> A laboratory model for biological NADH reductions, in which a nitrogen lone pair pushes out the hydride.
> Intramolecular version: o-phthalaldehyde → o-(hydroxymethyl)benzoic acid (Problem 19-18).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch19-cannizzaro"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Hydroxide adds to the first aldehyde
> ![[mech-ch19-cannizzaro-s1-9af9413373.svg]]
> > [!step] Electrons
> > Nucleophilic addition of OH⁻ gives a tetrahedral alkoxide intermediate.
>
> *3D:* [[07 Molecules/benzaldehyde|benzaldehyde]] · [[07 Molecules/hydroxide ion|hydroxide ion]]
>
>
> ### Step 2: Hydride transfer to a second aldehyde
> ![[mech-ch19-cannizzaro-s2-6d748aee48.svg]]
> > [!step] Electrons
> > The O⁻ lone pair re-forms C=O and the C–H bonding pair leaves as hydride, which adds directly to the carbonyl carbon of a second benzaldehyde (its π electrons move onto O). The first molecule is now benzoic acid; the second is a benzyl alkoxide.
>
> *3D:* [[07 Molecules/tetrahedral alkoxide intermediate|tetrahedral alkoxide intermediate]] · [[07 Molecules/benzaldehyde|benzaldehyde (second molecule)]] · [[07 Molecules/TS - hydride transfer C···H···C|TS: hydride transfer C···H···C]]
>
>
> ### Step 3: Proton transfer: acid → alkoxide
> ![[mech-ch19-cannizzaro-s3-c46cc67914.svg]]
> > [!step] Electrons
> > The strongly basic alkoxide removes the acidic carboxylic acid proton, giving benzoate and benzyl alcohol. Acidifying the mixture afterwards gives benzoic acid.
>
> *3D:* [[07 Molecules/benzoic acid|benzoic acid]] · [[07 Molecules/phenylmethoxide|phenylmethoxide]] · [[07 Molecules/benzoate ion|benzoate ion]] · [[07 Molecules/phenylmethanol (benzyl alcohol)|phenylmethanol (benzyl alcohol)]]


## Biological reduction of pyruvate to (S)-lactate by NADH

<div class="mx-meta"><b>biological / enzymatic, reduction, nucleophilic addition</b> · NADH, H–A (enzyme acid, modelled as H₃O⁺) · lactate dehydrogenase, aqueous, pH ≈ 7, 37 °C (anaerobic muscle metabolism) · §19.12</div>
<div class="mx-eq">pyruvate + NADH + H⁺ → (S)-lactate + NAD⁺</div>

The ring-nitrogen lone pair of NADH pushes electrons through the dihydropyridine ring and expels the C4 hydride (pro-R H), which adds to the Re face of the pyruvate ketone carbon; an acidic group in the enzyme protonates the carbonyl oxygen at the same time. NADH becomes aromatic NAD⁺.

> [!why] Key points
> Stereochemistry: the pro-R hydrogen of NADH is delivered to the Re face of pyruvate, giving (S)-lactate only (Problem 19-19).
> Compare the Cannizzaro reaction: there an O⁻ lone pair expels H⁻; in NADH it is an N lone pair.
> The reverse (NAD⁺ oxidising alcohols) runs the same steps backwards.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch19-nadh-reduction-pyruvate"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Hydride transfer from NADH with simultaneous protonation
> ![[mech-ch19-nadh-reduction-pyruvate-s1-c5c495dcfd.svg]]
> > [!step] Electrons
> > The N lone pair moves into the ring, the ring C=C electrons shift, and the C4–H bonding pair leaves as hydride, forming a bond to the ketone carbon of pyruvate. The C=O π electrons take H⁺ from the enzyme acid H–A. The nicotinamide ring becomes aromatic (driving force).
>
> *3D:* [[07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)|NADH (truncated model: 1-methyl-1,4-dihydronicotinamide)]] · [[07 Molecules/pyruvate|pyruvate]] · [[07 Molecules/oxonium ion (acid catalyst)|H–A, enzyme acid (modelled as H3O⁺)]] · [[07 Molecules/TS - hydride transfer C4···H···C (truncated model)|TS: hydride transfer C4···H···C (truncated model)]] · [[07 Molecules/(S)-lactate|(S)-lactate]] · [[07 Molecules/NAD⁺ (truncated model)|NAD⁺ (truncated model)]]


## Conjugate (1,4-) addition of methylamine to but-3-en-2-one

<div class="mx-meta"><b>conjugate addition</b> · CH₃NH₂ · room temperature, protic solvent; reversible, thermodynamic control · §19.13</div>
<div class="mx-eq">but-3-en-2-one + CH₃NH₂ → 4-(methylamino)butan-2-one</div>

Conjugation makes the β carbon electrophilic. The amine adds to the β carbon, pushing electrons onto oxygen to give an enolate; protonation on the α carbon and loss of the N–H proton give the saturated β-amino ketone. Under reversible conditions the more stable 1,4-product wins over the imine (1,2-product).

> [!why] Key points
> Numbering: O=1, C=2, Cα=3, Cβ=4 – the nucleophile and H add '1,4', then tautomerisation gives net addition across C=C.
> Water, HCN (Problem 19-21), thiols and cuprates add the same way.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch19-conjugate-addition-amine"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Amine adds to the β carbon
> ![[mech-ch19-conjugate-addition-amine-s1-34cc3b3cac.svg]]
> > [!step] Electrons
> > The N lone pair attacks the δ+ β carbon; the C=C π electrons move to form a C=C between the α and carbonyl carbons, and the C=O π electrons move onto oxygen, giving a resonance-stabilised enolate (here as a zwitterion).
>
> *3D:* [[07 Molecules/but-3-en-2-one|but-3-en-2-one]] · [[07 Molecules/methylamine|methylamine]] · [[07 Molecules/TS - N···Cβ bond forming|TS: N···Cβ bond forming]]
>
>
> ### Step 2: Protonation of the enolate on the α carbon
> ![[mech-ch19-conjugate-addition-amine-s2-06cf41f735.svg]]
> > [!step] Electrons
> > The enolate re-forms C=O and its C=C electrons take a proton at the α carbon (from solvent/acid), giving the saturated ketone.
>
> *3D:* [[07 Molecules/enolate zwitterion|enolate zwitterion]]
>
>
> ### Step 3: Loss of the N–H proton
> ![[mech-ch19-conjugate-addition-amine-s3-e0c1c8dcf9.svg]]
> > [!step] Electrons
> > Deprotonation of the ammonium nitrogen gives the neutral β-amino ketone.
>
> *3D:* [[07 Molecules/protonated β-amino ketone|protonated β-amino ketone]] · [[07 Molecules/4-(methylamino)butan-2-one|4-(methylamino)butan-2-one]]


## Base-catalysed conjugate addition of water to pent-3-en-2-one

<div class="mx-meta"><b>conjugate addition</b> · H₂O, OH⁻ (catalyst) · aqueous base; reversible – equilibrium usually favours the unsaturated ketone · §19.13</div>
<div class="mx-eq">pent-3-en-2-one + H₂O ⇌ 4-hydroxypentan-2-one</div>

Hydroxide adds to the β carbon to give an enolate ion, which is protonated on the α carbon by water. The net result is addition of H–OH across the C=C bond with the carbonyl unchanged. Biologically, aconitase adds water to cis-aconitate in the same 1,4 sense to give isocitrate.

> [!why] Key points
> The reverse reaction (loss of water from a β-hydroxy carbonyl via the enolate, E1cB) is the dehydration step of the aldol condensation (Chapter 23).
> Without the C=O group the C=C would not be activated and no addition would occur.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch19-conjugate-addition-water"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Hydroxide adds to the β carbon
> ![[mech-ch19-conjugate-addition-water-s1-928f70c96b.svg]]
> > [!step] Electrons
> > OH⁻ bonds to the β carbon; electrons are pushed through the conjugated system onto the carbonyl oxygen, giving an enolate ion.
>
> *3D:* [[07 Molecules/pent-3-en-2-one|pent-3-en-2-one]] · [[07 Molecules/hydroxide ion|hydroxide ion]] · [[07 Molecules/TS - HO···Cβ bond forming|TS: HO···Cβ bond forming]]
>
>
> ### Step 2: Water protonates the α carbon
> ![[mech-ch19-conjugate-addition-water-s2-3a2ba27a39.svg]]
> > [!step] Electrons
> > The enolate re-forms C=O and takes H⁺ from water at the α carbon, regenerating OH⁻.
>
> *3D:* [[07 Molecules/enolate ion|enolate ion]] · [[07 Molecules/4-hydroxypentan-2-one (β-hydroxy ketone)|4-hydroxypentan-2-one (β-hydroxy ketone)]]


## Conjugate addition of lithium dimethylcuprate to cyclohex-2-en-1-one

<div class="mx-meta"><b>conjugate addition, organometallic</b> · (CH₃)₂CuLi (Gilman reagent), then H₃O⁺ · ether or THF, low temperature (e.g. 0 °C or below); then aqueous acid work-up · §19.13</div>
<div class="mx-eq">cyclohex-2-en-1-one + (CH₃)₂CuLi, then H₃O⁺ → 3-methylcyclohexan-1-one</div>

The diorganocuprate anion adds to the β carbon to give a copper-containing enolate; a methyl group is transferred from copper to the β carbon and CH₃Cu is eliminated; protonation of the enolate on the α carbon gives the 3-substituted ketone.

> [!why] Key points
> Cuprates (R₂CuLi) give 1,4-addition; RMgX and RLi give 1,2-addition to the C=O.
> Works for 1°, 2°, 3° alkyl, aryl and alkenyl groups; alkynyl groups react poorly.
> R₂CuLi is made from 2 RLi + CuI; RLi from RX + 2 Li.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch19-cuprate-conjugate-addition"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Cuprate adds to the β carbon
> ![[mech-ch19-cuprate-conjugate-addition-s1-f692082158.svg]]
> > [!step] Electrons
> > Electrons from copper attack the electrophilic β carbon (conjugate addition); the π electrons are pushed onto oxygen, giving a Cu(III)-containing enolate.
>
> *3D:* [[07 Molecules/cyclohex-2-en-1-one|cyclohex-2-en-1-one]] · [[07 Molecules/dimethylcuprate ion (from (CH3)2CuLi)|dimethylcuprate ion (from (CH3)2CuLi)]]
>
>
> ### Step 2: Methyl transfer from copper; loss of CH3Cu
> ![[mech-ch19-cuprate-conjugate-addition-s2-0a45276ba2.svg]]
> > [!step] Electrons
> > A methyl group migrates from copper to the β carbon (reductive elimination) and neutral CH3Cu is released, leaving the lithium enolate.
>
> *3D:* [[07 Molecules/copper-containing intermediate|copper-containing intermediate]]
>
>
> ### Step 3: Protonation of the enolate on the α carbon
> ![[mech-ch19-cuprate-conjugate-addition-s3-0dfe2fdebc.svg]]
> > [!step] Electrons
> > Aqueous acid work-up protonates the α carbon of the enolate, giving the saturated ketone.
>
> *3D:* [[07 Molecules/enolate ion|enolate ion]] · [[07 Molecules/3-methylcyclohexan-1-one|3-methylcyclohexan-1-one]]


## McLafferty rearrangement of the 5-methylhexan-2-one molecular ion

<div class="mx-meta"><b>rearrangement, pericyclic</b> · electron impact (70 eV) in a mass spectrometer · gas phase, mass spectrometer · §19.14</div>
<div class="mx-eq">[CH₃COCH₂CH₂CH(CH₃)₂]•+ (m/z 114) → [CH₂=C(OH)CH₃]•+ (m/z 58) + (CH₃)₂C=CH₂</div>

In the radical cation, a γ-hydrogen is transferred to the carbonyl oxygen through a six-membered cyclic transition state; the α–β C–C bond breaks, releasing a neutral alkene and leaving the charge on the oxygen-containing (enol) fragment.

> [!why] Key points
> Needs a hydrogen on the γ carbon.
> The fragment m/z = 58 is typical of methyl ketones CH₃COCH₂–CHR–; even-mass fragment ions from an even-mass M⁺ show a rearrangement.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch19-mclafferty"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: γ-H transfer to O and α–β bond cleavage
> ![[mech-ch19-mclafferty-s1-cb4ad91117.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movements: the unpaired electron on O pairs with one electron of the γ C–H bond to make O–H; the other C–H electron and one from the α–β (C3–C4) bond form the new C=C of 2-methylpropene; the remaining C3 electron stays on carbon. Product: the enol radical cation (m/z 58), drawn here in its distonic form.
>
> *3D:* [[07 Molecules/molecular ion of 5-methylhexan-2-one (radical cation), m-z 114|molecular ion of 5-methylhexan-2-one (radical cation), m/z 114]] · [[07 Molecules/six-membered cyclic TS|six-membered cyclic TS]] · [[07 Molecules/enol radical cation, m-z 58|enol radical cation, m/z 58]] · [[07 Molecules/2-methylpropene (neutral, not detected)|2-methylpropene (neutral, not detected)]]


## α Cleavage of the 5-methylhexan-2-one molecular ion

<div class="mx-meta"><b>elimination (other)</b> · electron impact in a mass spectrometer · gas phase, mass spectrometer · §19.14</div>
<div class="mx-eq">[CH₃COCH₂CH₂CH(CH₃)₂]•+ → CH₃C≡O⁺ (m/z 43) + •CH₂CH₂CH(CH₃)₂</div>

The bond between the carbonyl carbon and an α carbon breaks homolytically; one electron pairs with the oxygen radical to give a resonance-stabilised acyl cation and the other leaves with a neutral alkyl radical. Cleavage occurs mainly on the more substituted side.

> [!why] Key points
> Acylium ions are stabilised by resonance R–C⁺=O ↔ R–C≡O⁺.
> For 5-methylhexan-2-one the base peak is m/z 43 (CH₃CO⁺).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch19-alpha-cleavage"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Homolysis of the C(=O)–Cα bond
> ![[mech-ch19-alpha-cleavage-s1-73beadc910.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movements: one electron of the C2–C3 bond goes with the alkyl fragment (radical), the other pairs with the unpaired electron on O to form a third C–O bond, giving the acylium ion CH3C≡O⁺ (m/z 43).
>
> *3D:* [[07 Molecules/molecular ion of 5-methylhexan-2-one (radical cation), m-z 114|molecular ion (radical cation), m/z 114]] · [[07 Molecules/ethanoyl (acylium) cation, m-z 43|ethanoyl (acylium) cation, m/z 43]] · [[07 Molecules/3-methylbutyl radical (neutral, not detected)|3-methylbutyl radical (neutral, not detected)]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
