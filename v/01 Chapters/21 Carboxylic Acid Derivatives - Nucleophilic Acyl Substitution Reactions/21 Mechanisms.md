---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 21
page: "mechanisms"
mechanisms: 29
tags: ["oc/ch21", "oc/mechanisms", "mech/acid-base", "mech/biological-enzymatic", "mech/condensation", "mech/hydrolysis", "mech/nucleophilic-acyl-substitution-addition-elimination", "mech/nucleophilic-addition", "mech/organometallic", "mech/polymerisation-step-growth", "mech/reduction", "mech/sn2"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 21"]]})
```

> [!tabs]
> [[21 Source Notes|Source]] [[21 Simple Notes|Simple]] **Mechanisms** [[21 Flashcards|Flashcards]] [[21 Practice Questions|Questions]] [[21 Exam Paper|Paper]] [[21 Definitions|Defs]] [[21 Equations|Eqns]] [[20 Mechanisms|◀ 20]] [[22 Mechanisms|22 ▶]]

# 21 · Mechanisms

> [!lede]
> Every mechanism in chapter 21, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 21, strip: true})
```

> [!hero] 29 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (29)
> - [[#General nucleophilic acyl substitution: methoxide + ethanoyl chloride|General nucleophilic acyl substitution: methoxide + ethanoyl chloride]]
> - [[#Conversion of a carboxylic acid into an acid chloride with thionyl chloride|Conversion of a carboxylic acid into an acid chloride with thionyl chloride]]
> - [[#Fischer esterification: ethanoic acid + methanol (acid-catalysed)|Fischer esterification: ethanoic acid + methanol (acid-catalysed)]]
> - [[#Amide formation from a carboxylic acid and an amine using DCC|Amide formation from a carboxylic acid and an amine using DCC]]
> - [[#Reduction of a carboxylic acid to a primary alcohol by LiAlH4|Reduction of a carboxylic acid to a primary alcohol by LiAlH4]]
> - [[#Activation of a fatty acid by ATP and formation of an acyl CoA (truncated model)|Activation of a fatty acid by ATP and formation of an acyl CoA (truncated model)]]
> - [[#Hydrolysis of an acid chloride by water|Hydrolysis of an acid chloride by water]]
> - [[#Ester formation: benzoyl chloride + propan-2-ol (pyridine)|Ester formation: benzoyl chloride + propan-2-ol (pyridine)]]
> - [[#Amide formation: propanoyl chloride + methylamine (2 equivalents)|Amide formation: propanoyl chloride + methylamine (2 equivalents)]]
> - [[#Acid anhydride formation: ethanoyl chloride + ethanoate ion|Acid anhydride formation: ethanoyl chloride + ethanoate ion]]
> - [[#Reduction of an acid chloride to a primary alcohol by LiAlH4|Reduction of an acid chloride to a primary alcohol by LiAlH4]]
> - [[#Acid chloride + 2 equivalents of Grignard reagent → tertiary alcohol|Acid chloride + 2 equivalents of Grignard reagent → tertiary alcohol]]
> - [[#Ketone synthesis: acid chloride + lithium dimethylcopper (Gilman reagent)|Ketone synthesis: acid chloride + lithium dimethylcopper (Gilman reagent)]]
> - [[#Synthesis of paracetamol (acetaminophen): 4-aminophenol + ethanoic anhydride|Synthesis of paracetamol (acetaminophen): 4-aminophenol + ethanoic anhydride]]
> - [[#Synthesis of aspirin: 2-hydroxybenzoic acid + ethanoic anhydride|Synthesis of aspirin: 2-hydroxybenzoic acid + ethanoic anhydride]]
> - [[#Saponification: base hydrolysis of ethyl ethanoate|Saponification: base hydrolysis of ethyl ethanoate]]
> - [[#Acid-catalysed hydrolysis of methyl ethanoate (reverse of Fischer esterification)|Acid-catalysed hydrolysis of methyl ethanoate (reverse of Fischer esterification)]]
> - [[#Reduction of an ester to primary alcohols by LiAlH4|Reduction of an ester to primary alcohols by LiAlH4]]
> - [[#Partial reduction of an ester to an aldehyde with DIBAH at −78 °C|Partial reduction of an ester to an aldehyde with DIBAH at −78 °C]]
> - [[#Ester + 2 equivalents of Grignard reagent → tertiary alcohol|Ester + 2 equivalents of Grignard reagent → tertiary alcohol]]
> - [[#Acid hydrolysis of an amide (ethanamide)|Acid hydrolysis of an amide (ethanamide)]]
> - [[#Base hydrolysis of an amide (ethanamide)|Base hydrolysis of an amide (ethanamide)]]
> - [[#Reduction of an amide to an amine by LiAlH4|Reduction of an amide to an amine by LiAlH4]]
> - [[#Biological aminolysis: glucosamine + acetyl CoA → N-acetylglucosamine (truncated model)|Biological aminolysis: glucosamine + acetyl CoA → N-acetylglucosamine (truncated model)]]
> - [[#Partial reduction of HMG-CoA to mevaldehyde by NADPH (truncated model)|Partial reduction of HMG-CoA to mevaldehyde by NADPH (truncated model)]]
> - [[#Ester formation by SN2 reaction of a carboxylate with a primary alkyl halide|Ester formation by SN2 reaction of a carboxylate with a primary alkyl halide]]
> - [[#Step-growth polymerisation: forming one amide link of nylon 6,6|Step-growth polymerisation: forming one amide link of nylon 6,6]]
> - [[#Enzymatic ester hydrolysis via an acyl-enzyme intermediate (lipase, truncated model)|Enzymatic ester hydrolysis via an acyl-enzyme intermediate (lipase, truncated model)]]
> - [[#β-Lactam antibiotic acylating the serine of transpeptidase (truncated model)|β-Lactam antibiotic acylating the serine of transpeptidase (truncated model)]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch21-general-acyl-substitution", "name": "General nucleophilic acyl substitution: methoxide + ethanoyl chloride", "mols": [{"sdf": "07 Molecules/sdf/86fdcb62ab.sdf", "svg": "07 Molecules/_svg/86fdcb62ab.svg", "name": "ethanoyl chloride (acetyl chloride)", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanoyl chloride (acetyl chloride)"}, {"sdf": "07 Molecules/sdf/0f51cbdb89.sdf", "svg": "07 Molecules/_svg/0f51cbdb89.svg", "name": "methoxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/methoxide ion"}, {"sdf": "07 Molecules/sdf/a2104baaba.sdf", "svg": "07 Molecules/_svg/a2104baaba.svg", "name": "tetrahedral alkoxide intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (a210)"}, {"sdf": "07 Molecules/sdf/0f8336d1a9.sdf", "svg": "07 Molecules/_svg/0f8336d1a9.svg", "name": "methyl ethanoate", "role": "product", "dashed": [], "note": "07 Molecules/methyl ethanoate"}, {"sdf": "07 Molecules/sdf/825a95e02d.sdf", "svg": "07 Molecules/_svg/825a95e02d.svg", "name": "chloride ion", "role": "product", "dashed": [], "note": "07 Molecules/chloride ion – conjugate base"}]}, {"id": "ch21-socl2-acid-chloride", "name": "Conversion of a carboxylic acid into an acid chloride with thionyl chloride", "mols": [{"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic acid", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/51ef0f7d6a.sdf", "svg": "07 Molecules/_svg/51ef0f7d6a.svg", "name": "thionyl chloride", "role": "reagent", "dashed": [], "note": "07 Molecules/thionyl chloride"}, {"sdf": "07 Molecules/sdf/3eff7dd768.sdf", "svg": "07 Molecules/_svg/3eff7dd768.svg", "name": "acyl chlorosulfite", "role": "intermediate", "dashed": [], "note": "07 Molecules/acyl chlorosulfite"}, {"sdf": "07 Molecules/sdf/d0375f5ac5.sdf", "svg": "07 Molecules/_svg/d0375f5ac5.svg", "name": "hydrogen chloride", "role": "product", "dashed": [], "note": "07 Molecules/hydrogen chloride (Brønsted–Lowry acid)"}, {"sdf": "07 Molecules/sdf/825a95e02d.sdf", "svg": "07 Molecules/_svg/825a95e02d.svg", "name": "chloride ion", "role": "reagent", "dashed": [], "note": "07 Molecules/chloride ion – conjugate base"}, {"sdf": "07 Molecules/sdf/43417e962d.sdf", "svg": "07 Molecules/_svg/43417e962d.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (4341)"}, {"sdf": "07 Molecules/sdf/86fdcb62ab.sdf", "svg": "07 Molecules/_svg/86fdcb62ab.svg", "name": "ethanoyl chloride", "role": "product", "dashed": [], "note": "07 Molecules/ethanoyl chloride (acetyl chloride)"}, {"sdf": "07 Molecules/sdf/43a75e4a55.sdf", "svg": "07 Molecules/_svg/43a75e4a55.svg", "name": "sulfur dioxide", "role": "product", "dashed": [], "note": "07 Molecules/sulfur dioxide"}]}, {"id": "ch21-fischer-esterification", "name": "Fischer esterification: ethanoic acid + methanol (acid-catalysed)", "mols": [{"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic acid", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid catalyst)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/2680f847d0.sdf", "svg": "07 Molecules/_svg/2680f847d0.svg", "name": "protonated ethanoic acid", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated ethanoic acid"}, {"sdf": "07 Molecules/sdf/550729bf89.sdf", "svg": "07 Molecules/_svg/550729bf89.svg", "name": "methanol", "role": "reagent", "dashed": [], "note": "07 Molecules/methanol"}, {"sdf": "07 Molecules/sdf/04a6e6a28b.sdf", "svg": "07 Molecules/_svg/04a6e6a28b.svg", "name": "protonated tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated tetrahedral intermediate (04a6)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/d26f431ccf.sdf", "svg": "07 Molecules/_svg/d26f431ccf.svg", "name": "neutral tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/neutral tetrahedral intermediate (d26f)"}, {"sdf": "07 Molecules/sdf/3a0a10cb38.sdf", "svg": "07 Molecules/_svg/3a0a10cb38.svg", "name": "tetrahedral intermediate with –OH2⁺", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate with –OH2⁺"}, {"sdf": "07 Molecules/sdf/712167b3c4.sdf", "svg": "07 Molecules/_svg/712167b3c4.svg", "name": "protonated ester", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated ester (7121)"}, {"sdf": "07 Molecules/sdf/0f8336d1a9.sdf", "svg": "07 Molecules/_svg/0f8336d1a9.svg", "name": "methyl ethanoate", "role": "product", "dashed": [], "note": "07 Molecules/methyl ethanoate"}]}, {"id": "ch21-dcc-amide-formation", "name": "Amide formation from a carboxylic acid and an amine using DCC", "mols": [{"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic acid", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/214c023d3f.sdf", "svg": "07 Molecules/_svg/214c023d3f.svg", "name": "DCC (dicyclohexylcarbodiimide)", "role": "reagent", "dashed": [], "note": "07 Molecules/DCC (dicyclohexylcarbodiimide)"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/053574064a.sdf", "svg": "07 Molecules/_svg/053574064a.svg", "name": "protonated DCC", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated DCC"}, {"sdf": "07 Molecules/sdf/9cd8a49822.sdf", "svg": "07 Molecules/_svg/9cd8a49822.svg", "name": "O-acylisourea", "role": "intermediate", "dashed": [], "note": "07 Molecules/O-acylisourea"}, {"sdf": "07 Molecules/sdf/5065f3689a.sdf", "svg": "07 Molecules/_svg/5065f3689a.svg", "name": "methylamine", "role": "reagent", "dashed": [], "note": "07 Molecules/methylamine (truncated model of the lysine side chain)"}, {"sdf": "07 Molecules/sdf/c342d6fa7a.sdf", "svg": "07 Molecules/_svg/c342d6fa7a.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (c342)"}, {"sdf": "07 Molecules/sdf/2f7e37956b.sdf", "svg": "07 Molecules/_svg/2f7e37956b.svg", "name": "N-protonated amide", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-protonated amide (2f7e)"}, {"sdf": "07 Molecules/sdf/606a9ad9aa.sdf", "svg": "07 Molecules/_svg/606a9ad9aa.svg", "name": "N-methylethanamide", "role": "product", "dashed": [], "note": "07 Molecules/N-methylethanamide"}]}, {"id": "ch21-lialh4-acid-reduction", "name": "Reduction of a carboxylic acid to a primary alcohol by LiAlH4", "mols": [{"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic acid", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/bf9231575a.sdf", "svg": "07 Molecules/_svg/bf9231575a.svg", "name": "hydride ion (from LiAlH4)", "role": "reagent", "dashed": [], "note": "07 Molecules/hydride ion (from NaH)"}, {"sdf": "07 Molecules/sdf/40b2891efb.sdf", "svg": "07 Molecules/_svg/40b2891efb.svg", "name": "hydrogen", "role": "product", "dashed": [], "note": "07 Molecules/hydrogen"}, {"sdf": "07 Molecules/sdf/be026dec96.sdf", "svg": "07 Molecules/_svg/be026dec96.svg", "name": "aluminium carboxylate (O–AlH3⁻ model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/aluminium carboxylate (O–AlH3⁻ model)"}, {"sdf": "07 Molecules/sdf/ef7afc7c03.sdf", "svg": "07 Molecules/_svg/ef7afc7c03.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (ef7a)"}, {"sdf": "07 Molecules/sdf/df269a697b.sdf", "svg": "07 Molecules/_svg/df269a697b.svg", "name": "ethanal (not isolated)", "role": "intermediate", "dashed": [], "note": "07 Molecules/ethanal (acetaldehyde)"}, {"sdf": "07 Molecules/sdf/845e661eb2.sdf", "svg": "07 Molecules/_svg/845e661eb2.svg", "name": "ethoxide ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/ethoxide (zinc-bound in the enzyme)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid catalyst)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/89b394fd02.sdf", "svg": "07 Molecules/_svg/89b394fd02.svg", "name": "ethanol", "role": "product", "dashed": [], "note": "07 Molecules/ethanol (H₄ = pro-R hydrogen)"}]}, {"id": "ch21-acyl-adenylate-acyl-coa", "name": "Activation of a fatty acid by ATP and formation of an acyl CoA (truncated model)", "mols": [{"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate (fatty-acid carboxylate model)", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/44b513fac4.sdf", "svg": "07 Molecules/_svg/44b513fac4.svg", "name": "ATP (truncated model: adenosine = CH3)", "role": "reagent", "dashed": [], "note": "07 Molecules/ATP (truncated model - adenosine = CH3)"}, {"sdf": "07 Molecules/sdf/4502d537de.sdf", "svg": "07 Molecules/_svg/4502d537de.svg", "name": "pentacoordinate phosphorus intermediate (truncated)", "role": "intermediate", "dashed": [], "note": "07 Molecules/pentacoordinate phosphorus intermediate (truncated)"}, {"sdf": "07 Molecules/sdf/da3b4d5024.sdf", "svg": "07 Molecules/_svg/da3b4d5024.svg", "name": "acyl adenylate (truncated)", "role": "intermediate", "dashed": [], "note": "07 Molecules/acyl adenylate (truncated)"}, {"sdf": "07 Molecules/sdf/42be60e2f5.sdf", "svg": "07 Molecules/_svg/42be60e2f5.svg", "name": "coenzyme A (truncated model: ethanethiol)", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanethiol"}, {"sdf": "07 Molecules/sdf/b51a60734d.sdf", "svg": "07 Molecules/_svg/b51a60734d.svg", "name": "enzyme base B: (modelled as NH3)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ammonia (base)"}, {"sdf": "07 Molecules/sdf/782d786bbc.sdf", "svg": "07 Molecules/_svg/782d786bbc.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (782d)"}, {"sdf": "07 Molecules/sdf/94e54923ac.sdf", "svg": "07 Molecules/_svg/94e54923ac.svg", "name": "acyl CoA thioester (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/acyl CoA thioester (truncated)"}, {"sdf": "07 Molecules/sdf/0333fabb60.sdf", "svg": "07 Molecules/_svg/0333fabb60.svg", "name": "AMP (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/AMP (truncated)"}]}, {"id": "ch21-acid-chloride-hydrolysis", "name": "Hydrolysis of an acid chloride by water", "mols": [{"sdf": "07 Molecules/sdf/86fdcb62ab.sdf", "svg": "07 Molecules/_svg/86fdcb62ab.svg", "name": "ethanoyl chloride", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanoyl chloride (acetyl chloride)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/7ccbc8414f.sdf", "svg": "07 Molecules/_svg/7ccbc8414f.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (7ccb)"}, {"sdf": "07 Molecules/sdf/49ff4e6593.sdf", "svg": "07 Molecules/_svg/49ff4e6593.svg", "name": "protonated acid", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated acid"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic acid", "role": "product", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/825a95e02d.sdf", "svg": "07 Molecules/_svg/825a95e02d.svg", "name": "chloride ion", "role": "product", "dashed": [], "note": "07 Molecules/chloride ion – conjugate base"}]}, {"id": "ch21-acid-chloride-alcoholysis", "name": "Ester formation: benzoyl chloride + propan-2-ol (pyridine)", "mols": [{"sdf": "07 Molecules/sdf/53b666fdfb.sdf", "svg": "07 Molecules/_svg/53b666fdfb.svg", "name": "benzoyl chloride", "role": "reactant", "dashed": [], "note": "07 Molecules/benzoyl chloride"}, {"sdf": "07 Molecules/sdf/35326b933c.sdf", "svg": "07 Molecules/_svg/35326b933c.svg", "name": "propan-2-ol", "role": "reagent", "dashed": [], "note": "07 Molecules/propan-2-ol"}, {"sdf": "07 Molecules/sdf/7e950028d4.sdf", "svg": "07 Molecules/_svg/7e950028d4.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (7e95)"}, {"sdf": "07 Molecules/sdf/a2c1e60bda.sdf", "svg": "07 Molecules/_svg/a2c1e60bda.svg", "name": "protonated ester", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated ester (a2c1)"}, {"sdf": "07 Molecules/sdf/6e858b26e5.sdf", "svg": "07 Molecules/_svg/6e858b26e5.svg", "name": "pyridine", "role": "reagent", "dashed": [], "note": "07 Molecules/pyridine"}, {"sdf": "07 Molecules/sdf/4cfc9936a1.sdf", "svg": "07 Molecules/_svg/4cfc9936a1.svg", "name": "propan-2-yl benzoate (isopropyl benzoate)", "role": "product", "dashed": [], "note": "07 Molecules/propan-2-yl benzoate (isopropyl benzoate)"}, {"sdf": "07 Molecules/sdf/632f16228e.sdf", "svg": "07 Molecules/_svg/632f16228e.svg", "name": "pyridinium ion", "role": "product", "dashed": [], "note": "07 Molecules/pyridinium ion"}]}, {"id": "ch21-acid-chloride-aminolysis", "name": "Amide formation: propanoyl chloride + methylamine (2 equivalents)", "mols": [{"sdf": "07 Molecules/sdf/e7f43e6ac4.sdf", "svg": "07 Molecules/_svg/e7f43e6ac4.svg", "name": "propanoyl chloride", "role": "reactant", "dashed": [], "note": "07 Molecules/propanoyl chloride"}, {"sdf": "07 Molecules/sdf/5065f3689a.sdf", "svg": "07 Molecules/_svg/5065f3689a.svg", "name": "methylamine", "role": "reagent", "dashed": [], "note": "07 Molecules/methylamine (truncated model of the lysine side chain)"}, {"sdf": "07 Molecules/sdf/d8003bfe7d.sdf", "svg": "07 Molecules/_svg/d8003bfe7d.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (d800)"}, {"sdf": "07 Molecules/sdf/200a4ff00f.sdf", "svg": "07 Molecules/_svg/200a4ff00f.svg", "name": "N-protonated amide", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-protonated amide (200a)"}, {"sdf": "07 Molecules/sdf/2e39665221.sdf", "svg": "07 Molecules/_svg/2e39665221.svg", "name": "N-methylpropanamide", "role": "product", "dashed": [], "note": "07 Molecules/N-methylpropanamide"}, {"sdf": "07 Molecules/sdf/e86672e710.sdf", "svg": "07 Molecules/_svg/e86672e710.svg", "name": "methylammonium ion", "role": "product", "dashed": [], "note": "07 Molecules/enzyme acid H–A (modelled as methylammonium)"}]}, {"id": "ch21-anhydride-from-acid-chloride", "name": "Acid anhydride formation: ethanoyl chloride + ethanoate ion", "mols": [{"sdf": "07 Molecules/sdf/86fdcb62ab.sdf", "svg": "07 Molecules/_svg/86fdcb62ab.svg", "name": "ethanoyl chloride", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanoyl chloride (acetyl chloride)"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate ion", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/f225ad3c0f.sdf", "svg": "07 Molecules/_svg/f225ad3c0f.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (f225)"}, {"sdf": "07 Molecules/sdf/8eb4d65807.sdf", "svg": "07 Molecules/_svg/8eb4d65807.svg", "name": "ethanoic anhydride", "role": "product", "dashed": [], "note": "07 Molecules/ethanoic anhydride"}, {"sdf": "07 Molecules/sdf/825a95e02d.sdf", "svg": "07 Molecules/_svg/825a95e02d.svg", "name": "chloride ion", "role": "product", "dashed": [], "note": "07 Molecules/chloride ion – conjugate base"}]}, {"id": "ch21-acid-chloride-lialh4", "name": "Reduction of an acid chloride to a primary alcohol by LiAlH4", "mols": [{"sdf": "07 Molecules/sdf/53b666fdfb.sdf", "svg": "07 Molecules/_svg/53b666fdfb.svg", "name": "benzoyl chloride", "role": "reactant", "dashed": [], "note": "07 Molecules/benzoyl chloride"}, {"sdf": "07 Molecules/sdf/bf9231575a.sdf", "svg": "07 Molecules/_svg/bf9231575a.svg", "name": "hydride ion (from LiAlH4)", "role": "reagent", "dashed": [], "note": "07 Molecules/hydride ion (from NaH)"}, {"sdf": "07 Molecules/sdf/805e198db0.sdf", "svg": "07 Molecules/_svg/805e198db0.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (805e)"}, {"sdf": "07 Molecules/sdf/da3341b60b.sdf", "svg": "07 Molecules/_svg/da3341b60b.svg", "name": "benzaldehyde", "role": "intermediate", "dashed": [], "note": "07 Molecules/benzaldehyde"}, {"sdf": "07 Molecules/sdf/a05a4eafe0.sdf", "svg": "07 Molecules/_svg/a05a4eafe0.svg", "name": "phenylmethoxide (alkoxide)", "role": "intermediate", "dashed": [], "note": "07 Molecules/phenylmethoxide"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid catalyst)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/24703bb682.sdf", "svg": "07 Molecules/_svg/24703bb682.svg", "name": "phenylmethanol (benzyl alcohol)", "role": "product", "dashed": [], "note": "07 Molecules/phenylmethanol (benzyl alcohol)"}]}, {"id": "ch21-acid-chloride-grignard", "name": "Acid chloride + 2 equivalents of Grignard reagent → tertiary alcohol", "mols": [{"sdf": "07 Molecules/sdf/53b666fdfb.sdf", "svg": "07 Molecules/_svg/53b666fdfb.svg", "name": "benzoyl chloride", "role": "reactant", "dashed": [], "note": "07 Molecules/benzoyl chloride"}, {"sdf": "07 Molecules/sdf/ca947eaf1a.sdf", "svg": "07 Molecules/_svg/ca947eaf1a.svg", "name": "methyl carbanion (from CH3MgBr)", "role": "reagent", "dashed": [], "note": "07 Molecules/methyl carbanion (from CH3MgBr)"}, {"sdf": "07 Molecules/sdf/c07a60bf19.sdf", "svg": "07 Molecules/_svg/c07a60bf19.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (c07a)"}, {"sdf": "07 Molecules/sdf/33134a8efc.sdf", "svg": "07 Molecules/_svg/33134a8efc.svg", "name": "phenylethanone (not isolated)", "role": "intermediate", "dashed": [], "note": "07 Molecules/1-phenylethan-1-one (acetophenone)"}, {"sdf": "07 Molecules/sdf/3c4e8deecc.sdf", "svg": "07 Molecules/_svg/3c4e8deecc.svg", "name": "tertiary alkoxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/tertiary alkoxide (3c4e)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid catalyst)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/4e2582d0e3.sdf", "svg": "07 Molecules/_svg/4e2582d0e3.svg", "name": "2-phenylpropan-2-ol", "role": "product", "dashed": [], "note": "07 Molecules/2-phenylpropan-2-ol"}]}, {"id": "ch21-gilman-ketone", "name": "Ketone synthesis: acid chloride + lithium dimethylcopper (Gilman reagent)", "mols": [{"sdf": "07 Molecules/sdf/53b666fdfb.sdf", "svg": "07 Molecules/_svg/53b666fdfb.svg", "name": "benzoyl chloride", "role": "reactant", "dashed": [], "note": "07 Molecules/benzoyl chloride"}, {"sdf": "07 Molecules/sdf/257720a972.sdf", "svg": "07 Molecules/_svg/257720a972.svg", "name": "dimethylcuprate ion (Gilman reagent)", "role": "reagent", "dashed": [], "note": "07 Molecules/dimethylcuprate anion (Gilman reagent, Li+ omitted)"}, {"sdf": "07 Molecules/sdf/f6076d9d42.sdf", "svg": "07 Molecules/_svg/f6076d9d42.svg", "name": "acyl dimethylcopper intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/acyl dimethylcopper intermediate"}, {"sdf": "07 Molecules/sdf/33134a8efc.sdf", "svg": "07 Molecules/_svg/33134a8efc.svg", "name": "phenylethanone (acetophenone)", "role": "product", "dashed": [], "note": "07 Molecules/1-phenylethan-1-one (acetophenone)"}, {"sdf": "07 Molecules/sdf/11472d790e.sdf", "svg": "07 Molecules/_svg/11472d790e.svg", "name": "methylcopper", "role": "product", "dashed": [], "note": "07 Molecules/methylcopper"}]}, {"id": "ch21-anhydride-aminolysis-paracetamol", "name": "Synthesis of paracetamol (acetaminophen): 4-aminophenol + ethanoic anhydride", "mols": [{"sdf": "07 Molecules/sdf/8eb4d65807.sdf", "svg": "07 Molecules/_svg/8eb4d65807.svg", "name": "ethanoic anhydride", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanoic anhydride"}, {"sdf": "07 Molecules/sdf/99932813f3.sdf", "svg": "07 Molecules/_svg/99932813f3.svg", "name": "4-aminophenol", "role": "reagent", "dashed": [], "note": "07 Molecules/4-aminophenol"}, {"sdf": "07 Molecules/sdf/a9cd6b5f88.sdf", "svg": "07 Molecules/_svg/a9cd6b5f88.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (a9cd)"}, {"sdf": "07 Molecules/sdf/32f3f77a47.sdf", "svg": "07 Molecules/_svg/32f3f77a47.svg", "name": "N-protonated amide", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-protonated amide (32f3)"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate ion", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/5b63f82289.sdf", "svg": "07 Molecules/_svg/5b63f82289.svg", "name": "paracetamol (N-(4-hydroxyphenyl)ethanamide)", "role": "product", "dashed": [], "note": "07 Molecules/paracetamol (N-(4-hydroxyphenyl)ethanamide)"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic acid", "role": "product", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}]}, {"id": "ch21-anhydride-alcoholysis-aspirin", "name": "Synthesis of aspirin: 2-hydroxybenzoic acid + ethanoic anhydride", "mols": [{"sdf": "07 Molecules/sdf/8eb4d65807.sdf", "svg": "07 Molecules/_svg/8eb4d65807.svg", "name": "ethanoic anhydride", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanoic anhydride"}, {"sdf": "07 Molecules/sdf/060d1b49f7.sdf", "svg": "07 Molecules/_svg/060d1b49f7.svg", "name": "2-hydroxybenzoic acid (salicylic acid)", "role": "reagent", "dashed": [], "note": "07 Molecules/2-hydroxybenzoic acid (salicylic acid)"}, {"sdf": "07 Molecules/sdf/b5e43ab742.sdf", "svg": "07 Molecules/_svg/b5e43ab742.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (b5e4)"}, {"sdf": "07 Molecules/sdf/be8e6777db.sdf", "svg": "07 Molecules/_svg/be8e6777db.svg", "name": "protonated ester", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated ester (be8e)"}, {"sdf": "07 Molecules/sdf/06563901b1.sdf", "svg": "07 Molecules/_svg/06563901b1.svg", "name": "aspirin (2-ethanoyloxybenzoic acid)", "role": "product", "dashed": [], "note": "07 Molecules/aspirin (2-ethanoyloxybenzoic acid)"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic acid", "role": "product", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}]}, {"id": "ch21-saponification", "name": "Saponification: base hydrolysis of ethyl ethanoate", "mols": [{"sdf": "07 Molecules/sdf/9c82a341e1.sdf", "svg": "07 Molecules/_svg/9c82a341e1.svg", "name": "ethyl ethanoate", "role": "reactant", "dashed": [], "note": "07 Molecules/ethyl ethanoate"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/0af86756fa.sdf", "svg": "07 Molecules/_svg/0af86756fa.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (0af8)"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic acid", "role": "intermediate", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/845e661eb2.sdf", "svg": "07 Molecules/_svg/845e661eb2.svg", "name": "ethoxide ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/ethoxide (zinc-bound in the enzyme)"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid catalyst)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}]}, {"id": "ch21-acid-ester-hydrolysis", "name": "Acid-catalysed hydrolysis of methyl ethanoate (reverse of Fischer esterification)", "mols": [{"sdf": "07 Molecules/sdf/0f8336d1a9.sdf", "svg": "07 Molecules/_svg/0f8336d1a9.svg", "name": "methyl ethanoate", "role": "reactant", "dashed": [], "note": "07 Molecules/methyl ethanoate"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid catalyst)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/712167b3c4.sdf", "svg": "07 Molecules/_svg/712167b3c4.svg", "name": "protonated ester", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated ester (7121)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/3a0a10cb38.sdf", "svg": "07 Molecules/_svg/3a0a10cb38.svg", "name": "protonated tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate with –OH2⁺"}, {"sdf": "07 Molecules/sdf/d26f431ccf.sdf", "svg": "07 Molecules/_svg/d26f431ccf.svg", "name": "neutral tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/neutral tetrahedral intermediate (d26f)"}, {"sdf": "07 Molecules/sdf/04a6e6a28b.sdf", "svg": "07 Molecules/_svg/04a6e6a28b.svg", "name": "tetrahedral intermediate with –O⁺(H)CH3", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated tetrahedral intermediate (04a6)"}, {"sdf": "07 Molecules/sdf/2680f847d0.sdf", "svg": "07 Molecules/_svg/2680f847d0.svg", "name": "protonated acid", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated ethanoic acid"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic acid", "role": "product", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}]}, {"id": "ch21-ester-lialh4", "name": "Reduction of an ester to primary alcohols by LiAlH4", "mols": [{"sdf": "07 Molecules/sdf/cdc5d39e9c.sdf", "svg": "07 Molecules/_svg/cdc5d39e9c.svg", "name": "methyl propanoate", "role": "reactant", "dashed": [], "note": "07 Molecules/methyl propanoate"}, {"sdf": "07 Molecules/sdf/bf9231575a.sdf", "svg": "07 Molecules/_svg/bf9231575a.svg", "name": "hydride ion (from LiAlH4)", "role": "reagent", "dashed": [], "note": "07 Molecules/hydride ion (from NaH)"}, {"sdf": "07 Molecules/sdf/5b4a0ca88d.sdf", "svg": "07 Molecules/_svg/5b4a0ca88d.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (5b4a)"}, {"sdf": "07 Molecules/sdf/72e102d3b3.sdf", "svg": "07 Molecules/_svg/72e102d3b3.svg", "name": "propanal (not isolated)", "role": "intermediate", "dashed": [], "note": "07 Molecules/propanal (not isolated)"}, {"sdf": "07 Molecules/sdf/857ead5d72.sdf", "svg": "07 Molecules/_svg/857ead5d72.svg", "name": "propoxide ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/propoxide ion"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid catalyst)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/59d8b57bbf.sdf", "svg": "07 Molecules/_svg/59d8b57bbf.svg", "name": "propan-1-ol", "role": "product", "dashed": [], "note": "07 Molecules/propan-1-ol"}, {"sdf": "07 Molecules/sdf/550729bf89.sdf", "svg": "07 Molecules/_svg/550729bf89.svg", "name": "methanol", "role": "product", "dashed": [], "note": "07 Molecules/methanol"}]}, {"id": "ch21-ester-dibah", "name": "Partial reduction of an ester to an aldehyde with DIBAH at −78 °C", "mols": [{"sdf": "07 Molecules/sdf/6f7ea36994.sdf", "svg": "07 Molecules/_svg/6f7ea36994.svg", "name": "ethyl dodecanoate", "role": "reactant", "dashed": [], "note": "07 Molecules/ethyl dodecanoate"}, {"sdf": "07 Molecules/sdf/bf9231575a.sdf", "svg": "07 Molecules/_svg/bf9231575a.svg", "name": "hydride (from DIBAH, (i-Bu)2AlH)", "role": "reagent", "dashed": [], "note": "07 Molecules/hydride ion (from NaH)"}, {"sdf": "07 Molecules/sdf/0d2d673d81.sdf", "svg": "07 Molecules/_svg/0d2d673d81.svg", "name": "tetrahedral alkoxide (stable at −78 °C)", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral alkoxide (stable at −78 °C)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid catalyst)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/f3b3d27e4f.sdf", "svg": "07 Molecules/_svg/f3b3d27e4f.svg", "name": "protonated intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated intermediate"}, {"sdf": "07 Molecules/sdf/0723ab7a71.sdf", "svg": "07 Molecules/_svg/0723ab7a71.svg", "name": "dodecanal", "role": "product", "dashed": [], "note": "07 Molecules/dodecanal"}, {"sdf": "07 Molecules/sdf/89b394fd02.sdf", "svg": "07 Molecules/_svg/89b394fd02.svg", "name": "ethanol", "role": "product", "dashed": [], "note": "07 Molecules/ethanol (H₄ = pro-R hydrogen)"}]}, {"id": "ch21-ester-grignard", "name": "Ester + 2 equivalents of Grignard reagent → tertiary alcohol", "mols": [{"sdf": "07 Molecules/sdf/9c82a341e1.sdf", "svg": "07 Molecules/_svg/9c82a341e1.svg", "name": "ethyl ethanoate", "role": "reactant", "dashed": [], "note": "07 Molecules/ethyl ethanoate"}, {"sdf": "07 Molecules/sdf/6f8ef70d3f.sdf", "svg": "07 Molecules/_svg/6f8ef70d3f.svg", "name": "phenyl carbanion (from C6H5MgBr)", "role": "reagent", "dashed": [], "note": "07 Molecules/phenyl carbanion (from C6H5MgBr)"}, {"sdf": "07 Molecules/sdf/66ec2fd0fa.sdf", "svg": "07 Molecules/_svg/66ec2fd0fa.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (66ec)"}, {"sdf": "07 Molecules/sdf/33134a8efc.sdf", "svg": "07 Molecules/_svg/33134a8efc.svg", "name": "phenylethanone", "role": "intermediate", "dashed": [], "note": "07 Molecules/1-phenylethan-1-one (acetophenone)"}, {"sdf": "07 Molecules/sdf/631b495a61.sdf", "svg": "07 Molecules/_svg/631b495a61.svg", "name": "tertiary alkoxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/tertiary alkoxide (631b)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid catalyst)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/d1b5064248.sdf", "svg": "07 Molecules/_svg/d1b5064248.svg", "name": "1,1-diphenylethanol", "role": "product", "dashed": [], "note": "07 Molecules/1,1-diphenylethanol"}]}, {"id": "ch21-amide-acid-hydrolysis", "name": "Acid hydrolysis of an amide (ethanamide)", "mols": [{"sdf": "07 Molecules/sdf/7dc2217bd8.sdf", "svg": "07 Molecules/_svg/7dc2217bd8.svg", "name": "ethanamide", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanamide (acetamide)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid catalyst)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/13834dba9b.sdf", "svg": "07 Molecules/_svg/13834dba9b.svg", "name": "O-protonated amide", "role": "intermediate", "dashed": [], "note": "07 Molecules/O-protonated amide"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/f9e1af8d56.sdf", "svg": "07 Molecules/_svg/f9e1af8d56.svg", "name": "protonated tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (f9e1)"}, {"sdf": "07 Molecules/sdf/67fde07393.sdf", "svg": "07 Molecules/_svg/67fde07393.svg", "name": "neutral tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/neutral tetrahedral intermediate (67fd)"}, {"sdf": "07 Molecules/sdf/d206ca4ad1.sdf", "svg": "07 Molecules/_svg/d206ca4ad1.svg", "name": "tetrahedral intermediate with –NH3⁺", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate with –NH3⁺"}, {"sdf": "07 Molecules/sdf/2680f847d0.sdf", "svg": "07 Molecules/_svg/2680f847d0.svg", "name": "protonated acid", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated ethanoic acid"}, {"sdf": "07 Molecules/sdf/b51a60734d.sdf", "svg": "07 Molecules/_svg/b51a60734d.svg", "name": "ammonia", "role": "intermediate", "dashed": [], "note": "07 Molecules/ammonia (base)"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic acid", "role": "product", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/df10cbaf2b.sdf", "svg": "07 Molecules/_svg/df10cbaf2b.svg", "name": "ammonium ion", "role": "product", "dashed": [], "note": "07 Molecules/ammonium ion – conjugate acid"}]}, {"id": "ch21-amide-base-hydrolysis", "name": "Base hydrolysis of an amide (ethanamide)", "mols": [{"sdf": "07 Molecules/sdf/7dc2217bd8.sdf", "svg": "07 Molecules/_svg/7dc2217bd8.svg", "name": "ethanamide", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanamide (acetamide)"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/1c6a52469b.sdf", "svg": "07 Molecules/_svg/1c6a52469b.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (1c6a)"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic acid", "role": "intermediate", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/e5afc2c09e.sdf", "svg": "07 Molecules/_svg/e5afc2c09e.svg", "name": "amide ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/amide ion"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate ion", "role": "product", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/b51a60734d.sdf", "svg": "07 Molecules/_svg/b51a60734d.svg", "name": "ammonia", "role": "product", "dashed": [], "note": "07 Molecules/ammonia (base)"}]}, {"id": "ch21-amide-lialh4-reduction", "name": "Reduction of an amide to an amine by LiAlH4", "mols": [{"sdf": "07 Molecules/sdf/606a9ad9aa.sdf", "svg": "07 Molecules/_svg/606a9ad9aa.svg", "name": "N-methylethanamide", "role": "reactant", "dashed": [], "note": "07 Molecules/N-methylethanamide"}, {"sdf": "07 Molecules/sdf/bf9231575a.sdf", "svg": "07 Molecules/_svg/bf9231575a.svg", "name": "hydride ion (from LiAlH4)", "role": "reagent", "dashed": [], "note": "07 Molecules/hydride ion (from NaH)"}, {"sdf": "07 Molecules/sdf/ff1bf601da.sdf", "svg": "07 Molecules/_svg/ff1bf601da.svg", "name": "tetrahedral O–aluminate intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral O–aluminate intermediate"}, {"sdf": "07 Molecules/sdf/f8ea893d8d.sdf", "svg": "07 Molecules/_svg/f8ea893d8d.svg", "name": "iminium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/iminium ion (f8ea)"}, {"sdf": "07 Molecules/sdf/59b0781aac.sdf", "svg": "07 Molecules/_svg/59b0781aac.svg", "name": "N-methylethanamine (ethylmethylamine)", "role": "product", "dashed": [], "note": "07 Molecules/N-methylethanamine (ethylmethylamine)"}]}, {"id": "ch21-acetyl-coa-aminolysis", "name": "Biological aminolysis: glucosamine + acetyl CoA → N-acetylglucosamine (truncated model)", "mols": [{"sdf": "07 Molecules/sdf/94e54923ac.sdf", "svg": "07 Molecules/_svg/94e54923ac.svg", "name": "acetyl CoA (truncated model)", "role": "reactant", "dashed": [], "note": "07 Molecules/acyl CoA thioester (truncated)"}, {"sdf": "07 Molecules/sdf/57516d5619.sdf", "svg": "07 Molecules/_svg/57516d5619.svg", "name": "glucosamine (truncated model)", "role": "reagent", "dashed": [], "note": "07 Molecules/glucosamine (truncated model)"}, {"sdf": "07 Molecules/sdf/20ffdcbd17.sdf", "svg": "07 Molecules/_svg/20ffdcbd17.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (20ff)"}, {"sdf": "07 Molecules/sdf/5e935c3b51.sdf", "svg": "07 Molecules/_svg/5e935c3b51.svg", "name": "N-protonated amide", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-protonated amide (5e93)"}, {"sdf": "07 Molecules/sdf/5ac4294d1f.sdf", "svg": "07 Molecules/_svg/5ac4294d1f.svg", "name": "CoA thiolate (truncated)", "role": "intermediate", "dashed": [], "note": "07 Molecules/ethanethiolate ion"}, {"sdf": "07 Molecules/sdf/a053a574d1.sdf", "svg": "07 Molecules/_svg/a053a574d1.svg", "name": "N-acetylglucosamine (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/N-acetylglucosamine (truncated)"}, {"sdf": "07 Molecules/sdf/42be60e2f5.sdf", "svg": "07 Molecules/_svg/42be60e2f5.svg", "name": "HSCoA (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/ethanethiol"}]}, {"id": "ch21-hmg-coa-nadph-reduction", "name": "Partial reduction of HMG-CoA to mevaldehyde by NADPH (truncated model)", "mols": [{"sdf": "07 Molecules/sdf/6f99667765.sdf", "svg": "07 Molecules/_svg/6f99667765.svg", "name": "NADPH (truncated model: 1-methyl-1,4-dihydronicotinamide)", "role": "reagent", "dashed": [], "note": "07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)"}, {"sdf": "07 Molecules/sdf/f60edf15ae.sdf", "svg": "07 Molecules/_svg/f60edf15ae.svg", "name": "HMG-CoA (truncated: CoA = ethyl)", "role": "reactant", "dashed": [], "note": "07 Molecules/HMG-CoA (truncated - CoA = ethyl)"}, {"sdf": "07 Molecules/sdf/3a1515a0f7.sdf", "svg": "07 Molecules/_svg/3a1515a0f7.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (3a15)"}, {"sdf": "07 Molecules/sdf/b975f30df6.sdf", "svg": "07 Molecules/_svg/b975f30df6.svg", "name": "mevaldehyde", "role": "product", "dashed": [], "note": "07 Molecules/mevaldehyde"}, {"sdf": "07 Molecules/sdf/42be60e2f5.sdf", "svg": "07 Molecules/_svg/42be60e2f5.svg", "name": "HSCoA (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/ethanethiol"}]}, {"id": "ch21-carboxylate-sn2-ester", "name": "Ester formation by SN2 reaction of a carboxylate with a primary alkyl halide", "mols": [{"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate ion", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/13844228ea.sdf", "svg": "07 Molecules/_svg/13844228ea.svg", "name": "iodomethane", "role": "reagent", "dashed": [], "note": "07 Molecules/iodomethane"}, {"sdf": "07 Molecules/sdf/c77f59ba8d.sdf", "svg": "07 Molecules/_svg/c77f59ba8d.svg", "name": "SN2 transition state", "role": "transition state", "dashed": [[3, 4], [4, 5]], "note": "07 Molecules/SN2 transition state (c77f)"}, {"sdf": "07 Molecules/sdf/0f8336d1a9.sdf", "svg": "07 Molecules/_svg/0f8336d1a9.svg", "name": "methyl ethanoate", "role": "product", "dashed": [], "note": "07 Molecules/methyl ethanoate"}, {"sdf": "07 Molecules/sdf/7ed00e2896.sdf", "svg": "07 Molecules/_svg/7ed00e2896.svg", "name": "iodide ion", "role": "product", "dashed": [], "note": "07 Molecules/iodide ion"}]}, {"id": "ch21-nylon-66-amide-link", "name": "Step-growth polymerisation: forming one amide link of nylon 6,6", "mols": [{"sdf": "07 Molecules/sdf/fb80d0cb3a.sdf", "svg": "07 Molecules/_svg/fb80d0cb3a.svg", "name": "hexanedioyl dichloride (adipoyl chloride)", "role": "reactant", "dashed": [], "note": "07 Molecules/hexanedioyl dichloride (adipoyl chloride)"}, {"sdf": "07 Molecules/sdf/394d61fd03.sdf", "svg": "07 Molecules/_svg/394d61fd03.svg", "name": "hexane-1,6-diamine", "role": "reactant", "dashed": [], "note": "07 Molecules/hexane-1,6-diamine"}, {"sdf": "07 Molecules/sdf/9541fc7a51.sdf", "svg": "07 Molecules/_svg/9541fc7a51.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (9541)"}, {"sdf": "07 Molecules/sdf/788b31019e.sdf", "svg": "07 Molecules/_svg/788b31019e.svg", "name": "N-protonated amide", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-protonated amide (788b)"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/e49112f0b2.sdf", "svg": "07 Molecules/_svg/e49112f0b2.svg", "name": "dimer with reactive ends (repeat unit –NH(CH2)6NHCO(CH2)4CO–)", "role": "product", "dashed": [], "note": "07 Molecules/dimer with reactive ends (repeat unit –NH(CH2)6NHCO(CH2)4CO–)"}]}, {"id": "ch21-lipase-acyl-enzyme", "name": "Enzymatic ester hydrolysis via an acyl-enzyme intermediate (lipase, truncated model)", "mols": [{"sdf": "07 Molecules/sdf/66035edbca.sdf", "svg": "07 Molecules/_svg/66035edbca.svg", "name": "fat ester (truncated: glycerol monopentanoate)", "role": "reactant", "dashed": [], "note": "07 Molecules/fat ester (truncated - glycerol monopentanoate)"}, {"sdf": "07 Molecules/sdf/550729bf89.sdf", "svg": "07 Molecules/_svg/550729bf89.svg", "name": "serine side chain of lipase (truncated: CH3OH)", "role": "catalyst", "dashed": [], "note": "07 Molecules/methanol"}, {"sdf": "07 Molecules/sdf/527048209c.sdf", "svg": "07 Molecules/_svg/527048209c.svg", "name": "histidine side chain (imidazole)", "role": "catalyst", "dashed": [], "note": "07 Molecules/imidazole (truncated model of enzyme histidine base)"}, {"sdf": "07 Molecules/sdf/87530d8216.sdf", "svg": "07 Molecules/_svg/87530d8216.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (8753)"}, {"sdf": "07 Molecules/sdf/a217540d10.sdf", "svg": "07 Molecules/_svg/a217540d10.svg", "name": "acyl enzyme (truncated)", "role": "intermediate", "dashed": [], "note": "07 Molecules/acyl enzyme (truncated)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/4c4ffd953e.sdf", "svg": "07 Molecules/_svg/4c4ffd953e.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (4c4f)"}, {"sdf": "07 Molecules/sdf/a1c218ff72.sdf", "svg": "07 Molecules/_svg/a1c218ff72.svg", "name": "fatty acid (pentanoic acid model)", "role": "product", "dashed": [], "note": "07 Molecules/fatty acid (pentanoic acid model)"}]}, {"id": "ch21-beta-lactam-transpeptidase", "name": "β-Lactam antibiotic acylating the serine of transpeptidase (truncated model)", "mols": [{"sdf": "07 Molecules/sdf/8196011984.sdf", "svg": "07 Molecules/_svg/8196011984.svg", "name": "β-lactam ring (truncated: 1-methylazetidin-2-one)", "role": "reactant", "dashed": [], "note": "07 Molecules/β-lactam ring (truncated - 1-methylazetidin-2-one)"}, {"sdf": "07 Molecules/sdf/550729bf89.sdf", "svg": "07 Molecules/_svg/550729bf89.svg", "name": "serine of transpeptidase (truncated: CH3OH)", "role": "reagent", "dashed": [], "note": "07 Molecules/methanol"}, {"sdf": "07 Molecules/sdf/527048209c.sdf", "svg": "07 Molecules/_svg/527048209c.svg", "name": "histidine side chain (imidazole)", "role": "catalyst", "dashed": [], "note": "07 Molecules/imidazole (truncated model of enzyme histidine base)"}, {"sdf": "07 Molecules/sdf/4f34ffde8e.sdf", "svg": "07 Molecules/_svg/4f34ffde8e.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (4f34)"}, {"sdf": "07 Molecules/sdf/895637caa3.sdf", "svg": "07 Molecules/_svg/895637caa3.svg", "name": "ring-opened acyl enzyme (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/ring-opened acyl enzyme (truncated)"}]}]})
```


## General nucleophilic acyl substitution: methoxide + ethanoyl chloride

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination)</b> · CH₃O⁻ Na⁺ · methanol, room temperature · §21.2</div>
<div class="mx-eq">CH₃COCl + CH₃O⁻ → CH₃CO₂CH₃ + Cl⁻</div>

The nucleophile adds to the δ+ carbonyl carbon to give a tetrahedral alkoxide intermediate; the C=O then re-forms and expels the best leaving group (Cl⁻). Net result: Nu replaces Y at the acyl carbon (addition then elimination, not SN2).

> [!why] Key points
> Compare aldehydes/ketones (Ch 19): their tetrahedral intermediate has no leaving group (H⁻ and R⁻ are far too basic), so it is protonated instead → addition, not substitution.
> Reactivity: acid chloride > anhydride > thioester > ester > amide.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-general-acyl-substitution"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Nucleophilic addition to the C=O (usually rate-limiting)
> ![[mech-ch21-general-acyl-substitution-s1-c359b6d25c.svg]]
> > [!step] Electrons
> > A lone pair on methoxide O attacks the δ+ carbonyl carbon; the C=O π electrons move onto oxygen. The carbon changes from trigonal planar (sp²) to tetrahedral (sp³).
>
> *3D:* [[07 Molecules/ethanoyl chloride (acetyl chloride)|ethanoyl chloride (acetyl chloride)]] · [[07 Molecules/methoxide ion|methoxide ion]] · [[07 Molecules/tetrahedral intermediate (a210)|tetrahedral alkoxide intermediate]]
>
>
> ### Step 2: Elimination of the leaving group
> ![[mech-ch21-general-acyl-substitution-s2-b74b7d4872.svg]]
> > [!step] Electrons
> > The O⁻ lone pair re-forms the C=O π bond and the C–Cl bonding pair leaves with chlorine as chloride ion (a weak base, so a good leaving group).
>
> *3D:* [[07 Molecules/tetrahedral intermediate (a210)|tetrahedral alkoxide intermediate]] · [[07 Molecules/methyl ethanoate|methyl ethanoate]] · [[07 Molecules/chloride ion – conjugate base|chloride ion]]


## Conversion of a carboxylic acid into an acid chloride with thionyl chloride

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination)</b> · SOCl₂ · warm; often with a little DMF or pyridine; SO₂ and HCl gases escape · §21.3</div>
<div class="mx-eq">CH₃CO₂H + SOCl₂ → CH₃COCl + SO₂ + HCl</div>

The acid OH attacks sulfur, turning –OH into an acyl chlorosulfite (–OS(O)Cl), an excellent leaving group. Chloride then adds to the carbonyl carbon and the tetrahedral intermediate collapses, releasing SO₂ and Cl⁻.

> [!why] Key points
> Both by-products (SO₂, HCl) are gases, so the acid chloride is easy to purify.
> PBr₃ gives acid bromides in the same way; the analogous chlorosulfite route converts alcohols into alkyl chlorides (Section 17.6).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-socl2-acid-chloride"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Acid O attacks sulfur; chloride leaves
> ![[mech-ch21-socl2-acid-chloride-s1-5936c4b433.svg]]
> > [!step] Electrons
> > A lone pair on the OH oxygen forms a bond to the electrophilic S; an S–Cl bonding pair leaves as Cl⁻ (substitution at sulfur, shown in one step).
>
> *3D:* [[07 Molecules/ethanoic (acetic) acid|ethanoic acid]] · [[07 Molecules/thionyl chloride|thionyl chloride]]
>
>
> ### Step 2: Deprotonation gives the acyl chlorosulfite
> ![[mech-ch21-socl2-acid-chloride-s2-1b4b754ad3.svg]]
> > [!step] Electrons
> > Chloride removes the proton from the oxonium oxygen, giving the acyl chlorosulfite and HCl.
>
> *3D:* [[07 Molecules/acyl chlorosulfite|acyl chlorosulfite]] · [[07 Molecules/hydrogen chloride (Brønsted–Lowry acid)|hydrogen chloride]]
>
>
> ### Step 3: Chloride adds to the carbonyl carbon
> ![[mech-ch21-socl2-acid-chloride-s3-4b7df16d6a.svg]]
> > [!step] Electrons
> > Cl⁻ is the nucleophile: it attacks the carbonyl carbon and the C=O π electrons move onto oxygen, giving a tetrahedral intermediate.
>
> *3D:* [[07 Molecules/chloride ion – conjugate base|chloride ion]] · [[07 Molecules/tetrahedral intermediate (4341)|tetrahedral intermediate]]
>
>
> ### Step 4: Collapse: SO2 and Cl⁻ are released
> ![[mech-ch21-socl2-acid-chloride-s4-f7779fcaf9.svg]]
> > [!step] Electrons
> > The C=O re-forms, the C–O bond electrons become a new S=O π bond and the S–Cl bond breaks: the leaving group falls apart into SO2 gas and Cl⁻, which drives the reaction.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (4341)|tetrahedral intermediate]] · [[07 Molecules/ethanoyl chloride (acetyl chloride)|ethanoyl chloride]] · [[07 Molecules/sulfur dioxide|sulfur dioxide]] · [[07 Molecules/chloride ion – conjugate base|chloride ion]]


## Fischer esterification: ethanoic acid + methanol (acid-catalysed)

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), condensation</b> · CH₃OH (excess), H₂SO₄ or HCl (catalyst) · heat under reflux in excess alcohol; all steps reversible (K ≈ 1) · §21.3</div>
<div class="mx-eq">CH₃CO₂H + CH₃OH ⇌ CH₃CO₂CH₃ + H₂O</div>

Protonation of the carbonyl O makes the acid electrophilic enough for the weak alcohol nucleophile; proton transfers convert –OH into –OH₂⁺, which leaves as water. Every step is reversible, so excess alcohol (or removal of water) drives ester formation.

> [!why] Key points
> ¹⁸O labelling: with CH3¹⁸OH the label ends up in the ester, not the water – so the acid's C–OH bond and the alcohol's O–H bond break.
> Limited to cheap liquid alcohols (methyl–butyl esters) used as solvent. Reverse = acid-catalysed ester hydrolysis (Fig. 21.9).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-fischer-esterification"})
```

> [!steps]- Curly arrows · 6 steps
> ### Step 1: Protonation of the carbonyl oxygen
> ![[mech-ch21-fischer-esterification-s1-c0a83aaa59.svg]]
> > [!step] Electrons
> > A lone pair on the C=O oxygen takes a proton from the acid catalyst. The cation is resonance-stabilised and its carbon is much more δ+.
>
> *3D:* [[07 Molecules/ethanoic (acetic) acid|ethanoic acid]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid catalyst)]]
>
>
> ### Step 2: Nucleophilic addition of the alcohol
> ![[mech-ch21-fischer-esterification-s2-9cbbeec88b.svg]]
> > [!step] Electrons
> > A lone pair on the methanol O attacks the carbonyl carbon; the π electrons move onto the protonated oxygen. A tetrahedral intermediate (an oxonium ion) forms.
>
> *3D:* [[07 Molecules/protonated ethanoic acid|protonated ethanoic acid]] · [[07 Molecules/methanol|methanol]]
>
>
> ### Step 3: Deprotonation of the added oxygen
> ![[mech-ch21-fischer-esterification-s3-b9aa602b54.svg]]
> > [!step] Electrons
> > A solvent molecule removes the proton from the oxonium oxygen, giving the neutral tetrahedral intermediate.
>
> *3D:* [[07 Molecules/protonated tetrahedral intermediate (04a6)|protonated tetrahedral intermediate]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 4: Protonation of an –OH to make a good leaving group
> ![[mech-ch21-fischer-esterification-s4-a72d8c537f.svg]]
> > [!step] Electrons
> > One OH takes a proton; –OH2⁺ can leave as neutral water (OH⁻ itself is a poor leaving group).
>
> *3D:* [[07 Molecules/neutral tetrahedral intermediate (d26f)|neutral tetrahedral intermediate]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid catalyst)]]
>
>
> ### Step 5: Loss of water
> ![[mech-ch21-fischer-esterification-s5-4fbfc190d1.svg]]
> > [!step] Electrons
> > A lone pair on the remaining OH pushes in to re-form C=O and water is expelled.
>
> *3D:* [[07 Molecules/tetrahedral intermediate with –OH2⁺|tetrahedral intermediate with –OH2⁺]]
>
>
> ### Step 6: Deprotonation regenerates the catalyst
> ![[mech-ch21-fischer-esterification-s6-c4666b66e7.svg]]
> > [!step] Electrons
> > Water removes the proton from the protonated ester, giving methyl ethanoate and regenerating H3O⁺.
>
> *3D:* [[07 Molecules/protonated ester (7121)|protonated ester]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/methyl ethanoate|methyl ethanoate]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (catalyst regenerated)]]


## Amide formation from a carboxylic acid and an amine using DCC

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), acid–base</b> · DCC (dicyclohexylcarbodiimide), R′NH₂ · room temperature, CH₂Cl₂ · §21.3</div>
<div class="mx-eq">CH₃CO₂H + CH₃NH₂ + DCC → CH₃CONHCH₃ + dicyclohexylurea</div>

The acid cannot react directly with an amine (it just forms an unreactive ammonium carboxylate salt). DCC converts –OH into an O-acylisourea, a very good leaving group; the amine then substitutes it, releasing dicyclohexylurea.

> [!why] Key points
> The key step of laboratory peptide synthesis (Section 26.7). EDC is a water-soluble alternative.
> The O-acylisourea may also react with a second carboxylate to give an anhydride, which then acylates the amine – same product.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-dcc-amide-formation"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: The acid protonates DCC
> ![[mech-ch21-dcc-amide-formation-s1-a7927d611c.svg]]
> > [!step] Electrons
> > A lone pair on a DCC nitrogen removes the acidic proton, giving a carboxylate ion and a protonated carbodiimide whose central carbon is strongly electrophilic.
>
> *3D:* [[07 Molecules/ethanoic (acetic) acid|ethanoic acid]] · [[07 Molecules/DCC (dicyclohexylcarbodiimide)|DCC (dicyclohexylcarbodiimide)]]
>
>
> ### Step 2: Carboxylate adds to the protonated carbodiimide
> ![[mech-ch21-dcc-amide-formation-s2-8395c05f7f.svg]]
> > [!step] Electrons
> > The carboxylate O attacks the central carbon and the C=N⁺ π electrons move onto N, giving an O-acylisourea – a reactive acylating agent.
>
> *3D:* [[07 Molecules/ethanoate (acetate) ion|ethanoate ion]] · [[07 Molecules/protonated DCC|protonated DCC]]
>
>
> ### Step 3: Amine adds to the acyl carbon
> ![[mech-ch21-dcc-amide-formation-s3-3794732a72.svg]]
> > [!step] Electrons
> > The amine nitrogen lone pair attacks the carbonyl carbon of the O-acylisourea, giving a tetrahedral intermediate.
>
> *3D:* [[07 Molecules/O-acylisourea|O-acylisourea]] · [[07 Molecules/methylamine (truncated model of the lysine side chain)|methylamine]]
>
>
> ### Step 4: Collapse expels dicyclohexylurea
> ![[mech-ch21-dcc-amide-formation-s4-fe4d7758d7.svg]]
> > [!step] Electrons
> > O⁻ re-forms the C=O; the C–O bond breaks and its electrons form the urea C=O while the C=N π electrons pick up a proton from acid (HA).
>
> *3D:* [[07 Molecules/tetrahedral intermediate (c342)|tetrahedral intermediate]]
>
>
> ### Step 5: Deprotonation gives the neutral amide
> ![[mech-ch21-dcc-amide-formation-s5-5679e542f0.svg]]
> > [!step] Electrons
> > Loss of the N–H proton gives the amide.
>
> *3D:* [[07 Molecules/N-protonated amide (2f7e)|N-protonated amide]] · [[07 Molecules/N-methylethanamide|N-methylethanamide]]


## Reduction of a carboxylic acid to a primary alcohol by LiAlH4

<div class="mx-meta"><b>reduction, nucleophilic acyl substitution (addition–elimination), nucleophilic addition</b> · LiAlH₄ (dry ether/THF), then H₃O⁺ · dry THF, reflux (slow), then aqueous acid work-up · §21.3</div>
<div class="mx-eq">CH₃CO₂H → (1. LiAlH₄; 2. H₃O⁺) → CH₃CH₂OH</div>

Hydride first acts as a base (H₂ evolved). Hydride then adds to the carboxylate (a high-energy dianion, complexed to Al), oxygen leaves as an aluminate, and the aldehyde formed is reduced at once to the alkoxide, which is protonated on work-up.

> [!why] Key points
> BH₃/THF reduces acids faster (room temp) and selectively – a nitro group survives, whereas LiAlH₄ would reduce it.
> NaBH₄ does not reduce carboxylic acids or esters.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-lialh4-acid-reduction"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: Hydride deprotonates the acid
> ![[mech-ch21-lialh4-acid-reduction-s1-11a074a8cd.svg]]
> > [!step] Electrons
> > H⁻ (delivered by AlH4⁻) is a strong base: it removes the acidic proton, releasing H2 gas and forming the carboxylate.
>
> *3D:* [[07 Molecules/ethanoic (acetic) acid|ethanoic acid]] · [[07 Molecules/hydride ion (from NaH)|hydride ion (from LiAlH4)]] · [[07 Molecules/hydrogen|hydrogen]]
>
>
> ### Step 2: Hydride adds to the carboxylate
> ![[mech-ch21-lialh4-acid-reduction-s2-20f0a79f4c.svg]]
> > [!step] Electrons
> > With one O bound to aluminium, a second hydride adds to the carbonyl carbon to give a tetrahedral dianion-type intermediate (difficult – acids need longer reaction times).
>
> *3D:* [[07 Molecules/aluminium carboxylate (O–AlH3⁻ model)|aluminium carboxylate (O–AlH3⁻ model)]] · [[07 Molecules/hydride ion (from NaH)|hydride ion (from LiAlH4)]]
>
>
> ### Step 3: Oxygen leaves as an aluminate; aldehyde forms
> ![[mech-ch21-lialh4-acid-reduction-s3-474d82f03d.svg]]
> > [!step] Electrons
> > The O⁻ lone pair re-forms C=O and the C–O(Al) bond breaks: the oxygen leaves as an aluminate. The aldehyde is more reactive than the acid, so it is never isolated.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (ef7a)|tetrahedral intermediate]] · [[07 Molecules/ethanal (acetaldehyde)|ethanal (not isolated)]]
>
>
> ### Step 4: Second hydride adds to the aldehyde
> ![[mech-ch21-lialh4-acid-reduction-s4-9daa408e98.svg]]
> > [!step] Electrons
> > Nucleophilic addition of hydride to the aldehyde gives the ethoxide (as its aluminium salt).
>
> *3D:* [[07 Molecules/ethanal (acetaldehyde)|ethanal]] · [[07 Molecules/hydride ion (from NaH)|hydride ion]]
>
>
> ### Step 5: Aqueous acid work-up
> ![[mech-ch21-lialh4-acid-reduction-s5-bb2b14ad67.svg]]
> > [!step] Electrons
> > Protonation of the alkoxide gives the primary alcohol.
>
> *3D:* [[07 Molecules/ethoxide (zinc-bound in the enzyme)|ethoxide ion]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid catalyst)]] · [[07 Molecules/ethanol (H₄ = pro-R hydrogen)|ethanol]]


## Activation of a fatty acid by ATP and formation of an acyl CoA (truncated model)

<div class="mx-meta"><b>biological / enzymatic, nucleophilic acyl substitution (addition–elimination)</b> · ATP, Mg²⁺, coenzyme A (HSCoA) · enzyme-catalysed (acyl-CoA synthetase), pH ≈ 7.3 · §21.3, 21.8</div>
<div class="mx-eq">RCO₂⁻ + ATP → RCO–AMP + PPi; RCO–AMP + HSCoA → RCOSCoA + AMP</div>

Biology activates a carboxylate by turning –O⁻ into an excellent phosphate leaving group: the carboxylate attacks the α-phosphorus of ATP (substitution at P via a pentacoordinate intermediate) to give an acyl adenylate (a mixed anhydride). The CoA thiol then does a normal nucleophilic acyl substitution, expelling AMP.

> [!why] Key points
> Steps 3–4 are Fig. 21.10 (acetyl adenylate + CoA → acetyl CoA).
> Thioesters and acyl phosphates are the 'activated' acyl donors of biochemistry: reactive enough to transfer acyl groups, stable enough to survive in water.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-acyl-adenylate-acyl-coa"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Carboxylate adds to the α-phosphorus of ATP
> ![[mech-ch21-acyl-adenylate-acyl-coa-s1-4576f6bafd.svg]]
> > [!step] Electrons
> > The carboxylate O attacks the Mg²⁺-activated P; the P=O π electrons move onto O, giving a five-coordinate phosphorus intermediate. (Adenosine truncated to CH3.)
>
> *3D:* [[07 Molecules/ethanoate (acetate) ion|ethanoate (fatty-acid carboxylate model)]] · [[07 Molecules/ATP (truncated model - adenosine = CH3)|ATP (truncated model: adenosine = CH3)]]
>
>
> ### Step 2: Diphosphate (PPi) leaves
> ![[mech-ch21-acyl-adenylate-acyl-coa-s2-546ee3d4af.svg]]
> > [!step] Electrons
> > The P=O re-forms and diphosphate is expelled – nucleophilic substitution at phosphorus, analogous to acyl substitution.
>
> *3D:* [[07 Molecules/pentacoordinate phosphorus intermediate (truncated)|pentacoordinate phosphorus intermediate (truncated)]]
>
>
> ### Step 3: CoA thiol adds to the acyl carbon
> ![[mech-ch21-acyl-adenylate-acyl-coa-s3-d82e4c0929.svg]]
> > [!step] Electrons
> > An enzyme base removes the S–H proton as the sulfur attacks the carbonyl carbon, giving a tetrahedral alkoxide intermediate.
>
> *3D:* [[07 Molecules/acyl adenylate (truncated)|acyl adenylate (truncated)]] · [[07 Molecules/ethanethiol|coenzyme A (truncated model: ethanethiol)]] · [[07 Molecules/ammonia (base)|enzyme base B: (modelled as NH3)]]
>
>
> ### Step 4: AMP is expelled; acyl CoA forms
> ![[mech-ch21-acyl-adenylate-acyl-coa-s4-49e859f5ed.svg]]
> > [!step] Electrons
> > C=O re-forms and the phosphate (AMP) leaves – a stable, weakly basic anion.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (782d)|tetrahedral intermediate]] · [[07 Molecules/acyl CoA thioester (truncated)|acyl CoA thioester (truncated)]] · [[07 Molecules/AMP (truncated)|AMP (truncated)]]


## Hydrolysis of an acid chloride by water

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), hydrolysis</b> · H₂O · room temperature (vigorous; steamy HCl fumes); pyridine or NaOH often added · §21.4</div>
<div class="mx-eq">CH₃COCl + H₂O → CH₃CO₂H + HCl</div>

Water is a weak nucleophile, but the acid chloride carbon is very δ+ (Cl withdraws electrons and is a good leaving group), so addition–elimination is fast at room temperature.

> [!why] Key points
> Acid chlorides and anhydrides cannot survive in cells: water destroys them – so biology uses thioesters and acyl phosphates instead.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-acid-chloride-hydrolysis"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Water adds to the carbonyl carbon
> ![[mech-ch21-acid-chloride-hydrolysis-s1-16c0d81c87.svg]]
> > [!step] Electrons
> > A lone pair on water O attacks the δ+ carbon; π electrons move to O.
>
> *3D:* [[07 Molecules/ethanoyl chloride (acetyl chloride)|ethanoyl chloride]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 2: Chloride is eliminated
> ![[mech-ch21-acid-chloride-hydrolysis-s2-6a94409d6b.svg]]
> > [!step] Electrons
> > C=O re-forms and Cl⁻ leaves.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (7ccb)|tetrahedral intermediate]]
>
>
> ### Step 3: Deprotonation
> ![[mech-ch21-acid-chloride-hydrolysis-s3-927fe07d81.svg]]
> > [!step] Electrons
> > A base (water, pyridine or OH⁻) removes the proton to give ethanoic acid; overall HCl is formed.
>
> *3D:* [[07 Molecules/protonated acid|protonated acid]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/ethanoic (acetic) acid|ethanoic acid]] · [[07 Molecules/chloride ion – conjugate base|chloride ion]]


## Ester formation: benzoyl chloride + propan-2-ol (pyridine)

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination)</b> · (CH₃)₂CHOH, pyridine · room temperature, pyridine to remove HCl · §21.4</div>
<div class="mx-eq">C₆H₅COCl + (CH₃)₂CHOH → C₆H₅CO₂CH(CH₃)₂ + pyridinium chloride</div>

The alcohol O adds to the acyl carbon, Cl⁻ leaves, and pyridine removes the proton (and mops up HCl). This is the usual lab route to esters and works for 2° and phenolic alcohols where Fischer esterification is poor.

> [!why] Key points
> Steric hindrance matters: 1° > 2° > 3° alcohols, so an unhindered OH can be esterified selectively.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-acid-chloride-alcoholysis"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Alcohol adds to the carbonyl carbon
> ![[mech-ch21-acid-chloride-alcoholysis-s1-b0b85608b3.svg]]
> > [!step] Electrons
> > A lone pair on the alcohol O attacks the δ+ carbonyl carbon; the π electrons move onto O.
>
> *3D:* [[07 Molecules/benzoyl chloride|benzoyl chloride]] · [[07 Molecules/propan-2-ol|propan-2-ol]]
>
>
> ### Step 2: Chloride leaves
> ![[mech-ch21-acid-chloride-alcoholysis-s2-5c0125cfbe.svg]]
> > [!step] Electrons
> > The C=O re-forms and expels chloride.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (7e95)|tetrahedral intermediate]]
>
>
> ### Step 3: Pyridine removes the proton
> ![[mech-ch21-acid-chloride-alcoholysis-s3-76caff4593.svg]]
> > [!step] Electrons
> > Pyridine (a weak base) takes the proton, giving the ester and pyridinium ion.
>
> *3D:* [[07 Molecules/protonated ester (a2c1)|protonated ester]] · [[07 Molecules/pyridine|pyridine]] · [[07 Molecules/propan-2-yl benzoate (isopropyl benzoate)|propan-2-yl benzoate (isopropyl benzoate)]] · [[07 Molecules/pyridinium ion|pyridinium ion]]


## Amide formation: propanoyl chloride + methylamine (2 equivalents)

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination)</b> · CH₃NH₂ (2 equiv) · room temperature, ether or water · §21.4</div>
<div class="mx-eq">CH₃CH₂COCl + 2 CH₃NH₂ → CH₃CH₂CONHCH₃ + CH₃NH₃⁺ Cl⁻</div>

The amine N lone pair adds to the acyl carbon; Cl⁻ is lost and a second molecule of amine removes the N–H proton, so two equivalents are needed (or one equivalent plus NaOH).

> [!why] Key points
> Works with NH₃, 1° and 2° amines; not 3° amines (no N–H to lose).
> Trimetozine: 3,4,5-trimethoxybenzoyl chloride + morpholine + NaOH (Problem 21-11).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-acid-chloride-aminolysis"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Amine adds to the carbonyl carbon
> ![[mech-ch21-acid-chloride-aminolysis-s1-65ba93a7a8.svg]]
> > [!step] Electrons
> > The nitrogen lone pair (amines are good nucleophiles) attacks the δ+ carbon.
>
> *3D:* [[07 Molecules/propanoyl chloride|propanoyl chloride]] · [[07 Molecules/methylamine (truncated model of the lysine side chain)|methylamine]]
>
>
> ### Step 2: Chloride is expelled
> ![[mech-ch21-acid-chloride-aminolysis-s2-74eea47843.svg]]
> > [!step] Electrons
> > C=O re-forms; Cl⁻ leaves.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (d800)|tetrahedral intermediate]]
>
>
> ### Step 3: Second amine molecule removes H⁺
> ![[mech-ch21-acid-chloride-aminolysis-s3-77defa247c.svg]]
> > [!step] Electrons
> > A second equivalent of methylamine acts as a base, giving the amide and methylammonium chloride.
>
> *3D:* [[07 Molecules/N-protonated amide (200a)|N-protonated amide]] · [[07 Molecules/methylamine (truncated model of the lysine side chain)|methylamine (2nd equivalent, base)]] · [[07 Molecules/N-methylpropanamide|N-methylpropanamide]] · [[07 Molecules/enzyme acid H–A (modelled as methylammonium)|methylammonium ion]]


## Acid anhydride formation: ethanoyl chloride + ethanoate ion

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination)</b> · CH₃CO₂⁻ Na⁺ · ether, room temperature · §21.4</div>
<div class="mx-eq">CH₃COCl + CH₃CO₂⁻ → (CH₃CO)₂O + Cl⁻</div>

The carboxylate O⁻ is the nucleophile; chloride is the leaving group. Mixed (unsymmetrical) anhydrides are made by choosing a different carboxylate.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-anhydride-from-acid-chloride"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Carboxylate adds to the acyl carbon
> ![[mech-ch21-anhydride-from-acid-chloride-s1-d604e77a07.svg]]
> > [!step] Electrons
> > An O⁻ lone pair of ethanoate attacks the carbonyl carbon of the acid chloride.
>
> *3D:* [[07 Molecules/ethanoyl chloride (acetyl chloride)|ethanoyl chloride]] · [[07 Molecules/ethanoate (acetate) ion|ethanoate ion]]
>
>
> ### Step 2: Chloride leaves
> ![[mech-ch21-anhydride-from-acid-chloride-s2-982bc57434.svg]]
> > [!step] Electrons
> > Re-forming C=O expels Cl⁻, the best leaving group present.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (f225)|tetrahedral intermediate]] · [[07 Molecules/ethanoic anhydride|ethanoic anhydride]] · [[07 Molecules/chloride ion – conjugate base|chloride ion]]


## Reduction of an acid chloride to a primary alcohol by LiAlH4

<div class="mx-meta"><b>reduction, nucleophilic acyl substitution (addition–elimination), nucleophilic addition</b> · LiAlH₄, then H₃O⁺ · dry ether, then aqueous acid · §21.4</div>
<div class="mx-eq">C₆H₅COCl → C₆H₅CH₂OH</div>

Hydride substitutes for Cl (nucleophilic acyl substitution) giving an aldehyde, which is immediately reduced by a second hydride (nucleophilic addition); work-up protonates the alkoxide.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-acid-chloride-lialh4"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Hydride adds to the carbonyl carbon
> ![[mech-ch21-acid-chloride-lialh4-s1-153d9e2ca1.svg]]
> > [!step] Electrons
> > H⁻ from AlH4⁻ adds to the δ+ carbon.
>
> *3D:* [[07 Molecules/benzoyl chloride|benzoyl chloride]] · [[07 Molecules/hydride ion (from NaH)|hydride ion (from LiAlH4)]]
>
>
> ### Step 2: Chloride leaves: aldehyde formed
> ![[mech-ch21-acid-chloride-lialh4-s2-42fc665a5c.svg]]
> > [!step] Electrons
> > Collapse of the tetrahedral intermediate expels Cl⁻ and gives benzaldehyde (not isolated).
>
> *3D:* [[07 Molecules/tetrahedral intermediate (805e)|tetrahedral intermediate]] · [[07 Molecules/benzaldehyde|benzaldehyde]]
>
>
> ### Step 3: Second hydride adds to the aldehyde
> ![[mech-ch21-acid-chloride-lialh4-s3-3b0a9f634a.svg]]
> > [!step] Electrons
> > Aldehydes are more reactive than acid derivatives toward LiAlH4, so they are reduced straight away.
>
> *3D:* [[07 Molecules/benzaldehyde|benzaldehyde]] · [[07 Molecules/hydride ion (from NaH)|hydride ion]]
>
>
> ### Step 4: Protonation on work-up
> ![[mech-ch21-acid-chloride-lialh4-s4-9f0f4f2c85.svg]]
> > [!step] Electrons
> > Aqueous acid protonates the alkoxide.
>
> *3D:* [[07 Molecules/phenylmethoxide|phenylmethoxide (alkoxide)]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid catalyst)]] · [[07 Molecules/phenylmethanol (benzyl alcohol)|phenylmethanol (benzyl alcohol)]]


## Acid chloride + 2 equivalents of Grignard reagent → tertiary alcohol

<div class="mx-meta"><b>organometallic, nucleophilic acyl substitution (addition–elimination), nucleophilic addition</b> · CH₃MgBr (2 equiv), dry ether, then H₃O⁺ · dry ether, then aqueous acid · §21.4</div>
<div class="mx-eq">C₆H₅COCl + 2 CH₃MgBr → (H₃O⁺) → C₆H₅C(CH₃)₂OH</div>

The first R⁻ substitutes for Cl to give a ketone; the ketone reacts with the Grignard reagent so rapidly that it cannot be isolated, and a second R⁻ adds to give a tertiary alkoxide with two identical R groups.

> [!why] Key points
> To stop at the ketone use a lithium diorganocopper (Gilman) reagent instead.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-acid-chloride-grignard"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Carbanion adds to the acid chloride
> ![[mech-ch21-acid-chloride-grignard-s1-8b552d37d5.svg]]
> > [!step] Electrons
> > The nucleophilic C–Mg carbon (shown as CH3⁻) attacks the carbonyl carbon.
>
> *3D:* [[07 Molecules/benzoyl chloride|benzoyl chloride]] · [[07 Molecules/methyl carbanion (from CH3MgBr)|methyl carbanion (from CH3MgBr)]]
>
>
> ### Step 2: Chloride leaves – a ketone forms
> ![[mech-ch21-acid-chloride-grignard-s2-7600d32743.svg]]
> > [!step] Electrons
> > The tetrahedral intermediate expels Cl⁻, giving phenylethanone (acetophenone).
>
> *3D:* [[07 Molecules/tetrahedral intermediate (c07a)|tetrahedral intermediate]] · [[07 Molecules/1-phenylethan-1-one (acetophenone)|phenylethanone (not isolated)]]
>
>
> ### Step 3: Second equivalent adds to the ketone
> ![[mech-ch21-acid-chloride-grignard-s3-f6b513f281.svg]]
> > [!step] Electrons
> > Nucleophilic addition to the ketone gives a tertiary alkoxide (no leaving group now).
>
> *3D:* [[07 Molecules/1-phenylethan-1-one (acetophenone)|phenylethanone]] · [[07 Molecules/methyl carbanion (from CH3MgBr)|methyl carbanion (2nd equivalent)]]
>
>
> ### Step 4: Acid work-up
> ![[mech-ch21-acid-chloride-grignard-s4-df1b4db46c.svg]]
> > [!step] Electrons
> > Protonation gives the tertiary alcohol.
>
> *3D:* [[07 Molecules/tertiary alkoxide (3c4e)|tertiary alkoxide]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid catalyst)]] · [[07 Molecules/2-phenylpropan-2-ol|2-phenylpropan-2-ol]]


## Ketone synthesis: acid chloride + lithium dimethylcopper (Gilman reagent)

<div class="mx-meta"><b>organometallic, nucleophilic acyl substitution (addition–elimination)</b> · (CH₃)₂CuLi · ether, −78 °C · §21.4</div>
<div class="mx-eq">C₆H₅COCl + (CH₃)₂CuLi → C₆H₅COCH₃ + CH₃Cu + LiCl</div>

The diorganocopper anion substitutes for chloride at the acyl carbon to give an acyl diorganocopper(III) intermediate, which loses R′Cu (reductive elimination) to form the ketone. Gilman reagents do not react further with ketones, so the ketone is isolated.

> [!why] Key points
> Only acid chlorides react with R₂CuLi; acids, esters, anhydrides and amides do not. Example: manicone from (E)-2,4-dimethylhex-2-enoyl chloride + (CH₃CH₂)₂CuLi.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-gilman-ketone"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Substitution of Cl by the cuprate
> ![[mech-ch21-gilman-ketone-s1-a592aa96e4.svg]]
> > [!step] Electrons
> > The electron-rich copper attacks the acyl carbon and chloride is displaced (addition–elimination, shown as one step), giving an acyl diorganocopper intermediate.
>
> *3D:* [[07 Molecules/benzoyl chloride|benzoyl chloride]] · [[07 Molecules/dimethylcuprate anion (Gilman reagent, Li+ omitted)|dimethylcuprate ion (Gilman reagent)]]
>
>
> ### Step 2: Reductive elimination of CH3Cu
> ![[mech-ch21-gilman-ketone-s2-79ac2e1e71.svg]]
> > [!step] Electrons
> > The Cu–CH3 bonding pair forms the new C–C bond to the acyl carbon; the acyl–Cu bond electrons return to copper, releasing methylcopper.
>
> *3D:* [[07 Molecules/acyl dimethylcopper intermediate|acyl dimethylcopper intermediate]] · [[07 Molecules/1-phenylethan-1-one (acetophenone)|phenylethanone (acetophenone)]] · [[07 Molecules/methylcopper|methylcopper]]


## Synthesis of paracetamol (acetaminophen): 4-aminophenol + ethanoic anhydride

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination)</b> · (CH₃CO)₂O · warm, water or no solvent · §21.5</div>
<div class="mx-eq">HOC₆H₄NH₂ + (CH₃CO)₂O → HOC₆H₄NHCOCH₃ + CH₃CO₂H</div>

The more nucleophilic NH₂ (not the phenol OH) attacks one carbonyl of the anhydride; ethanoate leaves and then removes the N–H proton. Only half of the anhydride ends up in the product.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-anhydride-aminolysis-paracetamol"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: NH2 adds to an anhydride carbonyl
> ![[mech-ch21-anhydride-aminolysis-paracetamol-s1-543d3cc701.svg]]
> > [!step] Electrons
> > The nitrogen lone pair attacks a δ+ carbonyl carbon. N is more nucleophilic than the phenolic O (whose lone pair is delocalised and which holds its electrons more tightly).
>
> *3D:* [[07 Molecules/ethanoic anhydride|ethanoic anhydride]] · [[07 Molecules/4-aminophenol|4-aminophenol]]
>
>
> ### Step 2: Ethanoate is expelled
> ![[mech-ch21-anhydride-aminolysis-paracetamol-s2-5664f5049a.svg]]
> > [!step] Electrons
> > C=O re-forms; the resonance-stabilised ethanoate ion leaves.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (a9cd)|tetrahedral intermediate]]
>
>
> ### Step 3: Deprotonation of N
> ![[mech-ch21-anhydride-aminolysis-paracetamol-s3-1fe405fffb.svg]]
> > [!step] Electrons
> > Ethanoate takes the proton, giving the amide and ethanoic acid.
>
> *3D:* [[07 Molecules/N-protonated amide (32f3)|N-protonated amide]] · [[07 Molecules/ethanoate (acetate) ion|ethanoate ion]] · [[07 Molecules/paracetamol (N-(4-hydroxyphenyl)ethanamide)|paracetamol (N-(4-hydroxyphenyl)ethanamide)]] · [[07 Molecules/ethanoic (acetic) acid|ethanoic acid]]


## Synthesis of aspirin: 2-hydroxybenzoic acid + ethanoic anhydride

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination)</b> · (CH₃CO)₂O, H₂SO₄ or H₃PO₄ (catalyst) · warm (≈ 80 °C) · §21.5</div>
<div class="mx-eq">HOC₆H₄CO₂H + (CH₃CO)₂O → CH₃CO₂C₆H₄CO₂H + CH₃CO₂H</div>

The phenol OH of salicylic acid is acetylated: O adds to an anhydride carbonyl, ethanoate leaves and a proton is lost. Phenols react only slowly with carboxylic acids, so the more reactive anhydride is used.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-anhydride-alcoholysis-aspirin"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Phenol O adds to the anhydride
> ![[mech-ch21-anhydride-alcoholysis-aspirin-s1-c76fb06eaf.svg]]
> > [!step] Electrons
> > A lone pair on the phenolic O attacks the carbonyl carbon.
>
> *3D:* [[07 Molecules/ethanoic anhydride|ethanoic anhydride]] · [[07 Molecules/2-hydroxybenzoic acid (salicylic acid)|2-hydroxybenzoic acid (salicylic acid)]]
>
>
> ### Step 2: Ethanoate leaves
> ![[mech-ch21-anhydride-alcoholysis-aspirin-s2-c8f0b8f644.svg]]
> > [!step] Electrons
> > Collapse of the tetrahedral intermediate expels ethanoate.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (b5e4)|tetrahedral intermediate]]
>
>
> ### Step 3: Deprotonation
> ![[mech-ch21-anhydride-alcoholysis-aspirin-s3-6c3e9e72ae.svg]]
> > [!step] Electrons
> > Ethanoate removes the proton to give aspirin and ethanoic acid.
>
> *3D:* [[07 Molecules/protonated ester (be8e)|protonated ester]] · [[07 Molecules/aspirin (2-ethanoyloxybenzoic acid)|aspirin (2-ethanoyloxybenzoic acid)]] · [[07 Molecules/ethanoic (acetic) acid|ethanoic acid]]


## Saponification: base hydrolysis of ethyl ethanoate

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), hydrolysis, acid–base</b> · NaOH(aq), then H₃O⁺ · heat under reflux with aqueous NaOH; acidify afterwards · §21.6</div>
<div class="mx-eq">CH₃CO₂CH₂CH₃ + OH⁻ → CH₃CO₂⁻ + CH₃CH₂OH (then H₃O⁺ → CH₃CO₂H)</div>

Hydroxide adds to the ester carbonyl, the tetrahedral intermediate expels ethoxide, and ethoxide immediately deprotonates the carboxylic acid. This final acid–base step is effectively irreversible, so saponification goes to completion (unlike acid hydrolysis).

> [!why] Key points
> ¹⁸O in the ether oxygen of ethyl propanoate ends up only in the ethanol – acyl–oxygen cleavage.
> Soap making: boiling fats (triesters of glycerol) with NaOH gives sodium carboxylates (soaps) + glycerol.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-saponification"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Hydroxide adds to the ester carbonyl
> ![[mech-ch21-saponification-s1-1982938cb2.svg]]
> > [!step] Electrons
> > OH⁻ attacks the δ+ carbonyl carbon; π electrons move onto O.
>
> *3D:* [[07 Molecules/ethyl ethanoate|ethyl ethanoate]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]]
>
>
> ### Step 2: Ethoxide is eliminated
> ![[mech-ch21-saponification-s2-4afa84b1fb.svg]]
> > [!step] Electrons
> > The C=O re-forms and ethoxide leaves (the C–OR′ bond breaks – shown by ¹⁸O labelling).
>
> *3D:* [[07 Molecules/tetrahedral intermediate (0af8)|tetrahedral intermediate]]
>
>
> ### Step 3: Irreversible proton transfer
> ![[mech-ch21-saponification-s3-adeb893472.svg]]
> > [!step] Electrons
> > Ethoxide (pKa of ethanol ≈ 16) removes the acid proton (pKa ≈ 5): equilibrium lies completely on the carboxylate side, which pulls the whole reaction to completion.
>
> *3D:* [[07 Molecules/ethanoic (acetic) acid|ethanoic acid]] · [[07 Molecules/ethoxide (zinc-bound in the enzyme)|ethoxide ion]]
>
>
> ### Step 4: Acidification in a separate step
> ![[mech-ch21-saponification-s4-f0d8fbd6ea.svg]]
> > [!step] Electrons
> > After hydrolysis is complete, adding aqueous HCl protonates the carboxylate to give the free acid.
>
> *3D:* [[07 Molecules/ethanoate (acetate) ion|ethanoate ion]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid catalyst)]] · [[07 Molecules/ethanoic (acetic) acid|ethanoic acid]]


## Acid-catalysed hydrolysis of methyl ethanoate (reverse of Fischer esterification)

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), hydrolysis</b> · H₂O (excess), H₃O⁺ (catalyst) · heat under reflux with dilute HCl or H₂SO₄ · §21.6</div>
<div class="mx-eq">CH₃CO₂CH₃ + H₂O ⇌ CH₃CO₂H + CH₃OH</div>

The exact reverse of Fig. 21.5: protonation activates the ester, water adds, proton transfers turn –OCH₃ into –O⁺(H)CH₃, and methanol leaves. Excess water pushes the equilibrium to the acid.

> [!why] Key points
> Reversible – unlike saponification. Lipases hydrolyse fats via an acyl-enzyme (two successive acyl substitutions).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-acid-ester-hydrolysis"})
```

> [!steps]- Curly arrows · 6 steps
> ### Step 1: Protonation of the carbonyl O
> ![[mech-ch21-acid-ester-hydrolysis-s1-39b630be90.svg]]
> > [!step] Electrons
> > The ester C=O oxygen is protonated, making the carbon more electrophilic.
>
> *3D:* [[07 Molecules/methyl ethanoate|methyl ethanoate]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid catalyst)]]
>
>
> ### Step 2: Water adds
> ![[mech-ch21-acid-ester-hydrolysis-s2-5f3f732abb.svg]]
> > [!step] Electrons
> > Water attacks the carbonyl carbon to give a tetrahedral intermediate.
>
> *3D:* [[07 Molecules/protonated ester (7121)|protonated ester]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 3: Deprotonation of the added water
> ![[mech-ch21-acid-ester-hydrolysis-s3-db367e5d45.svg]]
> > [!step] Electrons
> > Loss of a proton gives the neutral tetrahedral intermediate.
>
> *3D:* [[07 Molecules/tetrahedral intermediate with –OH2⁺|protonated tetrahedral intermediate]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 4: Protonation of the methoxy oxygen
> ![[mech-ch21-acid-ester-hydrolysis-s4-2a4dcd66d0.svg]]
> > [!step] Electrons
> > The OCH3 oxygen is protonated so that methanol (not CH3O⁻) can leave.
>
> *3D:* [[07 Molecules/neutral tetrahedral intermediate (d26f)|neutral tetrahedral intermediate]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid catalyst)]]
>
>
> ### Step 5: Methanol leaves
> ![[mech-ch21-acid-ester-hydrolysis-s5-f3b365e432.svg]]
> > [!step] Electrons
> > An OH lone pair re-forms C=O, expelling methanol.
>
> *3D:* [[07 Molecules/protonated tetrahedral intermediate (04a6)|tetrahedral intermediate with –O⁺(H)CH3]]
>
>
> ### Step 6: Deprotonation
> ![[mech-ch21-acid-ester-hydrolysis-s6-8d9afe2c90.svg]]
> > [!step] Electrons
> > Water removes the proton: ethanoic acid forms and H3O⁺ is regenerated.
>
> *3D:* [[07 Molecules/protonated ethanoic acid|protonated acid]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/ethanoic (acetic) acid|ethanoic acid]]


## Reduction of an ester to primary alcohols by LiAlH4

<div class="mx-meta"><b>reduction, nucleophilic acyl substitution (addition–elimination), nucleophilic addition</b> · LiAlH₄, dry ether, then H₃O⁺ · dry ether, then aqueous acid · §21.6</div>
<div class="mx-eq">CH₃CH₂CO₂CH₃ → CH₃CH₂CH₂OH + CH₃OH</div>

Hydride substitutes for –OCH₃ (acyl substitution) to give an aldehyde, which is reduced again (addition) to an alkoxide; work-up gives the primary alcohol from the acyl part and the alcohol from the –OR part.

> [!why] Key points
> Lactones give diols (e.g. butyrolactone → butane-1,4-diol). NaBH₄ is too weak to reduce esters.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-ester-lialh4"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Hydride adds to the ester
> ![[mech-ch21-ester-lialh4-s1-faf62a4809.svg]]
> > [!step] Electrons
> > H⁻ from AlH4⁻ attacks the carbonyl carbon.
>
> *3D:* [[07 Molecules/methyl propanoate|methyl propanoate]] · [[07 Molecules/hydride ion (from NaH)|hydride ion (from LiAlH4)]]
>
>
> ### Step 2: Methoxide leaves: aldehyde formed
> ![[mech-ch21-ester-lialh4-s2-8c743da69a.svg]]
> > [!step] Electrons
> > The tetrahedral intermediate collapses, expelling CH3O⁻ to give propanal.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (5b4a)|tetrahedral intermediate]] · [[07 Molecules/propanal (not isolated)|propanal (not isolated)]]
>
>
> ### Step 3: Hydride adds to the aldehyde
> ![[mech-ch21-ester-lialh4-s3-a993a3045c.svg]]
> > [!step] Electrons
> > The aldehyde is reduced at once to propoxide.
>
> *3D:* [[07 Molecules/propanal (not isolated)|propanal]] · [[07 Molecules/hydride ion (from NaH)|hydride ion]]
>
>
> ### Step 4: Protonation on work-up
> ![[mech-ch21-ester-lialh4-s4-81ae723843.svg]]
> > [!step] Electrons
> > Aqueous acid protonates both alkoxides (propoxide and methoxide).
>
> *3D:* [[07 Molecules/propoxide ion|propoxide ion]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid catalyst)]] · [[07 Molecules/propan-1-ol|propan-1-ol]] · [[07 Molecules/methanol|methanol]]


## Partial reduction of an ester to an aldehyde with DIBAH at −78 °C

<div class="mx-meta"><b>reduction, nucleophilic addition</b> · DIBAH (1 equiv), toluene, −78 °C, then H₃O⁺ · toluene, −78 °C, then aqueous acid · §21.6</div>
<div class="mx-eq">CH₃(CH₂)₁₀CO₂CH₂CH₃ → CH₃(CH₂)₁₀CHO (dodecanal) + CH₃CH₂OH</div>

One hydride adds to give a tetrahedral aluminium alkoxide that is stable at −78 °C, so no second reduction occurs. Only on aqueous work-up does the intermediate (a hemiacetal) collapse to the aldehyde.

> [!why] Key points
> Temperature control is essential: above about −50 °C the aldehyde is released while hydride is still present and is reduced further to the alcohol.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-ester-dibah"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Hydride transfer from DIBAH
> ![[mech-ch21-ester-dibah-s1-a60547e287.svg]]
> > [!step] Electrons
> > The Lewis-acidic Al coordinates the C=O oxygen and delivers one hydride to the carbonyl carbon. At −78 °C the tetrahedral Al alkoxide does not collapse.
>
> *3D:* [[07 Molecules/ethyl dodecanoate|ethyl dodecanoate]] · [[07 Molecules/hydride ion (from NaH)|hydride (from DIBAH, (i-Bu)2AlH)]]
>
>
> ### Step 2: Work-up: protonation of the ethoxy oxygen
> ![[mech-ch21-ester-dibah-s2-2da0f5f99d.svg]]
> > [!step] Electrons
> > On adding aqueous acid (after the cold reaction is quenched) the OEt oxygen is protonated.
>
> *3D:* [[07 Molecules/tetrahedral alkoxide (stable at −78 °C)|tetrahedral alkoxide (stable at −78 °C)]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid catalyst)]]
>
>
> ### Step 3: Collapse to the aldehyde
> ![[mech-ch21-ester-dibah-s3-acde61aa1b.svg]]
> > [!step] Electrons
> > The O⁻ re-forms the C=O and ethanol leaves, giving dodecanal.
>
> *3D:* [[07 Molecules/protonated intermediate|protonated intermediate]] · [[07 Molecules/dodecanal|dodecanal]] · [[07 Molecules/ethanol (H₄ = pro-R hydrogen)|ethanol]]


## Ester + 2 equivalents of Grignard reagent → tertiary alcohol

<div class="mx-meta"><b>organometallic, nucleophilic acyl substitution (addition–elimination), nucleophilic addition</b> · C₆H₅MgBr (2 equiv), dry ether, then H₃O⁺ · dry ether, then aqueous acid · §21.6</div>
<div class="mx-eq">CH₃CO₂CH₂CH₃ + 2 C₆H₅MgBr → (H₃O⁺) → CH₃C(C₆H₅)₂OH + CH₃CH₂OH</div>

The aryl carbanion substitutes for –OEt to form a ketone, which immediately adds a second equivalent to give a tertiary alkoxide; the two added groups are identical.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-ester-grignard"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Grignard adds to the ester
> ![[mech-ch21-ester-grignard-s1-3b4e04856d.svg]]
> > [!step] Electrons
> > The nucleophilic carbon of C6H5MgBr (shown as C6H5⁻) adds to the carbonyl carbon.
>
> *3D:* [[07 Molecules/ethyl ethanoate|ethyl ethanoate]] · [[07 Molecules/phenyl carbanion (from C6H5MgBr)|phenyl carbanion (from C6H5MgBr)]]
>
>
> ### Step 2: Ethoxide leaves – ketone formed
> ![[mech-ch21-ester-grignard-s2-2b71893ac1.svg]]
> > [!step] Electrons
> > Collapse gives phenylethanone, which is more reactive than the ester and is not isolated.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (66ec)|tetrahedral intermediate]]
>
>
> ### Step 3: Second equivalent adds to the ketone
> ![[mech-ch21-ester-grignard-s3-13d946f203.svg]]
> > [!step] Electrons
> > Nucleophilic addition gives a tertiary alkoxide.
>
> *3D:* [[07 Molecules/1-phenylethan-1-one (acetophenone)|phenylethanone]] · [[07 Molecules/phenyl carbanion (from C6H5MgBr)|phenyl carbanion (2nd equivalent)]]
>
>
> ### Step 4: Acid work-up
> ![[mech-ch21-ester-grignard-s4-26cde8afb9.svg]]
> > [!step] Electrons
> > Protonation gives 1,1-diphenylethanol.
>
> *3D:* [[07 Molecules/tertiary alkoxide (631b)|tertiary alkoxide]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid catalyst)]] · [[07 Molecules/1,1-diphenylethanol|1,1-diphenylethanol]]


## Acid hydrolysis of an amide (ethanamide)

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), hydrolysis</b> · H₃O⁺ (e.g. 6 M HCl), heat · prolonged heating under reflux with aqueous acid · §21.7</div>
<div class="mx-eq">CH₃CONH₂ + H₂O + H₃O⁺ → CH₃CO₂H + NH₄⁺</div>

Water adds to the O-protonated amide; a proton is moved onto nitrogen so that NH₃ (not NH₂⁻) can leave. The NH₃ released is protonated to NH₄⁺, which cannot attack back, so the reaction is driven to completion.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-amide-acid-hydrolysis"})
```

> [!steps]- Curly arrows · 6 steps
> ### Step 1: Protonation of the carbonyl oxygen
> ![[mech-ch21-amide-acid-hydrolysis-s1-0a9a66f7df.svg]]
> > [!step] Electrons
> > Amides protonate on O (not N): the cation is stabilised by the N lone pair.
>
> *3D:* [[07 Molecules/ethanamide (acetamide)|ethanamide]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid catalyst)]]
>
>
> ### Step 2: Water adds
> ![[mech-ch21-amide-acid-hydrolysis-s2-2dd7546bab.svg]]
> > [!step] Electrons
> > Water attacks the activated carbonyl carbon.
>
> *3D:* [[07 Molecules/O-protonated amide|O-protonated amide]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 3: Deprotonation of the oxonium ion
> ![[mech-ch21-amide-acid-hydrolysis-s3-ed2ecbf3a7.svg]]
> > [!step] Electrons
> > Loss of a proton gives the neutral tetrahedral intermediate.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (f9e1)|protonated tetrahedral intermediate]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 4: Protonation of nitrogen
> ![[mech-ch21-amide-acid-hydrolysis-s4-3f39dc3632.svg]]
> > [!step] Electrons
> > The N lone pair takes a proton, converting –NH2 into –NH3⁺, a good leaving group (neutral NH3).
>
> *3D:* [[07 Molecules/neutral tetrahedral intermediate (67fd)|neutral tetrahedral intermediate]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid catalyst)]]
>
>
> ### Step 5: Ammonia is expelled
> ![[mech-ch21-amide-acid-hydrolysis-s5-bc4c944c36.svg]]
> > [!step] Electrons
> > An OH lone pair re-forms C=O and NH3 leaves.
>
> *3D:* [[07 Molecules/tetrahedral intermediate with –NH3⁺|tetrahedral intermediate with –NH3⁺]]
>
>
> ### Step 6: Proton transfer to ammonia
> ![[mech-ch21-amide-acid-hydrolysis-s6-d53f8ea2b4.svg]]
> > [!step] Electrons
> > NH3 is a base and is protonated to NH4⁺ (in excess acid). NH4⁺ has no lone pair, so the reverse reaction cannot occur.
>
> *3D:* [[07 Molecules/protonated ethanoic acid|protonated acid]] · [[07 Molecules/ammonia (base)|ammonia]] · [[07 Molecules/ethanoic (acetic) acid|ethanoic acid]] · [[07 Molecules/ammonium ion – conjugate acid|ammonium ion]]


## Base hydrolysis of an amide (ethanamide)

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), hydrolysis, acid–base</b> · NaOH(aq), heat · prolonged heating under reflux with aqueous NaOH · §21.7</div>
<div class="mx-eq">CH₃CONH₂ + OH⁻ → CH₃CO₂⁻ + NH₃</div>

Hydroxide adds to the amide carbonyl; the very poor leaving group NH₂⁻ is expelled (hard, hence vigorous conditions), and NH₂⁻ (or NH₃) deprotonates the acid. The final deprotonation drives the equilibrium.

> [!why] Key points
> Base hydrolysis is harder than acid hydrolysis because of the poor NH₂⁻ leaving group. In practice the proton transfer and C–N cleavage may be concerted with water.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-amide-base-hydrolysis"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Hydroxide adds
> ![[mech-ch21-amide-base-hydrolysis-s1-f5db0bd553.svg]]
> > [!step] Electrons
> > OH⁻ attacks the weakly electrophilic amide carbon (the N lone pair donates into C=O by resonance).
>
> *3D:* [[07 Molecules/ethanamide (acetamide)|ethanamide]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]]
>
>
> ### Step 2: Amide ion is eliminated (difficult)
> ![[mech-ch21-amide-base-hydrolysis-s2-c449d4d3b2.svg]]
> > [!step] Electrons
> > Re-forming C=O expels NH2⁻ – a very strong base and therefore a very poor leaving group; this step is slow.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (1c6a)|tetrahedral intermediate]]
>
>
> ### Step 3: Deprotonation of the acid
> ![[mech-ch21-amide-base-hydrolysis-s3-0b048b61d3.svg]]
> > [!step] Electrons
> > The acid is deprotonated at once, giving the carboxylate and ammonia; this pulls the equilibrium over.
>
> *3D:* [[07 Molecules/ethanoic (acetic) acid|ethanoic acid]] · [[07 Molecules/amide ion|amide ion]] · [[07 Molecules/ethanoate (acetate) ion|ethanoate ion]] · [[07 Molecules/ammonia (base)|ammonia]]


## Reduction of an amide to an amine by LiAlH4

<div class="mx-meta"><b>reduction, nucleophilic addition</b> · LiAlH₄, dry ether, then H₂O · dry ether/THF, reflux; then water · §21.7</div>
<div class="mx-eq">CH₃CONHCH₃ → CH₃CH₂NHCH₃</div>

Hydride adds to the C=O; the oxygen (bound to aluminium) is then expelled as an aluminate, pushed out by the N lone pair, to give an iminium ion; a second hydride adds to the iminium ion. Net: C=O → CH₂.

> [!why] Key points
> Lactams give cyclic amines. Example: N-methyldodecanamide → dodecylmethylamine (95%).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-amide-lialh4-reduction"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Hydride adds to the carbonyl carbon
> ![[mech-ch21-amide-lialh4-reduction-s1-d73bb864be.svg]]
> > [!step] Electrons
> > H⁻ from AlH4⁻ attacks the carbonyl carbon; O⁻ coordinates to aluminium.
>
> *3D:* [[07 Molecules/N-methylethanamide|N-methylethanamide]] · [[07 Molecules/hydride ion (from NaH)|hydride ion (from LiAlH4)]]
>
>
> ### Step 2: N lone pair expels O–Al: iminium ion
> ![[mech-ch21-amide-lialh4-reduction-s2-d7e09416a8.svg]]
> > [!step] Electrons
> > The nitrogen lone pair (a better donor than O) forms C=N⁺ and the C–O bond breaks, expelling an aluminate leaving group. This step is unique to amides.
>
> *3D:* [[07 Molecules/tetrahedral O–aluminate intermediate|tetrahedral O–aluminate intermediate]]
>
>
> ### Step 3: Hydride reduces the iminium ion
> ![[mech-ch21-amide-lialh4-reduction-s3-9f9bc16ee0.svg]]
> > [!step] Electrons
> > Hydride adds to the C=N⁺ carbon, giving the amine.
>
> *3D:* [[07 Molecules/iminium ion (f8ea)|iminium ion]] · [[07 Molecules/hydride ion (from NaH)|hydride ion]] · [[07 Molecules/N-methylethanamine (ethylmethylamine)|N-methylethanamine (ethylmethylamine)]]


## Biological aminolysis: glucosamine + acetyl CoA → N-acetylglucosamine (truncated model)

<div class="mx-meta"><b>biological / enzymatic, nucleophilic acyl substitution (addition–elimination)</b> · acetyl CoA · enzyme (glucosamine N-acetyltransferase), pH ≈ 7.3 · §21.8</div>
<div class="mx-eq">R–NH₂ + CH₃COSCoA → R–NHCOCH₃ + HSCoA</div>

The amino group of glucosamine adds to the thioester carbonyl; the thiolate of CoA (a good leaving group, weakly basic) is expelled.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-acetyl-coa-aminolysis"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Amine adds to the thioester
> ![[mech-ch21-acetyl-coa-aminolysis-s1-8ecc23e094.svg]]
> > [!step] Electrons
> > The NH2 lone pair attacks the thioester carbonyl carbon (glucosamine truncated to 2-aminocyclohexanol; CoA to S-ethyl).
>
> *3D:* [[07 Molecules/acyl CoA thioester (truncated)|acetyl CoA (truncated model)]] · [[07 Molecules/glucosamine (truncated model)|glucosamine (truncated model)]]
>
>
> ### Step 2: Proton transfer and loss of CoA–S⁻
> ![[mech-ch21-acetyl-coa-aminolysis-s2-87f60d90e6.svg]]
> > [!step] Electrons
> > C=O re-forms; the thiolate (CoA–S⁻) leaves.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (20ff)|tetrahedral intermediate]]
>
>
> ### Step 3: Deprotonation / protonation of CoA
> ![[mech-ch21-acetyl-coa-aminolysis-s3-35ec7fe268.svg]]
> > [!step] Electrons
> > The N–H proton ends up on CoA–S⁻ (via enzyme acid/base groups), giving the amide and HSCoA.
>
> *3D:* [[07 Molecules/N-protonated amide (5e93)|N-protonated amide]] · [[07 Molecules/ethanethiolate ion|CoA thiolate (truncated)]] · [[07 Molecules/N-acetylglucosamine (truncated)|N-acetylglucosamine (truncated)]] · [[07 Molecules/ethanethiol|HSCoA (truncated)]]


## Partial reduction of HMG-CoA to mevaldehyde by NADPH (truncated model)

<div class="mx-meta"><b>biological / enzymatic, reduction, nucleophilic acyl substitution (addition–elimination)</b> · NADPH, H–A (enzyme acid) · enzyme (HMG-CoA reductase), pH ≈ 7.3 · §21.8</div>
<div class="mx-eq">(3S)-HMG-CoA + NADPH + H⁺ → (R)-mevaldehyde + NADP⁺ + HSCoA</div>

Hydride is delivered from C4 of the dihydropyridine ring of NADPH (pushed by the ring N lone pair) to the thioester carbonyl; the tetrahedral intermediate expels CoA–S⁻ (protonated by the enzyme) giving an aldehyde – a biological hydride acyl substitution.

> [!why] Key points
> In the cell mevaldehyde is reduced again by a second NADPH to mevalonate (Section 27.5).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-hmg-coa-nadph-reduction"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Hydride transfer from NADPH
> ![[mech-ch21-hmg-coa-nadph-reduction-s1-c29e77866f.svg]]
> > [!step] Electrons
> > The ring N lone pair pushes electrons round the ring so that the C4–H bond leaves as hydride, which adds to the thioester carbon; NADP⁺ (aromatic pyridinium) forms.
>
> *3D:* [[07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)|NADPH (truncated model: 1-methyl-1,4-dihydronicotinamide)]] · [[07 Molecules/HMG-CoA (truncated - CoA = ethyl)|HMG-CoA (truncated: CoA = ethyl)]]
>
>
> ### Step 2: Expulsion of CoA–SH gives the aldehyde
> ![[mech-ch21-hmg-coa-nadph-reduction-s2-ef1562246e.svg]]
> > [!step] Electrons
> > The O⁻ re-forms C=O, the C–S bond breaks and the sulfur is protonated by an enzyme acid (modelled as H3O⁺).
>
> *3D:* [[07 Molecules/tetrahedral intermediate (3a15)|tetrahedral intermediate]] · [[07 Molecules/mevaldehyde|mevaldehyde]] · [[07 Molecules/ethanethiol|HSCoA (truncated)]]


## Ester formation by SN2 reaction of a carboxylate with a primary alkyl halide

<div class="mx-meta"><b>SN2</b> · CH₃I, (acid first deprotonated by base, e.g. K₂CO₃ or NaOH) · polar aprotic solvent (DMF/acetone), room temperature · §21.3</div>
<div class="mx-eq">CH₃CO₂⁻ + CH₃I → CH₃CO₂CH₃ + I⁻</div>

Here the carboxylate oxygen is the nucleophile and the alkyl carbon is attacked (backside, one step) – the acyl carbon is not involved. Works only with methyl and primary halides.

> [!why] Key points
> Contrast with Fischer esterification (substitution at the acyl carbon) – here the alcohol-derived C–O bond is formed.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-carboxylate-sn2-ester"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted backside attack
> ![[mech-ch21-carboxylate-sn2-ester-s1-3c1f24bd11.svg]]
> > [!step] Electrons
> > A lone pair on the carboxylate O attacks the CH3 carbon from the side opposite I; the C–I bond breaks as the C–O bond forms (one step, 5-coordinate transition state).
>
> *3D:* [[07 Molecules/ethanoate (acetate) ion|ethanoate ion]] · [[07 Molecules/iodomethane|iodomethane]] · [[07 Molecules/SN2 transition state (c77f)|SN2 transition state]] · [[07 Molecules/methyl ethanoate|methyl ethanoate]] · [[07 Molecules/iodide ion|iodide ion]]


## Step-growth polymerisation: forming one amide link of nylon 6,6

<div class="mx-meta"><b>polymerisation (step-growth), nucleophilic acyl substitution (addition–elimination)</b> · hexane-1,6-diamine, hexanedioyl dichloride (or hexanedioic acid at 280 °C) · lab: room temperature at a water/organic interface (with NaOH); industry: diacid + diamine salt heated to 280 °C · §21.9</div>
<div class="mx-eq">n H₂N(CH₂)₆NH₂ + n ClOC(CH₂)₄COCl → –[NH(CH₂)₆NHCO(CH₂)₄CO]n– + 2n HCl</div>

Each amide bond forms independently by nucleophilic acyl substitution of an amine on an acyl chloride. Because both monomers are difunctional, every product still has reactive ends and chains grow step by step; HCl is lost each time (a condensation polymer).

> [!why] Key points
> Chain-growth (addition) polymers grow by a reactive chain end adding monomer; step-growth polymers form each bond independently, usually losing a small molecule (H₂O, HCl, CH₃OH).
> PET (Dacron/Mylar): dimethyl terephthalate + ethane-1,2-diol by transesterification, losing CH₃OH.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-nylon-66-amide-link"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Amine end adds to an acyl chloride end
> ![[mech-ch21-nylon-66-amide-link-s1-cc314b1f0f.svg]]
> > [!step] Electrons
> > A terminal NH2 lone pair attacks the δ+ carbonyl carbon of the diacid chloride.
>
> *3D:* [[07 Molecules/hexanedioyl dichloride (adipoyl chloride)|hexanedioyl dichloride (adipoyl chloride)]] · [[07 Molecules/hexane-1,6-diamine|hexane-1,6-diamine]]
>
>
> ### Step 2: Chloride leaves
> ![[mech-ch21-nylon-66-amide-link-s2-a7c2838f49.svg]]
> > [!step] Electrons
> > C=O re-forms and Cl⁻ is expelled.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (9541)|tetrahedral intermediate]]
>
>
> ### Step 3: Loss of H⁺: the amide link (dimer) forms
> ![[mech-ch21-nylon-66-amide-link-s3-d60773c656.svg]]
> > [!step] Electrons
> > Base removes the N–H proton. The dimer has an NH2 at one end and COCl at the other, so it can react again – repeated thousands of times gives the polymer.
>
> *3D:* [[07 Molecules/N-protonated amide (788b)|N-protonated amide]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]] · [[07 Molecules/dimer with reactive ends (repeat unit –NH(CH2)6NHCO(CH2)4CO–)|dimer with reactive ends (repeat unit –NH(CH2)6NHCO(CH2)4CO–)]]


## Enzymatic ester hydrolysis via an acyl-enzyme intermediate (lipase, truncated model)

<div class="mx-meta"><b>biological / enzymatic, nucleophilic acyl substitution (addition–elimination), hydrolysis</b> · lipase (Ser–OH, His base), H₂O · enzyme active site, pH ≈ 7–8, 37 °C · §21.6</div>
<div class="mx-eq">fat (ester) + H₂O → fatty acid + glycerol (via acyl–enzyme)</div>

Two successive nucleophilic acyl substitutions: (1) transesterification – the serine OH of the enzyme attacks the ester and the glycerol alkoxide leaves, giving an acyl enzyme; (2) hydrolysis – water attacks the acyl enzyme and the serine is released, regenerating the enzyme. Protease hydrolysis of amides follows the same pattern.

> [!why] Key points
> Full details: Section 29.2. β-Lactam antibiotics block the analogous serine transpeptidase by forming a stable acyl enzyme.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-lipase-acyl-enzyme"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Serine O attacks the fat ester (His acts as base)
> ![[mech-ch21-lipase-acyl-enzyme-s1-514e14bfa3.svg]]
> > [!step] Electrons
> > The histidine N removes the serine O–H proton as the serine O adds to the ester carbonyl. (Serine truncated to CH3OH, histidine to imidazole, fat to a monoacylglycerol.)
>
> *3D:* [[07 Molecules/fat ester (truncated - glycerol monopentanoate)|fat ester (truncated: glycerol monopentanoate)]] · [[07 Molecules/methanol|serine side chain of lipase (truncated: CH3OH)]] · [[07 Molecules/imidazole (truncated model of enzyme histidine base)|histidine side chain (imidazole)]]
>
>
> ### Step 2: Glycerol leaves: acyl enzyme forms
> ![[mech-ch21-lipase-acyl-enzyme-s2-91a9cebc93.svg]]
> > [!step] Electrons
> > C=O re-forms and the C–O(glycerol) bond breaks; the leaving alkoxide is protonated by the His–H⁺. The acyl group is now an ester of the enzyme serine.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (8753)|tetrahedral intermediate]]
>
>
> ### Step 3: Water attacks the acyl enzyme
> ![[mech-ch21-lipase-acyl-enzyme-s3-e9f3a3b52a.svg]]
> > [!step] Electrons
> > His removes a proton from water as it adds to the acyl-enzyme carbonyl.
>
> *3D:* [[07 Molecules/acyl enzyme (truncated)|acyl enzyme (truncated)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 4: Enzyme serine is released
> ![[mech-ch21-lipase-acyl-enzyme-s4-3533012ac1.svg]]
> > [!step] Electrons
> > Collapse expels the serine O (reprotonated by His–H⁺): the fatty acid is released and the enzyme is regenerated.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (4c4f)|tetrahedral intermediate]] · [[07 Molecules/fatty acid (pentanoic acid model)|fatty acid (pentanoic acid model)]] · [[07 Molecules/methanol|serine regenerated (truncated)]]


## β-Lactam antibiotic acylating the serine of transpeptidase (truncated model)

<div class="mx-meta"><b>biological / enzymatic, nucleophilic acyl substitution (addition–elimination)</b> · transpeptidase serine –OH · bacterial cell wall enzyme · §21 Chemistry Matters</div>
<div class="mx-eq">penicillin β-lactam + Enz–OH → ring-opened acyl enzyme (inactive)</div>

The strained four-membered amide ring is unusually electrophilic: the serine OH opens it by nucleophilic acyl substitution, leaving the enzyme permanently acylated and unable to build the bacterial cell wall.

> [!why] Key points
> Bacterial β-lactamases hydrolyse this acyl enzyme, causing resistance; inhibitors such as tazobactam trap the β-lactamase (Problem 21-42).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch21-beta-lactam-transpeptidase"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Serine O adds to the β-lactam carbonyl
> ![[mech-ch21-beta-lactam-transpeptidase-s1-4e2812fbd9.svg]]
> > [!step] Electrons
> > Ring strain (≈90° angles at an sp² carbon) and poor amide resonance in the bent ring make the lactam carbonyl very reactive; a His base removes the serine O–H proton as the O attacks it.
>
> *3D:* [[07 Molecules/β-lactam ring (truncated - 1-methylazetidin-2-one)|β-lactam ring (truncated: 1-methylazetidin-2-one)]] · [[07 Molecules/methanol|serine of transpeptidase (truncated: CH3OH)]] · [[07 Molecules/imidazole (truncated model of enzyme histidine base)|histidine side chain (imidazole)]]
>
>
> ### Step 2: Ring opens: C–N bond breaks
> ![[mech-ch21-beta-lactam-transpeptidase-s2-4288b37511.svg]]
> > [!step] Electrons
> > C=O re-forms and the ring C–N bond breaks, relieving the strain; the nitrogen takes the proton from His–H⁺. The enzyme is now a stable ester (acyl enzyme) and is inactive.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (4f34)|tetrahedral intermediate]] · [[07 Molecules/ring-opened acyl enzyme (truncated)|ring-opened acyl enzyme (truncated)]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
