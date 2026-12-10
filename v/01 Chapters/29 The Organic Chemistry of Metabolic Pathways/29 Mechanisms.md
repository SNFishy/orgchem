---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 29
page: "mechanisms"
mechanisms: 31
tags: ["oc/ch29", "oc/mechanisms", "mech/alpha-substitution", "mech/biological-enzymatic", "mech/condensation", "mech/conjugate-addition", "mech/e1cb", "mech/elimination-other", "mech/hydrolysis", "mech/nucleophilic-acyl-substitution-addition-elimination", "mech/nucleophilic-addition", "mech/oxidation", "mech/reduction", "mech/tautomerism"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 29"]]})
```

> [!tabs]
> [[29 Source Notes|Source]] [[29 Simple Notes|Simple]] **Mechanisms** [[29 Flashcards|Flashcards]] [[29 Practice Questions|Questions]] [[29 Exam Paper|Paper]] [[29 Definitions|Defs]] [[29 Equations|Eqns]] [[28 Mechanisms|◀ 28]] [[30 Mechanisms|30 ▶]]

# 29 · Mechanisms

> [!lede]
> Every mechanism in chapter 29, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 29, strip: true})
```

> [!hero] 31 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (31)
> - [[#Phosphorylation of glucose by ATP (hexokinase)|Phosphorylation of glucose by ATP (hexokinase)]]
> - [[#Lipase hydrolysis of a triacylglycerol (Ser–His–Asp catalytic triad)|Lipase hydrolysis of a triacylglycerol (Ser–His–Asp catalytic triad)]]
> - [[#Oxidation of sn-glycerol 3-phosphate to dihydroxyacetone phosphate by NAD⁺|Oxidation of sn-glycerol 3-phosphate to dihydroxyacetone phosphate by NAD⁺]]
> - [[#β-Oxidation step 1: FAD-dependent dehydrogenation of a fatty acyl CoA|β-Oxidation step 1: FAD-dependent dehydrogenation of a fatty acyl CoA]]
> - [[#β-Oxidation step 2: conjugate addition of water to an α,β-unsaturated acyl CoA|β-Oxidation step 2: conjugate addition of water to an α,β-unsaturated acyl CoA]]
> - [[#β-Oxidation step 3: NAD⁺ oxidation of a β-hydroxyacyl CoA|β-Oxidation step 3: NAD⁺ oxidation of a β-hydroxyacyl CoA]]
> - [[#β-Oxidation step 4: thiolase retro-Claisen cleavage of a β-ketoacyl CoA|β-Oxidation step 4: thiolase retro-Claisen cleavage of a β-ketoacyl CoA]]
> - [[#Fatty-acid synthesis steps 1, 2 and 4: thioester exchange (acetyl CoA → acetyl ACP)|Fatty-acid synthesis steps 1, 2 and 4: thioester exchange (acetyl CoA → acetyl ACP)]]
> - [[#Biotin-dependent carboxylation of acetyl CoA to malonyl CoA (fatty-acid synthesis step 3)|Biotin-dependent carboxylation of acetyl CoA to malonyl CoA (fatty-acid synthesis step 3)]]
> - [[#Fatty-acid synthesis step 5: decarboxylative Claisen condensation|Fatty-acid synthesis step 5: decarboxylative Claisen condensation]]
> - [[#Fatty-acid synthesis step 6: NADPH reduction of acetoacetyl ACP|Fatty-acid synthesis step 6: NADPH reduction of acetoacetyl ACP]]
> - [[#Fatty-acid synthesis step 7: E1cB dehydration of β-hydroxybutyryl ACP|Fatty-acid synthesis step 7: E1cB dehydration of β-hydroxybutyryl ACP]]
> - [[#Fatty-acid synthesis step 8: conjugate reduction of crotonyl ACP by NADPH|Fatty-acid synthesis step 8: conjugate reduction of crotonyl ACP by NADPH]]
> - [[#Glycolysis step 2: isomerisation of glucose 6-phosphate to fructose 6-phosphate|Glycolysis step 2: isomerisation of glucose 6-phosphate to fructose 6-phosphate]]
> - [[#Glycolysis step 4: class I aldolase retro-aldol cleavage of fructose 1,6-bisphosphate|Glycolysis step 4: class I aldolase retro-aldol cleavage of fructose 1,6-bisphosphate]]
> - [[#Glycolysis step 5: triose phosphate isomerase (DHAP → glyceraldehyde 3-phosphate)|Glycolysis step 5: triose phosphate isomerase (DHAP → glyceraldehyde 3-phosphate)]]
> - [[#Glycolysis step 6: oxidation and phosphorylation of glyceraldehyde 3-phosphate (GAPDH)|Glycolysis step 6: oxidation and phosphorylation of glyceraldehyde 3-phosphate (GAPDH)]]
> - [[#Glycolysis step 10: phosphoryl transfer from PEP to ADP and tautomerisation to pyruvate|Glycolysis step 10: phosphoryl transfer from PEP to ADP and tautomerisation to pyruvate]]
> - [[#Glycolysis step 8: phosphoglycerate mutase (via 2,3-bisphosphoglycerate)|Glycolysis step 8: phosphoglycerate mutase (via 2,3-bisphosphoglycerate)]]
> - [[#Glycolysis step 9: enolase E1cB dehydration of 2-phosphoglycerate|Glycolysis step 9: enolase E1cB dehydration of 2-phosphoglycerate]]
> - [[#Pyruvate → acetyl CoA: thiamin diphosphate (TPP) and lipoamide mechanism|Pyruvate → acetyl CoA: thiamin diphosphate (TPP) and lipoamide mechanism]]
> - [[#Citric acid cycle step 1: citrate synthase (aldol addition of acetyl CoA to oxaloacetate, then thioester hydrolysis)|Citric acid cycle step 1: citrate synthase (aldol addition of acetyl CoA to oxaloacetate, then thioester hydrolysis)]]
> - [[#Citric acid cycle step 2: aconitase – E1cB dehydration of citrate and conjugate addition of water|Citric acid cycle step 2: aconitase – E1cB dehydration of citrate and conjugate addition of water]]
> - [[#Citric acid cycle step 3: oxidation of isocitrate and decarboxylation to α-ketoglutarate|Citric acid cycle step 3: oxidation of isocitrate and decarboxylation to α-ketoglutarate]]
> - [[#Citric acid cycle step 5: succinyl CoA → succinate with GTP formation|Citric acid cycle step 5: succinyl CoA → succinate with GTP formation]]
> - [[#Citric acid cycle step 7: fumarase – anti conjugate addition of water to fumarate|Citric acid cycle step 7: fumarase – anti conjugate addition of water to fumarate]]
> - [[#Gluconeogenesis step 2: decarboxylation/phosphorylation of oxaloacetate by GTP (PEP carboxykinase)|Gluconeogenesis step 2: decarboxylation/phosphorylation of oxaloacetate by GTP (PEP carboxykinase)]]
> - [[#Gluconeogenesis step 6: reduction of 1,3-bisphosphoglycerate to glyceraldehyde 3-phosphate by NADH|Gluconeogenesis step 6: reduction of 1,3-bisphosphoglycerate to glyceraldehyde 3-phosphate by NADH]]
> - [[#Gluconeogenesis step 9: hydrolysis of fructose 1,6-bisphosphate (water as nucleophile)|Gluconeogenesis step 9: hydrolysis of fructose 1,6-bisphosphate (water as nucleophile)]]
> - [[#Gluconeogenesis step 11: glucose 6-phosphatase via a phosphohistidine intermediate|Gluconeogenesis step 11: glucose 6-phosphatase via a phosphohistidine intermediate]]
> - [[#PLP-dependent transamination of an α-amino acid (first half: amino acid → α-keto acid + PMP)|PLP-dependent transamination of an α-amino acid (first half: amino acid → α-keto acid + PMP)]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch29-atp-phosphorylation-glucose", "name": "Phosphorylation of glucose by ATP (hexokinase)", "mols": [{"sdf": "07 Molecules/sdf/9f2d06e160.sdf", "svg": "07 Molecules/_svg/9f2d06e160.svg", "name": "β-D-glucose", "role": "reactant", "dashed": [], "note": "07 Molecules/β-D-glucopyranose"}, {"sdf": "07 Molecules/sdf/44b513fac4.sdf", "svg": "07 Molecules/_svg/44b513fac4.svg", "name": "ATP (truncated model: methyl triphosphate; adenosine = CH3)", "role": "reagent", "dashed": [], "note": "07 Molecules/ATP (truncated model - adenosine = CH3)"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "Asp/Glu carboxylate base (truncated model: ethanoate)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/bfe916f6a2.sdf", "svg": "07 Molecules/_svg/bfe916f6a2.svg", "name": "glucose 6-phosphate", "role": "product", "dashed": [], "note": "07 Molecules/glucose 6-phosphate"}, {"sdf": "07 Molecules/sdf/bf1d9e1fbc.sdf", "svg": "07 Molecules/_svg/bf1d9e1fbc.svg", "name": "ADP (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/ADP (truncated model)"}, {"sdf": "07 Molecules/sdf/8d935c510e.sdf", "svg": "07 Molecules/_svg/8d935c510e.svg", "name": "trigonal-bipyramidal TS at phosphorus", "role": "transition state", "dashed": [[5, 6], [6, 10]], "note": "07 Molecules/trigonal-bipyramidal TS at phosphorus (8d93)"}, {"sdf": "07 Molecules/sdf/aecec3957a.sdf", "svg": "07 Molecules/_svg/aecec3957a.svg", "name": "C6H11O9P-2", "role": "product", "dashed": [], "note": "07 Molecules/C6H11O9P-2"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic (acetic) acid", "role": "product", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}]}, {"id": "ch29-lipase-triacylglycerol-hydrolysis", "name": "Lipase hydrolysis of a triacylglycerol (Ser–His–Asp catalytic triad)", "mols": [{"sdf": "07 Molecules/sdf/89b394fd02.sdf", "svg": "07 Molecules/_svg/89b394fd02.svg", "name": "serine side chain (truncated model: ethanol)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanol (H₄ = pro-R hydrogen)"}, {"sdf": "07 Molecules/sdf/151c8ce719.sdf", "svg": "07 Molecules/_svg/151c8ce719.svg", "name": "histidine side chain (truncated model: 4-methylimidazole)", "role": "catalyst", "dashed": [], "note": "07 Molecules/His 274 (neutral, base)"}, {"sdf": "07 Molecules/sdf/7518fd9ac2.sdf", "svg": "07 Molecules/_svg/7518fd9ac2.svg", "name": "triacylglycerol (truncated model: methyl butanoate; OR = diacylglycerol)", "role": "reactant", "dashed": [], "note": "07 Molecules/triacylglycerol (truncated model - methyl butanoate, OR = diacylglycer"}, {"sdf": "07 Molecules/sdf/862ea4f504.sdf", "svg": "07 Molecules/_svg/862ea4f504.svg", "name": "tetrahedral intermediate (truncated)", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (truncated)"}, {"sdf": "07 Molecules/sdf/aa8a52383b.sdf", "svg": "07 Molecules/_svg/aa8a52383b.svg", "name": "acyl-enzyme (truncated: ethyl butanoate)", "role": "intermediate", "dashed": [], "note": "07 Molecules/acyl-enzyme (truncated - ethyl butanoate)"}, {"sdf": "07 Molecules/sdf/550729bf89.sdf", "svg": "07 Molecules/_svg/550729bf89.svg", "name": "diacylglycerol (truncated model: methanol)", "role": "product", "dashed": [], "note": "07 Molecules/methanol"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/1f78679d28.sdf", "svg": "07 Molecules/_svg/1f78679d28.svg", "name": "fatty acid (truncated: butanoic acid)", "role": "product", "dashed": [], "note": "07 Molecules/butanoic acid (fatty acid, model)"}]}, {"id": "ch29-glycerol-phosphate-nad-oxidation", "name": "Oxidation of sn-glycerol 3-phosphate to dihydroxyacetone phosphate by NAD⁺", "mols": [{"sdf": "07 Molecules/sdf/5d885cd6b9.sdf", "svg": "07 Molecules/_svg/5d885cd6b9.svg", "name": "sn-glycerol 3-phosphate ((R)-glycerol 3-phosphate)", "role": "reactant", "dashed": [], "note": "07 Molecules/sn-glycerol 3-phosphate ((R)-glycerol 3-phosphate)"}, {"sdf": "07 Molecules/sdf/151c8ce719.sdf", "svg": "07 Molecules/_svg/151c8ce719.svg", "name": "histidine side chain (truncated model: 4-methylimidazole)", "role": "catalyst", "dashed": [], "note": "07 Molecules/His 274 (neutral, base)"}, {"sdf": "07 Molecules/sdf/6151129c3c.sdf", "svg": "07 Molecules/_svg/6151129c3c.svg", "name": "NAD⁺ (truncated model: 1-methylnicotinamide cation)", "role": "reagent", "dashed": [], "note": "07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)"}, {"sdf": "07 Molecules/sdf/71ab8480e9.sdf", "svg": "07 Molecules/_svg/71ab8480e9.svg", "name": "dihydroxyacetone phosphate (DHAP)", "role": "product", "dashed": [], "note": "07 Molecules/dihydroxyacetone phosphate"}, {"sdf": "07 Molecules/sdf/6f99667765.sdf", "svg": "07 Molecules/_svg/6f99667765.svg", "name": "NADH (truncated model: 1-methyl-1,4-dihydronicotinamide)", "role": "product", "dashed": [], "note": "07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)"}, {"sdf": "07 Molecules/sdf/9b9a84ef42.sdf", "svg": "07 Molecules/_svg/9b9a84ef42.svg", "name": "His 274 imidazolium (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/His 274 imidazolium (truncated model)"}]}, {"id": "ch29-acyl-coa-dehydrogenase-fad", "name": "β-Oxidation step 1: FAD-dependent dehydrogenation of a fatty acyl CoA", "mols": [{"sdf": "07 Molecules/sdf/b04c3b09db.sdf", "svg": "07 Molecules/_svg/b04c3b09db.svg", "name": "butanoyl CoA (truncated model: CoA = CH3)", "role": "reactant", "dashed": [], "note": "07 Molecules/butyryl ACP (truncated model)"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "Asp/Glu carboxylate base (truncated model: ethanoate)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/d5a623eb90.sdf", "svg": "07 Molecules/_svg/d5a623eb90.svg", "name": "thioester enolate", "role": "intermediate", "dashed": [], "note": "07 Molecules/thioester enolate (d5a6)"}, {"sdf": "07 Molecules/sdf/d2a578e6f3.sdf", "svg": "07 Molecules/_svg/d2a578e6f3.svg", "name": "FAD (truncated model: 10-methylisoalloxazine)", "role": "reagent", "dashed": [], "note": "07 Molecules/FAD (truncated model - 10-methylisoalloxazine)"}, {"sdf": "07 Molecules/sdf/105a061e49.sdf", "svg": "07 Molecules/_svg/105a061e49.svg", "name": "trans-but-2-enoyl CoA (crotonyl CoA, truncated)", "role": "product", "dashed": [], "note": "07 Molecules/trans-crotonyl ACP (truncated model - S-methyl thioester)"}, {"sdf": "07 Molecules/sdf/8d4f75a7ed.sdf", "svg": "07 Molecules/_svg/8d4f75a7ed.svg", "name": "FADH₂ (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/FADH₂ (truncated model)"}]}, {"id": "ch29-enoyl-coa-hydratase", "name": "β-Oxidation step 2: conjugate addition of water to an α,β-unsaturated acyl CoA", "mols": [{"sdf": "07 Molecules/sdf/105a061e49.sdf", "svg": "07 Molecules/_svg/105a061e49.svg", "name": "crotonyl CoA (truncated)", "role": "reactant", "dashed": [], "note": "07 Molecules/trans-crotonyl ACP (truncated model - S-methyl thioester)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "Asp/Glu carboxylate base (truncated model: ethanoate)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/b7405d6088.sdf", "svg": "07 Molecules/_svg/b7405d6088.svg", "name": "(S)-3-hydroxybutanoyl CoA (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/(S)-3-hydroxybutanoyl CoA (truncated)"}, {"sdf": "07 Molecules/sdf/926f07b4ab.sdf", "svg": "07 Molecules/_svg/926f07b4ab.svg", "name": "S-methyl 3-hydroxybutanethioate (truncated model of 3-hydroxybutyryl ACP)", "role": "product", "dashed": [], "note": "07 Molecules/S-methyl 3-hydroxybutanethioate (truncated model of 3-hydroxybutyryl A"}]}, {"id": "ch29-hydroxyacyl-coa-dehydrogenase", "name": "β-Oxidation step 3: NAD⁺ oxidation of a β-hydroxyacyl CoA", "mols": [{"sdf": "07 Molecules/sdf/b7405d6088.sdf", "svg": "07 Molecules/_svg/b7405d6088.svg", "name": "(S)-3-hydroxybutanoyl CoA (truncated)", "role": "reactant", "dashed": [], "note": "07 Molecules/(S)-3-hydroxybutanoyl CoA (truncated)"}, {"sdf": "07 Molecules/sdf/151c8ce719.sdf", "svg": "07 Molecules/_svg/151c8ce719.svg", "name": "histidine side chain (truncated model: 4-methylimidazole)", "role": "catalyst", "dashed": [], "note": "07 Molecules/His 274 (neutral, base)"}, {"sdf": "07 Molecules/sdf/6151129c3c.sdf", "svg": "07 Molecules/_svg/6151129c3c.svg", "name": "NAD⁺ (truncated model: 1-methylnicotinamide cation)", "role": "reagent", "dashed": [], "note": "07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)"}, {"sdf": "07 Molecules/sdf/cd7c5c1280.sdf", "svg": "07 Molecules/_svg/cd7c5c1280.svg", "name": "acetoacetyl CoA (β-ketoacyl CoA, truncated)", "role": "product", "dashed": [], "note": "07 Molecules/acetoacetyl ACP (truncated model - S-methyl thioester)"}, {"sdf": "07 Molecules/sdf/6f99667765.sdf", "svg": "07 Molecules/_svg/6f99667765.svg", "name": "NADH (truncated model: 1-methyl-1,4-dihydronicotinamide)", "role": "product", "dashed": [], "note": "07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)"}, {"sdf": "07 Molecules/sdf/9b9a84ef42.sdf", "svg": "07 Molecules/_svg/9b9a84ef42.svg", "name": "His 274 imidazolium (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/His 274 imidazolium (truncated model)"}]}, {"id": "ch29-thiolase-retro-claisen", "name": "β-Oxidation step 4: thiolase retro-Claisen cleavage of a β-ketoacyl CoA", "mols": [{"sdf": "07 Molecules/sdf/a74654d3e2.sdf", "svg": "07 Molecules/_svg/a74654d3e2.svg", "name": "3-oxohexanoyl CoA (truncated)", "role": "reactant", "dashed": [], "note": "07 Molecules/3-oxohexanoyl CoA (truncated)"}, {"sdf": "07 Molecules/sdf/5ac4294d1f.sdf", "svg": "07 Molecules/_svg/5ac4294d1f.svg", "name": "cysteine thiolate (truncated model: ethanethiolate)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanethiolate ion"}, {"sdf": "07 Molecules/sdf/ab66d309ca.sdf", "svg": "07 Molecules/_svg/ab66d309ca.svg", "name": "butanoyl-enzyme thioester (truncated)", "role": "intermediate", "dashed": [], "note": "07 Molecules/butanoyl-enzyme thioester (truncated)"}, {"sdf": "07 Molecules/sdf/75aa6e0007.sdf", "svg": "07 Molecules/_svg/75aa6e0007.svg", "name": "acetyl CoA enolate (truncated)", "role": "intermediate", "dashed": [], "note": "07 Molecules/thioester enolate (truncated model) (75aa)"}, {"sdf": "07 Molecules/sdf/01c09cde6f.sdf", "svg": "07 Molecules/_svg/01c09cde6f.svg", "name": "acetyl CoA (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/acetyl CoA (truncated model - S-methyl thioethanoate)"}, {"sdf": "07 Molecules/sdf/ed40d3a2dd.sdf", "svg": "07 Molecules/_svg/ed40d3a2dd.svg", "name": "coenzyme A thiolate (truncated: CH3S⁻)", "role": "reagent", "dashed": [], "note": "07 Molecules/coenzyme A thiolate (truncated model)"}, {"sdf": "07 Molecules/sdf/b04c3b09db.sdf", "svg": "07 Molecules/_svg/b04c3b09db.svg", "name": "butanoyl CoA (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/butyryl ACP (truncated model)"}]}, {"id": "ch29-fas-acyl-transfer-acp", "name": "Fatty-acid synthesis steps 1, 2 and 4: thioester exchange (acetyl CoA → acetyl ACP)", "mols": [{"sdf": "07 Molecules/sdf/01c09cde6f.sdf", "svg": "07 Molecules/_svg/01c09cde6f.svg", "name": "acetyl CoA (truncated: CoA = CH3)", "role": "reactant", "dashed": [], "note": "07 Molecules/acetyl CoA (truncated model - S-methyl thioethanoate)"}, {"sdf": "07 Molecules/sdf/a85617c9fb.sdf", "svg": "07 Molecules/_svg/a85617c9fb.svg", "name": "ACP thiolate (truncated model: propane-1-thiolate)", "role": "reagent", "dashed": [], "note": "07 Molecules/ACP thiolate (truncated model - propane-1-thiolate)"}, {"sdf": "07 Molecules/sdf/e49206c510.sdf", "svg": "07 Molecules/_svg/e49206c510.svg", "name": "acetyl ACP (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/acetyl ACP (truncated)"}, {"sdf": "07 Molecules/sdf/ed40d3a2dd.sdf", "svg": "07 Molecules/_svg/ed40d3a2dd.svg", "name": "CoA thiolate (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/coenzyme A thiolate (truncated model)"}]}, {"id": "ch29-biotin-carboxylation-acetyl-coa", "name": "Biotin-dependent carboxylation of acetyl CoA to malonyl CoA (fatty-acid synthesis step 3)", "mols": [{"sdf": "07 Molecules/sdf/ee823808af.sdf", "svg": "07 Molecules/_svg/ee823808af.svg", "name": "N-carboxybiotin (truncated model: N-carboxyimidazolidin-2-one)", "role": "reagent", "dashed": [], "note": "07 Molecules/N-carboxybiotin (truncated model - N-carboxyimidazolidin-2-one)"}, {"sdf": "07 Molecules/sdf/e86672e710.sdf", "svg": "07 Molecules/_svg/e86672e710.svg", "name": "enzyme Lys–NH₃⁺ (truncated: methylammonium)", "role": "catalyst", "dashed": [], "note": "07 Molecules/enzyme acid H–A (modelled as methylammonium)"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/carbon dioxide"}, {"sdf": "07 Molecules/sdf/01c09cde6f.sdf", "svg": "07 Molecules/_svg/01c09cde6f.svg", "name": "acetyl CoA (truncated)", "role": "reactant", "dashed": [], "note": "07 Molecules/acetyl CoA (truncated model - S-methyl thioethanoate)"}, {"sdf": "07 Molecules/sdf/5065f3689a.sdf", "svg": "07 Molecules/_svg/5065f3689a.svg", "name": "enzyme base (truncated: methylamine)", "role": "catalyst", "dashed": [], "note": "07 Molecules/methylamine (truncated model of the lysine side chain)"}, {"sdf": "07 Molecules/sdf/4d46d2caf4.sdf", "svg": "07 Molecules/_svg/4d46d2caf4.svg", "name": "malonyl CoA (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/malonyl CoA (truncated model)"}]}, {"id": "ch29-fas-decarboxylative-claisen", "name": "Fatty-acid synthesis step 5: decarboxylative Claisen condensation", "mols": [{"sdf": "07 Molecules/sdf/efc3318f57.sdf", "svg": "07 Molecules/_svg/efc3318f57.svg", "name": "malonyl ACP (truncated)", "role": "reactant", "dashed": [], "note": "07 Molecules/malonyl ACP (truncated)"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide", "role": "product", "dashed": [], "note": "07 Molecules/carbon dioxide"}, {"sdf": "07 Molecules/sdf/94e54923ac.sdf", "svg": "07 Molecules/_svg/94e54923ac.svg", "name": "acetyl synthase (acetyl–Cys thioester, truncated)", "role": "reactant", "dashed": [], "note": "07 Molecules/acyl CoA thioester (truncated)"}, {"sdf": "07 Molecules/sdf/d2ab1f2952.sdf", "svg": "07 Molecules/_svg/d2ab1f2952.svg", "name": "acetoacetyl ACP (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/acetoacetyl ACP (truncated)"}, {"sdf": "07 Molecules/sdf/5ac4294d1f.sdf", "svg": "07 Molecules/_svg/5ac4294d1f.svg", "name": "ethanethiolate ion", "role": "product", "dashed": [], "note": "07 Molecules/ethanethiolate ion"}]}, {"id": "ch29-fas-ketoreduction-nadph", "name": "Fatty-acid synthesis step 6: NADPH reduction of acetoacetyl ACP", "mols": [{"sdf": "07 Molecules/sdf/d2ab1f2952.sdf", "svg": "07 Molecules/_svg/d2ab1f2952.svg", "name": "acetoacetyl ACP (truncated)", "role": "reactant", "dashed": [], "note": "07 Molecules/acetoacetyl ACP (truncated)"}, {"sdf": "07 Molecules/sdf/6f99667765.sdf", "svg": "07 Molecules/_svg/6f99667765.svg", "name": "NADPH (truncated model: 1-methyl-1,4-dihydronicotinamide)", "role": "reagent", "dashed": [], "note": "07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "enzyme acid H–A (truncated model: ethanoic acid)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/38a62cf019.sdf", "svg": "07 Molecules/_svg/38a62cf019.svg", "name": "(R)-3-hydroxybutanoyl ACP (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/(R)-3-hydroxybutanoyl ACP (truncated)"}, {"sdf": "07 Molecules/sdf/6151129c3c.sdf", "svg": "07 Molecules/_svg/6151129c3c.svg", "name": "NADP⁺ (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)"}, {"sdf": "07 Molecules/sdf/71155ff13c.sdf", "svg": "07 Molecules/_svg/71155ff13c.svg", "name": "C7H14O2S", "role": "product", "dashed": [], "note": "07 Molecules/C7H14O2S"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate (acetate) ion", "role": "product", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}]}, {"id": "ch29-fas-e1cb-dehydration", "name": "Fatty-acid synthesis step 7: E1cB dehydration of β-hydroxybutyryl ACP", "mols": [{"sdf": "07 Molecules/sdf/38a62cf019.sdf", "svg": "07 Molecules/_svg/38a62cf019.svg", "name": "(R)-3-hydroxybutanoyl ACP (truncated)", "role": "reactant", "dashed": [], "note": "07 Molecules/(R)-3-hydroxybutanoyl ACP (truncated)"}, {"sdf": "07 Molecules/sdf/151c8ce719.sdf", "svg": "07 Molecules/_svg/151c8ce719.svg", "name": "histidine side chain (truncated model: 4-methylimidazole)", "role": "catalyst", "dashed": [], "note": "07 Molecules/His 274 (neutral, base)"}, {"sdf": "07 Molecules/sdf/31881927d8.sdf", "svg": "07 Molecules/_svg/31881927d8.svg", "name": "trans-crotonyl ACP (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/trans-crotonyl ACP (truncated)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}]}, {"id": "ch29-fas-enoyl-reduction-nadph", "name": "Fatty-acid synthesis step 8: conjugate reduction of crotonyl ACP by NADPH", "mols": [{"sdf": "07 Molecules/sdf/31881927d8.sdf", "svg": "07 Molecules/_svg/31881927d8.svg", "name": "trans-crotonyl ACP (truncated)", "role": "reactant", "dashed": [], "note": "07 Molecules/trans-crotonyl ACP (truncated)"}, {"sdf": "07 Molecules/sdf/6f99667765.sdf", "svg": "07 Molecules/_svg/6f99667765.svg", "name": "NADPH (truncated model: 1-methyl-1,4-dihydronicotinamide)", "role": "reagent", "dashed": [], "note": "07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)"}, {"sdf": "07 Molecules/sdf/bcba0b5718.sdf", "svg": "07 Molecules/_svg/bcba0b5718.svg", "name": "butyryl ACP (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/butyryl ACP (truncated)"}, {"sdf": "07 Molecules/sdf/6151129c3c.sdf", "svg": "07 Molecules/_svg/6151129c3c.svg", "name": "NADP⁺ (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate (acetate) ion", "role": "product", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}]}, {"id": "ch29-glucose-6-phosphate-isomerase", "name": "Glycolysis step 2: isomerisation of glucose 6-phosphate to fructose 6-phosphate", "mols": [{"sdf": "07 Molecules/sdf/51fdcdd0d4.sdf", "svg": "07 Molecules/_svg/51fdcdd0d4.svg", "name": "α-D-glucose 6-phosphate", "role": "reactant", "dashed": [], "note": "07 Molecules/α-D-glucose 6-phosphate"}, {"sdf": "07 Molecules/sdf/151c8ce719.sdf", "svg": "07 Molecules/_svg/151c8ce719.svg", "name": "histidine side chain (truncated model: 4-methylimidazole)", "role": "catalyst", "dashed": [], "note": "07 Molecules/His 274 (neutral, base)"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "enzyme acid H–A (truncated model: ethanoic acid)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/a12453dd44.sdf", "svg": "07 Molecules/_svg/a12453dd44.svg", "name": "open-chain glucose 6-phosphate", "role": "intermediate", "dashed": [], "note": "07 Molecules/open-chain glucose 6-phosphate"}, {"sdf": "07 Molecules/sdf/39f22153db.sdf", "svg": "07 Molecules/_svg/39f22153db.svg", "name": "cis-enediol intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/cis-enediol intermediate"}, {"sdf": "07 Molecules/sdf/b9a434e8dd.sdf", "svg": "07 Molecules/_svg/b9a434e8dd.svg", "name": "open-chain fructose 6-phosphate", "role": "intermediate", "dashed": [], "note": "07 Molecules/open-chain fructose 6-phosphate"}, {"sdf": "07 Molecules/sdf/33ffbcc2ee.sdf", "svg": "07 Molecules/_svg/33ffbcc2ee.svg", "name": "D-fructose 6-phosphate (furanose)", "role": "product", "dashed": [], "note": "07 Molecules/D-fructose 6-phosphate (furanose)"}, {"sdf": "07 Molecules/sdf/eeafad64cf.sdf", "svg": "07 Molecules/_svg/eeafad64cf.svg", "name": "fructose 6-phosphate", "role": "product", "dashed": [], "note": "07 Molecules/fructose 6-phosphate"}]}, {"id": "ch29-class-i-aldolase-retro-aldol", "name": "Glycolysis step 4: class I aldolase retro-aldol cleavage of fructose 1,6-bisphosphate", "mols": [{"sdf": "07 Molecules/sdf/5e036d0d73.sdf", "svg": "07 Molecules/_svg/5e036d0d73.svg", "name": "fructose 1,6-bisphosphate (open chain)", "role": "reactant", "dashed": [], "note": "07 Molecules/fructose 1,6-bisphosphate (open chain)"}, {"sdf": "07 Molecules/sdf/5065f3689a.sdf", "svg": "07 Molecules/_svg/5065f3689a.svg", "name": "enzyme lysine –NH₂ (truncated: methylamine)", "role": "catalyst", "dashed": [], "note": "07 Molecules/methylamine (truncated model of the lysine side chain)"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "enzyme acid H–A (truncated model: ethanoic acid)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/756fcb8f15.sdf", "svg": "07 Molecules/_svg/756fcb8f15.svg", "name": "carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/carbinolamine (756f)"}, {"sdf": "07 Molecules/sdf/40a7708013.sdf", "svg": "07 Molecules/_svg/40a7708013.svg", "name": "protonated Schiff base (iminium ion)", "role": "intermediate", "dashed": [], "note": "07 Molecules/iminium ion (truncated model)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/dcd5a6f55b.sdf", "svg": "07 Molecules/_svg/dcd5a6f55b.svg", "name": "glyceraldehyde 3-phosphate (GAP)", "role": "product", "dashed": [], "note": "07 Molecules/glyceraldehyde 3-phosphate (GAP)"}, {"sdf": "07 Molecules/sdf/2b65f924ef.sdf", "svg": "07 Molecules/_svg/2b65f924ef.svg", "name": "enamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/enamine of DHAP with lysine (truncated model - Lys = CH3NH–)"}, {"sdf": "07 Molecules/sdf/151c8ce719.sdf", "svg": "07 Molecules/_svg/151c8ce719.svg", "name": "histidine side chain (truncated model: 4-methylimidazole)", "role": "catalyst", "dashed": [], "note": "07 Molecules/His 274 (neutral, base)"}, {"sdf": "07 Molecules/sdf/5f06b54358.sdf", "svg": "07 Molecules/_svg/5f06b54358.svg", "name": "DHAP iminium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/DHAP iminium ion"}, {"sdf": "07 Molecules/sdf/7840d358bd.sdf", "svg": "07 Molecules/_svg/7840d358bd.svg", "name": "protonated carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated carbinolamine (7840)"}, {"sdf": "07 Molecules/sdf/71ab8480e9.sdf", "svg": "07 Molecules/_svg/71ab8480e9.svg", "name": "dihydroxyacetone phosphate (DHAP)", "role": "product", "dashed": [], "note": "07 Molecules/dihydroxyacetone phosphate"}, {"sdf": "07 Molecules/sdf/9b9a84ef42.sdf", "svg": "07 Molecules/_svg/9b9a84ef42.svg", "name": "His 274 imidazolium (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/His 274 imidazolium (truncated model)"}]}, {"id": "ch29-triose-phosphate-isomerase", "name": "Glycolysis step 5: triose phosphate isomerase (DHAP → glyceraldehyde 3-phosphate)", "mols": [{"sdf": "07 Molecules/sdf/71ab8480e9.sdf", "svg": "07 Molecules/_svg/71ab8480e9.svg", "name": "dihydroxyacetone phosphate", "role": "reactant", "dashed": [], "note": "07 Molecules/dihydroxyacetone phosphate"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "Asp/Glu carboxylate base (truncated model: ethanoate)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/9b9a84ef42.sdf", "svg": "07 Molecules/_svg/9b9a84ef42.svg", "name": "protonated histidine (truncated model: 4-methylimidazolium)", "role": "catalyst", "dashed": [], "note": "07 Molecules/His 274 imidazolium (truncated model)"}, {"sdf": "07 Molecules/sdf/c115eb400b.sdf", "svg": "07 Molecules/_svg/c115eb400b.svg", "name": "enediol", "role": "intermediate", "dashed": [], "note": "07 Molecules/enediol (c115)"}, {"sdf": "07 Molecules/sdf/dcd5a6f55b.sdf", "svg": "07 Molecules/_svg/dcd5a6f55b.svg", "name": "glyceraldehyde 3-phosphate", "role": "product", "dashed": [], "note": "07 Molecules/glyceraldehyde 3-phosphate (GAP)"}, {"sdf": "07 Molecules/sdf/409d7192f1.sdf", "svg": "07 Molecules/_svg/409d7192f1.svg", "name": "glyceraldehyde 3-phosphate", "role": "product", "dashed": [], "note": "07 Molecules/glyceraldehyde 3-phosphate"}]}, {"id": "ch29-gapdh-oxidation-phosphorylation", "name": "Glycolysis step 6: oxidation and phosphorylation of glyceraldehyde 3-phosphate (GAPDH)", "mols": [{"sdf": "07 Molecules/sdf/dcd5a6f55b.sdf", "svg": "07 Molecules/_svg/dcd5a6f55b.svg", "name": "glyceraldehyde 3-phosphate", "role": "reactant", "dashed": [], "note": "07 Molecules/glyceraldehyde 3-phosphate (GAP)"}, {"sdf": "07 Molecules/sdf/5ac4294d1f.sdf", "svg": "07 Molecules/_svg/5ac4294d1f.svg", "name": "cysteine thiolate (truncated)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanethiolate ion"}, {"sdf": "07 Molecules/sdf/9b9a84ef42.sdf", "svg": "07 Molecules/_svg/9b9a84ef42.svg", "name": "protonated histidine (truncated model: 4-methylimidazolium)", "role": "catalyst", "dashed": [], "note": "07 Molecules/His 274 imidazolium (truncated model)"}, {"sdf": "07 Molecules/sdf/54b91ce556.sdf", "svg": "07 Molecules/_svg/54b91ce556.svg", "name": "hemithioacetal", "role": "intermediate", "dashed": [], "note": "07 Molecules/hemithioacetal"}, {"sdf": "07 Molecules/sdf/6151129c3c.sdf", "svg": "07 Molecules/_svg/6151129c3c.svg", "name": "NAD⁺ (truncated model: 1-methylnicotinamide cation)", "role": "reagent", "dashed": [], "note": "07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)"}, {"sdf": "07 Molecules/sdf/ea33d30c55.sdf", "svg": "07 Molecules/_svg/ea33d30c55.svg", "name": "thioester (acyl-enzyme)", "role": "intermediate", "dashed": [], "note": "07 Molecules/thioester (acyl-enzyme)"}, {"sdf": "07 Molecules/sdf/6f99667765.sdf", "svg": "07 Molecules/_svg/6f99667765.svg", "name": "NADH (truncated model: 1-methyl-1,4-dihydronicotinamide)", "role": "product", "dashed": [], "note": "07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)"}, {"sdf": "07 Molecules/sdf/d6952c5173.sdf", "svg": "07 Molecules/_svg/d6952c5173.svg", "name": "hydrogen phosphate ion (Pi)", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen phosphate (Pi)"}, {"sdf": "07 Molecules/sdf/8c55411ef3.sdf", "svg": "07 Molecules/_svg/8c55411ef3.svg", "name": "1,3-bisphosphoglycerate", "role": "product", "dashed": [], "note": "07 Molecules/1,3-bisphosphoglycerate"}, {"sdf": "07 Molecules/sdf/0019eb901c.sdf", "svg": "07 Molecules/_svg/0019eb901c.svg", "name": "C3H5O10P2-3", "role": "product", "dashed": [], "note": "07 Molecules/C3H5O10P2-3"}]}, {"id": "ch29-pyruvate-kinase", "name": "Glycolysis step 10: phosphoryl transfer from PEP to ADP and tautomerisation to pyruvate", "mols": [{"sdf": "07 Molecules/sdf/0d4c3d6a68.sdf", "svg": "07 Molecules/_svg/0d4c3d6a68.svg", "name": "phosphoenolpyruvate (PEP)", "role": "reactant", "dashed": [], "note": "07 Molecules/phosphoenolpyruvate (PEP)"}, {"sdf": "07 Molecules/sdf/bf1d9e1fbc.sdf", "svg": "07 Molecules/_svg/bf1d9e1fbc.svg", "name": "ADP (truncated model)", "role": "reagent", "dashed": [], "note": "07 Molecules/ADP (truncated model)"}, {"sdf": "07 Molecules/sdf/44b513fac4.sdf", "svg": "07 Molecules/_svg/44b513fac4.svg", "name": "ATP (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/ATP (truncated model - adenosine = CH3)"}, {"sdf": "07 Molecules/sdf/eb7fa34676.sdf", "svg": "07 Molecules/_svg/eb7fa34676.svg", "name": "SN2-like TS at phosphorus", "role": "transition state", "dashed": [[9, 10], [10, 14]], "note": "07 Molecules/SN2-like TS at phosphorus"}, {"sdf": "07 Molecules/sdf/5e8e4752c6.sdf", "svg": "07 Molecules/_svg/5e8e4752c6.svg", "name": "pyruvate", "role": "product", "dashed": [], "note": "07 Molecules/pyruvate"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion – conjugate base", "role": "product", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}]}, {"id": "ch29-phosphoglycerate-mutase", "name": "Glycolysis step 8: phosphoglycerate mutase (via 2,3-bisphosphoglycerate)", "mols": [{"sdf": "07 Molecules/sdf/19179b1314.sdf", "svg": "07 Molecules/_svg/19179b1314.svg", "name": "3-phosphoglycerate", "role": "reactant", "dashed": [], "note": "07 Molecules/3-phosphoglycerate"}, {"sdf": "07 Molecules/sdf/5d7e8aaa5d.sdf", "svg": "07 Molecules/_svg/5d7e8aaa5d.svg", "name": "phosphohistidine (truncated)", "role": "catalyst", "dashed": [], "note": "07 Molecules/phosphohistidine (truncated)"}, {"sdf": "07 Molecules/sdf/13fb2fe9d1.sdf", "svg": "07 Molecules/_svg/13fb2fe9d1.svg", "name": "2,3-bisphosphoglycerate", "role": "intermediate", "dashed": [], "note": "07 Molecules/2,3-bisphosphoglycerate"}, {"sdf": "07 Molecules/sdf/b079c07334.sdf", "svg": "07 Molecules/_svg/b079c07334.svg", "name": "2-phosphoglycerate", "role": "product", "dashed": [], "note": "07 Molecules/2-phosphoglycerate"}, {"sdf": "07 Molecules/sdf/6420bd538e.sdf", "svg": "07 Molecules/_svg/6420bd538e.svg", "name": "C3H4O7P-3", "role": "product", "dashed": [], "note": "07 Molecules/C3H4O7P-3"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate (acetate) ion", "role": "product", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}]}, {"id": "ch29-enolase-e1cb", "name": "Glycolysis step 9: enolase E1cB dehydration of 2-phosphoglycerate", "mols": [{"sdf": "07 Molecules/sdf/b079c07334.sdf", "svg": "07 Molecules/_svg/b079c07334.svg", "name": "2-phosphoglycerate", "role": "reactant", "dashed": [], "note": "07 Molecules/2-phosphoglycerate"}, {"sdf": "07 Molecules/sdf/5065f3689a.sdf", "svg": "07 Molecules/_svg/5065f3689a.svg", "name": "lysine –NH₂ (truncated)", "role": "catalyst", "dashed": [], "note": "07 Molecules/methylamine (truncated model of the lysine side chain)"}, {"sdf": "07 Molecules/sdf/0d4c3d6a68.sdf", "svg": "07 Molecules/_svg/0d4c3d6a68.svg", "name": "phosphoenolpyruvate (PEP)", "role": "product", "dashed": [], "note": "07 Molecules/phosphoenolpyruvate (PEP)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate (acetate) ion", "role": "product", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}]}, {"id": "ch29-pyruvate-dehydrogenase-tpp", "name": "Pyruvate → acetyl CoA: thiamin diphosphate (TPP) and lipoamide mechanism", "mols": [{"sdf": "07 Molecules/sdf/82280a2b5d.sdf", "svg": "07 Molecules/_svg/82280a2b5d.svg", "name": "thiamin diphosphate thiazolium ring (truncated model: 3,4-dimethylthiazolium)", "role": "catalyst", "dashed": [], "note": "07 Molecules/thiamin diphosphate thiazolium ring (truncated model - 3,4-dimethylthi"}, {"sdf": "07 Molecules/sdf/7e1dfb9f92.sdf", "svg": "07 Molecules/_svg/7e1dfb9f92.svg", "name": "TPP ylide (truncated)", "role": "intermediate", "dashed": [], "note": "07 Molecules/TPP ylide (truncated)"}, {"sdf": "07 Molecules/sdf/5e8e4752c6.sdf", "svg": "07 Molecules/_svg/5e8e4752c6.svg", "name": "pyruvate", "role": "reactant", "dashed": [], "note": "07 Molecules/pyruvate"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "enzyme acid H–A (truncated model: ethanoic acid)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/5a83d9bfd3.sdf", "svg": "07 Molecules/_svg/5a83d9bfd3.svg", "name": "hydroxyethylthiamin diphosphate (HETPP, enamine, truncated)", "role": "intermediate", "dashed": [], "note": "07 Molecules/hydroxyethylthiamin diphosphate (HETPP, enamine, truncated)"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide", "role": "product", "dashed": [], "note": "07 Molecules/carbon dioxide"}, {"sdf": "07 Molecules/sdf/93bdc132ff.sdf", "svg": "07 Molecules/_svg/93bdc132ff.svg", "name": "lipoamide (truncated model: 3-methyl-1,2-dithiolane)", "role": "reagent", "dashed": [], "note": "07 Molecules/lipoamide (truncated model - 3-methyl-1,2-dithiolane)"}, {"sdf": "07 Molecules/sdf/06c8a132bf.sdf", "svg": "07 Molecules/_svg/06c8a132bf.svg", "name": "acetyl dihydrolipoamide (truncated)", "role": "intermediate", "dashed": [], "note": "07 Molecules/acetyl dihydrolipoamide (truncated)"}, {"sdf": "07 Molecules/sdf/ed40d3a2dd.sdf", "svg": "07 Molecules/_svg/ed40d3a2dd.svg", "name": "CoA thiolate (truncated)", "role": "reagent", "dashed": [], "note": "07 Molecules/coenzyme A thiolate (truncated model)"}, {"sdf": "07 Molecules/sdf/01c09cde6f.sdf", "svg": "07 Molecules/_svg/01c09cde6f.svg", "name": "acetyl CoA (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/acetyl CoA (truncated model - S-methyl thioethanoate)"}, {"sdf": "07 Molecules/sdf/b890dc79ce.sdf", "svg": "07 Molecules/_svg/b890dc79ce.svg", "name": "dihydrolipoamide (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/dihydrolipoamide (truncated)"}, {"sdf": "07 Molecules/sdf/746a642da0.sdf", "svg": "07 Molecules/_svg/746a642da0.svg", "name": "C4H9S2-", "role": "product", "dashed": [], "note": "07 Molecules/C4H9S2-"}]}, {"id": "ch29-citrate-synthase", "name": "Citric acid cycle step 1: citrate synthase (aldol addition of acetyl CoA to oxaloacetate, then thioester hydrolysis)", "mols": [{"sdf": "07 Molecules/sdf/01c09cde6f.sdf", "svg": "07 Molecules/_svg/01c09cde6f.svg", "name": "acetyl CoA (truncated)", "role": "reactant", "dashed": [], "note": "07 Molecules/acetyl CoA (truncated model - S-methyl thioethanoate)"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "Asp/Glu carboxylate base (truncated model: ethanoate)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/78df8227cb.sdf", "svg": "07 Molecules/_svg/78df8227cb.svg", "name": "oxaloacetate", "role": "reactant", "dashed": [], "note": "07 Molecules/oxaloacetate"}, {"sdf": "07 Molecules/sdf/9b9a84ef42.sdf", "svg": "07 Molecules/_svg/9b9a84ef42.svg", "name": "protonated histidine (truncated model: 4-methylimidazolium)", "role": "catalyst", "dashed": [], "note": "07 Molecules/His 274 imidazolium (truncated model)"}, {"sdf": "07 Molecules/sdf/91ed586166.sdf", "svg": "07 Molecules/_svg/91ed586166.svg", "name": "(S)-citryl CoA (truncated)", "role": "intermediate", "dashed": [], "note": "07 Molecules/(S)-citryl CoA (truncated model)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/27005da97c.sdf", "svg": "07 Molecules/_svg/27005da97c.svg", "name": "citrate", "role": "product", "dashed": [], "note": "07 Molecules/citrate"}, {"sdf": "07 Molecules/sdf/ece8447471.sdf", "svg": "07 Molecules/_svg/ece8447471.svg", "name": "C6H6O7-2", "role": "product", "dashed": [], "note": "07 Molecules/C6H6O7-2"}, {"sdf": "07 Molecules/sdf/ed40d3a2dd.sdf", "svg": "07 Molecules/_svg/ed40d3a2dd.svg", "name": "coenzyme A thiolate (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/coenzyme A thiolate (truncated model)"}]}, {"id": "ch29-aconitase-dehydration-rehydration", "name": "Citric acid cycle step 2: aconitase – E1cB dehydration of citrate and conjugate addition of water", "mols": [{"sdf": "07 Molecules/sdf/27005da97c.sdf", "svg": "07 Molecules/_svg/27005da97c.svg", "name": "citrate", "role": "reactant", "dashed": [], "note": "07 Molecules/citrate"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "Asp/Glu carboxylate base (truncated model: ethanoate)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/4a4eb9b9df.sdf", "svg": "07 Molecules/_svg/4a4eb9b9df.svg", "name": "cis-aconitate", "role": "intermediate", "dashed": [], "note": "07 Molecules/cis-aconitate (4a4e)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/2513a071bc.sdf", "svg": "07 Molecules/_svg/2513a071bc.svg", "name": "(2R,3S)-isocitrate", "role": "product", "dashed": [], "note": "07 Molecules/(2R,3S)-isocitrate"}, {"sdf": "07 Molecules/sdf/47b44ad043.sdf", "svg": "07 Molecules/_svg/47b44ad043.svg", "name": "C6H5O7-3", "role": "product", "dashed": [], "note": "07 Molecules/C6H5O7-3"}]}, {"id": "ch29-isocitrate-dehydrogenase", "name": "Citric acid cycle step 3: oxidation of isocitrate and decarboxylation to α-ketoglutarate", "mols": [{"sdf": "07 Molecules/sdf/2513a071bc.sdf", "svg": "07 Molecules/_svg/2513a071bc.svg", "name": "(2R,3S)-isocitrate", "role": "reactant", "dashed": [], "note": "07 Molecules/(2R,3S)-isocitrate"}, {"sdf": "07 Molecules/sdf/6151129c3c.sdf", "svg": "07 Molecules/_svg/6151129c3c.svg", "name": "NAD⁺ (truncated model: 1-methylnicotinamide cation)", "role": "reagent", "dashed": [], "note": "07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)"}, {"sdf": "07 Molecules/sdf/151c8ce719.sdf", "svg": "07 Molecules/_svg/151c8ce719.svg", "name": "histidine side chain (truncated model: 4-methylimidazole)", "role": "catalyst", "dashed": [], "note": "07 Molecules/His 274 (neutral, base)"}, {"sdf": "07 Molecules/sdf/9b4fe19256.sdf", "svg": "07 Molecules/_svg/9b4fe19256.svg", "name": "oxalosuccinate (β-keto acid)", "role": "intermediate", "dashed": [], "note": "07 Molecules/oxalosuccinate (β-keto acid)"}, {"sdf": "07 Molecules/sdf/6f99667765.sdf", "svg": "07 Molecules/_svg/6f99667765.svg", "name": "NADH (truncated model: 1-methyl-1,4-dihydronicotinamide)", "role": "product", "dashed": [], "note": "07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide", "role": "product", "dashed": [], "note": "07 Molecules/carbon dioxide"}, {"sdf": "07 Molecules/sdf/51c83b35b7.sdf", "svg": "07 Molecules/_svg/51c83b35b7.svg", "name": "α-ketoglutarate", "role": "product", "dashed": [], "note": "07 Molecules/α-ketoglutarate"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate (acetate) ion", "role": "product", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}]}, {"id": "ch29-succinyl-coa-synthetase", "name": "Citric acid cycle step 5: succinyl CoA → succinate with GTP formation", "mols": [{"sdf": "07 Molecules/sdf/e5aa208bc0.sdf", "svg": "07 Molecules/_svg/e5aa208bc0.svg", "name": "succinyl CoA (truncated)", "role": "reactant", "dashed": [], "note": "07 Molecules/succinyl CoA (truncated)"}, {"sdf": "07 Molecules/sdf/d6952c5173.sdf", "svg": "07 Molecules/_svg/d6952c5173.svg", "name": "hydrogen phosphate (Pi)", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen phosphate (Pi)"}, {"sdf": "07 Molecules/sdf/ba82361595.sdf", "svg": "07 Molecules/_svg/ba82361595.svg", "name": "succinyl phosphate", "role": "intermediate", "dashed": [], "note": "07 Molecules/succinyl phosphate"}, {"sdf": "07 Molecules/sdf/bf1d9e1fbc.sdf", "svg": "07 Molecules/_svg/bf1d9e1fbc.svg", "name": "GDP (truncated model)", "role": "reagent", "dashed": [], "note": "07 Molecules/ADP (truncated model)"}, {"sdf": "07 Molecules/sdf/37680177da.sdf", "svg": "07 Molecules/_svg/37680177da.svg", "name": "succinate", "role": "product", "dashed": [], "note": "07 Molecules/succinate"}, {"sdf": "07 Molecules/sdf/0df889ac73.sdf", "svg": "07 Molecules/_svg/0df889ac73.svg", "name": "GTP (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/GTP (truncated model)"}]}, {"id": "ch29-fumarase-hydration", "name": "Citric acid cycle step 7: fumarase – anti conjugate addition of water to fumarate", "mols": [{"sdf": "07 Molecules/sdf/0082273341.sdf", "svg": "07 Molecules/_svg/0082273341.svg", "name": "fumarate", "role": "reactant", "dashed": [], "note": "07 Molecules/fumarate (planar, achiral, prochiral faces)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/151c8ce719.sdf", "svg": "07 Molecules/_svg/151c8ce719.svg", "name": "histidine side chain (truncated model: 4-methylimidazole)", "role": "catalyst", "dashed": [], "note": "07 Molecules/His 274 (neutral, base)"}, {"sdf": "07 Molecules/sdf/de37ca3ef5.sdf", "svg": "07 Molecules/_svg/de37ca3ef5.svg", "name": "(S)-malate", "role": "product", "dashed": [], "note": "07 Molecules/(S)-malate"}, {"sdf": "07 Molecules/sdf/c3dba0d330.sdf", "svg": "07 Molecules/_svg/c3dba0d330.svg", "name": "C4H4O5-2", "role": "product", "dashed": [], "note": "07 Molecules/C4H4O5-2"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate (acetate) ion", "role": "product", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}]}, {"id": "ch29-pep-carboxykinase", "name": "Gluconeogenesis step 2: decarboxylation/phosphorylation of oxaloacetate by GTP (PEP carboxykinase)", "mols": [{"sdf": "07 Molecules/sdf/78df8227cb.sdf", "svg": "07 Molecules/_svg/78df8227cb.svg", "name": "oxaloacetate", "role": "reactant", "dashed": [], "note": "07 Molecules/oxaloacetate"}, {"sdf": "07 Molecules/sdf/19bc25892a.sdf", "svg": "07 Molecules/_svg/19bc25892a.svg", "name": "enolate of pyruvate", "role": "intermediate", "dashed": [], "note": "07 Molecules/pyruvate enolate"}, {"sdf": "07 Molecules/sdf/44b513fac4.sdf", "svg": "07 Molecules/_svg/44b513fac4.svg", "name": "GTP (truncated model)", "role": "reagent", "dashed": [], "note": "07 Molecules/ATP (truncated model - adenosine = CH3)"}, {"sdf": "07 Molecules/sdf/0d4c3d6a68.sdf", "svg": "07 Molecules/_svg/0d4c3d6a68.svg", "name": "phosphoenolpyruvate", "role": "product", "dashed": [], "note": "07 Molecules/phosphoenolpyruvate (PEP)"}, {"sdf": "07 Molecules/sdf/bf1d9e1fbc.sdf", "svg": "07 Molecules/_svg/bf1d9e1fbc.svg", "name": "ADP (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/ADP (truncated model)"}]}, {"id": "ch29-gluconeogenesis-thioester-reduction", "name": "Gluconeogenesis step 6: reduction of 1,3-bisphosphoglycerate to glyceraldehyde 3-phosphate by NADH", "mols": [{"sdf": "07 Molecules/sdf/8c55411ef3.sdf", "svg": "07 Molecules/_svg/8c55411ef3.svg", "name": "1,3-bisphosphoglycerate", "role": "reactant", "dashed": [], "note": "07 Molecules/1,3-bisphosphoglycerate"}, {"sdf": "07 Molecules/sdf/5ac4294d1f.sdf", "svg": "07 Molecules/_svg/5ac4294d1f.svg", "name": "cysteine thiolate (truncated)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanethiolate ion"}, {"sdf": "07 Molecules/sdf/ea33d30c55.sdf", "svg": "07 Molecules/_svg/ea33d30c55.svg", "name": "thioester (acyl-enzyme)", "role": "intermediate", "dashed": [], "note": "07 Molecules/thioester (acyl-enzyme)"}, {"sdf": "07 Molecules/sdf/6f99667765.sdf", "svg": "07 Molecules/_svg/6f99667765.svg", "name": "NADH (truncated model: 1-methyl-1,4-dihydronicotinamide)", "role": "reagent", "dashed": [], "note": "07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)"}, {"sdf": "07 Molecules/sdf/6151129c3c.sdf", "svg": "07 Molecules/_svg/6151129c3c.svg", "name": "NAD⁺ (truncated model: 1-methylnicotinamide cation)", "role": "product", "dashed": [], "note": "07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)"}, {"sdf": "07 Molecules/sdf/dcd5a6f55b.sdf", "svg": "07 Molecules/_svg/dcd5a6f55b.svg", "name": "glyceraldehyde 3-phosphate", "role": "product", "dashed": [], "note": "07 Molecules/glyceraldehyde 3-phosphate (GAP)"}, {"sdf": "07 Molecules/sdf/409d7192f1.sdf", "svg": "07 Molecules/_svg/409d7192f1.svg", "name": "glyceraldehyde 3-phosphate", "role": "product", "dashed": [], "note": "07 Molecules/glyceraldehyde 3-phosphate"}]}, {"id": "ch29-fructose-bisphosphatase", "name": "Gluconeogenesis step 9: hydrolysis of fructose 1,6-bisphosphate (water as nucleophile)", "mols": [{"sdf": "07 Molecules/sdf/0d093472cd.sdf", "svg": "07 Molecules/_svg/0d093472cd.svg", "name": "fructose 1,6-bisphosphate", "role": "reactant", "dashed": [], "note": "07 Molecules/fructose 1,6-bisphosphate"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/eeafad64cf.sdf", "svg": "07 Molecules/_svg/eeafad64cf.svg", "name": "fructose 6-phosphate", "role": "product", "dashed": [], "note": "07 Molecules/fructose 6-phosphate"}, {"sdf": "07 Molecules/sdf/d6952c5173.sdf", "svg": "07 Molecules/_svg/d6952c5173.svg", "name": "hydrogen phosphate", "role": "product", "dashed": [], "note": "07 Molecules/hydrogen phosphate (Pi)"}, {"sdf": "07 Molecules/sdf/e3e163795d.sdf", "svg": "07 Molecules/_svg/e3e163795d.svg", "name": "trigonal-bipyramidal TS at P", "role": "transition state", "dashed": [[4, 3], [4, 8]], "note": "07 Molecules/trigonal-bipyramidal TS at P"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic (acetic) acid", "role": "product", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/151c8ce719.sdf", "svg": "07 Molecules/_svg/151c8ce719.svg", "name": "His 274 (neutral, base)", "role": "product", "dashed": [], "note": "07 Molecules/His 274 (neutral, base)"}]}, {"id": "ch29-glucose-6-phosphatase", "name": "Gluconeogenesis step 11: glucose 6-phosphatase via a phosphohistidine intermediate", "mols": [{"sdf": "07 Molecules/sdf/bfe916f6a2.sdf", "svg": "07 Molecules/_svg/bfe916f6a2.svg", "name": "glucose 6-phosphate", "role": "reactant", "dashed": [], "note": "07 Molecules/glucose 6-phosphate"}, {"sdf": "07 Molecules/sdf/151c8ce719.sdf", "svg": "07 Molecules/_svg/151c8ce719.svg", "name": "histidine side chain (truncated model: 4-methylimidazole)", "role": "catalyst", "dashed": [], "note": "07 Molecules/His 274 (neutral, base)"}, {"sdf": "07 Molecules/sdf/9f2d06e160.sdf", "svg": "07 Molecules/_svg/9f2d06e160.svg", "name": "glucose", "role": "product", "dashed": [], "note": "07 Molecules/β-D-glucopyranose"}, {"sdf": "07 Molecules/sdf/5d7e8aaa5d.sdf", "svg": "07 Molecules/_svg/5d7e8aaa5d.svg", "name": "phosphohistidine (truncated)", "role": "intermediate", "dashed": [], "note": "07 Molecules/phosphohistidine (truncated)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/d6952c5173.sdf", "svg": "07 Molecules/_svg/d6952c5173.svg", "name": "hydrogen phosphate", "role": "product", "dashed": [], "note": "07 Molecules/hydrogen phosphate (Pi)"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic (acetic) acid", "role": "product", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}]}, {"id": "ch29-plp-transamination", "name": "PLP-dependent transamination of an α-amino acid (first half: amino acid → α-keto acid + PMP)", "mols": [{"sdf": "07 Molecules/sdf/1e524e6e80.sdf", "svg": "07 Molecules/_svg/1e524e6e80.svg", "name": "PLP–lysine iminium (internal aldimine; truncated: CH₂OPO₃²⁻ and CH₃ of PLP removed, Lys = CH₃)", "role": "catalyst", "dashed": [], "note": "07 Molecules/PLP–lysine iminium (internal aldimine, truncated - CH₂OPO₃²⁻ and CH₃ o"}, {"sdf": "07 Molecules/sdf/cd0a31d70f.sdf", "svg": "07 Molecules/_svg/cd0a31d70f.svg", "name": "alanine (amino acid, free-amine form)", "role": "reactant", "dashed": [], "note": "07 Molecules/alaninate (anion)"}, {"sdf": "07 Molecules/sdf/375b835001.sdf", "svg": "07 Molecules/_svg/375b835001.svg", "name": "gem-diamine intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/gem-diamine intermediate"}, {"sdf": "07 Molecules/sdf/8c3db0a061.sdf", "svg": "07 Molecules/_svg/8c3db0a061.svg", "name": "PLP–amino acid imine (external aldimine)", "role": "intermediate", "dashed": [], "note": "07 Molecules/PLP–amino acid imine (external aldimine)"}, {"sdf": "07 Molecules/sdf/5065f3689a.sdf", "svg": "07 Molecules/_svg/5065f3689a.svg", "name": "lysine –NH₂ (truncated)", "role": "catalyst", "dashed": [], "note": "07 Molecules/methylamine (truncated model of the lysine side chain)"}, {"sdf": "07 Molecules/sdf/1c8c7d00a8.sdf", "svg": "07 Molecules/_svg/1c8c7d00a8.svg", "name": "quinonoid intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/quinonoid intermediate"}, {"sdf": "07 Molecules/sdf/4111b4e856.sdf", "svg": "07 Molecules/_svg/4111b4e856.svg", "name": "α-keto acid imine (ketimine)", "role": "intermediate", "dashed": [], "note": "07 Molecules/α-keto acid imine (ketimine)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/5e8e4752c6.sdf", "svg": "07 Molecules/_svg/5e8e4752c6.svg", "name": "pyruvate (α-keto acid)", "role": "product", "dashed": [], "note": "07 Molecules/pyruvate"}, {"sdf": "07 Molecules/sdf/18329e99d8.sdf", "svg": "07 Molecules/_svg/18329e99d8.svg", "name": "pyridoxamine phosphate, PMP (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/pyridoxamine phosphate, PMP (truncated)"}]}]})
```


## Phosphorylation of glucose by ATP (hexokinase)

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), biological / enzymatic</b> · ATP, Mg²⁺, hexokinase · enzyme active site, pH ≈ 7, Mg²⁺ cofactor · §29.1, 29.5</div>
<div class="mx-eq">glucose + ATP → glucose 6-phosphate + ADP (ΔG°′ ≈ −16.7 kJ mol⁻¹)</div>

The C6 –OH of glucose attacks the terminal (γ) phosphorus of ATP; the P–O bond to the β-phosphate breaks, so a phosphoryl group is transferred and ADP is the leaving group – a nucleophilic substitution at phosphorus, the phosphorus analogue of nucleophilic acyl substitution. Mg²⁺ binds the phosphate oxygens, neutralising charge and making P more electrophilic.

> [!why] Key points
> Same mechanism: glycerol kinase (glycerol → sn-glycerol 3-phosphate, Problem 29-1), phosphofructokinase (glycolysis step 3), and – run in reverse – phosphoglycerate kinase (step 7) and pyruvate kinase (step 10).
> Coupling: glucose + HOPO₃²⁻ alone has ΔG°′ = +13.8 kJ mol⁻¹; ATP hydrolysis (−30.5) drives it, net −16.7 kJ mol⁻¹.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-atp-phosphorylation-glucose"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Alcohol attacks the γ-phosphorus of ATP; ADP leaves
> ![[mech-ch29-atp-phosphorylation-glucose-s1-fc775757eb.svg]]
> > [!step] Electrons
> > An Asp carboxylate removes the O–H proton as the C6 oxygen lone pair attacks the terminal phosphorus. The P–O bond to the β-phosphate breaks in the same (abbreviated) step, expelling ADP. Mg²⁺ (not shown) coordinates the phosphate oxygens.
>
> *3D:* [[07 Molecules/β-D-glucopyranose|β-D-glucose]] · [[07 Molecules/ATP (truncated model - adenosine = CH3)|ATP (truncated model: methyl triphosphate; adenosine = CH3)]] · [[07 Molecules/ethanoate (acetate) ion|Asp/Glu carboxylate base (truncated model: ethanoate)]] · [[07 Molecules/glucose 6-phosphate|glucose 6-phosphate]] · [[07 Molecules/ADP (truncated model)|ADP (truncated model)]] · [[07 Molecules/trigonal-bipyramidal TS at phosphorus (8d93)|trigonal-bipyramidal TS at phosphorus]] · [[07 Molecules/C6H11O9P-2|C6H11O9P-2]] · [[07 Molecules/ethanoic (acetic) acid|ethanoic (acetic) acid]]


## Lipase hydrolysis of a triacylglycerol (Ser–His–Asp catalytic triad)

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), hydrolysis, biological / enzymatic</b> · H₂O, lipase · stomach / small intestine, enzyme active site · §29.2</div>
<div class="mx-eq">triacylglycerol + H₂O → diacylglycerol + fatty acid (repeated to give glycerol + 3 RCO₂H)</div>

Two successive nucleophilic acyl substitutions. Ser–O (activated by His, which is held by Asp) attacks the ester C=O to make an acyl-enzyme, releasing the diacylglycerol; then water (activated by His) attacks the acyl-enzyme to free the fatty acid and regenerate serine.

> [!why] Key points
> Catalytic triad: Asp⁻ makes His more basic and stabilises His–H⁺; His is both base and acid; Ser is the nucleophile.
> The same triad operates in serine proteases (chymotrypsin).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-lipase-triacylglycerol-hydrolysis"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: His deprotonates Ser; Ser–O adds to the ester C=O
> ![[mech-ch29-lipase-triacylglycerol-hydrolysis-s1-27fdd085f5.svg]]
> > [!step] Electrons
> > The His nitrogen removes the serine O–H proton (the nearby Asp⁻ stabilises the His cation); the more nucleophilic serine oxygen adds to the ester carbonyl carbon and the C=O π electrons move onto oxygen, giving a tetrahedral alkoxide intermediate.
>
> *3D:* [[07 Molecules/ethanol (H₄ = pro-R hydrogen)|serine side chain (truncated model: ethanol)]] · [[07 Molecules/His 274 (neutral, base)|histidine side chain (truncated model: 4-methylimidazole)]] · [[07 Molecules/triacylglycerol (truncated model - methyl butanoate, OR = diacylglycer|triacylglycerol (truncated model: methyl butanoate; OR = diacylglycerol)]]
>
>
> ### Step 2: Tetrahedral intermediate expels the diacylglycerol
> ![[mech-ch29-lipase-triacylglycerol-hydrolysis-s2-0a4eaa82d7.svg]]
> > [!step] Electrons
> > The O⁻ lone pair re-forms C=O and the C–OR bond breaks; the leaving alkoxide is protonated by His–H⁺ so it leaves as a neutral alcohol (the diacylglycerol). The product is the acyl-enzyme (a serine ester).
>
> *3D:* [[07 Molecules/tetrahedral intermediate (truncated)|tetrahedral intermediate (truncated)]] · [[07 Molecules/acyl-enzyme (truncated - ethyl butanoate)|acyl-enzyme (truncated: ethyl butanoate)]] · [[07 Molecules/methanol|diacylglycerol (truncated model: methanol)]]
>
>
> ### Step 3: His deprotonates water; hydroxide adds to the acyl-enzyme
> ![[mech-ch29-lipase-triacylglycerol-hydrolysis-s3-39d169cd88.svg]]
> > [!step] Electrons
> > His (again helped by Asp⁻) removes a proton from water; the hydroxide formed adds to the acyl-enzyme carbonyl to give a second tetrahedral intermediate.
>
> *3D:* [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/His 274 (neutral, base)|histidine side chain (truncated model: 4-methylimidazole)]] · [[07 Molecules/acyl-enzyme (truncated - ethyl butanoate)|acyl-enzyme (truncated)]]
>
>
> ### Step 4: Collapse releases the fatty acid and regenerates serine
> ![[mech-ch29-lipase-triacylglycerol-hydrolysis-s4-087da30419.svg]]
> > [!step] Electrons
> > The C=O re-forms and the serine oxygen is expelled, picking up the proton from His–H⁺. The free fatty acid is released and the enzyme is back in its starting state.
>
> *3D:* [[07 Molecules/butanoic acid (fatty acid, model)|fatty acid (truncated: butanoic acid)]] · [[07 Molecules/ethanol (H₄ = pro-R hydrogen)|regenerated serine (truncated)]] · [[07 Molecules/His 274 (neutral, base)|histidine side chain (truncated model: 4-methylimidazole)]]


## Oxidation of sn-glycerol 3-phosphate to dihydroxyacetone phosphate by NAD⁺

<div class="mx-meta"><b>oxidation, biological / enzymatic</b> · NAD⁺, sn-glycerol-3-phosphate dehydrogenase · liver, enzyme active site · §29.2</div>
<div class="mx-eq">sn-glycerol 3-phosphate + NAD⁺ → dihydroxyacetone phosphate + NADH + H⁺</div>

A secondary alcohol is oxidised to a ketone: a basic His removes the O–H proton while the C–H hydrogen is delivered as hydride (H:⁻) to C4 of the nicotinamide ring of NAD⁺, whose ring nitrogen accepts the electrons.

> [!why] Key points
> Hydride is delivered to the Re face of the nicotinamide ring in this enzyme (Problem 29-51), so the new H in NADH is the pro-R hydrogen.
> Identical mechanism: β-oxidation step 3, malate dehydrogenase (citric acid cycle step 8), and the first half of isocitrate dehydrogenase.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-glycerol-phosphate-nad-oxidation"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Proton to His, hydride to NAD⁺
> ![[mech-ch29-glycerol-phosphate-nad-oxidation-s1-da2438c838.svg]]
> > [!step] Electrons
> > His removes the hydroxyl proton; the O–H electrons form the C=O π bond, pushing the C2–H bonding pair (a hydride) onto C4 of NAD⁺. The ring π electrons shift and the N⁺ becomes a neutral amine N, giving NADH.
>
> *3D:* [[07 Molecules/sn-glycerol 3-phosphate ((R)-glycerol 3-phosphate)|sn-glycerol 3-phosphate ((R)-glycerol 3-phosphate)]] · [[07 Molecules/His 274 (neutral, base)|histidine side chain (truncated model: 4-methylimidazole)]] · [[07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)|NAD⁺ (truncated model: 1-methylnicotinamide cation)]] · [[07 Molecules/dihydroxyacetone phosphate|dihydroxyacetone phosphate (DHAP)]] · [[07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)|NADH (truncated model: 1-methyl-1,4-dihydronicotinamide)]] · [[07 Molecules/His 274 imidazolium (truncated model)|His 274 imidazolium (truncated model)]]


## β-Oxidation step 1: FAD-dependent dehydrogenation of a fatty acyl CoA

<div class="mx-meta"><b>oxidation, biological / enzymatic</b> · FAD, acyl-CoA dehydrogenase · mitochondrial matrix · §29.3</div>
<div class="mx-eq">RCH₂CH₂COSCoA + FAD → trans-RCH=CHCOSCoA + FADH₂</div>

The pro-R α-hydrogen is removed as a proton to give a thioester enolate; the enolate then expels the pro-R β-hydrogen as hydride onto N5 of the flavin (a conjugate hydride transfer), and N1 of the reduced flavin is protonated. The product has a trans C=C.

> [!why] Key points
> Flavin chemistry can also go by one-electron (radical) routes; this polar hydride mechanism is the one suggested in the text.
> Same chemistry: succinate dehydrogenase (citric acid cycle step 6) removes the pro-S H from one carbon and the pro-R H from the other of succinate to give fumarate.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-acyl-coa-dehydrogenase-fad"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Base removes the pro-R α-hydrogen
> ![[mech-ch29-acyl-coa-dehydrogenase-fad-s1-87c747806e.svg]]
> > [!step] Electrons
> > A Glu carboxylate removes the acidic α proton (pKa lowered by H-bonding of the C=O to the ribitol OH of FAD). The C–H electrons form C=C and the C=O π electrons move onto oxygen: a thioester enolate.
>
> *3D:* [[07 Molecules/butyryl ACP (truncated model)|butanoyl CoA (truncated model: CoA = CH3)]] · [[07 Molecules/ethanoate (acetate) ion|Asp/Glu carboxylate base (truncated model: ethanoate)]] · [[07 Molecules/thioester enolate (d5a6)|thioester enolate]]
>
>
> ### Step 2: Enolate expels β-hydride onto N5 of FAD
> ![[mech-ch29-acyl-coa-dehydrogenase-fad-s2-646bc64d59.svg]]
> > [!step] Electrons
> > The O⁻ lone pair re-forms C=O, the enolate C=C moves to C2–C3 and the β C–H bonding pair is pushed out as hydride to the doubly bonded N5 of the flavin; the flavin π electrons flow to N1 (conjugate addition of H⁻ to FAD).
>
> *3D:* [[07 Molecules/FAD (truncated model - 10-methylisoalloxazine)|FAD (truncated model: 10-methylisoalloxazine)]] · [[07 Molecules/trans-crotonyl ACP (truncated model - S-methyl thioester)|trans-but-2-enoyl CoA (crotonyl CoA, truncated)]]
>
>
> ### Step 3: Protonation of N1 gives FADH₂
> ![[mech-ch29-acyl-coa-dehydrogenase-fad-s3-b4f13b6299.svg]]
> > [!step] Electrons
> > N1 of the reduced flavin anion takes a proton from an enzyme acid, giving FADH₂.
>
> *3D:* [[07 Molecules/FADH₂ (truncated model)|FADH₂ (truncated model)]] · [[07 Molecules/ethanoate (acetate) ion|ethanoate (acetate) ion]]


## β-Oxidation step 2: conjugate addition of water to an α,β-unsaturated acyl CoA

<div class="mx-meta"><b>conjugate addition, biological / enzymatic</b> · H₂O, enoyl-CoA hydratase · mitochondrial matrix · §29.3</div>
<div class="mx-eq">trans-RCH=CHCOSCoA + H₂O → (S)-RCH(OH)CH₂COSCoA</div>

Water, activated by a Glu base, adds to the electrophilic β carbon of the α,β-unsaturated thioester (conjugate/1,4-addition) to give a thioester enolate, which is protonated on the α carbon to give the (S)-3-hydroxyacyl CoA.

> [!why] Key points
> Fumarase (citric acid cycle step 7) and gluconeogenesis step 3 (PEP → 2-phosphoglycerate) use the same conjugate addition of water.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-enoyl-coa-hydratase"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Water adds to the β carbon
> ![[mech-ch29-enoyl-coa-hydratase-s1-2d2913be6c.svg]]
> > [!step] Electrons
> > Glu⁻ removes a proton from water as the oxygen attacks the β carbon; the C=C π electrons move to C–C(O) and the C=O π electrons onto O, giving a thioester enolate.
>
> *3D:* [[07 Molecules/trans-crotonyl ACP (truncated model - S-methyl thioester)|crotonyl CoA (truncated)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/ethanoate (acetate) ion|Asp/Glu carboxylate base (truncated model: ethanoate)]]
>
>
> ### Step 2: Enolate protonated on the α carbon
> ![[mech-ch29-enoyl-coa-hydratase-s2-c5f3f722e6.svg]]
> > [!step] Electrons
> > The O⁻ lone pair re-forms C=O and the C=C electrons take a proton from an enzyme acid at C2.
>
> *3D:* [[07 Molecules/(S)-3-hydroxybutanoyl CoA (truncated)|(S)-3-hydroxybutanoyl CoA (truncated)]] · [[07 Molecules/S-methyl 3-hydroxybutanethioate (truncated model of 3-hydroxybutyryl A|S-methyl 3-hydroxybutanethioate (truncated model of 3-hydroxybutyryl ACP)]] · [[07 Molecules/ethanoate (acetate) ion|ethanoate (acetate) ion]]


## β-Oxidation step 3: NAD⁺ oxidation of a β-hydroxyacyl CoA

<div class="mx-meta"><b>oxidation, biological / enzymatic</b> · NAD⁺, L-3-hydroxyacyl-CoA dehydrogenase · mitochondrial matrix · §29.3</div>
<div class="mx-eq">(S)-RCH(OH)CH₂COSCoA + NAD⁺ → RCOCH₂COSCoA + NADH + H⁺</div>

His removes the O–H proton while hydride moves from the carbinol carbon to C4 of NAD⁺: a secondary alcohol becomes a ketone (β-ketoacyl CoA).

> [!why] Key points
> Malate dehydrogenase (citric acid cycle step 8) and lactate → pyruvate (Problem 29-41) are the same reaction.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-hydroxyacyl-coa-dehydrogenase"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Proton to His, hydride to NAD⁺
> ![[mech-ch29-hydroxyacyl-coa-dehydrogenase-s1-ddaea66bb5.svg]]
> > [!step] Electrons
> > The His base takes the hydroxyl proton; the O–H electrons form C=O and the C–H bonding pair is transferred as hydride to C4 of the nicotinamide ring, whose electrons end up on the ring nitrogen.
>
> *3D:* [[07 Molecules/(S)-3-hydroxybutanoyl CoA (truncated)|(S)-3-hydroxybutanoyl CoA (truncated)]] · [[07 Molecules/His 274 (neutral, base)|histidine side chain (truncated model: 4-methylimidazole)]] · [[07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)|NAD⁺ (truncated model: 1-methylnicotinamide cation)]] · [[07 Molecules/acetoacetyl ACP (truncated model - S-methyl thioester)|acetoacetyl CoA (β-ketoacyl CoA, truncated)]] · [[07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)|NADH (truncated model: 1-methyl-1,4-dihydronicotinamide)]] · [[07 Molecules/His 274 imidazolium (truncated model)|His 274 imidazolium (truncated model)]]


## β-Oxidation step 4: thiolase retro-Claisen cleavage of a β-ketoacyl CoA

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), condensation, biological / enzymatic</b> · HSCoA, β-ketoacyl-CoA thiolase (Cys–SH) · mitochondrial matrix · §29.3</div>
<div class="mx-eq">RCOCH₂COSCoA + HSCoA → RCOSCoA + CH₃COSCoA</div>

The reverse of a Claisen condensation. Enzyme Cys–S⁻ adds to the ketone C=O; the alkoxide collapses, breaking C2–C3 and expelling the enolate of acetyl CoA, which is protonated. The chain-shortened acyl group, now on the enzyme cysteine, is transferred to HSCoA by nucleophilic acyl substitution.

> [!why] Key points
> Each passage of β-oxidation removes one acetyl CoA; a C₂ₙ fatty acid gives n acetyl CoA in n − 1 passages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-thiolase-retro-claisen"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: Cys–S⁻ adds to the ketone carbonyl
> ![[mech-ch29-thiolase-retro-claisen-s1-b967b04767.svg]]
> > [!step] Electrons
> > The thiolate of an active-site cysteine adds to the β-keto carbonyl carbon, giving a tetrahedral alkoxide.
>
> *3D:* [[07 Molecules/3-oxohexanoyl CoA (truncated)|3-oxohexanoyl CoA (truncated)]] · [[07 Molecules/ethanethiolate ion|cysteine thiolate (truncated model: ethanethiolate)]]
>
>
> ### Step 2: Retro-Claisen C–C cleavage
> ![[mech-ch29-thiolase-retro-claisen-s2-c6181bd182.svg]]
> > [!step] Electrons
> > The O⁻ re-forms C=O and the C2–C3 bond breaks; the electrons go into the stabilised thioester enolate of acetyl CoA (a carbanion leaving group, like the reverse of a Claisen).
>
> *3D:* [[07 Molecules/butanoyl-enzyme thioester (truncated)|butanoyl-enzyme thioester (truncated)]] · [[07 Molecules/thioester enolate (truncated model) (75aa)|acetyl CoA enolate (truncated)]]
>
>
> ### Step 3: Protonation of the enolate gives acetyl CoA
> ![[mech-ch29-thiolase-retro-claisen-s3-53affdf736.svg]]
> > [!step] Electrons
> > The enolate takes a proton on carbon from an enzyme acid.
>
> *3D:* [[07 Molecules/acetyl CoA (truncated model - S-methyl thioethanoate)|acetyl CoA (truncated)]]
>
>
> ### Step 4: HSCoA attacks the acyl-enzyme
> ![[mech-ch29-thiolase-retro-claisen-s4-74ede65bd9.svg]]
> > [!step] Electrons
> > Coenzyme A thiolate adds to the thioester carbonyl of the acyl-enzyme (tetrahedral intermediate).
>
> *3D:* [[07 Molecules/coenzyme A thiolate (truncated model)|coenzyme A thiolate (truncated: CH3S⁻)]]
>
>
> ### Step 5: Cysteine is expelled: chain-shortened acyl CoA
> ![[mech-ch29-thiolase-retro-claisen-s5-c3bb8b8c20.svg]]
> > [!step] Electrons
> > The C=O re-forms and the cysteine thiolate leaves, giving an acyl CoA two carbons shorter than the starting one.
>
> *3D:* [[07 Molecules/butyryl ACP (truncated model)|butanoyl CoA (truncated)]] · [[07 Molecules/ethanethiolate ion|ethanethiolate ion]]


## Fatty-acid synthesis steps 1, 2 and 4: thioester exchange (acetyl CoA → acetyl ACP)

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), biological / enzymatic</b> · ACP–SH, acetyl CoA:ACP transacylase · cytosol, fatty-acid synthase complex · §29.4</div>
<div class="mx-eq">CH₃COSCoA + HS–ACP → CH₃COS–ACP + HSCoA</div>

A thiolate of the acyl carrier protein adds to the thioester carbonyl of acetyl CoA and the tetrahedral intermediate expels CoA–S⁻. Biochemists often draw this as one 'heart-shaped' arrow path around the carbonyl oxygen.

> [!why] Key points
> Step 2 (acetyl ACP → acetyl–Cys of the synthase) and step 4 (malonyl CoA → malonyl ACP) are the same thioester exchange.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-fas-acyl-transfer-acp"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: ACP thiolate adds to the thioester C=O
> ![[mech-ch29-fas-acyl-transfer-acp-s1-2901af1512.svg]]
> > [!step] Electrons
> > The ACP phosphopantetheine thiolate adds to the carbonyl carbon of acetyl CoA, giving a tetrahedral alkoxide.
>
> *3D:* [[07 Molecules/acetyl CoA (truncated model - S-methyl thioethanoate)|acetyl CoA (truncated: CoA = CH3)]] · [[07 Molecules/ACP thiolate (truncated model - propane-1-thiolate)|ACP thiolate (truncated model: propane-1-thiolate)]]
>
>
> ### Step 2: CoA–S⁻ is expelled
> ![[mech-ch29-fas-acyl-transfer-acp-s2-e7589560f9.svg]]
> > [!step] Electrons
> > The C=O re-forms and CoA thiolate leaves: acetyl ACP is formed.
>
> *3D:* [[07 Molecules/acetyl ACP (truncated)|acetyl ACP (truncated)]] · [[07 Molecules/coenzyme A thiolate (truncated model)|CoA thiolate (truncated)]]


## Biotin-dependent carboxylation of acetyl CoA to malonyl CoA (fatty-acid synthesis step 3)

<div class="mx-meta"><b>alpha substitution, biological / enzymatic</b> · HCO₃⁻, ATP, biotin (on acetyl-CoA carboxylase) · cytosol; biotin bound to a Lys of the enzyme · §29.4</div>
<div class="mx-eq">CH₃COSCoA + HCO₃⁻ + ATP → ⁻O₂CCH₂COSCoA + ADP + Pi</div>

N-Carboxybiotin (made from biotin, HCO₃⁻ and ATP) loses CO₂, helped by H-bonding/protonation of its urea C=O. At the same time a base forms the thioester enolate of acetyl CoA, which adds to C=O of the CO₂ in an aldol-like step to give malonyl CoA.

> [!why] Key points
> Biotin is first carboxylated by HCO₃⁻ + ATP (via carboxyphosphate).
> Pyruvate carboxylase (gluconeogenesis step 1) uses the same biotin chemistry on the enolate of pyruvate to make oxaloacetate.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-biotin-carboxylation-acetyl-coa"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: N-Carboxybiotin releases CO₂
> ![[mech-ch29-biotin-carboxylation-acetyl-coa-s1-749d0fcce3.svg]]
> > [!step] Electrons
> > The carboxylate O⁻ forms C=O as the N–CO₂ bond breaks; those electrons move into the ring C=N and the urea C=O electrons go to oxygen, which takes a proton from an enzyme Lys–NH₃⁺. CO₂ is released.
>
> *3D:* [[07 Molecules/N-carboxybiotin (truncated model - N-carboxyimidazolidin-2-one)|N-carboxybiotin (truncated model: N-carboxyimidazolidin-2-one)]] · [[07 Molecules/enzyme acid H–A (modelled as methylammonium)|enzyme Lys–NH₃⁺ (truncated: methylammonium)]] · [[07 Molecules/carbon dioxide|carbon dioxide]]
>
>
> ### Step 2: Base forms the enolate of acetyl CoA
> ![[mech-ch29-biotin-carboxylation-acetyl-coa-s2-69b44600b4.svg]]
> > [!step] Electrons
> > A basic site in the enzyme removes an α proton of acetyl CoA, giving the thioester enolate.
>
> *3D:* [[07 Molecules/acetyl CoA (truncated model - S-methyl thioethanoate)|acetyl CoA (truncated)]] · [[07 Molecules/methylamine (truncated model of the lysine side chain)|enzyme base (truncated: methylamine)]]
>
>
> ### Step 3: Enolate adds to CO₂
> ![[mech-ch29-biotin-carboxylation-acetyl-coa-s3-bb367a2553.svg]]
> > [!step] Electrons
> > In an aldol-like (Claisen-like) step the nucleophilic enolate carbon attacks the electrophilic carbon of CO₂; one C=O π pair goes onto oxygen, giving the malonyl carboxylate.
>
> *3D:* [[07 Molecules/malonyl CoA (truncated model)|malonyl CoA (truncated)]]


## Fatty-acid synthesis step 5: decarboxylative Claisen condensation

<div class="mx-meta"><b>condensation, nucleophilic acyl substitution (addition–elimination), biological / enzymatic</b> · malonyl ACP, acetyl–Cys (synthase) · fatty-acid synthase (β-ketoacyl-ACP synthase) · §29.4</div>
<div class="mx-eq">⁻O₂CCH₂COS–ACP + CH₃COS–Cys → CH₃COCH₂COS–ACP + CO₂ + Cys–S⁻</div>

Loss of CO₂ from malonyl ACP (like a β-keto acid decarboxylation) generates a thioester enolate without needing a strong base; the enolate adds to the acetyl–Cys thioester and the tetrahedral intermediate expels the cysteine thiolate (a Claisen condensation).

> [!why] Key points
> Using malonyl (not acetyl) as the donor makes the condensation irreversible – CO₂ loss drives it.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-fas-decarboxylative-claisen"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Decarboxylation gives a thioester enolate
> ![[mech-ch29-fas-decarboxylative-claisen-s1-5114b7bb54.svg]]
> > [!step] Electrons
> > The carboxylate O⁻ forms a C=O, the C–CO₂ bond breaks and its electrons form the enolate C=C, pushing the thioester C=O electrons onto oxygen. CO₂ leaves.
>
> *3D:* [[07 Molecules/malonyl ACP (truncated)|malonyl ACP (truncated)]] · [[07 Molecules/carbon dioxide|carbon dioxide]]
>
>
> ### Step 2: Enolate adds to acetyl–Cys
> ![[mech-ch29-fas-decarboxylative-claisen-s2-34b0663f6f.svg]]
> > [!step] Electrons
> > The enolate carbon attacks the carbonyl carbon of the acetyl group bound to the synthase cysteine, giving a tetrahedral alkoxide.
>
> *3D:* [[07 Molecules/acyl CoA thioester (truncated)|acetyl synthase (acetyl–Cys thioester, truncated)]]
>
>
> ### Step 3: Cys–S⁻ is expelled: acetoacetyl ACP
> ![[mech-ch29-fas-decarboxylative-claisen-s3-e6d6ae704a.svg]]
> > [!step] Electrons
> > The C=O re-forms and the cysteine thiolate leaves, giving acetoacetyl ACP and freeing the synthase site for the next acyl group.
>
> *3D:* [[07 Molecules/acetoacetyl ACP (truncated)|acetoacetyl ACP (truncated)]] · [[07 Molecules/ethanethiolate ion|ethanethiolate ion]]


## Fatty-acid synthesis step 6: NADPH reduction of acetoacetyl ACP

<div class="mx-meta"><b>reduction, nucleophilic addition, biological / enzymatic</b> · NADPH, β-ketoacyl-ACP reductase · fatty-acid synthase · §29.4</div>
<div class="mx-eq">CH₃COCH₂COS–ACP + NADPH + H⁺ → (R)-CH₃CH(OH)CH₂COS–ACP + NADP⁺</div>

Hydride from C4 of NADPH adds to the ketone carbonyl (Si face) and the alkoxide is protonated by an enzyme acid: nucleophilic addition of H⁻, giving the (R)-β-hydroxy thioester.

> [!why] Key points
> In β-oxidation the hydroxy intermediate is (S) and the coenzyme is NAD⁺; in synthesis it is (R) and NADPH – one of the differences that keep the two pathways separate.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-fas-ketoreduction-nadph"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Hydride from NADPH adds to C=O; O is protonated
> ![[mech-ch29-fas-ketoreduction-nadph-s1-584f7fe764.svg]]
> > [!step] Electrons
> > The ring N lone pair pushes electrons through the dihydropyridine ring so the C4–H pair is delivered as hydride to the ketone carbon; the C=O π electrons go to O, which takes a proton from an enzyme acid. NADPH becomes aromatic NADP⁺.
>
> *3D:* [[07 Molecules/acetoacetyl ACP (truncated)|acetoacetyl ACP (truncated)]] · [[07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)|NADPH (truncated model: 1-methyl-1,4-dihydronicotinamide)]] · [[07 Molecules/ethanoic (acetic) acid|enzyme acid H–A (truncated model: ethanoic acid)]] · [[07 Molecules/(R)-3-hydroxybutanoyl ACP (truncated)|(R)-3-hydroxybutanoyl ACP (truncated)]] · [[07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)|NADP⁺ (truncated model)]] · [[07 Molecules/C7H14O2S|C7H14O2S]] · [[07 Molecules/ethanoate (acetate) ion|ethanoate (acetate) ion]]


## Fatty-acid synthesis step 7: E1cB dehydration of β-hydroxybutyryl ACP

<div class="mx-meta"><b>E1cB, biological / enzymatic</b> · β-hydroxyacyl-ACP dehydratase · fatty-acid synthase · §29.4</div>
<div class="mx-eq">(R)-CH₃CH(OH)CH₂COS–ACP → trans-CH₃CH=CHCOS–ACP + H₂O</div>

The α hydrogen of the β-hydroxy thioester is acidic, so a base removes it to form an enolate (conjugate base); the enolate then expels the β-hydroxyl (protonated by an enzyme acid so that water leaves). Elimination via the conjugate base = E1cB.

> [!why] Key points
> Same E1cB pattern: enolase (glycolysis step 9) and aconitase (citric acid cycle step 2). Problem 29-4.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-fas-e1cb-dehydration"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: His removes the acidic α proton
> ![[mech-ch29-fas-e1cb-dehydration-s1-71f1a12a4f.svg]]
> > [!step] Electrons
> > His deprotonates C2 (α to the thioester); the electrons form C=C and the C=O π pair moves onto O, giving the enolate ion.
>
> *3D:* [[07 Molecules/(R)-3-hydroxybutanoyl ACP (truncated)|(R)-3-hydroxybutanoyl ACP (truncated)]] · [[07 Molecules/His 274 (neutral, base)|histidine side chain (truncated model: 4-methylimidazole)]]
>
>
> ### Step 2: Enolate expels hydroxide (as water)
> ![[mech-ch29-fas-e1cb-dehydration-s2-66634e4986.svg]]
> > [!step] Electrons
> > The O⁻ re-forms C=O, the enolate C=C shifts to C2=C3 and the C3–O bond breaks; the leaving –OH is protonated by His–H⁺ so it leaves as water.
>
> *3D:* [[07 Molecules/trans-crotonyl ACP (truncated)|trans-crotonyl ACP (truncated)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/His 274 (neutral, base)|His 274 (neutral, base)]]


## Fatty-acid synthesis step 8: conjugate reduction of crotonyl ACP by NADPH

<div class="mx-meta"><b>conjugate addition, reduction, biological / enzymatic</b> · NADPH, enoyl-ACP reductase · fatty-acid synthase · §29.4</div>
<div class="mx-eq">trans-CH₃CH=CHCOS–ACP + NADPH + H⁺ → CH₃CH₂CH₂COS–ACP + NADP⁺</div>

Hydride from NADPH adds to the β carbon of the α,β-unsaturated thioester (conjugate addition), giving an enolate that is protonated at the α carbon. In vertebrates H⁻ and H⁺ add syn (Re face at C3, Si face at C2).

> [!why] Key points
> After step 8 the butyryl group is transferred to the synthase Cys and the cycle (steps 5–8) repeats, adding C₂ each time, until palmitoyl (C₁₆) ACP is reached.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-fas-enoyl-reduction-nadph"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Hydride adds to the β carbon
> ![[mech-ch29-fas-enoyl-reduction-nadph-s1-7d4f299f66.svg]]
> > [!step] Electrons
> > NADPH delivers hydride to C3; the C=C electrons shift into the C–C(O) bond and the C=O electrons onto oxygen, giving a thioester enolate.
>
> *3D:* [[07 Molecules/trans-crotonyl ACP (truncated)|trans-crotonyl ACP (truncated)]] · [[07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)|NADPH (truncated model: 1-methyl-1,4-dihydronicotinamide)]]
>
>
> ### Step 2: Protonation at C2
> ![[mech-ch29-fas-enoyl-reduction-nadph-s2-7042146c51.svg]]
> > [!step] Electrons
> > The enolate is protonated on carbon by an enzyme acid, giving butyryl (butanoyl) ACP.
>
> *3D:* [[07 Molecules/butyryl ACP (truncated)|butyryl ACP (truncated)]] · [[07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)|NADP⁺ (truncated model)]] · [[07 Molecules/ethanoate (acetate) ion|ethanoate (acetate) ion]]


## Glycolysis step 2: isomerisation of glucose 6-phosphate to fructose 6-phosphate

<div class="mx-meta"><b>tautomerism, nucleophilic addition, biological / enzymatic</b> · glucose 6-phosphate isomerase · cytosol · §29.5</div>
<div class="mx-eq">α-glucose 6-phosphate ⇌ α-fructose 6-phosphate</div>

The hemiacetal ring opens to the aldehyde; keto–enol tautomerism gives a cis-enediol shared by glucose and fructose; tautomerism the other way gives the C2 ketone (fructose), which closes to the five-membered hemiacetal ring.

> [!why] Key points
> Triose phosphate isomerase (step 5) uses the same enediol chemistry. The α-fructose 6-phosphate formed equilibrates with the β anomer, which is phosphorylated in step 3.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-glucose-6-phosphate-isomerase"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Ring opening of the hemiacetal
> ![[mech-ch29-glucose-6-phosphate-isomerase-s1-ec2a94d729.svg]]
> > [!step] Electrons
> > His removes the anomeric O–H proton; the O lone pair forms C=O and the C1–O5 ring bond breaks, the ring oxygen being protonated by an enzyme acid: open-chain glucose 6-phosphate.
>
> *3D:* [[07 Molecules/α-D-glucose 6-phosphate|α-D-glucose 6-phosphate]] · [[07 Molecules/His 274 (neutral, base)|histidine side chain (truncated model: 4-methylimidazole)]] · [[07 Molecules/ethanoic (acetic) acid|enzyme acid H–A (truncated model: ethanoic acid)]] · [[07 Molecules/open-chain glucose 6-phosphate|open-chain glucose 6-phosphate]]
>
>
> ### Step 2: Enolisation to the cis-enediol
> ![[mech-ch29-glucose-6-phosphate-isomerase-s2-72f32d14f0.svg]]
> > [!step] Electrons
> > A Glu base removes the acidic C2 proton (α to the aldehyde); the C=O oxygen is protonated by His–H⁺. The product is the cis-enediol, the enol common to glucose and fructose.
>
> *3D:* [[07 Molecules/cis-enediol intermediate|cis-enediol intermediate]]
>
>
> ### Step 3: Tautomerisation to the C2 ketone
> ![[mech-ch29-glucose-6-phosphate-isomerase-s3-a6fa87a626.svg]]
> > [!step] Electrons
> > His removes the C2 O–H proton; the electrons form C2=O and the enediol C=C takes a proton onto C1 from Glu–H: open-chain fructose 6-phosphate.
>
> *3D:* [[07 Molecules/open-chain fructose 6-phosphate|open-chain fructose 6-phosphate]]
>
>
> ### Step 4: Ring closure to the furanose hemiacetal
> ![[mech-ch29-glucose-6-phosphate-isomerase-s4-1ff2b6cfdd.svg]]
> > [!step] Electrons
> > The C5 –OH (deprotonated by Glu⁻) adds to the C2 ketone carbonyl; the C=O oxygen takes a proton from His–H⁺, giving the cyclic hemiacetal (fructofuranose 6-phosphate).
>
> *3D:* [[07 Molecules/D-fructose 6-phosphate (furanose)|D-fructose 6-phosphate (furanose)]] · [[07 Molecules/fructose 6-phosphate|fructose 6-phosphate]] · [[07 Molecules/ethanoic (acetic) acid|ethanoic (acetic) acid]] · [[07 Molecules/His 274 (neutral, base)|His 274 (neutral, base)]]


## Glycolysis step 4: class I aldolase retro-aldol cleavage of fructose 1,6-bisphosphate

<div class="mx-meta"><b>condensation, nucleophilic addition, biological / enzymatic</b> · aldolase (Lys–NH₂) · cytosol (plants and animals) · §29.5</div>
<div class="mx-eq">fructose 1,6-bisphosphate ⇌ dihydroxyacetone phosphate + glyceraldehyde 3-phosphate</div>

The ketone forms a protonated imine (Schiff base / iminium ion) with an enzyme Lys. The iminium is a better electron sink than C=O, so deprotonation of the C4 –OH triggers a retro-aldol C3–C4 cleavage that releases glyceraldehyde 3-phosphate and an enamine. The enamine is protonated and the iminium hydrolysed to DHAP.

> [!why] Key points
> Class II aldolases (fungi, algae, some bacteria) use Zn²⁺ as a Lewis acid on the C=O instead of an imine.
> Gluconeogenesis step 8 runs this mechanism in the aldol (forward) direction; transaldolase (Problem 29-23) uses it too.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-class-i-aldolase-retro-aldol"})
```

> [!steps]- Curly arrows · 8 steps
> ### Step 1: Lys–NH₂ adds to the C2 ketone
> ![[mech-ch29-class-i-aldolase-retro-aldol-s1-d452038433.svg]]
> > [!step] Electrons
> > The lysine amino group adds to the ketone carbonyl; the oxygen is protonated by an enzyme acid, giving a carbinolamine (still protonated on N).
>
> *3D:* [[07 Molecules/fructose 1,6-bisphosphate (open chain)|fructose 1,6-bisphosphate (open chain)]] · [[07 Molecules/methylamine (truncated model of the lysine side chain)|enzyme lysine –NH₂ (truncated: methylamine)]] · [[07 Molecules/ethanoic (acetic) acid|enzyme acid H–A (truncated model: ethanoic acid)]]
>
>
> ### Step 2: Proton transfer N → O
> ![[mech-ch29-class-i-aldolase-retro-aldol-s2-46ba5ae91d.svg]]
> > [!step] Electrons
> > A proton moves (via the enzyme) from nitrogen to the hydroxyl oxygen, turning –OH into a good leaving group (–OH₂⁺).
>
> *3D:* [[07 Molecules/carbinolamine (756f)|carbinolamine]]
>
>
> ### Step 3: Loss of water gives the iminium ion
> ![[mech-ch29-class-i-aldolase-retro-aldol-s3-eaa2513db8.svg]]
> > [!step] Electrons
> > The N lone pair forms C=N⁺ and expels water: a protonated Schiff base (iminium ion) bound to the enzyme.
>
> *3D:* [[07 Molecules/iminium ion (truncated model)|protonated Schiff base (iminium ion)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 4: Retro-aldol C3–C4 cleavage
> ![[mech-ch29-class-i-aldolase-retro-aldol-s4-2241cc2091.svg]]
> > [!step] Electrons
> > A base removes the C4 hydroxyl proton; the O–H electrons form C4=O, the C3–C4 bond breaks and its electrons flow into C2=C3, pushing the C=N⁺ π electrons onto nitrogen. Products: glyceraldehyde 3-phosphate and an enzyme-bound enamine.
>
> *3D:* [[07 Molecules/glyceraldehyde 3-phosphate (GAP)|glyceraldehyde 3-phosphate (GAP)]] · [[07 Molecules/enamine of DHAP with lysine (truncated model - Lys = CH3NH–)|enamine]] · [[07 Molecules/His 274 (neutral, base)|histidine side chain (truncated model: 4-methylimidazole)]]
>
>
> ### Step 5: Enamine is protonated on carbon
> ![[mech-ch29-class-i-aldolase-retro-aldol-s5-7f45943597.svg]]
> > [!step] Electrons
> > The N lone pair pushes the enamine C=C electrons to take a proton on C3 from H–A, giving a new iminium ion.
>
> *3D:* [[07 Molecules/DHAP iminium ion|DHAP iminium ion]]
>
>
> ### Step 6: Water adds to the iminium ion
> ![[mech-ch29-class-i-aldolase-retro-aldol-s6-354962ebfd.svg]]
> > [!step] Electrons
> > Water, deprotonated by His, adds to the C=N⁺ carbon (hydrolysis = reverse of imine formation), giving a carbinolamine.
>
> *3D:* [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 7: N is protonated
> ![[mech-ch29-class-i-aldolase-retro-aldol-s7-68a1109b47.svg]]
> > [!step] Electrons
> > The amine nitrogen is protonated so that it can leave as a neutral amine.
>
> *3D:* [[07 Molecules/protonated carbinolamine (7840)|protonated carbinolamine]]
>
>
> ### Step 8: C=O re-forms; Lys–NH₂ leaves
> ![[mech-ch29-class-i-aldolase-retro-aldol-s8-4105e3c799.svg]]
> > [!step] Electrons
> > His removes the O–H proton, the C=O forms and the lysine amine is expelled: dihydroxyacetone phosphate is released and the enzyme regenerated.
>
> *3D:* [[07 Molecules/dihydroxyacetone phosphate|dihydroxyacetone phosphate (DHAP)]] · [[07 Molecules/methylamine (truncated model of the lysine side chain)|methylamine (truncated model of the lysine side chain)]] · [[07 Molecules/His 274 imidazolium (truncated model)|His 274 imidazolium (truncated model)]]


## Glycolysis step 5: triose phosphate isomerase (DHAP → glyceraldehyde 3-phosphate)

<div class="mx-meta"><b>tautomerism, biological / enzymatic</b> · triose phosphate isomerase · cytosol · §29.5</div>
<div class="mx-eq">dihydroxyacetone phosphate ⇌ glyceraldehyde 3-phosphate</div>

Keto–enol tautomerism through a common enediol: a Glu base removes a C1 proton of DHAP and later returns the same proton to C2.

> [!why] Key points
> Steps 4 + 5 together give two molecules of glyceraldehyde 3-phosphate per glucose.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-triose-phosphate-isomerase"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Enolisation of DHAP
> ![[mech-ch29-triose-phosphate-isomerase-s1-434d582322.svg]]
> > [!step] Electrons
> > Glu⁻ removes a proton from C1 (α to the ketone) while His–H⁺ protonates the carbonyl oxygen: the enediol.
>
> *3D:* [[07 Molecules/dihydroxyacetone phosphate|dihydroxyacetone phosphate]] · [[07 Molecules/ethanoate (acetate) ion|Asp/Glu carboxylate base (truncated model: ethanoate)]] · [[07 Molecules/His 274 imidazolium (truncated model)|protonated histidine (truncated model: 4-methylimidazolium)]] · [[07 Molecules/enediol (c115)|enediol]]
>
>
> ### Step 2: Ketonisation to the aldehyde
> ![[mech-ch29-triose-phosphate-isomerase-s2-e452e440de.svg]]
> > [!step] Electrons
> > His removes the C1 O–H proton, forming C1=O; the C=C electrons take the original proton back from Glu–H onto C2: glyceraldehyde 3-phosphate.
>
> *3D:* [[07 Molecules/glyceraldehyde 3-phosphate (GAP)|glyceraldehyde 3-phosphate]] · [[07 Molecules/glyceraldehyde 3-phosphate|glyceraldehyde 3-phosphate]] · [[07 Molecules/ethanoate (acetate) ion|ethanoate (acetate) ion]] · [[07 Molecules/His 274 imidazolium (truncated model)|His 274 imidazolium (truncated model)]]


## Glycolysis step 6: oxidation and phosphorylation of glyceraldehyde 3-phosphate (GAPDH)

<div class="mx-meta"><b>oxidation, nucleophilic addition, nucleophilic acyl substitution (addition–elimination)</b> · NAD⁺, HOPO₃²⁻, glyceraldehyde 3-phosphate dehydrogenase (Cys–SH) · cytosol · §29.5</div>
<div class="mx-eq">glyceraldehyde 3-phosphate + NAD⁺ + HOPO₃²⁻ → 1,3-bisphosphoglycerate + NADH + H⁺</div>

Cys–S⁻ adds to the aldehyde (hemithioacetal); NAD⁺ removes hydride from the hemithioacetal carbon, oxidising it to a thioester; phosphate then displaces the cysteine by nucleophilic acyl substitution to give the high-energy mixed anhydride (acyl phosphate).

> [!why] Key points
> Gluconeogenesis step 6 runs this sequence backwards with NADH (Problem 29-13).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-gapdh-oxidation-phosphorylation"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Cys–S⁻ adds to the aldehyde
> ![[mech-ch29-gapdh-oxidation-phosphorylation-s1-af3d77525c.svg]]
> > [!step] Electrons
> > The cysteine thiolate adds to the aldehyde carbonyl and the oxygen is protonated by His–H⁺, giving a hemithioacetal.
>
> *3D:* [[07 Molecules/glyceraldehyde 3-phosphate (GAP)|glyceraldehyde 3-phosphate]] · [[07 Molecules/ethanethiolate ion|cysteine thiolate (truncated)]] · [[07 Molecules/His 274 imidazolium (truncated model)|protonated histidine (truncated model: 4-methylimidazolium)]]
>
>
> ### Step 2: NAD⁺ oxidises the hemithioacetal to a thioester
> ![[mech-ch29-gapdh-oxidation-phosphorylation-s2-4dec6aeb6d.svg]]
> > [!step] Electrons
> > His removes the O–H proton; the electrons form C=O and expel the C1–H as hydride to C4 of NAD⁺ (an alcohol-type oxidation).
>
> *3D:* [[07 Molecules/hemithioacetal|hemithioacetal]] · [[07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)|NAD⁺ (truncated model: 1-methylnicotinamide cation)]] · [[07 Molecules/thioester (acyl-enzyme)|thioester (acyl-enzyme)]] · [[07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)|NADH (truncated model: 1-methyl-1,4-dihydronicotinamide)]]
>
>
> ### Step 3: Phosphate adds to the thioester
> ![[mech-ch29-gapdh-oxidation-phosphorylation-s3-981ff7e951.svg]]
> > [!step] Electrons
> > Hydrogen phosphate attacks the thioester carbonyl carbon, giving a tetrahedral intermediate.
>
> *3D:* [[07 Molecules/hydrogen phosphate (Pi)|hydrogen phosphate ion (Pi)]]
>
>
> ### Step 4: Cys–S⁻ leaves: 1,3-bisphosphoglycerate
> ![[mech-ch29-gapdh-oxidation-phosphorylation-s4-3595ce57ef.svg]]
> > [!step] Electrons
> > The C=O re-forms and the cysteine thiolate is expelled, giving the acyl phosphate (a carboxylic–phosphoric mixed anhydride).
>
> *3D:* [[07 Molecules/1,3-bisphosphoglycerate|1,3-bisphosphoglycerate]] · [[07 Molecules/C3H5O10P2-3|C3H5O10P2-3]] · [[07 Molecules/ethanethiolate ion|ethanethiolate ion]]


## Glycolysis step 10: phosphoryl transfer from PEP to ADP and tautomerisation to pyruvate

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), tautomerism, biological / enzymatic</b> · ADP, 2 Mg²⁺, pyruvate kinase · cytosol; fructose 1,6-bisphosphate as activator · §29.5</div>
<div class="mx-eq">phosphoenolpyruvate + ADP → pyruvate + ATP</div>

An oxygen of ADP attacks the phosphorus of PEP and the enolate of pyruvate leaves; the enolate (enolpyruvate) is then protonated on carbon (keto–enol tautomerism) by a Mg²⁺-activated water. The very favourable enol → ketone step makes PEP a high-energy phosphate.

> [!why] Key points
> Phosphoglycerate kinase (step 7) is the same phosphoryl transfer from the acyl phosphate of 1,3-bisphosphoglycerate to ADP.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-pyruvate-kinase"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: ADP attacks the phosphorus of PEP
> ![[mech-ch29-pyruvate-kinase-s1-db62cd5bf8.svg]]
> > [!step] Electrons
> > An O⁻ of the terminal ADP phosphate attacks P of PEP; the P–O bond to the enol oxygen breaks, giving ATP and the enolate of pyruvate.
>
> *3D:* [[07 Molecules/phosphoenolpyruvate (PEP)|phosphoenolpyruvate (PEP)]] · [[07 Molecules/ADP (truncated model)|ADP (truncated model)]] · [[07 Molecules/ATP (truncated model - adenosine = CH3)|ATP (truncated model)]] · [[07 Molecules/SN2-like TS at phosphorus|SN2-like TS at phosphorus]]
>
>
> ### Step 2: Enolate is protonated on carbon
> ![[mech-ch29-pyruvate-kinase-s2-c510e8b8c4.svg]]
> > [!step] Electrons
> > The enolate takes a proton on C3 from a Mg²⁺-bound water molecule, giving the keto form, pyruvate.
>
> *3D:* [[07 Molecules/pyruvate|pyruvate]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion – conjugate base]]


## Glycolysis step 8: phosphoglycerate mutase (via 2,3-bisphosphoglycerate)

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), biological / enzymatic</b> · phosphohistidine enzyme · animals and yeast · §29.5</div>
<div class="mx-eq">3-phosphoglycerate ⇌ 2-phosphoglycerate</div>

A phosphorylated histidine transfers its phosphoryl group to the C2 oxygen (giving 2,3-bisphosphoglycerate); the same histidine then takes the phosphoryl group from the C3 oxygen.

> [!why] Key points
> In plants the order is reversed: the 3-phosphate is transferred to His first and then back to O₂.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-phosphoglycerate-mutase"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: C2 –OH attacks phospho-His
> ![[mech-ch29-phosphoglycerate-mutase-s1-1916e023be.svg]]
> > [!step] Electrons
> > The C2 hydroxyl (deprotonated by a base) attacks the phosphorus on His; the P–N bond breaks: 2,3-bisphosphoglycerate.
>
> *3D:* [[07 Molecules/3-phosphoglycerate|3-phosphoglycerate]] · [[07 Molecules/phosphohistidine (truncated)|phosphohistidine (truncated)]] · [[07 Molecules/2,3-bisphosphoglycerate|2,3-bisphosphoglycerate]]
>
>
> ### Step 2: His takes the C3 phosphoryl group
> ![[mech-ch29-phosphoglycerate-mutase-s2-ad0721d4e3.svg]]
> > [!step] Electrons
> > His attacks the C3 phosphate phosphorus; the C3 oxygen leaves and is protonated, giving 2-phosphoglycerate and regenerating phospho-His.
>
> *3D:* [[07 Molecules/2-phosphoglycerate|2-phosphoglycerate]] · [[07 Molecules/C3H4O7P-3|C3H4O7P-3]] · [[07 Molecules/phosphohistidine (truncated)|phosphohistidine (truncated)]] · [[07 Molecules/ethanoate (acetate) ion|ethanoate (acetate) ion]]


## Glycolysis step 9: enolase E1cB dehydration of 2-phosphoglycerate

<div class="mx-meta"><b>E1cB, biological / enzymatic</b> · enolase, 2 Mg²⁺ · cytosol · §29.5</div>
<div class="mx-eq">2-phosphoglycerate → phosphoenolpyruvate + H₂O</div>

Lys removes the C2 proton (α to the carboxylate, made more acidic by two Mg²⁺) to form an enolate; the enolate expels the C3 –OH, which is protonated by Glu so water leaves.

> [!why] Key points
> β-Hydroxy carbonyl compounds dehydrate easily by E1cB because the α C–H is acidic.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-enolase-e1cb"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Deprotonation at C2
> ![[mech-ch29-enolase-e1cb-s1-1e27fa6b68.svg]]
> > [!step] Electrons
> > A Lys amine removes the α proton; the C–H electrons form C=C and the carboxylate C=O electrons go onto O (Mg²⁺-stabilised enolate).
>
> *3D:* [[07 Molecules/2-phosphoglycerate|2-phosphoglycerate]] · [[07 Molecules/methylamine (truncated model of the lysine side chain)|lysine –NH₂ (truncated)]]
>
>
> ### Step 2: Loss of hydroxide (as water)
> ![[mech-ch29-enolase-e1cb-s2-5d841c992c.svg]]
> > [!step] Electrons
> > The enolate pushes out the β –OH; Glu–H protonates it so it leaves as water. Product: phosphoenolpyruvate.
>
> *3D:* [[07 Molecules/phosphoenolpyruvate (PEP)|phosphoenolpyruvate (PEP)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/ethanoate (acetate) ion|ethanoate (acetate) ion]]


## Pyruvate → acetyl CoA: thiamin diphosphate (TPP) and lipoamide mechanism

<div class="mx-meta"><b>nucleophilic addition, oxidation, biological / enzymatic</b> · TPP, lipoamide, HSCoA, FAD, NAD⁺, pyruvate dehydrogenase complex · mitochondrial matrix, aerobic · §29.6</div>
<div class="mx-eq">CH₃COCO₂⁻ + HSCoA + NAD⁺ → CH₃COSCoA + CO₂ + NADH</div>

The TPP ylide adds to the pyruvate ketone; the adduct decarboxylates (the thiazolium C=N⁺ acts as an electron sink, like the C=O of a β-keto acid) to the enamine HETPP; HETPP attacks a sulfur of lipoamide (SN2-like on S); the hemithioacetal eliminates the TPP ylide to give acetyl dihydrolipoamide, which transfers the acetyl group to CoA.

> [!why] Key points
> α-Ketoglutarate dehydrogenase (citric acid cycle step 4, Problem 29-49) follows exactly the same steps with R = CH₂CH₂CO₂⁻, giving succinyl CoA.
> Oxidative decarboxylation: the carbonyl carbon goes from ketone to thioester oxidation level.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-pyruvate-dehydrogenase-tpp"})
```

> [!steps]- Curly arrows · 7 steps
> ### Step 1: Formation of the TPP ylide
> ![[mech-ch29-pyruvate-dehydrogenase-tpp-s1-e3398f9aef.svg]]
> > [!step] Electrons
> > The C2–H between N⁺ and S of the thiazolium ring is weakly acidic (pKa ≈ 18); a base removes it to give the ylide (carbanion next to N⁺).
>
> *3D:* [[07 Molecules/thiamin diphosphate thiazolium ring (truncated model - 3,4-dimethylthi|thiamin diphosphate thiazolium ring (truncated model: 3,4-dimethylthiazolium)]] · [[07 Molecules/TPP ylide (truncated)|TPP ylide (truncated)]]
>
>
> ### Step 2: Ylide adds to the pyruvate C=O
> ![[mech-ch29-pyruvate-dehydrogenase-tpp-s2-76f587f28a.svg]]
> > [!step] Electrons
> > The nucleophilic ylide carbon adds to the ketone carbonyl of pyruvate; the oxygen is protonated by H–A, giving an alcohol addition product.
>
> *3D:* [[07 Molecules/pyruvate|pyruvate]] · [[07 Molecules/ethanoic (acetic) acid|enzyme acid H–A (truncated model: ethanoic acid)]]
>
>
> ### Step 3: Decarboxylation gives the enamine HETPP
> ![[mech-ch29-pyruvate-dehydrogenase-tpp-s3-5916d27065.svg]]
> > [!step] Electrons
> > The carboxylate O⁻ forms C=O and CO₂ leaves; the C–C electrons form C=C to the ring carbon and the C=N⁺ electrons go onto nitrogen – just like a β-keto acid decarboxylation with C=N⁺ in place of C=O.
>
> *3D:* [[07 Molecules/hydroxyethylthiamin diphosphate (HETPP, enamine, truncated)|hydroxyethylthiamin diphosphate (HETPP, enamine, truncated)]] · [[07 Molecules/carbon dioxide|carbon dioxide]]
>
>
> ### Step 4: Enamine attacks lipoamide (SN2-like at S)
> ![[mech-ch29-pyruvate-dehydrogenase-tpp-s4-4b705cc987.svg]]
> > [!step] Electrons
> > The N lone pair pushes the enamine C=C electrons onto a sulfur of the lipoamide disulfide; the S–S bond breaks and the other sulfur is protonated, giving a hemithioacetal-type adduct.
>
> *3D:* [[07 Molecules/lipoamide (truncated model - 3-methyl-1,2-dithiolane)|lipoamide (truncated model: 3-methyl-1,2-dithiolane)]]
>
>
> ### Step 5: Elimination of the TPP ylide
> ![[mech-ch29-pyruvate-dehydrogenase-tpp-s5-308e72ad59.svg]]
> > [!step] Electrons
> > A base removes the O–H proton; the electrons form C=O and the C–C bond to the thiazolium ring breaks, regenerating the TPP ylide (the reverse of step 2). Product: acetyl dihydrolipoamide (a thioester).
>
> *3D:* [[07 Molecules/acetyl dihydrolipoamide (truncated)|acetyl dihydrolipoamide (truncated)]]
>
>
> ### Step 6: CoA–S⁻ adds to the thioester
> ![[mech-ch29-pyruvate-dehydrogenase-tpp-s6-3a0c846998.svg]]
> > [!step] Electrons
> > Coenzyme A thiolate adds to the acetyl carbonyl (tetrahedral intermediate).
>
> *3D:* [[07 Molecules/coenzyme A thiolate (truncated model)|CoA thiolate (truncated)]]
>
>
> ### Step 7: Dihydrolipoamide leaves: acetyl CoA
> ![[mech-ch29-pyruvate-dehydrogenase-tpp-s7-7597ae6c22.svg]]
> > [!step] Electrons
> > The C=O re-forms and dihydrolipoamide thiolate leaves, giving acetyl CoA. FAD then re-oxidises dihydrolipoamide to lipoamide, and NAD⁺ re-oxidises FADH₂.
>
> *3D:* [[07 Molecules/acetyl CoA (truncated model - S-methyl thioethanoate)|acetyl CoA (truncated)]] · [[07 Molecules/dihydrolipoamide (truncated)|dihydrolipoamide (truncated)]] · [[07 Molecules/C4H9S2-|C4H9S2-]]


## Citric acid cycle step 1: citrate synthase (aldol addition of acetyl CoA to oxaloacetate, then thioester hydrolysis)

<div class="mx-meta"><b>nucleophilic addition, condensation, hydrolysis</b> · acetyl CoA, H₂O, citrate synthase · mitochondrial matrix · §29.7</div>
<div class="mx-eq">acetyl CoA + oxaloacetate + H₂O → citrate + HSCoA</div>

Asp removes an α proton of acetyl CoA; the enolate adds (from the Si face) to the ketone C=O of oxaloacetate in an aldol reaction, giving (S)-citryl CoA, whose thioester is then hydrolysed by nucleophilic acyl substitution to citrate.

> [!why] Key points
> Because the enolate adds to the Si face, the pro-S arm of citrate comes from acetyl CoA and the pro-R arm from oxaloacetate.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-citrate-synthase"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Enolate of acetyl CoA
> ![[mech-ch29-citrate-synthase-s1-89ffe950f2.svg]]
> > [!step] Electrons
> > Asp⁻ removes an acidic α proton from acetyl CoA, giving the thioester enolate.
>
> *3D:* [[07 Molecules/acetyl CoA (truncated model - S-methyl thioethanoate)|acetyl CoA (truncated)]] · [[07 Molecules/ethanoate (acetate) ion|Asp/Glu carboxylate base (truncated model: ethanoate)]]
>
>
> ### Step 2: Aldol addition to oxaloacetate
> ![[mech-ch29-citrate-synthase-s2-c0225b7d76.svg]]
> > [!step] Electrons
> > The enolate carbon attacks the ketone carbon of oxaloacetate (Si face); the alkoxide is protonated by His–H⁺, giving (S)-citryl CoA.
>
> *3D:* [[07 Molecules/oxaloacetate|oxaloacetate]] · [[07 Molecules/His 274 imidazolium (truncated model)|protonated histidine (truncated model: 4-methylimidazolium)]] · [[07 Molecules/(S)-citryl CoA (truncated model)|(S)-citryl CoA (truncated)]]
>
>
> ### Step 3: Water adds to the thioester
> ![[mech-ch29-citrate-synthase-s3-f2e487e525.svg]]
> > [!step] Electrons
> > His deprotonates water, which adds to the thioester carbonyl (tetrahedral intermediate).
>
> *3D:* [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 4: CoA–S⁻ leaves: citrate
> ![[mech-ch29-citrate-synthase-s4-552e6a8473.svg]]
> > [!step] Electrons
> > C=O re-forms, CoA–S⁻ leaves, and the acid (as citrate after deprotonation) is released.
>
> *3D:* [[07 Molecules/citrate|citrate]] · [[07 Molecules/C6H6O7-2|C6H6O7-2]] · [[07 Molecules/coenzyme A thiolate (truncated model)|coenzyme A thiolate (truncated model)]]


## Citric acid cycle step 2: aconitase – E1cB dehydration of citrate and conjugate addition of water

<div class="mx-meta"><b>E1cB, conjugate addition, biological / enzymatic</b> · aconitase · mitochondrial matrix · §29.7</div>
<div class="mx-eq">citrate ⇌ cis-aconitate + H₂O ⇌ (2R,3S)-isocitrate</div>

The pro-R hydrogen on the pro-R (oxaloacetate-derived) arm of citrate is removed with the OH by anti E1cB elimination to give cis-aconitate; water then adds back in the opposite sense by conjugate addition (–OH to C2, H to C3, anti) to give (2R,3S)-isocitrate, turning a tertiary alcohol into an oxidisable secondary alcohol.

> [!why] Key points
> Problems 29-11, 29-12 and 29-50. The Fe–S cluster of aconitase holds the substrate; it is omitted here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-aconitase-dehydration-rehydration"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Deprotonation α to a carboxylate
> ![[mech-ch29-aconitase-dehydration-rehydration-s1-0cb6bd90d2.svg]]
> > [!step] Electrons
> > A base removes the pro-R H from the CH₂ of the pro-R arm; the electrons form C=C and the carboxylate C=O electrons go onto O (an enolate of the carboxylate).
>
> *3D:* [[07 Molecules/citrate|citrate]] · [[07 Molecules/ethanoate (acetate) ion|Asp/Glu carboxylate base (truncated model: ethanoate)]]
>
>
> ### Step 2: Enolate expels –OH: cis-aconitate
> ![[mech-ch29-aconitase-dehydration-rehydration-s2-4d77aae644.svg]]
> > [!step] Electrons
> > The enolate re-forms C=O and pushes out the tertiary –OH (protonated by His–H⁺ so water leaves). Anti elimination gives cis-aconitate.
>
> *3D:* [[07 Molecules/cis-aconitate (4a4e)|cis-aconitate]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 3: Conjugate addition of water
> ![[mech-ch29-aconitase-dehydration-rehydration-s3-33c58382a6.svg]]
> > [!step] Electrons
> > Water (deprotonated by His) adds to the CH carbon of cis-aconitate, β to the central carboxylate; the C=C electrons move to give an enolate of that carboxylate.
>
> *3D:* [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 4: Protonation on the opposite face: isocitrate
> ![[mech-ch29-aconitase-dehydration-rehydration-s4-768bb13b70.svg]]
> > [!step] Electrons
> > The enolate is protonated at C3 from the face opposite the new –OH (net anti addition), giving (2R,3S)-isocitrate.
>
> *3D:* [[07 Molecules/(2R,3S)-isocitrate|(2R,3S)-isocitrate]] · [[07 Molecules/C6H5O7-3|C6H5O7-3]] · [[07 Molecules/ethanoate (acetate) ion|ethanoate (acetate) ion]]


## Citric acid cycle step 3: oxidation of isocitrate and decarboxylation to α-ketoglutarate

<div class="mx-meta"><b>oxidation, biological / enzymatic</b> · NAD⁺, Mn²⁺ or Mg²⁺, isocitrate dehydrogenase · mitochondrial matrix · §29.7</div>
<div class="mx-eq">(2R,3S)-isocitrate + NAD⁺ → α-ketoglutarate + CO₂ + NADH</div>

NAD⁺ oxidises the secondary alcohol to the ketone oxalosuccinate, a β-keto acid, which loses CO₂ (the divalent metal polarises the C=O) to give an enolate that is protonated on carbon.

> [!why] Key points
> Same decarboxylation as the acetoacetic ester synthesis (β-keto acid → ketone + CO₂).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-isocitrate-dehydrogenase"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: NAD⁺ oxidises the C2 alcohol
> ![[mech-ch29-isocitrate-dehydrogenase-s1-337ec477d2.svg]]
> > [!step] Electrons
> > Proton to a base, hydride to C4 of NAD⁺: the secondary alcohol becomes the ketone of oxalosuccinate.
>
> *3D:* [[07 Molecules/(2R,3S)-isocitrate|(2R,3S)-isocitrate]] · [[07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)|NAD⁺ (truncated model: 1-methylnicotinamide cation)]] · [[07 Molecules/His 274 (neutral, base)|histidine side chain (truncated model: 4-methylimidazole)]] · [[07 Molecules/oxalosuccinate (β-keto acid)|oxalosuccinate (β-keto acid)]] · [[07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)|NADH (truncated model: 1-methyl-1,4-dihydronicotinamide)]]
>
>
> ### Step 2: Decarboxylation of the β-keto acid
> ![[mech-ch29-isocitrate-dehydrogenase-s2-520707d6a9.svg]]
> > [!step] Electrons
> > The carboxylate β to the ketone leaves as CO₂; the C–C electrons form the C=C of an enolate and the ketone electrons go onto O (Mn²⁺/Mg²⁺ coordination of this O makes it a better electron sink).
>
> *3D:* [[07 Molecules/carbon dioxide|carbon dioxide]]
>
>
> ### Step 3: Enolate protonated on carbon
> ![[mech-ch29-isocitrate-dehydrogenase-s3-7088783dd3.svg]]
> > [!step] Electrons
> > Keto–enol tautomerisation: protonation at carbon gives α-ketoglutarate (2-oxoglutarate).
>
> *3D:* [[07 Molecules/α-ketoglutarate|α-ketoglutarate]] · [[07 Molecules/ethanoate (acetate) ion|ethanoate (acetate) ion]]


## Citric acid cycle step 5: succinyl CoA → succinate with GTP formation

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), biological / enzymatic</b> · HOPO₃²⁻, GDP, succinyl CoA synthetase · mitochondrial matrix · §29.7</div>
<div class="mx-eq">succinyl CoA + GDP + Pi → succinate + GTP + HSCoA</div>

Phosphate attacks the thioester to make an acyl phosphate (succinyl phosphate); the phosphoryl group is then passed (via an enzyme His in reality) to GDP. The thioester is 'hydrolysed' without water and its energy is saved as GTP.

> [!why] Key points
> Compare glycolysis steps 6–7: thioester → acyl phosphate → phosphoryl transfer to ADP.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-succinyl-coa-synthetase"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Phosphate adds to the thioester
> ![[mech-ch29-succinyl-coa-synthetase-s1-3f7120f21d.svg]]
> > [!step] Electrons
> > Hydrogen phosphate adds to the thioester carbonyl carbon (tetrahedral intermediate).
>
> *3D:* [[07 Molecules/succinyl CoA (truncated)|succinyl CoA (truncated)]] · [[07 Molecules/hydrogen phosphate (Pi)|hydrogen phosphate (Pi)]]
>
>
> ### Step 2: CoA–S⁻ leaves: succinyl phosphate
> ![[mech-ch29-succinyl-coa-synthetase-s2-d4051165f9.svg]]
> > [!step] Electrons
> > The C=O re-forms and CoA thiolate leaves, giving the acyl phosphate.
>
> *3D:* [[07 Molecules/succinyl phosphate|succinyl phosphate]]
>
>
> ### Step 3: Phosphoryl transfer to GDP
> ![[mech-ch29-succinyl-coa-synthetase-s3-d6a7f6e477.svg]]
> > [!step] Electrons
> > An O⁻ of GDP attacks the phosphorus of the acyl phosphate; the carboxylate is the leaving group. Products: GTP and succinate. (The enzyme actually relays the phosphoryl group through a His residue.)
>
> *3D:* [[07 Molecules/ADP (truncated model)|GDP (truncated model)]] · [[07 Molecules/succinate|succinate]] · [[07 Molecules/GTP (truncated model)|GTP (truncated model)]]


## Citric acid cycle step 7: fumarase – anti conjugate addition of water to fumarate

<div class="mx-meta"><b>conjugate addition, biological / enzymatic</b> · H₂O, fumarase · mitochondrial matrix · §29.7</div>
<div class="mx-eq">fumarate + H₂O → (S)-malate</div>

Water (activated by a base) adds to one alkene carbon of fumarate; the electrons move into the neighbouring carboxylate to give an enolate, which is protonated from the face opposite the OH (net anti addition) to give (S)-malate.

> [!why] Key points
> Malate is then oxidised by NAD⁺ (malate dehydrogenase, step 8) to oxaloacetate – same mechanism as ch29-hydroxyacyl-coa-dehydrogenase.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-fumarase-hydration"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Hydroxide adds; enolate forms
> ![[mech-ch29-fumarase-hydration-s1-4d54cfc2c9.svg]]
> > [!step] Electrons
> > His removes a proton from water as the oxygen adds to C2 of fumarate; the C=C electrons move into the carboxylate, giving an enolate (aci-carboxylate).
>
> *3D:* [[07 Molecules/fumarate (planar, achiral, prochiral faces)|fumarate]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/His 274 (neutral, base)|histidine side chain (truncated model: 4-methylimidazole)]]
>
>
> ### Step 2: Anti protonation of the enolate
> ![[mech-ch29-fumarase-hydration-s2-20f62cf56b.svg]]
> > [!step] Electrons
> > The enolate is protonated at C3 on the side opposite the OH (net anti addition of H and OH).
>
> *3D:* [[07 Molecules/(S)-malate|(S)-malate]] · [[07 Molecules/C4H4O5-2|C4H4O5-2]] · [[07 Molecules/ethanoate (acetate) ion|ethanoate (acetate) ion]]


## Gluconeogenesis step 2: decarboxylation/phosphorylation of oxaloacetate by GTP (PEP carboxykinase)

<div class="mx-meta"><b>elimination (other), nucleophilic acyl substitution (addition–elimination), biological / enzymatic</b> · GTP, PEP carboxykinase · liver · §29.8</div>
<div class="mx-eq">oxaloacetate + GTP → phosphoenolpyruvate + CO₂ + GDP</div>

Oxaloacetate is a β-keto acid: loss of CO₂ (retro-aldol-like) gives the enolate of pyruvate, whose oxygen at once attacks the γ-phosphorus of GTP.

> [!why] Key points
> Gluconeogenesis step 1 (pyruvate carboxylase) makes oxaloacetate with biotin, like ch29-biotin-carboxylation-acetyl-coa. Carboxylation then decarboxylation is how the cell gets round the very unfavourable reverse of pyruvate kinase.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-pep-carboxykinase"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Decarboxylation to pyruvate enolate
> ![[mech-ch29-pep-carboxykinase-s1-339b9495e3.svg]]
> > [!step] Electrons
> > The carboxylate β to the ketone leaves as CO₂; its C–C electrons form the enolate C=C and the ketone electrons go onto O.
>
> *3D:* [[07 Molecules/oxaloacetate|oxaloacetate]] · [[07 Molecules/pyruvate enolate|enolate of pyruvate]]
>
>
> ### Step 2: Enolate O attacks GTP
> ![[mech-ch29-pep-carboxykinase-s2-544f168125.svg]]
> > [!step] Electrons
> > The enolate oxygen attacks the terminal phosphorus of GTP; GDP leaves. Product: phosphoenolpyruvate.
>
> *3D:* [[07 Molecules/ATP (truncated model - adenosine = CH3)|GTP (truncated model)]] · [[07 Molecules/phosphoenolpyruvate (PEP)|phosphoenolpyruvate]] · [[07 Molecules/ADP (truncated model)|ADP (truncated model)]]


## Gluconeogenesis step 6: reduction of 1,3-bisphosphoglycerate to glyceraldehyde 3-phosphate by NADH

<div class="mx-meta"><b>reduction, nucleophilic acyl substitution (addition–elimination), biological / enzymatic</b> · NADH/H⁺, glyceraldehyde 3-phosphate dehydrogenase (Cys–SH) · cytosol · §29.8</div>
<div class="mx-eq">1,3-bisphosphoglycerate + NADH + H⁺ → glyceraldehyde 3-phosphate + NAD⁺ + Pi</div>

Two nucleophilic acyl substitutions: Cys–S⁻ displaces phosphate from the acyl phosphate to give a thioester; hydride from NADH then adds to the thioester and the tetrahedral intermediate expels Cys–S⁻, giving the aldehyde. Mechanistic reverse of glycolysis step 6.

> [!why] Key points
> Problem 29-13. Equilibrium constant near 1, so the same enzyme works in both directions.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-gluconeogenesis-thioester-reduction"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Cys–S⁻ adds to the acyl phosphate
> ![[mech-ch29-gluconeogenesis-thioester-reduction-s1-003838f2b2.svg]]
> > [!step] Electrons
> > The cysteine thiolate adds to the carbonyl carbon of the mixed anhydride.
>
> *3D:* [[07 Molecules/1,3-bisphosphoglycerate|1,3-bisphosphoglycerate]] · [[07 Molecules/ethanethiolate ion|cysteine thiolate (truncated)]]
>
>
> ### Step 2: Phosphate leaves: thioester
> ![[mech-ch29-gluconeogenesis-thioester-reduction-s2-caa2f49ce5.svg]]
> > [!step] Electrons
> > C=O re-forms and phosphate (a good leaving group) is expelled.
>
> *3D:* [[07 Molecules/thioester (acyl-enzyme)|thioester (acyl-enzyme)]]
>
>
> ### Step 3: Hydride from NADH adds to the thioester
> ![[mech-ch29-gluconeogenesis-thioester-reduction-s3-5b093a1dfb.svg]]
> > [!step] Electrons
> > NADH delivers hydride to the thioester carbonyl carbon, giving a tetrahedral alkoxide (a hemithioacetal anion).
>
> *3D:* [[07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)|NADH (truncated model: 1-methyl-1,4-dihydronicotinamide)]] · [[07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)|NAD⁺ (truncated model: 1-methylnicotinamide cation)]]
>
>
> ### Step 4: Cys–S⁻ leaves: aldehyde
> ![[mech-ch29-gluconeogenesis-thioester-reduction-s4-5406181e89.svg]]
> > [!step] Electrons
> > The alkoxide re-forms C=O and expels the cysteine thiolate: glyceraldehyde 3-phosphate.
>
> *3D:* [[07 Molecules/glyceraldehyde 3-phosphate (GAP)|glyceraldehyde 3-phosphate]] · [[07 Molecules/glyceraldehyde 3-phosphate|glyceraldehyde 3-phosphate]] · [[07 Molecules/ethanethiolate ion|ethanethiolate ion]]


## Gluconeogenesis step 9: hydrolysis of fructose 1,6-bisphosphate (water as nucleophile)

<div class="mx-meta"><b>hydrolysis, biological / enzymatic</b> · H₂O, fructose 1,6-bisphosphatase, Mg²⁺ · liver · §29.8</div>
<div class="mx-eq">fructose 1,6-bisphosphate + H₂O → fructose 6-phosphate + HOPO₃²⁻</div>

Water, activated by a base, attacks the C1 phosphorus directly (SN2-like substitution at P); the C1 oxygen leaves and is protonated. Hydrolysis is used because transferring the phosphate back to ADP would be uphill.

> [!why] Key points
> Compare step 11 (glucose 6-phosphatase), where a His attacks P first.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-fructose-bisphosphatase"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Water attacks phosphorus; sugar oxygen leaves
> ![[mech-ch29-fructose-bisphosphatase-s1-8f8ed71c6f.svg]]
> > [!step] Electrons
> > A base deprotonates water as it attacks phosphorus; the P–O bond to C1 of fructose breaks and the leaving oxygen is protonated by His–H⁺. Products: fructose 6-phosphate and hydrogen phosphate.
>
> *3D:* [[07 Molecules/fructose 1,6-bisphosphate|fructose 1,6-bisphosphate]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/fructose 6-phosphate|fructose 6-phosphate]] · [[07 Molecules/hydrogen phosphate (Pi)|hydrogen phosphate]] · [[07 Molecules/trigonal-bipyramidal TS at P|trigonal-bipyramidal TS at P]] · [[07 Molecules/ethanoic (acetic) acid|ethanoic (acetic) acid]] · [[07 Molecules/His 274 (neutral, base)|His 274 (neutral, base)]]


## Gluconeogenesis step 11: glucose 6-phosphatase via a phosphohistidine intermediate

<div class="mx-meta"><b>hydrolysis, biological / enzymatic</b> · H₂O, glucose 6-phosphatase (His) · liver (endoplasmic reticulum) · §29.8</div>
<div class="mx-eq">glucose 6-phosphate + H₂O → glucose + HOPO₃²⁻</div>

A histidine nitrogen attacks phosphorus and displaces glucose (phosphoryl-enzyme intermediate); water then hydrolyses the phosphohistidine.

> [!why] Key points
> Step 9 and step 11 both hydrolyse phosphate esters but by different mechanisms.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-glucose-6-phosphatase"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: His attacks P; glucose leaves
> ![[mech-ch29-glucose-6-phosphatase-s1-027dd312ae.svg]]
> > [!step] Electrons
> > The His nitrogen lone pair attacks phosphorus; the C6 oxygen leaves and is protonated: free glucose plus a phosphorylated enzyme.
>
> *3D:* [[07 Molecules/glucose 6-phosphate|glucose 6-phosphate]] · [[07 Molecules/His 274 (neutral, base)|histidine side chain (truncated model: 4-methylimidazole)]] · [[07 Molecules/β-D-glucopyranose|glucose]]
>
>
> ### Step 2: Water hydrolyses phosphohistidine
> ![[mech-ch29-glucose-6-phosphatase-s2-db1fa543d6.svg]]
> > [!step] Electrons
> > Water (deprotonated by a base) attacks the phosphorus of phospho-His; the His leaves, regenerating the enzyme and releasing hydrogen phosphate.
>
> *3D:* [[07 Molecules/phosphohistidine (truncated)|phosphohistidine (truncated)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/hydrogen phosphate (Pi)|hydrogen phosphate]] · [[07 Molecules/His 274 (neutral, base)|His 274 (neutral, base)]] · [[07 Molecules/ethanoic (acetic) acid|ethanoic (acetic) acid]]


## PLP-dependent transamination of an α-amino acid (first half: amino acid → α-keto acid + PMP)

<div class="mx-meta"><b>nucleophilic addition, tautomerism, biological / enzymatic</b> · pyridoxal phosphate (PLP) bound to Lys of an aminotransferase, H₂O · cytosol / mitochondria · §29.9</div>
<div class="mx-eq">R–CH(NH₃⁺)CO₂⁻ + PLP–enzyme → R–COCO₂⁻ + PMP + enzyme</div>

Transimination swaps the enzyme Lys for the amino acid on the PLP aldehyde carbon; the Lys then removes the acidic α-H (the protonated pyridine ring is an electron sink) and puts a proton on the PLP carbon, tautomerising the imine; hydrolysis of this new imine releases the α-keto acid and pyridoxamine phosphate (PMP).

> [!why] Key points
> Second half (Problem 29-14): PMP + α-ketoglutarate run exactly these steps backwards to give PLP–enzyme + glutamate.
> PLP is the coenzyme for transamination, decarboxylation and other amino-acid reactions; the protonated pyridine ring acts as an 'electron sink'.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch29-plp-transamination"})
```

> [!steps]- Curly arrows · 7 steps
> ### Step 1: Amino acid adds to the PLP–Lys iminium (transimination begins)
> ![[mech-ch29-plp-transamination-s1-056defba15.svg]]
> > [!step] Electrons
> > The amino acid –NH₂ adds to the C=N⁺ carbon of the enzyme-bound PLP imine, giving a gem-diamine (aminal) – like amine addition to a C=O.
>
> *3D:* [[07 Molecules/PLP–lysine iminium (internal aldimine, truncated - CH₂OPO₃²⁻ and CH₃ o|PLP–lysine iminium (internal aldimine; truncated: CH₂OPO₃²⁻ and CH₃ of PLP removed, Lys = CH₃)]] · [[07 Molecules/alaninate (anion)|alanine (amino acid, free-amine form)]]
>
>
> ### Step 2: Proton transfer between the nitrogens
> ![[mech-ch29-plp-transamination-s2-e864c3c758.svg]]
> > [!step] Electrons
> > A proton moves from the amino-acid nitrogen to the lysine nitrogen (via the enzyme), making the lysine a good leaving group.
>
> *3D:* [[07 Molecules/gem-diamine intermediate|gem-diamine intermediate]]
>
>
> ### Step 3: Lysine is expelled: PLP–amino acid imine
> ![[mech-ch29-plp-transamination-s3-767568ed70.svg]]
> > [!step] Electrons
> > The amino-acid N lone pair forms C=N⁺ and expels the neutral lysine amine: the external aldimine (Schiff base of PLP with the amino acid).
>
> *3D:* [[07 Molecules/PLP–amino acid imine (external aldimine)|PLP–amino acid imine (external aldimine)]] · [[07 Molecules/methylamine (truncated model of the lysine side chain)|lysine –NH₂ (truncated)]]
>
>
> ### Step 4: Lys removes the α-H; the pyridinium ring accepts the electrons
> ![[mech-ch29-plp-transamination-s4-b9b6698eb4.svg]]
> > [!step] Electrons
> > The basic lysine removes the acidic α proton; the C–H electrons form C=N, the C=N⁺ electrons move into the ring and finally onto the ring nitrogen (the protonated pyridine is the electron sink). A quinonoid intermediate results.
>
> *3D:* [[07 Molecules/quinonoid intermediate|quinonoid intermediate]]
>
>
> ### Step 5: Reprotonation on the PLP carbon
> ![[mech-ch29-plp-transamination-s5-e1e50392d8.svg]]
> > [!step] Electrons
> > The ring N lone pair pushes electrons back through the ring so that C4′ (the carbon next to the ring) takes a proton from Lys–NH₃⁺. Net result: tautomerisation of the C=N bond – the α-keto acid imine of PMP.
>
> *3D:* [[07 Molecules/α-keto acid imine (ketimine)|α-keto acid imine (ketimine)]]
>
>
> ### Step 6: Water adds to the ketimine
> ![[mech-ch29-plp-transamination-s6-62c7df0168.svg]]
> > [!step] Electrons
> > Water, deprotonated by Lys, adds to the iminium carbon; the C=N⁺ electrons move onto N, giving a carbinolamine.
>
> *3D:* [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 7: Carbinolamine collapses: α-keto acid + PMP
> ![[mech-ch29-plp-transamination-s7-6d0f66a65c.svg]]
> > [!step] Electrons
> > The nitrogen is protonated (by Lys–NH₃⁺) and the O–H proton is removed as the C=O forms; the C–N bond breaks, releasing the α-keto acid (pyruvate from alanine) and pyridoxamine phosphate (PMP).
>
> *3D:* [[07 Molecules/pyruvate|pyruvate (α-keto acid)]] · [[07 Molecules/pyridoxamine phosphate, PMP (truncated)|pyridoxamine phosphate, PMP (truncated)]] · [[07 Molecules/methylamine (truncated model of the lysine side chain)|methylamine (truncated model of the lysine side chain)]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
