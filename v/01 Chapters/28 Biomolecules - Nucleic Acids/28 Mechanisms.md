---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 28
page: "mechanisms"
mechanisms: 14
tags: ["oc/ch28", "oc/mechanisms", "mech/acid-base", "mech/biological-enzymatic", "mech/condensation", "mech/e2", "mech/hydrolysis", "mech/nucleophilic-acyl-substitution-addition-elimination", "mech/nucleophilic-addition", "mech/oxidation", "mech/sn1", "mech/sn2", "mech/tautomerism"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 28"]]})
```

> [!tabs]
> [[28 Source Notes|Source]] [[28 Simple Notes|Simple]] **Mechanisms** [[28 Flashcards|Flashcards]] [[28 Practice Questions|Questions]] [[28 Exam Paper|Paper]] [[28 Definitions|Defs]] [[28 Equations|Eqns]] [[27 Mechanisms|◀ 27]] [[29 Mechanisms|29 ▶]]

# 28 · Mechanisms

> [!lede]
> Every mechanism in chapter 28, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 28, strip: true})
```

> [!hero] 14 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (14)
> - [[#DNA polymerase: adding a nucleotide to the 3′-OH of a growing chain|DNA polymerase: adding a nucleotide to the 3′-OH of a growing chain]]
> - [[#Attaching the first nucleoside to aminopropyl silica (ester aminolysis)|Attaching the first nucleoside to aminopropyl silica (ester aminolysis)]]
> - [[#Removal of the 5′-O-DMT protecting group by dichloroacetic acid (SN1)|Removal of the 5′-O-DMT protecting group by dichloroacetic acid (SN1)]]
> - [[#Tetrazole-catalysed coupling of a phosphoramidite with a 5′-OH|Tetrazole-catalysed coupling of a phosphoramidite with a 5′-OH]]
> - [[#Oxidation of the phosphite triester to a phosphate by iodine and water|Oxidation of the phosphite triester to a phosphate by iodine and water]]
> - [[#Removal of the β-cyanoethyl group from phosphate by aqueous ammonia (E2)|Removal of the β-cyanoethyl group from phosphate by aqueous ammonia (E2)]]
> - [[#Removal of an N-benzoyl protecting group from cytosine by ammonia|Removal of an N-benzoyl protecting group from cytosine by ammonia]]
> - [[#Cleaving the finished DNA from the silica support: ester ammonolysis|Cleaving the finished DNA from the silica support: ester ammonolysis]]
> - [[#SN2 alkylation of guanine at N7 by iodomethane|SN2 alkylation of guanine at N7 by iodomethane]]
> - [[#Oxidation of malonic semialdehyde to malonyl CoA (NAD⁺, CoASH)|Oxidation of malonic semialdehyde to malonyl CoA (NAD⁺, CoASH)]]
> - [[#Cyclisation of formylglycinamidine ribonucleotide to aminoimidazole ribonucleotide (ATP-driven)|Cyclisation of formylglycinamidine ribonucleotide to aminoimidazole ribonucleotide (ATP-driven)]]
> - [[#Hydrolytic deamination of guanine to xanthine|Hydrolytic deamination of guanine to xanthine]]
> - [[#Aspartate + carbamoyl phosphate → carbamoyl aspartate|Aspartate + carbamoyl phosphate → carbamoyl aspartate]]
> - [[#Cyclisation of carbamoyl aspartate to dihydroorotate|Cyclisation of carbamoyl aspartate to dihydroorotate]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch28-dna-polymerase-chain-extension", "name": "DNA polymerase: adding a nucleotide to the 3′-OH of a growing chain", "mols": [{"sdf": "07 Molecules/sdf/e5bc1b3e66.sdf", "svg": "07 Molecules/_svg/e5bc1b3e66.svg", "name": "3′ end of growing DNA chain (truncated model: base and rest of chain = CH₃)", "role": "reactant", "dashed": [], "note": "07 Molecules/3′ end of growing DNA chain (truncated model - base and rest of chain "}, {"sdf": "07 Molecules/sdf/44b513fac4.sdf", "svg": "07 Molecules/_svg/44b513fac4.svg", "name": "dNTP (truncated model: nucleoside = CH₃)", "role": "reagent", "dashed": [], "note": "07 Molecules/ATP (truncated model - adenosine = CH3)"}, {"sdf": "07 Molecules/sdf/f9ae1b6b8a.sdf", "svg": "07 Molecules/_svg/f9ae1b6b8a.svg", "name": "TS: trigonal-bipyramidal phosphorus (in-line attack)", "role": "transition state", "dashed": [[4, 6], [6, 11]], "note": "07 Molecules/TS - trigonal-bipyramidal phosphorus (in-line attack)"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "aspartate side chain of the polymerase (truncated model)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/c70a661b5a.sdf", "svg": "07 Molecules/_svg/c70a661b5a.svg", "name": "new 3′,5′-phosphodiester link (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/new 3′,5′-phosphodiester link (truncated model)"}, {"sdf": "07 Molecules/sdf/08330867cd.sdf", "svg": "07 Molecules/_svg/08330867cd.svg", "name": "diphosphate (pyrophosphate, PPi)", "role": "product", "dashed": [], "note": "07 Molecules/diphosphate ion (PPi)"}]}, {"id": "ch28-silica-attachment-aminolysis", "name": "Attaching the first nucleoside to aminopropyl silica (ester aminolysis)", "mols": [{"sdf": "07 Molecules/sdf/0027a72624.sdf", "svg": "07 Molecules/_svg/0027a72624.svg", "name": "3′-O-succinyl phenyl ester of the protected nucleoside (truncated: base = CH₃, 5′-CH₂ODMT = CH₃)", "role": "reactant", "dashed": [], "note": "07 Molecules/3′-O-succinyl phenyl ester of the protected nucleoside (truncated - ba"}, {"sdf": "07 Molecules/sdf/aa6cba0c93.sdf", "svg": "07 Molecules/_svg/aa6cba0c93.svg", "name": "propylamine (truncated model of aminopropyl silica)", "role": "reagent", "dashed": [], "note": "07 Molecules/propylamine (truncated model of aminopropyl silica)"}, {"sdf": "07 Molecules/sdf/a8fcaf7d73.sdf", "svg": "07 Molecules/_svg/a8fcaf7d73.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (a8fc)"}, {"sdf": "07 Molecules/sdf/06f6225055.sdf", "svg": "07 Molecules/_svg/06f6225055.svg", "name": "phenoxide ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/phenoxide ion"}, {"sdf": "07 Molecules/sdf/3da0ac035d.sdf", "svg": "07 Molecules/_svg/3da0ac035d.svg", "name": "nucleoside bound to silica through an amide (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/nucleoside bound to silica through an amide (truncated)"}, {"sdf": "07 Molecules/sdf/3db4fe6829.sdf", "svg": "07 Molecules/_svg/3db4fe6829.svg", "name": "phenol", "role": "product", "dashed": [], "note": "07 Molecules/phenol"}]}, {"id": "ch28-dmt-deprotection-sn1", "name": "Removal of the 5′-O-DMT protecting group by dichloroacetic acid (SN1)", "mols": [{"sdf": "07 Molecules/sdf/a2a57f6017.sdf", "svg": "07 Molecules/_svg/a2a57f6017.svg", "name": "5′-O-DMT nucleoside (truncated: base = CH₃, 3′-O-silica = OH)", "role": "reactant", "dashed": [], "note": "07 Molecules/5′-O-DMT nucleoside (truncated - base = CH₃, 3′-O-silica = OH)"}, {"sdf": "07 Molecules/sdf/bcae833c42.sdf", "svg": "07 Molecules/_svg/bcae833c42.svg", "name": "dichloroacetic acid", "role": "reagent", "dashed": [], "note": "07 Molecules/dichloroacetic acid"}, {"sdf": "07 Molecules/sdf/b0746ef097.sdf", "svg": "07 Molecules/_svg/b0746ef097.svg", "name": "protonated ether (oxonium ion)", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated ether (oxonium ion)"}, {"sdf": "07 Molecules/sdf/3d961a0bca.sdf", "svg": "07 Molecules/_svg/3d961a0bca.svg", "name": "TS: C–O bond stretching, positive charge building on the trityl carbon", "role": "transition state", "dashed": [[8, 10]], "note": "07 Molecules/TS - C–O bond stretching, positive charge building on the trityl carbo"}, {"sdf": "07 Molecules/sdf/25aaee68e2.sdf", "svg": "07 Molecules/_svg/25aaee68e2.svg", "name": "4,4′-dimethoxytrityl (DMT) cation", "role": "product", "dashed": [], "note": "07 Molecules/4,4′-dimethoxytrityl (DMT) cation"}, {"sdf": "07 Molecules/sdf/b7153f2e21.sdf", "svg": "07 Molecules/_svg/b7153f2e21.svg", "name": "5′-OH nucleoside, ready for coupling (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/5′-OH nucleoside, ready for coupling (truncated)"}]}, {"id": "ch28-phosphoramidite-coupling", "name": "Tetrazole-catalysed coupling of a phosphoramidite with a 5′-OH", "mols": [{"sdf": "07 Molecules/sdf/e5b0bf349e.sdf", "svg": "07 Molecules/_svg/e5b0bf349e.svg", "name": "phosphoramidite (truncated: 3′-O-nucleoside = CH₃O)", "role": "reactant", "dashed": [], "note": "07 Molecules/phosphoramidite (truncated - 3′-O-nucleoside = CH₃O)"}, {"sdf": "07 Molecules/sdf/1876fe54d9.sdf", "svg": "07 Molecules/_svg/1876fe54d9.svg", "name": "1H-tetrazole", "role": "catalyst", "dashed": [], "note": "07 Molecules/1H-tetrazole"}, {"sdf": "07 Molecules/sdf/6dc1fd0d8f.sdf", "svg": "07 Molecules/_svg/6dc1fd0d8f.svg", "name": "tetrazolide ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrazolide ion"}, {"sdf": "07 Molecules/sdf/b097dfb534.sdf", "svg": "07 Molecules/_svg/b097dfb534.svg", "name": "TS: substitution at P(III) – tetrazolide in, amine out", "role": "transition state", "dashed": [[2, 8], [2, 13]], "note": "07 Molecules/TS - substitution at P(III) – tetrazolide in, amine out"}, {"sdf": "07 Molecules/sdf/bdbcd37a46.sdf", "svg": "07 Molecules/_svg/bdbcd37a46.svg", "name": "tetrazolyl phosphite (activated intermediate)", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrazolyl phosphite (activated intermediate)"}, {"sdf": "07 Molecules/sdf/58f96292e5.sdf", "svg": "07 Molecules/_svg/58f96292e5.svg", "name": "support-bound nucleoside with free 5′-OH (truncated)", "role": "reactant", "dashed": [], "note": "07 Molecules/support-bound nucleoside with free 5′-OH (truncated)"}, {"sdf": "07 Molecules/sdf/55b24a0434.sdf", "svg": "07 Molecules/_svg/55b24a0434.svg", "name": "dinucleoside phosphite triester (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/dinucleoside phosphite triester (truncated)"}, {"sdf": "07 Molecules/sdf/2ee8f567a3.sdf", "svg": "07 Molecules/_svg/2ee8f567a3.svg", "name": "diisopropylamine", "role": "product", "dashed": [], "note": "07 Molecules/diisopropylamine"}]}, {"id": "ch28-phosphite-oxidation-iodine", "name": "Oxidation of the phosphite triester to a phosphate by iodine and water", "mols": [{"sdf": "07 Molecules/sdf/814cc22b58.sdf", "svg": "07 Molecules/_svg/814cc22b58.svg", "name": "phosphite triester (truncated: nucleosides = CH₃)", "role": "reactant", "dashed": [], "note": "07 Molecules/phosphite triester (truncated - nucleosides = CH₃)"}, {"sdf": "07 Molecules/sdf/e95267a3d7.sdf", "svg": "07 Molecules/_svg/e95267a3d7.svg", "name": "iodine", "role": "reagent", "dashed": [], "note": "07 Molecules/iodine"}, {"sdf": "07 Molecules/sdf/698c69d266.sdf", "svg": "07 Molecules/_svg/698c69d266.svg", "name": "iodophosphonium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/iodophosphonium ion"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/80bc326a7d.sdf", "svg": "07 Molecules/_svg/80bc326a7d.svg", "name": "2,6-dimethylpyridine (2,6-lutidine)", "role": "reagent", "dashed": [], "note": "07 Molecules/2,6-dimethylpyridine (2,6-lutidine)"}, {"sdf": "07 Molecules/sdf/c3175bf5fa.sdf", "svg": "07 Molecules/_svg/c3175bf5fa.svg", "name": "hydroxyphosphonium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/hydroxyphosphonium ion"}, {"sdf": "07 Molecules/sdf/4d23a0ff1a.sdf", "svg": "07 Molecules/_svg/4d23a0ff1a.svg", "name": "phosphate triester (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/phosphate triester (truncated)"}, {"sdf": "07 Molecules/sdf/03325ec85a.sdf", "svg": "07 Molecules/_svg/03325ec85a.svg", "name": "2,6-dimethylpyridinium ion", "role": "product", "dashed": [], "note": "07 Molecules/2,6-dimethylpyridinium ion"}]}, {"id": "ch28-cyanoethyl-removal-e2", "name": "Removal of the β-cyanoethyl group from phosphate by aqueous ammonia (E2)", "mols": [{"sdf": "07 Molecules/sdf/4d23a0ff1a.sdf", "svg": "07 Molecules/_svg/4d23a0ff1a.svg", "name": "β-cyanoethyl phosphate triester (truncated)", "role": "reactant", "dashed": [], "note": "07 Molecules/phosphate triester (truncated)"}, {"sdf": "07 Molecules/sdf/b51a60734d.sdf", "svg": "07 Molecules/_svg/b51a60734d.svg", "name": "ammonia", "role": "reagent", "dashed": [], "note": "07 Molecules/ammonia (base)"}, {"sdf": "07 Molecules/sdf/3b8064c4ec.sdf", "svg": "07 Molecules/_svg/3b8064c4ec.svg", "name": "E2 TS: H···N forming, C–H and C–O breaking", "role": "transition state", "dashed": [[8, 9], [9, 10], [6, 7]], "note": "07 Molecules/E2 TS - H···N forming, C–H and C–O breaking"}, {"sdf": "07 Molecules/sdf/db2badad9b.sdf", "svg": "07 Molecules/_svg/db2badad9b.svg", "name": "phosphate diester anion (DNA backbone)", "role": "product", "dashed": [], "note": "07 Molecules/phosphate diester anion (DNA backbone)"}, {"sdf": "07 Molecules/sdf/50340af30d.sdf", "svg": "07 Molecules/_svg/50340af30d.svg", "name": "acrylonitrile (propenenitrile)", "role": "product", "dashed": [], "note": "07 Molecules/acrylonitrile (propenenitrile)"}, {"sdf": "07 Molecules/sdf/df10cbaf2b.sdf", "svg": "07 Molecules/_svg/df10cbaf2b.svg", "name": "ammonium ion", "role": "product", "dashed": [], "note": "07 Molecules/ammonium ion – conjugate acid"}]}, {"id": "ch28-benzoyl-cytosine-ammonolysis", "name": "Removal of an N-benzoyl protecting group from cytosine by ammonia", "mols": [{"sdf": "07 Molecules/sdf/806fd081f0.sdf", "svg": "07 Molecules/_svg/806fd081f0.svg", "name": "N⁴-benzoyl-1-methylcytosine (truncated: sugar = CH₃)", "role": "reactant", "dashed": [], "note": "07 Molecules/N⁴-benzoyl-1-methylcytosine (truncated - sugar = CH₃)"}, {"sdf": "07 Molecules/sdf/b51a60734d.sdf", "svg": "07 Molecules/_svg/b51a60734d.svg", "name": "ammonia", "role": "reagent", "dashed": [], "note": "07 Molecules/ammonia (base)"}, {"sdf": "07 Molecules/sdf/3fd1a85397.sdf", "svg": "07 Molecules/_svg/3fd1a85397.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (3fd1)"}, {"sdf": "07 Molecules/sdf/9198594df1.sdf", "svg": "07 Molecules/_svg/9198594df1.svg", "name": "N-protonated tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-protonated tetrahedral intermediate (9198)"}, {"sdf": "07 Molecules/sdf/706a221477.sdf", "svg": "07 Molecules/_svg/706a221477.svg", "name": "cytosine residue (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/cytosine residue (truncated)"}, {"sdf": "07 Molecules/sdf/daaa473345.sdf", "svg": "07 Molecules/_svg/daaa473345.svg", "name": "benzamide", "role": "product", "dashed": [], "note": "07 Molecules/benzamide"}]}, {"id": "ch28-silica-ester-ammonolysis", "name": "Cleaving the finished DNA from the silica support: ester ammonolysis", "mols": [{"sdf": "07 Molecules/sdf/cdaaa8fc41.sdf", "svg": "07 Molecules/_svg/cdaaa8fc41.svg", "name": "3′-O-acyl link to silica (truncated: support = SiMe₃, base = CH₃)", "role": "reactant", "dashed": [], "note": "07 Molecules/3′-O-acyl link to silica (truncated - support = SiMe₃, base = CH₃)"}, {"sdf": "07 Molecules/sdf/b51a60734d.sdf", "svg": "07 Molecules/_svg/b51a60734d.svg", "name": "ammonia", "role": "reagent", "dashed": [], "note": "07 Molecules/ammonia (base)"}, {"sdf": "07 Molecules/sdf/997ad75dd2.sdf", "svg": "07 Molecules/_svg/997ad75dd2.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (997a)"}, {"sdf": "07 Molecules/sdf/ee380b77b3.sdf", "svg": "07 Molecules/_svg/ee380b77b3.svg", "name": "3′-alkoxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/3′-alkoxide"}, {"sdf": "07 Molecules/sdf/b7153f2e21.sdf", "svg": "07 Molecules/_svg/b7153f2e21.svg", "name": "DNA with free 3′-OH (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/5′-OH nucleoside, ready for coupling (truncated)"}, {"sdf": "07 Molecules/sdf/2a9fcd7595.sdf", "svg": "07 Molecules/_svg/2a9fcd7595.svg", "name": "amide left on the support (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/amide left on the support (truncated)"}]}, {"id": "ch28-guanine-n7-methylation", "name": "SN2 alkylation of guanine at N7 by iodomethane", "mols": [{"sdf": "07 Molecules/sdf/261ec1c9e5.sdf", "svg": "07 Molecules/_svg/261ec1c9e5.svg", "name": "9-methylguanine", "role": "reactant", "dashed": [], "note": "07 Molecules/9-methylguanine"}, {"sdf": "07 Molecules/sdf/13844228ea.sdf", "svg": "07 Molecules/_svg/13844228ea.svg", "name": "iodomethane", "role": "reagent", "dashed": [], "note": "07 Molecules/iodomethane"}, {"sdf": "07 Molecules/sdf/ec2cd4e138.sdf", "svg": "07 Molecules/_svg/ec2cd4e138.svg", "name": "SN2 TS: N···CH₃···I collinear", "role": "transition state", "dashed": [[3, 4], [4, 5]], "note": "07 Molecules/SN2 TS - N···CH₃···I collinear"}, {"sdf": "07 Molecules/sdf/b87e54900b.sdf", "svg": "07 Molecules/_svg/b87e54900b.svg", "name": "7,9-dimethylguaninium ion", "role": "product", "dashed": [], "note": "07 Molecules/7,9-dimethylguaninium ion"}, {"sdf": "07 Molecules/sdf/7ed00e2896.sdf", "svg": "07 Molecules/_svg/7ed00e2896.svg", "name": "iodide", "role": "product", "dashed": [], "note": "07 Molecules/iodide ion"}]}, {"id": "ch28-malonyl-coa-formation", "name": "Oxidation of malonic semialdehyde to malonyl CoA (NAD⁺, CoASH)", "mols": [{"sdf": "07 Molecules/sdf/bad6600368.sdf", "svg": "07 Molecules/_svg/bad6600368.svg", "name": "malonic semialdehyde (3-oxopropanoate)", "role": "reactant", "dashed": [], "note": "07 Molecules/malonic semialdehyde (3-oxopropanoate)"}, {"sdf": "07 Molecules/sdf/db17b9da25.sdf", "svg": "07 Molecules/_svg/db17b9da25.svg", "name": "CoA–S⁻ (truncated model)", "role": "reagent", "dashed": [], "note": "07 Molecules/CoA–S⁻ (truncated model)"}, {"sdf": "07 Molecules/sdf/1987e081a6.sdf", "svg": "07 Molecules/_svg/1987e081a6.svg", "name": "thiohemiacetal alkoxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/thiohemiacetal alkoxide"}, {"sdf": "07 Molecules/sdf/6151129c3c.sdf", "svg": "07 Molecules/_svg/6151129c3c.svg", "name": "NAD⁺ (truncated model: 1-methylnicotinamide)", "role": "reagent", "dashed": [], "note": "07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)"}, {"sdf": "07 Molecules/sdf/155b989452.sdf", "svg": "07 Molecules/_svg/155b989452.svg", "name": "TS: hydride in flight between C1 and nicotinamide C4", "role": "transition state", "dashed": [[4, 13], [13, 14]], "note": "07 Molecules/TS - hydride in flight between C1 and nicotinamide C4"}, {"sdf": "07 Molecules/sdf/10cd33f20c.sdf", "svg": "07 Molecules/_svg/10cd33f20c.svg", "name": "malonyl CoA (truncated)", "role": "product", "dashed": [], "note": "07 Molecules/malonyl CoA (truncated)"}, {"sdf": "07 Molecules/sdf/6f99667765.sdf", "svg": "07 Molecules/_svg/6f99667765.svg", "name": "NADH (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)"}]}, {"id": "ch28-aminoimidazole-ribonucleotide", "name": "Cyclisation of formylglycinamidine ribonucleotide to aminoimidazole ribonucleotide (ATP-driven)", "mols": [{"sdf": "07 Molecules/sdf/cb4a40a5a9.sdf", "svg": "07 Molecules/_svg/cb4a40a5a9.svg", "name": "formylglycinamidine ribonucleotide (truncated: ribose-5-P = CH₃)", "role": "reactant", "dashed": [], "note": "07 Molecules/formylglycinamidine ribonucleotide (truncated - ribose-5-P = CH₃)"}, {"sdf": "07 Molecules/sdf/44b513fac4.sdf", "svg": "07 Molecules/_svg/44b513fac4.svg", "name": "ATP (truncated model)", "role": "reagent", "dashed": [], "note": "07 Molecules/ATP (truncated model - adenosine = CH3)"}, {"sdf": "07 Molecules/sdf/24c977ba3b.sdf", "svg": "07 Molecules/_svg/24c977ba3b.svg", "name": "imidoyl phosphate intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/imidoyl phosphate intermediate"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "enzyme base (truncated)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/8133419fa6.sdf", "svg": "07 Molecules/_svg/8133419fa6.svg", "name": "cyclic tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/cyclic tetrahedral intermediate (8133)"}, {"sdf": "07 Molecules/sdf/3000c1e472.sdf", "svg": "07 Molecules/_svg/3000c1e472.svg", "name": "phosphate (Pi)", "role": "product", "dashed": [], "note": "07 Molecules/phosphate (Pi)"}, {"sdf": "07 Molecules/sdf/f6cde67230.sdf", "svg": "07 Molecules/_svg/f6cde67230.svg", "name": "4H-imidazol-5-imine tautomer", "role": "intermediate", "dashed": [], "note": "07 Molecules/4H-imidazol-5-imine tautomer"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "enzyme acid (truncated)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/d28aa0ad6b.sdf", "svg": "07 Molecules/_svg/d28aa0ad6b.svg", "name": "5-aminoimidazole ribonucleotide (truncated: ribose-5-P = CH₃)", "role": "product", "dashed": [], "note": "07 Molecules/5-aminoimidazole ribonucleotide (truncated - ribose-5-P = CH₃)"}]}, {"id": "ch28-guanine-deamination-xanthine", "name": "Hydrolytic deamination of guanine to xanthine", "mols": [{"sdf": "07 Molecules/sdf/366ebba1d0.sdf", "svg": "07 Molecules/_svg/366ebba1d0.svg", "name": "guanine", "role": "reactant", "dashed": [], "note": "07 Molecules/guanine"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (enzyme acid)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/92d6e1856c.sdf", "svg": "07 Molecules/_svg/92d6e1856c.svg", "name": "tetrahedral intermediate (neutral form)", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (neutral form)"}, {"sdf": "07 Molecules/sdf/b51a60734d.sdf", "svg": "07 Molecules/_svg/b51a60734d.svg", "name": "ammonia", "role": "product", "dashed": [], "note": "07 Molecules/ammonia (base)"}, {"sdf": "07 Molecules/sdf/3a8f1c161b.sdf", "svg": "07 Molecules/_svg/3a8f1c161b.svg", "name": "xanthine", "role": "product", "dashed": [], "note": "07 Molecules/xanthine"}]}, {"id": "ch28-carbamoyl-aspartate-formation", "name": "Aspartate + carbamoyl phosphate → carbamoyl aspartate", "mols": [{"sdf": "07 Molecules/sdf/79d85c029c.sdf", "svg": "07 Molecules/_svg/79d85c029c.svg", "name": "aspartate (amino group as free base)", "role": "reactant", "dashed": [], "note": "07 Molecules/aspartate (amino group as free base)"}, {"sdf": "07 Molecules/sdf/cec733beba.sdf", "svg": "07 Molecules/_svg/cec733beba.svg", "name": "carbamoyl phosphate", "role": "reagent", "dashed": [], "note": "07 Molecules/carbamoyl phosphate"}, {"sdf": "07 Molecules/sdf/ac1d968fec.sdf", "svg": "07 Molecules/_svg/ac1d968fec.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (ac1d)"}, {"sdf": "07 Molecules/sdf/3000c1e472.sdf", "svg": "07 Molecules/_svg/3000c1e472.svg", "name": "phosphate", "role": "intermediate", "dashed": [], "note": "07 Molecules/phosphate (Pi)"}, {"sdf": "07 Molecules/sdf/b6c245ce40.sdf", "svg": "07 Molecules/_svg/b6c245ce40.svg", "name": "carbamoyl aspartate", "role": "product", "dashed": [], "note": "07 Molecules/carbamoyl aspartate"}, {"sdf": "07 Molecules/sdf/d6952c5173.sdf", "svg": "07 Molecules/_svg/d6952c5173.svg", "name": "hydrogen phosphate (Pi)", "role": "product", "dashed": [], "note": "07 Molecules/hydrogen phosphate (Pi)"}]}, {"id": "ch28-dihydroorotate-cyclisation", "name": "Cyclisation of carbamoyl aspartate to dihydroorotate", "mols": [{"sdf": "07 Molecules/sdf/101eefed5e.sdf", "svg": "07 Molecules/_svg/101eefed5e.svg", "name": "carbamoyl aspartate (side-chain CO₂H protonated in the active site)", "role": "reactant", "dashed": [], "note": "07 Molecules/carbamoyl aspartate (side-chain CO₂H protonated in the active site)"}, {"sdf": "07 Molecules/sdf/01e63fd6df.sdf", "svg": "07 Molecules/_svg/01e63fd6df.svg", "name": "cyclic tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/cyclic tetrahedral intermediate (01e6)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "product", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/8d4b3df577.sdf", "svg": "07 Molecules/_svg/8d4b3df577.svg", "name": "(S)-dihydroorotate", "role": "product", "dashed": [], "note": "07 Molecules/(S)-dihydroorotate"}]}]})
```


## DNA polymerase: adding a nucleotide to the 3′-OH of a growing chain

<div class="mx-meta"><b>biological / enzymatic, SN2</b> · 2′-deoxynucleoside 5′-triphosphate (dNTP), DNA polymerase, Mg²⁺ · enzyme active site, aqueous, ~37 °C (72 °C for Taq polymerase in PCR) · §28.3</div>
<div class="mx-eq">DNA chain–3′-OH + dNTP → DNA chain–3′-O–P(O₂⁻)–O–5′-nucleoside (one longer) + diphosphate (PPi)</div>

The free 3′-hydroxyl of the growing strand attacks the α-phosphorus of the incoming nucleoside triphosphate in an SN2-like substitution at phosphorus; diphosphate is the leaving group. This is why chains grow only 5′ → 3′ and why a missing 3′-OH (a dideoxynucleotide) stops synthesis.

> [!why] Key points
> SN2 at phosphorus: in-line attack, trigonal-bipyramidal TS.
> The 5′ → 3′ direction is forced: the nucleophile is always the chain's 3′-OH and the electrophile is the incoming 5′-triphosphate.
> Hydrolysis of the released PPi by pyrophosphatase makes the overall process strongly exergonic.
> A 2′,3′-dideoxynucleotide (Sanger method, Section 28.6) has no 3′-OH, so after it is added this step cannot happen again – chain termination.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch28-dna-polymerase-chain-extension"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: 3′-OH attacks the α-phosphorus; diphosphate leaves
> ![[mech-ch28-dna-polymerase-chain-extension-s1-2de407bdbe.svg]]
> > [!step] Electrons
> > A lone pair on the 3′-oxygen of the chain end forms a bond to the α-P of the dNTP (chosen by base pairing with the template); the Pα–O bond to the β-phosphate breaks and the pair leaves with diphosphate. Mg²⁺ ions (not shown) neutralise the phosphate charges and make P more electrophilic.
>
> *3D:* [[07 Molecules/3′ end of growing DNA chain (truncated model - base and rest of chain |3′ end of growing DNA chain (truncated model: base and rest of chain = CH₃)]] · [[07 Molecules/ATP (truncated model - adenosine = CH3)|dNTP (truncated model: nucleoside = CH₃)]] · [[07 Molecules/TS - trigonal-bipyramidal phosphorus (in-line attack)|TS: trigonal-bipyramidal phosphorus (in-line attack)]]
>
>
> ### Step 2: Deprotonation gives the neutral phosphodiester link
> ![[mech-ch28-dna-polymerase-chain-extension-s2-9703295d93.svg]]
> > [!step] Electrons
> > A basic group in the enzyme (an aspartate carboxylate, modelled as ethanoate) removes the proton from the oxonium ion. The chain is now one nucleotide longer and ends in a new free 3′-OH. (In the enzyme the OH is largely deprotonated before attack, assisted by Mg²⁺.)
>
> *3D:* [[07 Molecules/ethanoate (acetate) ion|aspartate side chain of the polymerase (truncated model)]] · [[07 Molecules/new 3′,5′-phosphodiester link (truncated model)|new 3′,5′-phosphodiester link (truncated model)]] · [[07 Molecules/diphosphate ion (PPi)|diphosphate (pyrophosphate, PPi)]]


## Attaching the first nucleoside to aminopropyl silica (ester aminolysis)

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination)</b> · H₂N(CH₂)₃Si–silica · aprotic solvent, room temperature · §28.7</div>
<div class="mx-eq">nucleoside-3′-O-succinyl phenyl ester + H₂N(CH₂)₃–silica → nucleoside-3′-O-succinyl amide of silica + phenol</div>

The primary amine on the silica support attacks the activated phenyl ester carbonyl of the 3′-O-succinyl linker; phenoxide, a good leaving group, is expelled and an amide bond anchors the nucleoside to the solid support.

> [!why] Key points
> An amide is formed rather than an ester because amines are better nucleophiles than alcohols and amides are the most stable acid derivative.
> The 3′-O ester to the succinyl linker survives the whole synthesis and is only cleaved by NH₃(aq) at the end.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch28-silica-attachment-aminolysis"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Amine adds to the ester C=O
> ![[mech-ch28-silica-attachment-aminolysis-s1-9d0295e412.svg]]
> > [!step] Electrons
> > The N lone pair of the aminopropyl group attacks the electrophilic carbonyl carbon of the phenyl ester; the C=O π electrons move onto oxygen, giving a zwitterionic tetrahedral intermediate.
>
> *3D:* [[07 Molecules/3′-O-succinyl phenyl ester of the protected nucleoside (truncated - ba|3′-O-succinyl phenyl ester of the protected nucleoside (truncated: base = CH₃, 5′-CH₂ODMT = CH₃)]] · [[07 Molecules/propylamine (truncated model of aminopropyl silica)|propylamine (truncated model of aminopropyl silica)]]
>
>
> ### Step 2: C=O reforms; phenoxide leaves
> ![[mech-ch28-silica-attachment-aminolysis-s2-71158a78f1.svg]]
> > [!step] Electrons
> > The alkoxide lone pair re-forms the C=O and the C–OPh bond breaks; phenoxide (conjugate base of phenol, pKa 10) is a good leaving group.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (a8fc)|tetrahedral intermediate]]
>
>
> ### Step 3: Proton transfer
> ![[mech-ch28-silica-attachment-aminolysis-s3-f004ceba7f.svg]]
> > [!step] Electrons
> > Phenoxide removes the N–H proton, giving the neutral amide link to the support and phenol.
>
> *3D:* [[07 Molecules/phenoxide ion|phenoxide ion]] · [[07 Molecules/nucleoside bound to silica through an amide (truncated)|nucleoside bound to silica through an amide (truncated)]] · [[07 Molecules/phenol|phenol]]


## Removal of the 5′-O-DMT protecting group by dichloroacetic acid (SN1)

<div class="mx-meta"><b>SN1, acid–base</b> · Cl₂CHCO₂H (dichloroacetic acid) · CH₂Cl₂, room temperature · §28.7</div>
<div class="mx-eq">5′-O-DMT nucleoside + H⁺ → 5′-OH nucleoside + 4,4′-dimethoxytrityl cation (orange)</div>

Protonation turns the ether oxygen into a good leaving group; the C–O bond then breaks unimolecularly because the tertiary, triply benzylic dimethoxytrityl cation is exceptionally stabilised by resonance, including donation from the two para-methoxy oxygens.

> [!why] Key points
> SN1 because the carbocation is tertiary and triply benzylic, with extra +M donation from two p-OCH₃ groups.
> The acid is mild enough that the glycosidic bonds and the 3′-ester to silica survive.
> This is the answer to Problem 28-11.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch28-dmt-deprotection-sn1"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Protonation of the ether oxygen
> ![[mech-ch28-dmt-deprotection-sn1-s1-f16d6c3985.svg]]
> > [!step] Electrons
> > A lone pair on the 5′-ether oxygen takes the acidic proton of dichloroacetic acid (pKa ≈ 1.3), forming an oxonium ion with a good leaving group (a neutral alcohol).
>
> *3D:* [[07 Molecules/5′-O-DMT nucleoside (truncated - base = CH₃, 3′-O-silica = OH)|5′-O-DMT nucleoside (truncated: base = CH₃, 3′-O-silica = OH)]] · [[07 Molecules/dichloroacetic acid|dichloroacetic acid]]
>
>
> ### Step 2: Heterolysis: the DMT cation leaves (rate-determining)
> ![[mech-ch28-dmt-deprotection-sn1-s2-650ae045f1.svg]]
> > [!step] Electrons
> > The C–O bond breaks with both electrons going to oxygen, releasing the free 5′-OH and the 4,4′-dimethoxytrityl carbocation. Only the stable tertiary benzylic cation lets this SN1 step be fast under such mild acid.
>
> *3D:* [[07 Molecules/protonated ether (oxonium ion)|protonated ether (oxonium ion)]] · [[07 Molecules/TS - C–O bond stretching, positive charge building on the trityl carbo|TS: C–O bond stretching, positive charge building on the trityl carbon]]
>
>
> ### Step 3: Resonance: the para-methoxy group delocalises the positive charge (not a real step)
> ![[mech-ch28-dmt-deprotection-sn1-s3-08da7c2a2e.svg]]
> > [!step] Electrons
> > An oxygen lone pair pushes π electrons round the ring onto the cationic carbon, giving an oxonium resonance form. With three aryl rings (two bearing OCH₃) the charge is spread over many atoms; the bright orange colour of the cation is used to measure each coupling yield.
>
> *3D:* [[07 Molecules/4,4′-dimethoxytrityl (DMT) cation|4,4′-dimethoxytrityl (DMT) cation]] · [[07 Molecules/5′-OH nucleoside, ready for coupling (truncated)|5′-OH nucleoside, ready for coupling (truncated)]]


## Tetrazole-catalysed coupling of a phosphoramidite with a 5′-OH

<div class="mx-meta"><b>SN2, acid–base</b> · 3′-phosphoramidite of a 5′-O-DMT nucleoside, 1H-tetrazole · acetonitrile (polar aprotic), room temperature, anhydrous · §28.7</div>
<div class="mx-eq">R′O–P(OCH₂CH₂CN)–N(i-Pr)₂ + R″OH → R′O–P(OCH₂CH₂CN)–OR″ (a phosphite) + HN(i-Pr)₂</div>

Tetrazole (pKa ≈ 4.9) protonates the diisopropylamino nitrogen; the tetrazolide ion then displaces diisopropylamine to give a very reactive tetrazolyl phosphite, which is attacked by the free 5′-OH of the support-bound nucleoside. Tetrazole acts as both acid and nucleophilic catalyst.

> [!why] Key points
> The book states only that tetrazole catalyses the coupling; the acid/nucleophilic-catalysis pathway shown is the generally accepted one.
> Acetonitrile is aprotic so water (which would hydrolyse the phosphoramidite) must be excluded.
> The β-cyanoethyl group protects the third P–O oxygen until the final NH₃ treatment.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch28-phosphoramidite-coupling"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Tetrazole protonates the amino nitrogen
> ![[mech-ch28-phosphoramidite-coupling-s1-837049888a.svg]]
> > [!step] Electrons
> > The weakly acidic N–H of tetrazole is transferred to the P–N(i-Pr)₂ nitrogen, turning –N(i-Pr)₂ into a good leaving group (neutral diisopropylamine).
>
> *3D:* [[07 Molecules/phosphoramidite (truncated - 3′-O-nucleoside = CH₃O)|phosphoramidite (truncated: 3′-O-nucleoside = CH₃O)]] · [[07 Molecules/1H-tetrazole|1H-tetrazole]]
>
>
> ### Step 2: Tetrazolide displaces diisopropylamine at phosphorus
> ![[mech-ch28-phosphoramidite-coupling-s2-f1fdd770d4.svg]]
> > [!step] Electrons
> > A nitrogen of the tetrazolide anion attacks P(III) and the P–N bond breaks, releasing HN(i-Pr)₂. The tetrazolyl phosphite is a highly activated intermediate (tetrazolide is an excellent leaving group).
>
> *3D:* [[07 Molecules/tetrazolide ion|tetrazolide ion]] · [[07 Molecules/TS - substitution at P(III) – tetrazolide in, amine out|TS: substitution at P(III) – tetrazolide in, amine out]]
>
>
> ### Step 3: The 5′-OH attacks phosphorus; tetrazolide leaves
> ![[mech-ch28-phosphoramidite-coupling-s3-5af5751cf7.svg]]
> > [!step] Electrons
> > The free 5′-hydroxyl of the silica-bound nucleoside attacks P and displaces tetrazolide (> 99% yield per coupling).
>
> *3D:* [[07 Molecules/tetrazolyl phosphite (activated intermediate)|tetrazolyl phosphite (activated intermediate)]] · [[07 Molecules/support-bound nucleoside with free 5′-OH (truncated)|support-bound nucleoside with free 5′-OH (truncated)]]
>
>
> ### Step 4: Proton transfer regenerates tetrazole
> ![[mech-ch28-phosphoramidite-coupling-s4-9092550f97.svg]]
> > [!step] Electrons
> > Tetrazolide removes the O–H proton, giving the neutral phosphite triester P(OR)₃ and regenerating the catalyst.
>
> *3D:* [[07 Molecules/1H-tetrazole|1H-tetrazole (regenerated)]] · [[07 Molecules/dinucleoside phosphite triester (truncated)|dinucleoside phosphite triester (truncated)]] · [[07 Molecules/diisopropylamine|diisopropylamine]]


## Oxidation of the phosphite triester to a phosphate by iodine and water

<div class="mx-meta"><b>oxidation, SN2</b> · I₂, H₂O, 2,6-dimethylpyridine · aqueous tetrahydrofuran, room temperature · §28.7</div>
<div class="mx-eq">(RO)₃P + I₂ + H₂O → (RO)₃P=O + 2 HI (taken up by 2,6-dimethylpyridine)</div>

The phosphorus lone pair attacks iodine to give an iodophosphonium ion; water displaces iodide at phosphorus and loss of a proton gives the P=O of the phosphate triester. Phosphorus goes from oxidation state +3 to +5; the hindered base 2,6-dimethylpyridine mops up HI without attacking P.

> [!why] Key points
> Oxidation state of P: +3 in P(OR)₃ → +5 in O=P(OR)₃.
> 2,6-Dimethylpyridine is non-nucleophilic (methyl groups hinder N) but still basic, so it neutralises HI without side reactions.
> The deprotect–couple–oxidise cycle is then repeated for every nucleotide added.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch28-phosphite-oxidation-iodine"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: P lone pair attacks I₂
> ![[mech-ch28-phosphite-oxidation-iodine-s1-2dc11ca858.svg]]
> > [!step] Electrons
> > The nucleophilic phosphite lone pair forms a P–I bond; the I–I bond breaks heterolytically and iodide leaves.
>
> *3D:* [[07 Molecules/phosphite triester (truncated - nucleosides = CH₃)|phosphite triester (truncated: nucleosides = CH₃)]] · [[07 Molecules/iodine|iodine]]
>
>
> ### Step 2: Water displaces iodide at phosphorus (base-assisted)
> ![[mech-ch28-phosphite-oxidation-iodine-s2-a33ec8b97d.svg]]
> > [!step] Electrons
> > Water attacks the electrophilic phosphonium P and iodide is expelled; 2,6-dimethylpyridine removes a proton from the water oxygen as it bonds.
>
> *3D:* [[07 Molecules/iodophosphonium ion|iodophosphonium ion]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/2,6-dimethylpyridine (2,6-lutidine)|2,6-dimethylpyridine (2,6-lutidine)]]
>
>
> ### Step 3: Deprotonation forms P=O
> ![[mech-ch28-phosphite-oxidation-iodine-s3-d172379fc5.svg]]
> > [!step] Electrons
> > A second molecule of base removes the O–H proton; the O–H bonding pair becomes the P=O π bond, giving the neutral phosphate triester.
>
> *3D:* [[07 Molecules/hydroxyphosphonium ion|hydroxyphosphonium ion]] · [[07 Molecules/phosphate triester (truncated)|phosphate triester (truncated)]] · [[07 Molecules/2,6-dimethylpyridinium ion|2,6-dimethylpyridinium ion]]


## Removal of the β-cyanoethyl group from phosphate by aqueous ammonia (E2)

<div class="mx-meta"><b>E2</b> · NH₃(aq) · concentrated aqueous ammonia, warm · §28.7</div>
<div class="mx-eq">(RO)₂P(=O)–OCH₂CH₂CN + NH₃ → (RO)₂PO₂⁻ + CH₂=CHCN (acrylonitrile) + NH₄⁺</div>

Ammonia removes a proton from the carbon next to the nitrile (made acidic by the electron-withdrawing C≡N); the C–H electrons form a C=C and the phosphate diester anion leaves. This is a β-elimination, not attack at phosphorus, so the backbone P–O bonds are untouched.

> [!why] Key points
> The H removed is acidic because the carbanion character that develops is stabilised by the C≡N (so the TS has some E1cB character).
> This answers Problem 28-12: an elimination (E2) reaction.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch28-cyanoethyl-removal-e2"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted E2: C–H removed, C=C forms, phosphate leaves
> ![[mech-ch28-cyanoethyl-removal-e2-s1-c7389ef1d9.svg]]
> > [!step] Electrons
> > The ammonia lone pair takes the acidic H α to the nitrile; the C–H bonding pair becomes the C=C π bond; the C–O bond to phosphate breaks, and the phosphate diester anion (a weak base, very good leaving group) departs.
>
> *3D:* [[07 Molecules/phosphate triester (truncated)|β-cyanoethyl phosphate triester (truncated)]] · [[07 Molecules/ammonia (base)|ammonia]] · [[07 Molecules/E2 TS - H···N forming, C–H and C–O breaking|E2 TS: H···N forming, C–H and C–O breaking]] · [[07 Molecules/phosphate diester anion (DNA backbone)|phosphate diester anion (DNA backbone)]] · [[07 Molecules/acrylonitrile (propenenitrile)|acrylonitrile (propenenitrile)]] · [[07 Molecules/ammonium ion – conjugate acid|ammonium ion]]


## Removal of an N-benzoyl protecting group from cytosine by ammonia

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination)</b> · NH₃(aq) · concentrated aqueous ammonia, 55 °C · §28.7</div>
<div class="mx-eq">N⁴-benzoylcytosine residue + NH₃ → cytosine residue + benzamide</div>

Ammonia adds to the amide carbonyl to give a tetrahedral intermediate; after proton transfer the cytosine nitrogen becomes a neutral amine leaving group and is expelled. The same reaction removes the benzoyl group from adenine and the isobutyryl group from guanine.

> [!why] Key points
> Answers Problem 28-16, site 1 (amide).
> The N-acyl group on the base is an amide of a weakly basic aromatic amine, so it is more easily cleaved than an ordinary amide.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch28-benzoyl-cytosine-ammonolysis"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: NH₃ adds to the amide C=O
> ![[mech-ch28-benzoyl-cytosine-ammonolysis-s1-d218d20d86.svg]]
> > [!step] Electrons
> > The N lone pair of ammonia attacks the carbonyl carbon of the benzamide; the π electrons move onto O to give a zwitterionic tetrahedral intermediate.
>
> *3D:* [[07 Molecules/N⁴-benzoyl-1-methylcytosine (truncated - sugar = CH₃)|N⁴-benzoyl-1-methylcytosine (truncated: sugar = CH₃)]] · [[07 Molecules/ammonia (base)|ammonia]]
>
>
> ### Step 2: Proton transfer to the cytosine nitrogen
> ![[mech-ch28-benzoyl-cytosine-ammonolysis-s2-c521e6b2fa.svg]]
> > [!step] Electrons
> > A proton moves (via solvent water) from the new –NH₃⁺ to the cytosine N, so that cytosine can leave as a neutral amine rather than as a very basic amide anion.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (3fd1)|tetrahedral intermediate]]
>
>
> ### Step 3: C=O reforms; cytosine is expelled
> ![[mech-ch28-benzoyl-cytosine-ammonolysis-s3-7e777d098f.svg]]
> > [!step] Electrons
> > The alkoxide lone pair re-forms C=O and the C–N bond to cytosine breaks, releasing free cytosine (as its NH₂) and benzamide.
>
> *3D:* [[07 Molecules/N-protonated tetrahedral intermediate (9198)|N-protonated tetrahedral intermediate]] · [[07 Molecules/cytosine residue (truncated)|cytosine residue (truncated)]] · [[07 Molecules/benzamide|benzamide]]


## Cleaving the finished DNA from the silica support: ester ammonolysis

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination)</b> · NH₃(aq) · concentrated aqueous ammonia, room temperature · §28.7</div>
<div class="mx-eq">DNA-3′-O–C(=O)–linker–silica + NH₃ → DNA-3′-OH + H₂N–C(=O)–linker–silica</div>

Ammonia attacks the ester carbonyl that links the 3′-oxygen to the support; collapse of the tetrahedral intermediate expels the 3′-alkoxide, which is then protonated. The DNA is released with a free 3′-OH.

> [!why] Key points
> Answers Problem 28-16, site 2 (ester).
> All protecting groups (N-acyl, β-cyanoethyl) and the support link are removed in the same NH₃(aq) treatment.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch28-silica-ester-ammonolysis"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: NH₃ adds to the ester C=O
> ![[mech-ch28-silica-ester-ammonolysis-s1-f26a6b8dd6.svg]]
> > [!step] Electrons
> > Ammonia attacks the ester carbonyl carbon, giving a tetrahedral alkoxide intermediate.
>
> *3D:* [[07 Molecules/3′-O-acyl link to silica (truncated - support = SiMe₃, base = CH₃)|3′-O-acyl link to silica (truncated: support = SiMe₃, base = CH₃)]] · [[07 Molecules/ammonia (base)|ammonia]]
>
>
> ### Step 2: C=O reforms; the 3′-alkoxide leaves
> ![[mech-ch28-silica-ester-ammonolysis-s2-0fadfdebff.svg]]
> > [!step] Electrons
> > The O⁻ lone pair re-forms the C=O and the C–O bond to the sugar breaks.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (997a)|tetrahedral intermediate]]
>
>
> ### Step 3: Proton transfer gives the 3′-OH and an amide
> ![[mech-ch28-silica-ester-ammonolysis-s3-e9abaf4f87.svg]]
> > [!step] Electrons
> > The alkoxide takes the N–H proton, giving the free 3′-OH of the released DNA and a primary amide left on the support.
>
> *3D:* [[07 Molecules/3′-alkoxide|3′-alkoxide]] · [[07 Molecules/5′-OH nucleoside, ready for coupling (truncated)|DNA with free 3′-OH (truncated)]] · [[07 Molecules/amide left on the support (truncated)|amide left on the support (truncated)]]


## SN2 alkylation of guanine at N7 by iodomethane

<div class="mx-meta"><b>SN2</b> · CH₃I (or another alkylating agent, e.g. dimethyl sulfate) · neutral aqueous solution (or in the cell) · §28.2</div>
<div class="mx-eq">9-methylguanine + CH₃I → 7,9-dimethylguaninium iodide</div>

N7 of guanine is the most electron-rich, most exposed nitrogen of the purine bases (it lies in the major groove of DNA). Its lone pair attacks the methyl carbon with backside displacement of iodide in one concerted step.

> [!why] Key points
> Problem 28-15: the electrostatic potential maps show N7 of guanine more negative (redder) than N3 of adenine, so guanine is the better nucleophile.
> Alkylation of DNA bases by agents such as nitrogen mustards is how many mutagens and anticancer drugs act.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch28-guanine-n7-methylation"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: N7 lone pair displaces iodide
> ![[mech-ch28-guanine-n7-methylation-s1-aeac9750fa.svg]]
> > [!step] Electrons
> > The sp² lone pair on N7 (in the ring plane, not part of the aromatic sextet) attacks the CH₃ carbon from the side opposite iodine; the C–I bond breaks and iodide leaves.
>
> *3D:* [[07 Molecules/9-methylguanine|9-methylguanine]] · [[07 Molecules/iodomethane|iodomethane]] · [[07 Molecules/SN2 TS - N···CH₃···I collinear|SN2 TS: N···CH₃···I collinear]] · [[07 Molecules/7,9-dimethylguaninium ion|7,9-dimethylguaninium ion]] · [[07 Molecules/iodide ion|iodide]]


## Oxidation of malonic semialdehyde to malonyl CoA (NAD⁺, CoASH)

<div class="mx-meta"><b>biological / enzymatic, nucleophilic addition, oxidation</b> · CoASH, NAD⁺ · enzyme (malonate-semialdehyde dehydrogenase), pH ≈ 7 · §28 (Problem 28-17)</div>
<div class="mx-eq">⁻O₂CCH₂CHO + CoASH + NAD⁺ → ⁻O₂CCH₂COSCoA + NADH + H⁺</div>

The thiol of coenzyme A adds to the aldehyde carbonyl to give a tetrahedral thiohemiacetal alkoxide; this collapses by transferring a hydride ion to C4 of NAD⁺, giving the thioester – the reverse of an ordinary NADH reduction.

> [!why] Key points
> Overall an oxidation: the aldehyde carbon (+1) becomes a thioester carbon (+3).
> In the real enzyme the aldehyde first reacts with a cysteine thiol of the enzyme, and the resulting thioester is transferred to CoA; the chemistry of each step is the same.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch28-malonyl-coa-formation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Thiolate adds to the aldehyde C=O
> ![[mech-ch28-malonyl-coa-formation-s1-ff33d36fe6.svg]]
> > [!step] Electrons
> > The nucleophilic sulfur of CoA–S⁻ attacks the aldehyde carbon; the C=O π electrons move onto oxygen, giving a tetrahedral thiohemiacetal alkoxide.
>
> *3D:* [[07 Molecules/malonic semialdehyde (3-oxopropanoate)|malonic semialdehyde (3-oxopropanoate)]] · [[07 Molecules/CoA–S⁻ (truncated model)|CoA–S⁻ (truncated model)]]
>
>
> ### Step 2: Hydride transfer to NAD⁺ forms the thioester
> ![[mech-ch28-malonyl-coa-formation-s2-837db46445.svg]]
> > [!step] Electrons
> > The alkoxide lone pair re-forms C=O, pushing the C–H bonding pair as a hydride onto C4 of the nicotinamide ring; ring π electrons move onto the positive nitrogen, giving NADH.
>
> *3D:* [[07 Molecules/thiohemiacetal alkoxide|thiohemiacetal alkoxide]] · [[07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)|NAD⁺ (truncated model: 1-methylnicotinamide)]] · [[07 Molecules/TS - hydride in flight between C1 and nicotinamide C4|TS: hydride in flight between C1 and nicotinamide C4]] · [[07 Molecules/malonyl CoA (truncated)|malonyl CoA (truncated)]] · [[07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)|NADH (truncated model)]]


## Cyclisation of formylglycinamidine ribonucleotide to aminoimidazole ribonucleotide (ATP-driven)

<div class="mx-meta"><b>biological / enzymatic, condensation, tautomerism</b> · ATP, Mg²⁺ · enzyme (AIR synthetase), pH ≈ 7 · §28 (Problem 28-18)</div>
<div class="mx-eq">formylglycinamidine ribonucleotide + ATP → 5-aminoimidazole ribonucleotide + ADP + Pi</div>

ATP phosphorylates the formamide oxygen, turning it into a phosphate leaving group. The ribosyl N–H nitrogen of the amidine then attacks the formyl carbon intramolecularly (5-membered ring), phosphate is expelled, and two proton shifts aromatise the ring to the 5-aminoimidazole.

> [!why] Key points
> Ring atoms in the product: N1 = ribosyl NH, C2 = formyl C, N3 = formyl N, C4 = glycine CH₂, C5 = amidine C (its =NH becomes the 5-NH₂).
> ATP is used to convert a poor leaving group (O²⁻ of the amide) into a good one (phosphate) – the same trick as acyl phosphate formation (Chapter 29).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch28-aminoimidazole-ribonucleotide"})
```

> [!steps]- Curly arrows · 6 steps
> ### Step 1: Formamide oxygen is phosphorylated by ATP
> ![[mech-ch28-aminoimidazole-ribonucleotide-s1-4459774d70.svg]]
> > [!step] Electrons
> > Amide resonance makes the formyl oxygen nucleophilic: it attacks the γ-phosphorus of ATP and ADP leaves. The product is an O-phosphorylated iminium ion with a phosphate leaving group on carbon.
>
> *3D:* [[07 Molecules/formylglycinamidine ribonucleotide (truncated - ribose-5-P = CH₃)|formylglycinamidine ribonucleotide (truncated: ribose-5-P = CH₃)]] · [[07 Molecules/ATP (truncated model - adenosine = CH3)|ATP (truncated model)]]
>
>
> ### Step 2: Deprotonation gives the imidoyl phosphate
> ![[mech-ch28-aminoimidazole-ribonucleotide-s2-0637c6ff09.svg]]
> > [!step] Electrons
> > An enzyme base removes the N–H proton, giving a neutral imidoyl phosphate (an activated, acid-chloride-like carbon).
>
> *3D:* [[07 Molecules/imidoyl phosphate intermediate|imidoyl phosphate intermediate]] · [[07 Molecules/ethanoate (acetate) ion|enzyme base (truncated)]]
>
>
> ### Step 3: Ring closure: the ribosyl nitrogen attacks the imine carbon
> ![[mech-ch28-aminoimidazole-ribonucleotide-s3-3de6391382.svg]]
> > [!step] Electrons
> > The lone pair of the ribose-bearing nitrogen adds to the C=N carbon, forming a five-membered ring (favoured 5-exo-trig).
>
> *3D:* [[07 Molecules/cyclic tetrahedral intermediate (8133)|cyclic tetrahedral intermediate]]
>
>
> ### Step 4: Phosphate is expelled
> ![[mech-ch28-aminoimidazole-ribonucleotide-s4-42f53a9cdf.svg]]
> > [!step] Electrons
> > The nitrogen lone pair re-forms C=N and the C–O bond breaks, releasing inorganic phosphate (Pi).
>
> *3D:* [[07 Molecules/phosphate (Pi)|phosphate (Pi)]]
>
>
> ### Step 5: Deprotonation of N1
> ![[mech-ch28-aminoimidazole-ribonucleotide-s5-d4e3b0423b.svg]]
> > [!step] Electrons
> > Loss of the N1 proton gives a neutral 4H-imidazol-5-imine – not yet aromatic.
>
> *3D:* [[07 Molecules/4H-imidazol-5-imine tautomer|4H-imidazol-5-imine tautomer]]
>
>
> ### Step 6: Tautomerisation aromatises the ring
> ![[mech-ch28-aminoimidazole-ribonucleotide-s6-9f7eb76a76.svg]]
> > [!step] Electrons
> > A C4–H proton is removed and the C5=NH nitrogen is protonated (an imine → enamine tautomerism). The ring now has six π electrons: aromatic 5-aminoimidazole.
>
> *3D:* [[07 Molecules/ethanoic (acetic) acid|enzyme acid (truncated)]] · [[07 Molecules/5-aminoimidazole ribonucleotide (truncated - ribose-5-P = CH₃)|5-aminoimidazole ribonucleotide (truncated: ribose-5-P = CH₃)]]


## Hydrolytic deamination of guanine to xanthine

<div class="mx-meta"><b>biological / enzymatic, hydrolysis, nucleophilic addition</b> · H₂O, H⁺ (enzyme acid) · enzyme (guanine deaminase, Zn²⁺), pH ≈ 7 · §28 (Problem 28-19)</div>
<div class="mx-eq">guanine + H₂O → xanthine + NH₃</div>

C2 of guanine is an amidine carbon (bonded to three N). Protonation of N3 makes it electrophilic; water adds, proton transfers turn –NH₂ into –NH₃⁺, and NH₃ is expelled as the C=O of xanthine forms – an addition–elimination that replaces C–NH₂ by C=O.

> [!why] Key points
> This is the same addition–elimination pattern as amide or imine hydrolysis.
> Xanthine is then oxidised to uric acid by xanthine oxidase.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch28-guanine-deamination-xanthine"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: Protonation of N3
> ![[mech-ch28-guanine-deamination-xanthine-s1-547464c164.svg]]
> > [!step] Electrons
> > The basic ring nitrogen N3 is protonated, making C2 (now an amidinium carbon) strongly electrophilic.
>
> *3D:* [[07 Molecules/guanine|guanine]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (enzyme acid)]]
>
>
> ### Step 2: Water adds to C2
> ![[mech-ch28-guanine-deamination-xanthine-s2-70db0aa222.svg]]
> > [!step] Electrons
> > A water lone pair attacks C2; the C=N⁺ π electrons move onto N3, giving a tetrahedral intermediate.
>
> *3D:* [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 3: Proton transfer from O to the amino nitrogen
> ![[mech-ch28-guanine-deamination-xanthine-s3-70aefc897b.svg]]
> > [!step] Electrons
> > A proton is passed (via water/enzyme) from the oxonium oxygen to the amino group, turning –NH₂ into –NH₃⁺, a good leaving group.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (neutral form)|tetrahedral intermediate (neutral form)]]
>
>
> ### Step 4: NH₃ is expelled
> ![[mech-ch28-guanine-deamination-xanthine-s4-80707de816.svg]]
> > [!step] Electrons
> > An oxygen lone pair forms the C=O π bond and the C–N bond breaks; ammonia leaves.
>
> *3D:* [[07 Molecules/ammonia (base)|ammonia]]
>
>
> ### Step 5: Deprotonation gives xanthine
> ![[mech-ch28-guanine-deamination-xanthine-s5-d9b91dbe62.svg]]
> > [!step] Electrons
> > Water removes the proton from the protonated carbonyl, regenerating the acid catalyst.
>
> *3D:* [[07 Molecules/xanthine|xanthine]]


## Aspartate + carbamoyl phosphate → carbamoyl aspartate

<div class="mx-meta"><b>biological / enzymatic, nucleophilic acyl substitution (addition–elimination)</b> · carbamoyl phosphate · enzyme (aspartate transcarbamoylase), pH ≈ 7 · §28 (Problem 28-20)</div>
<div class="mx-eq">H₂NCO–OPO₃²⁻ + aspartate → carbamoyl aspartate + HPO₄²⁻</div>

Carbamoyl phosphate is an activated (mixed anhydride) acid derivative. The neutral α-amino group of aspartate adds to its C=O, and the tetrahedral intermediate expels phosphate – a nucleophilic acyl substitution forming a urea.

> [!why] Key points
> Carbamoyl phosphate is reactive because phosphate is a good leaving group (like an acid anhydride).
> First committed step of pyrimidine (UMP) biosynthesis.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch28-carbamoyl-aspartate-formation"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Amino group adds to the carbonyl
> ![[mech-ch28-carbamoyl-aspartate-formation-s1-cb8487431a.svg]]
> > [!step] Electrons
> > The lone pair of the (deprotonated) aspartate –NH₂ attacks the carbonyl carbon of carbamoyl phosphate; the π electrons move onto O.
>
> *3D:* [[07 Molecules/aspartate (amino group as free base)|aspartate (amino group as free base)]] · [[07 Molecules/carbamoyl phosphate|carbamoyl phosphate]]
>
>
> ### Step 2: Phosphate is expelled
> ![[mech-ch28-carbamoyl-aspartate-formation-s2-70776e4a9a.svg]]
> > [!step] Electrons
> > The alkoxide re-forms C=O and the C–O bond to phosphate breaks; phosphate is a good leaving group.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (ac1d)|tetrahedral intermediate]]
>
>
> ### Step 3: Proton transfer
> ![[mech-ch28-carbamoyl-aspartate-formation-s3-cd4da62cb5.svg]]
> > [!step] Electrons
> > Phosphate takes the N–H proton, giving neutral carbamoyl aspartate and hydrogen phosphate (Pi).
>
> *3D:* [[07 Molecules/phosphate (Pi)|phosphate]] · [[07 Molecules/carbamoyl aspartate|carbamoyl aspartate]] · [[07 Molecules/hydrogen phosphate (Pi)|hydrogen phosphate (Pi)]]


## Cyclisation of carbamoyl aspartate to dihydroorotate

<div class="mx-meta"><b>biological / enzymatic, nucleophilic acyl substitution (addition–elimination), condensation</b> · (enzyme acid/base) · enzyme (dihydroorotase, Zn²⁺), pH ≈ 7 · §28 (Problem 28-20)</div>
<div class="mx-eq">carbamoyl aspartate → dihydroorotate + H₂O</div>

The terminal –NH₂ of the urea attacks the side-chain carboxyl carbon (held protonated/activated by the enzyme) to form a six-membered ring; proton transfer and loss of water give the cyclic amide (imide) dihydroorotate.

> [!why] Key points
> Overall a condensation (loss of H₂O) – an intramolecular amide formation.
> The configuration at the α-carbon of aspartate is unchanged (no bonds to it are broken).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch28-dihydroorotate-cyclisation"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Urea NH₂ attacks the side-chain C=O (ring closure)
> ![[mech-ch28-dihydroorotate-cyclisation-s1-62e8335043.svg]]
> > [!step] Electrons
> > The NH₂ lone pair adds to the carboxylic acid carbon, forming a six-membered ring and a tetrahedral intermediate.
>
> *3D:* [[07 Molecules/carbamoyl aspartate (side-chain CO₂H protonated in the active site)|carbamoyl aspartate (side-chain CO₂H protonated in the active site)]]
>
>
> ### Step 2: Proton transfer makes –OH₂⁺
> ![[mech-ch28-dihydroorotate-cyclisation-s2-3bde22ab2c.svg]]
> > [!step] Electrons
> > A proton moves (via the enzyme) from the N⁺ to the OH, converting it into –OH₂⁺, a good leaving group (water).
>
> *3D:* [[07 Molecules/cyclic tetrahedral intermediate (01e6)|cyclic tetrahedral intermediate]]
>
>
> ### Step 3: Water is expelled
> ![[mech-ch28-dihydroorotate-cyclisation-s3-f983e36370.svg]]
> > [!step] Electrons
> > The O⁻ re-forms C=O and water leaves, completing the second amide bond of the ring.
>
> *3D:* [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/(S)-dihydroorotate|(S)-dihydroorotate]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
