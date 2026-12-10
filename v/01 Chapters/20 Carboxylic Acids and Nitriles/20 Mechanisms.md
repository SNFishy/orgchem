---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 20
page: "mechanisms"
mechanisms: 11
tags: ["oc/ch20", "oc/mechanisms", "mech/acid-base", "mech/alpha-substitution", "mech/biological-enzymatic", "mech/electrophilic-addition", "mech/elimination-other", "mech/hydrolysis", "mech/nucleophilic-addition", "mech/organometallic", "mech/reduction", "mech/sn2", "mech/tautomerism"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 20"]]})
```

> [!tabs]
> [[20 Source Notes|Source]] [[20 Simple Notes|Simple]] **Mechanisms** [[20 Flashcards|Flashcards]] [[20 Practice Questions|Questions]] [[20 Exam Paper|Paper]] [[20 Definitions|Defs]] [[20 Equations|Eqns]] [[19 Mechanisms|◀ 19]] [[21 Mechanisms|21 ▶]]

# 20 · Mechanisms

> [!lede]
> Every mechanism in chapter 20, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 20, strip: true})
```

> [!hero] 11 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (11)
> - [[#Dissociation of ethanoic acid in water and resonance of the carboxylate ion|Dissociation of ethanoic acid in water and resonance of the carboxylate ion]]
> - [[#Carboxylation of a Grignard reagent (phenylmagnesium bromide + CO₂)|Carboxylation of a Grignard reagent (phenylmagnesium bromide + CO₂)]]
> - [[#Carboxylation of acetyl CoA to malonyl CoA (fatty-acid biosynthesis)|Carboxylation of acetyl CoA to malonyl CoA (fatty-acid biosynthesis)]]
> - [[#SN2 reaction of cyanide ion with 1-bromopropane (nitrile synthesis)|SN2 reaction of cyanide ion with 1-bromopropane (nitrile synthesis)]]
> - [[#Dehydration of a primary amide to a nitrile with SOCl₂|Dehydration of a primary amide to a nitrile with SOCl₂]]
> - [[#Base-catalysed hydrolysis of a nitrile (propanenitrile → propanoate)|Base-catalysed hydrolysis of a nitrile (propanenitrile → propanoate)]]
> - [[#Acid-catalysed hydrolysis of a nitrile (ethanenitrile → ethanoic acid)|Acid-catalysed hydrolysis of a nitrile (ethanenitrile → ethanoic acid)]]
> - [[#Reduction of benzonitrile to benzylamine with LiAlH₄|Reduction of benzonitrile to benzylamine with LiAlH₄]]
> - [[#Grignard reagent + nitrile → ketone (benzonitrile → propiophenone)|Grignard reagent + nitrile → ketone (benzonitrile → propiophenone)]]
> - [[#Decarboxylation of 3-oxobutanoic acid via an enolate ion|Decarboxylation of 3-oxobutanoic acid via an enolate ion]]
> - [[#Ritter reaction: 1-methylcyclohexene + ethanenitrile → N-(1-methylcyclohexyl)ethanamide|Ritter reaction: 1-methylcyclohexene + ethanenitrile → N-(1-methylcyclohexyl)ethanamide]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch20-ethanoic-acid-dissociation", "name": "Dissociation of ethanoic acid in water and resonance of the carboxylate ion", "mols": [{"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic acid", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate ion", "role": "product", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "product", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}]}, {"id": "ch20-grignard-carboxylation", "name": "Carboxylation of a Grignard reagent (phenylmagnesium bromide + CO₂)", "mols": [{"sdf": "07 Molecules/sdf/c5ff872d8e.sdf", "svg": "07 Molecules/_svg/c5ff872d8e.svg", "name": "phenylmagnesium bromide", "role": "reactant", "dashed": [], "note": "07 Molecules/phenylmagnesium bromide"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide", "role": "reagent", "dashed": [], "note": "07 Molecules/carbon dioxide"}, {"sdf": "07 Molecules/sdf/2e995b372a.sdf", "svg": "07 Molecules/_svg/2e995b372a.svg", "name": "benzoate ion (as its MgBr⁺ salt)", "role": "intermediate", "dashed": [], "note": "07 Molecules/benzoate ion"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "reagent", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/aaba64840a.sdf", "svg": "07 Molecules/_svg/aaba64840a.svg", "name": "benzoic acid", "role": "product", "dashed": [], "note": "07 Molecules/benzoic acid"}]}, {"id": "ch20-acetyl-coa-carboxylation", "name": "Carboxylation of acetyl CoA to malonyl CoA (fatty-acid biosynthesis)", "mols": [{"sdf": "07 Molecules/sdf/01c09cde6f.sdf", "svg": "07 Molecules/_svg/01c09cde6f.svg", "name": "acetyl CoA (truncated model: S-methyl thioethanoate)", "role": "reactant", "dashed": [], "note": "07 Molecules/acetyl CoA (truncated model - S-methyl thioethanoate)"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "enzyme base (truncated model: carboxylate side chain)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/75aa6e0007.sdf", "svg": "07 Molecules/_svg/75aa6e0007.svg", "name": "thioester enolate (truncated model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/thioester enolate (truncated model) (75aa)"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide", "role": "reagent", "dashed": [], "note": "07 Molecules/carbon dioxide"}, {"sdf": "07 Molecules/sdf/4d46d2caf4.sdf", "svg": "07 Molecules/_svg/4d46d2caf4.svg", "name": "malonyl CoA (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/malonyl CoA (truncated model)"}]}, {"id": "ch20-cyanide-sn2", "name": "SN2 reaction of cyanide ion with 1-bromopropane (nitrile synthesis)", "mols": [{"sdf": "07 Molecules/sdf/838cefda6b.sdf", "svg": "07 Molecules/_svg/838cefda6b.svg", "name": "cyanide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/cyanide ion"}, {"sdf": "07 Molecules/sdf/aa6ec7b721.sdf", "svg": "07 Molecules/_svg/aa6ec7b721.svg", "name": "1-bromopropane", "role": "reactant", "dashed": [], "note": "07 Molecules/1-bromopropane"}, {"sdf": "07 Molecules/sdf/78d25254c9.sdf", "svg": "07 Molecules/_svg/78d25254c9.svg", "name": "SN2 transition state", "role": "transition state", "dashed": [[1, 2], [2, 3]], "note": "07 Molecules/SN2 transition state (78d2)"}, {"sdf": "07 Molecules/sdf/f83278a06d.sdf", "svg": "07 Molecules/_svg/f83278a06d.svg", "name": "butanenitrile", "role": "product", "dashed": [], "note": "07 Molecules/butanenitrile"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "product", "dashed": [], "note": "07 Molecules/bromide ion"}]}, {"id": "ch20-amide-dehydration-socl2", "name": "Dehydration of a primary amide to a nitrile with SOCl₂", "mols": [{"sdf": "07 Molecules/sdf/e63a33331c.sdf", "svg": "07 Molecules/_svg/e63a33331c.svg", "name": "propanamide", "role": "reactant", "dashed": [], "note": "07 Molecules/propanamide"}, {"sdf": "07 Molecules/sdf/51ef0f7d6a.sdf", "svg": "07 Molecules/_svg/51ef0f7d6a.svg", "name": "thionyl chloride", "role": "reagent", "dashed": [], "note": "07 Molecules/thionyl chloride"}, {"sdf": "07 Molecules/sdf/074c11ae18.sdf", "svg": "07 Molecules/_svg/074c11ae18.svg", "name": "tetrahedral sulfur adduct", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral sulfur adduct"}, {"sdf": "07 Molecules/sdf/ce6127aff2.sdf", "svg": "07 Molecules/_svg/ce6127aff2.svg", "name": "O-chlorosulfinyl iminium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/O-chlorosulfinyl iminium ion"}, {"sdf": "07 Molecules/sdf/6e858b26e5.sdf", "svg": "07 Molecules/_svg/6e858b26e5.svg", "name": "pyridine (base)", "role": "reagent", "dashed": [], "note": "07 Molecules/pyridine"}, {"sdf": "07 Molecules/sdf/5965da0125.sdf", "svg": "07 Molecules/_svg/5965da0125.svg", "name": "imino chlorosulfite", "role": "intermediate", "dashed": [], "note": "07 Molecules/imino chlorosulfite"}, {"sdf": "07 Molecules/sdf/e8aee13ed9.sdf", "svg": "07 Molecules/_svg/e8aee13ed9.svg", "name": "E2-like TS (H removal, C–O cleavage)", "role": "transition state", "dashed": [[2, 5], [3, 4]], "note": "07 Molecules/E2-like TS (H removal, C–O cleavage)"}, {"sdf": "07 Molecules/sdf/e67773e008.sdf", "svg": "07 Molecules/_svg/e67773e008.svg", "name": "propanenitrile", "role": "product", "dashed": [], "note": "07 Molecules/propanenitrile"}, {"sdf": "07 Molecules/sdf/43a75e4a55.sdf", "svg": "07 Molecules/_svg/43a75e4a55.svg", "name": "sulfur dioxide", "role": "product", "dashed": [], "note": "07 Molecules/sulfur dioxide"}, {"sdf": "07 Molecules/sdf/825a95e02d.sdf", "svg": "07 Molecules/_svg/825a95e02d.svg", "name": "chloride ion", "role": "product", "dashed": [], "note": "07 Molecules/chloride ion – conjugate base"}]}, {"id": "ch20-nitrile-base-hydrolysis", "name": "Base-catalysed hydrolysis of a nitrile (propanenitrile → propanoate)", "mols": [{"sdf": "07 Molecules/sdf/e67773e008.sdf", "svg": "07 Molecules/_svg/e67773e008.svg", "name": "propanenitrile", "role": "reactant", "dashed": [], "note": "07 Molecules/propanenitrile"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/457cc7cab7.sdf", "svg": "07 Molecules/_svg/457cc7cab7.svg", "name": "imine anion", "role": "intermediate", "dashed": [], "note": "07 Molecules/imine anion (457c)"}, {"sdf": "07 Molecules/sdf/bbc02730ee.sdf", "svg": "07 Molecules/_svg/bbc02730ee.svg", "name": "hydroxy imine (imidic acid)", "role": "intermediate", "dashed": [], "note": "07 Molecules/hydroxy imine (imidic acid)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/e63a33331c.sdf", "svg": "07 Molecules/_svg/e63a33331c.svg", "name": "amide anion / amide", "role": "intermediate", "dashed": [], "note": "07 Molecules/propanamide"}, {"sdf": "07 Molecules/sdf/abf63006bc.sdf", "svg": "07 Molecules/_svg/abf63006bc.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (abf6)"}, {"sdf": "07 Molecules/sdf/103f265704.sdf", "svg": "07 Molecules/_svg/103f265704.svg", "name": "propanoic acid", "role": "intermediate", "dashed": [], "note": "07 Molecules/propanoic acid"}, {"sdf": "07 Molecules/sdf/e5afc2c09e.sdf", "svg": "07 Molecules/_svg/e5afc2c09e.svg", "name": "amide ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/amide ion"}, {"sdf": "07 Molecules/sdf/88ba8c833b.sdf", "svg": "07 Molecules/_svg/88ba8c833b.svg", "name": "propanoate ion", "role": "product", "dashed": [], "note": "07 Molecules/propanoate ion"}, {"sdf": "07 Molecules/sdf/b51a60734d.sdf", "svg": "07 Molecules/_svg/b51a60734d.svg", "name": "ammonia", "role": "product", "dashed": [], "note": "07 Molecules/ammonia (base)"}]}, {"id": "ch20-nitrile-acid-hydrolysis", "name": "Acid-catalysed hydrolysis of a nitrile (ethanenitrile → ethanoic acid)", "mols": [{"sdf": "07 Molecules/sdf/269069f4ce.sdf", "svg": "07 Molecules/_svg/269069f4ce.svg", "name": "ethanenitrile", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanenitrile"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/981c040845.sdf", "svg": "07 Molecules/_svg/981c040845.svg", "name": "nitrilium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/nitrilium ion (981c)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/ff9a800675.sdf", "svg": "07 Molecules/_svg/ff9a800675.svg", "name": "protonated imidic acid", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated imidic acid"}, {"sdf": "07 Molecules/sdf/3bffb958d2.sdf", "svg": "07 Molecules/_svg/3bffb958d2.svg", "name": "imidic acid (hydroxy imine)", "role": "intermediate", "dashed": [], "note": "07 Molecules/imidic acid (hydroxy imine)"}, {"sdf": "07 Molecules/sdf/ac2c9548a7.sdf", "svg": "07 Molecules/_svg/ac2c9548a7.svg", "name": "protonated amide (O-protonated form)", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated amide (O-protonated form)"}, {"sdf": "07 Molecules/sdf/7dc2217bd8.sdf", "svg": "07 Molecules/_svg/7dc2217bd8.svg", "name": "ethanamide", "role": "intermediate", "dashed": [], "note": "07 Molecules/ethanamide (acetamide)"}, {"sdf": "07 Molecules/sdf/f9e1af8d56.sdf", "svg": "07 Molecules/_svg/f9e1af8d56.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (f9e1)"}, {"sdf": "07 Molecules/sdf/67fde07393.sdf", "svg": "07 Molecules/_svg/67fde07393.svg", "name": "neutral tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/neutral tetrahedral intermediate (67fd)"}, {"sdf": "07 Molecules/sdf/b51a60734d.sdf", "svg": "07 Molecules/_svg/b51a60734d.svg", "name": "ammonia", "role": "product", "dashed": [], "note": "07 Molecules/ammonia (base)"}, {"sdf": "07 Molecules/sdf/2680f847d0.sdf", "svg": "07 Molecules/_svg/2680f847d0.svg", "name": "protonated ethanoic acid", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated ethanoic acid"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic acid", "role": "product", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/df10cbaf2b.sdf", "svg": "07 Molecules/_svg/df10cbaf2b.svg", "name": "ammonium ion", "role": "product", "dashed": [], "note": "07 Molecules/ammonium ion – conjugate acid"}]}, {"id": "ch20-nitrile-lialh4-reduction", "name": "Reduction of benzonitrile to benzylamine with LiAlH₄", "mols": [{"sdf": "07 Molecules/sdf/3100da3761.sdf", "svg": "07 Molecules/_svg/3100da3761.svg", "name": "benzonitrile", "role": "reactant", "dashed": [], "note": "07 Molecules/benzonitrile"}, {"sdf": "07 Molecules/sdf/b60fe5546c.sdf", "svg": "07 Molecules/_svg/b60fe5546c.svg", "name": "tetrahydridoaluminate (from LiAlH4)", "role": "reagent", "dashed": [], "note": "07 Molecules/tetrahydridoaluminate (from LiAlH4)"}, {"sdf": "07 Molecules/sdf/d53eca6009.sdf", "svg": "07 Molecules/_svg/d53eca6009.svg", "name": "imine anion", "role": "intermediate", "dashed": [], "note": "07 Molecules/imine anion (d53e)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/d62c8648e6.sdf", "svg": "07 Molecules/_svg/d62c8648e6.svg", "name": "benzylamine (phenylmethanamine)", "role": "product", "dashed": [], "note": "07 Molecules/benzylamine (phenylmethanamine)"}]}, {"id": "ch20-nitrile-grignard-ketone", "name": "Grignard reagent + nitrile → ketone (benzonitrile → propiophenone)", "mols": [{"sdf": "07 Molecules/sdf/3100da3761.sdf", "svg": "07 Molecules/_svg/3100da3761.svg", "name": "benzonitrile", "role": "reactant", "dashed": [], "note": "07 Molecules/benzonitrile"}, {"sdf": "07 Molecules/sdf/bdcf2ae499.sdf", "svg": "07 Molecules/_svg/bdcf2ae499.svg", "name": "ethylmagnesium bromide", "role": "reagent", "dashed": [], "note": "07 Molecules/ethylmagnesium bromide (Grignard reagent)"}, {"sdf": "07 Molecules/sdf/d1cbeae6a0.sdf", "svg": "07 Molecules/_svg/d1cbeae6a0.svg", "name": "imine anion", "role": "intermediate", "dashed": [], "note": "07 Molecules/imine anion (d1cb)"}, {"sdf": "07 Molecules/sdf/66f39fa866.sdf", "svg": "07 Molecules/_svg/66f39fa866.svg", "name": "imine", "role": "intermediate", "dashed": [], "note": "07 Molecules/imine (66f3)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "reagent", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/2f2a514855.sdf", "svg": "07 Molecules/_svg/2f2a514855.svg", "name": "iminium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/iminium ion (2f2a)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/f3d731c269.sdf", "svg": "07 Molecules/_svg/f3d731c269.svg", "name": "protonated carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated carbinolamine (f3d7)"}, {"sdf": "07 Molecules/sdf/c36c6c36e5.sdf", "svg": "07 Molecules/_svg/c36c6c36e5.svg", "name": "N-protonated carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-protonated carbinolamine (c36c)"}, {"sdf": "07 Molecules/sdf/6fc5af1981.sdf", "svg": "07 Molecules/_svg/6fc5af1981.svg", "name": "protonated ketone", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated ketone (6fc5)"}, {"sdf": "07 Molecules/sdf/b51a60734d.sdf", "svg": "07 Molecules/_svg/b51a60734d.svg", "name": "ammonia", "role": "product", "dashed": [], "note": "07 Molecules/ammonia (base)"}, {"sdf": "07 Molecules/sdf/1d3bce3fd4.sdf", "svg": "07 Molecules/_svg/1d3bce3fd4.svg", "name": "propiophenone (1-phenylpropan-1-one)", "role": "product", "dashed": [], "note": "07 Molecules/propiophenone (1-phenylpropan-1-one)"}]}, {"id": "ch20-beta-keto-acid-decarboxylation", "name": "Decarboxylation of 3-oxobutanoic acid via an enolate ion", "mols": [{"sdf": "07 Molecules/sdf/0687bb903f.sdf", "svg": "07 Molecules/_svg/0687bb903f.svg", "name": "3-oxobutanoic acid (acetoacetic acid)", "role": "reactant", "dashed": [], "note": "07 Molecules/3-oxobutanoic acid (acetoacetic acid)"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/8ff28d7430.sdf", "svg": "07 Molecules/_svg/8ff28d7430.svg", "name": "3-oxobutanoate", "role": "intermediate", "dashed": [], "note": "07 Molecules/3-oxobutanoate"}, {"sdf": "07 Molecules/sdf/cc83815fdc.sdf", "svg": "07 Molecules/_svg/cc83815fdc.svg", "name": "propanone enolate", "role": "intermediate", "dashed": [], "note": "07 Molecules/propanone anion (enolate form)"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide", "role": "product", "dashed": [], "note": "07 Molecules/carbon dioxide"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/a2fe2176ee.sdf", "svg": "07 Molecules/_svg/a2fe2176ee.svg", "name": "propanone", "role": "product", "dashed": [], "note": "07 Molecules/propanone (acetone)"}]}, {"id": "ch20-ritter-reaction", "name": "Ritter reaction: 1-methylcyclohexene + ethanenitrile → N-(1-methylcyclohexyl)ethanamide", "mols": [{"sdf": "07 Molecules/sdf/97e077be4d.sdf", "svg": "07 Molecules/_svg/97e077be4d.svg", "name": "1-methylcyclohexene", "role": "reactant", "dashed": [], "note": "07 Molecules/1-methylcyclohexene"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/6633fcc937.sdf", "svg": "07 Molecules/_svg/6633fcc937.svg", "name": "1-methylcyclohexyl cation (3°)", "role": "intermediate", "dashed": [], "note": "07 Molecules/1-methylcyclohexyl cation (3°)"}, {"sdf": "07 Molecules/sdf/269069f4ce.sdf", "svg": "07 Molecules/_svg/269069f4ce.svg", "name": "ethanenitrile", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanenitrile"}, {"sdf": "07 Molecules/sdf/992804c70c.sdf", "svg": "07 Molecules/_svg/992804c70c.svg", "name": "nitrilium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/nitrilium ion (9928)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/10985e4563.sdf", "svg": "07 Molecules/_svg/10985e4563.svg", "name": "imidic acid", "role": "intermediate", "dashed": [], "note": "07 Molecules/imidic acid"}, {"sdf": "07 Molecules/sdf/3a6b5f0f36.sdf", "svg": "07 Molecules/_svg/3a6b5f0f36.svg", "name": "protonated amide (O-H form)", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated amide (O-H form)"}, {"sdf": "07 Molecules/sdf/da5cf10a85.sdf", "svg": "07 Molecules/_svg/da5cf10a85.svg", "name": "N-(1-methylcyclohexyl)ethanamide", "role": "product", "dashed": [], "note": "07 Molecules/N-(1-methylcyclohexyl)ethanamide"}]}]})
```


## Dissociation of ethanoic acid in water and resonance of the carboxylate ion

<div class="mx-meta"><b>acid–base</b> · H₂O · dilute aqueous solution, 25 °C · §20.2</div>
<div class="mx-eq">CH₃CO₂H + H₂O ⇌ CH₃CO₂⁻ + H₃O⁺ (Ka = 1.75 × 10⁻⁵, pKa 4.76)</div>

Water removes the O–H proton; the ethanoate ion formed is stabilised because its negative charge is delocalised equally over both oxygens, which is why carboxylic acids are ~10¹¹ times more acidic than alcohols.

> [!why] Key points
> Alkoxide ions (RO⁻) have the charge localised on one O – no resonance – so alcohols have pKa ≈ 16.
> Electron-withdrawing groups (F, Cl, NO₂) stabilise the carboxylate further and lower the pKa.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch20-ethanoic-acid-dissociation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Proton transfer to water
> ![[mech-ch20-ethanoic-acid-dissociation-s1-78cc3910a3.svg]]
> > [!step] Electrons
> > A lone pair on the water oxygen forms a bond to the acidic H; the O–H bonding pair stays on the carboxyl oxygen, giving ethanoate and oxonium ions. The equilibrium lies well to the left (≈0.1–1% dissociation).
>
> *3D:* [[07 Molecules/ethanoic (acetic) acid|ethanoic acid]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/ethanoate (acetate) ion|ethanoate ion]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]]
>
>
> ### Step 2: Resonance in the ethanoate ion (not a real step)
> ![[mech-ch20-ethanoic-acid-dissociation-s2-62bc4240b8.svg]]
> > [!step] Electrons
> > Moving a lone pair from O⁻ into the C–O bond and the C=O π electrons onto the other O gives an identical structure. The real ion is a hybrid: both C–O bonds 127 pm and −½ charge on each O.
>
> *3D:* [[07 Molecules/ethanoate (acetate) ion|ethanoate ion (resonance hybrid)]]


## Carboxylation of a Grignard reagent (phenylmagnesium bromide + CO₂)

<div class="mx-meta"><b>organometallic, nucleophilic addition</b> · Mg, dry ether, CO₂ (dry), H₃O⁺ · 1. Mg in dry ether; 2. bubble dry CO₂ through the solution; 3. aqueous HCl (separate step) · §20.5</div>
<div class="mx-eq">bromobenzene → PhMgBr → (CO₂) PhCO₂⁻ ⁺MgBr → (H₃O⁺) benzoic acid</div>

The nucleophilic carbon of the Grignard reagent adds to a C=O bond of carbon dioxide (a nucleophilic carbonyl addition), giving a magnesium carboxylate; acidification in a separate step gives the carboxylic acid with one more carbon than the halide.

> [!why] Key points
> Adds one carbon: RX → RCO₂H.
> Works for 1°, 2°, 3°, vinylic and aryl halides, but the molecule must not contain O–H, N–H, C=O, C≡N or NO₂ groups (they destroy or react with the Grignard reagent).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch20-grignard-carboxylation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Nucleophilic addition of the Grignard carbon to CO₂
> ![[mech-ch20-grignard-carboxylation-s1-aab7b251f8.svg]]
> > [!step] Electrons
> > The polar C–Mg bond (Cδ⁻) acts as a carbanion: its electrons form a new C–C bond to the electrophilic carbon of CO₂, and one C=O π pair moves onto oxygen.
>
> *3D:* [[07 Molecules/phenylmagnesium bromide|phenylmagnesium bromide]] · [[07 Molecules/carbon dioxide|carbon dioxide]] · [[07 Molecules/benzoate ion|benzoate ion (as its MgBr⁺ salt)]]
>
>
> ### Step 2: Protonation by aqueous acid
> ![[mech-ch20-grignard-carboxylation-s2-e5f0db4501.svg]]
> > [!step] Electrons
> > In a separate work-up step H₃O⁺ protonates the carboxylate oxygen to give the free carboxylic acid.
>
> *3D:* [[07 Molecules/benzoate ion|benzoate ion]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]] · [[07 Molecules/benzoic acid|benzoic acid]]


## Carboxylation of acetyl CoA to malonyl CoA (fatty-acid biosynthesis)

<div class="mx-meta"><b>biological / enzymatic, alpha substitution</b> · CO₂ (delivered by carboxybiotin in the enzyme), enzyme base · acetyl-CoA carboxylase, physiological pH · §20.5</div>
<div class="mx-eq">acetyl CoA + CO₂ → malonyl CoA</div>

There are no Grignard reagents in cells; instead an enzyme base removes an acidic α-H from the thioester to give a resonance-stabilised enolate (carbanion), which adds to CO₂ – the biological version of carboxylation.

> [!why] Key points
> CoA is replaced by SCH₃ in this truncated model.
> In the real enzyme the CO₂ is carried by biotin (carboxybiotin); the book shows CO₂ itself for simplicity.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch20-acetyl-coa-carboxylation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Deprotonation at the α carbon
> ![[mech-ch20-acetyl-coa-carboxylation-s1-56f283a8a1.svg]]
> > [!step] Electrons
> > An enzyme base (modelled as a carboxylate side chain) removes a proton from the CH₃ next to the thioester C=O; the C–H electrons form a C=C and the C=O π pair moves onto O, giving the enolate ion.
>
> *3D:* [[07 Molecules/acetyl CoA (truncated model - S-methyl thioethanoate)|acetyl CoA (truncated model: S-methyl thioethanoate)]] · [[07 Molecules/ethanoate (acetate) ion|enzyme base (truncated model: carboxylate side chain)]] · [[07 Molecules/thioester enolate (truncated model) (75aa)|thioester enolate (truncated model)]]
>
>
> ### Step 2: The enolate carbon attacks CO₂
> ![[mech-ch20-acetyl-coa-carboxylation-s2-80128cd64b.svg]]
> > [!step] Electrons
> > The O⁻ lone pair re-forms the C=O; the C=C π electrons (the nucleophilic α carbon) attack the carbon of CO₂, whose C=O π pair moves onto oxygen.
>
> *3D:* [[07 Molecules/thioester enolate (truncated model) (75aa)|thioester enolate (truncated model)]] · [[07 Molecules/carbon dioxide|carbon dioxide]] · [[07 Molecules/malonyl CoA (truncated model)|malonyl CoA (truncated model)]]


## SN2 reaction of cyanide ion with 1-bromopropane (nitrile synthesis)

<div class="mx-meta"><b>SN2</b> · NaCN (or KCN) · ethanol/water or DMSO, heat under reflux · §20.5</div>
<div class="mx-eq">CH₃CH₂CH₂Br + CN⁻ → CH₃CH₂CH₂CN (butanenitrile) + Br⁻</div>

Cyanide's carbon lone pair attacks the δ+ carbon from the side opposite the C–Br bond in one concerted step; the chain grows by one carbon. Only 1° and some 2° halides work – 3° halides give elimination.

> [!why] Key points
> Followed by hydrolysis (H₃O⁺, heat) this converts RX into RCO₂H with one extra carbon.
> Cyanide is also a base: with 3° halides E2 elimination wins.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch20-cyanide-sn2"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted back-side attack
> ![[mech-ch20-cyanide-sn2-s1-a50027a2c6.svg]]
> > [!step] Electrons
> > The lone pair on the cyanide carbon forms the new C–C bond while the C–Br bonding pair leaves with bromine (inversion of configuration at carbon).
>
> *3D:* [[07 Molecules/cyanide ion|cyanide ion]] · [[07 Molecules/1-bromopropane|1-bromopropane]] · [[07 Molecules/SN2 transition state (78d2)|SN2 transition state]] · [[07 Molecules/butanenitrile|butanenitrile]] · [[07 Molecules/bromide ion|bromide ion]]


## Dehydration of a primary amide to a nitrile with SOCl₂

<div class="mx-meta"><b>elimination (other)</b> · SOCl₂ (or POCl₃), base (e.g. pyridine) · warm, often with pyridine or Et₃N · §20.7</div>
<div class="mx-eq">CH₃CH₂CONH₂ + SOCl₂ → CH₃CH₂C≡N + SO₂ + 2 HCl</div>

The amide oxygen attacks sulfur, turning the oxygen into a good leaving group (–OS(O)Cl); two deprotonations of nitrogen then expel it in an E2-like step, forming the C≡N triple bond, SO₂ and Cl⁻.

> [!why] Key points
> Not limited by steric hindrance (unlike SN2 with CN⁻), so it is the more general nitrile synthesis.
> Gaseous SO₂ and HCl leaving drive the reaction.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch20-amide-dehydration-socl2"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Amide oxygen attacks sulfur
> ![[mech-ch20-amide-dehydration-socl2-s1-2751674925.svg]]
> > [!step] Electrons
> > Pushed by the N lone pair (amide resonance), the nucleophilic carbonyl oxygen attacks the electrophilic sulfur; the S=O π pair moves onto oxygen.
>
> *3D:* [[07 Molecules/propanamide|propanamide]] · [[07 Molecules/thionyl chloride|thionyl chloride]]
>
>
> ### Step 2: Loss of chloride re-forms S=O
> ![[mech-ch20-amide-dehydration-socl2-s2-927c9c4726.svg]]
> > [!step] Electrons
> > The O⁻ lone pair re-forms S=O and chloride is expelled, giving an O-chlorosulfinyl iminium ion.
>
> *3D:* [[07 Molecules/tetrahedral sulfur adduct|tetrahedral sulfur adduct]] · [[07 Molecules/O-chlorosulfinyl iminium ion|O-chlorosulfinyl iminium ion]]
>
>
> ### Step 3: First deprotonation of nitrogen
> ![[mech-ch20-amide-dehydration-socl2-s3-e0f04c05b8.svg]]
> > [!step] Electrons
> > A base removes one N–H proton; the bonding pair stays on nitrogen, giving a neutral imino chlorosulfite.
>
> *3D:* [[07 Molecules/O-chlorosulfinyl iminium ion|iminium intermediate]] · [[07 Molecules/pyridine|pyridine (base)]] · [[07 Molecules/imino chlorosulfite|imino chlorosulfite]]
>
>
> ### Step 4: E2-like elimination forms C≡N
> ![[mech-ch20-amide-dehydration-socl2-s4-54e2605e53.svg]]
> > [!step] Electrons
> > The base removes the second N–H proton; those electrons form the second π bond of C≡N while the C–O bond breaks. The leaving group fragments: O forms a second S=O and Cl⁻ leaves, so SO₂ is released.
>
> *3D:* [[07 Molecules/imino chlorosulfite|imino chlorosulfite]] · [[07 Molecules/pyridine|pyridine (base)]] · [[07 Molecules/E2-like TS (H removal, C–O cleavage)|E2-like TS (H removal, C–O cleavage)]] · [[07 Molecules/propanenitrile|propanenitrile]] · [[07 Molecules/sulfur dioxide|sulfur dioxide]] · [[07 Molecules/chloride ion – conjugate base|chloride ion]]


## Base-catalysed hydrolysis of a nitrile (propanenitrile → propanoate)

<div class="mx-meta"><b>hydrolysis, nucleophilic addition, tautomerism</b> · NaOH(aq), then H₃O⁺ · heat under reflux with aqueous NaOH; acidify in a separate step · §20.7</div>
<div class="mx-eq">CH₃CH₂C≡N + OH⁻ + H₂O → CH₃CH₂CO₂⁻ + NH₃ (then H₃O⁺ → CH₃CH₂CO₂H)</div>

Hydroxide adds to the electrophilic nitrile carbon to give an imine anion; protonation and tautomerisation give an amide, which is hydrolysed further by addition of OH⁻ and loss of NH₂⁻. Formation of the carboxylate drives the reaction.

> [!why] Key points
> Ammonia gas is given off (turns damp red litmus blue) – a test that a nitrile/amide is being hydrolysed in alkali.
> The acid-catalysed version (see ch20-nitrile-acid-hydrolysis) gives RCO₂H + NH₄⁺ directly.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch20-nitrile-base-hydrolysis"})
```

> [!steps]- Curly arrows · 7 steps
> ### Step 1: Nucleophilic addition of hydroxide to C≡N
> ![[mech-ch20-nitrile-base-hydrolysis-s1-667df1ead6.svg]]
> > [!step] Electrons
> > A lone pair on OH⁻ attacks the δ+ nitrile carbon; one π pair of C≡N moves onto nitrogen, giving an sp² imine anion.
>
> *3D:* [[07 Molecules/propanenitrile|propanenitrile]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]] · [[07 Molecules/imine anion (457c)|imine anion]]
>
>
> ### Step 2: Protonation of the imine anion by water
> ![[mech-ch20-nitrile-base-hydrolysis-s2-0150a5f254.svg]]
> > [!step] Electrons
> > The basic N⁻ takes a proton from water, giving a hydroxy imine (imidic acid) and regenerating OH⁻.
>
> *3D:* [[07 Molecules/hydroxy imine (imidic acid)|hydroxy imine (imidic acid)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 3: Tautomerisation (i): deprotonation of O–H
> ![[mech-ch20-nitrile-base-hydrolysis-s3-dda2f16e5c.svg]]
> > [!step] Electrons
> > Hydroxide removes the O–H proton; the electrons form C=O and the C=N π pair moves onto nitrogen (the reverse of enol → enolate chemistry), giving the amide anion.
>
> *3D:* [[07 Molecules/propanamide|amide anion / amide]]
>
>
> ### Step 4: Tautomerisation (ii): N-protonation gives the amide
> ![[mech-ch20-nitrile-base-hydrolysis-s4-65b7e7fb6d.svg]]
> > [!step] Electrons
> > Nitrogen is protonated by water to give propanamide – the overall keto/enol-like tautomerisation is complete.
>
> *3D:* [[07 Molecules/propanamide|propanamide]]
>
>
> ### Step 5: Hydroxide adds to the amide C=O
> ![[mech-ch20-nitrile-base-hydrolysis-s5-506b42ce10.svg]]
> > [!step] Electrons
> > Further hydrolysis: OH⁻ adds to the amide carbonyl carbon to give a tetrahedral alkoxide intermediate.
>
> *3D:* [[07 Molecules/propanamide|propanamide]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]] · [[07 Molecules/tetrahedral intermediate (abf6)|tetrahedral intermediate]]
>
>
> ### Step 6: Loss of NH₂⁻ (the slow, hard step)
> ![[mech-ch20-nitrile-base-hydrolysis-s6-dd4c9c3900.svg]]
> > [!step] Electrons
> > The O⁻ lone pair re-forms C=O and expels amide ion (a poor leaving group – this is why hot, concentrated base is needed).
>
> *3D:* [[07 Molecules/propanoic acid|propanoic acid]] · [[07 Molecules/amide ion|amide ion]]
>
>
> ### Step 7: Irreversible proton transfer
> ![[mech-ch20-nitrile-base-hydrolysis-s7-dce937e416.svg]]
> > [!step] Electrons
> > The very basic NH₂⁻ removes the acidic O–H proton, giving the resonance-stabilised carboxylate and ammonia; this drives the equilibrium to products. Acidification (H₃O⁺) in a separate step gives propanoic acid.
>
> *3D:* [[07 Molecules/amide ion|amide ion]] · [[07 Molecules/propanoate ion|propanoate ion]] · [[07 Molecules/ammonia (base)|ammonia]]


## Acid-catalysed hydrolysis of a nitrile (ethanenitrile → ethanoic acid)

<div class="mx-meta"><b>hydrolysis, nucleophilic addition, tautomerism</b> · H₃O⁺ (dilute HCl or H₂SO₄) · heat under reflux with dilute aqueous acid · §20.7 (Problem 20-25)</div>
<div class="mx-eq">CH₃C≡N + 2 H₂O + H⁺ → CH₃CO₂H + NH₄⁺</div>

Protonation of nitrogen makes the nitrile carbon much more electrophilic, so weakly nucleophilic water can add. Proton transfers give the imidic acid, which tautomerises to the amide; the amide is then hydrolysed (Chapter 21) to the acid and NH₄⁺.

> [!why] Key points
> Book section 20.7 shows the base mechanism; Problem 20-25 asks for this acid version.
> At A-level: CH₃CN + 2H₂O + HCl → CH₃COOH + NH₄Cl (reflux with dilute HCl).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch20-nitrile-acid-hydrolysis"})
```

> [!steps]- Curly arrows · 8 steps
> ### Step 1: Protonation of the nitrile nitrogen
> ![[mech-ch20-nitrile-acid-hydrolysis-s1-4b9776547b.svg]]
> > [!step] Electrons
> > The nitrogen lone pair takes a proton from H₃O⁺, giving a nitrilium ion with a strongly electrophilic carbon.
>
> *3D:* [[07 Molecules/ethanenitrile|ethanenitrile]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]] · [[07 Molecules/nitrilium ion (981c)|nitrilium ion]]
>
>
> ### Step 2: Water adds to the nitrilium carbon
> ![[mech-ch20-nitrile-acid-hydrolysis-s2-9acff6443c.svg]]
> > [!step] Electrons
> > A lone pair on water attacks carbon; a π pair of C≡N moves onto nitrogen.
>
> *3D:* [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/protonated imidic acid|protonated imidic acid]]
>
>
> ### Step 3: Deprotonation gives the imidic acid
> ![[mech-ch20-nitrile-acid-hydrolysis-s3-0c097d35ca.svg]]
> > [!step] Electrons
> > Water removes a proton from the oxonium oxygen, giving the neutral hydroxy imine (imidic acid).
>
> *3D:* [[07 Molecules/imidic acid (hydroxy imine)|imidic acid (hydroxy imine)]]
>
>
> ### Step 4: Tautomerisation (i): N-protonation
> ![[mech-ch20-nitrile-acid-hydrolysis-s4-a55e67c74c.svg]]
> > [!step] Electrons
> > The imine nitrogen is protonated by H₃O⁺.
>
> *3D:* [[07 Molecules/protonated amide (O-protonated form)|protonated amide (O-protonated form)]]
>
>
> ### Step 5: Tautomerisation (ii): O-deprotonation gives the amide
> ![[mech-ch20-nitrile-acid-hydrolysis-s5-35c7b1d60e.svg]]
> > [!step] Electrons
> > Water removes the O–H proton; the electrons form C=O and the C=N π pair moves onto N, giving ethanamide.
>
> *3D:* [[07 Molecules/ethanamide (acetamide)|ethanamide]]
>
>
> ### Step 6: Amide hydrolysis (i): protonation of C=O and attack of water
> ![[mech-ch20-nitrile-acid-hydrolysis-s6-53969c28fb.svg]]
> > [!step] Electrons
> > The amide oxygen is protonated (activating the carbonyl) and water adds to the carbonyl carbon, giving a tetrahedral intermediate (two events drawn together).
>
> *3D:* [[07 Molecules/tetrahedral intermediate (f9e1)|tetrahedral intermediate]]
>
>
> ### Step 7: Amide hydrolysis (ii): proton transfer to N and loss of NH₃
> ![[mech-ch20-nitrile-acid-hydrolysis-s7-8b470ecb51.svg]]
> > [!step] Electrons
> > After loss of H⁺ from the added water, nitrogen is protonated (–NH₃⁺ is a good leaving group); an O lone pair then pushes out NH₃, giving the protonated acid.
>
> *3D:* [[07 Molecules/neutral tetrahedral intermediate (67fd)|neutral tetrahedral intermediate]] · [[07 Molecules/ammonia (base)|ammonia]]
>
>
> ### Step 8: Deprotonation; ammonia is protonated
> ![[mech-ch20-nitrile-acid-hydrolysis-s8-64eb1e73fa.svg]]
> > [!step] Electrons
> > NH₃ removes the proton from the protonated acid. In acid the ammonia ends up as NH₄⁺, which makes the overall reaction irreversible.
>
> *3D:* [[07 Molecules/protonated ethanoic acid|protonated ethanoic acid]] · [[07 Molecules/ethanoic (acetic) acid|ethanoic acid]] · [[07 Molecules/ammonium ion – conjugate acid|ammonium ion]]


## Reduction of benzonitrile to benzylamine with LiAlH₄

<div class="mx-meta"><b>reduction, nucleophilic addition</b> · LiAlH₄ in dry ether, then H₂O · dry ether (or THF), then aqueous work-up · §20.7</div>
<div class="mx-eq">PhC≡N + 2 [H⁻] then H₂O → PhCH₂NH₂ (benzylamine)</div>

Hydride adds twice to the polar C≡N bond: the first addition gives an imine anion, which still has a C=N bond and accepts a second hydride to give a dianion (both stabilised by complexation to aluminium); water then protonates nitrogen twice.

> [!why] Key points
> Gives a primary amine with the same number of carbons: RC≡N → RCH₂NH₂.
> H₂ with a Ni catalyst does the same job (A-level route).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch20-nitrile-lialh4-reduction"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: First hydride addition
> ![[mech-ch20-nitrile-lialh4-reduction-s1-446e21779a.svg]]
> > [!step] Electrons
> > The Al–H bonding pair is delivered as hydride to the δ+ nitrile carbon; a π pair moves onto nitrogen, giving an imine anion (complexed to AlH₃/Li⁺).
>
> *3D:* [[07 Molecules/benzonitrile|benzonitrile]] · [[07 Molecules/tetrahydridoaluminate (from LiAlH4)|tetrahydridoaluminate (from LiAlH4)]] · [[07 Molecules/imine anion (d53e)|imine anion]]
>
>
> ### Step 2: Second hydride addition
> ![[mech-ch20-nitrile-lialh4-reduction-s2-c494e931f7.svg]]
> > [!step] Electrons
> > The remaining C=N π bond accepts a second hydride, giving a dianion; Lewis-acid complexation of N to aluminium makes this otherwise difficult second addition possible.
>
> *3D:* [[07 Molecules/imine anion (d53e)|imine anion]] · [[07 Molecules/tetrahydridoaluminate (from LiAlH4)|tetrahydridoaluminate]]
>
>
> ### Step 3: Protonation by water
> ![[mech-ch20-nitrile-lialh4-reduction-s3-8f49465f55.svg]]
> > [!step] Electrons
> > In a separate work-up step, water protonates the nitrogen twice, giving the primary amine.
>
> *3D:* [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/benzylamine (phenylmethanamine)|benzylamine (phenylmethanamine)]]


## Grignard reagent + nitrile → ketone (benzonitrile → propiophenone)

<div class="mx-meta"><b>organometallic, nucleophilic addition, hydrolysis</b> · CH₃CH₂MgBr in ether, then H₃O⁺ · 1. dry ether; 2. aqueous acid work-up · §20.7</div>
<div class="mx-eq">PhC≡N + CH₃CH₂MgBr → (H₃O⁺) PhCOCH₂CH₃ (1-phenylpropan-1-one) + NH₄⁺</div>

The Grignard carbanion adds once to the nitrile carbon, giving an imine anion that cannot react again (it is already negatively charged). Aqueous acid then protonates it to an imine, which is hydrolysed – the exact reverse of imine formation – to the ketone.

> [!why] Key points
> Only ONE addition occurs (the imine anion is too electron-rich to react with another R⁻) – unlike esters, which add two Grignards.
> The nitrile carbon becomes the ketone C=O; the R group of RMgX is the other side.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch20-nitrile-grignard-ketone"})
```

> [!steps]- Curly arrows · 7 steps
> ### Step 1: Nucleophilic addition of the Grignard reagent
> ![[mech-ch20-nitrile-grignard-ketone-s1-506852d71c.svg]]
> > [!step] Electrons
> > The C–Mg bonding pair (carbanion-like ethyl) forms a new C–C bond to the nitrile carbon; a π pair moves onto nitrogen, giving the magnesium salt of an imine anion.
>
> *3D:* [[07 Molecules/benzonitrile|benzonitrile]] · [[07 Molecules/ethylmagnesium bromide (Grignard reagent)|ethylmagnesium bromide]] · [[07 Molecules/imine anion (d1cb)|imine anion]]
>
>
> ### Step 2: Protonation gives the imine
> ![[mech-ch20-nitrile-grignard-ketone-s2-d7f4a68a2d.svg]]
> > [!step] Electrons
> > On adding aqueous acid, the imine anion is protonated to the neutral imine.
>
> *3D:* [[07 Molecules/imine (66f3)|imine]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]]
>
>
> ### Step 3: Protonation gives an iminium ion
> ![[mech-ch20-nitrile-grignard-ketone-s3-d100d6135e.svg]]
> > [!step] Electrons
> > A second protonation on nitrogen gives an iminium ion with a highly electrophilic carbon.
>
> *3D:* [[07 Molecules/iminium ion (2f2a)|iminium ion]]
>
>
> ### Step 4: Water adds to the iminium carbon
> ![[mech-ch20-nitrile-grignard-ketone-s4-4b63563c70.svg]]
> > [!step] Electrons
> > A lone pair on water attacks carbon and the C=N π pair moves onto nitrogen (reverse of the dehydration step in imine formation).
>
> *3D:* [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/protonated carbinolamine (f3d7)|protonated carbinolamine]]
>
>
> ### Step 5: Proton transfer from O to N
> ![[mech-ch20-nitrile-grignard-ketone-s5-3c3c42f605.svg]]
> > [!step] Electrons
> > A proton moves (via the solvent) from the oxonium oxygen to nitrogen, turning –NH₂ into –NH₃⁺, a good leaving group.
>
> *3D:* [[07 Molecules/N-protonated carbinolamine (c36c)|N-protonated carbinolamine]]
>
>
> ### Step 6: Loss of ammonia
> ![[mech-ch20-nitrile-grignard-ketone-s6-c484a1aa54.svg]]
> > [!step] Electrons
> > An oxygen lone pair forms C=O⁺ and expels NH₃.
>
> *3D:* [[07 Molecules/protonated ketone (6fc5)|protonated ketone]] · [[07 Molecules/ammonia (base)|ammonia]]
>
>
> ### Step 7: Deprotonation gives the ketone
> ![[mech-ch20-nitrile-grignard-ketone-s7-148a931a36.svg]]
> > [!step] Electrons
> > Water removes the proton, giving the ketone and regenerating H₃O⁺ (which converts NH₃ into NH₄⁺).
>
> *3D:* [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/propiophenone (1-phenylpropan-1-one)|propiophenone (1-phenylpropan-1-one)]]


## Decarboxylation of 3-oxobutanoic acid via an enolate ion

<div class="mx-meta"><b>elimination (other), acid–base, tautomerism</b> · NaOH(aq), then H₂O · aqueous base, warm · §20 (Problem 20-70)</div>
<div class="mx-eq">CH₃COCH₂CO₂H → CH₃COCH₃ (propanone) + CO₂</div>

Carboxylic acids with a second C=O two atoms away (β-keto acids) lose CO₂ easily: the carboxylate's C–C bond electrons can flow into the ketone to give a resonance-stabilised enolate ion, which is then protonated on carbon.

> [!why] Key points
> The key is the β-C=O: it accepts the electrons released when CO₂ leaves. Simple acids like butanoic acid do not decarboxylate.
> The same idea appears in the malonic ester and acetoacetic ester syntheses (Chapter 22) and in metabolism.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch20-beta-keto-acid-decarboxylation"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Deprotonation of the acid
> ![[mech-ch20-beta-keto-acid-decarboxylation-s1-5daf2c68f0.svg]]
> > [!step] Electrons
> > Hydroxide removes the acidic O–H proton, giving the carboxylate.
>
> *3D:* [[07 Molecules/3-oxobutanoic acid (acetoacetic acid)|3-oxobutanoic acid (acetoacetic acid)]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]]
>
>
> ### Step 2: Loss of CO₂ gives the enolate
> ![[mech-ch20-beta-keto-acid-decarboxylation-s2-c01f4d628c.svg]]
> > [!step] Electrons
> > The O⁻ lone pair forms a second C=O (CO₂); the C3–C4 bonding pair moves to form C=C and the ketone π electrons move onto oxygen – an enolate ion and CO₂ form.
>
> *3D:* [[07 Molecules/3-oxobutanoate|3-oxobutanoate]] · [[07 Molecules/propanone anion (enolate form)|propanone enolate]] · [[07 Molecules/carbon dioxide|carbon dioxide]]
>
>
> ### Step 3: Protonation of the enolate on carbon
> ![[mech-ch20-beta-keto-acid-decarboxylation-s3-2b882a7995.svg]]
> > [!step] Electrons
> > The O⁻ lone pair re-forms C=O and the C=C π electrons take a proton from water at carbon, giving propanone.
>
> *3D:* [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/propanone (acetone)|propanone]]


## Ritter reaction: 1-methylcyclohexene + ethanenitrile → N-(1-methylcyclohexyl)ethanamide

<div class="mx-meta"><b>electrophilic addition, nucleophilic addition, tautomerism</b> · CH₃CN, H₂SO₄(aq) · strong aqueous sulfuric acid · §20 (Problem 20-30)</div>
<div class="mx-eq">1-methylcyclohexene + CH₃C≡N + H₂O → CH₃CONH–C(CH₃)(CH₂)₅</div>

Acid protonates the alkene to the tertiary carbocation (Markovnikov); the nitrile nitrogen lone pair traps the cation to give a nitrilium ion, which water attacks. Proton transfers and tautomerisation give the N-alkyl amide.

> [!why] Key points
> Works best with alkenes/alcohols that give 3° carbocations.
> A neat way to put nitrogen on a tertiary carbon, where SN2 is impossible.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch20-ritter-reaction"})
```

> [!steps]- Curly arrows · 6 steps
> ### Step 1: Protonation of the alkene (Markovnikov)
> ![[mech-ch20-ritter-reaction-s1-db9d85f098.svg]]
> > [!step] Electrons
> > The C=C π electrons take H⁺ so that H adds to the CH carbon, giving the more stable tertiary carbocation.
>
> *3D:* [[07 Molecules/1-methylcyclohexene|1-methylcyclohexene]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]] · [[07 Molecules/1-methylcyclohexyl cation (3°)|1-methylcyclohexyl cation (3°)]]
>
>
> ### Step 2: Nitrile nitrogen attacks the carbocation
> ![[mech-ch20-ritter-reaction-s2-766a08765c.svg]]
> > [!step] Electrons
> > The lone pair on the nitrile nitrogen forms an N–C bond to the cation, giving a linear nitrilium ion.
>
> *3D:* [[07 Molecules/ethanenitrile|ethanenitrile]] · [[07 Molecules/nitrilium ion (9928)|nitrilium ion]]
>
>
> ### Step 3: Water adds to the nitrilium carbon
> ![[mech-ch20-ritter-reaction-s3-14abd6dc99.svg]]
> > [!step] Electrons
> > Water attacks the electrophilic nitrilium carbon; a π pair moves onto nitrogen.
>
> *3D:* [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 4: Deprotonation of oxygen
> ![[mech-ch20-ritter-reaction-s4-c9a6370430.svg]]
> > [!step] Electrons
> > Water removes a proton, giving the imidic acid (hydroxy imine).
>
> *3D:* [[07 Molecules/imidic acid|imidic acid]]
>
>
> ### Step 5: Tautomerisation (i): N-protonation
> ![[mech-ch20-ritter-reaction-s5-21ed0767df.svg]]
> > [!step] Electrons
> > The imine nitrogen of the imidic acid is protonated by H₃O⁺.
>
> *3D:* [[07 Molecules/protonated amide (O-H form)|protonated amide (O-H form)]]
>
>
> ### Step 6: Tautomerisation (ii): O-deprotonation gives the amide
> ![[mech-ch20-ritter-reaction-s6-127bec5bfb.svg]]
> > [!step] Electrons
> > Water removes the O–H proton; the electrons form C=O and the C=N π pair moves onto nitrogen. Net result: H has moved from O to N (imidic acid → amide tautomerism).
>
> *3D:* [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/N-(1-methylcyclohexyl)ethanamide|N-(1-methylcyclohexyl)ethanamide]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
