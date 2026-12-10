---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 22
page: "mechanisms"
mechanisms: 16
tags: ["oc/ch22", "oc/mechanisms", "mech/acid-base", "mech/alpha-substitution", "mech/biological-enzymatic", "mech/condensation", "mech/e2", "mech/nucleophilic-acyl-substitution-addition-elimination", "mech/pericyclic", "mech/sn2", "mech/tautomerism"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 22"]]})
```

> [!tabs]
> [[22 Source Notes|Source]] [[22 Simple Notes|Simple]] **Mechanisms** [[22 Flashcards|Flashcards]] [[22 Practice Questions|Questions]] [[22 Exam Paper|Paper]] [[22 Definitions|Defs]] [[22 Equations|Eqns]] [[21 Mechanisms|◀ 21]] [[23 Mechanisms|23 ▶]]

# 22 · Mechanisms

> [!lede]
> Every mechanism in chapter 22, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 22, strip: true})
```

> [!hero] 16 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (16)
> - [[#Acid-catalysed keto–enol tautomerism of propanone|Acid-catalysed keto–enol tautomerism of propanone]]
> - [[#Base-catalysed keto–enol tautomerism via the enolate ion|Base-catalysed keto–enol tautomerism via the enolate ion]]
> - [[#Acid-catalysed α-bromination of propanone|Acid-catalysed α-bromination of propanone]]
> - [[#Acid-catalysed α-deuteration of propanone with D₃O⁺|Acid-catalysed α-deuteration of propanone with D₃O⁺]]
> - [[#E2 dehydrobromination of 2-bromo-2-methylcyclohexanone with pyridine|E2 dehydrobromination of 2-bromo-2-methylcyclohexanone with pyridine]]
> - [[#Hell–Volhard–Zelinskii reaction, part 1: PBr₃ converts the acid into the acid bromide|Hell–Volhard–Zelinskii reaction, part 1: PBr₃ converts the acid into the acid bromide]]
> - [[#Hell–Volhard–Zelinskii reaction, part 2: α-bromination of the acid bromide enol and hydrolysis|Hell–Volhard–Zelinskii reaction, part 2: α-bromination of the acid bromide enol and hydrolysis]]
> - [[#Enolate ion formation from propanone with LDA|Enolate ion formation from propanone with LDA]]
> - [[#Base-promoted α-bromination of propanone|Base-promoted α-bromination of propanone]]
> - [[#Haloform (iodoform) reaction: cleavage of 1,1,1-triiodopropanone by hydroxide|Haloform (iodoform) reaction: cleavage of 1,1,1-triiodopropanone by hydroxide]]
> - [[#Malonic ester synthesis, step 1: enolate formation and SN2 alkylation of diethyl malonate|Malonic ester synthesis, step 1: enolate formation and SN2 alkylation of diethyl malonate]]
> - [[#Decarboxylation of a substituted malonic acid (butylpropanedioic acid → hexanoic acid)|Decarboxylation of a substituted malonic acid (butylpropanedioic acid → hexanoic acid)]]
> - [[#Acetoacetic ester synthesis of pentan-2-one (alkylation, then decarboxylation of the β-keto acid)|Acetoacetic ester synthesis of pentan-2-one (alkylation, then decarboxylation of the β-keto acid)]]
> - [[#Direct alkylation of an ester enolate: ethyl 2-methylpropanoate + LDA, then CH₃I|Direct alkylation of an ester enolate: ethyl 2-methylpropanoate + LDA, then CH₃I]]
> - [[#Biological C-methylation of indolylpyruvate by SAM (indolmycin biosynthesis)|Biological C-methylation of indolylpyruvate by SAM (indolmycin biosynthesis)]]
> - [[#Barbiturate synthesis: diethyl diethylmalonate + urea → barbital|Barbiturate synthesis: diethyl diethylmalonate + urea → barbital]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch22-acid-enolisation", "name": "Acid-catalysed keto–enol tautomerism of propanone", "mols": [{"sdf": "07 Molecules/sdf/a2fe2176ee.sdf", "svg": "07 Molecules/_svg/a2fe2176ee.svg", "name": "propanone (keto tautomer)", "role": "reactant", "dashed": [], "note": "07 Molecules/propanone (acetone)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/03ce864a16.sdf", "svg": "07 Molecules/_svg/03ce864a16.svg", "name": "protonated propanone", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated propanone"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/f7e66d4c56.sdf", "svg": "07 Molecules/_svg/f7e66d4c56.svg", "name": "TS: α C–H breaking, O–H forming", "role": "transition state", "dashed": [[4, 5], [5, 6]], "note": "07 Molecules/TS - α C–H breaking, O–H forming"}, {"sdf": "07 Molecules/sdf/67ad3f0b3b.sdf", "svg": "07 Molecules/_svg/67ad3f0b3b.svg", "name": "prop-1-en-2-ol (enol tautomer)", "role": "product", "dashed": [], "note": "07 Molecules/prop-1-en-2-ol (enol)"}]}, {"id": "ch22-base-enolisation", "name": "Base-catalysed keto–enol tautomerism via the enolate ion", "mols": [{"sdf": "07 Molecules/sdf/a2fe2176ee.sdf", "svg": "07 Molecules/_svg/a2fe2176ee.svg", "name": "propanone", "role": "reactant", "dashed": [], "note": "07 Molecules/propanone (acetone)"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/781a880eec.sdf", "svg": "07 Molecules/_svg/781a880eec.svg", "name": "TS: HO⁻ removing the α proton", "role": "transition state", "dashed": [[3, 4], [4, 5]], "note": "07 Molecules/TS - HO⁻ removing the α proton"}, {"sdf": "07 Molecules/sdf/cc83815fdc.sdf", "svg": "07 Molecules/_svg/cc83815fdc.svg", "name": "propanone enolate ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/propanone anion (enolate form)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/67ad3f0b3b.sdf", "svg": "07 Molecules/_svg/67ad3f0b3b.svg", "name": "prop-1-en-2-ol (enol)", "role": "product", "dashed": [], "note": "07 Molecules/prop-1-en-2-ol (enol)"}]}, {"id": "ch22-acid-bromination-propanone", "name": "Acid-catalysed α-bromination of propanone", "mols": [{"sdf": "07 Molecules/sdf/a2fe2176ee.sdf", "svg": "07 Molecules/_svg/a2fe2176ee.svg", "name": "propanone", "role": "reactant", "dashed": [], "note": "07 Molecules/propanone (acetone)"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic acid", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/03ce864a16.sdf", "svg": "07 Molecules/_svg/03ce864a16.svg", "name": "protonated propanone", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated propanone"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate (base)", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/624a70451a.sdf", "svg": "07 Molecules/_svg/624a70451a.svg", "name": "TS: α C–H breaking (slow step)", "role": "transition state", "dashed": [[4, 5], [5, 6]], "note": "07 Molecules/TS - α C–H breaking (slow step)"}, {"sdf": "07 Molecules/sdf/67ad3f0b3b.sdf", "svg": "07 Molecules/_svg/67ad3f0b3b.svg", "name": "prop-1-en-2-ol (enol)", "role": "intermediate", "dashed": [], "note": "07 Molecules/prop-1-en-2-ol (enol)"}, {"sdf": "07 Molecules/sdf/3b7add12ce.sdf", "svg": "07 Molecules/_svg/3b7add12ce.svg", "name": "bromine", "role": "reagent", "dashed": [], "note": "07 Molecules/bromine"}, {"sdf": "07 Molecules/sdf/665b51948b.sdf", "svg": "07 Molecules/_svg/665b51948b.svg", "name": "protonated bromoketone", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated bromoketone"}, {"sdf": "07 Molecules/sdf/ec6974563c.sdf", "svg": "07 Molecules/_svg/ec6974563c.svg", "name": "1-bromopropan-2-one", "role": "product", "dashed": [], "note": "07 Molecules/1-bromopropan-2-one"}, {"sdf": "07 Molecules/sdf/a67736c3a1.sdf", "svg": "07 Molecules/_svg/a67736c3a1.svg", "name": "hydrogen bromide", "role": "product", "dashed": [], "note": "07 Molecules/hydrogen bromide"}]}, {"id": "ch22-deuterium-exchange", "name": "Acid-catalysed α-deuteration of propanone with D₃O⁺", "mols": [{"sdf": "07 Molecules/sdf/a2fe2176ee.sdf", "svg": "07 Molecules/_svg/a2fe2176ee.svg", "name": "propanone", "role": "reactant", "dashed": [], "note": "07 Molecules/propanone (acetone)"}, {"sdf": "07 Molecules/sdf/c48115d793.sdf", "svg": "07 Molecules/_svg/c48115d793.svg", "name": "D₃O⁺", "role": "catalyst", "dashed": [], "note": "07 Molecules/D₃O⁺"}, {"sdf": "07 Molecules/sdf/e81da7e612.sdf", "svg": "07 Molecules/_svg/e81da7e612.svg", "name": "O-deuterated propanone", "role": "intermediate", "dashed": [], "note": "07 Molecules/O-deuterated propanone"}, {"sdf": "07 Molecules/sdf/9659aa0b8c.sdf", "svg": "07 Molecules/_svg/9659aa0b8c.svg", "name": "D₂O", "role": "reagent", "dashed": [], "note": "07 Molecules/D₂O"}, {"sdf": "07 Molecules/sdf/ef7acb7c1d.sdf", "svg": "07 Molecules/_svg/ef7acb7c1d.svg", "name": "enol (O–D)", "role": "intermediate", "dashed": [], "note": "07 Molecules/enol (O–D)"}, {"sdf": "07 Molecules/sdf/bea1efc861.sdf", "svg": "07 Molecules/_svg/bea1efc861.svg", "name": "O,C-dideuterated cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/O,C-dideuterated cation"}, {"sdf": "07 Molecules/sdf/920aee592e.sdf", "svg": "07 Molecules/_svg/920aee592e.svg", "name": "1-deuteriopropan-2-one", "role": "product", "dashed": [], "note": "07 Molecules/1-deuteriopropan-2-one"}]}, {"id": "ch22-e2-dehydrobromination", "name": "E2 dehydrobromination of 2-bromo-2-methylcyclohexanone with pyridine", "mols": [{"sdf": "07 Molecules/sdf/5f97c9f9c6.sdf", "svg": "07 Molecules/_svg/5f97c9f9c6.svg", "name": "2-bromo-2-methylcyclohexanone", "role": "reactant", "dashed": [], "note": "07 Molecules/2-bromo-2-methylcyclohexanone"}, {"sdf": "07 Molecules/sdf/6e858b26e5.sdf", "svg": "07 Molecules/_svg/6e858b26e5.svg", "name": "pyridine", "role": "reagent", "dashed": [], "note": "07 Molecules/pyridine"}, {"sdf": "07 Molecules/sdf/31616eec32.sdf", "svg": "07 Molecules/_svg/31616eec32.svg", "name": "E2 TS: C–H and C–Br breaking together", "role": "transition state", "dashed": [[5, 6], [6, 7], [13, 15]], "note": "07 Molecules/E2 TS - C–H and C–Br breaking together"}, {"sdf": "07 Molecules/sdf/c349ceb07a.sdf", "svg": "07 Molecules/_svg/c349ceb07a.svg", "name": "2-methylcyclohex-2-en-1-one", "role": "product", "dashed": [], "note": "07 Molecules/2-methylcyclohex-2-en-1-one"}, {"sdf": "07 Molecules/sdf/632f16228e.sdf", "svg": "07 Molecules/_svg/632f16228e.svg", "name": "pyridinium ion", "role": "product", "dashed": [], "note": "07 Molecules/pyridinium ion"}]}, {"id": "ch22-hvz-acid-bromide", "name": "Hell–Volhard–Zelinskii reaction, part 1: PBr₃ converts the acid into the acid bromide", "mols": [{"sdf": "07 Molecules/sdf/103f265704.sdf", "svg": "07 Molecules/_svg/103f265704.svg", "name": "propanoic acid", "role": "reactant", "dashed": [], "note": "07 Molecules/propanoic acid"}, {"sdf": "07 Molecules/sdf/e5914e5640.sdf", "svg": "07 Molecules/_svg/e5914e5640.svg", "name": "phosphorus tribromide", "role": "reagent", "dashed": [], "note": "07 Molecules/phosphorus tribromide"}, {"sdf": "07 Molecules/sdf/0b8a7b052f.sdf", "svg": "07 Molecules/_svg/0b8a7b052f.svg", "name": "activated acyl phosphite", "role": "intermediate", "dashed": [], "note": "07 Molecules/activated acyl phosphite"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/bromide ion"}, {"sdf": "07 Molecules/sdf/1d4c99db0a.sdf", "svg": "07 Molecules/_svg/1d4c99db0a.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (1d4c)"}, {"sdf": "07 Molecules/sdf/a9db1f737f.sdf", "svg": "07 Molecules/_svg/a9db1f737f.svg", "name": "propanoyl bromide", "role": "product", "dashed": [], "note": "07 Molecules/propanoyl bromide"}, {"sdf": "07 Molecules/sdf/a474aeb32a.sdf", "svg": "07 Molecules/_svg/a474aeb32a.svg", "name": "dibromophosphorous acid", "role": "product", "dashed": [], "note": "07 Molecules/dibromophosphorous acid (HOPBr2)"}]}, {"id": "ch22-hvz-bromination", "name": "Hell–Volhard–Zelinskii reaction, part 2: α-bromination of the acid bromide enol and hydrolysis", "mols": [{"sdf": "07 Molecules/sdf/a9db1f737f.sdf", "svg": "07 Molecules/_svg/a9db1f737f.svg", "name": "propanoyl bromide", "role": "reactant", "dashed": [], "note": "07 Molecules/propanoyl bromide"}, {"sdf": "07 Molecules/sdf/a67736c3a1.sdf", "svg": "07 Molecules/_svg/a67736c3a1.svg", "name": "hydrogen bromide", "role": "catalyst", "dashed": [], "note": "07 Molecules/hydrogen bromide"}, {"sdf": "07 Molecules/sdf/daa1fd60b7.sdf", "svg": "07 Molecules/_svg/daa1fd60b7.svg", "name": "protonated acid bromide", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated acid bromide"}, {"sdf": "07 Molecules/sdf/0947a13884.sdf", "svg": "07 Molecules/_svg/0947a13884.svg", "name": "1-bromoprop-1-en-1-ol (acid bromide enol)", "role": "intermediate", "dashed": [], "note": "07 Molecules/1-bromoprop-1-en-1-ol (acid bromide enol)"}, {"sdf": "07 Molecules/sdf/3b7add12ce.sdf", "svg": "07 Molecules/_svg/3b7add12ce.svg", "name": "bromine", "role": "reagent", "dashed": [], "note": "07 Molecules/bromine"}, {"sdf": "07 Molecules/sdf/8e90efc8ec.sdf", "svg": "07 Molecules/_svg/8e90efc8ec.svg", "name": "protonated α-bromo acid bromide", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated α-bromo acid bromide"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/bromide ion"}, {"sdf": "07 Molecules/sdf/ca00e62248.sdf", "svg": "07 Molecules/_svg/ca00e62248.svg", "name": "2-bromopropanoyl bromide", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-bromopropanoyl bromide"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/bda98d801e.sdf", "svg": "07 Molecules/_svg/bda98d801e.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (bda9)"}, {"sdf": "07 Molecules/sdf/617f847148.sdf", "svg": "07 Molecules/_svg/617f847148.svg", "name": "2-bromopropanoic acid", "role": "product", "dashed": [], "note": "07 Molecules/2-bromopropanoic acid"}]}, {"id": "ch22-lda-enolate", "name": "Enolate ion formation from propanone with LDA", "mols": [{"sdf": "07 Molecules/sdf/a2fe2176ee.sdf", "svg": "07 Molecules/_svg/a2fe2176ee.svg", "name": "propanone", "role": "reactant", "dashed": [], "note": "07 Molecules/propanone (acetone)"}, {"sdf": "07 Molecules/sdf/660e0c4604.sdf", "svg": "07 Molecules/_svg/660e0c4604.svg", "name": "diisopropylamide ion (LDA, Li⁺ omitted)", "role": "reagent", "dashed": [], "note": "07 Molecules/lithium diisopropylamide (LDA, anion)"}, {"sdf": "07 Molecules/sdf/086e03e44a.sdf", "svg": "07 Molecules/_svg/086e03e44a.svg", "name": "TS: N···H···C proton transfer", "role": "transition state", "dashed": [[3, 4], [4, 5]], "note": "07 Molecules/TS - N···H···C proton transfer"}, {"sdf": "07 Molecules/sdf/cc83815fdc.sdf", "svg": "07 Molecules/_svg/cc83815fdc.svg", "name": "propanone enolate ion", "role": "product", "dashed": [], "note": "07 Molecules/propanone anion (enolate form)"}, {"sdf": "07 Molecules/sdf/f2be215928.sdf", "svg": "07 Molecules/_svg/f2be215928.svg", "name": "propanone anion (carbanion form)", "role": "product", "dashed": [], "note": "07 Molecules/propanone anion (carbanion form)"}]}, {"id": "ch22-base-bromination", "name": "Base-promoted α-bromination of propanone", "mols": [{"sdf": "07 Molecules/sdf/a2fe2176ee.sdf", "svg": "07 Molecules/_svg/a2fe2176ee.svg", "name": "propanone", "role": "reactant", "dashed": [], "note": "07 Molecules/propanone (acetone)"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/cc83815fdc.sdf", "svg": "07 Molecules/_svg/cc83815fdc.svg", "name": "enolate ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/propanone anion (enolate form)"}, {"sdf": "07 Molecules/sdf/3b7add12ce.sdf", "svg": "07 Molecules/_svg/3b7add12ce.svg", "name": "bromine", "role": "reagent", "dashed": [], "note": "07 Molecules/bromine"}, {"sdf": "07 Molecules/sdf/ea70a33c10.sdf", "svg": "07 Molecules/_svg/ea70a33c10.svg", "name": "TS: C–Br forming, Br–Br breaking", "role": "transition state", "dashed": [[3, 4], [4, 5]], "note": "07 Molecules/TS - C–Br forming, Br–Br breaking"}, {"sdf": "07 Molecules/sdf/ec6974563c.sdf", "svg": "07 Molecules/_svg/ec6974563c.svg", "name": "1-bromopropan-2-one", "role": "product", "dashed": [], "note": "07 Molecules/1-bromopropan-2-one"}]}, {"id": "ch22-haloform", "name": "Haloform (iodoform) reaction: cleavage of 1,1,1-triiodopropanone by hydroxide", "mols": [{"sdf": "07 Molecules/sdf/5d1323d8b3.sdf", "svg": "07 Molecules/_svg/5d1323d8b3.svg", "name": "1,1,1-triiodopropan-2-one", "role": "reactant", "dashed": [], "note": "07 Molecules/1,1,1-triiodopropan-2-one"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/6247cf3d0a.sdf", "svg": "07 Molecules/_svg/6247cf3d0a.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (6247)"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic acid", "role": "intermediate", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/777e7cd18b.sdf", "svg": "07 Molecules/_svg/777e7cd18b.svg", "name": "triiodomethanide ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/triiodomethanide ion"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate ion", "role": "product", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/7b7b50493c.sdf", "svg": "07 Molecules/_svg/7b7b50493c.svg", "name": "triiodomethane (iodoform)", "role": "product", "dashed": [], "note": "07 Molecules/triiodomethane (iodoform)"}]}, {"id": "ch22-malonic-alkylation", "name": "Malonic ester synthesis, step 1: enolate formation and SN2 alkylation of diethyl malonate", "mols": [{"sdf": "07 Molecules/sdf/5bd81e7e40.sdf", "svg": "07 Molecules/_svg/5bd81e7e40.svg", "name": "diethyl propanedioate (diethyl malonate)", "role": "reactant", "dashed": [], "note": "07 Molecules/diethyl propanedioate (diethyl malonate)"}, {"sdf": "07 Molecules/sdf/845e661eb2.sdf", "svg": "07 Molecules/_svg/845e661eb2.svg", "name": "ethoxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/ethoxide (zinc-bound in the enzyme)"}, {"sdf": "07 Molecules/sdf/fd3d7a614c.sdf", "svg": "07 Molecules/_svg/fd3d7a614c.svg", "name": "diethyl malonate enolate", "role": "intermediate", "dashed": [], "note": "07 Molecules/diethyl malonate enolate"}, {"sdf": "07 Molecules/sdf/5e882c2448.sdf", "svg": "07 Molecules/_svg/5e882c2448.svg", "name": "1-bromobutane", "role": "reagent", "dashed": [], "note": "07 Molecules/1-bromobutane"}, {"sdf": "07 Molecules/sdf/46a20067b4.sdf", "svg": "07 Molecules/_svg/46a20067b4.svg", "name": "SN2 TS: C···C···Br linear", "role": "transition state", "dashed": [[5, 6], [6, 10]], "note": "07 Molecules/SN2 TS - C···C···Br linear"}, {"sdf": "07 Molecules/sdf/d3f2c9ebab.sdf", "svg": "07 Molecules/_svg/d3f2c9ebab.svg", "name": "diethyl butylpropanedioate", "role": "product", "dashed": [], "note": "07 Molecules/diethyl butylpropanedioate"}]}, {"id": "ch22-malonic-decarboxylation", "name": "Decarboxylation of a substituted malonic acid (butylpropanedioic acid → hexanoic acid)", "mols": [{"sdf": "07 Molecules/sdf/2fb995e75f.sdf", "svg": "07 Molecules/_svg/2fb995e75f.svg", "name": "butylpropanedioic acid", "role": "reactant", "dashed": [], "note": "07 Molecules/butylpropanedioic acid"}, {"sdf": "07 Molecules/sdf/813e3c870d.sdf", "svg": "07 Molecules/_svg/813e3c870d.svg", "name": "cyclic six-membered TS", "role": "transition state", "dashed": [[2, 3], [3, 4], [1, 7]], "note": "07 Molecules/cyclic six-membered TS (813e)"}, {"sdf": "07 Molecules/sdf/71a922e1c7.sdf", "svg": "07 Molecules/_svg/71a922e1c7.svg", "name": "hex-1-ene-1,1-diol (acid enol)", "role": "intermediate", "dashed": [], "note": "07 Molecules/hex-1-ene-1,1-diol (acid enol)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/d5cb4e6534.sdf", "svg": "07 Molecules/_svg/d5cb4e6534.svg", "name": "protonated hexanoic acid", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated hexanoic acid"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/c9fe6acc47.sdf", "svg": "07 Molecules/_svg/c9fe6acc47.svg", "name": "hexanoic acid", "role": "product", "dashed": [], "note": "07 Molecules/hexanoic acid"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide", "role": "product", "dashed": [], "note": "07 Molecules/carbon dioxide"}]}, {"id": "ch22-acetoacetic-synthesis", "name": "Acetoacetic ester synthesis of pentan-2-one (alkylation, then decarboxylation of the β-keto acid)", "mols": [{"sdf": "07 Molecules/sdf/f416b88de8.sdf", "svg": "07 Molecules/_svg/f416b88de8.svg", "name": "ethyl 3-oxobutanoate (ethyl acetoacetate)", "role": "reactant", "dashed": [], "note": "07 Molecules/ethyl 3-oxobutanoate (ethyl acetoacetate)"}, {"sdf": "07 Molecules/sdf/845e661eb2.sdf", "svg": "07 Molecules/_svg/845e661eb2.svg", "name": "ethoxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/ethoxide (zinc-bound in the enzyme)"}, {"sdf": "07 Molecules/sdf/fd443f439b.sdf", "svg": "07 Molecules/_svg/fd443f439b.svg", "name": "acetoacetic ester enolate", "role": "intermediate", "dashed": [], "note": "07 Molecules/acetoacetic ester enolate"}, {"sdf": "07 Molecules/sdf/6950681a7a.sdf", "svg": "07 Molecules/_svg/6950681a7a.svg", "name": "bromoethane", "role": "reagent", "dashed": [], "note": "07 Molecules/bromoethane"}, {"sdf": "07 Molecules/sdf/c827256d68.sdf", "svg": "07 Molecules/_svg/c827256d68.svg", "name": "SN2 TS", "role": "transition state", "dashed": [[3, 4], [4, 6]], "note": "07 Molecules/SN2 TS (c827)"}, {"sdf": "07 Molecules/sdf/d3da4134ef.sdf", "svg": "07 Molecules/_svg/d3da4134ef.svg", "name": "2-ethyl-3-oxobutanoic acid (β-keto acid)", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-ethyl-3-oxobutanoic acid (β-keto acid)"}, {"sdf": "07 Molecules/sdf/b3280cde2b.sdf", "svg": "07 Molecules/_svg/b3280cde2b.svg", "name": "cyclic six-membered TS", "role": "transition state", "dashed": [[2, 3], [3, 4], [1, 7]], "note": "07 Molecules/cyclic six-membered TS (b328)"}, {"sdf": "07 Molecules/sdf/4b7ef2598b.sdf", "svg": "07 Molecules/_svg/4b7ef2598b.svg", "name": "pent-2-en-2-ol (enol)", "role": "intermediate", "dashed": [], "note": "07 Molecules/pent-2-en-2-ol (enol)"}, {"sdf": "07 Molecules/sdf/5f43dd8c68.sdf", "svg": "07 Molecules/_svg/5f43dd8c68.svg", "name": "pentan-2-one", "role": "product", "dashed": [], "note": "07 Molecules/pentan-2-one"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide", "role": "product", "dashed": [], "note": "07 Molecules/carbon dioxide"}]}, {"id": "ch22-lda-alkylation-ester", "name": "Direct alkylation of an ester enolate: ethyl 2-methylpropanoate + LDA, then CH₃I", "mols": [{"sdf": "07 Molecules/sdf/92d6219bfd.sdf", "svg": "07 Molecules/_svg/92d6219bfd.svg", "name": "ethyl 2-methylpropanoate", "role": "reactant", "dashed": [], "note": "07 Molecules/ethyl 2-methylpropanoate"}, {"sdf": "07 Molecules/sdf/660e0c4604.sdf", "svg": "07 Molecules/_svg/660e0c4604.svg", "name": "diisopropylamide (LDA)", "role": "reagent", "dashed": [], "note": "07 Molecules/lithium diisopropylamide (LDA, anion)"}, {"sdf": "07 Molecules/sdf/4390a942b4.sdf", "svg": "07 Molecules/_svg/4390a942b4.svg", "name": "ester enolate", "role": "intermediate", "dashed": [], "note": "07 Molecules/ester enolate (4390)"}, {"sdf": "07 Molecules/sdf/13844228ea.sdf", "svg": "07 Molecules/_svg/13844228ea.svg", "name": "iodomethane", "role": "reagent", "dashed": [], "note": "07 Molecules/iodomethane"}, {"sdf": "07 Molecules/sdf/d54c48bfa5.sdf", "svg": "07 Molecules/_svg/d54c48bfa5.svg", "name": "SN2 TS at CH₃", "role": "transition state", "dashed": [[5, 8], [8, 9]], "note": "07 Molecules/SN2 TS at CH₃"}, {"sdf": "07 Molecules/sdf/9eb6bc826c.sdf", "svg": "07 Molecules/_svg/9eb6bc826c.svg", "name": "ethyl 2,2-dimethylpropanoate", "role": "product", "dashed": [], "note": "07 Molecules/ethyl 2,2-dimethylpropanoate"}]}, {"id": "ch22-indolmycin-sam-methylation", "name": "Biological C-methylation of indolylpyruvate by SAM (indolmycin biosynthesis)", "mols": [{"sdf": "07 Molecules/sdf/c1065efccf.sdf", "svg": "07 Molecules/_svg/c1065efccf.svg", "name": "indolylpyruvate", "role": "reactant", "dashed": [], "note": "07 Molecules/indolylpyruvate"}, {"sdf": "07 Molecules/sdf/e86672e710.sdf", "svg": "07 Molecules/_svg/e86672e710.svg", "name": "acidic residue (truncated model)", "role": "catalyst", "dashed": [], "note": "07 Molecules/enzyme acid H–A (modelled as methylammonium)"}, {"sdf": "07 Molecules/sdf/5065f3689a.sdf", "svg": "07 Molecules/_svg/5065f3689a.svg", "name": "basic residue (truncated model)", "role": "catalyst", "dashed": [], "note": "07 Molecules/methylamine (truncated model of the lysine side chain)"}, {"sdf": "07 Molecules/sdf/5228e30128.sdf", "svg": "07 Molecules/_svg/5228e30128.svg", "name": "enol of indolylpyruvate", "role": "intermediate", "dashed": [], "note": "07 Molecules/enol of indolylpyruvate"}, {"sdf": "07 Molecules/sdf/f78a3f9a97.sdf", "svg": "07 Molecules/_svg/f78a3f9a97.svg", "name": "SAM sulfonium (truncated model)", "role": "reagent", "dashed": [], "note": "07 Molecules/SAM sulfonium (truncated model)"}, {"sdf": "07 Molecules/sdf/abb8ba76e4.sdf", "svg": "07 Molecules/_svg/abb8ba76e4.svg", "name": "SN2 TS at the SAM methyl", "role": "transition state", "dashed": [[5, 6], [6, 7]], "note": "07 Molecules/SN2 TS at the SAM methyl"}, {"sdf": "07 Molecules/sdf/47c3f70768.sdf", "svg": "07 Molecules/_svg/47c3f70768.svg", "name": "3-(indol-3-yl)-2-oxobutanoate", "role": "product", "dashed": [], "note": "07 Molecules/3-(indol-3-yl)-2-oxobutanoate"}]}, {"id": "ch22-barbiturate-formation", "name": "Barbiturate synthesis: diethyl diethylmalonate + urea → barbital", "mols": [{"sdf": "07 Molecules/sdf/b5a59b46b9.sdf", "svg": "07 Molecules/_svg/b5a59b46b9.svg", "name": "urea", "role": "reagent", "dashed": [], "note": "07 Molecules/urea"}, {"sdf": "07 Molecules/sdf/845e661eb2.sdf", "svg": "07 Molecules/_svg/845e661eb2.svg", "name": "ethoxide ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethoxide (zinc-bound in the enzyme)"}, {"sdf": "07 Molecules/sdf/297e7749b8.sdf", "svg": "07 Molecules/_svg/297e7749b8.svg", "name": "diethyl 2,2-diethylpropanedioate", "role": "reactant", "dashed": [], "note": "07 Molecules/diethyl 2,2-diethylpropanedioate"}, {"sdf": "07 Molecules/sdf/0968f865a7.sdf", "svg": "07 Molecules/_svg/0968f865a7.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (0968)"}, {"sdf": "07 Molecules/sdf/1fa82c2996.sdf", "svg": "07 Molecules/_svg/1fa82c2996.svg", "name": "N-acylurea intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-acylurea intermediate"}, {"sdf": "07 Molecules/sdf/ab4d4edacc.sdf", "svg": "07 Molecules/_svg/ab4d4edacc.svg", "name": "cyclic tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/cyclic tetrahedral intermediate (ab4d)"}, {"sdf": "07 Molecules/sdf/2fa1f1a8e7.sdf", "svg": "07 Molecules/_svg/2fa1f1a8e7.svg", "name": "5,5-diethylbarbituric acid (barbital)", "role": "product", "dashed": [], "note": "07 Molecules/5,5-diethylbarbituric acid (barbital)"}]}]})
```


## Acid-catalysed keto–enol tautomerism of propanone

<div class="mx-meta"><b>tautomerism, acid–base</b> · H₃O⁺ (catalytic) · dilute aqueous acid, room temperature · §22.1</div>
<div class="mx-eq">propanone ⇌ prop-1-en-2-ol (enol; equilibrium lies almost entirely on the keto side)</div>

The carbonyl oxygen is protonated first; water then removes a proton from the α carbon so that the C–H bonding pair becomes the C=C π bond of the enol. The acid is regenerated, so it is a catalyst. Compare the loss of H⁺ from a carbocation in E1.

> [!why] Key points
> Only about 0.0001% of cyclohexanone is enol at equilibrium; pentane-2,4-dione is ~76% enol (conjugation + intramolecular H-bond).
> Tautomers are constitutional isomers – NOT resonance forms.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch22-acid-enolisation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Protonation of the carbonyl oxygen
> ![[mech-ch22-acid-enolisation-s1-2ba10a3b7e.svg]]
> > [!step] Electrons
> > A lone pair on the carbonyl O forms a bond to an H of H₃O⁺; the O–H bonding pair stays on water. The protonated ketone is a resonance hybrid with + charge shared by O and the carbonyl C.
>
> *3D:* [[07 Molecules/propanone (acetone)|propanone (keto tautomer)]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]]
>
>
> ### Step 2: Loss of an α proton gives the enol
> ![[mech-ch22-acid-enolisation-s2-e9ce089167.svg]]
> > [!step] Electrons
> > Water removes an α hydrogen; the C–H bonding pair becomes the new C=C π bond and the C=O π electrons move onto the positive oxygen. H₃O⁺ is regenerated.
>
> *3D:* [[07 Molecules/protonated propanone|protonated propanone]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/TS - α C–H breaking, O–H forming|TS: α C–H breaking, O–H forming]] · [[07 Molecules/prop-1-en-2-ol (enol)|prop-1-en-2-ol (enol tautomer)]]


## Base-catalysed keto–enol tautomerism via the enolate ion

<div class="mx-meta"><b>tautomerism, acid–base</b> · OH⁻ (catalytic) · dilute aqueous base · §22.1</div>
<div class="mx-eq">propanone ⇌ enolate ion ⇌ prop-1-en-2-ol</div>

Hydroxide removes an acidic α hydrogen to give a resonance-stabilised enolate ion; protonation of the enolate on oxygen gives the enol (protonation on carbon just regenerates the ketone). Hydroxide is regenerated.

> [!why] Key points
> Only α hydrogens are acidic: the anion formed is stabilised by delocalisation onto the carbonyl oxygen. β, γ… hydrogens give anions that cannot be delocalised.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch22-base-enolisation"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Deprotonation at the α carbon
> ![[mech-ch22-base-enolisation-s1-725d504c55.svg]]
> > [!step] Electrons
> > A lone pair on HO⁻ bonds to an α H; the C–H electrons move into the C–C bond and the C=O π electrons onto O, giving the enolate ion (drawn in its O⁻ resonance form).
>
> *3D:* [[07 Molecules/propanone (acetone)|propanone]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]] · [[07 Molecules/TS - HO⁻ removing the α proton|TS: HO⁻ removing the α proton]]
>
>
> ### Step 2: Resonance in the enolate ion (not a real step)
> ![[mech-ch22-base-enolisation-s2-549a79406b.svg]]
> > [!step] Electrons
> > Moving the O⁻ lone pair into the C–O bond and the C=C π electrons onto the α carbon gives the carbanion form. The real enolate is a hybrid with negative charge shared by O and the α C.
>
> *3D:* [[07 Molecules/propanone anion (enolate form)|propanone enolate ion]]
>
>
> ### Step 3: Protonation of the enolate on oxygen
> ![[mech-ch22-base-enolisation-s3-b67cf15f91.svg]]
> > [!step] Electrons
> > An O lone pair of the enolate takes a proton from water, giving the enol and regenerating HO⁻.
>
> *3D:* [[07 Molecules/propanone anion (enolate form)|enolate ion]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/prop-1-en-2-ol (enol)|prop-1-en-2-ol (enol)]]


## Acid-catalysed α-bromination of propanone

<div class="mx-meta"><b>alpha substitution, tautomerism</b> · Br₂, CH₃CO₂H (solvent / acid catalyst) · Br₂ in ethanoic acid, room temperature · §22.3</div>
<div class="mx-eq">propanone + Br₂ → 1-bromopropan-2-one + HBr</div>

Acid-catalysed enol formation (rate-determining) is followed by fast attack of the nucleophilic enol C=C on Br₂ and loss of the O–H proton. Rate = k[ketone][H⁺], independent of [Br₂].

> [!why] Key points
> Evidence: rate = k[ketone][H⁺]; Cl₂, Br₂ and I₂ react at the same rate; D₃O⁺ exchange of α H occurs at the same rate as halogenation – a common enol intermediate.
> In acid, monohalogenation is easy to stop at: the electron-withdrawing Br makes the C=O less basic, so a second enolisation is slower.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch22-acid-bromination-propanone"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Protonation of the carbonyl oxygen
> ![[mech-ch22-acid-bromination-propanone-s1-2769be9f30.svg]]
> > [!step] Electrons
> > The carbonyl O takes a proton from the acid catalyst (ethanoic acid / HBr).
>
> *3D:* [[07 Molecules/propanone (acetone)|propanone]] · [[07 Molecules/ethanoic (acetic) acid|ethanoic acid]]
>
>
> ### Step 2: Loss of an α proton: enol formation (rate-determining)
> ![[mech-ch22-acid-bromination-propanone-s2-699f71666a.svg]]
> > [!step] Electrons
> > A base removes an α H; the C–H pair forms the C=C and the C=O π electrons go to O⁺. This slow step is why the rate does not depend on [Br₂].
>
> *3D:* [[07 Molecules/protonated propanone|protonated propanone]] · [[07 Molecules/ethanoate (acetate) ion|ethanoate (base)]] · [[07 Molecules/TS - α C–H breaking (slow step)|TS: α C–H breaking (slow step)]]
>
>
> ### Step 3: Enol attacks bromine
> ![[mech-ch22-acid-bromination-propanone-s3-d29c9327d5.svg]]
> > [!step] Electrons
> > The O lone pair pushes electrons into the C=C; the π electrons attack Br₂ (induced dipole) and the Br–Br bond breaks heterolytically. The cation is stabilised by resonance (O⁺=C ↔ O–C⁺).
>
> *3D:* [[07 Molecules/prop-1-en-2-ol (enol)|prop-1-en-2-ol (enol)]] · [[07 Molecules/bromine|bromine]]
>
>
> ### Step 4: Loss of the O–H proton
> ![[mech-ch22-acid-bromination-propanone-s4-e71b8c1007.svg]]
> > [!step] Electrons
> > Bromide removes the proton from oxygen, regenerating C=O; HBr is formed (and acts as further acid catalyst).
>
> *3D:* [[07 Molecules/protonated bromoketone|protonated bromoketone]] · [[07 Molecules/1-bromopropan-2-one|1-bromopropan-2-one]] · [[07 Molecules/hydrogen bromide|hydrogen bromide]]


## Acid-catalysed α-deuteration of propanone with D₃O⁺

<div class="mx-meta"><b>tautomerism, acid–base</b> · D₃O⁺ / D₂O · D₂O with catalytic acid (D₃O⁺) · §22.3</div>
<div class="mx-eq">CH₃COCH₃ + D₃O⁺ (excess D₂O) → CH₃COCH₂D → … → CD₃COCD₃</div>

The enol forms by the usual acid-catalysed route; deuteronation of the enol C=C at the α carbon then loss of D⁺ from oxygen puts D on the α carbon. Repeated cycles exchange all six α hydrogens (Problem 22-4).

> [!why] Key points
> With a large excess of D₂O the exchange continues until CD₃COCD₃ (M = 64) is formed. Counting the mass increase counts the α hydrogens (Problem 22-50).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch22-deuterium-exchange"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Deuteronation of the carbonyl oxygen
> ![[mech-ch22-deuterium-exchange-s1-77f545a15c.svg]]
> > [!step] Electrons
> > The carbonyl O takes D⁺ from D₃O⁺.
>
> *3D:* [[07 Molecules/propanone (acetone)|propanone]] · [[07 Molecules/D₃O⁺|D₃O⁺]]
>
>
> ### Step 2: Loss of α H gives the enol
> ![[mech-ch22-deuterium-exchange-s2-7bfbd84378.svg]]
> > [!step] Electrons
> > D₂O removes an α H (rate-determining); the enol is formed with O–D.
>
> *3D:* [[07 Molecules/O-deuterated propanone|O-deuterated propanone]] · [[07 Molecules/D₂O|D₂O]]
>
>
> ### Step 3: Enol C=C takes D⁺ at the α carbon
> ![[mech-ch22-deuterium-exchange-s3-556b530a26.svg]]
> > [!step] Electrons
> > The electron-rich enol double bond attacks a D of D₃O⁺ (this is the reverse of step 2, but with D in place of H).
>
> *3D:* [[07 Molecules/enol (O–D)|enol (O–D)]]
>
>
> ### Step 4: Loss of D⁺ from oxygen
> ![[mech-ch22-deuterium-exchange-s4-76b578c6c3.svg]]
> > [!step] Electrons
> > D₂O removes D⁺ from O, regenerating C=O; one α H has been replaced by D.
>
> *3D:* [[07 Molecules/O,C-dideuterated cation|O,C-dideuterated cation]] · [[07 Molecules/D₂O|D₂O]] · [[07 Molecules/1-deuteriopropan-2-one|1-deuteriopropan-2-one]]


## E2 dehydrobromination of 2-bromo-2-methylcyclohexanone with pyridine

<div class="mx-meta"><b>E2</b> · pyridine · heat in pyridine · §22.3</div>
<div class="mx-eq">2-bromo-2-methylcyclohexanone → 2-methylcyclohex-2-en-1-one + pyridinium bromide</div>

Pyridine removes a β hydrogen (on C3) while bromide leaves from C2 in one concerted, anti-periplanar step, giving a conjugated α,β-unsaturated ketone.

> [!why] Key points
> Two-step route: α-bromination (Br₂, CH₃CO₂H) then pyridine/heat introduces a C=C conjugated with C=O.
> Bromination of 2-methylcyclohexanone occurs at C2 because the more substituted enol is favoured.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch22-e2-dehydrobromination"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted E2 elimination
> ![[mech-ch22-e2-dehydrobromination-s1-2c13ec8400.svg]]
> > [!step] Electrons
> > The N lone pair of pyridine removes the H on C3; the C–H bonding pair forms the new C=C π bond and the C–Br bonding pair leaves with Br. H–C3–C2–Br must be anti-periplanar.
>
> *3D:* [[07 Molecules/2-bromo-2-methylcyclohexanone|2-bromo-2-methylcyclohexanone]] · [[07 Molecules/pyridine|pyridine]] · [[07 Molecules/E2 TS - C–H and C–Br breaking together|E2 TS: C–H and C–Br breaking together]] · [[07 Molecules/2-methylcyclohex-2-en-1-one|2-methylcyclohex-2-en-1-one]] · [[07 Molecules/pyridinium ion|pyridinium ion]]


## Hell–Volhard–Zelinskii reaction, part 1: PBr₃ converts the acid into the acid bromide

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination)</b> · PBr₃ · warm, neat or in an inert solvent · §22.4</div>
<div class="mx-eq">propanoic acid + PBr₃ → propanoyl bromide (+ HOPBr₂)</div>

The acid oxygen attacks phosphorus to make a good leaving group (–OPBr₂); bromide then performs a nucleophilic acyl substitution at the carbonyl carbon.

> [!why] Key points
> The acid bromide enolises much more than the acid itself – which is the whole point of adding PBr₃. Only a catalytic amount is needed (see Problem 22-24).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch22-hvz-acid-bromide"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Acid O attacks PBr₃
> ![[mech-ch22-hvz-acid-bromide-s1-53636d2b8a.svg]]
> > [!step] Electrons
> > A lone pair on the –OH oxygen attacks P and a P–Br bond breaks heterolytically, releasing Br⁻.
>
> *3D:* [[07 Molecules/propanoic acid|propanoic acid]] · [[07 Molecules/phosphorus tribromide|phosphorus tribromide]]
>
>
> ### Step 2: Bromide adds to the carbonyl carbon
> ![[mech-ch22-hvz-acid-bromide-s2-ffd3be7a62.svg]]
> > [!step] Electrons
> > Br⁻ attacks the δ+ carbonyl carbon; the C=O π electrons move onto O, giving a tetrahedral intermediate.
>
> *3D:* [[07 Molecules/activated acyl phosphite|activated acyl phosphite]] · [[07 Molecules/bromide ion|bromide ion]]
>
>
> ### Step 3: Collapse expels HOPBr₂
> ![[mech-ch22-hvz-acid-bromide-s3-669e48c732.svg]]
> > [!step] Electrons
> > The C=O reforms and the C–O bond to the phosphorus group breaks: the good leaving group departs as HOPBr₂.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (1d4c)|tetrahedral intermediate]] · [[07 Molecules/propanoyl bromide|propanoyl bromide]] · [[07 Molecules/dibromophosphorous acid (HOPBr2)|dibromophosphorous acid]]


## Hell–Volhard–Zelinskii reaction, part 2: α-bromination of the acid bromide enol and hydrolysis

<div class="mx-meta"><b>alpha substitution, tautomerism, nucleophilic acyl substitution (addition–elimination)</b> · Br₂, HBr (catalyst), H₂O · Br₂, catalytic PBr₃, heat; then water · §22.4</div>
<div class="mx-eq">propanoyl bromide + Br₂ → 2-bromopropanoyl bromide; + H₂O → 2-bromopropanoic acid + HBr</div>

HBr catalyses enolisation of the acid bromide; the enol attacks Br₂ to give an α-bromo acid bromide, which water hydrolyses by nucleophilic acyl substitution.

> [!why] Key points
> If methanol is added instead of water the α-bromo methyl ester is formed (Problem 22-6).
> The α-Br can then be displaced by NH₃ (SN2) to make an amino acid (Problem 22-35).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch22-hvz-bromination"})
```

> [!steps]- Curly arrows · 6 steps
> ### Step 1: HBr protonates the acid bromide C=O
> ![[mech-ch22-hvz-bromination-s1-d5cf6762b5.svg]]
> > [!step] Electrons
> > The carbonyl O of propanoyl bromide is protonated by HBr.
>
> *3D:* [[07 Molecules/propanoyl bromide|propanoyl bromide]] · [[07 Molecules/hydrogen bromide|hydrogen bromide]]
>
>
> ### Step 2: Loss of α H gives the acid bromide enol
> ![[mech-ch22-hvz-bromination-s2-25a9ae9cd6.svg]]
> > [!step] Electrons
> > Bromide removes an α hydrogen; the C–H pair becomes the C=C of the enol and HBr is regenerated.
>
> *3D:* [[07 Molecules/protonated acid bromide|protonated acid bromide]]
>
>
> ### Step 3: Enol attacks Br₂
> ![[mech-ch22-hvz-bromination-s3-a47c52125a.svg]]
> > [!step] Electrons
> > The O lone pair pushes into the C=C, whose π electrons attack Br₂; Br⁻ leaves.
>
> *3D:* [[07 Molecules/1-bromoprop-1-en-1-ol (acid bromide enol)|1-bromoprop-1-en-1-ol (acid bromide enol)]] · [[07 Molecules/bromine|bromine]]
>
>
> ### Step 4: Loss of O–H proton gives the α-bromo acid bromide
> ![[mech-ch22-hvz-bromination-s4-f9a9fc962a.svg]]
> > [!step] Electrons
> > Bromide removes the O–H proton; C=O is restored, giving 2-bromopropanoyl bromide.
>
> *3D:* [[07 Molecules/protonated α-bromo acid bromide|protonated α-bromo acid bromide]] · [[07 Molecules/bromide ion|bromide ion]]
>
>
> ### Step 5: Water adds to the acid bromide
> ![[mech-ch22-hvz-bromination-s5-8d0db747a5.svg]]
> > [!step] Electrons
> > A lone pair on water attacks the very electrophilic acyl carbon; the π electrons go onto O (tetrahedral intermediate).
>
> *3D:* [[07 Molecules/2-bromopropanoyl bromide|2-bromopropanoyl bromide]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 6: Collapse: bromide leaves (then proton loss)
> ![[mech-ch22-hvz-bromination-s6-56f1d8d080.svg]]
> > [!step] Electrons
> > The C=O reforms and Br⁻ (excellent leaving group) is expelled; loss of H⁺ from –OH₂⁺ gives the α-bromo acid.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (bda9)|tetrahedral intermediate]] · [[07 Molecules/2-bromopropanoic acid|2-bromopropanoic acid]] · [[07 Molecules/hydrogen bromide|hydrogen bromide]]


## Enolate ion formation from propanone with LDA

<div class="mx-meta"><b>acid–base</b> · LDA, LiN(i-C₃H₇)₂ · THF, −78 °C · §22.5</div>
<div class="mx-eq">propanone + LDA → lithium enolate + diisopropylamine (essentially complete)</div>

The strong, hindered base LDA (conjugate acid pKa 36) removes an α proton from propanone (pKa 19.3) essentially quantitatively; the enolate is stabilised by resonance, sharing the charge between O and the α C.

> [!why] Key points
> Ethoxide (EtOH pKa 16) converts only ~0.1% of propanone into enolate; LDA (pKa 36) converts essentially 100%.
> LDA is too hindered to add to C=O as a nucleophile.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch22-lda-enolate"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: LDA removes an α proton
> ![[mech-ch22-lda-enolate-s1-711bad11ed.svg]]
> > [!step] Electrons
> > The N⁻ lone pair forms a bond to an α H; the C–H electrons move to form the C=C and the C=O π electrons go onto O. The α C–H must be parallel to the C=O p orbitals.
>
> *3D:* [[07 Molecules/propanone (acetone)|propanone]] · [[07 Molecules/lithium diisopropylamide (LDA, anion)|diisopropylamide ion (LDA, Li⁺ omitted)]] · [[07 Molecules/TS - N···H···C proton transfer|TS: N···H···C proton transfer]]
>
>
> ### Step 2: Resonance forms of the enolate ion
> ![[mech-ch22-lda-enolate-s2-549a79406b.svg]]
> > [!step] Electrons
> > Vinylic alkoxide ↔ α-keto carbanion. Most charge is on the more electronegative O, but reactions with alkyl halides and halogens occur at C.
>
> *3D:* [[07 Molecules/propanone anion (enolate form)|propanone enolate ion]] · [[07 Molecules/propanone anion (carbanion form)|propanone anion (carbanion form)]]


## Base-promoted α-bromination of propanone

<div class="mx-meta"><b>alpha substitution, acid–base</b> · Br₂, NaOH · aqueous NaOH (1 equivalent or more) · §22.6</div>
<div class="mx-eq">propanone + Br₂ + OH⁻ → 1-bromopropan-2-one + Br⁻ + H₂O</div>

Hydroxide makes a small amount of enolate, which attacks Br₂ at carbon. The base is consumed (it ends up as water), so the reaction is base-promoted, not catalysed. The product is MORE acidic than propanone, so further bromination is fast.

> [!why] Key points
> Hard to stop at mono-substitution: the –I effect of Br makes the remaining α H on that carbon more acidic, so methyl ketones go on to CX₃ and then the haloform reaction.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch22-base-bromination"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Hydroxide forms the enolate
> ![[mech-ch22-base-bromination-s1-725d504c55.svg]]
> > [!step] Electrons
> > HO⁻ removes an α H; only a small fraction is converted (pKa 19.3 vs 15.7 for water).
>
> *3D:* [[07 Molecules/propanone (acetone)|propanone]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]]
>
>
> ### Step 2: Enolate attacks bromine at carbon
> ![[mech-ch22-base-bromination-s2-77e1ee04c3.svg]]
> > [!step] Electrons
> > The O⁻ lone pair pushes into the C=C, whose π electrons attack Br₂; the C=O reforms directly (no proton to lose).
>
> *3D:* [[07 Molecules/propanone anion (enolate form)|enolate ion]] · [[07 Molecules/bromine|bromine]] · [[07 Molecules/TS - C–Br forming, Br–Br breaking|TS: C–Br forming, Br–Br breaking]] · [[07 Molecules/1-bromopropan-2-one|1-bromopropan-2-one]]


## Haloform (iodoform) reaction: cleavage of 1,1,1-triiodopropanone by hydroxide

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), acid–base</b> · I₂, NaOH · excess I₂ and NaOH(aq), warm · §22.6</div>
<div class="mx-eq">CH₃COCH₃ + 3 I₂ + 4 OH⁻ → CH₃CO₂⁻ + CHI₃ (yellow ppt) + 3 I⁻ + 3 H₂O</div>

After three base-promoted iodinations, HO⁻ adds to the C=O of CH₃COCI₃; the tetrahedral intermediate collapses expelling ⁻CI₃, a carbanion stabilised by three electron-withdrawing halogens. Proton transfer gives iodoform and the carboxylate.

> [!why] Key points
> Iodoform test: a pale-yellow precipitate (CHI₃, antiseptic smell) shows a CH₃CO– group (or CH₃CH(OH)–, which I₂/OH⁻ oxidises first).
> The acid product has one carbon fewer than the methyl ketone.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch22-haloform"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Hydroxide adds to the carbonyl carbon
> ![[mech-ch22-haloform-s1-99da010787.svg]]
> > [!step] Electrons
> > HO⁻ attacks the δ+ carbonyl carbon (made more electrophilic by the CI₃ group); the π electrons move onto O.
>
> *3D:* [[07 Molecules/1,1,1-triiodopropan-2-one|1,1,1-triiodopropan-2-one]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]]
>
>
> ### Step 2: Collapse expels the triiodomethanide ion
> ![[mech-ch22-haloform-s2-0c133f8e81.svg]]
> > [!step] Electrons
> > The O⁻ lone pair reforms C=O and the C–C bond breaks, the electrons leaving with CI₃ – a carbanion leaving group, possible because three I atoms stabilise the negative charge.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (6247)|tetrahedral intermediate]]
>
>
> ### Step 3: Proton transfer gives iodoform and ethanoate
> ![[mech-ch22-haloform-s3-b4364177e6.svg]]
> > [!step] Electrons
> > The carbanion takes the acidic O–H proton of ethanoic acid: triiodomethane (iodoform) precipitates and ethanoate is formed (irreversible acid–base step).
>
> *3D:* [[07 Molecules/ethanoic (acetic) acid|ethanoic acid]] · [[07 Molecules/triiodomethanide ion|triiodomethanide ion]] · [[07 Molecules/ethanoate (acetate) ion|ethanoate ion]] · [[07 Molecules/triiodomethane (iodoform)|triiodomethane (iodoform)]]


## Malonic ester synthesis, step 1: enolate formation and SN2 alkylation of diethyl malonate

<div class="mx-meta"><b>acid–base, SN2</b> · NaOEt, EtOH, 1-bromobutane · NaOEt in ethanol, reflux · §22.7</div>
<div class="mx-eq">CH₂(CO₂Et)₂ + NaOEt + CH₃CH₂CH₂CH₂Br → CH₃CH₂CH₂CH₂CH(CO₂Et)₂ + NaBr + EtOH</div>

Diethyl malonate (pKa 13) is fully deprotonated by ethoxide; the doubly stabilised enolate is a good nucleophile and displaces bromide from a primary alkyl halide by SN2 backside attack.

> [!why] Key points
> R–X must be methyl, primary, allylic or benzylic: 2° react poorly, 3° give E2, aryl/vinyl halides do not react.
> The product still has one acidic α H, so a second alkylation (NaOEt, R′X) is possible.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch22-malonic-alkylation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Ethoxide removes the doubly activated α proton
> ![[mech-ch22-malonic-alkylation-s1-ce0ec51b05.svg]]
> > [!step] Electrons
> > EtO⁻ removes an H from the CH₂ flanked by two C=O groups. The anion is delocalised over both carbonyl O atoms (three resonance forms), so the equilibrium lies to the right (pKa 13 vs 16).
>
> *3D:* [[07 Molecules/diethyl propanedioate (diethyl malonate)|diethyl propanedioate (diethyl malonate)]] · [[07 Molecules/ethoxide (zinc-bound in the enzyme)|ethoxide ion]]
>
>
> ### Step 2: SN2 attack on 1-bromobutane
> ![[mech-ch22-malonic-alkylation-s2-ea8790bc25.svg]]
> > [!step] Electrons
> > The nucleophilic α carbon attacks the δ+ CH₂ from the side opposite the C–Br bond; bromide leaves in the same step (one-step SN2, inversion at the CH₂).
>
> *3D:* [[07 Molecules/diethyl malonate enolate|diethyl malonate enolate]] · [[07 Molecules/1-bromobutane|1-bromobutane]] · [[07 Molecules/SN2 TS - C···C···Br linear|SN2 TS: C···C···Br linear]] · [[07 Molecules/diethyl butylpropanedioate|diethyl butylpropanedioate]]


## Decarboxylation of a substituted malonic acid (butylpropanedioic acid → hexanoic acid)

<div class="mx-meta"><b>pericyclic, tautomerism</b> · H₃O⁺, heat · after ester hydrolysis in hot aqueous HCl · §22.7</div>
<div class="mx-eq">CH₃CH₂CH₂CH₂CH(CO₂H)₂ → CH₃CH₂CH₂CH₂CH₂CO₂H + CO₂</div>

After acid hydrolysis of both esters, the 1,3-diacid loses CO₂ through a cyclic six-membered transition state, giving an acid enol that tautomerises to the carboxylic acid. Only compounds with a second C=O two atoms from the CO₂H can do this.

> [!why] Key points
> Overall malonic ester synthesis: RX → RCH₂CO₂H (chain lengthened by two carbons).
> A monocarboxylic acid such as hexanoic acid does not decarboxylate: no second C=O to accept the proton.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch22-malonic-decarboxylation"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Cyclic loss of CO₂ (six-membered TS)
> ![[mech-ch22-malonic-decarboxylation-s1-ac5e761674.svg]]
> > [!step] Electrons
> > Three pairs of electrons move round a ring of six atoms: the C=O of one carboxyl takes the O–H proton of the other; the O–H electrons form a new C=O (CO₂) and the C–C bond electrons form the enol C=C.
>
> *3D:* [[07 Molecules/butylpropanedioic acid|butylpropanedioic acid]] · [[07 Molecules/cyclic six-membered TS (813e)|cyclic six-membered TS]]
>
>
> ### Step 2: Enol takes a proton on carbon
> ![[mech-ch22-malonic-decarboxylation-s2-32a0dde056.svg]]
> > [!step] Electrons
> > The electron-rich enol C=C takes a proton at the α carbon; the cation is stabilised by both O lone pairs.
>
> *3D:* [[07 Molecules/hex-1-ene-1,1-diol (acid enol)|hex-1-ene-1,1-diol (acid enol)]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]]
>
>
> ### Step 3: Loss of O–H proton gives the carboxylic acid
> ![[mech-ch22-malonic-decarboxylation-s3-a3d238ff2e.svg]]
> > [!step] Electrons
> > Water removes the O–H proton; the O–H electrons form the C=O of hexanoic acid.
>
> *3D:* [[07 Molecules/protonated hexanoic acid|protonated hexanoic acid]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/hexanoic acid|hexanoic acid]] · [[07 Molecules/carbon dioxide|carbon dioxide]]


## Acetoacetic ester synthesis of pentan-2-one (alkylation, then decarboxylation of the β-keto acid)

<div class="mx-meta"><b>SN2, pericyclic, tautomerism</b> · NaOEt, bromoethane, H₃O⁺, heat · 1. NaOEt/EtOH; 2. CH₃CH₂Br; 3. H₃O⁺, heat · §22.7</div>
<div class="mx-eq">CH₃COCH₂CO₂Et + CH₃CH₂Br → CH₃COCH(CH₂CH₃)CO₂Et → (H₃O⁺, heat) CH₃COCH₂CH₂CH₃ + CO₂ + EtOH</div>

The doubly stabilised enolate of ethyl acetoacetate is alkylated by SN2; acid hydrolysis gives a β-keto acid which loses CO₂ via a cyclic TS to a ketone enol that tautomerises to the methyl ketone (RX → RCH₂COCH₃).

> [!why] Key points
> Any β-keto ester with an acidic α H works the same way (e.g. ethyl 2-oxocyclohexanecarboxylate → 2-substituted cyclohexanones).
> The ketone carbon count = alkyl group + 3 (CH₃CO–CH₂–).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch22-acetoacetic-synthesis"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Enolate formation
> ![[mech-ch22-acetoacetic-synthesis-s1-5e4e97be8d.svg]]
> > [!step] Electrons
> > Ethoxide removes an α H from the CH₂ between the ketone and ester C=O groups (pKa 11).
>
> *3D:* [[07 Molecules/ethyl 3-oxobutanoate (ethyl acetoacetate)|ethyl 3-oxobutanoate (ethyl acetoacetate)]] · [[07 Molecules/ethoxide (zinc-bound in the enzyme)|ethoxide ion]]
>
>
> ### Step 2: SN2 alkylation with bromoethane
> ![[mech-ch22-acetoacetic-synthesis-s2-32b7622043.svg]]
> > [!step] Electrons
> > The enolate carbon attacks the CH₂ of bromoethane by backside attack; Br⁻ leaves.
>
> *3D:* [[07 Molecules/acetoacetic ester enolate|acetoacetic ester enolate]] · [[07 Molecules/bromoethane|bromoethane]] · [[07 Molecules/SN2 TS (c827)|SN2 TS]]
>
>
> ### Step 3: Decarboxylation of the β-keto acid (after ester hydrolysis)
> ![[mech-ch22-acetoacetic-synthesis-s3-c4fd02bf5e.svg]]
> > [!step] Electrons
> > Hot aqueous acid first hydrolyses the ester to 2-ethyl-3-oxobutanoic acid (not shown). The ketone C=O then takes the carboxyl H through a cyclic six-membered TS; CO₂ is lost and an enol is formed.
>
> *3D:* [[07 Molecules/2-ethyl-3-oxobutanoic acid (β-keto acid)|2-ethyl-3-oxobutanoic acid (β-keto acid)]] · [[07 Molecules/cyclic six-membered TS (b328)|cyclic six-membered TS]]
>
>
> ### Step 4: Keto–enol tautomerism gives the ketone
> ![[mech-ch22-acetoacetic-synthesis-s4-80395880da.svg]]
> > [!step] Electrons
> > The enol C=C is protonated at carbon (acid-catalysed tautomerism); loss of H⁺ from O then gives pentan-2-one.
>
> *3D:* [[07 Molecules/pent-2-en-2-ol (enol)|pent-2-en-2-ol (enol)]] · [[07 Molecules/pentan-2-one|pentan-2-one]] · [[07 Molecules/carbon dioxide|carbon dioxide]]


## Direct alkylation of an ester enolate: ethyl 2-methylpropanoate + LDA, then CH₃I

<div class="mx-meta"><b>acid–base, SN2</b> · LDA, CH₃I · THF, −78 °C, then CH₃I · §22.7</div>
<div class="mx-eq">(CH₃)₂CHCO₂Et → (CH₃)₃CCO₂Et (ethyl 2,2-dimethylpropanoate, 87%)</div>

Monocarbonyl compounds (pKa 19–25) need LDA in an aprotic solvent for complete enolate formation; the enolate is then methylated by SN2 on iodomethane.

> [!why] Key points
> Ketones, esters, nitriles and lactones are alkylated this way; aldehydes are not (their enolates undergo aldol condensation instead).
> Unsymmetrical ketones (2-methylcyclohexanone) alkylate mainly at the less hindered α carbon.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch22-lda-alkylation-ester"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: LDA forms the ester enolate
> ![[mech-ch22-lda-alkylation-ester-s1-a4d1fa4571.svg]]
> > [!step] Electrons
> > LDA removes the single α H; the ester enolate forms completely because diisopropylamine (pKa 36) is a much weaker acid than the ester (pKa 25).
>
> *3D:* [[07 Molecules/ethyl 2-methylpropanoate|ethyl 2-methylpropanoate]] · [[07 Molecules/lithium diisopropylamide (LDA, anion)|diisopropylamide (LDA)]]
>
>
> ### Step 2: SN2 methylation
> ![[mech-ch22-lda-alkylation-ester-s2-af9ab41267.svg]]
> > [!step] Electrons
> > The enolate π bond (pushed by the O⁻ lone pair) attacks the CH₃ of iodomethane; I⁻ leaves (SN2).
>
> *3D:* [[07 Molecules/ester enolate (4390)|ester enolate]] · [[07 Molecules/iodomethane|iodomethane]] · [[07 Molecules/SN2 TS at CH₃|SN2 TS at CH₃]] · [[07 Molecules/ethyl 2,2-dimethylpropanoate|ethyl 2,2-dimethylpropanoate]]


## Biological C-methylation of indolylpyruvate by SAM (indolmycin biosynthesis)

<div class="mx-meta"><b>biological / enzymatic, SN2, tautomerism</b> · S-adenosylmethionine (SAM), enzyme acid/base groups · enzyme active site, pH ≈ 7 · §22.7</div>
<div class="mx-eq">indolylpyruvate + SAM → 3-(indol-3-yl)-2-oxobutanoate + S-adenosylhomocysteine</div>

An enzyme base removes the acidic α H (next to the ketone C=O) while an acid protonates O, giving an enol; the enol then attacks the CH₃ of SAM's sulfonium ion in an SN2 step as a base removes the O–H proton. The 'enolate' is never free in water.

> [!why] Key points
> SAM is nature's CH₃I: the positively charged sulfur makes the methyl carbon strongly electrophilic and the thioether is a good leaving group (Section 11.6).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch22-indolmycin-sam-methylation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Enzyme-catalysed enol formation
> ![[mech-ch22-indolmycin-sam-methylation-s1-9973fcb64f.svg]]
> > [!step] Electrons
> > Truncated model: a basic enzyme residue (modelled as CH₃NH₂) removes the α H while an acidic residue (CH₃NH₃⁺) protonates the carbonyl O, so the enol forms in one concerted acid/base step.
>
> *3D:* [[07 Molecules/indolylpyruvate|indolylpyruvate]] · [[07 Molecules/enzyme acid H–A (modelled as methylammonium)|acidic residue (truncated model)]] · [[07 Molecules/methylamine (truncated model of the lysine side chain)|basic residue (truncated model)]]
>
>
> ### Step 2: Enol attacks the methyl group of SAM (SN2)
> ![[mech-ch22-indolmycin-sam-methylation-s2-eff8840694.svg]]
> > [!step] Electrons
> > A base removes the enol O–H proton; the electrons flow into the C=O and the C=C attacks the electrophilic CH₃ of the sulfonium ion, displacing the neutral thioether (S-adenosylhomocysteine) by SN2.
>
> *3D:* [[07 Molecules/enol of indolylpyruvate|enol of indolylpyruvate]] · [[07 Molecules/SAM sulfonium (truncated model)|SAM sulfonium (truncated model)]] · [[07 Molecules/SN2 TS at the SAM methyl|SN2 TS at the SAM methyl]] · [[07 Molecules/3-(indol-3-yl)-2-oxobutanoate|3-(indol-3-yl)-2-oxobutanoate]]


## Barbiturate synthesis: diethyl diethylmalonate + urea → barbital

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), condensation</b> · urea, NaOEt · NaOEt in ethanol, reflux · §22 Chemistry Matters</div>
<div class="mx-eq">(EtO₂C)₂C(CH₂CH₃)₂ + (H₂N)₂C=O → 5,5-diethylbarbituric acid (barbital) + 2 EtOH</div>

Twofold nucleophilic acyl substitution: each NH₂ of urea (made more nucleophilic by ethoxide) adds to an ester C=O and ethoxide is expelled, closing a six-membered ring.

> [!why] Key points
> Different barbiturates (amobarbital, pentobarbital, secobarbital) differ only in the two alkyl groups put on by the malonic ester alkylations; thiourea instead of urea gives thiobarbiturates (thiopental, Problem 22-63).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch22-barbiturate-formation"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: Ethoxide deprotonates urea
> ![[mech-ch22-barbiturate-formation-s1-83aa7ab237.svg]]
> > [!step] Electrons
> > Ethoxide removes an N–H proton (urea N–H, pKa ≈ 26, is activated by the C=O); the urea anion is a much better nucleophile.
>
> *3D:* [[07 Molecules/urea|urea]] · [[07 Molecules/ethoxide (zinc-bound in the enzyme)|ethoxide ion]]
>
>
> ### Step 2: Urea N adds to an ester carbonyl
> ![[mech-ch22-barbiturate-formation-s2-a1a9a5e3ae.svg]]
> > [!step] Electrons
> > The N⁻ lone pair attacks the δ+ ester carbonyl C; the π electrons go onto O (tetrahedral alkoxide intermediate).
>
> *3D:* [[07 Molecules/diethyl 2,2-diethylpropanedioate|diethyl 2,2-diethylpropanedioate]]
>
>
> ### Step 3: Ethoxide is expelled
> ![[mech-ch22-barbiturate-formation-s3-c137a385d7.svg]]
> > [!step] Electrons
> > The alkoxide reforms C=O and EtO⁻ leaves: first amide (N-acylurea) bond made, ethoxide regenerated.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (0968)|tetrahedral intermediate]]
>
>
> ### Step 4: Intramolecular attack of the second NH₂ (ring closure)
> ![[mech-ch22-barbiturate-formation-s4-c4a7e90aa8.svg]]
> > [!step] Electrons
> > The remaining NH₂ attacks the second ester C=O, forming a six-membered ring tetrahedral intermediate (proton transfers via EtO⁻/EtOH follow).
>
> *3D:* [[07 Molecules/N-acylurea intermediate|N-acylurea intermediate]]
>
>
> ### Step 5: Loss of ethoxide gives barbital
> ![[mech-ch22-barbiturate-formation-s5-fcb0df0366.svg]]
> > [!step] Electrons
> > After proton transfer from N⁺, the alkoxide reforms C=O and expels EtO⁻, completing the barbiturate ring.
>
> *3D:* [[07 Molecules/cyclic tetrahedral intermediate (ab4d)|cyclic tetrahedral intermediate]] · [[07 Molecules/5,5-diethylbarbituric acid (barbital)|5,5-diethylbarbituric acid (barbital)]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
