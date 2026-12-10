---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 27
page: "mechanisms"
mechanisms: 13
tags: ["oc/ch27", "oc/mechanisms", "mech/biological-enzymatic", "mech/condensation", "mech/e1", "mech/electrophilic-addition", "mech/elimination-other", "mech/hydrolysis", "mech/nucleophilic-acyl-substitution-addition-elimination", "mech/nucleophilic-addition", "mech/oxidation", "mech/rearrangement", "mech/reduction", "mech/sn1", "mech/sn2"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 27"]]})
```

> [!tabs]
> [[27 Source Notes|Source]] [[27 Simple Notes|Simple]] **Mechanisms** [[27 Flashcards|Flashcards]] [[27 Practice Questions|Questions]] [[27 Exam Paper|Paper]] [[27 Definitions|Defs]] [[27 Equations|Eqns]] [[26 Mechanisms|◀ 26]] [[28 Mechanisms|28 ▶]]

# 27 · Mechanisms

> [!lede]
> Every mechanism in chapter 27, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 27, strip: true})
```

> [!hero] 13 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (13)
> - [[#Saponification of a triacylglycerol (base hydrolysis of a fat)|Saponification of a triacylglycerol (base hydrolysis of a fat)]]
> - [[#Isomerisation of PGH₂ to PGE₂ (PGE synthase)|Isomerisation of PGH₂ to PGE₂ (PGE synthase)]]
> - [[#Claisen condensation of two acetyl CoA to acetoacetyl CoA (acetoacetyl-CoA acetyltransferase)|Claisen condensation of two acetyl CoA to acetoacetyl CoA (acetoacetyl-CoA acetyltransferase)]]
> - [[#Aldol-like addition of acetyl CoA to acetoacetyl CoA (HMG-CoA synthase)|Aldol-like addition of acetyl CoA to acetoacetyl CoA (HMG-CoA synthase)]]
> - [[#Reduction of HMG-CoA to (R)-mevalonate by 2 NADPH (HMG-CoA reductase)|Reduction of HMG-CoA to (R)-mevalonate by 2 NADPH (HMG-CoA reductase)]]
> - [[#Phosphorylation of mevalonate by ATP (mevalonate kinase)|Phosphorylation of mevalonate by ATP (mevalonate kinase)]]
> - [[#Phosphorylation, ionisation and decarboxylation of mevalonate 5-diphosphate to isopentenyl diphosphate|Phosphorylation, ionisation and decarboxylation of mevalonate 5-diphosphate to isopentenyl diphosphate]]
> - [[#Isomerisation of IPP to dimethylallyl diphosphate (IPP isomerase)|Isomerisation of IPP to dimethylallyl diphosphate (IPP isomerase)]]
> - [[#Coupling of DMAPP and IPP to geranyl diphosphate (farnesyl diphosphate synthase)|Coupling of DMAPP and IPP to geranyl diphosphate (farnesyl diphosphate synthase)]]
> - [[#Biosynthesis of limonene from geranyl diphosphate (via linalyl diphosphate)|Biosynthesis of limonene from geranyl diphosphate (via linalyl diphosphate)]]
> - [[#Biosynthesis of α-terpineol from linalyl diphosphate (Worked Example 27.1)|Biosynthesis of α-terpineol from linalyl diphosphate (Worked Example 27.1)]]
> - [[#Epoxidation of squalene by flavin hydroperoxide (squalene epoxidase)|Epoxidation of squalene by flavin hydroperoxide (squalene epoxidase)]]
> - [[#Cyclisation of 2,3-oxidosqualene to lanosterol (oxidosqualene–lanosterol cyclase)|Cyclisation of 2,3-oxidosqualene to lanosterol (oxidosqualene–lanosterol cyclase)]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch27-saponification", "name": "Saponification of a triacylglycerol (base hydrolysis of a fat)", "mols": [{"sdf": "07 Molecules/sdf/2bc08a8221.sdf", "svg": "07 Molecules/_svg/2bc08a8221.svg", "name": "glyceryl tributanoate (truncated model of a fat)", "role": "reactant", "dashed": [], "note": "07 Molecules/glyceryl tributanoate (truncated model of a fat)"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/909447c822.sdf", "svg": "07 Molecules/_svg/909447c822.svg", "name": "tetrahedral alkoxide intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral alkoxide intermediate (9094)"}, {"sdf": "07 Molecules/sdf/6f609a70b8.sdf", "svg": "07 Molecules/_svg/6f609a70b8.svg", "name": "glyceryl alkoxide (leaving group)", "role": "intermediate", "dashed": [], "note": "07 Molecules/glyceryl alkoxide (leaving group)"}, {"sdf": "07 Molecules/sdf/1f78679d28.sdf", "svg": "07 Molecules/_svg/1f78679d28.svg", "name": "butanoic acid (fatty acid, model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/butanoic acid (fatty acid, model)"}, {"sdf": "07 Molecules/sdf/9627070070.sdf", "svg": "07 Molecules/_svg/9627070070.svg", "name": "glyceryl dibutanoate (one ester hydrolysed)", "role": "product", "dashed": [], "note": "07 Molecules/glyceryl dibutanoate (one ester hydrolysed)"}, {"sdf": "07 Molecules/sdf/b5d885c5e3.sdf", "svg": "07 Molecules/_svg/b5d885c5e3.svg", "name": "butanoate ion (carboxylate – soap anion, model)", "role": "product", "dashed": [], "note": "07 Molecules/butanoate ion (carboxylate – soap anion, model)"}]}, {"id": "ch27-pgh2-to-pge2", "name": "Isomerisation of PGH₂ to PGE₂ (PGE synthase)", "mols": [{"sdf": "07 Molecules/sdf/b2cae2b4e4.sdf", "svg": "07 Molecules/_svg/b2cae2b4e4.svg", "name": "PGH₂ endoperoxide (truncated model, side chains = CH₃)", "role": "reactant", "dashed": [], "note": "07 Molecules/PGH₂ endoperoxide (truncated model, side chains = CH₃)"}, {"sdf": "07 Molecules/sdf/ed40d3a2dd.sdf", "svg": "07 Molecules/_svg/ed40d3a2dd.svg", "name": "cysteine thiolate (model CH₃S⁻)", "role": "catalyst", "dashed": [], "note": "07 Molecules/coenzyme A thiolate (truncated model)"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "H–A (enzyme acid, model ethanoic acid)", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/3b8747453b.sdf", "svg": "07 Molecules/_svg/3b8747453b.svg", "name": "TS: S···O···O (SN2 at oxygen)", "role": "transition state", "dashed": [[11, 10], [10, 5], [5, 4], [4, 3]], "note": "07 Molecules/TS - S···O···O (SN2 at oxygen)"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "base B: (model ethanoate)", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/092e958c68.sdf", "svg": "07 Molecules/_svg/092e958c68.svg", "name": "thioperoxy intermediate (C9–O–SR)", "role": "intermediate", "dashed": [], "note": "07 Molecules/thioperoxy intermediate (C9–O–SR)"}, {"sdf": "07 Molecules/sdf/c39e80fc6f.sdf", "svg": "07 Molecules/_svg/c39e80fc6f.svg", "name": "PGE₂ (truncated model: 3-hydroxy-4,5-dimethylcyclopentan-1-one)", "role": "product", "dashed": [], "note": "07 Molecules/PGE₂ (truncated model - 3-hydroxy-4,5-dimethylcyclopentan-1-one)"}]}, {"id": "ch27-acetoacetyl-coa-claisen", "name": "Claisen condensation of two acetyl CoA to acetoacetyl CoA (acetoacetyl-CoA acetyltransferase)", "mols": [{"sdf": "07 Molecules/sdf/ed40d3a2dd.sdf", "svg": "07 Molecules/_svg/ed40d3a2dd.svg", "name": "enzyme cysteine thiolate (model CH₃S⁻)", "role": "catalyst", "dashed": [], "note": "07 Molecules/coenzyme A thiolate (truncated model)"}, {"sdf": "07 Molecules/sdf/94e54923ac.sdf", "svg": "07 Molecules/_svg/94e54923ac.svg", "name": "acetyl CoA (model: S-ethyl thioethanoate)", "role": "reactant", "dashed": [], "note": "07 Molecules/acyl CoA thioester (truncated)"}, {"sdf": "07 Molecules/sdf/9c732d404a.sdf", "svg": "07 Molecules/_svg/9c732d404a.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (9c73)"}, {"sdf": "07 Molecules/sdf/01c09cde6f.sdf", "svg": "07 Molecules/_svg/01c09cde6f.svg", "name": "acetyl–S–enzyme (model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/acetyl CoA (truncated model - S-methyl thioethanoate)"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "base B: (model ethanoate)", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/7acf429b05.sdf", "svg": "07 Molecules/_svg/7acf429b05.svg", "name": "thioester enolate of acetyl CoA", "role": "intermediate", "dashed": [], "note": "07 Molecules/thioester enolate of acetyl CoA"}, {"sdf": "07 Molecules/sdf/553f23683c.sdf", "svg": "07 Molecules/_svg/553f23683c.svg", "name": "tetrahedral alkoxide intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral alkoxide intermediate (553f)"}, {"sdf": "07 Molecules/sdf/4b726096a5.sdf", "svg": "07 Molecules/_svg/4b726096a5.svg", "name": "acetoacetyl CoA (model)", "role": "product", "dashed": [], "note": "07 Molecules/acetoacetyl CoA (model)"}]}, {"id": "ch27-hmg-coa-synthase", "name": "Aldol-like addition of acetyl CoA to acetoacetyl CoA (HMG-CoA synthase)", "mols": [{"sdf": "07 Molecules/sdf/cd7c5c1280.sdf", "svg": "07 Molecules/_svg/cd7c5c1280.svg", "name": "acetoacetyl–S–enzyme (model)", "role": "reactant", "dashed": [], "note": "07 Molecules/acetoacetyl ACP (truncated model - S-methyl thioester)"}, {"sdf": "07 Molecules/sdf/94e54923ac.sdf", "svg": "07 Molecules/_svg/94e54923ac.svg", "name": "acetyl CoA (model)", "role": "reactant", "dashed": [], "note": "07 Molecules/acyl CoA thioester (truncated)"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "base B: (model ethanoate)", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "H–A (model ethanoic acid)", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/7acf429b05.sdf", "svg": "07 Molecules/_svg/7acf429b05.svg", "name": "thioester enolate of acetyl CoA", "role": "intermediate", "dashed": [], "note": "07 Molecules/thioester enolate of acetyl CoA"}, {"sdf": "07 Molecules/sdf/c1e9d613c3.sdf", "svg": "07 Molecules/_svg/c1e9d613c3.svg", "name": "HMG–S–enzyme / CoA diester", "role": "intermediate", "dashed": [], "note": "07 Molecules/HMG–S–enzyme - CoA diester"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/5413ec68de.sdf", "svg": "07 Molecules/_svg/5413ec68de.svg", "name": "tetrahedral intermediate (water added to Enz thioester)", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (water added to Enz thioester)"}, {"sdf": "07 Molecules/sdf/df2a620da1.sdf", "svg": "07 Molecules/_svg/df2a620da1.svg", "name": "(3S)-HMG-CoA (model, acid form)", "role": "product", "dashed": [], "note": "07 Molecules/(3S)-HMG-CoA (model, acid form)"}, {"sdf": "07 Molecules/sdf/ed40d3a2dd.sdf", "svg": "07 Molecules/_svg/ed40d3a2dd.svg", "name": "enzyme cysteine thiolate (released)", "role": "catalyst", "dashed": [], "note": "07 Molecules/coenzyme A thiolate (truncated model)"}]}, {"id": "ch27-hmg-coa-reductase", "name": "Reduction of HMG-CoA to (R)-mevalonate by 2 NADPH (HMG-CoA reductase)", "mols": [{"sdf": "07 Molecules/sdf/f60edf15ae.sdf", "svg": "07 Molecules/_svg/f60edf15ae.svg", "name": "HMG-CoA (model)", "role": "reactant", "dashed": [], "note": "07 Molecules/HMG-CoA (truncated - CoA = ethyl)"}, {"sdf": "07 Molecules/sdf/6f99667765.sdf", "svg": "07 Molecules/_svg/6f99667765.svg", "name": "NADPH (truncated model)", "role": "reagent", "dashed": [], "note": "07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "H–A (model ethanoic acid)", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/5039b3312f.sdf", "svg": "07 Molecules/_svg/5039b3312f.svg", "name": "TS: hydride in flight between NADPH C4 and C=O carbon", "role": "transition state", "dashed": [[19, 18], [18, 3], [12, 13], [13, 14]], "note": "07 Molecules/TS - hydride in flight between NADPH C4 and C=O carbon"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "base B: (model ethanoate)", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/c8df6430f5.sdf", "svg": "07 Molecules/_svg/c8df6430f5.svg", "name": "hemithioacetal intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/hemithioacetal intermediate"}, {"sdf": "07 Molecules/sdf/b975f30df6.sdf", "svg": "07 Molecules/_svg/b975f30df6.svg", "name": "mevaldehyde", "role": "intermediate", "dashed": [], "note": "07 Molecules/mevaldehyde"}, {"sdf": "07 Molecules/sdf/03863aa056.sdf", "svg": "07 Molecules/_svg/03863aa056.svg", "name": "(R)-mevalonate", "role": "product", "dashed": [], "note": "07 Molecules/(R)-mevalonate"}, {"sdf": "07 Molecules/sdf/6151129c3c.sdf", "svg": "07 Molecules/_svg/6151129c3c.svg", "name": "NADP⁺ (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)"}]}, {"id": "ch27-mevalonate-phosphorylation", "name": "Phosphorylation of mevalonate by ATP (mevalonate kinase)", "mols": [{"sdf": "07 Molecules/sdf/03863aa056.sdf", "svg": "07 Molecules/_svg/03863aa056.svg", "name": "(R)-mevalonate", "role": "reactant", "dashed": [], "note": "07 Molecules/(R)-mevalonate"}, {"sdf": "07 Molecules/sdf/44b513fac4.sdf", "svg": "07 Molecules/_svg/44b513fac4.svg", "name": "ATP (truncated model: methyl triphosphate)", "role": "reagent", "dashed": [], "note": "07 Molecules/ATP (truncated model - adenosine = CH3)"}, {"sdf": "07 Molecules/sdf/f346147047.sdf", "svg": "07 Molecules/_svg/f346147047.svg", "name": "TS: trigonal-bipyramidal P (O···P···O)", "role": "transition state", "dashed": [[14, 10], [10, 9]], "note": "07 Molecules/TS - trigonal-bipyramidal P (O···P···O)"}, {"sdf": "07 Molecules/sdf/e4571818d6.sdf", "svg": "07 Molecules/_svg/e4571818d6.svg", "name": "protonated phosphate ester", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated phosphate ester"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "base B: (model ethanoate)", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "B–H⁺", "role": "product", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/ecdbda2a37.sdf", "svg": "07 Molecules/_svg/ecdbda2a37.svg", "name": "mevalonate 5-phosphate", "role": "product", "dashed": [], "note": "07 Molecules/mevalonate 5-phosphate"}]}, {"id": "ch27-ipp-decarboxylation", "name": "Phosphorylation, ionisation and decarboxylation of mevalonate 5-diphosphate to isopentenyl diphosphate", "mols": [{"sdf": "07 Molecules/sdf/5890dce50e.sdf", "svg": "07 Molecules/_svg/5890dce50e.svg", "name": "mevalonate 5-diphosphate", "role": "reactant", "dashed": [], "note": "07 Molecules/mevalonate 5-diphosphate"}, {"sdf": "07 Molecules/sdf/44b513fac4.sdf", "svg": "07 Molecules/_svg/44b513fac4.svg", "name": "ATP (truncated model)", "role": "reagent", "dashed": [], "note": "07 Molecules/ATP (truncated model - adenosine = CH3)"}, {"sdf": "07 Molecules/sdf/d82e2fa81b.sdf", "svg": "07 Molecules/_svg/d82e2fa81b.svg", "name": "protonated tertiary phosphate", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated tertiary phosphate"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "base B: (model ethanoate)", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/16b3dc06f9.sdf", "svg": "07 Molecules/_svg/16b3dc06f9.svg", "name": "3-phosphomevalonate 5-diphosphate", "role": "intermediate", "dashed": [], "note": "07 Molecules/3-phosphomevalonate 5-diphosphate"}, {"sdf": "07 Molecules/sdf/2fc3160825.sdf", "svg": "07 Molecules/_svg/2fc3160825.svg", "name": "TS: C···O bond stretching (rate-limiting ionisation)", "role": "transition state", "dashed": [[1, 17]], "note": "07 Molecules/TS - C···O bond stretching (rate-limiting ionisation)"}, {"sdf": "07 Molecules/sdf/64ccacb528.sdf", "svg": "07 Molecules/_svg/64ccacb528.svg", "name": "tertiary carbocation", "role": "intermediate", "dashed": [], "note": "07 Molecules/tertiary carbocation (64cc)"}, {"sdf": "07 Molecules/sdf/1ccb5d71bb.sdf", "svg": "07 Molecules/_svg/1ccb5d71bb.svg", "name": "isopentenyl diphosphate (IPP)", "role": "product", "dashed": [], "note": "07 Molecules/isopentenyl diphosphate"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide", "role": "product", "dashed": [], "note": "07 Molecules/carbon dioxide"}]}, {"id": "ch27-ipp-isomerase", "name": "Isomerisation of IPP to dimethylallyl diphosphate (IPP isomerase)", "mols": [{"sdf": "07 Molecules/sdf/1ccb5d71bb.sdf", "svg": "07 Molecules/_svg/1ccb5d71bb.svg", "name": "isopentenyl diphosphate (IPP)", "role": "reactant", "dashed": [], "note": "07 Molecules/isopentenyl diphosphate"}, {"sdf": "07 Molecules/sdf/0e0bd9224c.sdf", "svg": "07 Molecules/_svg/0e0bd9224c.svg", "name": "cysteine S–H (model CH₃SH)", "role": "catalyst", "dashed": [], "note": "07 Molecules/synthase–SH (model CH3SH)"}, {"sdf": "07 Molecules/sdf/06ca9e7279.sdf", "svg": "07 Molecules/_svg/06ca9e7279.svg", "name": "TS: proton transfer S···H···C", "role": "transition state", "dashed": [[2, 3], [3, 4]], "note": "07 Molecules/TS - proton transfer S···H···C"}, {"sdf": "07 Molecules/sdf/4fede02b00.sdf", "svg": "07 Molecules/_svg/4fede02b00.svg", "name": "tertiary carbocation", "role": "intermediate", "dashed": [], "note": "07 Molecules/tertiary carbocation (4fed)"}, {"sdf": "07 Molecules/sdf/ed40d3a2dd.sdf", "svg": "07 Molecules/_svg/ed40d3a2dd.svg", "name": "cysteine thiolate", "role": "catalyst", "dashed": [], "note": "07 Molecules/coenzyme A thiolate (truncated model)"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "glutamate carboxylate (model ethanoate)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "glutamic acid side chain (protonated)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/427d2b5f3f.sdf", "svg": "07 Molecules/_svg/427d2b5f3f.svg", "name": "dimethylallyl diphosphate (DMAPP)", "role": "product", "dashed": [], "note": "07 Molecules/dimethylallyl diphosphate"}]}, {"id": "ch27-gpp-synthase", "name": "Coupling of DMAPP and IPP to geranyl diphosphate (farnesyl diphosphate synthase)", "mols": [{"sdf": "07 Molecules/sdf/427d2b5f3f.sdf", "svg": "07 Molecules/_svg/427d2b5f3f.svg", "name": "dimethylallyl diphosphate (DMAPP)", "role": "reactant", "dashed": [], "note": "07 Molecules/dimethylallyl diphosphate"}, {"sdf": "07 Molecules/sdf/e8f969898d.sdf", "svg": "07 Molecules/_svg/e8f969898d.svg", "name": "TS: C1···OPP bond stretching", "role": "transition state", "dashed": [[4, 5]], "note": "07 Molecules/TS - C1···OPP bond stretching (e8f9)"}, {"sdf": "07 Molecules/sdf/065563dd1d.sdf", "svg": "07 Molecules/_svg/065563dd1d.svg", "name": "dimethylallyl cation (allylic, resonance-stabilised)", "role": "intermediate", "dashed": [], "note": "07 Molecules/dimethylallyl cation"}, {"sdf": "07 Molecules/sdf/1ccb5d71bb.sdf", "svg": "07 Molecules/_svg/1ccb5d71bb.svg", "name": "isopentenyl diphosphate (IPP)", "role": "reactant", "dashed": [], "note": "07 Molecules/isopentenyl diphosphate"}, {"sdf": "07 Molecules/sdf/ef78765623.sdf", "svg": "07 Molecules/_svg/ef78765623.svg", "name": "tertiary carbocation", "role": "intermediate", "dashed": [], "note": "07 Molecules/3° carbocation"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "base B: (model ethanoate)", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "B–H⁺", "role": "product", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/7e02d792f5.sdf", "svg": "07 Molecules/_svg/7e02d792f5.svg", "name": "geranyl diphosphate (GPP)", "role": "product", "dashed": [], "note": "07 Molecules/geranyl diphosphate (GPP)"}]}, {"id": "ch27-limonene", "name": "Biosynthesis of limonene from geranyl diphosphate (via linalyl diphosphate)", "mols": [{"sdf": "07 Molecules/sdf/7e02d792f5.sdf", "svg": "07 Molecules/_svg/7e02d792f5.svg", "name": "geranyl diphosphate (GPP)", "role": "reactant", "dashed": [], "note": "07 Molecules/geranyl diphosphate (GPP)"}, {"sdf": "07 Molecules/sdf/aaeeead27f.sdf", "svg": "07 Molecules/_svg/aaeeead27f.svg", "name": "TS: C1···OPP bond stretching", "role": "transition state", "dashed": [[8, 9]], "note": "07 Molecules/TS - C1···OPP bond stretching (aaee)"}, {"sdf": "07 Molecules/sdf/96d95faeaf.sdf", "svg": "07 Molecules/_svg/96d95faeaf.svg", "name": "geranyl (allylic) cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/geranyl cation"}, {"sdf": "07 Molecules/sdf/08330867cd.sdf", "svg": "07 Molecules/_svg/08330867cd.svg", "name": "diphosphate ion (PPᵢ)", "role": "product", "dashed": [], "note": "07 Molecules/diphosphate ion (PPi)"}, {"sdf": "07 Molecules/sdf/9c0eef98bb.sdf", "svg": "07 Molecules/_svg/9c0eef98bb.svg", "name": "linalyl diphosphate (LPP)", "role": "intermediate", "dashed": [], "note": "07 Molecules/linalyl diphosphate"}, {"sdf": "07 Molecules/sdf/5f122a5a93.sdf", "svg": "07 Molecules/_svg/5f122a5a93.svg", "name": "linalyl (allylic) cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/linalyl cation"}, {"sdf": "07 Molecules/sdf/15af3ff656.sdf", "svg": "07 Molecules/_svg/15af3ff656.svg", "name": "α-terpinyl cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/α-terpinyl cation (isomeric carbocation)"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "base B: (model ethanoate)", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "B–H⁺", "role": "product", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/a1786f57d0.sdf", "svg": "07 Molecules/_svg/a1786f57d0.svg", "name": "limonene", "role": "product", "dashed": [], "note": "07 Molecules/limonene, 1-methyl-4-(prop-1-en-2-yl)cyclohexene"}]}, {"id": "ch27-alpha-terpineol", "name": "Biosynthesis of α-terpineol from linalyl diphosphate (Worked Example 27.1)", "mols": [{"sdf": "07 Molecules/sdf/9c0eef98bb.sdf", "svg": "07 Molecules/_svg/9c0eef98bb.svg", "name": "linalyl diphosphate (LPP)", "role": "reactant", "dashed": [], "note": "07 Molecules/linalyl diphosphate"}, {"sdf": "07 Molecules/sdf/3cd82c8434.sdf", "svg": "07 Molecules/_svg/3cd82c8434.svg", "name": "TS: C3···OPP bond stretching", "role": "transition state", "dashed": [[6, 10]], "note": "07 Molecules/TS - C3···OPP bond stretching"}, {"sdf": "07 Molecules/sdf/5f122a5a93.sdf", "svg": "07 Molecules/_svg/5f122a5a93.svg", "name": "linalyl (allylic) cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/linalyl cation"}, {"sdf": "07 Molecules/sdf/15af3ff656.sdf", "svg": "07 Molecules/_svg/15af3ff656.svg", "name": "α-terpinyl cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/α-terpinyl cation (isomeric carbocation)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/4aba3632d7.sdf", "svg": "07 Molecules/_svg/4aba3632d7.svg", "name": "protonated alcohol (oxonium ion)", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated α-terpineol"}, {"sdf": "07 Molecules/sdf/85cdb864ac.sdf", "svg": "07 Molecules/_svg/85cdb864ac.svg", "name": "α-terpineol", "role": "product", "dashed": [], "note": "07 Molecules/α-terpineol"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "hydronium ion", "role": "product", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}]}, {"id": "ch27-squalene-epoxidation", "name": "Epoxidation of squalene by flavin hydroperoxide (squalene epoxidase)", "mols": [{"sdf": "07 Molecules/sdf/0676cf23ab.sdf", "svg": "07 Molecules/_svg/0676cf23ab.svg", "name": "flavin C4a-hydroperoxide (truncated model)", "role": "reagent", "dashed": [], "note": "07 Molecules/flavin C4a-hydroperoxide (truncated model)"}, {"sdf": "07 Molecules/sdf/4ab0e50f6a.sdf", "svg": "07 Molecules/_svg/4ab0e50f6a.svg", "name": "trisubstituted C=C of squalene (truncated model)", "role": "reactant", "dashed": [], "note": "07 Molecules/2-methylbut-2-ene"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "H–A (model ethanoic acid)", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/8ad9d5ac44.sdf", "svg": "07 Molecules/_svg/8ad9d5ac44.svg", "name": "TS: C···O···O (oxygen transfer)", "role": "transition state", "dashed": [[8, 6], [6, 5], [5, 13], [13, 14]], "note": "07 Molecules/TS - C···O···O (oxygen transfer)"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "base B: (model ethanoate)", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/2122e6cf20.sdf", "svg": "07 Molecules/_svg/2122e6cf20.svg", "name": "β-hydroxy tertiary carbocation", "role": "intermediate", "dashed": [], "note": "07 Molecules/β-hydroxy tertiary carbocation"}, {"sdf": "07 Molecules/sdf/aca7759597.sdf", "svg": "07 Molecules/_svg/aca7759597.svg", "name": "epoxide (2,3-oxidosqualene end, model)", "role": "product", "dashed": [], "note": "07 Molecules/epoxide (2,3-oxidosqualene end, model)"}]}, {"id": "ch27-lanosterol", "name": "Cyclisation of 2,3-oxidosqualene to lanosterol (oxidosqualene–lanosterol cyclase)", "mols": [{"sdf": "07 Molecules/sdf/fb3b8c33b2.sdf", "svg": "07 Molecules/_svg/fb3b8c33b2.svg", "name": "(3S)-2,3-oxidosqualene", "role": "reactant", "dashed": [], "note": "07 Molecules/(3S)-2,3-oxidosqualene"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "H–A (aspartic acid, model ethanoic acid)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/42bf522793.sdf", "svg": "07 Molecules/_svg/42bf522793.svg", "name": "TS: concerted epoxide opening / C4···C5 bond formation", "role": "transition state", "dashed": [[5, 4], [4, 3], [10, 11], [11, 5]], "note": "07 Molecules/TS - concerted epoxide opening - C4···C5 bond formation"}, {"sdf": "07 Molecules/sdf/34f97ca5b0.sdf", "svg": "07 Molecules/_svg/34f97ca5b0.svg", "name": "monocyclic C10 tertiary cation (ring A)", "role": "intermediate", "dashed": [], "note": "07 Molecules/monocyclic C10 tertiary cation (ring A)"}, {"sdf": "07 Molecules/sdf/eb6bbe127d.sdf", "svg": "07 Molecules/_svg/eb6bbe127d.svg", "name": "bicyclic C8 tertiary cation (rings A, B)", "role": "intermediate", "dashed": [], "note": "07 Molecules/bicyclic C8 tertiary cation (rings A, B)"}, {"sdf": "07 Molecules/sdf/2255912035.sdf", "svg": "07 Molecules/_svg/2255912035.svg", "name": "tricyclic C13 secondary cation (rings A–C)", "role": "intermediate", "dashed": [], "note": "07 Molecules/tricyclic C13 secondary cation (rings A–C)"}, {"sdf": "07 Molecules/sdf/a6e9f86b96.sdf", "svg": "07 Molecules/_svg/a6e9f86b96.svg", "name": "protosteryl cation (C20 cation)", "role": "intermediate", "dashed": [], "note": "07 Molecules/protosteryl cation (C20 cation)"}, {"sdf": "07 Molecules/sdf/0ed6c6c6f8.sdf", "svg": "07 Molecules/_svg/0ed6c6c6f8.svg", "name": "C17 cation (after H shift C17→C20)", "role": "intermediate", "dashed": [], "note": "07 Molecules/C17 cation (after H shift C17→C20)"}, {"sdf": "07 Molecules/sdf/09c284cfe3.sdf", "svg": "07 Molecules/_svg/09c284cfe3.svg", "name": "C13 cation (after H shift C13→C17)", "role": "intermediate", "dashed": [], "note": "07 Molecules/C13 cation (after H shift C13→C17)"}, {"sdf": "07 Molecules/sdf/86e50d27ce.sdf", "svg": "07 Molecules/_svg/86e50d27ce.svg", "name": "C14 cation (after CH₃ shift C14→C13)", "role": "intermediate", "dashed": [], "note": "07 Molecules/C14 cation (after CH₃ shift C14→C13)"}, {"sdf": "07 Molecules/sdf/933f65857c.sdf", "svg": "07 Molecules/_svg/933f65857c.svg", "name": "C8 cation (after CH₃ shift C8→C14)", "role": "intermediate", "dashed": [], "note": "07 Molecules/C8 cation (after CH₃ shift C8→C14)"}, {"sdf": "07 Molecules/sdf/527048209c.sdf", "svg": "07 Molecules/_svg/527048209c.svg", "name": "histidine (model imidazole)", "role": "catalyst", "dashed": [], "note": "07 Molecules/imidazole (truncated model of enzyme histidine base)"}, {"sdf": "07 Molecules/sdf/8cb4d6f07f.sdf", "svg": "07 Molecules/_svg/8cb4d6f07f.svg", "name": "lanosterol", "role": "product", "dashed": [], "note": "07 Molecules/lanosterol"}, {"sdf": "07 Molecules/sdf/0704fc5ed3.sdf", "svg": "07 Molecules/_svg/0704fc5ed3.svg", "name": "protonated histidine (imidazolium)", "role": "catalyst", "dashed": [], "note": "07 Molecules/imidazolium (protonated histidine)"}]}]})
```


## Saponification of a triacylglycerol (base hydrolysis of a fat)

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), hydrolysis</b> · NaOH(aq) · aqueous NaOH, heat under reflux · §27.1–27.2</div>
<div class="mx-eq">triacylglycerol + 3 NaOH → propane-1,2,3-triol (glycerol) + 3 RCO₂⁻Na⁺ (soap)</div>

Hydroxide adds to each ester C=O to give a tetrahedral alkoxide, which collapses and expels the glyceryl alkoxide. The carboxylic acid is then deprotonated, which makes base hydrolysis irreversible. Repeated at all three ester groups it gives glycerol and three carboxylate (soap) ions.

> [!why] Key points
> Truncated model: glyceryl tributanoate stands in for a real fat (R = C₁₁–C₁₉ chains); only the first ester is shown reacting – the other two react the same way.
> The last proton transfer (RCO₂H + RO⁻ → RCO₂⁻ + ROH) is essentially irreversible, so saponification goes to completion, unlike acid hydrolysis.
> Adding NaCl 'salts out' the sodium carboxylate soap; glycerol stays in the aqueous layer.
> See Chapter 21 for the general nucleophilic acyl substitution mechanism.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch27-saponification"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Hydroxide adds to the ester carbonyl
> ![[mech-ch27-saponification-s1-366f57c5eb.svg]]
> > [!step] Electrons
> > A lone pair on HO⁻ bonds to the δ+ carbonyl carbon; the C=O π electrons move onto oxygen, giving a tetrahedral alkoxide intermediate.
>
> *3D:* [[07 Molecules/glyceryl tributanoate (truncated model of a fat)|glyceryl tributanoate (truncated model of a fat)]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]]
>
>
> ### Step 2: The tetrahedral intermediate collapses
> ![[mech-ch27-saponification-s2-6b967350b8.svg]]
> > [!step] Electrons
> > The O⁻ lone pair reforms C=O and the C–O bond to the glyceryl oxygen breaks, expelling the glyceryl alkoxide (an alkoxide leaving group) and giving the free fatty acid.
>
> *3D:* [[07 Molecules/tetrahedral alkoxide intermediate (9094)|tetrahedral alkoxide intermediate]]
>
>
> ### Step 3: Acid–base step: carboxylic acid → carboxylate
> ![[mech-ch27-saponification-s3-a9def766cb.svg]]
> > [!step] Electrons
> > The strongly basic alkoxide removes the acidic O–H proton of the carboxylic acid (pKa ≈ 5 vs ≈ 16 for an alcohol). This step is irreversible and drives the hydrolysis to completion, giving a carboxylate (soap) ion and the alcohol.
>
> *3D:* [[07 Molecules/glyceryl alkoxide (leaving group)|glyceryl alkoxide (leaving group)]] · [[07 Molecules/butanoic acid (fatty acid, model)|butanoic acid (fatty acid, model)]] · [[07 Molecules/glyceryl dibutanoate (one ester hydrolysed)|glyceryl dibutanoate (one ester hydrolysed)]] · [[07 Molecules/butanoate ion (carboxylate – soap anion, model)|butanoate ion (carboxylate – soap anion, model)]]


## Isomerisation of PGH₂ to PGE₂ (PGE synthase)

<div class="mx-meta"><b>biological / enzymatic, SN2, elimination (other)</b> · PGE synthase, Cys–S⁻ (enzyme), H–A, base B: · enzyme active site, pH ≈ 7 · §27.4</div>
<div class="mx-eq">PGH₂ (bicyclic endoperoxide) → PGE₂ (β-hydroxy ketone)</div>

A cysteine thiolate attacks one oxygen of the weak O–O bond of the endoperoxide (SN2 at oxygen) while the other oxygen is protonated, giving a thioperoxy (C–O–SR) intermediate. A base then removes the C–H next to O–SR, forming C=O and expelling RS⁻.

> [!why] Key points
> Truncated model: the two long side chains at C8 and C12 are written as CH₃.
> The O–O bond (≈ 150 kJ mol⁻¹) is very weak, which is why the endoperoxide is so reactive.
> Net: C9 becomes a ketone, C11 becomes an alcohol – the 'E' substitution pattern (Figure 27.5).
> The thiolate is regenerated, so it acts as a catalyst.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch27-pgh2-to-pge2"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Thiolate attacks the endoperoxide O–O bond
> ![[mech-ch27-pgh2-to-pge2-s1-0ea3a1d575.svg]]
> > [!step] Electrons
> > The Cys–S⁻ lone pair attacks O on C9 (SN2 at oxygen); the weak O–O bond breaks with the electrons going to the C11 oxygen, which is protonated by H–A to give the C11–OH.
>
> *3D:* [[07 Molecules/PGH₂ endoperoxide (truncated model, side chains = CH₃)|PGH₂ endoperoxide (truncated model, side chains = CH₃)]] · [[07 Molecules/coenzyme A thiolate (truncated model)|cysteine thiolate (model CH₃S⁻)]] · [[07 Molecules/ethanoic (acetic) acid|H–A (enzyme acid, model ethanoic acid)]] · [[07 Molecules/TS - S···O···O (SN2 at oxygen)|TS: S···O···O (SN2 at oxygen)]]
>
>
> ### Step 2: Base-promoted elimination forms the C9 ketone
> ![[mech-ch27-pgh2-to-pge2-s2-b6f2a8c500.svg]]
> > [!step] Electrons
> > The base removes the H on C9; the C–H electrons form the C=O π bond and the O–S bond breaks, expelling RS⁻ (regenerated catalyst). This gives the β-hydroxy ketone PGE₂.
>
> *3D:* [[07 Molecules/ethanoate (acetate) ion|base B: (model ethanoate)]] · [[07 Molecules/thioperoxy intermediate (C9–O–SR)|thioperoxy intermediate (C9–O–SR)]] · [[07 Molecules/ethanoic (acetic) acid|H–A (enzyme acid, model ethanoic acid)]] · [[07 Molecules/PGE₂ (truncated model - 3-hydroxy-4,5-dimethylcyclopentan-1-one)|PGE₂ (truncated model: 3-hydroxy-4,5-dimethylcyclopentan-1-one)]] · [[07 Molecules/coenzyme A thiolate (truncated model)|cysteine thiolate (model CH₃S⁻)]]


## Claisen condensation of two acetyl CoA to acetoacetyl CoA (acetoacetyl-CoA acetyltransferase)

<div class="mx-meta"><b>biological / enzymatic, nucleophilic acyl substitution (addition–elimination), condensation</b> · 2 acetyl CoA, enzyme Cys–SH, base B: · enzyme active site, pH ≈ 7 · §27.5 (Figure 27.8, step 1)</div>
<div class="mx-eq">2 CH₃COSCoA → CH₃COCH₂COSCoA + HSCoA</div>

An acetyl group is first transferred to a cysteine –SH of the enzyme (nucleophilic acyl substitution). A second acetyl CoA is deprotonated to its enolate, which attacks the enzyme-bound thioester; the tetrahedral intermediate expels the enzyme thiolate, giving acetoacetyl CoA.

> [!why] Key points
> Truncated models: enzyme cysteine = CH₃S⁻; SCoA = S-ethyl (CH₃CH₂S–).
> Thioesters are used because the α-H is more acidic than in an oxygen ester and RS⁻ is a good leaving group.
> This is the first step of the mevalonate pathway (step 1 of Figure 27.8); the same Claisen chemistry is reversed in β-oxidation (Chapter 29).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch27-acetoacetyl-coa-claisen"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: Cysteine thiolate adds to acetyl CoA
> ![[mech-ch27-acetoacetyl-coa-claisen-s1-c421363717.svg]]
> > [!step] Electrons
> > The enzyme's cysteine thiolate attacks the thioester carbonyl carbon; the C=O π electrons move onto oxygen (tetrahedral intermediate).
>
> *3D:* [[07 Molecules/coenzyme A thiolate (truncated model)|enzyme cysteine thiolate (model CH₃S⁻)]] · [[07 Molecules/acyl CoA thioester (truncated)|acetyl CoA (model: S-ethyl thioethanoate)]]
>
>
> ### Step 2: CoAS⁻ is expelled: acetyl–enzyme forms
> ![[mech-ch27-acetoacetyl-coa-claisen-s2-0d6fbb96ae.svg]]
> > [!step] Electrons
> > The O⁻ lone pair reforms C=O and CoA–S⁻ leaves, so the acetyl group is now bound to the enzyme as a thioester (overall a nucleophilic acyl substitution).
>
> *3D:* [[07 Molecules/tetrahedral intermediate (9c73)|tetrahedral intermediate]]
>
>
> ### Step 3: A second acetyl CoA is deprotonated to its enolate
> ![[mech-ch27-acetoacetyl-coa-claisen-s3-edc8f520a4.svg]]
> > [!step] Electrons
> > A basic residue removes an α-H; the C–H electrons form C=C and the C=O π electrons move onto O, giving the resonance-stabilised thioester enolate.
>
> *3D:* [[07 Molecules/acetyl CoA (truncated model - S-methyl thioethanoate)|acetyl–S–enzyme (model)]] · [[07 Molecules/acyl CoA thioester (truncated)|acetyl CoA (model: S-ethyl thioethanoate)]] · [[07 Molecules/ethanoate (acetate) ion|base B: (model ethanoate)]]
>
>
> ### Step 4: The enolate attacks the acetyl–enzyme thioester
> ![[mech-ch27-acetoacetyl-coa-claisen-s4-48dbbe42de.svg]]
> > [!step] Electrons
> > The enolate carbon (nucleophile) bonds to the carbonyl carbon of the enzyme-bound acetyl group; the C=O π electrons move onto oxygen, giving a tetrahedral alkoxide.
>
> *3D:* [[07 Molecules/thioester enolate of acetyl CoA|thioester enolate of acetyl CoA]] · [[07 Molecules/acetyl CoA (truncated model - S-methyl thioethanoate)|acetyl–S–enzyme (model)]]
>
>
> ### Step 5: Collapse expels the enzyme thiolate
> ![[mech-ch27-acetoacetyl-coa-claisen-s5-a994d8d71f.svg]]
> > [!step] Electrons
> > C=O reforms and the Cys–S⁻ leaves (it is protonated by H–A in the enzyme and reused). The product is the β-keto thioester acetoacetyl CoA.
>
> *3D:* [[07 Molecules/tetrahedral alkoxide intermediate (553f)|tetrahedral alkoxide intermediate]] · [[07 Molecules/acetoacetyl CoA (model)|acetoacetyl CoA (model)]] · [[07 Molecules/coenzyme A thiolate (truncated model)|enzyme cysteine thiolate (model CH₃S⁻)]]


## Aldol-like addition of acetyl CoA to acetoacetyl CoA (HMG-CoA synthase)

<div class="mx-meta"><b>biological / enzymatic, nucleophilic addition, hydrolysis</b> · acetyl CoA, H₂O, enzyme Cys–SH, B:, H–A · enzyme active site, pH ≈ 7 · §27.5 (Figure 27.8, step 2)</div>
<div class="mx-eq">acetoacetyl–S–Enz + CH₃COSCoA + H₂O → (3S)-3-hydroxy-3-methylglutaryl CoA (HMG-CoA) + Enz–SH</div>

The acetoacetyl group, bound to an enzyme cysteine, is attacked at its ketone C=O by the enolate of a third acetyl CoA (an aldol-like nucleophilic addition). Hydrolysis of the enzyme thioester then releases (3S)-HMG-CoA.

> [!why] Key points
> Truncated models: Enz–S = CH₃S, SCoA = S-ethyl, acids/bases = ethanoic acid/ethanoate.
> The ketone (not the thioester) of acetoacetyl is attacked, so the product is a tertiary alcohol – this is why the step is 'aldol-like' rather than a Claisen.
> The new chirality centre is made as the 3S enantiomer only, because the enzyme controls which face is attacked.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch27-hmg-coa-synthase"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Enolate formation from acetyl CoA
> ![[mech-ch27-hmg-coa-synthase-s1-c0480c8e36.svg]]
> > [!step] Electrons
> > A base removes an α-H from acetyl CoA; the electrons form C=C and push the C=O π electrons onto oxygen, giving the thioester enolate.
>
> *3D:* [[07 Molecules/acetoacetyl ACP (truncated model - S-methyl thioester)|acetoacetyl–S–enzyme (model)]] · [[07 Molecules/acyl CoA thioester (truncated)|acetyl CoA (model)]] · [[07 Molecules/ethanoate (acetate) ion|base B: (model ethanoate)]]
>
>
> ### Step 2: Aldol-like addition to the ketone C=O
> ![[mech-ch27-hmg-coa-synthase-s2-e0faea1f46.svg]]
> > [!step] Electrons
> > The enolate carbon attacks the ketone carbonyl carbon of the enzyme-bound acetoacetyl group; the C=O π electrons move to O, which is protonated by H–A. A new C–C bond and a tertiary alcohol (C3) form.
>
> *3D:* [[07 Molecules/ethanoic (acetic) acid|H–A (model ethanoic acid)]] · [[07 Molecules/thioester enolate of acetyl CoA|thioester enolate of acetyl CoA]] · [[07 Molecules/acetoacetyl ACP (truncated model - S-methyl thioester)|acetoacetyl–S–enzyme (model)]]
>
>
> ### Step 3: Water adds to the enzyme thioester
> ![[mech-ch27-hmg-coa-synthase-s3-623b1eedf4.svg]]
> > [!step] Electrons
> > Base-assisted attack of water at the Enz–S–C=O carbon; the C=O π electrons move onto O to give a tetrahedral intermediate.
>
> *3D:* [[07 Molecules/ethanoate (acetate) ion|base B: (model ethanoate)]] · [[07 Molecules/HMG–S–enzyme - CoA diester|HMG–S–enzyme / CoA diester]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 4: Collapse releases HMG-CoA and the enzyme
> ![[mech-ch27-hmg-coa-synthase-s4-037f56c70c.svg]]
> > [!step] Electrons
> > C=O reforms and the cysteine thiolate is expelled, freeing the enzyme. The new carboxylic acid is ionised at pH 7 (HMG-CoA carboxylate).
>
> *3D:* [[07 Molecules/tetrahedral intermediate (water added to Enz thioester)|tetrahedral intermediate (water added to Enz thioester)]] · [[07 Molecules/(3S)-HMG-CoA (model, acid form)|(3S)-HMG-CoA (model, acid form)]] · [[07 Molecules/coenzyme A thiolate (truncated model)|enzyme cysteine thiolate (released)]]


## Reduction of HMG-CoA to (R)-mevalonate by 2 NADPH (HMG-CoA reductase)

<div class="mx-meta"><b>biological / enzymatic, reduction, nucleophilic acyl substitution (addition–elimination)</b> · 2 NADPH, 2 H⁺ · HMG-CoA reductase, pH ≈ 7 · §27.5 (Figure 27.8, step 3)</div>
<div class="mx-eq">HMG-CoA + 2 NADPH + 2 H⁺ → (R)-mevalonate + 2 NADP⁺ + HSCoA</div>

Hydride from NADPH adds to the thioester C=O (nucleophilic acyl substitution: addition then loss of CoAS⁻) to give mevaldehyde; a second hydride adds to the aldehyde (nucleophilic addition) to give the primary alcohol of mevalonate.

> [!why] Key points
> Truncated model: NADPH = 1-methyl-1,4-dihydropyridine-3-carboxamide; SCoA = S-ethyl; H–A/B: = ethanoic acid/ethanoate.
> The N lone pair pushes the hydride out and the ring becomes an aromatic pyridinium ion (NADP⁺) – the driving force.
> This is the rate-limiting enzyme of cholesterol biosynthesis and the target of statin drugs.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch27-hmg-coa-reductase"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: First hydride transfer to the thioester C=O
> ![[mech-ch27-hmg-coa-reductase-s1-069fab60ee.svg]]
> > [!step] Electrons
> > The ring N lone pair pushes electrons through the dihydropyridine ring so that C4–H leaves as hydride, which adds to the thioester carbonyl carbon; the C=O oxygen is protonated by H–A. NADPH becomes aromatic NADP⁺.
>
> *3D:* [[07 Molecules/HMG-CoA (truncated - CoA = ethyl)|HMG-CoA (model)]] · [[07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)|NADPH (truncated model)]] · [[07 Molecules/ethanoic (acetic) acid|H–A (model ethanoic acid)]] · [[07 Molecules/TS - hydride in flight between NADPH C4 and C=O carbon|TS: hydride in flight between NADPH C4 and C=O carbon]]
>
>
> ### Step 2: Loss of CoAS⁻ gives mevaldehyde
> ![[mech-ch27-hmg-coa-reductase-s2-114d744710.svg]]
> > [!step] Electrons
> > A base removes the O–H proton; the oxygen electrons reform C=O and the C–S bond breaks, expelling CoA–S⁻. This is the elimination half of a nucleophilic acyl substitution, giving the aldehyde.
>
> *3D:* [[07 Molecules/ethanoate (acetate) ion|base B: (model ethanoate)]] · [[07 Molecules/hemithioacetal intermediate|hemithioacetal intermediate]]
>
>
> ### Step 3: Second hydride adds to the aldehyde
> ![[mech-ch27-hmg-coa-reductase-s3-ba185deffd.svg]]
> > [!step] Electrons
> > A second NADPH delivers hydride to the aldehyde carbonyl carbon (nucleophilic addition) and H–A protonates the alkoxide, giving the primary alcohol of (R)-mevalonate.
>
> *3D:* [[07 Molecules/ethanoic (acetic) acid|H–A (model ethanoic acid)]] · [[07 Molecules/mevaldehyde|mevaldehyde]] · [[07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)|NADPH (truncated model)]] · [[07 Molecules/ethanoate (acetate) ion|base B: (model ethanoate)]] · [[07 Molecules/(R)-mevalonate|(R)-mevalonate]] · [[07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)|NADP⁺ (truncated model)]]


## Phosphorylation of mevalonate by ATP (mevalonate kinase)

<div class="mx-meta"><b>biological / enzymatic, SN2</b> · ATP, Mg²⁺, base B: · kinase enzyme, Mg²⁺, pH ≈ 7 · §27.5</div>
<div class="mx-eq">(R)-mevalonate + ATP → mevalonate 5-phosphate + ADP</div>

The primary –OH of mevalonate attacks the terminal (γ) phosphorus of ATP in an SN2-like substitution at phosphorus, expelling ADP; loss of H⁺ gives the phosphate ester. A second ATP repeats the process to give mevalonate 5-diphosphate.

> [!why] Key points
> Truncated model: ATP is written as methyl triphosphate (the adenosine part is replaced by CH₃).
> Mg²⁺ (omitted) coordinates the phosphate oxygens, reducing their negative charge so the P is more electrophilic and ADP a better leaving group.
> The same 'nucleophile attacks terminal P of ATP' step is used for every kinase (Chapter 29).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch27-mevalonate-phosphorylation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: The –OH oxygen attacks the γ-phosphorus of ATP
> ![[mech-ch27-mevalonate-phosphorylation-s1-44ebe5e55b.svg]]
> > [!step] Electrons
> > A lone pair on the primary alcohol O bonds to the terminal phosphorus; the P–O bond to the β-phosphate breaks in the same step (SN2-like at P), expelling ADP.
>
> *3D:* [[07 Molecules/(R)-mevalonate|(R)-mevalonate]] · [[07 Molecules/ATP (truncated model - adenosine = CH3)|ATP (truncated model: methyl triphosphate)]] · [[07 Molecules/TS - trigonal-bipyramidal P (O···P···O)|TS: trigonal-bipyramidal P (O···P···O)]]
>
>
> ### Step 2: Deprotonation gives the phosphate ester
> ![[mech-ch27-mevalonate-phosphorylation-s2-29cefe84c0.svg]]
> > [!step] Electrons
> > A base removes the proton from the positively charged oxygen, giving neutral mevalonate 5-phosphate.
>
> *3D:* [[07 Molecules/protonated phosphate ester|protonated phosphate ester]] · [[07 Molecules/ethanoate (acetate) ion|base B: (model ethanoate)]] · [[07 Molecules/ethanoic (acetic) acid|B–H⁺]] · [[07 Molecules/mevalonate 5-phosphate|mevalonate 5-phosphate]]


## Phosphorylation, ionisation and decarboxylation of mevalonate 5-diphosphate to isopentenyl diphosphate

<div class="mx-meta"><b>biological / enzymatic, SN1, elimination (other)</b> · ATP, Mg²⁺ · mevalonate-5-diphosphate decarboxylase, pH ≈ 7 · §27.5</div>
<div class="mx-eq">mevalonate 5-diphosphate + ATP → isopentenyl diphosphate (IPP) + ADP + Pᵢ + CO₂</div>

The tertiary –OH is phosphorylated by ATP; the tertiary phosphate then ionises (SN1-like) to a tertiary carbocation, and the carboxylate loses CO₂ with the C–C electrons forming the C=C bond. The cation plays the electron-acceptor role that the β-C=O plays in a β-keto acid decarboxylation.

> [!why] Key points
> Truncated model: ATP = methyl triphosphate; the diphosphate (OPP) ester is shown in full.
> Ordinary carboxylic acids do not lose CO₂ – a β electron sink is needed (β-keto acid → enol; here a β-carbocation → alkene).
> In Problem 27-6 the stereochemistry shows the C–C and C–O bonds leave anti-periplanar.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch27-ipp-decarboxylation"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Phosphorylation of the tertiary –OH by ATP
> ![[mech-ch27-ipp-decarboxylation-s1-9a81deefa3.svg]]
> > [!step] Electrons
> > The tertiary alcohol O attacks the γ-phosphorus of ATP, expelling ADP (substitution at P).
>
> *3D:* [[07 Molecules/mevalonate 5-diphosphate|mevalonate 5-diphosphate]] · [[07 Molecules/ATP (truncated model - adenosine = CH3)|ATP (truncated model)]]
>
>
> ### Step 2: Deprotonation
> ![[mech-ch27-ipp-decarboxylation-s2-32d6e022bc.svg]]
> > [!step] Electrons
> > Loss of H⁺ from the oxonium oxygen gives the neutral tertiary phosphate ester.
>
> *3D:* [[07 Molecules/protonated tertiary phosphate|protonated tertiary phosphate]] · [[07 Molecules/ethanoate (acetate) ion|base B: (model ethanoate)]]
>
>
> ### Step 3: SN1-like ionisation to a tertiary carbocation
> ![[mech-ch27-ipp-decarboxylation-s3-6b6e641f4b.svg]]
> > [!step] Electrons
> > The C–O bond breaks heterolytically, phosphate (a good leaving group) departs with the bonding pair, leaving a tertiary carbocation at C3.
>
> *3D:* [[07 Molecules/3-phosphomevalonate 5-diphosphate|3-phosphomevalonate 5-diphosphate]] · [[07 Molecules/TS - C···O bond stretching (rate-limiting ionisation)|TS: C···O bond stretching (rate-limiting ionisation)]]
>
>
> ### Step 4: Decarboxylation forms the C=C bond
> ![[mech-ch27-ipp-decarboxylation-s4-b0c1a5a662.svg]]
> > [!step] Electrons
> > The carboxylate O⁻ lone pair forms C=O as the C2–C3 bond breaks; the C–C electrons move to the cationic carbon, forming the C=C of IPP and releasing CO₂.
>
> *3D:* [[07 Molecules/tertiary carbocation (64cc)|tertiary carbocation]] · [[07 Molecules/isopentenyl diphosphate|isopentenyl diphosphate (IPP)]] · [[07 Molecules/carbon dioxide|carbon dioxide]]


## Isomerisation of IPP to dimethylallyl diphosphate (IPP isomerase)

<div class="mx-meta"><b>biological / enzymatic, electrophilic addition, E1</b> · Cys–SH (acid), Glu–CO₂⁻ (base) · IPP isomerase, deep protected active-site pocket · §27.5</div>
<div class="mx-eq">isopentenyl diphosphate (IPP) ⇌ dimethylallyl diphosphate (DMAPP)</div>

A cysteine S–H protonates the terminal C=C of IPP on CH₂ (Markovnikov) to give a tertiary carbocation; a glutamate carboxylate then removes a proton from the neighbouring CH₂, forming the more substituted, trisubstituted C=C of DMAPP.

> [!why] Key points
> Truncated models: Cys–SH = CH₃SH; Glu–CO₂⁻ = ethanoate.
> Net result: the C=C moves one position along the chain (terminal → internal).
> The enzyme hides the tertiary cation in a deep pocket so that water cannot capture it.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch27-ipp-isomerase"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Protonation of the C=C (Markovnikov)
> ![[mech-ch27-ipp-isomerase-s1-da66a871c3.svg]]
> > [!step] Electrons
> > The C=C π electrons bond to the H of Cys–SH, adding H to the terminal CH₂ so that the positive charge ends up on the tertiary carbon; the S–H electrons stay on sulfur.
>
> *3D:* [[07 Molecules/isopentenyl diphosphate|isopentenyl diphosphate (IPP)]] · [[07 Molecules/synthase–SH (model CH3SH)|cysteine S–H (model CH₃SH)]] · [[07 Molecules/TS - proton transfer S···H···C|TS: proton transfer S···H···C]]
>
>
> ### Step 2: Glutamate removes a proton to give DMAPP
> ![[mech-ch27-ipp-isomerase-s2-5125519db7.svg]]
> > [!step] Electrons
> > The carboxylate removes an H from the CH₂ next to the cation (E1-like step); the C–H electrons form the new trisubstituted C=C of dimethylallyl diphosphate.
>
> *3D:* [[07 Molecules/tertiary carbocation (4fed)|tertiary carbocation]] · [[07 Molecules/coenzyme A thiolate (truncated model)|cysteine thiolate]] · [[07 Molecules/ethanoate (acetate) ion|glutamate carboxylate (model ethanoate)]] · [[07 Molecules/ethanoic (acetic) acid|glutamic acid side chain (protonated)]] · [[07 Molecules/dimethylallyl diphosphate|dimethylallyl diphosphate (DMAPP)]]


## Coupling of DMAPP and IPP to geranyl diphosphate (farnesyl diphosphate synthase)

<div class="mx-meta"><b>biological / enzymatic, SN1, electrophilic addition</b> · IPP, Mg²⁺, base B: · farnesyl diphosphate synthase, Mg²⁺ · §27.5 (Figure 27.10)</div>
<div class="mx-eq">DMAPP + IPP → geranyl diphosphate (GPP) + PPᵢ</div>

Mg²⁺-assisted, SN1-like loss of diphosphate from DMAPP gives a resonance-stabilised allylic cation. The C=C of IPP acts as the nucleophile, bonding to C1 of the cation to give a tertiary carbocation, which loses H⁺ to form the new E C=C of GPP.

> [!why] Key points
> Head-to-tail (1'-4) coupling: C1 of DMAPP bonds to C4 (the =CH₂) of IPP.
> Repeating the same steps with GPP + IPP gives farnesyl diphosphate (C15), and again geranylgeranyl diphosphate (C20).
> Mg²⁺ (omitted from the drawings) binds the diphosphate, making it a better leaving group.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch27-gpp-synthase"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: SN1-like loss of diphosphate from DMAPP
> ![[mech-ch27-gpp-synthase-s1-759d992a88.svg]]
> > [!step] Electrons
> > Assisted by Mg²⁺, the C1–O bond breaks and diphosphate (PPᵢ) leaves with the bonding pair, giving an allylic carbocation stabilised by resonance with the C=C.
>
> *3D:* [[07 Molecules/dimethylallyl diphosphate|dimethylallyl diphosphate (DMAPP)]] · [[07 Molecules/TS - C1···OPP bond stretching (e8f9)|TS: C1···OPP bond stretching]]
>
>
> ### Step 2: The C=C of IPP attacks the allylic cation
> ![[mech-ch27-gpp-synthase-s2-2de73ee95d.svg]]
> > [!step] Electrons
> > The π electrons of the IPP terminal alkene bond to C1 of the allylic cation (IPP is the nucleophile); the positive charge moves to the tertiary carbon of the former IPP unit (Markovnikov).
>
> *3D:* [[07 Molecules/dimethylallyl cation|dimethylallyl cation (allylic, resonance-stabilised)]] · [[07 Molecules/isopentenyl diphosphate|isopentenyl diphosphate (IPP)]]
>
>
> ### Step 3: Loss of H⁺ forms the new E double bond
> ![[mech-ch27-gpp-synthase-s3-cac8bce907.svg]]
> > [!step] Electrons
> > A base removes a proton from the CH₂ next to the cation (the pro-R H in the enzyme); the C–H electrons form the trisubstituted E C=C of geranyl diphosphate.
>
> *3D:* [[07 Molecules/3° carbocation|tertiary carbocation]] · [[07 Molecules/ethanoate (acetate) ion|base B: (model ethanoate)]] · [[07 Molecules/ethanoic (acetic) acid|B–H⁺]] · [[07 Molecules/geranyl diphosphate (GPP)|geranyl diphosphate (GPP)]]


## Biosynthesis of limonene from geranyl diphosphate (via linalyl diphosphate)

<div class="mx-meta"><b>biological / enzymatic, SN1, electrophilic addition</b> · Mg²⁺, base B: · limonene synthase (a monoterpene cyclase), Mg²⁺ · §27.5 (Figure 27.11)</div>
<div class="mx-eq">geranyl diphosphate → limonene + PPᵢ + H⁺</div>

GPP ionises to an allylic cation that recombines with diphosphate at C3 to give linalyl diphosphate (LPP), turning C2=C3 into a single bond so the chain can rotate. LPP ionises again; the terminal C6=C7 double bond adds to C1 to close the six-membered ring, giving the tertiary α-terpinyl cation, which loses H⁺ to give limonene.

> [!why] Key points
> Why go via LPP? The E C2=C3 bond of GPP holds C1 too far from C6 to cyclise; in LPP the C2–C3 bond is single, so it can rotate and the new C2=C3 forms with Z geometry in the ring.
> The α-terpinyl cation is a branch point: loss of H⁺ → limonene; capture by water → α-terpineol (Worked Example 27.1); further cyclisation → pinenes, bornyl cation (camphor, borneol).
> E/Z labels are not shown in the SMILES drawings.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch27-limonene"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: Ionisation of GPP to an allylic cation
> ![[mech-ch27-limonene-s1-ac4010796b.svg]]
> > [!step] Electrons
> > SN1-like loss of diphosphate (Mg²⁺-assisted) gives the geranyl allylic cation, with positive charge shared between C1 and C3.
>
> *3D:* [[07 Molecules/geranyl diphosphate (GPP)|geranyl diphosphate (GPP)]] · [[07 Molecules/TS - C1···OPP bond stretching (aaee)|TS: C1···OPP bond stretching]]
>
>
> ### Step 2: Recombination at C3 gives linalyl diphosphate
> ![[mech-ch27-limonene-s2-a10b03ff26.svg]]
> > [!step] Electrons
> > Drawing the cation in its other resonance form, diphosphate re-bonds at C3 (the tertiary end). The C2=C3 double bond has moved to C1=C2, so the C2–C3 single bond can now rotate.
>
> *3D:* [[07 Molecules/geranyl cation|geranyl (allylic) cation]] · [[07 Molecules/diphosphate ion (PPi)|diphosphate ion (PPᵢ)]]
>
>
> ### Step 3: LPP ionises again (now in a cyclisable conformation)
> ![[mech-ch27-limonene-s3-bf72d45c90.svg]]
> > [!step] Electrons
> > After rotation about C2–C3, loss of diphosphate gives the allylic cation with C1 close to the C6=C7 double bond (the future ring has Z geometry).
>
> *3D:* [[07 Molecules/linalyl diphosphate|linalyl diphosphate (LPP)]]
>
>
> ### Step 4: Cyclisation: C6=C7 adds to C1
> ![[mech-ch27-limonene-s4-238eced7f3.svg]]
> > [!step] Electrons
> > The π electrons of C6=C7 bond to C1 of the allylic cation (intramolecular electrophilic addition), closing the six-membered ring; the C1=C2 electrons shift to C2=C3 and the positive charge appears on tertiary C7: the α-terpinyl cation.
>
> *3D:* [[07 Molecules/linalyl cation|linalyl (allylic) cation]]
>
>
> ### Step 5: Loss of H⁺ gives limonene
> ![[mech-ch27-limonene-s5-b19f541455.svg]]
> > [!step] Electrons
> > A base removes H⁺ from a methyl group next to the cation; the C–H electrons form the exocyclic (isopropenyl) C=C of limonene.
>
> *3D:* [[07 Molecules/α-terpinyl cation (isomeric carbocation)|α-terpinyl cation]] · [[07 Molecules/ethanoate (acetate) ion|base B: (model ethanoate)]] · [[07 Molecules/ethanoic (acetic) acid|B–H⁺]] · [[07 Molecules/limonene, 1-methyl-4-(prop-1-en-2-yl)cyclohexene|limonene]]


## Biosynthesis of α-terpineol from linalyl diphosphate (Worked Example 27.1)

<div class="mx-meta"><b>biological / enzymatic, SN1, electrophilic addition</b> · H₂O, Mg²⁺ · monoterpene cyclase, Mg²⁺ · §27.5 (Worked Example 27.1)</div>
<div class="mx-eq">linalyl diphosphate + H₂O → α-terpineol + PPᵢ + H⁺</div>

As for limonene, GPP isomerises to LPP, which ionises and cyclises to the α-terpinyl cation. Instead of losing H⁺, the cation is captured by water; loss of H⁺ from the oxonium ion gives the tertiary alcohol α-terpineol.

> [!why] Key points
> Strategy (book): draw the precursor in a conformation that looks like the target, then do a cationic cyclisation using the appropriate C=C to displace OPP; an –OH in the target means the last cation was captured by water.
> The GPP → LPP isomerisation is identical to the first two steps of ch27-limonene.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch27-alpha-terpineol"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Ionisation of linalyl diphosphate
> ![[mech-ch27-alpha-terpineol-s1-36c7a368cc.svg]]
> > [!step] Electrons
> > Diphosphate leaves (SN1-like, Mg²⁺-assisted) to give an allylic cation.
>
> *3D:* [[07 Molecules/linalyl diphosphate|linalyl diphosphate (LPP)]] · [[07 Molecules/TS - C3···OPP bond stretching|TS: C3···OPP bond stretching]]
>
>
> ### Step 2: Cyclisation to the α-terpinyl cation
> ![[mech-ch27-alpha-terpineol-s2-833eaacb31.svg]]
> > [!step] Electrons
> > The trisubstituted C6=C7 double bond attacks C1 of the allylic cation, closing the cyclohexene ring and leaving a tertiary cation on the isopropyl carbon.
>
> *3D:* [[07 Molecules/linalyl cation|linalyl (allylic) cation]]
>
>
> ### Step 3: Water captures the cation
> ![[mech-ch27-alpha-terpineol-s3-07d8dc819b.svg]]
> > [!step] Electrons
> > A lone pair on water bonds to the tertiary carbocation, giving an oxonium ion.
>
> *3D:* [[07 Molecules/α-terpinyl cation (isomeric carbocation)|α-terpinyl cation]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 4: Loss of H⁺ gives α-terpineol
> ![[mech-ch27-alpha-terpineol-s4-76c7ddb31e.svg]]
> > [!step] Electrons
> > Water (or an enzyme base) removes a proton from the oxonium ion, giving the neutral tertiary alcohol α-terpineol.
>
> *3D:* [[07 Molecules/protonated α-terpineol|protonated alcohol (oxonium ion)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/α-terpineol|α-terpineol]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|hydronium ion]]


## Epoxidation of squalene by flavin hydroperoxide (squalene epoxidase)

<div class="mx-meta"><b>biological / enzymatic, oxidation, electrophilic addition</b> · O₂, FADH₂, NADPH · squalene epoxidase · §27.7 (Figure 27.14)</div>
<div class="mx-eq">squalene + FAD–OOH → (3S)-2,3-oxidosqualene + FAD–OH</div>

The terminal trisubstituted C=C of squalene attacks the terminal (–OH) oxygen of a flavin C4a-hydroperoxide; the weak O–O bond breaks and the flavin oxygen is protonated. The resulting β-hydroxy carbocation closes to the epoxide when a base removes the O–H proton.

> [!why] Key points
> Truncated models: squalene end = 2-methylbut-2-ene (R = CH₃); flavin hydroperoxide = 2-hydroperoxy-N-methylpropan-2-amine; acid/base = ethanoic acid/ethanoate.
> Closely analogous to epoxidation of alkenes by peroxyacids (RCO₃H) in the lab (Section 8.7) – the alkene is the nucleophile and the distal peroxide O is the electrophile.
> The flavin alcohol loses water to give FAD, which NADPH reduces back to FADH₂.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch27-squalene-epoxidation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Alkene attacks the terminal peroxide oxygen
> ![[mech-ch27-squalene-epoxidation-s1-94f1ed5e1b.svg]]
> > [!step] Electrons
> > The C=C π electrons bond to the terminal –OH oxygen of the flavin hydroperoxide, the weak O–O bond breaks and the flavin oxygen is protonated by H–A. The positive charge is left on the more substituted (tertiary) alkene carbon.
>
> *3D:* [[07 Molecules/flavin C4a-hydroperoxide (truncated model)|flavin C4a-hydroperoxide (truncated model)]] · [[07 Molecules/2-methylbut-2-ene|trisubstituted C=C of squalene (truncated model)]] · [[07 Molecules/ethanoic (acetic) acid|H–A (model ethanoic acid)]] · [[07 Molecules/TS - C···O···O (oxygen transfer)|TS: C···O···O (oxygen transfer)]]
>
>
> ### Step 2: Ring closure to the epoxide
> ![[mech-ch27-squalene-epoxidation-s2-a8ad5221f4.svg]]
> > [!step] Electrons
> > A base removes the O–H proton and the oxygen electrons bond to the neighbouring carbocation, closing the three-membered epoxide ring.
>
> *3D:* [[07 Molecules/ethanoate (acetate) ion|base B: (model ethanoate)]] · [[07 Molecules/β-hydroxy tertiary carbocation|β-hydroxy tertiary carbocation]] · [[07 Molecules/ethanoic (acetic) acid|H–A (model ethanoic acid)]] · [[07 Molecules/epoxide (2,3-oxidosqualene end, model)|epoxide (2,3-oxidosqualene end, model)]]


## Cyclisation of 2,3-oxidosqualene to lanosterol (oxidosqualene–lanosterol cyclase)

<div class="mx-meta"><b>biological / enzymatic, electrophilic addition, rearrangement</b> · Asp–CO₂H (acid), His (base) · oxidosqualene–lanosterol cyclase; substrate pre-folded in the active site · §27.7 (Figure 27.15)</div>
<div class="mx-eq">(3S)-2,3-oxidosqualene → lanosterol (four rings, four new C–C bonds in the cascade, seven chirality centres)</div>

Protonation opens the epoxide and triggers four successive intramolecular electrophilic additions of carbocations to C=C bonds (rings A, B, C and D), giving the protosteryl cation. Two 1,2-hydride shifts and two 1,2-methyl shifts then move the positive charge to C8, and loss of H⁺ from C9 gives the C8=C9 double bond of lanosterol.

> [!why] Key points
> Steroid numbering is used as map numbers (C1–C30; O = 31; mobile H = 41–43). Stereochemistry is not shown in the SMILES – the enzyme folds the chain chair–boat–chair so that each ring forms with the lanosterol configuration.
> Step 3 is anti-Markovnikov (secondary C13 cation, not tertiary C14); it may form via the tertiary cation and rearrange, with the secondary cation stabilised by a nearby aromatic ring (cation–π interaction).
> All the shifts are suprafacial 1,2-shifts between neighbouring trans-diaxial positions: H C17→C20, H C13→C17 (α face), CH₃ C14→C13 (β face), CH₃ C8→C14 (α face).
> Asp model = ethanoic acid; His model = imidazole.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch27-lanosterol"})
```

> [!steps]- Curly arrows · 9 steps
> ### Step 1: Epoxide protonation and ring-A closure
> ![[mech-ch27-lanosterol-s1-04adcb16b3.svg]]
> > [!step] Electrons
> > An aspartic acid protonates the epoxide oxygen; as the C4–O bond breaks, the 5,10 C=C attacks C4 (probably concerted). Ring A forms, C3 carries the new –OH, and a tertiary cation appears at C10.
>
> *3D:* [[07 Molecules/(3S)-2,3-oxidosqualene|(3S)-2,3-oxidosqualene]] · [[07 Molecules/ethanoic (acetic) acid|H–A (aspartic acid, model ethanoic acid)]] · [[07 Molecules/TS - concerted epoxide opening - C4···C5 bond formation|TS: concerted epoxide opening / C4···C5 bond formation]]
>
>
> ### Step 2: Ring B: C10 cation adds to the 8,9 C=C
> ![[mech-ch27-lanosterol-s2-d343b384a2.svg]]
> > [!step] Electrons
> > The 8,9 π electrons bond to C10 (Markovnikov), closing ring B and giving a bicyclic tertiary cation at C8.
>
> *3D:* [[07 Molecules/monocyclic C10 tertiary cation (ring A)|monocyclic C10 tertiary cation (ring A)]]
>
>
> ### Step 3: Ring C: anti-Markovnikov addition to the 13,14 C=C
> ![[mech-ch27-lanosterol-s3-741dffa29f.svg]]
> > [!step] Electrons
> > The 13,14 π electrons bond C14 to C8, closing six-membered ring C and leaving a secondary cation at C13 (stabilised in the enzyme by a nearby aromatic ring).
>
> *3D:* [[07 Molecules/bicyclic C8 tertiary cation (rings A, B)|bicyclic C8 tertiary cation (rings A, B)]]
>
>
> ### Step 4: Ring D: C13 adds to the 17,20 C=C (protosteryl cation)
> ![[mech-ch27-lanosterol-s4-716625ff0d.svg]]
> > [!step] Electrons
> > The 17,20 π electrons bond C17 to C13, closing five-membered ring D and putting a tertiary cation at C20 in the side chain – the protosteryl cation.
>
> *3D:* [[07 Molecules/tricyclic C13 secondary cation (rings A–C)|tricyclic C13 secondary cation (rings A–C)]]
>
>
> ### Step 5: 1,2-Hydride shift from C17 to C20
> ![[mech-ch27-lanosterol-s5-b494ff2b17.svg]]
> > [!step] Electrons
> > H on C17 moves with its bonding pair to the cationic C20 (sets R configuration at C20); the positive charge moves to C17.
>
> *3D:* [[07 Molecules/protosteryl cation (C20 cation)|protosteryl cation (C20 cation)]]
>
>
> ### Step 6: 1,2-Hydride shift from C13 to C17
> ![[mech-ch27-lanosterol-s6-9935404cba.svg]]
> > [!step] Electrons
> > H on C13 migrates (α face) to C17, re-establishing the 17β side chain; the cation is now at C13.
>
> *3D:* [[07 Molecules/C17 cation (after H shift C17→C20)|C17 cation (after H shift C17→C20)]]
>
>
> ### Step 7: 1,2-Methyl shift from C14 to C13
> ![[mech-ch27-lanosterol-s7-5023fc7ba7.svg]]
> > [!step] Electrons
> > The C18 methyl moves (β face) from C14 to C13 with its bonding pair; the cation moves to C14.
>
> *3D:* [[07 Molecules/C13 cation (after H shift C13→C17)|C13 cation (after H shift C13→C17)]]
>
>
> ### Step 8: 1,2-Methyl shift from C8 to C14
> ![[mech-ch27-lanosterol-s8-f24e40a100.svg]]
> > [!step] Electrons
> > The C30 methyl moves (α face) from C8 to C14; the cation moves to C8.
>
> *3D:* [[07 Molecules/C14 cation (after CH₃ shift C14→C13)|C14 cation (after CH₃ shift C14→C13)]]
>
>
> ### Step 9: Loss of H⁺ from C9 gives lanosterol
> ![[mech-ch27-lanosterol-s9-ad9ed69189.svg]]
> > [!step] Electrons
> > A histidine base removes the proton on C9; the C–H electrons form the C8=C9 double bond of lanosterol and the enzyme base is protonated.
>
> *3D:* [[07 Molecules/C8 cation (after CH₃ shift C8→C14)|C8 cation (after CH₃ shift C8→C14)]] · [[07 Molecules/imidazole (truncated model of enzyme histidine base)|histidine (model imidazole)]] · [[07 Molecules/lanosterol|lanosterol]] · [[07 Molecules/imidazolium (protonated histidine)|protonated histidine (imidazolium)]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
