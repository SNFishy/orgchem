---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 25
page: "mechanisms"
mechanisms: 14
tags: ["oc/ch25", "oc/mechanisms", "mech/acid-base", "mech/biological-enzymatic", "mech/condensation", "mech/elimination-other", "mech/hydrolysis", "mech/nucleophilic-acyl-substitution-addition-elimination", "mech/nucleophilic-addition", "mech/oxidation", "mech/pericyclic", "mech/reduction", "mech/sn1", "mech/sn2", "mech/tautomerism"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 25"]]})
```

> [!tabs]
> [[25 Source Notes|Source]] [[25 Simple Notes|Simple]] **Mechanisms** [[25 Flashcards|Flashcards]] [[25 Practice Questions|Questions]] [[25 Exam Paper|Paper]] [[25 Definitions|Defs]] [[25 Equations|Eqns]] [[24 Mechanisms|◀ 24]] [[26 Mechanisms|26 ▶]]

# 25 · Mechanisms

> [!lede]
> Every mechanism in chapter 25, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 25, strip: true})
```

> [!hero] 14 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (14)
> - [[#Cyclisation of D-glucose to β-D-glucopyranose (cyclic hemiacetal formation)|Cyclisation of D-glucose to β-D-glucopyranose (cyclic hemiacetal formation)]]
> - [[#Acid-catalysed mutarotation of α-D-glucopyranose to β-D-glucopyranose|Acid-catalysed mutarotation of α-D-glucopyranose to β-D-glucopyranose]]
> - [[#Fischer glycoside formation: D-glucose + methanol (HCl) → methyl D-glucopyranoside|Fischer glycoside formation: D-glucose + methanol (HCl) → methyl D-glucopyranoside]]
> - [[#Acid hydrolysis of a glycoside (methyl β-D-glucopyranoside)|Acid hydrolysis of a glycoside (methyl β-D-glucopyranoside)]]
> - [[#Esterification of a sugar –OH with ethanoic anhydride in pyridine|Esterification of a sugar –OH with ethanoic anhydride in pyridine]]
> - [[#Williamson-type methylation of a sugar –OH with iodomethane and silver oxide|Williamson-type methylation of a sugar –OH with iodomethane and silver oxide]]
> - [[#Koenigs–Knorr glycoside synthesis (neighbouring-group participation by the C2 acetate)|Koenigs–Knorr glycoside synthesis (neighbouring-group participation by the C2 acetate)]]
> - [[#Biological activation of glucose (ATP, UTP) and transfer to a protein: glycoprotein formation|Biological activation of glucose (ATP, UTP) and transfer to a protein: glycoprotein formation]]
> - [[#Reduction of D-glucose to D-glucitol (sorbitol) with NaBH4|Reduction of D-glucose to D-glucitol (sorbitol) with NaBH4]]
> - [[#Base-catalysed isomerisation of D-fructose to D-glucose and D-mannose via an enediol (why fructose is a reducing sugar)|Base-catalysed isomerisation of D-fructose to D-glucose and D-mannose via an enediol (why fructose is a reducing sugar)]]
> - [[#Kiliani–Fischer chain extension: D-arabinose → D-glucose + D-mannose|Kiliani–Fischer chain extension: D-arabinose → D-glucose + D-mannose]]
> - [[#Wohl degradation: D-galactose → D-lyxose|Wohl degradation: D-galactose → D-lyxose]]
> - [[#Glycal assembly: epoxidation of a glycal and ZnCl2-catalysed epoxide opening by an alcohol|Glycal assembly: epoxidation of a glycal and ZnCl2-catalysed epoxide opening by an alcohol]]
> - [[#Aldol reaction of N-acetylmannosamine with pyruvate: biosynthesis of N-acetylneuraminic acid|Aldol reaction of N-acetylmannosamine with pyruvate: biosynthesis of N-acetylneuraminic acid]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch25-glucose-cyclisation", "name": "Cyclisation of D-glucose to β-D-glucopyranose (cyclic hemiacetal formation)", "mols": [{"sdf": "07 Molecules/sdf/e6c1ab6c2b.sdf", "svg": "07 Molecules/_svg/e6c1ab6c2b.svg", "name": "D-glucose (open-chain aldehyde form, <0.1%)", "role": "reactant", "dashed": [], "note": "07 Molecules/D-glucose (open-chain aldehyde form, 0.1%)"}, {"sdf": "07 Molecules/sdf/26bf09c68f.sdf", "svg": "07 Molecules/_svg/26bf09c68f.svg", "name": "zwitterionic tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/zwitterionic tetrahedral intermediate (26bf)"}, {"sdf": "07 Molecules/sdf/9f2d06e160.sdf", "svg": "07 Molecules/_svg/9f2d06e160.svg", "name": "β-D-glucopyranose", "role": "product", "dashed": [], "note": "07 Molecules/β-D-glucopyranose"}, {"sdf": "07 Molecules/sdf/9d35153770.sdf", "svg": "07 Molecules/_svg/9d35153770.svg", "name": "α-D-glucopyranose (from attack on the other face)", "role": "product", "dashed": [], "note": "07 Molecules/α-D-glucopyranose (from attack on the other face)"}]}, {"id": "ch25-mutarotation", "name": "Acid-catalysed mutarotation of α-D-glucopyranose to β-D-glucopyranose", "mols": [{"sdf": "07 Molecules/sdf/9d35153770.sdf", "svg": "07 Molecules/_svg/9d35153770.svg", "name": "α-D-glucopyranose", "role": "reactant", "dashed": [], "note": "07 Molecules/α-D-glucopyranose (from attack on the other face)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid catalyst)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/469178b9d0.sdf", "svg": "07 Molecules/_svg/469178b9d0.svg", "name": "ring-protonated α-anomer", "role": "intermediate", "dashed": [], "note": "07 Molecules/ring-protonated α-anomer"}, {"sdf": "07 Molecules/sdf/9bcb833d6c.sdf", "svg": "07 Molecules/_svg/9bcb833d6c.svg", "name": "protonated open-chain D-glucose", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated open-chain D-glucose"}, {"sdf": "07 Molecules/sdf/14b0fc27cd.sdf", "svg": "07 Molecules/_svg/14b0fc27cd.svg", "name": "ring-protonated β-anomer", "role": "intermediate", "dashed": [], "note": "07 Molecules/ring-protonated β-anomer"}, {"sdf": "07 Molecules/sdf/9f2d06e160.sdf", "svg": "07 Molecules/_svg/9f2d06e160.svg", "name": "β-D-glucopyranose", "role": "product", "dashed": [], "note": "07 Molecules/β-D-glucopyranose"}]}, {"id": "ch25-glycoside-formation", "name": "Fischer glycoside formation: D-glucose + methanol (HCl) → methyl D-glucopyranoside", "mols": [{"sdf": "07 Molecules/sdf/9f2d06e160.sdf", "svg": "07 Molecules/_svg/9f2d06e160.svg", "name": "β-D-glucopyranose", "role": "reactant", "dashed": [], "note": "07 Molecules/β-D-glucopyranose"}, {"sdf": "07 Molecules/sdf/2c4fae7d59.sdf", "svg": "07 Molecules/_svg/2c4fae7d59.svg", "name": "protonated methanol (from HCl + CH3OH)", "role": "catalyst", "dashed": [], "note": "07 Molecules/protonated methanol (from HCl + CH3OH)"}, {"sdf": "07 Molecules/sdf/853ac2a1b2.sdf", "svg": "07 Molecules/_svg/853ac2a1b2.svg", "name": "protonated hemiacetal", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated hemiacetal (853a)"}, {"sdf": "07 Molecules/sdf/7d25597190.sdf", "svg": "07 Molecules/_svg/7d25597190.svg", "name": "glucopyranosyl oxocarbenium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/glucopyranosyl oxocarbenium ion"}, {"sdf": "07 Molecules/sdf/550729bf89.sdf", "svg": "07 Molecules/_svg/550729bf89.svg", "name": "methanol", "role": "reagent", "dashed": [], "note": "07 Molecules/methanol"}, {"sdf": "07 Molecules/sdf/b0e8919353.sdf", "svg": "07 Molecules/_svg/b0e8919353.svg", "name": "protonated glycoside (then methyl β-D-glucopyranoside)", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated glycoside (then methyl β-D-glucopyranoside)"}, {"sdf": "07 Molecules/sdf/887b5feebe.sdf", "svg": "07 Molecules/_svg/887b5feebe.svg", "name": "methyl α-D-glucopyranoside", "role": "product", "dashed": [], "note": "07 Molecules/methyl α-D-glucopyranoside"}]}, {"id": "ch25-glycoside-hydrolysis", "name": "Acid hydrolysis of a glycoside (methyl β-D-glucopyranoside)", "mols": [{"sdf": "07 Molecules/sdf/b0e8919353.sdf", "svg": "07 Molecules/_svg/b0e8919353.svg", "name": "methyl β-D-glucopyranoside", "role": "reactant", "dashed": [], "note": "07 Molecules/protonated glycoside (then methyl β-D-glucopyranoside)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/550729bf89.sdf", "svg": "07 Molecules/_svg/550729bf89.svg", "name": "methanol", "role": "product", "dashed": [], "note": "07 Molecules/methanol"}, {"sdf": "07 Molecules/sdf/7d25597190.sdf", "svg": "07 Molecules/_svg/7d25597190.svg", "name": "oxocarbenium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/glucopyranosyl oxocarbenium ion"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/9f2d06e160.sdf", "svg": "07 Molecules/_svg/9f2d06e160.svg", "name": "β-D-glucopyranose (equilibrates with α)", "role": "product", "dashed": [], "note": "07 Molecules/β-D-glucopyranose"}]}, {"id": "ch25-acetylation", "name": "Esterification of a sugar –OH with ethanoic anhydride in pyridine", "mols": [{"sdf": "07 Molecules/sdf/9f2d06e160.sdf", "svg": "07 Molecules/_svg/9f2d06e160.svg", "name": "β-D-glucopyranose", "role": "reactant", "dashed": [], "note": "07 Molecules/β-D-glucopyranose"}, {"sdf": "07 Molecules/sdf/8eb4d65807.sdf", "svg": "07 Molecules/_svg/8eb4d65807.svg", "name": "ethanoic anhydride", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoic anhydride"}, {"sdf": "07 Molecules/sdf/3e856337b1.sdf", "svg": "07 Molecules/_svg/3e856337b1.svg", "name": "tetrahedral intermediate (sugar chain abbreviated to CH3)", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (sugar chain abbreviated to CH3)"}, {"sdf": "07 Molecules/sdf/6e858b26e5.sdf", "svg": "07 Molecules/_svg/6e858b26e5.svg", "name": "pyridine", "role": "reagent", "dashed": [], "note": "07 Molecules/pyridine"}, {"sdf": "07 Molecules/sdf/bfe12933de.sdf", "svg": "07 Molecules/_svg/bfe12933de.svg", "name": "β-D-glucopyranose pentaacetate", "role": "product", "dashed": [], "note": "07 Molecules/β-D-glucopyranose pentaacetate"}]}, {"id": "ch25-methylation-ag2o", "name": "Williamson-type methylation of a sugar –OH with iodomethane and silver oxide", "mols": [{"sdf": "07 Molecules/sdf/9d35153770.sdf", "svg": "07 Molecules/_svg/9d35153770.svg", "name": "α-D-glucopyranose", "role": "reactant", "dashed": [], "note": "07 Molecules/α-D-glucopyranose (from attack on the other face)"}, {"sdf": "07 Molecules/sdf/13844228ea.sdf", "svg": "07 Molecules/_svg/13844228ea.svg", "name": "iodomethane", "role": "reagent", "dashed": [], "note": "07 Molecules/iodomethane"}, {"sdf": "07 Molecules/sdf/93cdc40517.sdf", "svg": "07 Molecules/_svg/93cdc40517.svg", "name": "silver(I) ion from Ag2O", "role": "reagent", "dashed": [], "note": "07 Molecules/silver(I) ion (from AgBF₄)"}, {"sdf": "07 Molecules/sdf/99a214631b.sdf", "svg": "07 Molecules/_svg/99a214631b.svg", "name": "SN2 transition state (O···CH3···I)", "role": "transition state", "dashed": [[1, 4], [4, 5]], "note": "07 Molecules/SN2 transition state (O···CH3···I)"}, {"sdf": "07 Molecules/sdf/9d97f8cc37.sdf", "svg": "07 Molecules/_svg/9d97f8cc37.svg", "name": "α-D-glucopyranose pentamethyl ether", "role": "product", "dashed": [], "note": "07 Molecules/α-D-glucopyranose pentamethyl ether"}, {"sdf": "07 Molecules/sdf/8ff91b8f7a.sdf", "svg": "07 Molecules/_svg/8ff91b8f7a.svg", "name": "silver iodide (precipitate)", "role": "product", "dashed": [], "note": "07 Molecules/silver iodide (precipitate)"}]}, {"id": "ch25-koenigs-knorr", "name": "Koenigs–Knorr glycoside synthesis (neighbouring-group participation by the C2 acetate)", "mols": [{"sdf": "07 Molecules/sdf/ff6dbb5841.sdf", "svg": "07 Molecules/_svg/ff6dbb5841.svg", "name": "tetraacetyl-α-D-glucopyranosyl bromide", "role": "reactant", "dashed": [], "note": "07 Molecules/tetraacetyl-α-D-glucopyranosyl bromide"}, {"sdf": "07 Molecules/sdf/496084dce7.sdf", "svg": "07 Molecules/_svg/496084dce7.svg", "name": "oxocarbenium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/oxocarbenium ion"}, {"sdf": "07 Molecules/sdf/9d1424314b.sdf", "svg": "07 Molecules/_svg/9d1424314b.svg", "name": "bicyclic acetoxonium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/bicyclic acetoxonium ion"}, {"sdf": "07 Molecules/sdf/660dd71bab.sdf", "svg": "07 Molecules/_svg/660dd71bab.svg", "name": "4-methoxyphenoxide", "role": "reagent", "dashed": [], "note": "07 Molecules/4-methoxyphenoxide"}, {"sdf": "07 Molecules/sdf/46d2ce10d6.sdf", "svg": "07 Molecules/_svg/46d2ce10d6.svg", "name": "SN2 transition state at C1", "role": "transition state", "dashed": [[8, 7], [7, 17]], "note": "07 Molecules/SN2 transition state at C1"}, {"sdf": "07 Molecules/sdf/28a2e22e6f.sdf", "svg": "07 Molecules/_svg/28a2e22e6f.svg", "name": "4-methoxyphenyl tetraacetyl-β-D-glucopyranoside (methylarbutin tetraacetate)", "role": "product", "dashed": [], "note": "07 Molecules/4-methoxyphenyl tetraacetyl-β-D-glucopyranoside (methylarbutin tetraac"}]}, {"id": "ch25-udp-glucose-glycoprotein", "name": "Biological activation of glucose (ATP, UTP) and transfer to a protein: glycoprotein formation", "mols": [{"sdf": "07 Molecules/sdf/35fe4b493c.sdf", "svg": "07 Molecules/_svg/35fe4b493c.svg", "name": "D-glucopyranose anomeric alkoxide", "role": "reactant", "dashed": [], "note": "07 Molecules/D-glucopyranose anomeric alkoxide"}, {"sdf": "07 Molecules/sdf/44b513fac4.sdf", "svg": "07 Molecules/_svg/44b513fac4.svg", "name": "ATP (truncated model, CH3 = adenosine)", "role": "reagent", "dashed": [], "note": "07 Molecules/ATP (truncated model - adenosine = CH3)"}, {"sdf": "07 Molecules/sdf/66062c271f.sdf", "svg": "07 Molecules/_svg/66062c271f.svg", "name": "trigonal-bipyramidal TS at phosphorus", "role": "transition state", "dashed": [[5, 6], [6, 10]], "note": "07 Molecules/trigonal-bipyramidal TS at phosphorus (6606)"}, {"sdf": "07 Molecules/sdf/83595722fa.sdf", "svg": "07 Molecules/_svg/83595722fa.svg", "name": "α-D-glucosyl 1-phosphate", "role": "intermediate", "dashed": [], "note": "07 Molecules/α-D-glucosyl 1-phosphate"}, {"sdf": "07 Molecules/sdf/4b3f740ae6.sdf", "svg": "07 Molecules/_svg/4b3f740ae6.svg", "name": "UDP-glucose (truncated model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/UDP-glucose (truncated model)"}, {"sdf": "07 Molecules/sdf/550729bf89.sdf", "svg": "07 Molecules/_svg/550729bf89.svg", "name": "serine side chain of the protein (truncated to CH3OH)", "role": "reagent", "dashed": [], "note": "07 Molecules/methanol"}, {"sdf": "07 Molecules/sdf/ffb702209a.sdf", "svg": "07 Molecules/_svg/ffb702209a.svg", "name": "SN2 TS at the anomeric carbon", "role": "transition state", "dashed": [[5, 4], [4, 7]], "note": "07 Molecules/SN2 TS at the anomeric carbon"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "enzyme carboxylate base (Asp/Glu, truncated)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/b0e8919353.sdf", "svg": "07 Molecules/_svg/b0e8919353.svg", "name": "glycoprotein (β-glucosyl–O–serine, truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/protonated glycoside (then methyl β-D-glucopyranoside)"}]}, {"id": "ch25-alditol-reduction", "name": "Reduction of D-glucose to D-glucitol (sorbitol) with NaBH4", "mols": [{"sdf": "07 Molecules/sdf/e6c1ab6c2b.sdf", "svg": "07 Molecules/_svg/e6c1ab6c2b.svg", "name": "D-glucose (open-chain form)", "role": "reactant", "dashed": [], "note": "07 Molecules/D-glucose (open-chain aldehyde form, 0.1%)"}, {"sdf": "07 Molecules/sdf/cb604580a5.sdf", "svg": "07 Molecules/_svg/cb604580a5.svg", "name": "tetrahydridoborate(III) ion", "role": "reagent", "dashed": [], "note": "07 Molecules/tetrahydridoborate ion (from NaBH4)"}, {"sdf": "07 Molecules/sdf/0978753076.sdf", "svg": "07 Molecules/_svg/0978753076.svg", "name": "alkoxide intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/alkoxide intermediate (0978)"}, {"sdf": "07 Molecules/sdf/6a9d9ef699.sdf", "svg": "07 Molecules/_svg/6a9d9ef699.svg", "name": "D-glucitol (D-sorbitol)", "role": "product", "dashed": [], "note": "07 Molecules/D-glucitol (D-sorbitol)"}]}, {"id": "ch25-fructose-enediol", "name": "Base-catalysed isomerisation of D-fructose to D-glucose and D-mannose via an enediol (why fructose is a reducing sugar)", "mols": [{"sdf": "07 Molecules/sdf/e19164b7ab.sdf", "svg": "07 Molecules/_svg/e19164b7ab.svg", "name": "D-fructose (open-chain)", "role": "reactant", "dashed": [], "note": "07 Molecules/D-fructose (open-chain)"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/d051cbbb39.sdf", "svg": "07 Molecules/_svg/d051cbbb39.svg", "name": "enolate ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/enolate ion (d051)"}, {"sdf": "07 Molecules/sdf/62b03ca9a9.sdf", "svg": "07 Molecules/_svg/62b03ca9a9.svg", "name": "enediol", "role": "intermediate", "dashed": [], "note": "07 Molecules/enediol (62b0)"}, {"sdf": "07 Molecules/sdf/e6c1ab6c2b.sdf", "svg": "07 Molecules/_svg/e6c1ab6c2b.svg", "name": "D-glucose", "role": "product", "dashed": [], "note": "07 Molecules/D-glucose (open-chain aldehyde form, 0.1%)"}, {"sdf": "07 Molecules/sdf/81f8f83006.sdf", "svg": "07 Molecules/_svg/81f8f83006.svg", "name": "D-mannose (C2 epimer)", "role": "product", "dashed": [], "note": "07 Molecules/D-mannose (C2 epimer)"}]}, {"id": "ch25-kiliani-fischer", "name": "Kiliani–Fischer chain extension: D-arabinose → D-glucose + D-mannose", "mols": [{"sdf": "07 Molecules/sdf/ee23ed09b8.sdf", "svg": "07 Molecules/_svg/ee23ed09b8.svg", "name": "D-arabinose (open-chain)", "role": "reactant", "dashed": [], "note": "07 Molecules/D-arabinose (open-chain)"}, {"sdf": "07 Molecules/sdf/838cefda6b.sdf", "svg": "07 Molecules/_svg/838cefda6b.svg", "name": "cyanide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/cyanide ion"}, {"sdf": "07 Molecules/sdf/a40c6f1646.sdf", "svg": "07 Molecules/_svg/a40c6f1646.svg", "name": "alkoxide intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/alkoxide intermediate (a40c)"}, {"sdf": "07 Molecules/sdf/b21508bf51.sdf", "svg": "07 Molecules/_svg/b21508bf51.svg", "name": "hydrogen cyanide", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen cyanide"}, {"sdf": "07 Molecules/sdf/f4d25c0205.sdf", "svg": "07 Molecules/_svg/f4d25c0205.svg", "name": "cyanohydrin (two epimers)", "role": "intermediate", "dashed": [], "note": "07 Molecules/cyanohydrin (two epimers)"}, {"sdf": "07 Molecules/sdf/40b2891efb.sdf", "svg": "07 Molecules/_svg/40b2891efb.svg", "name": "hydrogen", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen"}, {"sdf": "07 Molecules/sdf/dd0280c373.sdf", "svg": "07 Molecules/_svg/dd0280c373.svg", "name": "imine", "role": "intermediate", "dashed": [], "note": "07 Molecules/imine (dd02)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "reagent", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/d130e59390.sdf", "svg": "07 Molecules/_svg/d130e59390.svg", "name": "iminium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/iminium ion (d130)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/c5d981c701.sdf", "svg": "07 Molecules/_svg/c5d981c701.svg", "name": "protonated carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated carbinolamine (c5d9)"}, {"sdf": "07 Molecules/sdf/ac31f1732d.sdf", "svg": "07 Molecules/_svg/ac31f1732d.svg", "name": "carbinolamine (N-protonated)", "role": "intermediate", "dashed": [], "note": "07 Molecules/carbinolamine (N-protonated)"}, {"sdf": "07 Molecules/sdf/e6c1ab6c2b.sdf", "svg": "07 Molecules/_svg/e6c1ab6c2b.svg", "name": "D-glucose", "role": "product", "dashed": [], "note": "07 Molecules/D-glucose (open-chain aldehyde form, 0.1%)"}, {"sdf": "07 Molecules/sdf/81f8f83006.sdf", "svg": "07 Molecules/_svg/81f8f83006.svg", "name": "D-mannose", "role": "product", "dashed": [], "note": "07 Molecules/D-mannose (C2 epimer)"}]}, {"id": "ch25-wohl-degradation", "name": "Wohl degradation: D-galactose → D-lyxose", "mols": [{"sdf": "07 Molecules/sdf/7c66fb0860.sdf", "svg": "07 Molecules/_svg/7c66fb0860.svg", "name": "D-galactose (open-chain)", "role": "reactant", "dashed": [], "note": "07 Molecules/D-galactose (open-chain)"}, {"sdf": "07 Molecules/sdf/a0509b7780.sdf", "svg": "07 Molecules/_svg/a0509b7780.svg", "name": "hydroxylamine", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxylamine"}, {"sdf": "07 Molecules/sdf/ea831beb77.sdf", "svg": "07 Molecules/_svg/ea831beb77.svg", "name": "zwitterionic adduct", "role": "intermediate", "dashed": [], "note": "07 Molecules/zwitterionic adduct (ea83)"}, {"sdf": "07 Molecules/sdf/b0b079c55d.sdf", "svg": "07 Molecules/_svg/b0b079c55d.svg", "name": "protonated carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated carbinolamine (b0b0)"}, {"sdf": "07 Molecules/sdf/6533185a7d.sdf", "svg": "07 Molecules/_svg/6533185a7d.svg", "name": "protonated oxime", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated oxime"}, {"sdf": "07 Molecules/sdf/787d248dc8.sdf", "svg": "07 Molecules/_svg/787d248dc8.svg", "name": "D-galactose oxime", "role": "intermediate", "dashed": [], "note": "07 Molecules/D-galactose oxime"}, {"sdf": "07 Molecules/sdf/8eb4d65807.sdf", "svg": "07 Molecules/_svg/8eb4d65807.svg", "name": "ethanoic anhydride", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoic anhydride"}, {"sdf": "07 Molecules/sdf/b0af03426b.sdf", "svg": "07 Molecules/_svg/b0af03426b.svg", "name": "O-acetyl oxime", "role": "intermediate", "dashed": [], "note": "07 Molecules/O-acetyl oxime"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate ion (base)", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/34134e7ee9.sdf", "svg": "07 Molecules/_svg/34134e7ee9.svg", "name": "E2-like TS for nitrile formation", "role": "transition state", "dashed": [[6, 7], [5, 6], [4, 3]], "note": "07 Molecules/E2-like TS for nitrile formation"}, {"sdf": "07 Molecules/sdf/62e4e4d95a.sdf", "svg": "07 Molecules/_svg/62e4e4d95a.svg", "name": "cyanohydrin (pentononitrile)", "role": "intermediate", "dashed": [], "note": "07 Molecules/cyanohydrin (pentononitrile)"}, {"sdf": "07 Molecules/sdf/0f51cbdb89.sdf", "svg": "07 Molecules/_svg/0f51cbdb89.svg", "name": "methoxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/methoxide ion"}, {"sdf": "07 Molecules/sdf/237fbd8fba.sdf", "svg": "07 Molecules/_svg/237fbd8fba.svg", "name": "D-lyxose", "role": "product", "dashed": [], "note": "07 Molecules/D-lyxose"}, {"sdf": "07 Molecules/sdf/838cefda6b.sdf", "svg": "07 Molecules/_svg/838cefda6b.svg", "name": "cyanide ion", "role": "product", "dashed": [], "note": "07 Molecules/cyanide ion"}]}, {"id": "ch25-glycal-assembly", "name": "Glycal assembly: epoxidation of a glycal and ZnCl2-catalysed epoxide opening by an alcohol", "mols": [{"sdf": "07 Molecules/sdf/bc67134e16.sdf", "svg": "07 Molecules/_svg/bc67134e16.svg", "name": "D-glucal (protecting groups omitted – truncated model)", "role": "reactant", "dashed": [], "note": "07 Molecules/D-glucal (protecting groups omitted – truncated model)"}, {"sdf": "07 Molecules/sdf/8d065f7ed0.sdf", "svg": "07 Molecules/_svg/8d065f7ed0.svg", "name": "dimethyldioxirane", "role": "reagent", "dashed": [], "note": "07 Molecules/dimethyldioxirane"}, {"sdf": "07 Molecules/sdf/d08b59ea11.sdf", "svg": "07 Molecules/_svg/d08b59ea11.svg", "name": "epoxidation TS (spiro)", "role": "transition state", "dashed": [[4, 10], [5, 10]], "note": "07 Molecules/epoxidation TS (spiro)"}, {"sdf": "07 Molecules/sdf/e3b3cbbc83.sdf", "svg": "07 Molecules/_svg/e3b3cbbc83.svg", "name": "1,2-anhydro-α-D-glucopyranose (glycal epoxide)", "role": "intermediate", "dashed": [], "note": "07 Molecules/1,2-anhydro-α-D-glucopyranose (glycal epoxide)"}, {"sdf": "07 Molecules/sdf/77739e373c.sdf", "svg": "07 Molecules/_svg/77739e373c.svg", "name": "zinc chloride (Lewis acid)", "role": "catalyst", "dashed": [], "note": "07 Molecules/zinc chloride (Lewis acid)"}, {"sdf": "07 Molecules/sdf/550729bf89.sdf", "svg": "07 Molecules/_svg/550729bf89.svg", "name": "alcohol: 6-OH of a second glycal (truncated to methanol)", "role": "reagent", "dashed": [], "note": "07 Molecules/methanol"}, {"sdf": "07 Molecules/sdf/d1d83bdeba.sdf", "svg": "07 Molecules/_svg/d1d83bdeba.svg", "name": "SN2 TS for epoxide opening", "role": "transition state", "dashed": [[5, 4], [4, 7]], "note": "07 Molecules/SN2 TS for epoxide opening"}, {"sdf": "07 Molecules/sdf/b0e8919353.sdf", "svg": "07 Molecules/_svg/b0e8919353.svg", "name": "β-glycoside with free 2-OH (methyl β-D-glucopyranoside in this model)", "role": "product", "dashed": [], "note": "07 Molecules/protonated glycoside (then methyl β-D-glucopyranoside)"}]}, {"id": "ch25-neuraminic-aldol", "name": "Aldol reaction of N-acetylmannosamine with pyruvate: biosynthesis of N-acetylneuraminic acid", "mols": [{"sdf": "07 Molecules/sdf/5e8e4752c6.sdf", "svg": "07 Molecules/_svg/5e8e4752c6.svg", "name": "pyruvate", "role": "reactant", "dashed": [], "note": "07 Molecules/pyruvate"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "base (enzyme, simplified)", "role": "catalyst", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/19bc25892a.sdf", "svg": "07 Molecules/_svg/19bc25892a.svg", "name": "pyruvate enolate", "role": "intermediate", "dashed": [], "note": "07 Molecules/pyruvate enolate"}, {"sdf": "07 Molecules/sdf/009dde2868.sdf", "svg": "07 Molecules/_svg/009dde2868.svg", "name": "N-acetyl-D-mannosamine (open-chain)", "role": "reactant", "dashed": [], "note": "07 Molecules/N-acetyl-D-mannosamine (open-chain)"}, {"sdf": "07 Molecules/sdf/4ead6e9734.sdf", "svg": "07 Molecules/_svg/4ead6e9734.svg", "name": "N-acetylneuraminate (open-chain form)", "role": "product", "dashed": [], "note": "07 Molecules/N-acetylneuraminate (open-chain form)"}]}]})
```


## Cyclisation of D-glucose to β-D-glucopyranose (cyclic hemiacetal formation)

<div class="mx-meta"><b>nucleophilic addition</b> · water (solvent); traces of acid or base catalyse it · aqueous solution, room temperature; reversible · §25.5</div>
<div class="mx-eq">open-chain D-glucose ⇌ β-D-glucopyranose (63%) + α-D-glucopyranose (37%)</div>

The C5 –OH adds intramolecularly to the C1 aldehyde, exactly like an alcohol adding to an aldehyde to give a hemiacetal. Attack on one face of the planar C=O gives the β anomer, on the other face the α anomer; a six-membered ring is strain-free so the cyclic forms dominate (>99%).

> [!why] Key points
> Same mechanism as hemiacetal formation in Section 19.10, but intramolecular.
> An –OH on the right of the Fischer projection ends up on the bottom face of the ring; the –CH₂OH of a D sugar is on top.
> β-D-glucopyranose has every substituent equatorial, so it is the major anomer (63 : 37).
> Fructose cyclises the same way using the C5–OH (furanose) or C6–OH (pyranose) onto the C2 ketone.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch25-glucose-cyclisation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: C5 oxygen attacks the C1 carbonyl carbon
> ![[mech-ch25-glucose-cyclisation-s1-36d846546e.svg]]
> > [!step] Electrons
> > A lone pair on the C5 hydroxyl oxygen forms a bond to the δ+ carbonyl carbon (C1); the C=O π electrons move onto O1. Attack from this face puts the new C1–O bond equatorial (β).
>
> *3D:* [[07 Molecules/D-glucose (open-chain aldehyde form, 0.1%)|D-glucose (open-chain aldehyde form, <0.1%)]]
>
>
> ### Step 2: Proton transfer gives the neutral hemiacetal
> ![[mech-ch25-glucose-cyclisation-s2-babd5fb76f.svg]]
> > [!step] Electrons
> > The proton moves from the positively charged ring oxygen to the alkoxide oxygen (in practice via solvent water), giving the neutral cyclic hemiacetal. C1 is now the anomeric centre.
>
> *3D:* [[07 Molecules/zwitterionic tetrahedral intermediate (26bf)|zwitterionic tetrahedral intermediate]] · [[07 Molecules/β-D-glucopyranose|β-D-glucopyranose]] · [[07 Molecules/α-D-glucopyranose (from attack on the other face)|α-D-glucopyranose (from attack on the other face)]]


## Acid-catalysed mutarotation of α-D-glucopyranose to β-D-glucopyranose

<div class="mx-meta"><b>nucleophilic addition, acid–base</b> · H₃O⁺ (catalyst) – base also catalyses · aqueous solution; slow at pH 7, faster with acid or base · §25.5</div>
<div class="mx-eq">α-D-glucopyranose ([α]D +112.2) ⇌ open chain ⇌ β-D-glucopyranose ([α]D +18.7); equilibrium mixture [α]D +52.6</div>

The ring opens to the open-chain aldehyde and recloses on the other face of the C=O. Repeating this many times converts either pure anomer into the same 37 : 63 α : β mixture, so the optical rotation drifts to +52.6.

> [!why] Key points
> Every step is reversible, so the same path converts β back to α.
> Base-catalysed mutarotation: HO⁻ removes the anomeric O–H proton and the alkoxide pushes out the ring O (retro-hemiacetal).
> Glycosides cannot mutarotate: their anomeric O is an ether-type O–R that is not lost without acid.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch25-mutarotation"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Protonation of the ring oxygen
> ![[mech-ch25-mutarotation-s1-f76025a948.svg]]
> > [!step] Electrons
> > A lone pair on the ring oxygen (O5) takes a proton from H3O⁺, turning O5 into a good leaving group.
>
> *3D:* [[07 Molecules/α-D-glucopyranose (from attack on the other face)|α-D-glucopyranose]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid catalyst)]]
>
>
> ### Step 2: Ring opening
> ![[mech-ch25-mutarotation-s2-5777a24faf.svg]]
> > [!step] Electrons
> > A lone pair on the anomeric –OH pushes in to form C=O⁺; the C1–O5 bond breaks and its electrons go to O5. The product is the protonated open-chain aldehyde.
>
> *3D:* [[07 Molecules/ring-protonated α-anomer|ring-protonated α-anomer]]
>
>
> ### Step 3: Bond rotation and ring closure on the other face
> ![[mech-ch25-mutarotation-s3-035e9d4f96.svg]]
> > [!step] Electrons
> > After rotation about the C1–C2 bond, the C5 oxygen attacks the other face of the protonated carbonyl carbon; the π electrons return to O1. The new –OH at C1 is now equatorial (β).
>
> *3D:* [[07 Molecules/protonated open-chain D-glucose|protonated open-chain D-glucose]]
>
>
> ### Step 4: Deprotonation regenerates the catalyst
> ![[mech-ch25-mutarotation-s4-a7350aeff9.svg]]
> > [!step] Electrons
> > Water removes the proton from the ring oxygen, giving β-D-glucopyranose and regenerating H3O⁺.
>
> *3D:* [[07 Molecules/ring-protonated β-anomer|ring-protonated β-anomer]] · [[07 Molecules/β-D-glucopyranose|β-D-glucopyranose]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (regenerated)]]


## Fischer glycoside formation: D-glucose + methanol (HCl) → methyl D-glucopyranoside

<div class="mx-meta"><b>SN1, acid–base</b> · CH₃OH (solvent), HCl (catalyst) · anhydrous methanol, HCl catalyst, warm · §25.6</div>
<div class="mx-eq">β-D-glucopyranose + CH₃OH → methyl α- and β-D-glucopyranoside + H₂O</div>

The anomeric –OH is protonated and lost as water with help from the ring-oxygen lone pair, giving a resonance-stabilised oxocarbenium ion. Methanol adds to either face, so an α/β mixture of acetals (glycosides) forms. Only the anomeric OH reacts because only it can leave to give a stabilised cation.

> [!why] Key points
> Same steps as acetal formation (Section 19.10) starting from the hemiacetal.
> Glycosides are stable to base and neutral water: they do not mutarotate and are non-reducing.
> Naming: alkyl group + sugar name with -ose → -oside (methyl β-D-glucopyranoside).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch25-glycoside-formation"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Protonation of the anomeric –OH
> ![[mech-ch25-glycoside-formation-s1-bb6b52192f.svg]]
> > [!step] Electrons
> > The anomeric OH takes a proton from protonated methanol (the acid catalyst in methanol), turning –OH into –OH2⁺, a good leaving group.
>
> *3D:* [[07 Molecules/β-D-glucopyranose|β-D-glucopyranose]] · [[07 Molecules/protonated methanol (from HCl + CH3OH)|protonated methanol (from HCl + CH3OH)]]
>
>
> ### Step 2: Loss of water gives the oxocarbenium ion
> ![[mech-ch25-glycoside-formation-s2-9993311416.svg]]
> > [!step] Electrons
> > Water leaves (SN1-like, rate-determining); the ring-oxygen lone pair forms a C=O⁺ π bond so the positive charge is shared between C1 and O5.
>
> *3D:* [[07 Molecules/protonated hemiacetal (853a)|protonated hemiacetal]]
>
>
> ### Step 3: Methanol attacks the anomeric carbon
> ![[mech-ch25-glycoside-formation-s3-39e3cc9bfa.svg]]
> > [!step] Electrons
> > A lone pair on methanol oxygen bonds to the planar C1; the π electrons return to the ring oxygen. Attack can occur on either face (β shown), so both anomers form.
>
> *3D:* [[07 Molecules/glucopyranosyl oxocarbenium ion|glucopyranosyl oxocarbenium ion]] · [[07 Molecules/methanol|methanol]]
>
>
> ### Step 4: Deprotonation gives the glycoside
> ![[mech-ch25-glycoside-formation-s4-be040e763d.svg]]
> > [!step] Electrons
> > A second methanol molecule removes the proton, regenerating the acid catalyst and giving the acetal, methyl β-D-glucopyranoside.
>
> *3D:* [[07 Molecules/protonated glycoside (then methyl β-D-glucopyranoside)|protonated glycoside (then methyl β-D-glucopyranoside)]] · [[07 Molecules/methyl α-D-glucopyranoside|methyl α-D-glucopyranoside]]


## Acid hydrolysis of a glycoside (methyl β-D-glucopyranoside)

<div class="mx-meta"><b>hydrolysis, SN1</b> · H₃O⁺ (dilute aqueous acid) · warm dilute aqueous acid (in the body: glycosidase enzymes) · §25.6</div>
<div class="mx-eq">methyl β-D-glucopyranoside + H₂O → D-glucose (α + β) + CH₃OH</div>

The reverse of glycoside formation: protonation of the glycosidic oxygen, loss of the alcohol to give the oxocarbenium ion, then attack by water. This is how disaccharides and polysaccharides (maltose, sucrose, starch) are broken into monosaccharides.

> [!why] Key points
> Glycosidase enzymes do the same job at pH 7 using acidic and basic amino-acid side chains; α-glycosidases cut only α links (starch), so humans cannot digest cellulose (β links).
> Sucrose hydrolysis gives invert sugar (glucose + fructose); [α]D changes from +66.5 to −22.0.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch25-glycoside-hydrolysis"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Protonation of the glycosidic oxygen
> ![[mech-ch25-glycoside-hydrolysis-s1-b3eff7f6cb.svg]]
> > [!step] Electrons
> > The acetal oxygen of the –OCH3 group is protonated by H3O⁺.
>
> *3D:* [[07 Molecules/protonated glycoside (then methyl β-D-glucopyranoside)|methyl β-D-glucopyranoside]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]]
>
>
> ### Step 2: Loss of methanol
> ![[mech-ch25-glycoside-hydrolysis-s2-657002266c.svg]]
> > [!step] Electrons
> > Methanol leaves; the ring O lone pair stabilises the cation as an oxocarbenium ion (rate-determining step).
>
> *3D:* [[07 Molecules/methanol|methanol]]
>
>
> ### Step 3: Water attacks the oxocarbenium ion
> ![[mech-ch25-glycoside-hydrolysis-s3-80fba8ddaf.svg]]
> > [!step] Electrons
> > A water lone pair bonds to C1 (either face); the π electrons return to the ring oxygen.
>
> *3D:* [[07 Molecules/glucopyranosyl oxocarbenium ion|oxocarbenium ion]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 4: Deprotonation
> ![[mech-ch25-glycoside-hydrolysis-s4-2c98714a26.svg]]
> > [!step] Electrons
> > Water removes a proton, giving the hemiacetal (free sugar, which then mutarotates) and regenerating H3O⁺.
>
> *3D:* [[07 Molecules/β-D-glucopyranose|β-D-glucopyranose (equilibrates with α)]]


## Esterification of a sugar –OH with ethanoic anhydride in pyridine

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination)</b> · (CH₃CO)₂O (ethanoic anhydride), pyridine (base, solvent) · room temperature, pyridine solvent; all five –OH groups react · §25.6</div>
<div class="mx-eq">β-D-glucopyranose + 5 (CH₃CO)₂O → β-D-glucopyranose pentaacetate + 5 CH₃CO₂H</div>

Each –OH oxygen attacks a C=O of the anhydride; the tetrahedral intermediate collapses, expelling ethanoate, and pyridine removes the proton. Shown for the primary C6 –OH; the other four –OH groups, including the anomeric one, react the same way.

> [!why] Key points
> Esters (and ethers) of sugars dissolve in organic solvents and crystallise easily, unlike the free sugars, which form syrups.
> An acid chloride (CH₃COCl) in pyridine works the same way, with Cl⁻ as the leaving group.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch25-acetylation"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Nucleophilic addition to the anhydride
> ![[mech-ch25-acetylation-s1-713a040d94.svg]]
> > [!step] Electrons
> > A lone pair on the C6 oxygen attacks the δ+ carbonyl carbon of ethanoic anhydride; the C=O π electrons move onto oxygen, giving a tetrahedral intermediate.
>
> *3D:* [[07 Molecules/β-D-glucopyranose|β-D-glucopyranose]] · [[07 Molecules/ethanoic anhydride|ethanoic anhydride]]
>
>
> ### Step 2: Collapse: ethanoate leaves
> ![[mech-ch25-acetylation-s2-0427ce07e8.svg]]
> > [!step] Electrons
> > The O⁻ lone pair reforms C=O and the C–O bond to the ethanoate group breaks; ethanoate (a weak base, good leaving group) departs.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (sugar chain abbreviated to CH3)|tetrahedral intermediate (sugar chain abbreviated to CH3)]]
>
>
> ### Step 3: Pyridine removes the proton
> ![[mech-ch25-acetylation-s3-bee7bbd478.svg]]
> > [!step] Electrons
> > Pyridine (base) takes the proton from the oxonium ion, giving the neutral ester and pyridinium ethanoate.
>
> *3D:* [[07 Molecules/pyridine|pyridine]] · [[07 Molecules/β-D-glucopyranose pentaacetate|β-D-glucopyranose pentaacetate]]


## Williamson-type methylation of a sugar –OH with iodomethane and silver oxide

<div class="mx-meta"><b>SN2, acid–base</b> · CH₃I, Ag₂O · room temperature; Ag₂O is a mild base (strong bases such as NaH degrade sugars) · §25.6</div>
<div class="mx-eq">α-D-glucopyranose + 5 CH₃I + Ag₂O → methyl 2,3,4,6-tetra-O-methyl-α-D-glucopyranoside (pentamethyl ether, 85%)</div>

Ag⁺ coordinates to iodine and pulls it off as AgI, so even the weakly nucleophilic sugar –OH can displace iodide from CH₃I by backside SN2 attack; oxide/hydroxide then removes the proton. Shown for C6–OH; all five –OH groups are methylated.

> [!why] Key points
> Overall: 2 ROH + 2 CH₃I + Ag₂O → 2 ROCH₃ + 2 AgI + H₂O.
> The methyl ethers survive later acid hydrolysis of glycoside links, which is why methylation is used to find which –OH groups are linked in disaccharides (Problems 25-54, 25-61).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch25-methylation-ag2o"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: SN2 attack on iodomethane (Ag⁺ assisted)
> ![[mech-ch25-methylation-ag2o-s1-b4ed90a5bd.svg]]
> > [!step] Electrons
> > A lone pair on the sugar oxygen attacks the CH3 carbon from the side opposite iodine; the C–I bond breaks and I⁻ leaves (captured by Ag⁺ as insoluble AgI, which drives the reaction).
>
> *3D:* [[07 Molecules/α-D-glucopyranose (from attack on the other face)|α-D-glucopyranose]] · [[07 Molecules/iodomethane|iodomethane]] · [[07 Molecules/silver(I) ion (from AgBF₄)|silver(I) ion from Ag2O]] · [[07 Molecules/SN2 transition state (O···CH3···I)|SN2 transition state (O···CH3···I)]]
>
>
> ### Step 2: Deprotonation
> ![[mech-ch25-methylation-ag2o-s2-880c3e3f71.svg]]
> > [!step] Electrons
> > The basic oxide (AgO⁻ from Ag2O) removes the proton from the oxonium ion, giving the neutral methyl ether.
>
> *3D:* [[07 Molecules/α-D-glucopyranose pentamethyl ether|α-D-glucopyranose pentamethyl ether]] · [[07 Molecules/silver iodide (precipitate)|silver iodide (precipitate)]]


## Koenigs–Knorr glycoside synthesis (neighbouring-group participation by the C2 acetate)

<div class="mx-meta"><b>SN1, SN2</b> · tetraacetyl-α-D-glucopyranosyl bromide (from glucose pentaacetate + HBr), ROH (here 4-methoxyphenol), Ag₂O · Ag₂O, room temperature; then deacetylation (NaOCH₃/CH₃OH) if the free glycoside is wanted · §25.6</div>
<div class="mx-eq">tetraacetyl-D-glucopyranosyl bromide (α or β) + ArOH, Ag₂O → aryl tetraacetyl-β-D-glucopyranoside (→ methylarbutin)</div>

Br⁻ leaves (SN1-like, helped by Ag⁺ and the ring O) to give an oxocarbenium ion. The neighbouring C2 acetate carbonyl O attacks C1 from the bottom face, forming a bicyclic acetoxonium ion. The alkoxide/phenoxide can then only attack from the top face (backside SN2), so only the β-glycoside forms, whichever anomer of the bromide is used.

> [!why] Key points
> Neighbouring-group effect: the C2 acetate takes part but is unchanged at the end; its effect shows up only in the stereochemistry (and rate).
> Because the acetoxonium ion is formed from both α and β bromides, both give the same β product.
> Removing the acetyl groups (NaOCH₃ in CH₃OH) gives methylarbutin.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch25-koenigs-knorr"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Loss of bromide (SN1-like)
> ![[mech-ch25-koenigs-knorr-s1-0e8c3407cd.svg]]
> > [!step] Electrons
> > The ring-oxygen lone pair forms a C=O⁺ bond as the C1–Br bond breaks heterolytically; Ag⁺ helps by removing Br⁻ as AgBr.
>
> *3D:* [[07 Molecules/tetraacetyl-α-D-glucopyranosyl bromide|tetraacetyl-α-D-glucopyranosyl bromide]]
>
>
> ### Step 2: Neighbouring-group attack by the C2 acetate
> ![[mech-ch25-koenigs-knorr-s2-4a2472447e.svg]]
> > [!step] Electrons
> > A lone pair on the carbonyl oxygen of the C2 acetate (on the bottom face) bonds to C1 from below; the C=O⁺ π electrons return to the ring O. A five-membered cyclic acetoxonium (dioxolenium) ion forms, blocking the bottom face.
>
> *3D:* [[07 Molecules/oxocarbenium ion|oxocarbenium ion]]
>
>
> ### Step 3: Backside SN2 attack by the aryloxide gives the β-glycoside
> ![[mech-ch25-koenigs-knorr-s3-11f3dcc61f.svg]]
> > [!step] Electrons
> > The 4-methoxyphenoxide (formed from ArOH + Ag2O) attacks C1 from the top face, opposite the C1–O bond; that bond breaks with inversion, regenerating the C2 acetate ester. The new C1–OAr bond is equatorial: a β-glycoside.
>
> *3D:* [[07 Molecules/bicyclic acetoxonium ion|bicyclic acetoxonium ion]] · [[07 Molecules/4-methoxyphenoxide|4-methoxyphenoxide]] · [[07 Molecules/SN2 transition state at C1|SN2 transition state at C1]] · [[07 Molecules/4-methoxyphenyl tetraacetyl-β-D-glucopyranoside (methylarbutin tetraac|4-methoxyphenyl tetraacetyl-β-D-glucopyranoside (methylarbutin tetraacetate)]]


## Biological activation of glucose (ATP, UTP) and transfer to a protein: glycoprotein formation

<div class="mx-meta"><b>biological / enzymatic, SN2</b> · ATP, UTP, protein –OH (serine/threonine) or –NH₂ (asparagine), enzymes (kinase, UDP-glucose pyrophosphorylase, glycosyltransferase) · enzyme-catalysed, pH ≈ 7.3, Mg²⁺ · §25.6</div>
<div class="mx-eq">D-glucose + ATP → glucosyl phosphate + ADP; + UTP → UDP-glucose + PPi; + HO–protein → glucosyl–O–protein + UDP</div>

An anomeric –OH is a poor leaving group, so cells first convert it into a phosphate and then a uridine diphosphate (UDP). The UDP group is an excellent leaving group, and an –OH or –NH₂ of a protein displaces it in a nucleophilic substitution to form the glycoside (glycoconjugate). Truncated models: CH₃ stands for adenosine, uridine and the protein chain.

> [!why] Key points
> Book Figure 25.8 simplifies the anomeric configurations; in cells UDP-glucose is the α anomer and an inverting glycosyltransferase gives a β link (shown here).
> The idea – convert a poor leaving group (–OH) into a phosphate-based good leaving group – recurs throughout metabolism (Chapter 29).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch25-udp-glucose-glycoprotein"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Phosphorylation by ATP
> ![[mech-ch25-udp-glucose-glycoprotein-s1-f34ba65edd.svg]]
> > [!step] Electrons
> > The anomeric oxygen (deprotonated by the enzyme) attacks the terminal (γ) phosphorus of ATP; the P–O bond to ADP breaks (SN2-like at P). Mg²⁺ ions neutralise the phosphate charges.
>
> *3D:* [[07 Molecules/D-glucopyranose anomeric alkoxide|D-glucopyranose anomeric alkoxide]] · [[07 Molecules/ATP (truncated model - adenosine = CH3)|ATP (truncated model, CH3 = adenosine)]] · [[07 Molecules/trigonal-bipyramidal TS at phosphorus (6606)|trigonal-bipyramidal TS at phosphorus]]
>
>
> ### Step 2: Reaction with UTP gives UDP-glucose
> ![[mech-ch25-udp-glucose-glycoprotein-s2-ca697a1dca.svg]]
> > [!step] Electrons
> > An O⁻ of the glucosyl phosphate attacks the α phosphorus of UTP; diphosphate (PPi) leaves. Hydrolysis of PPi by another enzyme makes the step irreversible.
>
> *3D:* [[07 Molecules/α-D-glucosyl 1-phosphate|α-D-glucosyl 1-phosphate]] · [[07 Molecules/ATP (truncated model - adenosine = CH3)|UTP (truncated model, CH3 = uridine)]]
>
>
> ### Step 3: A protein –OH displaces UDP
> ![[mech-ch25-udp-glucose-glycoprotein-s3-10d9bacacd.svg]]
> > [!step] Electrons
> > The serine side-chain oxygen of the protein attacks C1 from the face opposite the C1–O(UDP) bond; UDP leaves (SN2, inversion: α-UDP-glucose → β-glycoside).
>
> *3D:* [[07 Molecules/UDP-glucose (truncated model)|UDP-glucose (truncated model)]] · [[07 Molecules/methanol|serine side chain of the protein (truncated to CH3OH)]] · [[07 Molecules/SN2 TS at the anomeric carbon|SN2 TS at the anomeric carbon]]
>
>
> ### Step 4: Deprotonation by an enzyme base
> ![[mech-ch25-udp-glucose-glycoprotein-s4-3a436610f3.svg]]
> > [!step] Electrons
> > A basic carboxylate side chain of the enzyme removes the proton, giving the neutral glycoprotein (β-glycoside link).
>
> *3D:* [[07 Molecules/ethanoate (acetate) ion|enzyme carboxylate base (Asp/Glu, truncated)]] · [[07 Molecules/protonated glycoside (then methyl β-D-glucopyranoside)|glycoprotein (β-glucosyl–O–serine, truncated model)]]


## Reduction of D-glucose to D-glucitol (sorbitol) with NaBH4

<div class="mx-meta"><b>reduction, nucleophilic addition</b> · NaBH₄, H₂O · aqueous solution or ethanol, room temperature · §25.6</div>
<div class="mx-eq">D-glucose + [H] → D-glucitol (D-sorbitol)</div>

Hydride from BH₄⁻ adds to the C1 aldehyde carbon of the small amount of open-chain form; water protonates the alkoxide. Le Chatelier: as the open-chain form is used up, more pyranose ring opens, so all the sugar is reduced.

> [!why] Key points
> Ketoses are reduced too, but the new chirality centre gives two alditols (e.g. D-fructose → D-glucitol + D-mannitol).
> An alditol with a mirror plane (e.g. galactitol from galactose) is meso and optically inactive.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch25-alditol-reduction"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Hydride adds to C1
> ![[mech-ch25-alditol-reduction-s1-b0d2b5c646.svg]]
> > [!step] Electrons
> > The B–H bonding pair (as hydride, H⁻) attacks the δ+ carbonyl carbon; the C=O π electrons move onto oxygen, giving an alkoxide.
>
> *3D:* [[07 Molecules/D-glucose (open-chain aldehyde form, 0.1%)|D-glucose (open-chain form)]] · [[07 Molecules/tetrahydridoborate ion (from NaBH4)|tetrahydridoborate(III) ion]]
>
>
> ### Step 2: Protonation of the alkoxide
> ![[mech-ch25-alditol-reduction-s2-58dc490238.svg]]
> > [!step] Electrons
> > The alkoxide takes a proton from water, giving the polyalcohol (alditol).
>
> *3D:* [[07 Molecules/alkoxide intermediate (0978)|alkoxide intermediate]] · [[07 Molecules/D-glucitol (D-sorbitol)|D-glucitol (D-sorbitol)]]


## Base-catalysed isomerisation of D-fructose to D-glucose and D-mannose via an enediol (why fructose is a reducing sugar)

<div class="mx-meta"><b>tautomerism, acid–base</b> · NaOH(aq) (or the basic Tollens'/Benedict's reagent) · dilute aqueous base, warm · §25.6</div>
<div class="mx-eq">D-fructose ⇌ enediol ⇌ D-glucose + D-mannose</div>

Two keto–enol tautomerisations: base removes an α-H next to the C2 ketone to give an enediol; then the enediol re-forms a carbonyl at C1 (an aldehyde) by protonation at C2 from either face, giving the C2 epimers glucose and mannose. The aldoses reduce Tollens' or Benedict's reagent.

> [!why] Key points
> Glycosides cannot do this because their anomeric carbon is locked as an acetal, so they are non-reducing.
> The same enediol chemistry interconverts glucose and mannose in dilute NaOH (Problem 25-65) and is used by the enzymes in Problems 25-31 and 25-32.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch25-fructose-enediol"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Hydroxide removes an α-hydrogen (C1)
> ![[mech-ch25-fructose-enediol-s1-1cc554366a.svg]]
> > [!step] Electrons
> > HO⁻ takes a proton from C1 (α to the C2 ketone); the C–H electrons form a C=C bond and the C=O π electrons move onto oxygen, giving a resonance-stabilised enolate.
>
> *3D:* [[07 Molecules/D-fructose (open-chain)|D-fructose (open-chain)]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]]
>
>
> ### Step 2: Enolate protonated on oxygen: the enediol
> ![[mech-ch25-fructose-enediol-s2-e6275f2e4d.svg]]
> > [!step] Electrons
> > The enolate oxygen takes a proton from water, giving a 1,2-enediol (an enol at both C1 and C2).
>
> *3D:* [[07 Molecules/enolate ion (d051)|enolate ion]]
>
>
> ### Step 3: Hydroxide removes the C1 O–H proton
> ![[mech-ch25-fructose-enediol-s3-68bd35b55a.svg]]
> > [!step] Electrons
> > Base now removes the proton from the C1 –OH of the enediol, giving the other enolate.
>
> *3D:* [[07 Molecules/enediol (62b0)|enediol]]
>
>
> ### Step 4: C=O forms at C1; C2 is protonated from either face
> ![[mech-ch25-fructose-enediol-s4-cf1ee174e9.svg]]
> > [!step] Electrons
> > The O⁻ lone pair forms the C1=O bond, pushing the C=C electrons onto C2, which takes a proton from water. Protonation on one face gives D-glucose (shown), on the other face D-mannose.
>
> *3D:* [[07 Molecules/D-glucose (open-chain aldehyde form, 0.1%)|D-glucose]] · [[07 Molecules/D-mannose (C2 epimer)|D-mannose (C2 epimer)]]


## Kiliani–Fischer chain extension: D-arabinose → D-glucose + D-mannose

<div class="mx-meta"><b>nucleophilic addition, reduction, hydrolysis</b> · 1. HCN (NaCN/HCN), 2. H₂, Pd on BaSO₄ (poisoned catalyst), 3. H₃O⁺ · 1. aqueous HCN; 2. hydrogenation over deactivated Pd; 3. dilute aqueous acid · §25.6</div>
<div class="mx-eq">D-arabinose + HCN → two epimeric cyanohydrins → two imines → D-glucose + D-mannose</div>

Cyanide adds to the aldehyde (nucleophilic addition) to give a cyanohydrin; this creates a new chirality centre, so two epimers form. Partial reduction of C≡N gives an imine, which is hydrolysed to the new aldehyde. The old C1 becomes C2 of an aldose one carbon longer.

> [!why] Key points
> Fischer's original version hydrolysed the nitrile to an acid, formed a lactone and reduced it (Na/Hg).
> Kiliani–Fischer always gives a pair of C2 epimers; the configuration of every other centre is kept, so it relates the D aldoses in Figure 25.4.
> The reverse operation is the Wohl degradation.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch25-kiliani-fischer"})
```

> [!steps]- Curly arrows · 8 steps
> ### Step 1: Cyanide attacks the aldehyde carbon
> ![[mech-ch25-kiliani-fischer-s1-b16849735e.svg]]
> > [!step] Electrons
> > The cyanide carbon lone pair forms a C–C bond to C1 of the open-chain aldose; the C=O π electrons go onto oxygen. Attack on either face gives two epimers at the new centre.
>
> *3D:* [[07 Molecules/D-arabinose (open-chain)|D-arabinose (open-chain)]] · [[07 Molecules/cyanide ion|cyanide ion]]
>
>
> ### Step 2: Protonation: the cyanohydrin
> ![[mech-ch25-kiliani-fischer-s2-d661b7be7d.svg]]
> > [!step] Electrons
> > The alkoxide takes a proton from HCN, giving the cyanohydrin and regenerating cyanide.
>
> *3D:* [[07 Molecules/alkoxide intermediate (a40c)|alkoxide intermediate]] · [[07 Molecules/hydrogen cyanide|hydrogen cyanide]]
>
>
> ### Step 3: Partial hydrogenation of the nitrile to an imine
> ![[mech-ch25-kiliani-fischer-s3-607fc1d0fe.svg]]
> > [!step] Electrons
> > On the surface of the deactivated (poisoned) Pd catalyst, one equivalent of H2 adds across C≡N to give the imine (no curly arrows – a surface reaction). The poisoned catalyst stops it being reduced further to the amine.
>
> *3D:* [[07 Molecules/cyanohydrin (two epimers)|cyanohydrin (two epimers)]] · [[07 Molecules/hydrogen|hydrogen]]
>
>
> ### Step 4: Protonation of the imine
> ![[mech-ch25-kiliani-fischer-s4-5c3cdc6a7c.svg]]
> > [!step] Electrons
> > Aqueous acid protonates the imine nitrogen to give an iminium ion, which is much more electrophilic.
>
> *3D:* [[07 Molecules/imine (dd02)|imine]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]]
>
>
> ### Step 5: Water adds to the iminium carbon
> ![[mech-ch25-kiliani-fischer-s5-3ea69ee2e2.svg]]
> > [!step] Electrons
> > A water lone pair bonds to the C=N⁺ carbon; the π electrons move onto nitrogen.
>
> *3D:* [[07 Molecules/iminium ion (d130)|iminium ion]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 6: Proton transfer from O to N
> ![[mech-ch25-kiliani-fischer-s6-7d34fb70d3.svg]]
> > [!step] Electrons
> > A proton moves from oxygen to nitrogen (in practice relayed by water), making –NH3⁺ a good leaving group.
>
> *3D:* [[07 Molecules/protonated carbinolamine (c5d9)|protonated carbinolamine]]
>
>
> ### Step 7: Loss of ammonia
> ![[mech-ch25-kiliani-fischer-s7-dbc767313e.svg]]
> > [!step] Electrons
> > An oxygen lone pair forms C=O⁺ and pushes out NH3 (captured as NH4⁺ in the acid).
>
> *3D:* [[07 Molecules/carbinolamine (N-protonated)|carbinolamine (N-protonated)]]
>
>
> ### Step 8: Deprotonation gives the aldehyde
> ![[mech-ch25-kiliani-fischer-s8-209bced9fa.svg]]
> > [!step] Electrons
> > Water removes the proton from the protonated aldehyde: the products are the two C2 epimers, D-glucose and D-mannose.
>
> *3D:* [[07 Molecules/D-glucose (open-chain aldehyde form, 0.1%)|D-glucose]] · [[07 Molecules/D-mannose (C2 epimer)|D-mannose]]


## Wohl degradation: D-galactose → D-lyxose

<div class="mx-meta"><b>condensation, elimination (other), nucleophilic addition</b> · 1. NH₂OH, 2. (CH₃CO)₂O, heat, 3. NaOCH₃ (base) · 1. hydroxylamine, warm; 2. ethanoic anhydride (dehydrates the oxime; also acetylates the –OH groups); 3. sodium methoxide in methanol · §25.6</div>
<div class="mx-eq">D-galactose → oxime → nitrile (cyanohydrin) → D-lyxose + HCN</div>

The aldehyde is converted to an oxime (imine formation), the oxime is dehydrated to a nitrile via its O-acetyl derivative (E2-like elimination), and the resulting cyanohydrin loses HCN under basic conditions – the reverse of cyanohydrin formation. C1 is removed and C2 becomes the new aldehyde carbon.

> [!why] Key points
> Configurations at C3–C5 of galactose are untouched; they become C2–C4 of lyxose.
> Yields are modest, but the reaction works for all aldopentoses and aldohexoses.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch25-wohl-degradation"})
```

> [!steps]- Curly arrows · 9 steps
> ### Step 1: Hydroxylamine adds to the aldehyde
> ![[mech-ch25-wohl-degradation-s1-02f198f6fb.svg]]
> > [!step] Electrons
> > The nitrogen lone pair of NH2OH (the better nucleophile – N is less electronegative than O) attacks C1; the π electrons move onto oxygen.
>
> *3D:* [[07 Molecules/D-galactose (open-chain)|D-galactose (open-chain)]] · [[07 Molecules/hydroxylamine|hydroxylamine]]
>
>
> ### Step 2: Proton transfer: carbinolamine
> ![[mech-ch25-wohl-degradation-s2-7d6c3cdd1a.svg]]
> > [!step] Electrons
> > A proton moves from N⁺ to O⁻ (via the solvent), giving the neutral carbinolamine.
>
> *3D:* [[07 Molecules/zwitterionic adduct (ea83)|zwitterionic adduct]]
>
>
> ### Step 3: Loss of water (after protonation of the OH)
> ![[mech-ch25-wohl-degradation-s3-670439c236.svg]]
> > [!step] Electrons
> > After acid-catalysed protonation of the –OH, the nitrogen lone pair forms C=N⁺ and pushes out water.
>
> *3D:* [[07 Molecules/protonated carbinolamine (b0b0)|protonated carbinolamine]]
>
>
> ### Step 4: Deprotonation gives the oxime
> ![[mech-ch25-wohl-degradation-s4-e37b4f8651.svg]]
> > [!step] Electrons
> > Water removes the N–H proton: D-galactose oxime.
>
> *3D:* [[07 Molecules/protonated oxime|protonated oxime]]
>
>
> ### Step 5: O-Acetylation of the oxime (Ac2O)
> ![[mech-ch25-wohl-degradation-s5-beef18d82f.svg]]
> > [!step] Electrons
> > The oxime oxygen attacks a carbonyl of ethanoic anhydride and ethanoate is expelled (addition–elimination shown in one arrow-pair for brevity). In practice the sugar –OH groups are acetylated too.
>
> *3D:* [[07 Molecules/D-galactose oxime|D-galactose oxime]] · [[07 Molecules/ethanoic anhydride|ethanoic anhydride]]
>
>
> ### Step 6: Deprotonation of the acyl-oxonium ion
> ![[mech-ch25-wohl-degradation-s6-a81019e3ff.svg]]
> > [!step] Electrons
> > Ethanoate removes the proton, giving the O-acetyl oxime, whose –OAc is a good leaving group.
>
> *3D:* [[07 Molecules/O-acetyl oxime|O-acetyl oxime]]
>
>
> ### Step 7: E2-type elimination gives the nitrile
> ![[mech-ch25-wohl-degradation-s7-31b87f617c.svg]]
> > [!step] Electrons
> > Base removes the C1–H; those electrons form the second π bond of C≡N as ethanoate leaves from nitrogen (a concerted, E2-like dehydration).
>
> *3D:* [[07 Molecules/ethanoate (acetate) ion|ethanoate ion (base)]] · [[07 Molecules/E2-like TS for nitrile formation|E2-like TS for nitrile formation]]
>
>
> ### Step 8: Base removes the C2 –OH proton
> ![[mech-ch25-wohl-degradation-s8-da86baafb6.svg]]
> > [!step] Electrons
> > Methoxide deprotonates the cyanohydrin hydroxyl (and also removes the acetyl groups by transesterification).
>
> *3D:* [[07 Molecules/cyanohydrin (pentononitrile)|cyanohydrin (pentononitrile)]] · [[07 Molecules/methoxide ion|methoxide ion]]
>
>
> ### Step 9: Loss of cyanide (reverse cyanohydrin formation)
> ![[mech-ch25-wohl-degradation-s9-794e875cf3.svg]]
> > [!step] Electrons
> > The alkoxide lone pair reforms a C=O bond and expels cyanide ion – the reverse of nucleophilic addition. The old C2 is now the aldehyde carbon of D-lyxose.
>
> *3D:* [[07 Molecules/D-lyxose|D-lyxose]] · [[07 Molecules/cyanide ion|cyanide ion]]


## Glycal assembly: epoxidation of a glycal and ZnCl2-catalysed epoxide opening by an alcohol

<div class="mx-meta"><b>pericyclic, SN2, oxidation</b> · dimethyldioxirane (DMDO) to epoxidise, ZnCl₂ (Lewis acid), second sugar with a free –OH (here truncated to CH₃OH) · protected glycal (silyl ether + cyclic carbonate, omitted in this truncated model); DMDO, then ZnCl₂ in THF · §25.9</div>
<div class="mx-eq">glycal → 1,2-anhydro sugar (epoxide) → β-1-O-glycoside with free 2-OH (a disaccharide glycal when the alcohol is a second glycal)</div>

The C1=C2 double bond of the glycal is epoxidised from the bottom face. ZnCl₂ coordinates to the epoxide oxygen, and the –OH of a second sugar opens the epoxide by backside SN2 attack at C1 (the anomeric carbon, best able to carry δ+), giving a trans product: a β-glycoside with an –OH at C2. The product can be epoxidised and coupled again.

> [!why] Key points
> In the real method the 6-OH is a silyl ether and 3,4-OH are a cyclic carbonate; these are removed by hydrolysis at the end.
> Regiochemistry: attack at C1 because the ring O stabilises positive charge there (oxocarbenium character).
> Used to make tumour-associated carbohydrate antigens (TACAs) for cancer vaccines.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch25-glycal-assembly"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Concerted epoxidation of the glycal
> ![[mech-ch25-glycal-assembly-s1-6815560176.svg]]
> > [!step] Electrons
> > In one concerted (pericyclic) step the C=C π electrons attack the electrophilic O of dimethyldioxirane, the weak O–O bond breaks, and the C–O bond of the dioxirane delivers that oxygen to C1, forming the three-membered ring; propanone is released. The bottom face is attacked.
>
> *3D:* [[07 Molecules/D-glucal (protecting groups omitted – truncated model)|D-glucal (protecting groups omitted – truncated model)]] · [[07 Molecules/dimethyldioxirane|dimethyldioxirane]] · [[07 Molecules/epoxidation TS (spiro)|epoxidation TS (spiro)]]
>
>
> ### Step 2: ZnCl2 activates the epoxide
> ![[mech-ch25-glycal-assembly-s2-cbadca32c7.svg]]
> > [!step] Electrons
> > A lone pair on the epoxide oxygen bonds to the Lewis acid ZnCl2, making the ring C–O bonds weaker and the carbons more electrophilic.
>
> *3D:* [[07 Molecules/1,2-anhydro-α-D-glucopyranose (glycal epoxide)|1,2-anhydro-α-D-glucopyranose (glycal epoxide)]] · [[07 Molecules/zinc chloride (Lewis acid)|zinc chloride (Lewis acid)]]
>
>
> ### Step 3: Backside SN2 attack by the alcohol at C1
> ![[mech-ch25-glycal-assembly-s3-5c74f18686.svg]]
> > [!step] Electrons
> > The –OH of the second sugar (modelled as methanol) attacks C1 from the top face, opposite the epoxide C–O bond, which breaks. Inversion at C1 gives the β-glycoside with the C2 oxygen trans to it.
>
> *3D:* [[07 Molecules/methanol|alcohol: 6-OH of a second glycal (truncated to methanol)]] · [[07 Molecules/SN2 TS for epoxide opening|SN2 TS for epoxide opening]]
>
>
> ### Step 4: Proton transfer and release of ZnCl2
> ![[mech-ch25-glycal-assembly-s4-35f3160ec6.svg]]
> > [!step] Electrons
> > The zinc–oxygen bond breaks, the C2 oxygen takes the proton from the new glycosidic oxygen, and ZnCl2 is regenerated.
>
> *3D:* [[07 Molecules/protonated glycoside (then methyl β-D-glucopyranoside)|β-glycoside with free 2-OH (methyl β-D-glucopyranoside in this model)]]


## Aldol reaction of N-acetylmannosamine with pyruvate: biosynthesis of N-acetylneuraminic acid

<div class="mx-meta"><b>biological / enzymatic, condensation</b> · pyruvate (CH₃COCO₂⁻), N-acetyl-D-mannosamine, aldolase enzyme · enzyme-catalysed, pH ≈ 7.3 · §25.7</div>
<div class="mx-eq">N-acetyl-D-mannosamine + pyruvate → N-acetylneuraminic acid (open-chain, then cyclises to the pyranose)</div>

Pyruvate's CH₃ (α to the ketone C=O) is deprotonated to an enolate (in the enzyme, via an enamine of a lysine residue); the nucleophilic α-carbon adds to the aldehyde C1 of N-acetylmannosamine (aldol addition) and the alkoxide is protonated, giving the nine-carbon keto acid.

> [!why] Key points
> The real enzyme (N-acetylneuraminate lyase) forms an imine/enamine between pyruvate and a lysine side chain instead of a free enolate – same bond-forming logic.
> N-Acetylneuraminic acid is the parent sialic acid, crucial for influenza virus release from cells.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch25-neuraminic-aldol"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Enolate formation from pyruvate
> ![[mech-ch25-neuraminic-aldol-s1-7f8e077a36.svg]]
> > [!step] Electrons
> > A base (simplified here as HO⁻) removes an α-H from the CH3 of pyruvate; the C–H electrons form C=C and the C=O π electrons move onto oxygen.
>
> *3D:* [[07 Molecules/pyruvate|pyruvate]] · [[07 Molecules/hydroxide ion – conjugate base|base (enzyme, simplified)]]
>
>
> ### Step 2: Aldol addition to N-acetylmannosamine
> ![[mech-ch25-neuraminic-aldol-s2-b49b3eca9b.svg]]
> > [!step] Electrons
> > The enolate O⁻ lone pair re-forms C=O, pushing the C=C electrons from the α-carbon onto C1 of the aldehyde; the aldehyde π electrons move onto its oxygen. A new C–C bond forms (C3–C4 of the product).
>
> *3D:* [[07 Molecules/pyruvate enolate|pyruvate enolate]] · [[07 Molecules/N-acetyl-D-mannosamine (open-chain)|N-acetyl-D-mannosamine (open-chain)]]
>
>
> ### Step 3: Protonation of the alkoxide
> ![[mech-ch25-neuraminic-aldol-s3-f5f555f73b.svg]]
> > [!step] Electrons
> > Protonation gives the β-hydroxy ketone (the aldol product): open-chain N-acetylneuraminate. Its C6 –OH then adds to the C2 ketone to form the cyclic pyranose (hemiketal).
>
> *3D:* [[07 Molecules/N-acetylneuraminate (open-chain form)|N-acetylneuraminate (open-chain form)]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
