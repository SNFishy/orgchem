---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 17
page: "mechanisms"
mechanisms: 21
tags: ["oc/ch17", "oc/mechanisms", "mech/acid-base", "mech/biological-enzymatic", "mech/e1", "mech/e1cb", "mech/e2", "mech/electrophilic-aromatic-substitution", "mech/elimination-other", "mech/nucleophilic-addition", "mech/organometallic", "mech/oxidation", "mech/rearrangement", "mech/reduction", "mech/sn1", "mech/sn2"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 17"]]})
```

> [!tabs]
> [[17 Source Notes|Source]] [[17 Simple Notes|Simple]] **Mechanisms** [[17 Flashcards|Flashcards]] [[17 Practice Questions|Questions]] [[17 Exam Paper|Paper]] [[17 Definitions|Defs]] [[17 Equations|Eqns]] [[16 Mechanisms|◀ 16]] [[18 Mechanisms|18 ▶]]

# 17 · Mechanisms

> [!lede]
> Every mechanism in chapter 17, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 17, strip: true})
```

> [!hero] 21 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (21)
> - [[#Deprotonation of phenol by hydroxide and delocalisation in the phenoxide ion|Deprotonation of phenol by hydroxide and delocalisation in the phenoxide ion]]
> - [[#Reduction of cyclohexanone by NaBH₄ (hydride addition then protonation)|Reduction of cyclohexanone by NaBH₄ (hydride addition then protonation)]]
> - [[#Biological reduction of acetoacetyl ACP by NADPH|Biological reduction of acetoacetyl ACP by NADPH]]
> - [[#Grignard addition: ethylmagnesium bromide + acetophenone → 2-phenylbutan-2-ol|Grignard addition: ethylmagnesium bromide + acetophenone → 2-phenylbutan-2-ol]]
> - [[#Grignard reagent destroyed by a carboxylic acid (acid–base reaction)|Grignard reagent destroyed by a carboxylic acid (acid–base reaction)]]
> - [[#SN1 conversion of 2-methylpropan-2-ol into 2-chloro-2-methylpropane with HCl|SN1 conversion of 2-methylpropan-2-ol into 2-chloro-2-methylpropane with HCl]]
> - [[#Conversion of propan-1-ol into 1-chloropropane with SOCl₂ (chlorosulfite, then SN2)|Conversion of propan-1-ol into 1-chloropropane with SOCl₂ (chlorosulfite, then SN2)]]
> - [[#Conversion of butan-1-ol into 1-bromobutane with PBr₃ (dibromophosphite, then SN2)|Conversion of butan-1-ol into 1-bromobutane with PBr₃ (dibromophosphite, then SN2)]]
> - [[#Tosylation of propan-1-ol (TsCl, pyridine) and SN2 displacement of the tosylate by bromide|Tosylation of propan-1-ol (TsCl, pyridine) and SN2 displacement of the tosylate by bromide]]
> - [[#Acid-catalysed (E1) dehydration of 1-methylcyclohexanol|Acid-catalysed (E1) dehydration of 1-methylcyclohexanol]]
> - [[#Dehydration of cyclohexanol with POCl₃ in pyridine (E2)|Dehydration of cyclohexanol with POCl₃ in pyridine (E2)]]
> - [[#Biological E1cB dehydration of 5-dehydroquinate to 5-dehydroshikimate|Biological E1cB dehydration of 5-dehydroquinate to 5-dehydroshikimate]]
> - [[#Dess–Martin periodinane oxidation of ethanol to ethanal|Dess–Martin periodinane oxidation of ethanol to ethanal]]
> - [[#Cr(VI) (CrO₃) oxidation of a primary alcohol via a chromate ester|Cr(VI) (CrO₃) oxidation of a primary alcohol via a chromate ester]]
> - [[#Biological oxidation of sn-glycerol 3-phosphate by NAD⁺|Biological oxidation of sn-glycerol 3-phosphate by NAD⁺]]
> - [[#Protection of cyclohexanol as a TMS ether (Me₃SiCl, Et₃N)|Protection of cyclohexanol as a TMS ether (Me₃SiCl, Et₃N)]]
> - [[#Deprotection of cyclohexyl TMS ether with fluoride (Problem 17-16)|Deprotection of cyclohexyl TMS ether with fluoride (Problem 17-16)]]
> - [[#Acid-catalysed rearrangement of cumene hydroperoxide to phenol and propanone|Acid-catalysed rearrangement of cumene hydroperoxide to phenol and propanone]]
> - [[#Friedel–Crafts alkylation of p-cresol with 2-methylpropene (synthesis of BHT, Problem 17-17)|Friedel–Crafts alkylation of p-cresol with 2-methylpropene (synthesis of BHT, Problem 17-17)]]
> - [[#Acid dehydration of 3,3-dimethylbutan-2-ol with a methyl shift (Problem 17-25)|Acid dehydration of 3,3-dimethylbutan-2-ol with a methyl shift (Problem 17-25)]]
> - [[#Alpha cleavage of the butan-1-ol molecular ion in the mass spectrometer (m/z 31)|Alpha cleavage of the butan-1-ol molecular ion in the mass spectrometer (m/z 31)]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch17-phenol-deprotonation", "name": "Deprotonation of phenol by hydroxide and delocalisation in the phenoxide ion", "mols": [{"sdf": "07 Molecules/sdf/3db4fe6829.sdf", "svg": "07 Molecules/_svg/3db4fe6829.svg", "name": "phenol", "role": "reactant", "dashed": [], "note": "07 Molecules/phenol"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/06f6225055.sdf", "svg": "07 Molecules/_svg/06f6225055.svg", "name": "phenoxide ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/phenoxide ion"}, {"sdf": "07 Molecules/sdf/1e854e801e.sdf", "svg": "07 Molecules/_svg/1e854e801e.svg", "name": "phenoxide resonance contributor (charge on ortho C)", "role": "product", "dashed": [], "note": "07 Molecules/phenoxide resonance contributor (charge on ortho C)"}]}, {"id": "ch17-nabh4-reduction-cyclohexanone", "name": "Reduction of cyclohexanone by NaBH₄ (hydride addition then protonation)", "mols": [{"sdf": "07 Molecules/sdf/acffc76e58.sdf", "svg": "07 Molecules/_svg/acffc76e58.svg", "name": "cyclohexanone", "role": "reactant", "dashed": [], "note": "07 Molecules/cyclohexanone"}, {"sdf": "07 Molecules/sdf/cb604580a5.sdf", "svg": "07 Molecules/_svg/cb604580a5.svg", "name": "borohydride ion (from NaBH₄)", "role": "reagent", "dashed": [], "note": "07 Molecules/tetrahydridoborate ion (from NaBH4)"}, {"sdf": "07 Molecules/sdf/d0150c36ec.sdf", "svg": "07 Molecules/_svg/d0150c36ec.svg", "name": "Hydride-transfer TS", "role": "transition state", "dashed": [[0, 1], [1, 2]], "note": "07 Molecules/Hydride-transfer TS"}, {"sdf": "07 Molecules/sdf/3f6ca4dcf3.sdf", "svg": "07 Molecules/_svg/3f6ca4dcf3.svg", "name": "cyclohexoxide (alkoxide) ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/cyclohexoxide (alkoxide) ion"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "reagent", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/bf85c3bf8f.sdf", "svg": "07 Molecules/_svg/bf85c3bf8f.svg", "name": "cyclohexanol", "role": "product", "dashed": [], "note": "07 Molecules/cyclohexanol"}]}, {"id": "ch17-nadph-reduction-acetoacetyl-acp", "name": "Biological reduction of acetoacetyl ACP by NADPH", "mols": [{"sdf": "07 Molecules/sdf/6f99667765.sdf", "svg": "07 Molecules/_svg/6f99667765.svg", "name": "NADPH (truncated model: N-methyl dihydronicotinamide)", "role": "reagent", "dashed": [], "note": "07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)"}, {"sdf": "07 Molecules/sdf/cd7c5c1280.sdf", "svg": "07 Molecules/_svg/cd7c5c1280.svg", "name": "acetoacetyl ACP (truncated model: S-methyl thioester)", "role": "reactant", "dashed": [], "note": "07 Molecules/acetoacetyl ACP (truncated model - S-methyl thioester)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "enzyme acid H–A (modelled as H₃O⁺)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/926f07b4ab.sdf", "svg": "07 Molecules/_svg/926f07b4ab.svg", "name": "β-hydroxybutyryl ACP (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/S-methyl 3-hydroxybutanethioate (truncated model of 3-hydroxybutyryl A"}, {"sdf": "07 Molecules/sdf/6151129c3c.sdf", "svg": "07 Molecules/_svg/6151129c3c.svg", "name": "NADP⁺ (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)"}]}, {"id": "ch17-grignard-addition-ketone", "name": "Grignard addition: ethylmagnesium bromide + acetophenone → 2-phenylbutan-2-ol", "mols": [{"sdf": "07 Molecules/sdf/bdcf2ae499.sdf", "svg": "07 Molecules/_svg/bdcf2ae499.svg", "name": "ethylmagnesium bromide", "role": "reagent", "dashed": [], "note": "07 Molecules/ethylmagnesium bromide (Grignard reagent)"}, {"sdf": "07 Molecules/sdf/33134a8efc.sdf", "svg": "07 Molecules/_svg/33134a8efc.svg", "name": "acetophenone (1-phenylethanone)", "role": "reactant", "dashed": [], "note": "07 Molecules/1-phenylethan-1-one (acetophenone)"}, {"sdf": "07 Molecules/sdf/f83a803a93.sdf", "svg": "07 Molecules/_svg/f83a803a93.svg", "name": "magnesium alkoxide (shown as the free alkoxide)", "role": "intermediate", "dashed": [], "note": "07 Molecules/magnesium alkoxide (shown as the free alkoxide)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "reagent", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/c26cf47a61.sdf", "svg": "07 Molecules/_svg/c26cf47a61.svg", "name": "2-phenylbutan-2-ol", "role": "product", "dashed": [], "note": "07 Molecules/2-phenylbutan-2-ol"}]}, {"id": "ch17-grignard-carboxylic-acid", "name": "Grignard reagent destroyed by a carboxylic acid (acid–base reaction)", "mols": [{"sdf": "07 Molecules/sdf/546db3f6fe.sdf", "svg": "07 Molecules/_svg/546db3f6fe.svg", "name": "methylmagnesium bromide", "role": "reagent", "dashed": [], "note": "07 Molecules/methylmagnesium bromide"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic acid", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/32096c2e0e.sdf", "svg": "07 Molecules/_svg/32096c2e0e.svg", "name": "methane", "role": "product", "dashed": [], "note": "07 Molecules/methane"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate ion (as BrMg⁺ salt)", "role": "product", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}]}, {"id": "ch17-sn1-tertiary-alcohol-hcl", "name": "SN1 conversion of 2-methylpropan-2-ol into 2-chloro-2-methylpropane with HCl", "mols": [{"sdf": "07 Molecules/sdf/8ec5351bef.sdf", "svg": "07 Molecules/_svg/8ec5351bef.svg", "name": "2-methylpropan-2-ol", "role": "reactant", "dashed": [], "note": "07 Molecules/2-methylpropan-2-ol"}, {"sdf": "07 Molecules/sdf/d0375f5ac5.sdf", "svg": "07 Molecules/_svg/d0375f5ac5.svg", "name": "hydrogen chloride", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen chloride (Brønsted–Lowry acid)"}, {"sdf": "07 Molecules/sdf/cec726d448.sdf", "svg": "07 Molecules/_svg/cec726d448.svg", "name": "protonated alcohol (alkyloxonium ion)", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated 2-methylpropan-2-ol (oxonium ion)"}, {"sdf": "07 Molecules/sdf/53fefef02a.sdf", "svg": "07 Molecules/_svg/53fefef02a.svg", "name": "C–O heterolysis TS", "role": "transition state", "dashed": [[1, 4]], "note": "07 Molecules/C–O heterolysis TS (53fe)"}, {"sdf": "07 Molecules/sdf/c0f2e6b5d4.sdf", "svg": "07 Molecules/_svg/c0f2e6b5d4.svg", "name": "tert-butyl (2-methylpropan-2-yl) cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-methylpropan-2-yl (tert-butyl) cation"}, {"sdf": "07 Molecules/sdf/825a95e02d.sdf", "svg": "07 Molecules/_svg/825a95e02d.svg", "name": "chloride ion", "role": "reagent", "dashed": [], "note": "07 Molecules/chloride ion – conjugate base"}, {"sdf": "07 Molecules/sdf/45924ab309.sdf", "svg": "07 Molecules/_svg/45924ab309.svg", "name": "2-chloro-2-methylpropane", "role": "product", "dashed": [], "note": "07 Molecules/2-chloro-2-methylpropane"}]}, {"id": "ch17-socl2-sn2", "name": "Conversion of propan-1-ol into 1-chloropropane with SOCl₂ (chlorosulfite, then SN2)", "mols": [{"sdf": "07 Molecules/sdf/59d8b57bbf.sdf", "svg": "07 Molecules/_svg/59d8b57bbf.svg", "name": "propan-1-ol", "role": "reactant", "dashed": [], "note": "07 Molecules/propan-1-ol"}, {"sdf": "07 Molecules/sdf/51ef0f7d6a.sdf", "svg": "07 Molecules/_svg/51ef0f7d6a.svg", "name": "thionyl chloride", "role": "reagent", "dashed": [], "note": "07 Molecules/thionyl chloride"}, {"sdf": "07 Molecules/sdf/72cf6bb9b8.sdf", "svg": "07 Molecules/_svg/72cf6bb9b8.svg", "name": "protonated chlorosulfite", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated chlorosulfite"}, {"sdf": "07 Molecules/sdf/6e858b26e5.sdf", "svg": "07 Molecules/_svg/6e858b26e5.svg", "name": "pyridine", "role": "reagent", "dashed": [], "note": "07 Molecules/pyridine"}, {"sdf": "07 Molecules/sdf/823898c432.sdf", "svg": "07 Molecules/_svg/823898c432.svg", "name": "propyl chlorosulfite", "role": "intermediate", "dashed": [], "note": "07 Molecules/propyl chlorosulfite"}, {"sdf": "07 Molecules/sdf/825a95e02d.sdf", "svg": "07 Molecules/_svg/825a95e02d.svg", "name": "chloride ion", "role": "reagent", "dashed": [], "note": "07 Molecules/chloride ion – conjugate base"}, {"sdf": "07 Molecules/sdf/e270993fc2.sdf", "svg": "07 Molecules/_svg/e270993fc2.svg", "name": "SN2 TS (Cl···C···O)", "role": "transition state", "dashed": [[0, 1], [1, 4]], "note": "07 Molecules/SN2 TS (Cl···C···O)"}, {"sdf": "07 Molecules/sdf/35d94655f8.sdf", "svg": "07 Molecules/_svg/35d94655f8.svg", "name": "1-chloropropane", "role": "product", "dashed": [], "note": "07 Molecules/1-chloropropane"}, {"sdf": "07 Molecules/sdf/43a75e4a55.sdf", "svg": "07 Molecules/_svg/43a75e4a55.svg", "name": "sulfur dioxide", "role": "product", "dashed": [], "note": "07 Molecules/sulfur dioxide"}]}, {"id": "ch17-pbr3-sn2", "name": "Conversion of butan-1-ol into 1-bromobutane with PBr₃ (dibromophosphite, then SN2)", "mols": [{"sdf": "07 Molecules/sdf/069ca54449.sdf", "svg": "07 Molecules/_svg/069ca54449.svg", "name": "butan-1-ol", "role": "reactant", "dashed": [], "note": "07 Molecules/butan-1-ol"}, {"sdf": "07 Molecules/sdf/e5914e5640.sdf", "svg": "07 Molecules/_svg/e5914e5640.svg", "name": "phosphorus tribromide", "role": "reagent", "dashed": [], "note": "07 Molecules/phosphorus tribromide"}, {"sdf": "07 Molecules/sdf/19136ea075.sdf", "svg": "07 Molecules/_svg/19136ea075.svg", "name": "protonated dibromophosphite", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated dibromophosphite"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/bromide ion"}, {"sdf": "07 Molecules/sdf/40cb18fd31.sdf", "svg": "07 Molecules/_svg/40cb18fd31.svg", "name": "SN2 TS (Br···C···O)", "role": "transition state", "dashed": [[0, 1], [1, 5]], "note": "07 Molecules/SN2 TS (Br···C···O) (40cb)"}, {"sdf": "07 Molecules/sdf/5e882c2448.sdf", "svg": "07 Molecules/_svg/5e882c2448.svg", "name": "1-bromobutane", "role": "product", "dashed": [], "note": "07 Molecules/1-bromobutane"}, {"sdf": "07 Molecules/sdf/a474aeb32a.sdf", "svg": "07 Molecules/_svg/a474aeb32a.svg", "name": "HOPBr₂ (reacts with two more ROH → H₃PO₃)", "role": "product", "dashed": [], "note": "07 Molecules/dibromophosphorous acid (HOPBr2)"}]}, {"id": "ch17-tosylation-and-sn2", "name": "Tosylation of propan-1-ol (TsCl, pyridine) and SN2 displacement of the tosylate by bromide", "mols": [{"sdf": "07 Molecules/sdf/59d8b57bbf.sdf", "svg": "07 Molecules/_svg/59d8b57bbf.svg", "name": "propan-1-ol", "role": "reactant", "dashed": [], "note": "07 Molecules/propan-1-ol"}, {"sdf": "07 Molecules/sdf/d08c7dda2a.sdf", "svg": "07 Molecules/_svg/d08c7dda2a.svg", "name": "p-toluenesulfonyl chloride (TsCl)", "role": "reagent", "dashed": [], "note": "07 Molecules/p-toluenesulfonyl chloride (TsCl)"}, {"sdf": "07 Molecules/sdf/3f9e5e10f0.sdf", "svg": "07 Molecules/_svg/3f9e5e10f0.svg", "name": "protonated tosylate", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated tosylate"}, {"sdf": "07 Molecules/sdf/6e858b26e5.sdf", "svg": "07 Molecules/_svg/6e858b26e5.svg", "name": "pyridine", "role": "reagent", "dashed": [], "note": "07 Molecules/pyridine"}, {"sdf": "07 Molecules/sdf/a03450984c.sdf", "svg": "07 Molecules/_svg/a03450984c.svg", "name": "propyl tosylate", "role": "intermediate", "dashed": [], "note": "07 Molecules/propyl tosylate"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/bromide ion"}, {"sdf": "07 Molecules/sdf/7ad7c66fdd.sdf", "svg": "07 Molecules/_svg/7ad7c66fdd.svg", "name": "SN2 TS (Br···C···O)", "role": "transition state", "dashed": [[0, 1], [1, 4]], "note": "07 Molecules/SN2 TS (Br···C···O) (7ad7)"}, {"sdf": "07 Molecules/sdf/aa6ec7b721.sdf", "svg": "07 Molecules/_svg/aa6ec7b721.svg", "name": "1-bromopropane", "role": "product", "dashed": [], "note": "07 Molecules/1-bromopropane"}, {"sdf": "07 Molecules/sdf/46a47f2464.sdf", "svg": "07 Molecules/_svg/46a47f2464.svg", "name": "tosylate anion", "role": "product", "dashed": [], "note": "07 Molecules/tosylate ion"}]}, {"id": "ch17-e1-dehydration-1-methylcyclohexanol", "name": "Acid-catalysed (E1) dehydration of 1-methylcyclohexanol", "mols": [{"sdf": "07 Molecules/sdf/2da32db796.sdf", "svg": "07 Molecules/_svg/2da32db796.svg", "name": "1-methylcyclohexan-1-ol", "role": "reactant", "dashed": [], "note": "07 Molecules/1-methylcyclohexan-1-ol"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid catalyst)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/891edbb623.sdf", "svg": "07 Molecules/_svg/891edbb623.svg", "name": "protonated alcohol", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated 1-methylcyclohexan-1-ol"}, {"sdf": "07 Molecules/sdf/9ccdf7e3c4.sdf", "svg": "07 Molecules/_svg/9ccdf7e3c4.svg", "name": "C–O heterolysis TS", "role": "transition state", "dashed": [[1, 2]], "note": "07 Molecules/C–O heterolysis TS (9ccd)"}, {"sdf": "07 Molecules/sdf/6633fcc937.sdf", "svg": "07 Molecules/_svg/6633fcc937.svg", "name": "1-methylcyclohexyl cation (3°)", "role": "intermediate", "dashed": [], "note": "07 Molecules/1-methylcyclohexyl cation (3°)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water (base)", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/97e077be4d.sdf", "svg": "07 Molecules/_svg/97e077be4d.svg", "name": "1-methylcyclohexene", "role": "product", "dashed": [], "note": "07 Molecules/1-methylcyclohexene"}]}, {"id": "ch17-pocl3-e2-dehydration", "name": "Dehydration of cyclohexanol with POCl₃ in pyridine (E2)", "mols": [{"sdf": "07 Molecules/sdf/bf85c3bf8f.sdf", "svg": "07 Molecules/_svg/bf85c3bf8f.svg", "name": "cyclohexanol", "role": "reactant", "dashed": [], "note": "07 Molecules/cyclohexanol"}, {"sdf": "07 Molecules/sdf/e274b4e6e0.sdf", "svg": "07 Molecules/_svg/e274b4e6e0.svg", "name": "phosphorus oxychloride", "role": "reagent", "dashed": [], "note": "07 Molecules/phosphorus oxychloride"}, {"sdf": "07 Molecules/sdf/ac3b9cb032.sdf", "svg": "07 Molecules/_svg/ac3b9cb032.svg", "name": "protonated dichlorophosphate", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated dichlorophosphate"}, {"sdf": "07 Molecules/sdf/6e858b26e5.sdf", "svg": "07 Molecules/_svg/6e858b26e5.svg", "name": "pyridine", "role": "reagent", "dashed": [], "note": "07 Molecules/pyridine"}, {"sdf": "07 Molecules/sdf/1a402becec.sdf", "svg": "07 Molecules/_svg/1a402becec.svg", "name": "cyclohexyl dichlorophosphate", "role": "intermediate", "dashed": [], "note": "07 Molecules/cyclohexyl dichlorophosphate"}, {"sdf": "07 Molecules/sdf/e57d0919eb.sdf", "svg": "07 Molecules/_svg/e57d0919eb.svg", "name": "E2 TS (anti-periplanar)", "role": "transition state", "dashed": [[2, 3], [3, 4], [1, 0]], "note": "07 Molecules/E2 TS (anti-periplanar)"}, {"sdf": "07 Molecules/sdf/36a45fa1e3.sdf", "svg": "07 Molecules/_svg/36a45fa1e3.svg", "name": "cyclohexene", "role": "product", "dashed": [], "note": "07 Molecules/cyclohexene"}, {"sdf": "07 Molecules/sdf/7bf88fb318.sdf", "svg": "07 Molecules/_svg/7bf88fb318.svg", "name": "dichlorophosphate anion", "role": "product", "dashed": [], "note": "07 Molecules/dichlorophosphate anion"}]}, {"id": "ch17-e1cb-dehydroquinate", "name": "Biological E1cB dehydration of 5-dehydroquinate to 5-dehydroshikimate", "mols": [{"sdf": "07 Molecules/sdf/b3b3f1f880.sdf", "svg": "07 Molecules/_svg/b3b3f1f880.svg", "name": "5-dehydroquinate (stereochemistry omitted)", "role": "reactant", "dashed": [], "note": "07 Molecules/5-dehydroquinate (stereochemistry omitted)"}, {"sdf": "07 Molecules/sdf/5065f3689a.sdf", "svg": "07 Molecules/_svg/5065f3689a.svg", "name": "enzyme base B: (modelled as methylamine)", "role": "catalyst", "dashed": [], "note": "07 Molecules/methylamine (truncated model of the lysine side chain)"}, {"sdf": "07 Molecules/sdf/14b6a39582.sdf", "svg": "07 Molecules/_svg/14b6a39582.svg", "name": "enolate (anion) intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/enolate (anion) intermediate"}, {"sdf": "07 Molecules/sdf/e86672e710.sdf", "svg": "07 Molecules/_svg/e86672e710.svg", "name": "enzyme acid H–A (modelled as methylammonium)", "role": "catalyst", "dashed": [], "note": "07 Molecules/enzyme acid H–A (modelled as methylammonium)"}, {"sdf": "07 Molecules/sdf/eb23cfec1f.sdf", "svg": "07 Molecules/_svg/eb23cfec1f.svg", "name": "5-dehydroshikimate", "role": "product", "dashed": [], "note": "07 Molecules/5-dehydroshikimate"}]}, {"id": "ch17-dess-martin-oxidation", "name": "Dess–Martin periodinane oxidation of ethanol to ethanal", "mols": [{"sdf": "07 Molecules/sdf/89b394fd02.sdf", "svg": "07 Molecules/_svg/89b394fd02.svg", "name": "ethanol", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanol (H₄ = pro-R hydrogen)"}, {"sdf": "07 Molecules/sdf/25b2bfbb58.sdf", "svg": "07 Molecules/_svg/25b2bfbb58.svg", "name": "Dess–Martin periodinane (I(V))", "role": "reagent", "dashed": [], "note": "07 Molecules/Dess–Martin periodinane (I(V))"}, {"sdf": "07 Molecules/sdf/62ba8c83fa.sdf", "svg": "07 Molecules/_svg/62ba8c83fa.svg", "name": "protonated periodinane", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated periodinane"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate ion", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/fd0c46afd2.sdf", "svg": "07 Molecules/_svg/fd0c46afd2.svg", "name": "alkoxy periodinane intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/alkoxy periodinane intermediate"}, {"sdf": "07 Molecules/sdf/df269a697b.sdf", "svg": "07 Molecules/_svg/df269a697b.svg", "name": "ethanal", "role": "product", "dashed": [], "note": "07 Molecules/ethanal (acetaldehyde)"}, {"sdf": "07 Molecules/sdf/1a34ed0836.sdf", "svg": "07 Molecules/_svg/1a34ed0836.svg", "name": "reduced iodinane (I(III))", "role": "product", "dashed": [], "note": "07 Molecules/reduced iodinane (I(III))"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic acid", "role": "product", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}]}, {"id": "ch17-chromate-oxidation", "name": "Cr(VI) (CrO₃) oxidation of a primary alcohol via a chromate ester", "mols": [{"sdf": "07 Molecules/sdf/89b394fd02.sdf", "svg": "07 Molecules/_svg/89b394fd02.svg", "name": "ethanol", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanol (H₄ = pro-R hydrogen)"}, {"sdf": "07 Molecules/sdf/869ed9da47.sdf", "svg": "07 Molecules/_svg/869ed9da47.svg", "name": "chromium(VI) oxide", "role": "reagent", "dashed": [], "note": "07 Molecules/chromium(VI) oxide"}, {"sdf": "07 Molecules/sdf/27538c0a64.sdf", "svg": "07 Molecules/_svg/27538c0a64.svg", "name": "zwitterionic adduct", "role": "intermediate", "dashed": [], "note": "07 Molecules/zwitterionic adduct (2753)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water (base)", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/dc6ab1a8f4.sdf", "svg": "07 Molecules/_svg/dc6ab1a8f4.svg", "name": "chromate ester", "role": "intermediate", "dashed": [], "note": "07 Molecules/chromate ester"}, {"sdf": "07 Molecules/sdf/df269a697b.sdf", "svg": "07 Molecules/_svg/df269a697b.svg", "name": "ethanal", "role": "product", "dashed": [], "note": "07 Molecules/ethanal (acetaldehyde)"}, {"sdf": "07 Molecules/sdf/cd157748a7.sdf", "svg": "07 Molecules/_svg/cd157748a7.svg", "name": "CrO₃²⁻ (reduced chromium)", "role": "product", "dashed": [], "note": "07 Molecules/CrO₃²⁻ (reduced chromium)"}]}, {"id": "ch17-nad-oxidation-glycerol-phosphate", "name": "Biological oxidation of sn-glycerol 3-phosphate by NAD⁺", "mols": [{"sdf": "07 Molecules/sdf/140459c36a.sdf", "svg": "07 Molecules/_svg/140459c36a.svg", "name": "sn-glycerol 3-phosphate", "role": "reactant", "dashed": [], "note": "07 Molecules/sn-glycerol 3-phosphate"}, {"sdf": "07 Molecules/sdf/5065f3689a.sdf", "svg": "07 Molecules/_svg/5065f3689a.svg", "name": "enzyme base B: (modelled as methylamine)", "role": "catalyst", "dashed": [], "note": "07 Molecules/methylamine (truncated model of the lysine side chain)"}, {"sdf": "07 Molecules/sdf/6151129c3c.sdf", "svg": "07 Molecules/_svg/6151129c3c.svg", "name": "NAD⁺ (truncated model: N-methylnicotinamide)", "role": "reagent", "dashed": [], "note": "07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)"}, {"sdf": "07 Molecules/sdf/71ab8480e9.sdf", "svg": "07 Molecules/_svg/71ab8480e9.svg", "name": "dihydroxyacetone phosphate", "role": "product", "dashed": [], "note": "07 Molecules/dihydroxyacetone phosphate"}, {"sdf": "07 Molecules/sdf/6f99667765.sdf", "svg": "07 Molecules/_svg/6f99667765.svg", "name": "NADH (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)"}]}, {"id": "ch17-silyl-ether-protection", "name": "Protection of cyclohexanol as a TMS ether (Me₃SiCl, Et₃N)", "mols": [{"sdf": "07 Molecules/sdf/bf85c3bf8f.sdf", "svg": "07 Molecules/_svg/bf85c3bf8f.svg", "name": "cyclohexanol", "role": "reactant", "dashed": [], "note": "07 Molecules/cyclohexanol"}, {"sdf": "07 Molecules/sdf/0bc63eb80d.sdf", "svg": "07 Molecules/_svg/0bc63eb80d.svg", "name": "chlorotrimethylsilane (TMSCl)", "role": "reagent", "dashed": [], "note": "07 Molecules/chlorotrimethylsilane (TMSCl)"}, {"sdf": "07 Molecules/sdf/9f25b66529.sdf", "svg": "07 Molecules/_svg/9f25b66529.svg", "name": "SN2-like TS at Si", "role": "transition state", "dashed": [[5, 1], [1, 0]], "note": "07 Molecules/SN2-like TS at Si"}, {"sdf": "07 Molecules/sdf/5ea325488b.sdf", "svg": "07 Molecules/_svg/5ea325488b.svg", "name": "protonated silyl ether", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated silyl ether"}, {"sdf": "07 Molecules/sdf/a30e2c5cba.sdf", "svg": "07 Molecules/_svg/a30e2c5cba.svg", "name": "triethylamine", "role": "reagent", "dashed": [], "note": "07 Molecules/triethylamine (N,N-diethylethanamine), M = 101"}, {"sdf": "07 Molecules/sdf/a308da4f74.sdf", "svg": "07 Molecules/_svg/a308da4f74.svg", "name": "cyclohexyl trimethylsilyl ether", "role": "product", "dashed": [], "note": "07 Molecules/cyclohexyl trimethylsilyl ether"}]}, {"id": "ch17-fluoride-desilylation", "name": "Deprotection of cyclohexyl TMS ether with fluoride (Problem 17-16)", "mols": [{"sdf": "07 Molecules/sdf/a308da4f74.sdf", "svg": "07 Molecules/_svg/a308da4f74.svg", "name": "cyclohexyl trimethylsilyl ether", "role": "reactant", "dashed": [], "note": "07 Molecules/cyclohexyl trimethylsilyl ether"}, {"sdf": "07 Molecules/sdf/e0bafc74c3.sdf", "svg": "07 Molecules/_svg/e0bafc74c3.svg", "name": "fluoride ion", "role": "reagent", "dashed": [], "note": "07 Molecules/fluoride ion"}, {"sdf": "07 Molecules/sdf/5951342ce6.sdf", "svg": "07 Molecules/_svg/5951342ce6.svg", "name": "pentacoordinate fluorosilicate", "role": "intermediate", "dashed": [], "note": "07 Molecules/pentacoordinate fluorosilicate"}, {"sdf": "07 Molecules/sdf/3f6ca4dcf3.sdf", "svg": "07 Molecules/_svg/3f6ca4dcf3.svg", "name": "cyclohexoxide ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/cyclohexoxide (alkoxide) ion"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/bf85c3bf8f.sdf", "svg": "07 Molecules/_svg/bf85c3bf8f.svg", "name": "cyclohexanol", "role": "product", "dashed": [], "note": "07 Molecules/cyclohexanol"}, {"sdf": "07 Molecules/sdf/475e189cc1.sdf", "svg": "07 Molecules/_svg/475e189cc1.svg", "name": "fluorotrimethylsilane", "role": "product", "dashed": [], "note": "07 Molecules/fluorotrimethylsilane"}]}, {"id": "ch17-cumene-hydroperoxide-rearrangement", "name": "Acid-catalysed rearrangement of cumene hydroperoxide to phenol and propanone", "mols": [{"sdf": "07 Molecules/sdf/0f26ac0eb9.sdf", "svg": "07 Molecules/_svg/0f26ac0eb9.svg", "name": "cumene hydroperoxide", "role": "reactant", "dashed": [], "note": "07 Molecules/cumene hydroperoxide"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid catalyst)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/8da2a0df77.sdf", "svg": "07 Molecules/_svg/8da2a0df77.svg", "name": "protonated hydroperoxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated hydroperoxide"}, {"sdf": "07 Molecules/sdf/9c52eba2ef.sdf", "svg": "07 Molecules/_svg/9c52eba2ef.svg", "name": "2-phenoxypropan-2-yl cation (oxocarbenium)", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-phenoxypropan-2-yl cation (oxocarbenium)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/b8d606e45f.sdf", "svg": "07 Molecules/_svg/b8d606e45f.svg", "name": "protonated hemiacetal", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated hemiacetal (b8d6)"}, {"sdf": "07 Molecules/sdf/6ce6c9d827.sdf", "svg": "07 Molecules/_svg/6ce6c9d827.svg", "name": "O-protonated hemiacetal", "role": "intermediate", "dashed": [], "note": "07 Molecules/O-protonated hemiacetal"}, {"sdf": "07 Molecules/sdf/3db4fe6829.sdf", "svg": "07 Molecules/_svg/3db4fe6829.svg", "name": "phenol", "role": "product", "dashed": [], "note": "07 Molecules/phenol"}, {"sdf": "07 Molecules/sdf/a2fe2176ee.sdf", "svg": "07 Molecules/_svg/a2fe2176ee.svg", "name": "propanone (acetone)", "role": "product", "dashed": [], "note": "07 Molecules/propanone (acetone)"}]}, {"id": "ch17-bht-friedel-crafts-alkylation", "name": "Friedel–Crafts alkylation of p-cresol with 2-methylpropene (synthesis of BHT, Problem 17-17)", "mols": [{"sdf": "07 Molecules/sdf/62b5354df5.sdf", "svg": "07 Molecules/_svg/62b5354df5.svg", "name": "2-methylpropene", "role": "reagent", "dashed": [], "note": "07 Molecules/2-methylpropene"}, {"sdf": "07 Molecules/sdf/cd67f644cd.sdf", "svg": "07 Molecules/_svg/cd67f644cd.svg", "name": "phosphoric acid", "role": "catalyst", "dashed": [], "note": "07 Molecules/phosphoric acid"}, {"sdf": "07 Molecules/sdf/c0f2e6b5d4.sdf", "svg": "07 Molecules/_svg/c0f2e6b5d4.svg", "name": "tert-butyl cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-methylpropan-2-yl (tert-butyl) cation"}, {"sdf": "07 Molecules/sdf/188d8de09c.sdf", "svg": "07 Molecules/_svg/188d8de09c.svg", "name": "4-methylphenol (p-cresol)", "role": "reactant", "dashed": [], "note": "07 Molecules/4-methylphenol (truncated model of the tyrosine side chain)"}, {"sdf": "07 Molecules/sdf/66d15c3de5.sdf", "svg": "07 Molecules/_svg/66d15c3de5.svg", "name": "arenium (σ-complex) intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/arenium (σ-complex) intermediate"}, {"sdf": "07 Molecules/sdf/43d7c1e5a9.sdf", "svg": "07 Molecules/_svg/43d7c1e5a9.svg", "name": "dihydrogenphosphate ion", "role": "reagent", "dashed": [], "note": "07 Molecules/dihydrogenphosphate ion"}, {"sdf": "07 Molecules/sdf/98b7071b4f.sdf", "svg": "07 Molecules/_svg/98b7071b4f.svg", "name": "2-tert-butyl-4-methylphenol (then repeat → BHT)", "role": "product", "dashed": [], "note": "07 Molecules/2-tert-butyl-4-methylphenol (then repeat → BHT)"}]}, {"id": "ch17-dehydration-rearrangement-33-dimethylbutan-2-ol", "name": "Acid dehydration of 3,3-dimethylbutan-2-ol with a methyl shift (Problem 17-25)", "mols": [{"sdf": "07 Molecules/sdf/e44c0a281d.sdf", "svg": "07 Molecules/_svg/e44c0a281d.svg", "name": "3,3-dimethylbutan-2-ol", "role": "reactant", "dashed": [], "note": "07 Molecules/3,3-dimethylbutan-2-ol"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/5414779550.sdf", "svg": "07 Molecules/_svg/5414779550.svg", "name": "protonated alcohol", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated alcohol"}, {"sdf": "07 Molecules/sdf/1dd5a2539f.sdf", "svg": "07 Molecules/_svg/1dd5a2539f.svg", "name": "C–O heterolysis TS", "role": "transition state", "dashed": [[1, 2]], "note": "07 Molecules/C–O heterolysis TS (1dd5)"}, {"sdf": "07 Molecules/sdf/1a3829d1db.sdf", "svg": "07 Molecules/_svg/1a3829d1db.svg", "name": "3,3-dimethylbutan-2-yl cation (2°)", "role": "intermediate", "dashed": [], "note": "07 Molecules/3,3-dimethylbutan-2-yl cation (2°)"}, {"sdf": "07 Molecules/sdf/9332a32d02.sdf", "svg": "07 Molecules/_svg/9332a32d02.svg", "name": "2,3-dimethylbutan-2-yl cation (3°)", "role": "intermediate", "dashed": [], "note": "07 Molecules/2,3-dimethylbutan-2-yl cation (3°)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/cf05630f8b.sdf", "svg": "07 Molecules/_svg/cf05630f8b.svg", "name": "2,3-dimethylbut-2-ene", "role": "product", "dashed": [], "note": "07 Molecules/2,3-dimethylbut-2-ene"}]}, {"id": "ch17-ms-alpha-cleavage-butanol", "name": "Alpha cleavage of the butan-1-ol molecular ion in the mass spectrometer (m/z 31)", "mols": [{"sdf": "07 Molecules/sdf/d23c60bdb0.sdf", "svg": "07 Molecules/_svg/d23c60bdb0.svg", "name": "butan-1-ol radical cation (molecular ion, m/z 74)", "role": "reactant", "dashed": [], "note": "07 Molecules/butan-1-ol radical cation (molecular ion, m-z 74)"}, {"sdf": "07 Molecules/sdf/b0794c7da8.sdf", "svg": "07 Molecules/_svg/b0794c7da8.svg", "name": "hydroxymethylidene oxonium ion, m/z 31", "role": "product", "dashed": [], "note": "07 Molecules/hydroxymethylidene oxonium ion, m-z 31"}, {"sdf": "07 Molecules/sdf/c3319ce572.sdf", "svg": "07 Molecules/_svg/c3319ce572.svg", "name": "propyl radical (neutral, not detected)", "role": "product", "dashed": [], "note": "07 Molecules/chain-end radical (short model)"}]}]})
```


## Deprotonation of phenol by hydroxide and delocalisation in the phenoxide ion

<div class="mx-meta"><b>acid–base</b> · NaOH(aq) · dilute aqueous NaOH, room temperature · §17.2</div>
<div class="mx-eq">phenol + OH⁻ → phenoxide ion + H₂O</div>

Phenol (pKa ≈ 10) is acidic enough to be deprotonated by hydroxide (pKa of water 15.7), so phenols dissolve in NaOH(aq) whereas alcohols (pKa 16–18) do not. The phenoxide charge is delocalised onto the ortho and para carbons.

> [!why] Key points
> Electron-withdrawing groups at ortho/para (NO₂, CN, CHO) delocalise the charge further and lower pKa (4-nitrophenol 7.15).
> Electron-donating groups (CH₃, OCH₃) raise pKa.
> Alcohols need much stronger bases (NaH, NaNH₂, Na metal) to make alkoxides.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch17-phenol-deprotonation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Hydroxide removes the O–H proton
> ![[mech-ch17-phenol-deprotonation-s1-604a768030.svg]]
> > [!step] Electrons
> > A lone pair on hydroxide forms a bond to the phenolic H; the O–H bonding pair moves onto the phenol oxygen, giving the phenoxide ion and water. The equilibrium lies well to the right because phenol (pKa 9.9) is a stronger acid than water (pKa 15.7).
>
> *3D:* [[07 Molecules/phenol|phenol]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]]
>
>
> ### Step 2: Delocalisation of the negative charge (resonance, not a real step)
> ![[mech-ch17-phenol-deprotonation-s2-aaad635f07.svg]]
> > [!step] Electrons
> > A lone pair on O⁻ forms a C=O π bond and the ring C=C π electrons move onto the ortho carbon. Further pushes put the charge on the other ortho carbon and the para carbon, so the charge is spread over O and three ring carbons. This stabilises the phenoxide ion, which is why phenol is about a million times more acidic than an alcohol.
>
> *3D:* [[07 Molecules/phenoxide ion|phenoxide ion]] · [[07 Molecules/phenoxide resonance contributor (charge on ortho C)|phenoxide resonance contributor (charge on ortho C)]]


## Reduction of cyclohexanone by NaBH₄ (hydride addition then protonation)

<div class="mx-meta"><b>nucleophilic addition, reduction</b> · NaBH₄, then H₃O⁺ · NaBH₄ in ethanol or water, room temperature; then aqueous acid work-up · §17.4</div>
<div class="mx-eq">cyclohexanone + NaBH₄, then H₃O⁺ → cyclohexanol</div>

A hydride ion from BH₄⁻ adds to the electrophilic carbonyl carbon to give an alkoxide ion, which is protonated in the work-up. Aldehydes give 1° alcohols, ketones give 2° alcohols. LiAlH₄ works the same way but is far more reactive.

> [!why] Key points
> NaBH₄ reduces aldehydes and ketones only (esters very slowly, acids not at all) and does not touch C=C.
> LiAlH₄ also reduces esters and carboxylic acids to 1° alcohols (two H delivered) – full mechanism in Chapter 21.
> One hydride is added per C=O of an aldehyde/ketone; the planar C=O is attacked equally from both faces, so a new stereocentre is formed as a racemate.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch17-nabh4-reduction-cyclohexanone"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Hydride adds to the carbonyl carbon
> ![[mech-ch17-nabh4-reduction-cyclohexanone-s1-99d3f5799f.svg]]
> > [!step] Electrons
> > The B–H bonding pair is delivered as a nucleophilic hydride to the δ+ carbonyl carbon; the C=O π electrons move onto oxygen, giving a tetrahedral alkoxide ion. (BH₃ goes on to deliver its other three hydrides.)
>
> *3D:* [[07 Molecules/cyclohexanone|cyclohexanone]] · [[07 Molecules/tetrahydridoborate ion (from NaBH4)|borohydride ion (from NaBH₄)]] · [[07 Molecules/Hydride-transfer TS|Hydride-transfer TS]]
>
>
> ### Step 2: Protonation of the alkoxide
> ![[mech-ch17-nabh4-reduction-cyclohexanone-s2-35213d1a76.svg]]
> > [!step] Electrons
> > A lone pair on the alkoxide oxygen takes a proton from H₃O⁺ (or from the solvent), giving the alcohol.
>
> *3D:* [[07 Molecules/cyclohexoxide (alkoxide) ion|cyclohexoxide (alkoxide) ion]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]] · [[07 Molecules/cyclohexanol|cyclohexanol]]


## Biological reduction of acetoacetyl ACP by NADPH

<div class="mx-meta"><b>biological / enzymatic, reduction, nucleophilic addition</b> · NADPH, enzyme acid H–A · enzyme active site (fatty-acid synthesis), pH ≈ 7 · §17.4</div>
<div class="mx-eq">acetoacetyl ACP + NADPH + H⁺ → β-hydroxybutyryl ACP + NADP⁺</div>

NADPH acts as a biological hydride donor: the dihydropyridine ring pushes its pro-R hydrogen as hydride onto the ketone carbon while an acidic group in the enzyme protonates the oxygen, giving the alcohol and the aromatic pyridinium ring of NADP⁺.

> [!why] Key points
> Same two events as NaBH₄ reduction (hydride to C, proton to O) but concerted and stereospecific: the pro-R H of NADPH is transferred and only one enantiomer of the alcohol forms.
> The reverse reaction (NAD⁺ oxidation of an alcohol) is in mechanism ch17-nad-oxidation-glycerol-phosphate.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch17-nadph-reduction-acetoacetyl-acp"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Hydride transfer from NADPH with simultaneous protonation
> ![[mech-ch17-nadph-reduction-acetoacetyl-acp-s1-7ac8b03827.svg]]
> > [!step] Electrons
> > The ring-nitrogen lone pair pushes electrons through the dihydropyridine ring so that the C4–H bonding pair is delivered as hydride to the ketone carbon; the C=O π electrons move to oxygen, which takes a proton from the enzyme acid H–A. The ring becomes the aromatic pyridinium ion of NADP⁺, the driving force for hydride donation.
>
> *3D:* [[07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)|NADPH (truncated model: N-methyl dihydronicotinamide)]] · [[07 Molecules/acetoacetyl ACP (truncated model - S-methyl thioester)|acetoacetyl ACP (truncated model: S-methyl thioester)]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|enzyme acid H–A (modelled as H₃O⁺)]] · [[07 Molecules/S-methyl 3-hydroxybutanethioate (truncated model of 3-hydroxybutyryl A|β-hydroxybutyryl ACP (truncated model)]] · [[07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)|NADP⁺ (truncated model)]]


## Grignard addition: ethylmagnesium bromide + acetophenone → 2-phenylbutan-2-ol

<div class="mx-meta"><b>organometallic, nucleophilic addition</b> · CH₃CH₂MgBr, then H₃O⁺ · dry ether or THF, then dilute aqueous acid work-up · §17.5</div>
<div class="mx-eq">acetophenone + CH₃CH₂MgBr, then H₃O⁺ → 2-phenylbutan-2-ol</div>

The C–Mg bond is polarised Cδ−–Mgδ+, so the Grignard carbon behaves as a carbanion nucleophile and adds to the carbonyl carbon, forming a new C–C bond and a magnesium alkoxide; acid work-up gives the alcohol. Ketones give 3° alcohols, aldehydes 2°, methanal 1°.

> [!why] Key points
> Water/acid must be absent until step 2: Grignard reagents are strong bases and are destroyed by O–H, N–H and CO₂H groups.
> Esters add two equivalents (ketone intermediate) → 3° alcohol with two identical groups from the Grignard reagent.
> Same product from CH₃MgBr + propiophenone or PhMgBr + butan-2-one.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch17-grignard-addition-ketone"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Carbanion-like carbon adds to C=O
> ![[mech-ch17-grignard-addition-ketone-s1-b9eb97b414.svg]]
> > [!step] Electrons
> > The C–Mg bonding pair attacks the δ+ carbonyl carbon, forming the new C–C bond; the C=O π electrons move onto oxygen, giving an alkoxide (in reality an O–MgBr salt).
>
> *3D:* [[07 Molecules/ethylmagnesium bromide (Grignard reagent)|ethylmagnesium bromide]] · [[07 Molecules/1-phenylethan-1-one (acetophenone)|acetophenone (1-phenylethanone)]]
>
>
> ### Step 2: Acid work-up protonates the alkoxide
> ![[mech-ch17-grignard-addition-ketone-s2-22a0d2a018.svg]]
> > [!step] Electrons
> > A lone pair on the alkoxide oxygen takes a proton from H₃O⁺ to give the tertiary alcohol; Mg²⁺/Br⁻ go into the aqueous layer.
>
> *3D:* [[07 Molecules/magnesium alkoxide (shown as the free alkoxide)|magnesium alkoxide (shown as the free alkoxide)]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]] · [[07 Molecules/2-phenylbutan-2-ol|2-phenylbutan-2-ol]]


## Grignard reagent destroyed by a carboxylic acid (acid–base reaction)

<div class="mx-meta"><b>acid–base, organometallic</b> · CH₃MgBr, RCO₂H · ether · §17.5</div>
<div class="mx-eq">CH₃MgBr + CH₃CO₂H → CH₄ + CH₃CO₂⁻ ⁺MgBr</div>

The Grignard carbon is a very strong base (pKa of CH₄ ≈ 60), so it removes the acidic O–H proton (pKa ≈ 5) faster than it adds to C=O, giving an alkane and a magnesium carboxylate. No alcohol is formed.

> [!why] Key points
> The same reaction happens with water, alcohols, amines and terminal alkynes, which is why a Grignard reagent cannot be made from a halide that also carries –OH, –NH₂ or –CO₂H (protect the OH as a silyl ether first).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch17-grignard-carboxylic-acid"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Proton transfer from O–H to the carbanion carbon
> ![[mech-ch17-grignard-carboxylic-acid-s1-7f4168ebc1.svg]]
> > [!step] Electrons
> > The C–Mg bonding pair takes the acidic proton; the O–H bonding pair stays on oxygen, giving methane and the carboxylate salt.
>
> *3D:* [[07 Molecules/methylmagnesium bromide|methylmagnesium bromide]] · [[07 Molecules/ethanoic (acetic) acid|ethanoic acid]] · [[07 Molecules/methane|methane]] · [[07 Molecules/ethanoate (acetate) ion|ethanoate ion (as BrMg⁺ salt)]]


## SN1 conversion of 2-methylpropan-2-ol into 2-chloro-2-methylpropane with HCl

<div class="mx-meta"><b>SN1</b> · HCl · concentrated HCl, 0 °C to room temperature · §17.6</div>
<div class="mx-eq">(CH₃)₃COH + HCl → (CH₃)₃CCl + H₂O</div>

Acid protonates the OH to make water a good leaving group; loss of water (slow, rate-determining) gives the tertiary carbocation, which is captured by chloride. Only 3° (and benzylic/allylic) alcohols react quickly this way.

> [!why] Key points
> Rate = k[ROH₂⁺] – unimolecular; the rate depends on carbocation stability (3° ≫ 2° ≫ 1°).
> A chiral 3° alcohol gives a (mostly) racemic halide via the planar cation.
> E1 elimination (alkene) competes on warming.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch17-sn1-tertiary-alcohol-hcl"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Protonation of the hydroxyl oxygen
> ![[mech-ch17-sn1-tertiary-alcohol-hcl-s1-80063f78c7.svg]]
> > [!step] Electrons
> > A lone pair on the OH oxygen takes H⁺ from HCl, giving an oxonium ion (protonated alcohol) and chloride.
>
> *3D:* [[07 Molecules/2-methylpropan-2-ol|2-methylpropan-2-ol]] · [[07 Molecules/hydrogen chloride (Brønsted–Lowry acid)|hydrogen chloride]]
>
>
> ### Step 2: Loss of water gives the carbocation (rate-determining)
> ![[mech-ch17-sn1-tertiary-alcohol-hcl-s2-988835a36f.svg]]
> > [!step] Electrons
> > The C–O bond breaks heterolytically and both electrons go to oxygen, so neutral water leaves and a planar tertiary carbocation forms.
>
> *3D:* [[07 Molecules/protonated 2-methylpropan-2-ol (oxonium ion)|protonated alcohol (alkyloxonium ion)]] · [[07 Molecules/C–O heterolysis TS (53fe)|C–O heterolysis TS]]
>
>
> ### Step 3: Chloride attacks the carbocation
> ![[mech-ch17-sn1-tertiary-alcohol-hcl-s3-9f367553cc.svg]]
> > [!step] Electrons
> > A lone pair on Cl⁻ forms the new C–Cl bond to the positive carbon.
>
> *3D:* [[07 Molecules/2-methylpropan-2-yl (tert-butyl) cation|tert-butyl (2-methylpropan-2-yl) cation]] · [[07 Molecules/chloride ion – conjugate base|chloride ion]] · [[07 Molecules/2-chloro-2-methylpropane|2-chloro-2-methylpropane]]


## Conversion of propan-1-ol into 1-chloropropane with SOCl₂ (chlorosulfite, then SN2)

<div class="mx-meta"><b>SN2</b> · SOCl₂, pyridine · SOCl₂, pyridine (base), 0–25 °C · §17.6</div>
<div class="mx-eq">CH₃CH₂CH₂OH + SOCl₂ → CH₃CH₂CH₂Cl + SO₂ + HCl</div>

The alcohol oxygen attacks sulfur and displaces chloride, turning –OH into a chlorosulfite (–OSOCl), an excellent leaving group. Chloride then attacks carbon from the back side (SN2), releasing SO₂ and Cl⁻.

> [!why] Key points
> Used for 1° and 2° alcohols, which do not react cleanly with HCl.
> Both by-products (SO₂, HCl) are gases – easy work-up.
> A chiral 2° alcohol gives the chloride with inversion.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch17-socl2-sn2"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Alcohol oxygen attacks sulfur; chloride leaves
> ![[mech-ch17-socl2-sn2-s1-5cbcab8174.svg]]
> > [!step] Electrons
> > A lone pair on the alcohol O forms a bond to the electrophilic S of thionyl chloride and an S–Cl bonding pair leaves as Cl⁻ (substitution at sulfur).
>
> *3D:* [[07 Molecules/propan-1-ol|propan-1-ol]] · [[07 Molecules/thionyl chloride|thionyl chloride]]
>
>
> ### Step 2: Pyridine removes the proton → alkyl chlorosulfite
> ![[mech-ch17-socl2-sn2-s2-33fccb79a2.svg]]
> > [!step] Electrons
> > The pyridine nitrogen lone pair takes the O–H proton, leaving the neutral alkyl chlorosulfite.
>
> *3D:* [[07 Molecules/protonated chlorosulfite|protonated chlorosulfite]] · [[07 Molecules/pyridine|pyridine]]
>
>
> ### Step 3: Back-side attack by chloride (SN2)
> ![[mech-ch17-socl2-sn2-s3-5827b45973.svg]]
> > [!step] Electrons
> > Cl⁻ attacks the CH₂ carbon from the side opposite the C–O bond; the C–O bonding pair forms S=O and an S–Cl pair leaves, so the leaving group falls apart into SO₂ gas and Cl⁻. Inversion of configuration at carbon.
>
> *3D:* [[07 Molecules/propyl chlorosulfite|propyl chlorosulfite]] · [[07 Molecules/chloride ion – conjugate base|chloride ion]] · [[07 Molecules/SN2 TS (Cl···C···O)|SN2 TS (Cl···C···O)]] · [[07 Molecules/1-chloropropane|1-chloropropane]] · [[07 Molecules/sulfur dioxide|sulfur dioxide]]


## Conversion of butan-1-ol into 1-bromobutane with PBr₃ (dibromophosphite, then SN2)

<div class="mx-meta"><b>SN2</b> · PBr₃ · PBr₃ in ether, 0–35 °C · §17.6</div>
<div class="mx-eq">3 CH₃CH₂CH₂CH₂OH + PBr₃ → 3 CH₃CH₂CH₂CH₂Br + H₃PO₃</div>

The alcohol attacks phosphorus and displaces bromide; the –O(H)PBr₂ group is a good leaving group, so the released Br⁻ displaces it by back-side SN2 attack.

> [!why] Key points
> Works for 1° and 2° alcohols; no carbocation, so no rearrangement.
> All three Br atoms of PBr₃ are used.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch17-pbr3-sn2"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Alcohol oxygen attacks phosphorus; bromide leaves
> ![[mech-ch17-pbr3-sn2-s1-fb241dc5cd.svg]]
> > [!step] Electrons
> > A lone pair on O bonds to P of PBr₃ and a P–Br bonding pair leaves as Br⁻, converting OH into a protonated dibromophosphite.
>
> *3D:* [[07 Molecules/butan-1-ol|butan-1-ol]] · [[07 Molecules/phosphorus tribromide|phosphorus tribromide]]
>
>
> ### Step 2: Back-side attack by bromide (SN2)
> ![[mech-ch17-pbr3-sn2-s2-58b42e39cc.svg]]
> > [!step] Electrons
> > Br⁻ attacks the carbon bearing the leaving group from the back side; the C–O bonding pair leaves with the HOPBr₂ group. One step, inversion of configuration.
>
> *3D:* [[07 Molecules/protonated dibromophosphite|protonated dibromophosphite]] · [[07 Molecules/bromide ion|bromide ion]] · [[07 Molecules/SN2 TS (Br···C···O) (40cb)|SN2 TS (Br···C···O)]] · [[07 Molecules/1-bromobutane|1-bromobutane]] · [[07 Molecules/dibromophosphorous acid (HOPBr2)|HOPBr₂ (reacts with two more ROH → H₃PO₃)]]


## Tosylation of propan-1-ol (TsCl, pyridine) and SN2 displacement of the tosylate by bromide

<div class="mx-meta"><b>SN2, acid–base</b> · p-TsCl, pyridine, NaBr · TsCl in pyridine, 0 °C; then NaBr in a polar aprotic solvent (e.g. acetone or DMF) · §17.6</div>
<div class="mx-eq">CH₃CH₂CH₂OH → CH₃CH₂CH₂OTs → CH₃CH₂CH₂Br</div>

Only the O–H bond is broken when the tosylate forms (substitution at sulfur), so the configuration at carbon is retained. The tosylate anion is a very weak base and an excellent leaving group, so a nucleophile then displaces it by SN2 with inversion.

> [!why] Key points
> Stereochemistry (Figure 17.6): ROH → ROTs (retention) → RNu (inversion) = one inversion overall; ROH → RBr (PBr₃, inversion) → RNu (inversion) = net retention.
> TsO⁻ is the conjugate base of a strong acid (TsOH, pKa ≈ −3), so it leaves easily.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch17-tosylation-and-sn2"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Alcohol oxygen attacks sulfur; chloride leaves
> ![[mech-ch17-tosylation-and-sn2-s1-0df5a1f47b.svg]]
> > [!step] Electrons
> > A lone pair on the alcohol O attacks the sulfonyl sulfur and chloride is displaced (substitution at S). The C–O bond is not touched.
>
> *3D:* [[07 Molecules/propan-1-ol|propan-1-ol]] · [[07 Molecules/p-toluenesulfonyl chloride (TsCl)|p-toluenesulfonyl chloride (TsCl)]]
>
>
> ### Step 2: Pyridine removes the proton
> ![[mech-ch17-tosylation-and-sn2-s2-fa14abb806.svg]]
> > [!step] Electrons
> > Pyridine (solvent and base) removes the O–H proton, giving the neutral propyl tosylate and pyridinium chloride.
>
> *3D:* [[07 Molecules/protonated tosylate|protonated tosylate]] · [[07 Molecules/pyridine|pyridine]]
>
>
> ### Step 3: SN2 displacement of tosylate by bromide
> ![[mech-ch17-tosylation-and-sn2-s3-7dae18f300.svg]]
> > [!step] Electrons
> > Br⁻ attacks the carbon from the back side and the C–O bonding pair leaves with the resonance-stabilised tosylate anion (one inversion).
>
> *3D:* [[07 Molecules/propyl tosylate|propyl tosylate]] · [[07 Molecules/bromide ion|bromide ion]] · [[07 Molecules/SN2 TS (Br···C···O) (7ad7)|SN2 TS (Br···C···O)]] · [[07 Molecules/1-bromopropane|1-bromopropane]] · [[07 Molecules/tosylate ion|tosylate anion]]


## Acid-catalysed (E1) dehydration of 1-methylcyclohexanol

<div class="mx-meta"><b>E1</b> · H₂SO₄ (aq) · warm aqueous H₂SO₄ in THF (50 °C) · §17.6</div>
<div class="mx-eq">1-methylcyclohexanol → 1-methylcyclohexene + H₂O</div>

Protonation turns OH into a good leaving group; water leaves to give a tertiary carbocation (rate-determining) and a neighbouring C–H proton is lost to form the more substituted (Zaitsev) alkene.

> [!why] Key points
> Rate order 3° > 2° ≫ 1° (carbocation stability); 2° alcohols need 75% H₂SO₄ at 100 °C.
> Zaitsev product (trisubstituted ring alkene) is major; methylenecyclohexane is minor.
> Carbocation rearrangements are possible (see ch17-dehydration-rearrangement-33-dimethylbutan-2-ol).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch17-e1-dehydration-1-methylcyclohexanol"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Protonation of the alcohol
> ![[mech-ch17-e1-dehydration-1-methylcyclohexanol-s1-660f2476b8.svg]]
> > [!step] Electrons
> > Two electrons from the oxygen lone pair bond to H⁺ of H₃O⁺, giving the protonated alcohol.
>
> *3D:* [[07 Molecules/1-methylcyclohexan-1-ol|1-methylcyclohexan-1-ol]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid catalyst)]]
>
>
> ### Step 2: Loss of water (rate-determining)
> ![[mech-ch17-e1-dehydration-1-methylcyclohexanol-s2-b3419aad5a.svg]]
> > [!step] Electrons
> > The C–O bond breaks and both electrons stay on oxygen; water leaves and a tertiary carbocation forms.
>
> *3D:* [[07 Molecules/protonated 1-methylcyclohexan-1-ol|protonated alcohol]] · [[07 Molecules/C–O heterolysis TS (9ccd)|C–O heterolysis TS]]
>
>
> ### Step 3: Loss of a neighbouring proton forms the C=C
> ![[mech-ch17-e1-dehydration-1-methylcyclohexanol-s3-0a23b06ef4.svg]]
> > [!step] Electrons
> > Water removes a proton from a carbon next to C⁺; the C–H bonding pair becomes the new π bond, regenerating H₃O⁺.
>
> *3D:* [[07 Molecules/1-methylcyclohexyl cation (3°)|1-methylcyclohexyl cation (3°)]] · [[07 Molecules/water (Brønsted–Lowry base)|water (base)]] · [[07 Molecules/1-methylcyclohexene|1-methylcyclohexene]]


## Dehydration of cyclohexanol with POCl₃ in pyridine (E2)

<div class="mx-meta"><b>E2</b> · POCl₃, pyridine · POCl₃, pyridine (solvent and base), 0 °C · §17.6</div>
<div class="mx-eq">cyclohexanol → cyclohexene</div>

POCl₃ converts OH into a dichlorophosphate (–OPOCl₂), a good leaving group; pyridine then removes an anti-periplanar β-H in a one-step E2 elimination. No carbocation, so no rearrangement, and mild basic conditions.

> [!why] Key points
> Works for 2° and 3° alcohols at 0 °C – no strong acid, so acid-sensitive groups survive.
> No carbocation → no rearrangement (contrast H₂SO₄ dehydrations).
> Regiochemistry is controlled by which β-H can be anti-periplanar (Problems 17-33, 17-67).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch17-pocl3-e2-dehydration"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Alcohol attacks phosphorus; chloride leaves
> ![[mech-ch17-pocl3-e2-dehydration-s1-f28a2f8745.svg]]
> > [!step] Electrons
> > A lone pair on the OH oxygen attacks P of POCl₃ and a P–Cl bonding pair leaves as Cl⁻.
>
> *3D:* [[07 Molecules/cyclohexanol|cyclohexanol]] · [[07 Molecules/phosphorus oxychloride|phosphorus oxychloride]]
>
>
> ### Step 2: Pyridine removes the O–H proton
> ![[mech-ch17-pocl3-e2-dehydration-s2-dba184a8f4.svg]]
> > [!step] Electrons
> > Pyridine deprotonates the oxonium ion to give the neutral cyclohexyl dichlorophosphate.
>
> *3D:* [[07 Molecules/protonated dichlorophosphate|protonated dichlorophosphate]] · [[07 Molecules/pyridine|pyridine]]
>
>
> ### Step 3: E2 elimination
> ![[mech-ch17-pocl3-e2-dehydration-s3-ea2263a68c.svg]]
> > [!step] Electrons
> > In one concerted step pyridine removes a β-H, the C–H bonding pair becomes the C=C π bond and the C–O bond breaks with the dichlorophosphate anion leaving. The H and leaving group must be anti-periplanar (trans-diaxial in a ring).
>
> *3D:* [[07 Molecules/cyclohexyl dichlorophosphate|cyclohexyl dichlorophosphate]] · [[07 Molecules/pyridine|pyridine (base)]] · [[07 Molecules/E2 TS (anti-periplanar)|E2 TS (anti-periplanar)]] · [[07 Molecules/cyclohexene|cyclohexene]] · [[07 Molecules/dichlorophosphate anion|dichlorophosphate anion]]


## Biological E1cB dehydration of 5-dehydroquinate to 5-dehydroshikimate

<div class="mx-meta"><b>E1cB, biological / enzymatic</b> · enzyme base B:, enzyme acid H–A · dehydroquinase active site, pH ≈ 7 · §17.6</div>
<div class="mx-eq">5-dehydroquinate → 5-dehydroshikimate + H₂O</div>

The –OH to be lost is β to a ketone. A base removes the acidic α-H to give a stabilised enolate (carbanion), which then expels the β-OH while an acid protonates it so it leaves as water – a two-step E1cB elimination on the way to tyrosine.

> [!why] Key points
> E1cB = Elimination, unimolecular, via the conjugate Base. Needs an acidic C–H (here α to C=O) and a leaving group on the β carbon.
> The new C=C is conjugated with the C=O (an α,β-unsaturated ketone).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch17-e1cb-dehydroquinate"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Base removes the α-proton (enolate formation)
> ![[mech-ch17-e1cb-dehydroquinate-s1-7da1be4717.svg]]
> > [!step] Electrons
> > The enzyme base takes the proton α to the C=O; the C–H bonding pair moves to form C=C and the C=O π electrons move to oxygen, giving a resonance-stabilised enolate (the 'anion intermediate').
>
> *3D:* [[07 Molecules/5-dehydroquinate (stereochemistry omitted)|5-dehydroquinate (stereochemistry omitted)]] · [[07 Molecules/methylamine (truncated model of the lysine side chain)|enzyme base B: (modelled as methylamine)]]
>
>
> ### Step 2: Enolate expels the β-OH, which is protonated as it leaves
> ![[mech-ch17-e1cb-dehydroquinate-s2-eb251f592b.svg]]
> > [!step] Electrons
> > The oxygen lone pair reforms C=O, the enolate C=C electrons shift to form the new C1=C2 double bond and the C–OH bond breaks; the departing OH is protonated by the enzyme acid so neutral water is lost.
>
> *3D:* [[07 Molecules/enolate (anion) intermediate|enolate (anion) intermediate]] · [[07 Molecules/enzyme acid H–A (modelled as methylammonium)|enzyme acid H–A (modelled as methylammonium)]] · [[07 Molecules/5-dehydroshikimate|5-dehydroshikimate]]


## Dess–Martin periodinane oxidation of ethanol to ethanal

<div class="mx-meta"><b>oxidation</b> · Dess–Martin periodinane · CH₂Cl₂, room temperature · §17.7</div>
<div class="mx-eq">CH₃CH₂OH + DMP → CH₃CHO + I(III) reagent + 2 CH₃CO₂H</div>

The alcohol replaces an acetate on the I(V) reagent to give a periodinane intermediate; an acetate then removes the H on the carbinol carbon in an E2-like step, forming C=O while reduced I(III) leaves. Stops at the aldehyde (no water present).

> [!why] Key points
> The H removed is on the carbon bearing OH – so 3° alcohols (no such H) are not oxidised.
> 1° → aldehyde, 2° → ketone; mild, neutral, non-toxic alternative to Cr(VI).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch17-dess-martin-oxidation"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Ligand exchange: alcohol O attacks iodine, acetate leaves
> ![[mech-ch17-dess-martin-oxidation-s1-c55df0a009.svg]]
> > [!step] Electrons
> > A lone pair on the alcohol oxygen bonds to the I(V) centre and an I–O(acetate) bonding pair leaves as acetate.
>
> *3D:* [[07 Molecules/ethanol (H₄ = pro-R hydrogen)|ethanol]] · [[07 Molecules/Dess–Martin periodinane (I(V))|Dess–Martin periodinane (I(V))]]
>
>
> ### Step 2: Acetate removes the O–H proton
> ![[mech-ch17-dess-martin-oxidation-s2-14d65136b6.svg]]
> > [!step] Electrons
> > Acetate deprotonates the oxonium ion, giving the neutral alkoxy-periodinane intermediate and ethanoic acid.
>
> *3D:* [[07 Molecules/protonated periodinane|protonated periodinane]] · [[07 Molecules/ethanoate (acetate) ion|ethanoate ion]]
>
>
> ### Step 3: E2-like elimination: C=O forms, I(III) leaves
> ![[mech-ch17-dess-martin-oxidation-s3-1f129588c6.svg]]
> > [!step] Electrons
> > The C=O oxygen of a bound acetate removes the H on the carbinol carbon; that C–H bonding pair forms the C=O π bond, the O–I bond electrons go to iodine (I(V) → I(III)) and the acetate is released as ethanoic acid (drawn in its protonated-carbonyl resonance form).
>
> *3D:* [[07 Molecules/alkoxy periodinane intermediate|alkoxy periodinane intermediate]] · [[07 Molecules/ethanal (acetaldehyde)|ethanal]] · [[07 Molecules/reduced iodinane (I(III))|reduced iodinane (I(III))]] · [[07 Molecules/ethanoic (acetic) acid|ethanoic acid]]


## Cr(VI) (CrO₃) oxidation of a primary alcohol via a chromate ester

<div class="mx-meta"><b>oxidation</b> · CrO₃, H₃O⁺ · CrO₃ in aqueous acid (Jones reagent) or acidified K₂Cr₂O₇, warm · §17.7</div>
<div class="mx-eq">CH₃CH₂OH + CrO₃ → CH₃CHO + CrO₃²⁻ (aldehyde is then oxidised further to CH₃CO₂H in water)</div>

The alcohol adds to CrO₃ to form a chromate ester; a base then removes the H on the carbinol carbon in an E2-like step, forming C=O while a reduced chromium species leaves (Cr(VI) → Cr(IV)).

> [!why] Key points
> In aqueous acid the aldehyde forms a hydrate, RCH(OH)₂, which is oxidised again by the same mechanism → carboxylic acid; DMP (no water) stops at the aldehyde.
> Orange Cr₂O₇²⁻ → green Cr³⁺ is the A-level test for 1°/2° alcohols (and the old breathalyser).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch17-chromate-oxidation"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Alcohol oxygen adds to chromium
> ![[mech-ch17-chromate-oxidation-s1-84e8ea9073.svg]]
> > [!step] Electrons
> > A lone pair on the alcohol O bonds to Cr; a Cr=O π bond moves onto oxygen.
>
> *3D:* [[07 Molecules/ethanol (H₄ = pro-R hydrogen)|ethanol]] · [[07 Molecules/chromium(VI) oxide|chromium(VI) oxide]]
>
>
> ### Step 2: Proton transfer gives the chromate ester
> ![[mech-ch17-chromate-oxidation-s2-75fc963f10.svg]]
> > [!step] Electrons
> > Water removes the O–H proton, giving the neutral-oxygen chromate ester.
>
> *3D:* [[07 Molecules/zwitterionic adduct (2753)|zwitterionic adduct]] · [[07 Molecules/water (Brønsted–Lowry base)|water (base)]]
>
>
> ### Step 3: E2-like elimination forms C=O
> ![[mech-ch17-chromate-oxidation-s3-1226bcaa62.svg]]
> > [!step] Electrons
> > Water removes the H on the carbinol carbon; the C–H bonding pair forms the C=O π bond, the O–Cr bonding pair moves to Cr and a Cr=O π pair moves onto O, giving the aldehyde and CrO₃²⁻ (Cr(IV)).
>
> *3D:* [[07 Molecules/chromate ester|chromate ester]] · [[07 Molecules/water (Brønsted–Lowry base)|water (base)]] · [[07 Molecules/ethanal (acetaldehyde)|ethanal]] · [[07 Molecules/CrO₃²⁻ (reduced chromium)|CrO₃²⁻ (reduced chromium)]]


## Biological oxidation of sn-glycerol 3-phosphate by NAD⁺

<div class="mx-meta"><b>biological / enzymatic, oxidation</b> · NAD⁺, enzyme base B: · glycerol-3-phosphate dehydrogenase active site, pH ≈ 7 · §17.7</div>
<div class="mx-eq">sn-glycerol 3-phosphate + NAD⁺ → dihydroxyacetone phosphate + NADH + H⁺</div>

The exact reverse of an NADH reduction: a base removes the O–H proton and the resulting alkoxide pushes the C–H hydrogen, as hydride, onto C4 of the NAD⁺ pyridinium ring (Re face, giving the pro-R H of NADH).

> [!why] Key points
> Compare ch17-nadph-reduction-acetoacetyl-acp – the same arrows run backwards.
> The enzyme decides which face of NAD⁺ is attacked, so the reaction is stereospecific.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch17-nad-oxidation-glycerol-phosphate"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Deprotonation and hydride transfer to NAD⁺
> ![[mech-ch17-nad-oxidation-glycerol-phosphate-s1-45b2cd2668.svg]]
> > [!step] Electrons
> > The enzyme base removes the O–H proton; the O–H bonding pair forms C=O while the C–H bonding pair leaves as hydride, which adds to C4 of the pyridinium ring. The ring π electrons shift and the C=N⁺ electrons end on nitrogen, giving the 1,4-dihydropyridine of NADH.
>
> *3D:* [[07 Molecules/sn-glycerol 3-phosphate|sn-glycerol 3-phosphate]] · [[07 Molecules/methylamine (truncated model of the lysine side chain)|enzyme base B: (modelled as methylamine)]] · [[07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)|NAD⁺ (truncated model: N-methylnicotinamide)]] · [[07 Molecules/dihydroxyacetone phosphate|dihydroxyacetone phosphate]] · [[07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)|NADH (truncated model)]]


## Protection of cyclohexanol as a TMS ether (Me₃SiCl, Et₃N)

<div class="mx-meta"><b>SN2, acid–base</b> · (CH₃)₃SiCl, (CH₃CH₂)₃N · chlorotrimethylsilane, triethylamine, CH₂Cl₂ or THF, room temperature · §17.8</div>
<div class="mx-eq">cyclohexanol + Me₃SiCl + Et₃N → cyclohexyl trimethylsilyl ether + Et₃NH⁺Cl⁻</div>

An SN2-like substitution at silicon: the alcohol oxygen attacks Si and chloride leaves; triethylamine removes the proton. It works at a 'tertiary' Si because Si–C bonds (195 pm) are longer than C–C (154 pm), so the methyl groups hinder little.

> [!why] Key points
> Silyl ethers have no acidic H and survive Grignard reagents, hydrides and oxidants.
> TBS (tert-butyldimethylsilyl) ethers are more robust than TMS ethers.
> Removed with Bu₄N⁺F⁻ or aqueous acid (ch17-fluoride-desilylation).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch17-silyl-ether-protection"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Back-side attack on silicon; chloride leaves
> ![[mech-ch17-silyl-ether-protection-s1-51ed640ed4.svg]]
> > [!step] Electrons
> > A lone pair on the alcohol oxygen attacks Si opposite the Si–Cl bond; the Si–Cl bonding pair leaves as Cl⁻.
>
> *3D:* [[07 Molecules/cyclohexanol|cyclohexanol]] · [[07 Molecules/chlorotrimethylsilane (TMSCl)|chlorotrimethylsilane (TMSCl)]] · [[07 Molecules/SN2-like TS at Si|SN2-like TS at Si]]
>
>
> ### Step 2: Triethylamine removes the proton
> ![[mech-ch17-silyl-ether-protection-s2-ea7f5fd875.svg]]
> > [!step] Electrons
> > The amine lone pair takes the O–H proton, giving the neutral silyl ether and triethylammonium chloride.
>
> *3D:* [[07 Molecules/protonated silyl ether|protonated silyl ether]] · [[07 Molecules/triethylamine (N,N-diethylethanamine), M = 101|triethylamine]] · [[07 Molecules/cyclohexyl trimethylsilyl ether|cyclohexyl trimethylsilyl ether]]


## Deprotection of cyclohexyl TMS ether with fluoride (Problem 17-16)

<div class="mx-meta"><b>SN2, acid–base</b> · LiF or Bu₄N⁺ F⁻, then H₂O · THF, room temperature; aqueous work-up · §17.8</div>
<div class="mx-eq">cyclohexyl–O–SiMe₃ + F⁻, then H₂O → cyclohexanol + Me₃SiF</div>

Fluoride attacks silicon to form a pentacoordinate silicate; the very strong Si–F bond (≈ 580 kJ mol⁻¹ vs ≈ 450 for Si–O) drives expulsion of the alkoxide, which is protonated on work-up.

> [!why] Key points
> Overall an SN2-like substitution at Si, but via a true five-coordinate intermediate rather than a transition state.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch17-fluoride-desilylation"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Fluoride adds to silicon
> ![[mech-ch17-fluoride-desilylation-s1-846e8b547d.svg]]
> > [!step] Electrons
> > A lone pair on F⁻ bonds to silicon, which can expand to five bonds (it is a larger, third-period atom), giving a trigonal-bipyramidal silicate anion.
>
> *3D:* [[07 Molecules/cyclohexyl trimethylsilyl ether|cyclohexyl trimethylsilyl ether]] · [[07 Molecules/fluoride ion|fluoride ion]]
>
>
> ### Step 2: Alkoxide is expelled
> ![[mech-ch17-fluoride-desilylation-s2-7d004fd914.svg]]
> > [!step] Electrons
> > The Si–O bonding pair moves onto oxygen and the cyclohexoxide ion leaves; the strong Si–F bond is kept.
>
> *3D:* [[07 Molecules/pentacoordinate fluorosilicate|pentacoordinate fluorosilicate]]
>
>
> ### Step 3: Protonation of the alkoxide
> ![[mech-ch17-fluoride-desilylation-s3-4179b5deca.svg]]
> > [!step] Electrons
> > On aqueous work-up the alkoxide takes a proton from water, giving cyclohexanol.
>
> *3D:* [[07 Molecules/cyclohexoxide (alkoxide) ion|cyclohexoxide ion]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/cyclohexanol|cyclohexanol]] · [[07 Molecules/fluorotrimethylsilane|fluorotrimethylsilane]]


## Acid-catalysed rearrangement of cumene hydroperoxide to phenol and propanone

<div class="mx-meta"><b>rearrangement</b> · H₃O⁺ (H₂SO₄) · dilute aqueous acid, 50–90 °C (industrial cumene process) · §17.9</div>
<div class="mx-eq">PhC(CH₃)₂OOH → PhOH + (CH₃)₂C=O</div>

Protonation of the terminal O of the hydroperoxide lets the phenyl group migrate from carbon to oxygen as water leaves, giving an oxygen-stabilised carbocation. Water adds, a proton shifts, and the resulting hemiacetal falls apart to phenol and acetone.

> [!why] Key points
> Phenyl migrates (not methyl) because it can stabilise the migrating positive charge (bridged phenonium-like TS).
> Two valuable products from one process; cumene comes from benzene + propene (Friedel–Crafts) and O₂ (radical benzylic oxidation).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch17-cumene-hydroperoxide-rearrangement"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: Protonation of the terminal oxygen
> ![[mech-ch17-cumene-hydroperoxide-rearrangement-s1-6d61e665fa.svg]]
> > [!step] Electrons
> > A lone pair on the terminal OH oxygen takes a proton from H₃O⁺, giving an oxonium ion and making water a leaving group.
>
> *3D:* [[07 Molecules/cumene hydroperoxide|cumene hydroperoxide]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid catalyst)]]
>
>
> ### Step 2: Phenyl migrates from C to O as water leaves
> ![[mech-ch17-cumene-hydroperoxide-rearrangement-s2-e63c686be9.svg]]
> > [!step] Electrons
> > The C–phenyl bonding pair moves to form an O–phenyl bond while the O–O bond breaks and water leaves. The cation on carbon is stabilised by the neighbouring oxygen lone pair (oxocarbenium ion).
>
> *3D:* [[07 Molecules/protonated hydroperoxide|protonated hydroperoxide]]
>
>
> ### Step 3: Water adds to the carbocation
> ![[mech-ch17-cumene-hydroperoxide-rearrangement-s3-2e74f2295f.svg]]
> > [!step] Electrons
> > A water lone pair bonds to the electrophilic carbon, giving another oxonium ion.
>
> *3D:* [[07 Molecules/2-phenoxypropan-2-yl cation (oxocarbenium)|2-phenoxypropan-2-yl cation (oxocarbenium)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 4: Proton shift from one oxygen to the other
> ![[mech-ch17-cumene-hydroperoxide-rearrangement-s4-fe270eda9b.svg]]
> > [!step] Electrons
> > A proton moves (via the solvent) from the OH₂⁺ group to the phenoxy oxygen, giving a protonated hemiacetal with a good leaving group (phenol).
>
> *3D:* [[07 Molecules/protonated hemiacetal (b8d6)|protonated hemiacetal]]
>
>
> ### Step 5: Elimination of phenol gives propanone
> ![[mech-ch17-cumene-hydroperoxide-rearrangement-s5-d5229559e7.svg]]
> > [!step] Electrons
> > Water removes the O–H proton; that O–H pair forms the C=O π bond and the C–O bond to the phenol oxygen breaks, releasing phenol and acetone and regenerating H₃O⁺.
>
> *3D:* [[07 Molecules/O-protonated hemiacetal|O-protonated hemiacetal]] · [[07 Molecules/water (Brønsted–Lowry base)|water (base)]] · [[07 Molecules/phenol|phenol]] · [[07 Molecules/propanone (acetone)|propanone (acetone)]]


## Friedel–Crafts alkylation of p-cresol with 2-methylpropene (synthesis of BHT, Problem 17-17)

<div class="mx-meta"><b>electrophilic aromatic substitution</b> · (CH₃)₂C=CH₂, H₃PO₄ · H₃PO₄ catalyst, warm; two equivalents of alkene · §17.9</div>
<div class="mx-eq">4-methylphenol + 2 (CH₃)₂C=CH₂ → 2,6-di-tert-butyl-4-methylphenol (BHT)</div>

Acid protonates the alkene (Markovnikov) to give the tert-butyl cation, which is attacked by the strongly activated ring ortho to OH (the para position is blocked by CH₃). Loss of H⁺ restores aromaticity; repetition at the other ortho position gives BHT.

> [!why] Key points
> Second alkylation at the other ortho position gives BHT, 2,6-di-tert-butyl-4-methylphenol.
> BHA is made the same way from 4-methoxyphenol.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch17-bht-friedel-crafts-alkylation"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Protonation of 2-methylpropene → tert-butyl cation
> ![[mech-ch17-bht-friedel-crafts-alkylation-s1-eaeec856cb.svg]]
> > [!step] Electrons
> > The C=C π electrons bond to the acidic H of H₃PO₄ at the CH₂ end (Markovnikov), giving the tertiary carbocation and H₂PO₄⁻.
>
> *3D:* [[07 Molecules/2-methylpropene|2-methylpropene]] · [[07 Molecules/phosphoric acid|phosphoric acid]]
>
>
> ### Step 2: Ring attacks the carbocation ortho to OH
> ![[mech-ch17-bht-friedel-crafts-alkylation-s2-9e64022588.svg]]
> > [!step] Electrons
> > Pushed by an oxygen lone pair, the ring C=C π electrons at the ortho carbon form a bond to C⁺. The positive charge ends on oxygen (an oxonium-stabilised arenium ion), which is why OH is such a strong ortho/para activator.
>
> *3D:* [[07 Molecules/2-methylpropan-2-yl (tert-butyl) cation|tert-butyl cation]] · [[07 Molecules/4-methylphenol (truncated model of the tyrosine side chain)|4-methylphenol (p-cresol)]]
>
>
> ### Step 3: Loss of H⁺ restores the aromatic ring
> ![[mech-ch17-bht-friedel-crafts-alkylation-s3-25052638f6.svg]]
> > [!step] Electrons
> > H₂PO₄⁻ removes the H from the sp³ ring carbon; the C–H pair re-forms the ring π bond and the C=O⁺ π pair returns to oxygen, restoring the aromatic phenol.
>
> *3D:* [[07 Molecules/arenium (σ-complex) intermediate|arenium (σ-complex) intermediate]] · [[07 Molecules/dihydrogenphosphate ion|dihydrogenphosphate ion]] · [[07 Molecules/2-tert-butyl-4-methylphenol (then repeat → BHT)|2-tert-butyl-4-methylphenol (then repeat → BHT)]]


## Acid dehydration of 3,3-dimethylbutan-2-ol with a methyl shift (Problem 17-25)

<div class="mx-meta"><b>E1, rearrangement</b> · H₂SO₄ · concentrated H₂SO₄, heat · §17.6</div>
<div class="mx-eq">(CH₃)₃CCH(OH)CH₃ → (CH₃)₂C=C(CH₃)₂ + H₂O</div>

Loss of water gives a secondary carbocation next to a quaternary carbon; a 1,2-methyl shift converts it into a more stable tertiary cation, which loses a proton to give the tetrasubstituted alkene. The rearranged product is evidence for a carbocation intermediate.

> [!why] Key points
> Minor products: 2,3-dimethylbut-1-ene (from the 3° cation) and 3,3-dimethylbut-1-ene (unrearranged).
> POCl₃/pyridine (E2) would give only the unrearranged 3,3-dimethylbut-1-ene.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch17-dehydration-rearrangement-33-dimethylbutan-2-ol"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Protonation of OH
> ![[mech-ch17-dehydration-rearrangement-33-dimethylbutan-2-ol-s1-2584dac759.svg]]
> > [!step] Electrons
> > The OH oxygen takes a proton from H₃O⁺.
>
> *3D:* [[07 Molecules/3,3-dimethylbutan-2-ol|3,3-dimethylbutan-2-ol]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]]
>
>
> ### Step 2: Loss of water → secondary carbocation
> ![[mech-ch17-dehydration-rearrangement-33-dimethylbutan-2-ol-s2-851e1cf3be.svg]]
> > [!step] Electrons
> > The C–O bond breaks heterolytically and water leaves.
>
> *3D:* [[07 Molecules/protonated alcohol|protonated alcohol]] · [[07 Molecules/C–O heterolysis TS (1dd5)|C–O heterolysis TS]]
>
>
> ### Step 3: 1,2-Methyl shift → tertiary carbocation
> ![[mech-ch17-dehydration-rearrangement-33-dimethylbutan-2-ol-s3-0c8313ff90.svg]]
> > [!step] Electrons
> > A methyl group moves with its bonding pair from the quaternary carbon to the neighbouring C⁺, so the positive charge moves to the carbon that now has three alkyl groups.
>
> *3D:* [[07 Molecules/3,3-dimethylbutan-2-yl cation (2°)|3,3-dimethylbutan-2-yl cation (2°)]]
>
>
> ### Step 4: Loss of H⁺ gives the tetrasubstituted alkene
> ![[mech-ch17-dehydration-rearrangement-33-dimethylbutan-2-ol-s4-a7f0ea806e.svg]]
> > [!step] Electrons
> > Water removes the H on the carbon next to C⁺; the C–H pair becomes the π bond.
>
> *3D:* [[07 Molecules/2,3-dimethylbutan-2-yl cation (3°)|2,3-dimethylbutan-2-yl cation (3°)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/2,3-dimethylbut-2-ene|2,3-dimethylbut-2-ene]]


## Alpha cleavage of the butan-1-ol molecular ion in the mass spectrometer (m/z 31)

<div class="mx-meta"><b>elimination (other)</b> · electron impact (70 eV) · gas phase, mass spectrometer · §17.11</div>
<div class="mx-eq">[CH₃CH₂CH₂CH₂OH]⁺• (m/z 74) → CH₂=OH⁺ (m/z 31) + CH₃CH₂CH₂•</div>

Electron impact removes a non-bonding electron from oxygen. The C–C bond next to the C–O carbon then breaks homolytically: one electron pairs with the odd electron on O to form a C=O⁺ π bond, giving a resonance-stabilised oxonium ion, and the other leaves with the alkyl radical.

> [!why] Key points
> The other common alcohol fragmentation is dehydration: loss of H₂O gives M − 18 (m/z 56 for butan-1-ol).
> α-cleavage always breaks the bond to the carbon bearing OH; larger radicals are lost preferentially.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch17-ms-alpha-cleavage-butanol"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Homolytic α-cleavage (fish-hook arrows)
> ![[mech-ch17-ms-alpha-cleavage-butanol-s1-33b8c17dc8.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the unpaired electron on O+ and one electron from the C1–C2 σ bond form the new C=O π bond; the other σ electron stays on C1, which leaves as a propyl radical. The cation CH₂=OH⁺ is detected at m/z 31.
>
> *3D:* [[07 Molecules/butan-1-ol radical cation (molecular ion, m-z 74)|butan-1-ol radical cation (molecular ion, m/z 74)]] · [[07 Molecules/hydroxymethylidene oxonium ion, m-z 31|hydroxymethylidene oxonium ion, m/z 31]] · [[07 Molecules/chain-end radical (short model)|propyl radical (neutral, not detected)]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
