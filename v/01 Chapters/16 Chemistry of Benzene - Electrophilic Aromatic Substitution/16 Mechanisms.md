---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 16
page: "mechanisms"
mechanisms: 16
tags: ["oc/ch16", "oc/mechanisms", "mech/acid-base", "mech/addition-other", "mech/biological-enzymatic", "mech/electrophilic-aromatic-substitution", "mech/elimination-other", "mech/nucleophilic-aromatic-substitution", "mech/oxidation", "mech/pericyclic", "mech/radical-substitution", "mech/rearrangement", "mech/sn1"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 16"]]})
```

> [!tabs]
> [[16 Source Notes|Source]] [[16 Simple Notes|Simple]] **Mechanisms** [[16 Flashcards|Flashcards]] [[16 Practice Questions|Questions]] [[16 Exam Paper|Paper]] [[16 Definitions|Defs]] [[16 Equations|Eqns]] [[15 Mechanisms|◀ 15]] [[17 Mechanisms|17 ▶]]

# 16 · Mechanisms

> [!lede]
> Every mechanism in chapter 16, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 16, strip: true})
```

> [!hero] 16 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (16)
> - [[#Electrophilic bromination of benzene (Br2 / FeBr3)|Electrophilic bromination of benzene (Br2 / FeBr3)]]
> - [[#Electrophilic fluorination of benzene with Selectfluor (F-TEDA-BF4)|Electrophilic fluorination of benzene with Selectfluor (F-TEDA-BF4)]]
> - [[#Biological iodination of tyrosine by HOI (thyroxine biosynthesis) – truncated model|Biological iodination of tyrosine by HOI (thyroxine biosynthesis) – truncated model]]
> - [[#Nitration of benzene (conc. HNO3 / conc. H2SO4)|Nitration of benzene (conc. HNO3 / conc. H2SO4)]]
> - [[#Sulfonation of benzene (fuming sulfuric acid)|Sulfonation of benzene (fuming sulfuric acid)]]
> - [[#Enzymatic hydroxylation of p-hydroxyphenylacetate by FAD hydroperoxide – truncated model|Enzymatic hydroxylation of p-hydroxyphenylacetate by FAD hydroperoxide – truncated model]]
> - [[#Friedel–Crafts alkylation of benzene with 2-chloropropane|Friedel–Crafts alkylation of benzene with 2-chloropropane]]
> - [[#Friedel–Crafts alkylation with a 1,2-hydride shift (2-chloro-3-methylbutane)|Friedel–Crafts alkylation with a 1,2-hydride shift (2-chloro-3-methylbutane)]]
> - [[#Friedel–Crafts alkylation with a 1,2-methyl (alkyl) shift (1-chloro-2,2-dimethylpropane)|Friedel–Crafts alkylation with a 1,2-methyl (alkyl) shift (1-chloro-2,2-dimethylpropane)]]
> - [[#Friedel–Crafts acylation of benzene with ethanoyl (acetyl) chloride|Friedel–Crafts acylation of benzene with ethanoyl (acetyl) chloride]]
> - [[#Biological Friedel–Crafts alkylation in phylloquinone (vitamin K1) biosynthesis – truncated model|Biological Friedel–Crafts alkylation in phylloquinone (vitamin K1) biosynthesis – truncated model]]
> - [[#Nucleophilic aromatic substitution (addition–elimination) of 1-chloro-2-nitrobenzene by hydroxide|Nucleophilic aromatic substitution (addition–elimination) of 1-chloro-2-nitrobenzene by hydroxide]]
> - [[#Benzyne mechanism: bromobenzene + KNH2 in liquid NH3|Benzyne mechanism: bromobenzene + KNH2 in liquid NH3]]
> - [[#Trapping benzyne with furan (Diels–Alder [4+2] cycloaddition)|Trapping benzyne with furan (Diels–Alder [4+2] cycloaddition)]]
> - [[#Benzylic bromination of propylbenzene with NBS (radical chain)|Benzylic bromination of propylbenzene with NBS (radical chain)]]
> - [[#Benzylic hydroxylation of dopamine to noradrenaline (dopamine β-monooxygenase) – truncated model|Benzylic hydroxylation of dopamine to noradrenaline (dopamine β-monooxygenase) – truncated model]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch16-bromination-benzene", "name": "Electrophilic bromination of benzene (Br2 / FeBr3)", "mols": [{"sdf": "07 Molecules/sdf/3b7add12ce.sdf", "svg": "07 Molecules/_svg/3b7add12ce.svg", "name": "bromine", "role": "reagent", "dashed": [], "note": "07 Molecules/bromine"}, {"sdf": "07 Molecules/sdf/00d1843018.sdf", "svg": "07 Molecules/_svg/00d1843018.svg", "name": "iron(III) bromide (Lewis-acid halogen carrier)", "role": "catalyst", "dashed": [], "note": "07 Molecules/iron(III) bromide (Lewis-acid halogen carrier)"}, {"sdf": "07 Molecules/sdf/7361448cea.sdf", "svg": "07 Molecules/_svg/7361448cea.svg", "name": "Br2–FeBr3 complex ('Br+ FeBr4−')", "role": "intermediate", "dashed": [], "note": "07 Molecules/Br2–FeBr3 complex ('Br+ FeBr4−')"}, {"sdf": "07 Molecules/sdf/8448043181.sdf", "svg": "07 Molecules/_svg/8448043181.svg", "name": "benzene", "role": "reactant", "dashed": [], "note": "07 Molecules/benzene"}, {"sdf": "07 Molecules/sdf/7bc86cbc5f.sdf", "svg": "07 Molecules/_svg/7bc86cbc5f.svg", "name": "arenium ion (σ-complex, Wheland intermediate)", "role": "intermediate", "dashed": [], "note": "07 Molecules/arenium (Wheland) ion"}, {"sdf": "07 Molecules/sdf/126874c5f7.sdf", "svg": "07 Molecules/_svg/126874c5f7.svg", "name": "tetrabromoferrate(III) ion", "role": "reagent", "dashed": [], "note": "07 Molecules/tetrabromoferrate(III) ion"}, {"sdf": "07 Molecules/sdf/f9f02b40c9.sdf", "svg": "07 Molecules/_svg/f9f02b40c9.svg", "name": "TS of the rate-determining step", "role": "transition state", "dashed": [[1, 2], [2, 3]], "note": "07 Molecules/TS of the rate-determining step (f9f0)"}, {"sdf": "07 Molecules/sdf/4136cfee5f.sdf", "svg": "07 Molecules/_svg/4136cfee5f.svg", "name": "bromobenzene", "role": "product", "dashed": [], "note": "07 Molecules/bromobenzene"}, {"sdf": "07 Molecules/sdf/a67736c3a1.sdf", "svg": "07 Molecules/_svg/a67736c3a1.svg", "name": "hydrogen bromide", "role": "product", "dashed": [], "note": "07 Molecules/hydrogen bromide"}]}, {"id": "ch16-fluorination-selectfluor", "name": "Electrophilic fluorination of benzene with Selectfluor (F-TEDA-BF4)", "mols": [{"sdf": "07 Molecules/sdf/8448043181.sdf", "svg": "07 Molecules/_svg/8448043181.svg", "name": "benzene", "role": "reactant", "dashed": [], "note": "07 Molecules/benzene"}, {"sdf": "07 Molecules/sdf/3538c8ffcd.sdf", "svg": "07 Molecules/_svg/3538c8ffcd.svg", "name": "N-fluorotrimethylammonium (truncated model of F-TEDA)", "role": "reagent", "dashed": [], "note": "07 Molecules/N-fluorotrimethylammonium (truncated model of F-TEDA)"}, {"sdf": "07 Molecules/sdf/d27a6750eb.sdf", "svg": "07 Molecules/_svg/d27a6750eb.svg", "name": "fluoro-arenium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/fluoro-arenium ion"}, {"sdf": "07 Molecules/sdf/8b12a55d3a.sdf", "svg": "07 Molecules/_svg/8b12a55d3a.svg", "name": "fluorobenzene", "role": "product", "dashed": [], "note": "07 Molecules/fluorobenzene"}, {"sdf": "07 Molecules/sdf/dec52c7c31.sdf", "svg": "07 Molecules/_svg/dec52c7c31.svg", "name": "trimethylammonium ion (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/trimethylammonium ion (truncated model)"}]}, {"id": "ch16-iodination-tyrosine", "name": "Biological iodination of tyrosine by HOI (thyroxine biosynthesis) – truncated model", "mols": [{"sdf": "07 Molecules/sdf/11d8efc984.sdf", "svg": "07 Molecules/_svg/11d8efc984.svg", "name": "hypoiodous acid", "role": "reagent", "dashed": [], "note": "07 Molecules/hypoiodous acid"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid)", "role": "reagent", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/98876f6f4e.sdf", "svg": "07 Molecules/_svg/98876f6f4e.svg", "name": "protonated hypoiodous acid", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated hypoiodous acid"}, {"sdf": "07 Molecules/sdf/188d8de09c.sdf", "svg": "07 Molecules/_svg/188d8de09c.svg", "name": "4-methylphenol (truncated model of the tyrosine side chain)", "role": "reactant", "dashed": [], "note": "07 Molecules/4-methylphenol (truncated model of the tyrosine side chain)"}, {"sdf": "07 Molecules/sdf/1a4deb96c6.sdf", "svg": "07 Molecules/_svg/1a4deb96c6.svg", "name": "iodo-arenium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/iodo-arenium ion"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "product", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/9cd958fb37.sdf", "svg": "07 Molecules/_svg/9cd958fb37.svg", "name": "2-iodo-4-methylphenol (model of 3-iodotyrosine)", "role": "product", "dashed": [], "note": "07 Molecules/2-iodo-4-methylphenol (model of 3-iodotyrosine)"}]}, {"id": "ch16-nitration-benzene", "name": "Nitration of benzene (conc. HNO3 / conc. H2SO4)", "mols": [{"sdf": "07 Molecules/sdf/b070074c57.sdf", "svg": "07 Molecules/_svg/b070074c57.svg", "name": "nitric acid", "role": "reagent", "dashed": [], "note": "07 Molecules/nitric acid"}, {"sdf": "07 Molecules/sdf/3496c01ecd.sdf", "svg": "07 Molecules/_svg/3496c01ecd.svg", "name": "sulfuric acid", "role": "catalyst", "dashed": [], "note": "07 Molecules/sulfuric acid"}, {"sdf": "07 Molecules/sdf/d5405bcb1b.sdf", "svg": "07 Molecules/_svg/d5405bcb1b.svg", "name": "protonated nitric acid", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated nitric acid"}, {"sdf": "07 Molecules/sdf/b15d7d6154.sdf", "svg": "07 Molecules/_svg/b15d7d6154.svg", "name": "nitronium ion (electrophile)", "role": "intermediate", "dashed": [], "note": "07 Molecules/nitronium ion (electrophile)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "product", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/8448043181.sdf", "svg": "07 Molecules/_svg/8448043181.svg", "name": "benzene", "role": "reactant", "dashed": [], "note": "07 Molecules/benzene"}, {"sdf": "07 Molecules/sdf/b95b3b2fa1.sdf", "svg": "07 Molecules/_svg/b95b3b2fa1.svg", "name": "nitro-arenium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/nitro-arenium ion"}, {"sdf": "07 Molecules/sdf/472ff440d4.sdf", "svg": "07 Molecules/_svg/472ff440d4.svg", "name": "TS of the rate-determining step", "role": "transition state", "dashed": [[1, 2]], "note": "07 Molecules/TS of the rate-determining step (472f)"}, {"sdf": "07 Molecules/sdf/c699246cbb.sdf", "svg": "07 Molecules/_svg/c699246cbb.svg", "name": "nitrobenzene", "role": "product", "dashed": [], "note": "07 Molecules/nitrobenzene"}, {"sdf": "07 Molecules/sdf/d284f30683.sdf", "svg": "07 Molecules/_svg/d284f30683.svg", "name": "hydrogensulfate ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogensulfate ion"}]}, {"id": "ch16-sulfonation-benzene", "name": "Sulfonation of benzene (fuming sulfuric acid)", "mols": [{"sdf": "07 Molecules/sdf/6dc4e1be58.sdf", "svg": "07 Molecules/_svg/6dc4e1be58.svg", "name": "sulfur trioxide", "role": "reagent", "dashed": [], "note": "07 Molecules/sulfur trioxide"}, {"sdf": "07 Molecules/sdf/3496c01ecd.sdf", "svg": "07 Molecules/_svg/3496c01ecd.svg", "name": "sulfuric acid", "role": "reagent", "dashed": [], "note": "07 Molecules/sulfuric acid"}, {"sdf": "07 Molecules/sdf/164b8f6653.sdf", "svg": "07 Molecules/_svg/164b8f6653.svg", "name": "HSO3+ (electrophile)", "role": "intermediate", "dashed": [], "note": "07 Molecules/HSO3+ (electrophile)"}, {"sdf": "07 Molecules/sdf/8448043181.sdf", "svg": "07 Molecules/_svg/8448043181.svg", "name": "benzene", "role": "reactant", "dashed": [], "note": "07 Molecules/benzene"}, {"sdf": "07 Molecules/sdf/eda2b5017f.sdf", "svg": "07 Molecules/_svg/eda2b5017f.svg", "name": "sulfo-arenium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/sulfo-arenium ion"}, {"sdf": "07 Molecules/sdf/d91c7d7b6b.sdf", "svg": "07 Molecules/_svg/d91c7d7b6b.svg", "name": "benzenesulfonic acid", "role": "product", "dashed": [], "note": "07 Molecules/benzenesulfonic acid"}, {"sdf": "07 Molecules/sdf/c453ea7df1.sdf", "svg": "07 Molecules/_svg/c453ea7df1.svg", "name": "C6H6O3S", "role": "product", "dashed": [], "note": "07 Molecules/C6H6O3S"}]}, {"id": "ch16-fad-hydroxylation", "name": "Enzymatic hydroxylation of p-hydroxyphenylacetate by FAD hydroperoxide – truncated model", "mols": [{"sdf": "07 Molecules/sdf/106cae7038.sdf", "svg": "07 Molecules/_svg/106cae7038.svg", "name": "p-hydroxyphenylacetate (4-hydroxyphenylethanoate)", "role": "reactant", "dashed": [], "note": "07 Molecules/p-hydroxyphenylacetate (4-hydroxyphenylethanoate)"}, {"sdf": "07 Molecules/sdf/2d654e801d.sdf", "svg": "07 Molecules/_svg/2d654e801d.svg", "name": "flavin 4a-hydroperoxide (truncated model of FAD–OOH)", "role": "reagent", "dashed": [], "note": "07 Molecules/flavin 4a-hydroperoxide (truncated model of FAD–OOH)"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "general acid HA (modelled as ethanoic acid)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/648ac50efe.sdf", "svg": "07 Molecules/_svg/648ac50efe.svg", "name": "3,4-dihydroxyphenylacetate", "role": "product", "dashed": [], "note": "07 Molecules/3,4-dihydroxyphenylacetate"}, {"sdf": "07 Molecules/sdf/f81a7b75bf.sdf", "svg": "07 Molecules/_svg/f81a7b75bf.svg", "name": "4a-hydroxyflavin (truncated model of FAD–OH)", "role": "product", "dashed": [], "note": "07 Molecules/4a-hydroxyflavin (truncated model of FAD–OH)"}]}, {"id": "ch16-friedel-crafts-alkylation", "name": "Friedel–Crafts alkylation of benzene with 2-chloropropane", "mols": [{"sdf": "07 Molecules/sdf/2bcd195d0e.sdf", "svg": "07 Molecules/_svg/2bcd195d0e.svg", "name": "2-chloropropane", "role": "reactant", "dashed": [], "note": "07 Molecules/2-chloropropane"}, {"sdf": "07 Molecules/sdf/5ca681d74d.sdf", "svg": "07 Molecules/_svg/5ca681d74d.svg", "name": "aluminium chloride", "role": "catalyst", "dashed": [], "note": "07 Molecules/aluminium chloride"}, {"sdf": "07 Molecules/sdf/4887677dc1.sdf", "svg": "07 Molecules/_svg/4887677dc1.svg", "name": "propan-2-yl cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/propan-2-yl cation"}, {"sdf": "07 Molecules/sdf/8448043181.sdf", "svg": "07 Molecules/_svg/8448043181.svg", "name": "benzene", "role": "reactant", "dashed": [], "note": "07 Molecules/benzene"}, {"sdf": "07 Molecules/sdf/ae56f73de9.sdf", "svg": "07 Molecules/_svg/ae56f73de9.svg", "name": "arenium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/arenium ion (ae56)"}, {"sdf": "07 Molecules/sdf/d03bdfab44.sdf", "svg": "07 Molecules/_svg/d03bdfab44.svg", "name": "(propan-2-yl)benzene (cumene)", "role": "product", "dashed": [], "note": "07 Molecules/(propan-2-yl)benzene (cumene)"}, {"sdf": "07 Molecules/sdf/d0375f5ac5.sdf", "svg": "07 Molecules/_svg/d0375f5ac5.svg", "name": "hydrogen chloride", "role": "product", "dashed": [], "note": "07 Molecules/hydrogen chloride (Brønsted–Lowry acid)"}]}, {"id": "ch16-friedel-crafts-hydride-shift", "name": "Friedel–Crafts alkylation with a 1,2-hydride shift (2-chloro-3-methylbutane)", "mols": [{"sdf": "07 Molecules/sdf/5a8c8465dd.sdf", "svg": "07 Molecules/_svg/5a8c8465dd.svg", "name": "2-chloro-3-methylbutane", "role": "reactant", "dashed": [], "note": "07 Molecules/2-chloro-3-methylbutane (unrearranged, Cl⁻ attacks the 2° cation)"}, {"sdf": "07 Molecules/sdf/5ca681d74d.sdf", "svg": "07 Molecules/_svg/5ca681d74d.svg", "name": "aluminium chloride", "role": "catalyst", "dashed": [], "note": "07 Molecules/aluminium chloride"}, {"sdf": "07 Molecules/sdf/fff99a0487.sdf", "svg": "07 Molecules/_svg/fff99a0487.svg", "name": "3-methylbutan-2-yl cation (2°)", "role": "intermediate", "dashed": [], "note": "07 Molecules/3-methylbutan-2-yl cation (2°)"}, {"sdf": "07 Molecules/sdf/3d44e82e61.sdf", "svg": "07 Molecules/_svg/3d44e82e61.svg", "name": "2-methylbutan-2-yl cation (3°)", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-methylbutan-2-yl cation (3°)"}, {"sdf": "07 Molecules/sdf/8448043181.sdf", "svg": "07 Molecules/_svg/8448043181.svg", "name": "benzene", "role": "reactant", "dashed": [], "note": "07 Molecules/benzene"}, {"sdf": "07 Molecules/sdf/509215fa0b.sdf", "svg": "07 Molecules/_svg/509215fa0b.svg", "name": "arenium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/arenium ion (5092)"}, {"sdf": "07 Molecules/sdf/74ad4fd679.sdf", "svg": "07 Molecules/_svg/74ad4fd679.svg", "name": "(2-methylbutan-2-yl)benzene [(1,1-dimethylpropyl)benzene]", "role": "product", "dashed": [], "note": "07 Molecules/(2-methylbutan-2-yl)benzene [(1,1-dimethylpropyl)benzene]"}, {"sdf": "07 Molecules/sdf/d0375f5ac5.sdf", "svg": "07 Molecules/_svg/d0375f5ac5.svg", "name": "hydrogen chloride (Brønsted–Lowry acid)", "role": "product", "dashed": [], "note": "07 Molecules/hydrogen chloride (Brønsted–Lowry acid)"}]}, {"id": "ch16-friedel-crafts-methyl-shift", "name": "Friedel–Crafts alkylation with a 1,2-methyl (alkyl) shift (1-chloro-2,2-dimethylpropane)", "mols": [{"sdf": "07 Molecules/sdf/cf5e28b241.sdf", "svg": "07 Molecules/_svg/cf5e28b241.svg", "name": "1-chloro-2,2-dimethylpropane", "role": "reactant", "dashed": [], "note": "07 Molecules/1-chloro-2,2-dimethylpropane"}, {"sdf": "07 Molecules/sdf/5ca681d74d.sdf", "svg": "07 Molecules/_svg/5ca681d74d.svg", "name": "aluminium chloride", "role": "catalyst", "dashed": [], "note": "07 Molecules/aluminium chloride"}, {"sdf": "07 Molecules/sdf/3d44e82e61.sdf", "svg": "07 Molecules/_svg/3d44e82e61.svg", "name": "2-methylbutan-2-yl cation (3°)", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-methylbutan-2-yl cation (3°)"}, {"sdf": "07 Molecules/sdf/8448043181.sdf", "svg": "07 Molecules/_svg/8448043181.svg", "name": "benzene", "role": "reactant", "dashed": [], "note": "07 Molecules/benzene"}, {"sdf": "07 Molecules/sdf/509215fa0b.sdf", "svg": "07 Molecules/_svg/509215fa0b.svg", "name": "arenium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/arenium ion (5092)"}, {"sdf": "07 Molecules/sdf/74ad4fd679.sdf", "svg": "07 Molecules/_svg/74ad4fd679.svg", "name": "(1,1-dimethylpropyl)benzene", "role": "product", "dashed": [], "note": "07 Molecules/(2-methylbutan-2-yl)benzene [(1,1-dimethylpropyl)benzene]"}, {"sdf": "07 Molecules/sdf/d0375f5ac5.sdf", "svg": "07 Molecules/_svg/d0375f5ac5.svg", "name": "hydrogen chloride (Brønsted–Lowry acid)", "role": "product", "dashed": [], "note": "07 Molecules/hydrogen chloride (Brønsted–Lowry acid)"}]}, {"id": "ch16-friedel-crafts-acylation", "name": "Friedel–Crafts acylation of benzene with ethanoyl (acetyl) chloride", "mols": [{"sdf": "07 Molecules/sdf/86fdcb62ab.sdf", "svg": "07 Molecules/_svg/86fdcb62ab.svg", "name": "ethanoyl chloride (acetyl chloride)", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanoyl chloride (acetyl chloride)"}, {"sdf": "07 Molecules/sdf/5ca681d74d.sdf", "svg": "07 Molecules/_svg/5ca681d74d.svg", "name": "aluminium chloride", "role": "catalyst", "dashed": [], "note": "07 Molecules/aluminium chloride"}, {"sdf": "07 Molecules/sdf/3bd5967cfa.sdf", "svg": "07 Molecules/_svg/3bd5967cfa.svg", "name": "ethanoyl (acylium) cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/ethanoyl (acylium) cation"}, {"sdf": "07 Molecules/sdf/8448043181.sdf", "svg": "07 Molecules/_svg/8448043181.svg", "name": "benzene", "role": "reactant", "dashed": [], "note": "07 Molecules/benzene"}, {"sdf": "07 Molecules/sdf/d6ea6412e7.sdf", "svg": "07 Molecules/_svg/d6ea6412e7.svg", "name": "acyl-arenium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/acyl-arenium ion"}, {"sdf": "07 Molecules/sdf/33134a8efc.sdf", "svg": "07 Molecules/_svg/33134a8efc.svg", "name": "1-phenylethan-1-one (acetophenone)", "role": "product", "dashed": [], "note": "07 Molecules/1-phenylethan-1-one (acetophenone)"}, {"sdf": "07 Molecules/sdf/d0375f5ac5.sdf", "svg": "07 Molecules/_svg/d0375f5ac5.svg", "name": "hydrogen chloride", "role": "product", "dashed": [], "note": "07 Molecules/hydrogen chloride (Brønsted–Lowry acid)"}]}, {"id": "ch16-vitamin-k-prenylation", "name": "Biological Friedel–Crafts alkylation in phylloquinone (vitamin K1) biosynthesis – truncated model", "mols": [{"sdf": "07 Molecules/sdf/427d2b5f3f.sdf", "svg": "07 Molecules/_svg/427d2b5f3f.svg", "name": "dimethylallyl diphosphate (truncated model of phytyl diphosphate)", "role": "reactant", "dashed": [], "note": "07 Molecules/dimethylallyl diphosphate"}, {"sdf": "07 Molecules/sdf/065563dd1d.sdf", "svg": "07 Molecules/_svg/065563dd1d.svg", "name": "allylic (prenyl) cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/dimethylallyl cation"}, {"sdf": "07 Molecules/sdf/08330867cd.sdf", "svg": "07 Molecules/_svg/08330867cd.svg", "name": "diphosphate ion (PPi)", "role": "product", "dashed": [], "note": "07 Molecules/diphosphate ion (PPi)"}, {"sdf": "07 Molecules/sdf/52f474dd60.sdf", "svg": "07 Molecules/_svg/52f474dd60.svg", "name": "1,4-dihydroxy-2-naphthoic acid", "role": "reactant", "dashed": [], "note": "07 Molecules/1,4-dihydroxy-2-naphthoic acid"}, {"sdf": "07 Molecules/sdf/76c9fb39d4.sdf", "svg": "07 Molecules/_svg/76c9fb39d4.svg", "name": "arenium-type intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/arenium-type intermediate"}, {"sdf": "07 Molecules/sdf/bdeb71062c.sdf", "svg": "07 Molecules/_svg/bdeb71062c.svg", "name": "3-prenyl-1,4-dihydroxy-2-naphthoic acid (model)", "role": "product", "dashed": [], "note": "07 Molecules/3-prenyl-1,4-dihydroxy-2-naphthoic acid (model)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium (hydronium) ion – conjugate acid", "role": "product", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}]}, {"id": "ch16-snar-addition-elimination", "name": "Nucleophilic aromatic substitution (addition–elimination) of 1-chloro-2-nitrobenzene by hydroxide", "mols": [{"sdf": "07 Molecules/sdf/d65832d8ed.sdf", "svg": "07 Molecules/_svg/d65832d8ed.svg", "name": "1-chloro-2-nitrobenzene", "role": "reactant", "dashed": [], "note": "07 Molecules/1-chloro-2-nitrobenzene"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/79358463aa.sdf", "svg": "07 Molecules/_svg/79358463aa.svg", "name": "Meisenheimer complex", "role": "intermediate", "dashed": [], "note": "07 Molecules/Meisenheimer complex"}, {"sdf": "07 Molecules/sdf/9901dddb21.sdf", "svg": "07 Molecules/_svg/9901dddb21.svg", "name": "TS of the addition step", "role": "transition state", "dashed": [[1, 2]], "note": "07 Molecules/TS of the addition step"}, {"sdf": "07 Molecules/sdf/e739b0e02f.sdf", "svg": "07 Molecules/_svg/e739b0e02f.svg", "name": "2-nitrophenol (deprotonated to the phenoxide in excess NaOH)", "role": "product", "dashed": [], "note": "07 Molecules/2-nitrophenol (deprotonated to the phenoxide in excess NaOH)"}, {"sdf": "07 Molecules/sdf/825a95e02d.sdf", "svg": "07 Molecules/_svg/825a95e02d.svg", "name": "chloride ion", "role": "product", "dashed": [], "note": "07 Molecules/chloride ion – conjugate base"}]}, {"id": "ch16-benzyne-elimination-addition", "name": "Benzyne mechanism: bromobenzene + KNH2 in liquid NH3", "mols": [{"sdf": "07 Molecules/sdf/4136cfee5f.sdf", "svg": "07 Molecules/_svg/4136cfee5f.svg", "name": "bromobenzene", "role": "reactant", "dashed": [], "note": "07 Molecules/bromobenzene"}, {"sdf": "07 Molecules/sdf/e5afc2c09e.sdf", "svg": "07 Molecules/_svg/e5afc2c09e.svg", "name": "amide ion (from KNH2)", "role": "reagent", "dashed": [], "note": "07 Molecules/amide ion"}, {"sdf": "07 Molecules/sdf/00446a01ba.sdf", "svg": "07 Molecules/_svg/00446a01ba.svg", "name": "benzyne (1,2-didehydrobenzene)", "role": "intermediate", "dashed": [], "note": "07 Molecules/benzyne (1,2-didehydrobenzene)"}, {"sdf": "07 Molecules/sdf/926a831ba6.sdf", "svg": "07 Molecules/_svg/926a831ba6.svg", "name": "2-aminophenyl anion", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-aminophenyl anion"}, {"sdf": "07 Molecules/sdf/9e83fe5a5d.sdf", "svg": "07 Molecules/_svg/9e83fe5a5d.svg", "name": "phenylamine (aniline)", "role": "product", "dashed": [], "note": "07 Molecules/phenylamine (aniline)"}]}, {"id": "ch16-benzyne-diels-alder-furan", "name": "Trapping benzyne with furan (Diels–Alder [4+2] cycloaddition)", "mols": [{"sdf": "07 Molecules/sdf/00446a01ba.sdf", "svg": "07 Molecules/_svg/00446a01ba.svg", "name": "benzyne (dienophile)", "role": "intermediate", "dashed": [], "note": "07 Molecules/benzyne (1,2-didehydrobenzene)"}, {"sdf": "07 Molecules/sdf/b911597a90.sdf", "svg": "07 Molecules/_svg/b911597a90.svg", "name": "furan (diene)", "role": "reagent", "dashed": [], "note": "07 Molecules/furan (diene)"}, {"sdf": "07 Molecules/sdf/1d0451db31.sdf", "svg": "07 Molecules/_svg/1d0451db31.svg", "name": "1,4-dihydro-1,4-epoxynaphthalene", "role": "product", "dashed": [], "note": "07 Molecules/1,4-dihydro-1,4-epoxynaphthalene"}, {"sdf": "07 Molecules/sdf/12eca2ac48.sdf", "svg": "07 Molecules/_svg/12eca2ac48.svg", "name": "cyclic [4+2] transition state", "role": "transition state", "dashed": [[1, 2], [0, 5]], "note": "07 Molecules/cyclic [4+2] transition state"}]}, {"id": "ch16-nbs-benzylic-bromination", "name": "Benzylic bromination of propylbenzene with NBS (radical chain)", "mols": [{"sdf": "07 Molecules/sdf/3b7add12ce.sdf", "svg": "07 Molecules/_svg/3b7add12ce.svg", "name": "bromine (trace, from NBS)", "role": "reagent", "dashed": [], "note": "07 Molecules/bromine"}, {"sdf": "07 Molecules/sdf/b42ac17b45.sdf", "svg": "07 Molecules/_svg/b42ac17b45.svg", "name": "bromine atom (radical)", "role": "intermediate", "dashed": [], "note": "07 Molecules/bromine radical"}, {"sdf": "07 Molecules/sdf/5cba236695.sdf", "svg": "07 Molecules/_svg/5cba236695.svg", "name": "propylbenzene", "role": "reactant", "dashed": [], "note": "07 Molecules/propylbenzene"}, {"sdf": "07 Molecules/sdf/0071331c44.sdf", "svg": "07 Molecules/_svg/0071331c44.svg", "name": "1-phenylpropyl (benzylic) radical", "role": "intermediate", "dashed": [], "note": "07 Molecules/1-phenylpropyl (benzylic) radical"}, {"sdf": "07 Molecules/sdf/a67736c3a1.sdf", "svg": "07 Molecules/_svg/a67736c3a1.svg", "name": "hydrogen bromide", "role": "product", "dashed": [], "note": "07 Molecules/hydrogen bromide"}, {"sdf": "07 Molecules/sdf/d97187809b.sdf", "svg": "07 Molecules/_svg/d97187809b.svg", "name": "(1-bromopropyl)benzene", "role": "product", "dashed": [], "note": "07 Molecules/(1-bromopropyl)benzene"}, {"sdf": "07 Molecules/sdf/6177591ec0.sdf", "svg": "07 Molecules/_svg/6177591ec0.svg", "name": "N-bromosuccinimide (NBS)", "role": "reagent", "dashed": [], "note": "07 Molecules/N-bromosuccinimide (NBS)"}, {"sdf": "07 Molecules/sdf/629d81414e.sdf", "svg": "07 Molecules/_svg/629d81414e.svg", "name": "succinimide (pyrrolidine-2,5-dione)", "role": "product", "dashed": [], "note": "07 Molecules/succinimide"}]}, {"id": "ch16-dopamine-benzylic-hydroxylation", "name": "Benzylic hydroxylation of dopamine to noradrenaline (dopamine β-monooxygenase) – truncated model", "mols": [{"sdf": "07 Molecules/sdf/d07d4f1587.sdf", "svg": "07 Molecules/_svg/d07d4f1587.svg", "name": "dopamine", "role": "reactant", "dashed": [], "note": "07 Molecules/dopamine"}, {"sdf": "07 Molecules/sdf/b58e7b4772.sdf", "svg": "07 Molecules/_svg/b58e7b4772.svg", "name": "Cu–O• species (truncated model of the enzyme's copper-oxyl)", "role": "catalyst", "dashed": [], "note": "07 Molecules/Cu–O• species (truncated model of the enzyme's copper-oxyl)"}, {"sdf": "07 Molecules/sdf/3beb9a5177.sdf", "svg": "07 Molecules/_svg/3beb9a5177.svg", "name": "benzylic radical", "role": "intermediate", "dashed": [], "note": "07 Molecules/benzylic radical"}, {"sdf": "07 Molecules/sdf/eed4a2425d.sdf", "svg": "07 Molecules/_svg/eed4a2425d.svg", "name": "(R)-norepinephrine (noradrenaline)", "role": "product", "dashed": [], "note": "07 Molecules/(R)-norepinephrine (noradrenaline) (eed4)"}, {"sdf": "07 Molecules/sdf/d1ce320ae3.sdf", "svg": "07 Molecules/_svg/d1ce320ae3.svg", "name": "Cu", "role": "product", "dashed": [], "note": "07 Molecules/Cu"}]}]})
```


## Electrophilic bromination of benzene (Br2 / FeBr3)

<div class="mx-meta"><b>electrophilic aromatic substitution</b> · Br₂, FeBr₃ (or Fe filings) · room temperature, dry, halogen carrier FeBr₃; in the dark · §16.1</div>
<div class="mx-eq">benzene + Br₂ → bromobenzene + HBr (FeBr₃ regenerated)</div>

FeBr₃ polarises Br₂ so that it reacts as 'Br⁺'. The ring π electrons attack it in the slow step to give a resonance-stabilised, non-aromatic arenium ion (σ-complex); loss of H⁺ then restores the aromatic ring, so substitution (not addition) occurs.

> [!why] Key points
> Substitution, not addition: adding Br⁻ to the arenium ion would destroy ~150 kJ mol⁻¹ of aromatic stabilisation, so the overall addition would be endergonic.
> Chlorination (Cl₂/FeCl₃ or AlCl₃) is identical with Cl in place of Br.
> Iodination needs an oxidant (H₂O₂ or CuCl₂) to make an 'I⁺' species from I₂; fluorination uses an N–F⁺ reagent (Selectfluor).
> Unlike alkenes, benzene does not decolorise bromine water without a catalyst.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch16-bromination-benzene"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: FeBr3 polarises Br2 (formation of the electrophile)
> ![[mech-ch16-bromination-benzene-s1-dc7a04a718.svg]]
> > [!step] Electrons
> > A lone pair on one Br atom is donated into the empty orbital of the Lewis acid FeBr3. The Br–Br bond becomes strongly polarised, and the outer Br behaves as Br⁺ (often written Br⁺ FeBr₄⁻).
>
> *3D:* [[07 Molecules/bromine|bromine]] · [[07 Molecules/iron(III) bromide (Lewis-acid halogen carrier)|iron(III) bromide (Lewis-acid halogen carrier)]] · [[07 Molecules/Br2–FeBr3 complex ('Br+ FeBr4−')|Br2–FeBr3 complex ('Br+ FeBr4−')]]
>
>
> ### Step 2: Ring π electrons attack Br (slow, rate-determining)
> ![[mech-ch16-bromination-benzene-s2-2e430e0cc0.svg]]
> > [!step] Electrons
> > A pair of π electrons from the ring forms a new C–Br bond; the Br–Br bonding pair leaves with the FeBr₃ as FeBr₄⁻. The arenium ion is resonance-stabilised (+ shared over C2, C4 and C6) but has lost its aromaticity, so this step is endergonic and slow.
>
> *3D:* [[07 Molecules/benzene|benzene]] · [[07 Molecules/arenium (Wheland) ion|arenium ion (σ-complex, Wheland intermediate)]] · [[07 Molecules/tetrabromoferrate(III) ion|tetrabromoferrate(III) ion]] · [[07 Molecules/TS of the rate-determining step (f9f0)|TS of the rate-determining step]]
>
>
> ### Step 3: Loss of H+ restores the aromatic ring (fast)
> ![[mech-ch16-bromination-benzene-s3-7d1b789ef2.svg]]
> > [!step] Electrons
> > FeBr₄⁻ acts as a base: a Br lone pair takes the H⁺ from the sp³ carbon, and the C–H bonding pair moves back into the ring to re-form the aromatic sextet. HBr is released and FeBr₃ is regenerated (it is a catalyst).
>
> *3D:* [[07 Molecules/bromobenzene|bromobenzene]] · [[07 Molecules/hydrogen bromide|hydrogen bromide]] · [[07 Molecules/iron(III) bromide (Lewis-acid halogen carrier)|iron(III) bromide (regenerated)]]


## Electrophilic fluorination of benzene with Selectfluor (F-TEDA-BF4)

<div class="mx-meta"><b>electrophilic aromatic substitution</b> · F-TEDA-BF₄ (Selectfluor), CF₃SO₃H (TfOH) · strong acid (triflic acid), room temperature · §16.2</div>
<div class="mx-eq">benzene + R₃N⁺–F → fluorobenzene + R₃N⁺–H</div>

F₂ itself is far too reactive, so an 'F⁺' source is used: a fluorine bonded to a positively charged nitrogen. The ring attacks F, the N–F bonding pair stays on N, and loss of H⁺ gives fluorobenzene.

> [!why] Key points
> This is Problem 16-2. In the real reagent the nitrogen is part of a bicyclic dication (TEDA = 1-chloromethyl-1,4-diazoniabicyclo[2.2.2]octane), shown here as a simple R₃N⁺–F.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch16-fluorination-selectfluor"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Ring attacks the electrophilic fluorine
> ![[mech-ch16-fluorination-selectfluor-s1-735c0d9f4f.svg]]
> > [!step] Electrons
> > The N⁺–F bond is polarised with F δ+. Ring π electrons form the C–F bond and the N–F bonding pair moves onto nitrogen, leaving a neutral amine (here a truncated model of the TEDA cage) and an arenium ion.
>
> *3D:* [[07 Molecules/benzene|benzene]] · [[07 Molecules/N-fluorotrimethylammonium (truncated model of F-TEDA)|N-fluorotrimethylammonium (truncated model of F-TEDA)]] · [[07 Molecules/fluoro-arenium ion|fluoro-arenium ion]]
>
>
> ### Step 2: Deprotonation regenerates the aromatic ring
> ![[mech-ch16-fluorination-selectfluor-s2-d54d9ab92d.svg]]
> > [!step] Electrons
> > A base (here the amine released in step 1) removes H⁺ from the sp³ ring carbon; the C–H electrons re-form the aromatic π system.
>
> *3D:* [[07 Molecules/fluorobenzene|fluorobenzene]] · [[07 Molecules/trimethylammonium ion (truncated model)|trimethylammonium ion (truncated model)]]


## Biological iodination of tyrosine by HOI (thyroxine biosynthesis) – truncated model

<div class="mx-meta"><b>electrophilic aromatic substitution, biological / enzymatic</b> · I⁻ + H₂O₂ (thyroid peroxidase) → HOI, H⁺ · thyroid gland, enzyme-catalysed, pH ~7 · §16.2</div>
<div class="mx-eq">tyrosine residue + HOI → 3-iodotyrosine + H₂O</div>

Thyroid peroxidase oxidises I⁻ with H₂O₂ to an 'I⁺' species, probably HOI. Protonated HOI is attacked by the electron-rich phenol ring ortho to the OH, and loss of H⁺ gives the iodinated ring. 4-Methylphenol stands in for tyrosine.

> [!why] Key points
> A second iodination gives 3,5-diiodotyrosine; two such residues then couple to give thyroxine (T4).
> The phenol OH is a strong activator, so no Lewis-acid catalyst is needed.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch16-iodination-tyrosine"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Protonation of hypoiodous acid
> ![[mech-ch16-iodination-tyrosine-s1-a9450531b9.svg]]
> > [!step] Electrons
> > An O lone pair of HO–I takes H⁺ from an acid (H₃O⁺ shown). Water is now the leaving group, so I is strongly electrophilic ('I⁺ equivalent').
>
> *3D:* [[07 Molecules/hypoiodous acid|hypoiodous acid]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid)]] · [[07 Molecules/protonated hypoiodous acid|protonated hypoiodous acid]]
>
>
> ### Step 2: Phenol ring attacks iodine ortho to OH
> ![[mech-ch16-iodination-tyrosine-s2-7fbaa1d5a3.svg]]
> > [!step] Electrons
> > The π bond next to the activating OH group attacks I; the I–O bond breaks and water leaves. The positive charge lands on the carbon carrying OH, where an O lone pair can delocalise it (oxonium resonance form) – which is why –OH directs ortho/para.
>
> *3D:* [[07 Molecules/4-methylphenol (truncated model of the tyrosine side chain)|4-methylphenol (truncated model of the tyrosine side chain)]] · [[07 Molecules/iodo-arenium ion|iodo-arenium ion]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 3: Loss of H+ re-aromatises the ring
> ![[mech-ch16-iodination-tyrosine-s3-67a06d5efd.svg]]
> > [!step] Electrons
> > Water (or a basic residue in the enzyme) removes the H⁺ from the sp³ carbon and the aromatic ring re-forms.
>
> *3D:* [[07 Molecules/2-iodo-4-methylphenol (model of 3-iodotyrosine)|2-iodo-4-methylphenol (model of 3-iodotyrosine)]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium (hydronium) ion – conjugate acid]]


## Nitration of benzene (conc. HNO3 / conc. H2SO4)

<div class="mx-meta"><b>electrophilic aromatic substitution, acid–base</b> · conc. HNO₃, conc. H₂SO₄ · 'nitrating mixture', below 55 °C (to avoid dinitration) · §16.2</div>
<div class="mx-eq">C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O (H₂SO₄ catalyst)</div>

Sulfuric acid protonates nitric acid; loss of water gives the nitronium ion, NO₂⁺, the electrophile. Benzene attacks N in the slow step to give an arenium ion, and loss of H⁺ gives nitrobenzene; H₂SO₄ is regenerated.

> [!why] Key points
> Above ~55 °C a second (meta) nitro group goes on.
> Nitrobenzene is reduced to phenylamine (aniline) by Sn/conc. HCl, Fe/HCl or SnCl₂, then NaOH – the standard way to put NH₂ on a ring.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch16-nitration-benzene"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Sulfuric acid protonates nitric acid
> ![[mech-ch16-nitration-benzene-s1-f196b6abe8.svg]]
> > [!step] Electrons
> > H₂SO₄ is the stronger acid: a lone pair on the OH oxygen of HNO₃ takes its H⁺ (HNO₃ acts as a base). Overall: HNO₃ + 2H₂SO₄ → NO₂⁺ + H₃O⁺ + 2HSO₄⁻.
>
> *3D:* [[07 Molecules/nitric acid|nitric acid]] · [[07 Molecules/sulfuric acid|sulfuric acid]]
>
>
> ### Step 2: Loss of water gives the nitronium ion
> ![[mech-ch16-nitration-benzene-s2-76310821e5.svg]]
> > [!step] Electrons
> > A lone pair on O⁻ forms a second N=O bond as the N–O bond to the protonated OH breaks; water leaves and the linear nitronium ion O=N⁺=O is formed.
>
> *3D:* [[07 Molecules/protonated nitric acid|protonated nitric acid]] · [[07 Molecules/nitronium ion (electrophile)|nitronium ion (electrophile)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 3: Benzene attacks NO2+ (rate-determining)
> ![[mech-ch16-nitration-benzene-s3-c01611d0e9.svg]]
> > [!step] Electrons
> > Two π electrons from the ring form the C–N bond; one N=O π pair moves onto oxygen so that N keeps an octet. The arenium ion is resonance-stabilised but not aromatic.
>
> *3D:* [[07 Molecules/benzene|benzene]] · [[07 Molecules/nitro-arenium ion|nitro-arenium ion]] · [[07 Molecules/TS of the rate-determining step (472f)|TS of the rate-determining step]]
>
>
> ### Step 4: Loss of H+ gives nitrobenzene
> ![[mech-ch16-nitration-benzene-s4-5824b09efb.svg]]
> > [!step] Electrons
> > HSO₄⁻ (or H₂O) removes the H⁺ from the sp³ carbon; the C–H electrons restore the aromatic ring and H₂SO₄ is regenerated.
>
> *3D:* [[07 Molecules/nitrobenzene|nitrobenzene]] · [[07 Molecules/hydrogensulfate ion|hydrogensulfate ion]] · [[07 Molecules/sulfuric acid|sulfuric acid (regenerated)]]


## Sulfonation of benzene (fuming sulfuric acid)

<div class="mx-meta"><b>electrophilic aromatic substitution, acid–base</b> · SO₃, H₂SO₄ (fuming sulfuric acid, oleum) · warm; reversible – desulfonation in hot dilute aqueous acid · §16.2</div>
<div class="mx-eq">C₆H₆ + SO₃ ⇌ C₆H₅SO₃H</div>

SO₃ is protonated by H₂SO₄ to give HSO₃⁺ (or SO₃ itself reacts). The ring attacks sulfur, and loss of H⁺ gives benzenesulfonic acid. Every step is reversible, so the reaction can be driven backwards by steam/dilute acid.

> [!why] Key points
> Reversibility: heating ArSO₃H with dilute aqueous acid runs every step backwards (ipso-protonation, loss of SO₃) – useful for using –SO₃H as a temporary blocking group (Problem 16-29).
> Sulfonation is the key step in making sulfa drugs such as sulfanilamide.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch16-sulfonation-benzene"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Protonation of SO3 by H2SO4
> ![[mech-ch16-sulfonation-benzene-s1-d565e78663.svg]]
> > [!step] Electrons
> > An oxygen of SO₃ (drawn in its charge-separated form, O⁻–S⁺(=O)₂) takes H⁺ from H₂SO₄, giving the very electrophilic HSO₃⁺ ion and HSO₄⁻.
>
> *3D:* [[07 Molecules/sulfur trioxide|sulfur trioxide]] · [[07 Molecules/sulfuric acid|sulfuric acid]] · [[07 Molecules/HSO3+ (electrophile)|HSO3+ (electrophile)]]
>
>
> ### Step 2: Benzene attacks sulfur
> ![[mech-ch16-sulfonation-benzene-s2-2fc8287b8e.svg]]
> > [!step] Electrons
> > Ring π electrons form the C–S bond; an S=O π pair moves onto oxygen. An arenium ion carrying –S⁺(O⁻)(=O)OH is formed.
>
> *3D:* [[07 Molecules/benzene|benzene]] · [[07 Molecules/sulfo-arenium ion|sulfo-arenium ion]]
>
>
> ### Step 3: Loss of H+ gives benzenesulfonic acid
> ![[mech-ch16-sulfonation-benzene-s3-98054b4bbe.svg]]
> > [!step] Electrons
> > HSO₄⁻ removes H⁺ from the sp³ carbon, regenerating the aromatic ring and H₂SO₄.
>
> *3D:* [[07 Molecules/benzenesulfonic acid|benzenesulfonic acid]] · [[07 Molecules/sulfuric acid|sulfuric acid (regenerated)]] · [[07 Molecules/C6H6O3S|C6H6O3S]]


## Enzymatic hydroxylation of p-hydroxyphenylacetate by FAD hydroperoxide – truncated model

<div class="mx-meta"><b>electrophilic aromatic substitution, biological / enzymatic, oxidation</b> · O₂, FADH₂, p-hydroxyphenylacetate-3-hydroxylase · enzyme active site, pH ~7 · §16.2</div>
<div class="mx-eq">p-hydroxyphenylacetate + FAD–OOH → 3,4-dihydroxyphenylacetate + FAD–OH</div>

FADH₂ reacts with O₂ to give a flavin 4a-hydroperoxide. Protonation of its inner oxygen by an acid in the enzyme makes the terminal OH an 'OH⁺ equivalent'; the activated ring attacks it, and loss of H⁺ gives the catechol.

> [!why] Key points
> Direct hydroxylation of an arene is rare in the lab; nature uses activated peroxides.
> The FAD–OOH forms from FADH₂ + O₂; FAD–OH later loses water to regenerate FAD.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch16-fad-hydroxylation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Ring attacks the terminal OH of protonated FAD–OOH
> ![[mech-ch16-fad-hydroxylation-s1-ebc1b3e687.svg]]
> > [!step] Electrons
> > As an acid HA (ethanoic acid shown as a model) protonates the inner peroxide oxygen, the weak O–O bond breaks heterolytically and the ring π electrons (next to the activating OH) form a C–O bond to the outer oxygen. FAD–OH (4a-hydroxyflavin) is the leaving group.
>
> *3D:* [[07 Molecules/p-hydroxyphenylacetate (4-hydroxyphenylethanoate)|p-hydroxyphenylacetate (4-hydroxyphenylethanoate)]] · [[07 Molecules/flavin 4a-hydroperoxide (truncated model of FAD–OOH)|flavin 4a-hydroperoxide (truncated model of FAD–OOH)]] · [[07 Molecules/ethanoic (acetic) acid|general acid HA (modelled as ethanoic acid)]]
>
>
> ### Step 2: Loss of H+ restores aromaticity
> ![[mech-ch16-fad-hydroxylation-s2-783a43eb9e.svg]]
> > [!step] Electrons
> > A base in the active site removes the H⁺ from the sp³ carbon; the ring re-aromatises to give the 1,2-diol (catechol).
>
> *3D:* [[07 Molecules/3,4-dihydroxyphenylacetate|3,4-dihydroxyphenylacetate]] · [[07 Molecules/4a-hydroxyflavin (truncated model of FAD–OH)|4a-hydroxyflavin (truncated model of FAD–OH)]] · [[07 Molecules/ethanoic (acetic) acid|ethanoic (acetic) acid]]


## Friedel–Crafts alkylation of benzene with 2-chloropropane

<div class="mx-meta"><b>electrophilic aromatic substitution</b> · (CH₃)₂CHCl, AlCl₃ · anhydrous AlCl₃, room temperature/warm, excess benzene to limit polyalkylation · §16.3</div>
<div class="mx-eq">benzene + 2-chloropropane → (propan-2-yl)benzene (cumene) + HCl</div>

AlCl₃ accepts Cl from the alkyl chloride to make a carbocation, which is attacked by the ring. Loss of H⁺ to AlCl₄⁻ gives the alkylbenzene, HCl and regenerated AlCl₃.

> [!why] Key points
> Limitations: (1) alkyl halides only – aryl and vinylic halides do not ionise; (2) fails on rings carrying –NO₂, –CN, C=O, –SO₃H, –NR₃⁺ or basic –NH₂/–NHR/–NR₂ groups; (3) polyalkylation, because the product is more reactive than benzene; (4) carbocation rearrangements.
> Alkenes + H⁺ (e.g. propene/H₃PO₄) or alcohols + acid give the same cations.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch16-friedel-crafts-alkylation"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: AlCl3 generates the carbocation
> ![[mech-ch16-friedel-crafts-alkylation-s1-6ae8c9bb1e.svg]]
> > [!step] Electrons
> > A Cl lone pair is donated to the empty p orbital of Al; the weakened C–Cl bond then breaks heterolytically, giving the propan-2-yl (isopropyl) cation and AlCl₄⁻.
>
> *3D:* [[07 Molecules/2-chloropropane|2-chloropropane]] · [[07 Molecules/aluminium chloride|aluminium chloride]] · [[07 Molecules/propan-2-yl cation|propan-2-yl cation]]
>
>
> ### Step 2: Ring attacks the carbocation (rate-determining)
> ![[mech-ch16-friedel-crafts-alkylation-s2-34e3f098ff.svg]]
> > [!step] Electrons
> > Ring π electrons form the new C–C bond to the cationic carbon, giving the arenium ion.
>
> *3D:* [[07 Molecules/benzene|benzene]] · [[07 Molecules/arenium ion (ae56)|arenium ion]]
>
>
> ### Step 3: AlCl4− removes H+
> ![[mech-ch16-friedel-crafts-alkylation-s3-5602b68da8.svg]]
> > [!step] Electrons
> > A Cl of AlCl₄⁻ takes the ring H⁺; the C–H electrons re-form the aromatic ring, and HCl and AlCl₃ are released.
>
> *3D:* [[07 Molecules/(propan-2-yl)benzene (cumene)|(propan-2-yl)benzene (cumene)]] · [[07 Molecules/hydrogen chloride (Brønsted–Lowry acid)|hydrogen chloride]] · [[07 Molecules/aluminium chloride|aluminium chloride (regenerated)]]


## Friedel–Crafts alkylation with a 1,2-hydride shift (2-chloro-3-methylbutane)

<div class="mx-meta"><b>electrophilic aromatic substitution, rearrangement</b> · 2-chloro-3-methylbutane, AlCl₃ · anhydrous AlCl₃ · §16.3</div>
<div class="mx-eq">benzene + 2-chloro-3-methylbutane → (2-methylbutan-2-yl)benzene + HCl</div>

The secondary carbocation first formed rearranges by a 1,2-hydride shift to the more stable tertiary cation before it is trapped by the ring, so the product carries a tertiary (1,1-dimethylpropyl) group (Worked Example 16.1).

> [!why] Key points
> Same idea with 1-chlorobutane: the 1° butyl cation (or its AlCl₃ complex) undergoes a hydride shift to the 2° cation, giving ~2:1 (butan-2-yl)benzene : butylbenzene at 0 °C.
> To put an unbranched chain on a ring, use Friedel–Crafts acylation then H₂/Pd reduction.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch16-friedel-crafts-hydride-shift"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Ionisation by AlCl3 gives a 2° carbocation
> ![[mech-ch16-friedel-crafts-hydride-shift-s1-6cd7757e59.svg]]
> > [!step] Electrons
> > Cl donates a lone pair to AlCl₃ and the C–Cl bond breaks, giving the secondary 3-methylbutan-2-yl cation.
>
> *3D:* [[07 Molecules/2-chloro-3-methylbutane (unrearranged, Cl⁻ attacks the 2° cation)|2-chloro-3-methylbutane]] · [[07 Molecules/aluminium chloride|aluminium chloride]]
>
>
> ### Step 2: 1,2-Hydride shift to the 3° carbocation
> ![[mech-ch16-friedel-crafts-hydride-shift-s2-adfeb5bcca.svg]]
> > [!step] Electrons
> > The H on the neighbouring carbon moves with its bonding pair (as H⁻) to the cationic carbon; the positive charge moves to the tertiary carbon, which is stabilised by three alkyl groups (inductive effect + hyperconjugation).
>
> *3D:* [[07 Molecules/3-methylbutan-2-yl cation (2°)|3-methylbutan-2-yl cation (2°)]] · [[07 Molecules/2-methylbutan-2-yl cation (3°)|2-methylbutan-2-yl cation (3°)]]
>
>
> ### Step 3: Ring attacks the tertiary cation
> ![[mech-ch16-friedel-crafts-hydride-shift-s3-797112fa88.svg]]
> > [!step] Electrons
> > Ring π electrons form the C–C bond to the tertiary cationic carbon.
>
> *3D:* [[07 Molecules/benzene|benzene]] · [[07 Molecules/arenium ion (5092)|arenium ion]]
>
>
> ### Step 4: Loss of H+
> ![[mech-ch16-friedel-crafts-hydride-shift-s4-609c6307f2.svg]]
> > [!step] Electrons
> > AlCl₄⁻ removes H⁺ and the aromatic ring is restored.
>
> *3D:* [[07 Molecules/(2-methylbutan-2-yl)benzene [(1,1-dimethylpropyl)benzene]|(2-methylbutan-2-yl)benzene [(1,1-dimethylpropyl)benzene]]] · [[07 Molecules/hydrogen chloride (Brønsted–Lowry acid)|hydrogen chloride (Brønsted–Lowry acid)]] · [[07 Molecules/aluminium chloride|aluminium chloride]]


## Friedel–Crafts alkylation with a 1,2-methyl (alkyl) shift (1-chloro-2,2-dimethylpropane)

<div class="mx-meta"><b>electrophilic aromatic substitution, rearrangement</b> · (CH₃)₃CCH₂Cl, AlCl₃ · anhydrous AlCl₃ · §16.3</div>
<div class="mx-eq">benzene + 1-chloro-2,2-dimethylpropane → (1,1-dimethylpropyl)benzene + HCl</div>

The primary 2,2-dimethylpropyl (neopentyl) cation (really its AlCl₃ complex) rearranges by a 1,2-methyl shift to the tertiary 2-methylbutan-2-yl cation, which then alkylates the ring.

> [!why] Key points
> Alkyl shifts, like hydride shifts, always go towards the more stable cation (1° → 3° here).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch16-friedel-crafts-methyl-shift"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Ionisation with a 1,2-methyl shift
> ![[mech-ch16-friedel-crafts-methyl-shift-s1-cd8bebf96f.svg]]
> > [!step] Electrons
> > As AlCl₃ pulls Cl⁻ away from the primary carbon, a methyl group on the next carbon migrates with its bonding pair to that carbon. A free primary cation is too unstable to form, so the shift probably happens as the C–Cl bond breaks, giving the 3° cation directly.
>
> *3D:* [[07 Molecules/1-chloro-2,2-dimethylpropane|1-chloro-2,2-dimethylpropane]] · [[07 Molecules/aluminium chloride|aluminium chloride]] · [[07 Molecules/2-methylbutan-2-yl cation (3°)|2-methylbutan-2-yl cation (3°)]]
>
>
> ### Step 2: Ring attacks the tertiary cation
> ![[mech-ch16-friedel-crafts-methyl-shift-s2-797112fa88.svg]]
> > [!step] Electrons
> > Ring π electrons bond to the tertiary cationic carbon.
>
> *3D:* [[07 Molecules/benzene|benzene]] · [[07 Molecules/arenium ion (5092)|arenium ion]]
>
>
> ### Step 3: Loss of H+
> ![[mech-ch16-friedel-crafts-methyl-shift-s3-609c6307f2.svg]]
> > [!step] Electrons
> > AlCl₄⁻ removes H⁺; aromaticity is restored and AlCl₃ regenerated.
>
> *3D:* [[07 Molecules/(2-methylbutan-2-yl)benzene [(1,1-dimethylpropyl)benzene]|(1,1-dimethylpropyl)benzene]] · [[07 Molecules/hydrogen chloride (Brønsted–Lowry acid)|hydrogen chloride (Brønsted–Lowry acid)]] · [[07 Molecules/aluminium chloride|aluminium chloride]]


## Friedel–Crafts acylation of benzene with ethanoyl (acetyl) chloride

<div class="mx-meta"><b>electrophilic aromatic substitution</b> · CH₃COCl, AlCl₃ · anhydrous AlCl₃ (≥1 equivalent), reflux ~50 °C; aqueous work-up · §16.3</div>
<div class="mx-eq">benzene + CH₃COCl → phenylethanone (acetophenone) + HCl</div>

AlCl₃ removes Cl⁻ from the acyl chloride to form a resonance-stabilised acylium ion, RC≡O⁺. The ring attacks the acylium carbon and loss of H⁺ gives an aryl ketone. The acylium ion does not rearrange, and the ketone product is deactivated, so only one acyl group goes on.

> [!why] Key points
> No rearrangement and no polyacylation.
> Acylation + H₂/Pd (or Clemmensen/Wolff–Kishner, Ch 19) gives straight-chain alkylbenzenes that direct alkylation cannot.
> Same substrate limits as alkylation (Figure 16.9).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch16-friedel-crafts-acylation"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Formation of the acylium ion
> ![[mech-ch16-friedel-crafts-acylation-s1-1823ce0bf2.svg]]
> > [!step] Electrons
> > Cl donates a lone pair to AlCl₃; the C–Cl bond breaks while an O lone pair forms a third C–O bond. The acylium ion CH₃C≡O⁺ ↔ CH₃C⁺=O is stabilised by the oxygen lone pair.
>
> *3D:* [[07 Molecules/ethanoyl chloride (acetyl chloride)|ethanoyl chloride (acetyl chloride)]] · [[07 Molecules/aluminium chloride|aluminium chloride]] · [[07 Molecules/ethanoyl (acylium) cation|ethanoyl (acylium) cation]]
>
>
> ### Step 2: Ring attacks the acylium carbon (rate-determining)
> ![[mech-ch16-friedel-crafts-acylation-s2-72001590a8.svg]]
> > [!step] Electrons
> > Ring π electrons form the C–C bond to the acylium carbon; one C≡O π pair moves back onto oxygen.
>
> *3D:* [[07 Molecules/benzene|benzene]] · [[07 Molecules/acyl-arenium ion|acyl-arenium ion]]
>
>
> ### Step 3: Loss of H+ gives the ketone
> ![[mech-ch16-friedel-crafts-acylation-s3-7eb306042f.svg]]
> > [!step] Electrons
> > AlCl₄⁻ removes H⁺; the ring re-aromatises. HCl and AlCl₃ are formed (in practice AlCl₃ stays complexed to the ketone O until water is added, so a full equivalent is needed).
>
> *3D:* [[07 Molecules/1-phenylethan-1-one (acetophenone)|1-phenylethan-1-one (acetophenone)]] · [[07 Molecules/hydrogen chloride (Brønsted–Lowry acid)|hydrogen chloride]] · [[07 Molecules/aluminium chloride|aluminium chloride]]


## Biological Friedel–Crafts alkylation in phylloquinone (vitamin K1) biosynthesis – truncated model

<div class="mx-meta"><b>electrophilic aromatic substitution, biological / enzymatic, SN1</b> · phytyl diphosphate, Mg₂⁺ (enzyme) · enzyme active site; Mg₂⁺ assists loss of diphosphate · §16.3</div>
<div class="mx-eq">1,4-dihydroxy-2-naphthoic acid + phytyl diphosphate → 3-phytyl-1,4-dihydroxy-2-naphthoic acid + PPi</div>

Nature has no AlCl₃: the carbocation comes from an allylic diphosphate, whose ionisation is assisted by Mg₂⁺. The resonance-stabilised allylic cation is attacked by the electron-rich naphthalene ring (SEAr) and loss of H⁺ completes the substitution. The 20-carbon phytyl chain is truncated to a 3-methylbut-2-enyl (prenyl) group.

> [!why] Key points
> Compare: AlCl₃ assists loss of Cl⁻ in the lab; Mg²⁺ assists loss of diphosphate in the cell.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch16-vitamin-k-prenylation"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Diphosphate leaves to give an allylic carbocation
> ![[mech-ch16-vitamin-k-prenylation-s1-9b8469952f.svg]]
> > [!step] Electrons
> > Mg²⁺ (not shown) coordinates the diphosphate and makes it a good leaving group; the C–O bond breaks heterolytically (SN1-like) to give an allylic cation, delocalised over C1 and C3 of the chain.
>
> *3D:* [[07 Molecules/dimethylallyl diphosphate|dimethylallyl diphosphate (truncated model of phytyl diphosphate)]] · [[07 Molecules/dimethylallyl cation|allylic (prenyl) cation]] · [[07 Molecules/diphosphate ion (PPi)|diphosphate ion (PPi)]]
>
>
> ### Step 2: Naphthalene ring attacks the allylic cation
> ![[mech-ch16-vitamin-k-prenylation-s2-8a24d51ef9.svg]]
> > [!step] Electrons
> > The C3=C4 π bond of the hydroxylated ring forms the new C–C bond to the primary end of the allylic cation; the + lands on C4, next to an OH whose lone pair can stabilise it.
>
> *3D:* [[07 Molecules/1,4-dihydroxy-2-naphthoic acid|1,4-dihydroxy-2-naphthoic acid]] · [[07 Molecules/arenium-type intermediate|arenium-type intermediate]]
>
>
> ### Step 3: Loss of H+ restores aromaticity
> ![[mech-ch16-vitamin-k-prenylation-s3-f2efe89b35.svg]]
> > [!step] Electrons
> > A base removes H⁺ from the sp³ carbon and the aromatic ring re-forms. Decarboxylation, methylation and oxidation to the 1,4-quinone then lead to phylloquinone.
>
> *3D:* [[07 Molecules/3-prenyl-1,4-dihydroxy-2-naphthoic acid (model)|3-prenyl-1,4-dihydroxy-2-naphthoic acid (model)]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium (hydronium) ion – conjugate acid]]


## Nucleophilic aromatic substitution (addition–elimination) of 1-chloro-2-nitrobenzene by hydroxide

<div class="mx-meta"><b>nucleophilic aromatic substitution</b> · NaOH(aq) · 130 °C (room temperature for 2,4,6-trinitrochlorobenzene) · §16.6</div>
<div class="mx-eq">1-chloro-2-nitrobenzene + OH⁻ → 2-nitrophenol + Cl⁻</div>

OH⁻ adds to the carbon bearing Cl, giving a resonance-stabilised carbanion (Meisenheimer complex) whose negative charge is delocalised onto the ortho/para nitro group. Cl⁻ is then expelled and the ring re-aromatises. Electron-withdrawing groups ortho or para to the leaving group are essential.

> [!why] Key points
> Not SN1 (aryl cations are too unstable) and not SN2 (backside attack would have to pass through the ring).
> m-Chloronitrobenzene does not react: the negative charge can never reach the carbon carrying NO₂.
> F is the best leaving group here because the addition step is rate-determining and F makes the ring carbon most δ+ (Sanger's reagent, 2,4-dinitrofluorobenzene).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch16-snar-addition-elimination"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Nucleophilic addition: Meisenheimer complex (rate-determining)
> ![[mech-ch16-snar-addition-elimination-s1-a8283ab253.svg]]
> > [!step] Electrons
> > A lone pair on OH⁻ attacks the δ+ ring carbon bearing Cl; a π pair moves onto the adjacent carbon. The carbanion is delocalised round the ring and onto the oxygens of the ortho NO₂ group (resonance form with N=C and O⁻).
>
> *3D:* [[07 Molecules/1-chloro-2-nitrobenzene|1-chloro-2-nitrobenzene]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]] · [[07 Molecules/Meisenheimer complex|Meisenheimer complex]] · [[07 Molecules/TS of the addition step|TS of the addition step]]
>
>
> ### Step 2: Elimination of chloride
> ![[mech-ch16-snar-addition-elimination-s2-dc14be6ec1.svg]]
> > [!step] Electrons
> > The carbanion lone pair re-forms the C=C π bond and the C–Cl bonding pair leaves as Cl⁻, restoring the aromatic ring.
>
> *3D:* [[07 Molecules/2-nitrophenol (deprotonated to the phenoxide in excess NaOH)|2-nitrophenol (deprotonated to the phenoxide in excess NaOH)]] · [[07 Molecules/chloride ion – conjugate base|chloride ion]]


## Benzyne mechanism: bromobenzene + KNH2 in liquid NH3

<div class="mx-meta"><b>elimination (other), addition (other), nucleophilic aromatic substitution</b> · KNH₂, NH₃(l) · liquid ammonia, −33 °C · §16.7</div>
<div class="mx-eq">bromobenzene + NH₂⁻ → phenylamine (aniline) + Br⁻</div>

The very strong base removes the H ortho to Br and Br⁻ leaves, giving benzyne (elimination). NH₂⁻ then adds to either end of the strained 'triple' bond and the aryl anion is protonated by NH₃ (addition). The symmetrical intermediate explains why a 14C label ends up equally at C1 and C2.

> [!why] Key points
> Dow process: chlorobenzene + NaOH(aq), 340 °C, 170 atm → phenol, also via benzyne.
> Unsymmetrical arynes give mixtures: p-bromotoluene → m- + p-methylaniline (Problems 16-17, 16-69).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch16-benzyne-elimination-addition"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Elimination of HBr gives benzyne
> ![[mech-ch16-benzyne-elimination-addition-s1-13504b3006.svg]]
> > [!step] Electrons
> > NH₂⁻ removes the H ortho to Br; the C–H electrons, held in an sp² orbital in the ring plane, overlap with the sp² orbital on the neighbouring carbon as Br⁻ leaves, forming the weak extra (in-plane) π bond of benzyne.
>
> *3D:* [[07 Molecules/bromobenzene|bromobenzene]] · [[07 Molecules/amide ion|amide ion (from KNH2)]] · [[07 Molecules/benzyne (1,2-didehydrobenzene)|benzyne (1,2-didehydrobenzene)]]
>
>
> ### Step 2: Amide adds to benzyne
> ![[mech-ch16-benzyne-elimination-addition-s2-3115e2d097.svg]]
> > [!step] Electrons
> > NH₂⁻ attacks one benzyne carbon; the in-plane π pair moves onto the other carbon, giving an aryl anion (lone pair in an sp² orbital).
>
> *3D:* [[07 Molecules/benzyne (1,2-didehydrobenzene)|benzyne]] · [[07 Molecules/2-aminophenyl anion|2-aminophenyl anion]]
>
>
> ### Step 3: Protonation by ammonia
> ![[mech-ch16-benzyne-elimination-addition-s3-f337bdfb76.svg]]
> > [!step] Electrons
> > The aryl anion takes H⁺ from the solvent NH₃, giving phenylamine and regenerating NH₂⁻.
>
> *3D:* [[07 Molecules/phenylamine (aniline)|phenylamine (aniline)]] · [[07 Molecules/amide ion|amide ion]]


## Trapping benzyne with furan (Diels–Alder [4+2] cycloaddition)

<div class="mx-meta"><b>pericyclic</b> · furan, benzyne (from PhBr + KNH₂) · generated in situ in the presence of furan · §16.7</div>
<div class="mx-eq">benzyne + furan → 1,4-dihydro-1,4-epoxynaphthalene</div>

Benzyne's strained, weak in-plane π bond makes it a very reactive dienophile. Furan (diene) and benzyne combine in one concerted, cyclic six-electron step, forming two new σ bonds. Trapping a cycloadduct is the evidence that benzyne is an intermediate.

> [!why] Key points
> Same reaction is Problem 16-38 (benzyne from benzenediazonium-2-carboxylate, losing N₂ and CO₂).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch16-benzyne-diels-alder-furan"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted [4+2] cycloaddition
> ![[mech-ch16-benzyne-diels-alder-furan-s1-73984eb25d.svg]]
> > [!step] Electrons
> > Three electron pairs move round a six-membered cyclic transition state at the same time: the benzyne π pair and the two diene π pairs become two new C–C σ bonds and one new C=C in the former furan ring.
>
> *3D:* [[07 Molecules/benzyne (1,2-didehydrobenzene)|benzyne (dienophile)]] · [[07 Molecules/furan (diene)|furan (diene)]] · [[07 Molecules/1,4-dihydro-1,4-epoxynaphthalene|1,4-dihydro-1,4-epoxynaphthalene]] · [[07 Molecules/cyclic [4+2] transition state|cyclic [4+2] transition state]]


## Benzylic bromination of propylbenzene with NBS (radical chain)

<div class="mx-meta"><b>radical substitution</b> · N-bromosuccinimide (NBS), (PhCO₂)₂ initiator · CCl₄ (or other inert solvent), heat or light, benzoyl peroxide · §16.8</div>
<div class="mx-eq">propylbenzene → (1-bromopropyl)benzene (97%)</div>

A Br atom abstracts a benzylic H to give a resonance-stabilised benzylic radical; this reacts with Br₂ to give the product and a new Br atom (chain). NBS reacts with the HBr formed to keep a low, steady concentration of Br₂, so the ring is not brominated.

> [!why] Key points
> Termination: any two radicals combine (Br• + Br•, benzylic + Br•, benzylic + benzylic).
> The benzylic radical is delocalised over the ortho and para ring carbons; bromination still occurs only at the benzylic carbon because that keeps the ring aromatic.
> Compare allylic bromination with NBS (Section 10.3).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch16-nbs-benzylic-bromination"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Initiation: homolysis of Br–Br
> ![[mech-ch16-nbs-benzylic-bromination-s1-4297cfcde6.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the radical initiator (benzoyl peroxide) or light splits a trace of Br₂ homolytically into two Br atoms.
>
> *3D:* [[07 Molecules/bromine|bromine (trace, from NBS)]] · [[07 Molecules/bromine radical|bromine atom (radical)]]
>
>
> ### Step 2: Propagation 1: Br• abstracts a benzylic H
> ![[mech-ch16-nbs-benzylic-bromination-s2-cf42d94bd0.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: one electron from Br• and one from the benzylic C–H bond make H–Br; the other C–H electron stays on carbon. The benzylic C–H is the weakest C–H bond (~375 kJ mol⁻¹) because the radical formed is delocalised into the ring.
>
> *3D:* [[07 Molecules/propylbenzene|propylbenzene]] · [[07 Molecules/1-phenylpropyl (benzylic) radical|1-phenylpropyl (benzylic) radical]] · [[07 Molecules/hydrogen bromide|hydrogen bromide]]
>
>
> ### Step 3: Propagation 2: benzylic radical + Br2
> ![[mech-ch16-nbs-benzylic-bromination-s3-8ad51eb6eb.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the benzylic radical takes one Br atom from Br₂, forming the C–Br bond and releasing a new Br• that carries on the chain.
>
> *3D:* [[07 Molecules/(1-bromopropyl)benzene|(1-bromopropyl)benzene]] · [[07 Molecules/bromine radical|bromine atom (chain carrier)]]
>
>
> ### Step 4: NBS + HBr regenerates Br2 (polar step)
> ![[mech-ch16-nbs-benzylic-bromination-s4-851df7c41b.svg]]
> > [!step] Electrons
> > Not a radical step: HBr reacts with NBS (via its protonated form) to give Br₂ and succinimide. This keeps [Br₂] very low, so electrophilic addition/substitution on the ring does not compete.
>
> *3D:* [[07 Molecules/N-bromosuccinimide (NBS)|N-bromosuccinimide (NBS)]] · [[07 Molecules/succinimide|succinimide (pyrrolidine-2,5-dione)]] · [[07 Molecules/bromine|bromine]]


## Benzylic hydroxylation of dopamine to noradrenaline (dopamine β-monooxygenase) – truncated model

<div class="mx-meta"><b>biological / enzymatic, oxidation, radical substitution</b> · O₂, Cu enzyme (dopamine β-monooxygenase), ascorbate · enzyme active site · §16.8</div>
<div class="mx-eq">dopamine → (R)-norepinephrine (noradrenaline)</div>

A copper–oxygen radical species in the enzyme abstracts the pro-R benzylic hydrogen, giving a resonance-stabilised benzylic radical; the OH is then transferred from copper to carbon (radical 'rebound'). Cu–O• is modelled as a bare Cu–O unit.

> [!why] Key points
> Like KMnO₄ side-chain oxidation and NBS bromination, this reaction happens at the benzylic position because the benzylic radical is resonance-stabilised.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch16-dopamine-benzylic-hydroxylation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Cu–O• abstracts the pro-R benzylic H
> ![[mech-ch16-dopamine-benzylic-hydroxylation-s1-1230ede596.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the oxygen radical pairs its electron with one from the benzylic C–H bond to make O–H; a benzylic radical, stabilised by the ring, is left.
>
> *3D:* [[07 Molecules/dopamine|dopamine]] · [[07 Molecules/Cu–O• species (truncated model of the enzyme's copper-oxyl)|Cu–O• species (truncated model of the enzyme's copper-oxyl)]] · [[07 Molecules/benzylic radical|benzylic radical]]
>
>
> ### Step 2: OH rebound from copper to carbon
> ![[mech-ch16-dopamine-benzylic-hydroxylation-s2-9b71735691.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the benzylic radical takes the OH from copper, forming the C–O bond with retention of configuration at the site of the lost pro-R H; copper is reduced.
>
> *3D:* [[07 Molecules/(R)-norepinephrine (noradrenaline) (eed4)|(R)-norepinephrine (noradrenaline)]] · [[07 Molecules/Cu|Cu]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
