---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 23
page: "mechanisms"
mechanisms: 15
tags: ["oc/ch23", "oc/mechanisms", "mech/alpha-substitution", "mech/biological-enzymatic", "mech/condensation", "mech/conjugate-addition", "mech/e1cb", "mech/elimination-other", "mech/hydrolysis", "mech/nucleophilic-acyl-substitution-addition-elimination", "mech/nucleophilic-addition", "mech/tautomerism"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 23"]]})
```

> [!tabs]
> [[23 Source Notes|Source]] [[23 Simple Notes|Simple]] **Mechanisms** [[23 Flashcards|Flashcards]] [[23 Practice Questions|Questions]] [[23 Exam Paper|Paper]] [[23 Definitions|Defs]] [[23 Equations|Eqns]] [[22 Mechanisms|◀ 22]] [[24 Mechanisms|24 ▶]]

# 23 · Mechanisms

> [!lede]
> Every mechanism in chapter 23, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 23, strip: true})
```

> [!hero] 15 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (15)
> - [[#Base-catalysed aldol reaction of ethanal (acetaldehyde)|Base-catalysed aldol reaction of ethanal (acetaldehyde)]]
> - [[#Base-catalysed dehydration of an aldol product (E1cB)|Base-catalysed dehydration of an aldol product (E1cB)]]
> - [[#Acid-catalysed dehydration of 4-hydroxy-4-methylpentan-2-one via the enol|Acid-catalysed dehydration of 4-hydroxy-4-methylpentan-2-one via the enol]]
> - [[#Intramolecular aldol condensation of hexane-2,5-dione|Intramolecular aldol condensation of hexane-2,5-dione]]
> - [[#Claisen condensation of ethyl ethanoate (ethyl acetate)|Claisen condensation of ethyl ethanoate (ethyl acetate)]]
> - [[#Dieckmann cyclisation of diethyl heptanedioate|Dieckmann cyclisation of diethyl heptanedioate]]
> - [[#Michael reaction of ethyl acetoacetate with but-3-en-2-one|Michael reaction of ethyl acetoacetate with but-3-en-2-one]]
> - [[#Stork enamine reaction: cyclohexanone pyrrolidine enamine + but-3-en-2-one|Stork enamine reaction: cyclohexanone pyrrolidine enamine + but-3-en-2-one]]
> - [[#Robinson annulation: 2-methylcyclopentane-1,3-dione + but-3-en-2-one|Robinson annulation: 2-methylcyclopentane-1,3-dione + but-3-en-2-one]]
> - [[#Mixed aldol condensation of benzaldehyde with propanone|Mixed aldol condensation of benzaldehyde with propanone]]
> - [[#Base-catalysed retro-aldol cleavage of 4-hydroxy-4-methylpentan-2-one|Base-catalysed retro-aldol cleavage of 4-hydroxy-4-methylpentan-2-one]]
> - [[#Type I aldolase: enamine-mediated aldol of dihydroxyacetone phosphate and glyceraldehyde 3-phosphate|Type I aldolase: enamine-mediated aldol of dihydroxyacetone phosphate and glyceraldehyde 3-phosphate]]
> - [[#Type II aldolase: Zn²⁺-assisted enolate aldol (DHAP + glyceraldehyde 3-phosphate)|Type II aldolase: Zn²⁺-assisted enolate aldol (DHAP + glyceraldehyde 3-phosphate)]]
> - [[#Biological Claisen condensation: malonyl ACP + acetyl synthase → acetoacetyl ACP|Biological Claisen condensation: malonyl ACP + acetyl synthase → acetoacetyl ACP]]
> - [[#Retro-aldol cleavage of fructose (glycolysis, Chemistry Matters)|Retro-aldol cleavage of fructose (glycolysis, Chemistry Matters)]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch23-aldol-ethanal", "name": "Base-catalysed aldol reaction of ethanal (acetaldehyde)", "mols": [{"sdf": "07 Molecules/sdf/df269a697b.sdf", "svg": "07 Molecules/_svg/df269a697b.svg", "name": "ethanal", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanal (acetaldehyde)"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/2bf95fa767.sdf", "svg": "07 Molecules/_svg/2bf95fa767.svg", "name": "enolate ion of ethanal", "role": "intermediate", "dashed": [], "note": "07 Molecules/enolate ion of ethanal"}, {"sdf": "07 Molecules/sdf/b1e73fe657.sdf", "svg": "07 Molecules/_svg/b1e73fe657.svg", "name": "TS: enolate α-C adding to the acceptor C=O", "role": "transition state", "dashed": [[2, 3]], "note": "07 Molecules/TS - enolate α-C adding to the acceptor C=O"}, {"sdf": "07 Molecules/sdf/9b2f537158.sdf", "svg": "07 Molecules/_svg/9b2f537158.svg", "name": "alkoxide intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/alkoxide (9b2f)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/2c3a972266.sdf", "svg": "07 Molecules/_svg/2c3a972266.svg", "name": "3-hydroxybutanal (aldol)", "role": "product", "dashed": [], "note": "07 Molecules/3-hydroxybutanal (aldol)"}]}, {"id": "ch23-aldol-dehydration-base", "name": "Base-catalysed dehydration of an aldol product (E1cB)", "mols": [{"sdf": "07 Molecules/sdf/2c3a972266.sdf", "svg": "07 Molecules/_svg/2c3a972266.svg", "name": "3-hydroxybutanal", "role": "reactant", "dashed": [], "note": "07 Molecules/3-hydroxybutanal (aldol)"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/9e3b05dcf4.sdf", "svg": "07 Molecules/_svg/9e3b05dcf4.svg", "name": "enolate of the aldol", "role": "intermediate", "dashed": [], "note": "07 Molecules/enolate of the aldol"}, {"sdf": "07 Molecules/sdf/368dd147d8.sdf", "svg": "07 Molecules/_svg/368dd147d8.svg", "name": "TS: C–OH bond breaking from the enolate (rate-determining)", "role": "transition state", "dashed": [[3, 5]], "note": "07 Molecules/TS - C–OH bond breaking from the enolate (rate-determining)"}, {"sdf": "07 Molecules/sdf/4babcc5e44.sdf", "svg": "07 Molecules/_svg/4babcc5e44.svg", "name": "(E)-but-2-enal (crotonaldehyde)", "role": "product", "dashed": [], "note": "07 Molecules/(E)-but-2-enal (truncated model of 11-cis-retinal)"}]}, {"id": "ch23-aldol-dehydration-acid", "name": "Acid-catalysed dehydration of 4-hydroxy-4-methylpentan-2-one via the enol", "mols": [{"sdf": "07 Molecules/sdf/f40fc7bb53.sdf", "svg": "07 Molecules/_svg/f40fc7bb53.svg", "name": "4-hydroxy-4-methylpentan-2-one", "role": "reactant", "dashed": [], "note": "07 Molecules/4-hydroxy-4-methylpentan-2-one"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/bcdfa28a81.sdf", "svg": "07 Molecules/_svg/bcdfa28a81.svg", "name": "protonated ketone", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated ketone (bcdf)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/169bb8ae3c.sdf", "svg": "07 Molecules/_svg/169bb8ae3c.svg", "name": "enol", "role": "intermediate", "dashed": [], "note": "07 Molecules/enol"}, {"sdf": "07 Molecules/sdf/41e0a64cfd.sdf", "svg": "07 Molecules/_svg/41e0a64cfd.svg", "name": "protonated enol", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated enol"}, {"sdf": "07 Molecules/sdf/832eef4248.sdf", "svg": "07 Molecules/_svg/832eef4248.svg", "name": "4-methylpent-3-en-2-one (mesityl oxide)", "role": "product", "dashed": [], "note": "07 Molecules/4-methylpent-3-en-2-one (mesityl oxide)"}]}, {"id": "ch23-intramolecular-aldol-hexanedione", "name": "Intramolecular aldol condensation of hexane-2,5-dione", "mols": [{"sdf": "07 Molecules/sdf/c7007dbc99.sdf", "svg": "07 Molecules/_svg/c7007dbc99.svg", "name": "hexane-2,5-dione", "role": "reactant", "dashed": [], "note": "07 Molecules/hexane-2,5-dione"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/3d9784517b.sdf", "svg": "07 Molecules/_svg/3d9784517b.svg", "name": "enolate of hexane-2,5-dione", "role": "intermediate", "dashed": [], "note": "07 Molecules/enolate of hexane-2,5-dione"}, {"sdf": "07 Molecules/sdf/964accfa13.sdf", "svg": "07 Molecules/_svg/964accfa13.svg", "name": "TS: 5-membered ring closing", "role": "transition state", "dashed": [[7, 4]], "note": "07 Molecules/TS - 5-membered ring closing"}, {"sdf": "07 Molecules/sdf/8d63dca187.sdf", "svg": "07 Molecules/_svg/8d63dca187.svg", "name": "cyclic alkoxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/cyclic alkoxide"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/8180366838.sdf", "svg": "07 Molecules/_svg/8180366838.svg", "name": "3-hydroxy-3-methylcyclopentan-1-one", "role": "intermediate", "dashed": [], "note": "07 Molecules/3-hydroxy-3-methylcyclopentan-1-one"}, {"sdf": "07 Molecules/sdf/eacbb5f204.sdf", "svg": "07 Molecules/_svg/eacbb5f204.svg", "name": "enolate", "role": "intermediate", "dashed": [], "note": "07 Molecules/enolate (eacb)"}, {"sdf": "07 Molecules/sdf/35f0222fe8.sdf", "svg": "07 Molecules/_svg/35f0222fe8.svg", "name": "3-methylcyclopent-2-en-1-one", "role": "product", "dashed": [], "note": "07 Molecules/3-methylcyclopent-2-en-1-one"}]}, {"id": "ch23-claisen-ethyl-ethanoate", "name": "Claisen condensation of ethyl ethanoate (ethyl acetate)", "mols": [{"sdf": "07 Molecules/sdf/9c82a341e1.sdf", "svg": "07 Molecules/_svg/9c82a341e1.svg", "name": "ethyl ethanoate", "role": "reactant", "dashed": [], "note": "07 Molecules/ethyl ethanoate"}, {"sdf": "07 Molecules/sdf/845e661eb2.sdf", "svg": "07 Molecules/_svg/845e661eb2.svg", "name": "ethoxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/ethoxide (zinc-bound in the enzyme)"}, {"sdf": "07 Molecules/sdf/32a2421a6f.sdf", "svg": "07 Molecules/_svg/32a2421a6f.svg", "name": "ester enolate", "role": "intermediate", "dashed": [], "note": "07 Molecules/ester enolate (32a2)"}, {"sdf": "07 Molecules/sdf/b946ffa55a.sdf", "svg": "07 Molecules/_svg/b946ffa55a.svg", "name": "TS: C–C bond forming", "role": "transition state", "dashed": [[5, 6]], "note": "07 Molecules/TS - C–C bond forming (b946)"}, {"sdf": "07 Molecules/sdf/71a791597d.sdf", "svg": "07 Molecules/_svg/71a791597d.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (71a7)"}, {"sdf": "07 Molecules/sdf/f416b88de8.sdf", "svg": "07 Molecules/_svg/f416b88de8.svg", "name": "ethyl 3-oxobutanoate", "role": "intermediate", "dashed": [], "note": "07 Molecules/ethyl 3-oxobutanoate (ethyl acetoacetate)"}, {"sdf": "07 Molecules/sdf/3b554e7216.sdf", "svg": "07 Molecules/_svg/3b554e7216.svg", "name": "stabilised enolate of ethyl acetoacetate", "role": "intermediate", "dashed": [], "note": "07 Molecules/stabilised enolate of ethyl acetoacetate"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "reagent", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/89b394fd02.sdf", "svg": "07 Molecules/_svg/89b394fd02.svg", "name": "ethanol", "role": "product", "dashed": [], "note": "07 Molecules/ethanol (H₄ = pro-R hydrogen)"}]}, {"id": "ch23-dieckmann-cyclisation", "name": "Dieckmann cyclisation of diethyl heptanedioate", "mols": [{"sdf": "07 Molecules/sdf/4ccb0e56d4.sdf", "svg": "07 Molecules/_svg/4ccb0e56d4.svg", "name": "diethyl heptanedioate", "role": "reactant", "dashed": [], "note": "07 Molecules/diethyl heptanedioate"}, {"sdf": "07 Molecules/sdf/845e661eb2.sdf", "svg": "07 Molecules/_svg/845e661eb2.svg", "name": "ethoxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/ethoxide (zinc-bound in the enzyme)"}, {"sdf": "07 Molecules/sdf/3adf2ce193.sdf", "svg": "07 Molecules/_svg/3adf2ce193.svg", "name": "ester enolate", "role": "intermediate", "dashed": [], "note": "07 Molecules/ester enolate (3adf)"}, {"sdf": "07 Molecules/sdf/77f744983f.sdf", "svg": "07 Molecules/_svg/77f744983f.svg", "name": "TS: six-membered ring closing", "role": "transition state", "dashed": [[3, 9]], "note": "07 Molecules/TS - six-membered ring closing"}, {"sdf": "07 Molecules/sdf/e4add17fa1.sdf", "svg": "07 Molecules/_svg/e4add17fa1.svg", "name": "cyclic tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/cyclic tetrahedral intermediate (e4ad)"}, {"sdf": "07 Molecules/sdf/4946e88beb.sdf", "svg": "07 Molecules/_svg/4946e88beb.svg", "name": "ethyl 2-oxocyclohexane-1-carboxylate", "role": "intermediate", "dashed": [], "note": "07 Molecules/ethyl 2-oxocyclohexane-1-carboxylate"}, {"sdf": "07 Molecules/sdf/fbf96ef8af.sdf", "svg": "07 Molecules/_svg/fbf96ef8af.svg", "name": "enolate", "role": "intermediate", "dashed": [], "note": "07 Molecules/enolate (fbf9)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "reagent", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}]}, {"id": "ch23-michael-acetoacetate-butenone", "name": "Michael reaction of ethyl acetoacetate with but-3-en-2-one", "mols": [{"sdf": "07 Molecules/sdf/f416b88de8.sdf", "svg": "07 Molecules/_svg/f416b88de8.svg", "name": "ethyl 3-oxobutanoate (ethyl acetoacetate)", "role": "reactant", "dashed": [], "note": "07 Molecules/ethyl 3-oxobutanoate (ethyl acetoacetate)"}, {"sdf": "07 Molecules/sdf/845e661eb2.sdf", "svg": "07 Molecules/_svg/845e661eb2.svg", "name": "ethoxide ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethoxide (zinc-bound in the enzyme)"}, {"sdf": "07 Molecules/sdf/3b554e7216.sdf", "svg": "07 Molecules/_svg/3b554e7216.svg", "name": "enolate of ethyl acetoacetate", "role": "intermediate", "dashed": [], "note": "07 Molecules/stabilised enolate of ethyl acetoacetate"}, {"sdf": "07 Molecules/sdf/db83e0d3d1.sdf", "svg": "07 Molecules/_svg/db83e0d3d1.svg", "name": "but-3-en-2-one (methyl vinyl ketone)", "role": "reactant", "dashed": [], "note": "07 Molecules/but-3-en-2-one (methyl vinyl ketone)"}, {"sdf": "07 Molecules/sdf/539e4d6971.sdf", "svg": "07 Molecules/_svg/539e4d6971.svg", "name": "TS: donor α-C bonding to acceptor β-C", "role": "transition state", "dashed": [[5, 9]], "note": "07 Molecules/TS - donor α-C bonding to acceptor β-C"}, {"sdf": "07 Molecules/sdf/c49dd77980.sdf", "svg": "07 Molecules/_svg/c49dd77980.svg", "name": "enolate of the adduct", "role": "intermediate", "dashed": [], "note": "07 Molecules/enolate of the adduct (c49d)"}, {"sdf": "07 Molecules/sdf/89b394fd02.sdf", "svg": "07 Molecules/_svg/89b394fd02.svg", "name": "ethanol", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanol (H₄ = pro-R hydrogen)"}, {"sdf": "07 Molecules/sdf/9c776447b3.sdf", "svg": "07 Molecules/_svg/9c776447b3.svg", "name": "ethyl 2-acetyl-5-oxohexanoate", "role": "product", "dashed": [], "note": "07 Molecules/ethyl 2-acetyl-5-oxohexanoate"}]}, {"id": "ch23-stork-enamine", "name": "Stork enamine reaction: cyclohexanone pyrrolidine enamine + but-3-en-2-one", "mols": [{"sdf": "07 Molecules/sdf/6c9192e086.sdf", "svg": "07 Molecules/_svg/6c9192e086.svg", "name": "1-(cyclohex-1-en-1-yl)pyrrolidine (enamine)", "role": "reactant", "dashed": [], "note": "07 Molecules/1-(cyclohex-1-en-1-yl)pyrrolidine (enamine)"}, {"sdf": "07 Molecules/sdf/db83e0d3d1.sdf", "svg": "07 Molecules/_svg/db83e0d3d1.svg", "name": "but-3-en-2-one", "role": "reactant", "dashed": [], "note": "07 Molecules/but-3-en-2-one (methyl vinyl ketone)"}, {"sdf": "07 Molecules/sdf/e7b5df94ca.sdf", "svg": "07 Molecules/_svg/e7b5df94ca.svg", "name": "TS: enamine β-C bonding to acceptor β-C", "role": "transition state", "dashed": [[2, 3]], "note": "07 Molecules/TS - enamine β-C bonding to acceptor β-C"}, {"sdf": "07 Molecules/sdf/adff9f5e77.sdf", "svg": "07 Molecules/_svg/adff9f5e77.svg", "name": "iminium/enolate zwitterion", "role": "intermediate", "dashed": [], "note": "07 Molecules/iminium-enolate zwitterion"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/fe942bc7e6.sdf", "svg": "07 Molecules/_svg/fe942bc7e6.svg", "name": "iminium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/iminium ion (fe94)"}, {"sdf": "07 Molecules/sdf/c1c14811e2.sdf", "svg": "07 Molecules/_svg/c1c14811e2.svg", "name": "protonated carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated carbinolamine (c1c1)"}, {"sdf": "07 Molecules/sdf/dcf5449990.sdf", "svg": "07 Molecules/_svg/dcf5449990.svg", "name": "N-protonated carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-protonated carbinolamine (dcf5)"}, {"sdf": "07 Molecules/sdf/1623120b99.sdf", "svg": "07 Molecules/_svg/1623120b99.svg", "name": "2-(3-oxobutyl)cyclohexan-1-one", "role": "product", "dashed": [], "note": "07 Molecules/2-(3-oxobutyl)cyclohexan-1-one"}, {"sdf": "07 Molecules/sdf/0c9c5086a5.sdf", "svg": "07 Molecules/_svg/0c9c5086a5.svg", "name": "pyrrolidine", "role": "product", "dashed": [], "note": "07 Molecules/pyrrolidine"}]}, {"id": "ch23-robinson-annulation", "name": "Robinson annulation: 2-methylcyclopentane-1,3-dione + but-3-en-2-one", "mols": [{"sdf": "07 Molecules/sdf/5a0241c8cf.sdf", "svg": "07 Molecules/_svg/5a0241c8cf.svg", "name": "2-methylcyclopentane-1,3-dione", "role": "reactant", "dashed": [], "note": "07 Molecules/2-methylcyclopentane-1,3-dione"}, {"sdf": "07 Molecules/sdf/845e661eb2.sdf", "svg": "07 Molecules/_svg/845e661eb2.svg", "name": "ethoxide ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethoxide (zinc-bound in the enzyme)"}, {"sdf": "07 Molecules/sdf/2370513b9b.sdf", "svg": "07 Molecules/_svg/2370513b9b.svg", "name": "β-diketone enolate", "role": "intermediate", "dashed": [], "note": "07 Molecules/β-diketone enolate"}, {"sdf": "07 Molecules/sdf/db83e0d3d1.sdf", "svg": "07 Molecules/_svg/db83e0d3d1.svg", "name": "but-3-en-2-one", "role": "reactant", "dashed": [], "note": "07 Molecules/but-3-en-2-one (methyl vinyl ketone)"}, {"sdf": "07 Molecules/sdf/d19d761abc.sdf", "svg": "07 Molecules/_svg/d19d761abc.svg", "name": "TS: Michael C–C bond forming", "role": "transition state", "dashed": [[1, 2]], "note": "07 Molecules/TS - Michael C–C bond forming"}, {"sdf": "07 Molecules/sdf/a72523faa5.sdf", "svg": "07 Molecules/_svg/a72523faa5.svg", "name": "enolate of the adduct", "role": "intermediate", "dashed": [], "note": "07 Molecules/enolate of the adduct (a725)"}, {"sdf": "07 Molecules/sdf/89b394fd02.sdf", "svg": "07 Molecules/_svg/89b394fd02.svg", "name": "ethanol", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanol (H₄ = pro-R hydrogen)"}, {"sdf": "07 Molecules/sdf/7cd162654e.sdf", "svg": "07 Molecules/_svg/7cd162654e.svg", "name": "2-methyl-2-(3-oxobutyl)cyclopentane-1,3-dione", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-methyl-2-(3-oxobutyl)cyclopentane-1,3-dione"}, {"sdf": "07 Molecules/sdf/154b644813.sdf", "svg": "07 Molecules/_svg/154b644813.svg", "name": "side-chain enolate", "role": "intermediate", "dashed": [], "note": "07 Molecules/side-chain enolate"}, {"sdf": "07 Molecules/sdf/8c7d8c3304.sdf", "svg": "07 Molecules/_svg/8c7d8c3304.svg", "name": "TS: aldol ring closure", "role": "transition state", "dashed": [[6, 7]], "note": "07 Molecules/TS - aldol ring closure"}, {"sdf": "07 Molecules/sdf/3cc78a48b0.sdf", "svg": "07 Molecules/_svg/3cc78a48b0.svg", "name": "bicyclic alkoxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/bicyclic alkoxide"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/c585598ee7.sdf", "svg": "07 Molecules/_svg/c585598ee7.svg", "name": "bicyclic aldol", "role": "intermediate", "dashed": [], "note": "07 Molecules/bicyclic aldol"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/80c2017845.sdf", "svg": "07 Molecules/_svg/80c2017845.svg", "name": "enolate", "role": "intermediate", "dashed": [], "note": "07 Molecules/enolate (80c2)"}, {"sdf": "07 Molecules/sdf/f58cb406d5.sdf", "svg": "07 Molecules/_svg/f58cb406d5.svg", "name": "7a-methyl-2,3,7,7a-tetrahydro-1H-indene-1,5(6H)-dione (Robinson annulation product)", "role": "product", "dashed": [], "note": "07 Molecules/7a-methyl-2,3,7,7a-tetrahydro-1H-indene-1,5(6H)-dione (Robinson annula"}]}, {"id": "ch23-mixed-aldol-benzaldehyde-propanone", "name": "Mixed aldol condensation of benzaldehyde with propanone", "mols": [{"sdf": "07 Molecules/sdf/a2fe2176ee.sdf", "svg": "07 Molecules/_svg/a2fe2176ee.svg", "name": "propanone", "role": "reactant", "dashed": [], "note": "07 Molecules/propanone (acetone)"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/cc83815fdc.sdf", "svg": "07 Molecules/_svg/cc83815fdc.svg", "name": "propanone enolate", "role": "intermediate", "dashed": [], "note": "07 Molecules/propanone anion (enolate form)"}, {"sdf": "07 Molecules/sdf/da3341b60b.sdf", "svg": "07 Molecules/_svg/da3341b60b.svg", "name": "benzaldehyde", "role": "reactant", "dashed": [], "note": "07 Molecules/benzaldehyde"}, {"sdf": "07 Molecules/sdf/4db02bc897.sdf", "svg": "07 Molecules/_svg/4db02bc897.svg", "name": "TS: C–C bond forming", "role": "transition state", "dashed": [[3, 4]], "note": "07 Molecules/TS - C–C bond forming (4db0)"}, {"sdf": "07 Molecules/sdf/e8be31aa34.sdf", "svg": "07 Molecules/_svg/e8be31aa34.svg", "name": "alkoxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/alkoxide (e8be)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/2baf41d954.sdf", "svg": "07 Molecules/_svg/2baf41d954.svg", "name": "4-hydroxy-4-phenylbutan-2-one", "role": "intermediate", "dashed": [], "note": "07 Molecules/4-hydroxy-4-phenylbutan-2-one"}, {"sdf": "07 Molecules/sdf/84ac588ca5.sdf", "svg": "07 Molecules/_svg/84ac588ca5.svg", "name": "(E)-4-phenylbut-3-en-2-one (benzalacetone)", "role": "product", "dashed": [], "note": "07 Molecules/(E)-4-phenylbut-3-en-2-one (benzalacetone)"}]}, {"id": "ch23-retro-aldol", "name": "Base-catalysed retro-aldol cleavage of 4-hydroxy-4-methylpentan-2-one", "mols": [{"sdf": "07 Molecules/sdf/f40fc7bb53.sdf", "svg": "07 Molecules/_svg/f40fc7bb53.svg", "name": "4-hydroxy-4-methylpentan-2-one (diacetone alcohol)", "role": "reactant", "dashed": [], "note": "07 Molecules/4-hydroxy-4-methylpentan-2-one"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/3d88ac3272.sdf", "svg": "07 Molecules/_svg/3d88ac3272.svg", "name": "alkoxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/alkoxide (3d88)"}, {"sdf": "07 Molecules/sdf/cffe45dc6a.sdf", "svg": "07 Molecules/_svg/cffe45dc6a.svg", "name": "TS: α–β C–C bond breaking", "role": "transition state", "dashed": [[3, 4]], "note": "07 Molecules/TS - α–β C–C bond breaking"}, {"sdf": "07 Molecules/sdf/cc83815fdc.sdf", "svg": "07 Molecules/_svg/cc83815fdc.svg", "name": "propanone enolate", "role": "intermediate", "dashed": [], "note": "07 Molecules/propanone anion (enolate form)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/a2fe2176ee.sdf", "svg": "07 Molecules/_svg/a2fe2176ee.svg", "name": "propanone (2 equiv overall)", "role": "product", "dashed": [], "note": "07 Molecules/propanone (acetone)"}]}, {"id": "ch23-type-i-aldolase", "name": "Type I aldolase: enamine-mediated aldol of dihydroxyacetone phosphate and glyceraldehyde 3-phosphate", "mols": [{"sdf": "07 Molecules/sdf/2b65f924ef.sdf", "svg": "07 Molecules/_svg/2b65f924ef.svg", "name": "enamine of DHAP with lysine (truncated model: Lys = CH3NH–)", "role": "intermediate", "dashed": [], "note": "07 Molecules/enamine of DHAP with lysine (truncated model - Lys = CH3NH–)"}, {"sdf": "07 Molecules/sdf/409d7192f1.sdf", "svg": "07 Molecules/_svg/409d7192f1.svg", "name": "glyceraldehyde 3-phosphate", "role": "reactant", "dashed": [], "note": "07 Molecules/glyceraldehyde 3-phosphate"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "active-site acid HA (model)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/fbba768c70.sdf", "svg": "07 Molecules/_svg/fbba768c70.svg", "name": "TS: enamine C adding to aldehyde C", "role": "transition state", "dashed": [[9, 11]], "note": "07 Molecules/TS - enamine C adding to aldehyde C"}, {"sdf": "07 Molecules/sdf/40a7708013.sdf", "svg": "07 Molecules/_svg/40a7708013.svg", "name": "iminium ion (truncated model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/iminium ion (truncated model)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/53a7eddbcb.sdf", "svg": "07 Molecules/_svg/53a7eddbcb.svg", "name": "N-protonated carbinolamine (truncated)", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-protonated carbinolamine (truncated)"}, {"sdf": "07 Molecules/sdf/b6fbaa3d6b.sdf", "svg": "07 Molecules/_svg/b6fbaa3d6b.svg", "name": "fructose 1,6-bisphosphate (open chain, stereochemistry omitted)", "role": "product", "dashed": [], "note": "07 Molecules/fructose 1,6-bisphosphate (open chain, stereochemistry omitted)"}, {"sdf": "07 Molecules/sdf/5065f3689a.sdf", "svg": "07 Molecules/_svg/5065f3689a.svg", "name": "lysine side chain (model CH3NH2)", "role": "catalyst", "dashed": [], "note": "07 Molecules/methylamine (truncated model of the lysine side chain)"}]}, {"id": "ch23-type-ii-aldolase", "name": "Type II aldolase: Zn²⁺-assisted enolate aldol (DHAP + glyceraldehyde 3-phosphate)", "mols": [{"sdf": "07 Molecules/sdf/71ab8480e9.sdf", "svg": "07 Molecules/_svg/71ab8480e9.svg", "name": "dihydroxyacetone phosphate (DHAP)", "role": "reactant", "dashed": [], "note": "07 Molecules/dihydroxyacetone phosphate"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "active-site base (model: ethanoate)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/dcb092cf74.sdf", "svg": "07 Molecules/_svg/dcb092cf74.svg", "name": "DHAP enolate", "role": "intermediate", "dashed": [], "note": "07 Molecules/DHAP enolate"}, {"sdf": "07 Molecules/sdf/409d7192f1.sdf", "svg": "07 Molecules/_svg/409d7192f1.svg", "name": "glyceraldehyde 3-phosphate", "role": "reactant", "dashed": [], "note": "07 Molecules/glyceraldehyde 3-phosphate"}, {"sdf": "07 Molecules/sdf/9907eb88bd.sdf", "svg": "07 Molecules/_svg/9907eb88bd.svg", "name": "zinc(II) ion (Lewis acid)", "role": "catalyst", "dashed": [], "note": "07 Molecules/zinc(II) ion (Lewis acid)"}, {"sdf": "07 Molecules/sdf/eeabdc11fd.sdf", "svg": "07 Molecules/_svg/eeabdc11fd.svg", "name": "TS: C–C bond forming", "role": "transition state", "dashed": [[8, 10]], "note": "07 Molecules/TS - C–C bond forming (eeab)"}, {"sdf": "07 Molecules/sdf/b9104192f0.sdf", "svg": "07 Molecules/_svg/b9104192f0.svg", "name": "alkoxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/alkoxide (b910)"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "active-site acid HA (model)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/b6fbaa3d6b.sdf", "svg": "07 Molecules/_svg/b6fbaa3d6b.svg", "name": "fructose 1,6-bisphosphate (stereochemistry omitted)", "role": "product", "dashed": [], "note": "07 Molecules/fructose 1,6-bisphosphate (open chain, stereochemistry omitted)"}]}, {"id": "ch23-biological-claisen-malonyl-acp", "name": "Biological Claisen condensation: malonyl ACP + acetyl synthase → acetoacetyl ACP", "mols": [{"sdf": "07 Molecules/sdf/4d46d2caf4.sdf", "svg": "07 Molecules/_svg/4d46d2caf4.svg", "name": "malonyl ACP (truncated: S-ACP as SCH3)", "role": "reactant", "dashed": [], "note": "07 Molecules/malonyl CoA (truncated model)"}, {"sdf": "07 Molecules/sdf/c3bea5a74d.sdf", "svg": "07 Molecules/_svg/c3bea5a74d.svg", "name": "TS: decarboxylation", "role": "transition state", "dashed": [[1, 3]], "note": "07 Molecules/TS - decarboxylation"}, {"sdf": "07 Molecules/sdf/75aa6e0007.sdf", "svg": "07 Molecules/_svg/75aa6e0007.svg", "name": "thioester enolate", "role": "intermediate", "dashed": [], "note": "07 Molecules/thioester enolate (truncated model) (75aa)"}, {"sdf": "07 Molecules/sdf/01c09cde6f.sdf", "svg": "07 Molecules/_svg/01c09cde6f.svg", "name": "acetyl–S–synthase (truncated: SCH3)", "role": "reactant", "dashed": [], "note": "07 Molecules/acetyl CoA (truncated model - S-methyl thioethanoate)"}, {"sdf": "07 Molecules/sdf/1f86cd5420.sdf", "svg": "07 Molecules/_svg/1f86cd5420.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (1f86)"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "active-site acid HA (model)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/cd7c5c1280.sdf", "svg": "07 Molecules/_svg/cd7c5c1280.svg", "name": "acetoacetyl ACP (truncated: SCH3)", "role": "product", "dashed": [], "note": "07 Molecules/acetoacetyl ACP (truncated model - S-methyl thioester)"}, {"sdf": "07 Molecules/sdf/0e0bd9224c.sdf", "svg": "07 Molecules/_svg/0e0bd9224c.svg", "name": "synthase–SH (model CH3SH)", "role": "product", "dashed": [], "note": "07 Molecules/synthase–SH (model CH3SH)"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide", "role": "product", "dashed": [], "note": "07 Molecules/carbon dioxide"}]}, {"id": "ch23-retro-aldol-fructose", "name": "Retro-aldol cleavage of fructose (glycolysis, Chemistry Matters)", "mols": [{"sdf": "07 Molecules/sdf/a196c0266c.sdf", "svg": "07 Molecules/_svg/a196c0266c.svg", "name": "fructose (open-chain; phosphates omitted)", "role": "reactant", "dashed": [], "note": "07 Molecules/fructose (open-chain, phosphates omitted)"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "active-site base (model)", "role": "catalyst", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "active-site acid HA (model)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/52056938d0.sdf", "svg": "07 Molecules/_svg/52056938d0.svg", "name": "TS: C3–C4 bond breaking", "role": "transition state", "dashed": [[4, 6]], "note": "07 Molecules/TS - C3–C4 bond breaking"}, {"sdf": "07 Molecules/sdf/80b4323cd8.sdf", "svg": "07 Molecules/_svg/80b4323cd8.svg", "name": "enediol", "role": "intermediate", "dashed": [], "note": "07 Molecules/enediol (80b4)"}, {"sdf": "07 Molecules/sdf/19d07dc382.sdf", "svg": "07 Molecules/_svg/19d07dc382.svg", "name": "dihydroxyacetone", "role": "product", "dashed": [], "note": "07 Molecules/dihydroxyacetone"}, {"sdf": "07 Molecules/sdf/9ef4cb5139.sdf", "svg": "07 Molecules/_svg/9ef4cb5139.svg", "name": "glyceraldehyde", "role": "product", "dashed": [], "note": "07 Molecules/glyceraldehyde"}]}]})
```


## Base-catalysed aldol reaction of ethanal (acetaldehyde)

<div class="mx-meta"><b>condensation, alpha substitution, nucleophilic addition</b> · NaOH (catalytic) or NaOEt (catalytic) · dilute aqueous or ethanolic NaOH, 5–25 °C; all steps reversible · §23.1</div>
<div class="mx-eq">2 CH₃CHO ⇌ CH₃CH(OH)CH₂CHO (3-hydroxybutanal, 'aldol')</div>

A small amount of enolate ion is formed from one ethanal molecule (the nucleophilic donor); it adds to the C=O carbon of a second, unreacted ethanal molecule (the electrophilic acceptor). Protonation of the alkoxide gives the β-hydroxy aldehyde and regenerates the base. The donor undergoes α substitution, the acceptor undergoes nucleophilic addition.

> [!why] Key points
> Product is a β-hydroxy carbonyl compound: the two O atoms are 1,3 to each other.
> Equilibrium favours the aldol for unhindered aldehydes RCH₂CHO, but favours starting material for R₂CHCHO and most ketones (steric crowding in the product).
> Only a catalytic amount of a weak base is used, so enolate and un-ionised carbonyl coexist – the opposite of an α-alkylation with 1 equiv LDA at −78 °C.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch23-aldol-ethanal"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Base removes an α hydrogen: enolate ion forms
> ![[mech-ch23-aldol-ethanal-s1-7e81cd224c.svg]]
> > [!step] Electrons
> > A lone pair on HO⁻ takes the acidic α-H (pKa ≈ 17); the C–H bonding pair becomes the C=C π bond and the C=O π electrons move onto oxygen, giving the resonance-stabilised enolate ion. Because water (pKa 15.7) and ethanal (pKa ≈ 17) have similar acidity, only a small fraction of ethanal is converted, so plenty of un-ionised aldehyde remains to act as the acceptor.
>
> *3D:* [[07 Molecules/ethanal (acetaldehyde)|ethanal]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]]
>
>
> ### Step 2: Enolate adds to the C=O of a second ethanal (C–C bond formation)
> ![[mech-ch23-aldol-ethanal-s2-57c84462b3.svg]]
> > [!step] Electrons
> > The nucleophilic α carbon of the enolate attacks the δ+ carbonyl carbon of an un-ionised ethanal molecule while the O⁻ lone pair re-forms C=O; the acceptor's π electrons move onto its oxygen, giving a tetrahedral alkoxide ion. This is the new C–C bond (α carbon of donor to carbonyl carbon of acceptor).
>
> *3D:* [[07 Molecules/enolate ion of ethanal|enolate ion of ethanal]] · [[07 Molecules/ethanal (acetaldehyde)|ethanal (acceptor)]] · [[07 Molecules/TS - enolate α-C adding to the acceptor C=O|TS: enolate α-C adding to the acceptor C=O]]
>
>
> ### Step 3: Protonation of the alkoxide
> ![[mech-ch23-aldol-ethanal-s3-cc22eeacbf.svg]]
> > [!step] Electrons
> > The alkoxide takes a proton from water, giving the β-hydroxy aldehyde and regenerating hydroxide, so the base is a catalyst.
>
> *3D:* [[07 Molecules/alkoxide (9b2f)|alkoxide intermediate]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/3-hydroxybutanal (aldol)|3-hydroxybutanal (aldol)]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide (regenerated)]]


## Base-catalysed dehydration of an aldol product (E1cB)

<div class="mx-meta"><b>E1cB</b> · NaOH · aqueous/ethanolic NaOH, warm · §23.3</div>
<div class="mx-eq">CH₃CH(OH)CH₂CHO → CH₃CH=CHCHO (but-2-enal) + H₂O</div>

The α-H between the C=O and the C–OH carbon is acidic, so base forms an enolate; the enolate then expels the neighbouring HO⁻ to give the conjugated enone (an E1cB elimination). Hydroxide is a poor leaving group in ordinary alcohols but leaves here because the carbanion is stabilised and the product is conjugated.

> [!why] Key points
> E1cB = Elimination, unimolecular, via the conjugate Base.
> Dehydration conditions are only slightly more vigorous than for aldol addition, so the enone is often obtained directly.
> Removing water (and the stability of the conjugated product) pulls the unfavourable aldol equilibrium for ketones over to products – e.g. cyclohexanone → cyclohexylidenecyclohexanone (92%).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch23-aldol-dehydration-base"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Deprotonation at the α carbon
> ![[mech-ch23-aldol-dehydration-base-s1-901b976459.svg]]
> > [!step] Electrons
> > Hydroxide removes the acidic α-H, giving an enolate ion (the conjugate base, cB). The –OH is now on the carbon next to the carbanion centre.
>
> *3D:* [[07 Molecules/3-hydroxybutanal (aldol)|3-hydroxybutanal]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]]
>
>
> ### Step 2: The enolate expels hydroxide
> ![[mech-ch23-aldol-dehydration-base-s2-d36bc66083.svg]]
> > [!step] Electrons
> > The O⁻ lone pair re-forms C=O, the enolate C=C electrons form the new C=C between the α and β carbons and HO⁻ leaves. The product C=C is conjugated with C=O.
>
> *3D:* [[07 Molecules/enolate of the aldol|enolate of the aldol]] · [[07 Molecules/TS - C–OH bond breaking from the enolate (rate-determining)|TS: C–OH bond breaking from the enolate (rate-determining)]] · [[07 Molecules/(E)-but-2-enal (truncated model of 11-cis-retinal)|(E)-but-2-enal (crotonaldehyde)]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide (regenerated)]]


## Acid-catalysed dehydration of 4-hydroxy-4-methylpentan-2-one via the enol

<div class="mx-meta"><b>elimination (other), tautomerism</b> · H₃O⁺ (catalytic, e.g. dilute H₂SO₄) · acid catalyst, heat · §23.3</div>
<div class="mx-eq">CH₃COCH₂C(OH)(CH₃)₂ → CH₃COCH=C(CH₃)₂ (4-methylpent-3-en-2-one) + H₂O</div>

Acid converts the ketone into its enol; the –OH group is protonated so that it can leave as water, and the enol C=C pushes out water as the C=O is regenerated, giving the conjugated enone.

> [!why] Key points
> Under acid the nucleophile is the neutral enol (not an enolate).
> The driving force is formation of the conjugated C=C–C=O system and loss of water.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch23-aldol-dehydration-acid"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Protonation of the carbonyl oxygen
> ![[mech-ch23-aldol-dehydration-acid-s1-58bb6762cb.svg]]
> > [!step] Electrons
> > A lone pair on the carbonyl oxygen takes H⁺ from H3O⁺, making the α-H more acidic.
>
> *3D:* [[07 Molecules/4-hydroxy-4-methylpentan-2-one|4-hydroxy-4-methylpentan-2-one]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]]
>
>
> ### Step 2: Loss of an α-H gives the enol
> ![[mech-ch23-aldol-dehydration-acid-s2-91a6980723.svg]]
> > [!step] Electrons
> > Water removes the α-H; the C–H electrons form the C=C and the C=O⁺ π electrons go onto oxygen, giving the neutral enol.
>
> *3D:* [[07 Molecules/protonated ketone (bcdf)|protonated ketone]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 3: Protonation of the β-OH group
> ![[mech-ch23-aldol-dehydration-acid-s3-eca34e9377.svg]]
> > [!step] Electrons
> > The hydroxyl oxygen is protonated, converting a poor leaving group (HO⁻) into a good one (H2O).
>
> *3D:* [[07 Molecules/enol|enol]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]]
>
>
> ### Step 4: The enol pushes out water
> ![[mech-ch23-aldol-dehydration-acid-s4-f29b755f5a.svg]]
> > [!step] Electrons
> > Water removes the enol O–H proton; the electrons re-form C=O, the enol C=C shifts to the β position and water leaves (E1/E2-like loss of water). H3O⁺ is regenerated.
>
> *3D:* [[07 Molecules/protonated enol|protonated enol]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/4-methylpent-3-en-2-one (mesityl oxide)|4-methylpent-3-en-2-one (mesityl oxide)]]


## Intramolecular aldol condensation of hexane-2,5-dione

<div class="mx-meta"><b>condensation, E1cB</b> · NaOH · NaOH, ethanol/water, heat · §23.6</div>
<div class="mx-eq">hexane-2,5-dione → 3-methylcyclopent-2-en-1-one + H₂O</div>

An enolate formed at a terminal CH₃ of the 1,4-diketone attacks the other C=O in the same molecule, closing a five-membered ring. Protonation and E1cB dehydration give the conjugated cyclopentenone. All steps are reversible, so the unstrained five-membered ring wins over the alternative three-membered ring.

> [!why] Key points
> 1,4-diketones → cyclopentenones; 1,5-diketones → cyclohexenones.
> The alternative enolate (C3) would close a strained three-membered ring ((2-methylcycloprop-1-en-1-yl)ethanone); because every step is reversible the thermodynamically favoured five-membered ring is formed exclusively.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch23-intramolecular-aldol-hexanedione"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: Enolate formation at C1
> ![[mech-ch23-intramolecular-aldol-hexanedione-s1-230b4d64ef.svg]]
> > [!step] Electrons
> > Hydroxide removes an α-H from a terminal methyl group to give an enolate ion.
>
> *3D:* [[07 Molecules/hexane-2,5-dione|hexane-2,5-dione]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]]
>
>
> ### Step 2: Ring closure: enolate attacks the second C=O
> ![[mech-ch23-intramolecular-aldol-hexanedione-s2-cf504b004d.svg]]
> > [!step] Electrons
> > The enolate carbon (C1) adds to the C5 carbonyl of the same molecule, forming a five-membered ring and an alkoxide.
>
> *3D:* [[07 Molecules/enolate of hexane-2,5-dione|enolate of hexane-2,5-dione]] · [[07 Molecules/TS - 5-membered ring closing|TS: 5-membered ring closing]]
>
>
> ### Step 3: Protonation gives the β-hydroxy ketone
> ![[mech-ch23-intramolecular-aldol-hexanedione-s3-bf248a9118.svg]]
> > [!step] Electrons
> > Water protonates the alkoxide to give 3-hydroxy-3-methylcyclopentan-1-one.
>
> *3D:* [[07 Molecules/cyclic alkoxide|cyclic alkoxide]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 4: E1cB (i): deprotonation between C=O and C–OH
> ![[mech-ch23-intramolecular-aldol-hexanedione-s4-83e9b086c2.svg]]
> > [!step] Electrons
> > Hydroxide removes the acidic ring α-H (C2 of the ring) to give an enolate.
>
> *3D:* [[07 Molecules/3-hydroxy-3-methylcyclopentan-1-one|3-hydroxy-3-methylcyclopentan-1-one]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]]
>
>
> ### Step 5: E1cB (ii): loss of hydroxide
> ![[mech-ch23-intramolecular-aldol-hexanedione-s5-d7d467df18.svg]]
> > [!step] Electrons
> > The enolate expels HO⁻ to form the conjugated cyclopentenone.
>
> *3D:* [[07 Molecules/enolate (eacb)|enolate]] · [[07 Molecules/3-methylcyclopent-2-en-1-one|3-methylcyclopent-2-en-1-one]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]


## Claisen condensation of ethyl ethanoate (ethyl acetate)

<div class="mx-meta"><b>condensation, nucleophilic acyl substitution (addition–elimination)</b> · NaOEt (1 equiv) in ethanol, then H₃O⁺ · 1 equivalent NaOEt, ethanol, reflux; then aqueous acid work-up · §23.7</div>
<div class="mx-eq">2 CH₃CO₂Et → CH₃COCH₂CO₂Et (ethyl 3-oxobutanoate, ethyl acetoacetate) + EtOH</div>

An ester enolate adds to the carbonyl group of a second ester; the tetrahedral intermediate expels ethoxide (nucleophilic acyl substitution) to give a β-keto ester. Ethoxide then deprotonates the very acidic β-keto ester (pKa 11), which drives the reversible reaction to completion; acid work-up returns the neutral product.

> [!why] Key points
> Use the alkoxide that matches the ester (NaOEt with ethyl esters) to avoid transesterification and NaOH (would hydrolyse the ester).
> An ester with only ONE α-H gives a β-keto ester that cannot be deprotonated in step 4, and the Claisen then fails with NaOEt.
> The reverse (retro-Claisen) cleavage of β-keto esters occurs by the same steps backwards.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch23-claisen-ethyl-ethanoate"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: Ethoxide forms the ester enolate
> ![[mech-ch23-claisen-ethyl-ethanoate-s1-436929e0a7.svg]]
> > [!step] Electrons
> > Ethoxide removes an α-H (pKa ≈ 25) from ethyl ethanoate; only a small equilibrium amount of enolate forms.
>
> *3D:* [[07 Molecules/ethyl ethanoate|ethyl ethanoate]] · [[07 Molecules/ethoxide (zinc-bound in the enzyme)|ethoxide ion]]
>
>
> ### Step 2: Enolate adds to a second ester molecule
> ![[mech-ch23-claisen-ethyl-ethanoate-s2-e35dda2361.svg]]
> > [!step] Electrons
> > The enolate α carbon attacks the ester C=O of an un-ionised molecule, giving a tetrahedral alkoxide intermediate.
>
> *3D:* [[07 Molecules/ester enolate (32a2)|ester enolate]] · [[07 Molecules/ethyl ethanoate|ethyl ethanoate (acceptor)]] · [[07 Molecules/TS - C–C bond forming (b946)|TS: C–C bond forming]]
>
>
> ### Step 3: Tetrahedral intermediate expels ethoxide
> ![[mech-ch23-claisen-ethyl-ethanoate-s3-3d6909071c.svg]]
> > [!step] Electrons
> > The O⁻ lone pair re-forms C=O and ethoxide leaves – this is where Claisen differs from aldol (an ester has a leaving group, so substitution rather than addition).
>
> *3D:* [[07 Molecules/tetrahedral intermediate (71a7)|tetrahedral intermediate]]
>
>
> ### Step 4: Ethoxide deprotonates the β-keto ester (drives the equilibrium)
> ![[mech-ch23-claisen-ethyl-ethanoate-s4-aae6cb30d9.svg]]
> > [!step] Electrons
> > The CH2 between two C=O groups (pKa ≈ 11) is far more acidic than ethanol (pKa ≈ 16), so this step lies essentially completely to the right and pulls all earlier equilibria over. A full equivalent of base is therefore needed.
>
> *3D:* [[07 Molecules/ethyl 3-oxobutanoate (ethyl acetoacetate)|ethyl 3-oxobutanoate]] · [[07 Molecules/ethoxide (zinc-bound in the enzyme)|ethoxide ion]]
>
>
> ### Step 5: Acid work-up protonates the enolate
> ![[mech-ch23-claisen-ethyl-ethanoate-s5-239704deac.svg]]
> > [!step] Electrons
> > Adding aqueous acid in a separate step protonates the stabilised enolate on carbon, giving the neutral β-keto ester.
>
> *3D:* [[07 Molecules/stabilised enolate of ethyl acetoacetate|stabilised enolate of ethyl acetoacetate]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]] · [[07 Molecules/ethyl 3-oxobutanoate (ethyl acetoacetate)|ethyl 3-oxobutanoate (ethyl acetoacetate)]] · [[07 Molecules/ethanol (H₄ = pro-R hydrogen)|ethanol]]


## Dieckmann cyclisation of diethyl heptanedioate

<div class="mx-meta"><b>condensation, nucleophilic acyl substitution (addition–elimination)</b> · NaOEt (1 equiv) in ethanol, then H₃O⁺ · NaOEt, ethanol, reflux; then aqueous acid · §23.9</div>
<div class="mx-eq">EtO₂C(CH₂)₅CO₂Et (a 1,7-diester) → ethyl 2-oxocyclohexane-1-carboxylate + EtOH</div>

An intramolecular Claisen condensation: an enolate formed α to one ester attacks the other ester carbonyl at the far end of the chain, closing a six-membered ring; loss of ethoxide gives a cyclic β-keto ester, which is deprotonated (driving force) and reprotonated on work-up.

> [!why] Key points
> 1,6-diesters → five-membered rings (ethyl 2-oxocyclopentanecarboxylate); 1,7-diesters → six-membered rings.
> Follow with alkylation (NaOEt, RX) and hydrolysis/decarboxylation (H₃O⁺, heat) to make 2-alkylcycloalkanones (as in the acetoacetic ester synthesis, Ch 22).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch23-dieckmann-cyclisation"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: Enolate formation α to one ester
> ![[mech-ch23-dieckmann-cyclisation-s1-c64ce0e38b.svg]]
> > [!step] Electrons
> > Ethoxide removes an α-H next to one of the ester groups.
>
> *3D:* [[07 Molecules/diethyl heptanedioate|diethyl heptanedioate]] · [[07 Molecules/ethoxide (zinc-bound in the enzyme)|ethoxide ion]]
>
>
> ### Step 2: Intramolecular attack on the second ester C=O
> ![[mech-ch23-dieckmann-cyclisation-s2-06796bad78.svg]]
> > [!step] Electrons
> > The enolate carbon attacks the ester carbonyl at the other end of the chain, closing a six-membered ring and giving a cyclic tetrahedral alkoxide.
>
> *3D:* [[07 Molecules/ester enolate (3adf)|ester enolate]] · [[07 Molecules/TS - six-membered ring closing|TS: six-membered ring closing]]
>
>
> ### Step 3: Loss of ethoxide
> ![[mech-ch23-dieckmann-cyclisation-s3-5f74fcd030.svg]]
> > [!step] Electrons
> > C=O re-forms and ethoxide is expelled, giving the cyclic β-keto ester.
>
> *3D:* [[07 Molecules/cyclic tetrahedral intermediate (e4ad)|cyclic tetrahedral intermediate]]
>
>
> ### Step 4: Deprotonation of the β-keto ester
> ![[mech-ch23-dieckmann-cyclisation-s4-2aa03a8339.svg]]
> > [!step] Electrons
> > Ethoxide removes the doubly activated α-H (pKa ≈ 11); this irreversible-in-practice step drives the cyclisation.
>
> *3D:* [[07 Molecules/ethyl 2-oxocyclohexane-1-carboxylate|ethyl 2-oxocyclohexane-1-carboxylate]] · [[07 Molecules/ethoxide (zinc-bound in the enzyme)|ethoxide ion]]
>
>
> ### Step 5: Acid work-up
> ![[mech-ch23-dieckmann-cyclisation-s5-fab5577c21.svg]]
> > [!step] Electrons
> > Aqueous acid protonates the enolate on carbon to give the neutral cyclic β-keto ester.
>
> *3D:* [[07 Molecules/enolate (fbf9)|enolate]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]] · [[07 Molecules/ethyl 2-oxocyclohexane-1-carboxylate|ethyl 2-oxocyclohexane-1-carboxylate]]


## Michael reaction of ethyl acetoacetate with but-3-en-2-one

<div class="mx-meta"><b>conjugate addition</b> · NaOEt (catalytic), ethanol · catalytic NaOEt, ethanol, room temperature · §23.10</div>
<div class="mx-eq">CH₃COCH₂CO₂Et + CH₂=CHCOCH₃ → CH₃COCH(CO₂Et)CH₂CH₂COCH₃ (ethyl 2-acetyl-5-oxohexanoate)</div>

The stabilised enolate of a β-keto ester adds to the β carbon of an α,β-unsaturated ketone (1,4- or conjugate addition), giving a new enolate that is protonated to the 1,5-dicarbonyl product. The base is regenerated, so only a catalytic amount is needed.

> [!why] Key points
> Best donors: β-diketones, β-keto esters, malonic esters, β-keto nitriles, nitro compounds. Acceptors: enones, enals, α,β-unsaturated esters, thioesters, nitriles, amides, nitroalkenes (Table 23.1).
> The new C–C bond joins the donor α carbon and the acceptor β carbon; the product is a 1,5-dicarbonyl compound.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch23-michael-acetoacetate-butenone"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Formation of the stabilised enolate (donor)
> ![[mech-ch23-michael-acetoacetate-butenone-s1-aae6cb30d9.svg]]
> > [!step] Electrons
> > Ethoxide removes the acidic CH2 proton between the two C=O groups (pKa ≈ 11), giving a doubly stabilised enolate.
>
> *3D:* [[07 Molecules/ethyl 3-oxobutanoate (ethyl acetoacetate)|ethyl 3-oxobutanoate (ethyl acetoacetate)]] · [[07 Molecules/ethoxide (zinc-bound in the enzyme)|ethoxide ion]]
>
>
> ### Step 2: Conjugate addition to the β carbon of the enone
> ![[mech-ch23-michael-acetoacetate-butenone-s2-c1694f426b.svg]]
> > [!step] Electrons
> > The enolate carbon attacks the electrophilic β carbon (CH2=) of but-3-en-2-one; the C=C π electrons move to form C=C with the carbonyl carbon and the C=O π electrons move onto oxygen, giving a new enolate ion.
>
> *3D:* [[07 Molecules/stabilised enolate of ethyl acetoacetate|enolate of ethyl acetoacetate]] · [[07 Molecules/but-3-en-2-one (methyl vinyl ketone)|but-3-en-2-one (methyl vinyl ketone)]] · [[07 Molecules/TS - donor α-C bonding to acceptor β-C|TS: donor α-C bonding to acceptor β-C]]
>
>
> ### Step 3: Protonation of the new enolate
> ![[mech-ch23-michael-acetoacetate-butenone-s3-33c37cfb3e.svg]]
> > [!step] Electrons
> > The enolate takes a proton from ethanol at its α carbon, giving the neutral 1,5-dicarbonyl product and regenerating ethoxide.
>
> *3D:* [[07 Molecules/enolate of the adduct (c49d)|enolate of the adduct]] · [[07 Molecules/ethanol (H₄ = pro-R hydrogen)|ethanol]] · [[07 Molecules/ethyl 2-acetyl-5-oxohexanoate|ethyl 2-acetyl-5-oxohexanoate]] · [[07 Molecules/ethoxide (zinc-bound in the enzyme)|ethoxide (regenerated)]]


## Stork enamine reaction: cyclohexanone pyrrolidine enamine + but-3-en-2-one

<div class="mx-meta"><b>conjugate addition, hydrolysis</b> · pyrrolidine (to make the enamine), CH₂=CHCOCH₃, H₃O⁺ / H₂O · 1. pyrrolidine, acid catalyst, –H₂O; 2. enone in THF or dioxane; 3. aqueous acid · §23.11</div>
<div class="mx-eq">cyclohexanone → (via enamine) 2-(3-oxobutyl)cyclohexan-1-one (a 1,5-diketone, 71%)</div>

The neutral enamine is nucleophilic at its β carbon (N lone pair pushes electron density onto it). It adds to the β carbon of the enone in a Michael-like step to give an iminium ion/enolate; proton transfer and hydrolysis of the iminium ion release the 1,5-diketone and the secondary amine.

> [!why] Key points
> Enamine formation (ketone + secondary amine, acid catalyst, –H₂O) is the mechanism in Section 19.8.
> Advantages over enolates: enamines are neutral and easy to handle, and a simple monoketone can be used as the Michael donor (enolates of simple ketones are poor Michael donors).
> Overall: Michael addition of a ketone α carbon to an α,β-unsaturated acceptor → 1,5-dicarbonyl.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch23-stork-enamine"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: Enamine attacks the enone (Michael-like addition)
> ![[mech-ch23-stork-enamine-s1-c12d51783a.svg]]
> > [!step] Electrons
> > The N lone pair pushes into the C=C, and the enamine β carbon attacks the β carbon of but-3-en-2-one; the electrons flow through the C=C–C=O system to oxygen. An iminium ion and an enolate are formed in the same species.
>
> *3D:* [[07 Molecules/1-(cyclohex-1-en-1-yl)pyrrolidine (enamine)|1-(cyclohex-1-en-1-yl)pyrrolidine (enamine)]] · [[07 Molecules/but-3-en-2-one (methyl vinyl ketone)|but-3-en-2-one]] · [[07 Molecules/TS - enamine β-C bonding to acceptor β-C|TS: enamine β-C bonding to acceptor β-C]]
>
>
> ### Step 2: Proton transfer to the enolate
> ![[mech-ch23-stork-enamine-s2-1b0d367b95.svg]]
> > [!step] Electrons
> > The enolate is protonated on carbon (by water/solvent) to give the ketone; the iminium ion remains. (In aprotic solvent the book shows an internal proton shift giving the neutral enamine adduct, which is then protonated to this iminium ion in step 3.)
>
> *3D:* [[07 Molecules/iminium-enolate zwitterion|iminium/enolate zwitterion]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 3: Hydrolysis (i): water adds to the iminium carbon
> ![[mech-ch23-stork-enamine-s3-0b9e845c5e.svg]]
> > [!step] Electrons
> > Water attacks the electrophilic C=N⁺ carbon; the π electrons move onto nitrogen.
>
> *3D:* [[07 Molecules/iminium ion (fe94)|iminium ion]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 4: Hydrolysis (ii): proton transfer O → N
> ![[mech-ch23-stork-enamine-s4-2f1beb4881.svg]]
> > [!step] Electrons
> > A proton moves from the oxonium oxygen to nitrogen (via solvent), turning the amine into a good leaving group.
>
> *3D:* [[07 Molecules/protonated carbinolamine (c1c1)|protonated carbinolamine]]
>
>
> ### Step 5: Hydrolysis (iii): loss of pyrrolidine regenerates C=O
> ![[mech-ch23-stork-enamine-s5-88cd7dc50c.svg]]
> > [!step] Electrons
> > Water removes the O–H proton; the oxygen lone pair forms C=O and pyrrolidine (neutral amine) leaves.
>
> *3D:* [[07 Molecules/N-protonated carbinolamine (dcf5)|N-protonated carbinolamine]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/2-(3-oxobutyl)cyclohexan-1-one|2-(3-oxobutyl)cyclohexan-1-one]] · [[07 Molecules/pyrrolidine|pyrrolidine]]


## Robinson annulation: 2-methylcyclopentane-1,3-dione + but-3-en-2-one

<div class="mx-meta"><b>conjugate addition, condensation, E1cB</b> · base (e.g. NaOEt or KOH), CH₂=CHCOCH₃ · base, ethanol (or methanol), heat · §23.12</div>
<div class="mx-eq">2-methylcyclopentane-1,3-dione + but-3-en-2-one → 7a-methyl-2,3,7,7a-tetrahydro-1H-indene-1,5(6H)-dione + H₂O</div>

A Michael addition of the β-diketone enolate to the enone gives a 1,5-diketone (a triketone here); a second enolate then does an intramolecular aldol onto a ring C=O, closing a new six-membered ring, and E1cB dehydration gives the cyclohexenone. Michael + intramolecular aldol = annulation (ring-building).

> [!why] Key points
> Same sequence as Figure 23.9 (estrone synthesis), where the acceptor carries an aryl side chain.
> With 2-methylcyclohexane-1,3-dione the product is the Wieland–Miescher ketone.
> Retrosynthesis: the C=C of the cyclohexenone marks the aldol bond; the bond from the ring junction to the CH₂CH₂ marks the Michael bond.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch23-robinson-annulation"})
```

> [!steps]- Curly arrows · 8 steps
> ### Step 1: Michael donor: enolate of the β-diketone
> ![[mech-ch23-robinson-annulation-s1-274c51b5c0.svg]]
> > [!step] Electrons
> > Base removes the acidic C–H between the two ring C=O groups.
>
> *3D:* [[07 Molecules/2-methylcyclopentane-1,3-dione|2-methylcyclopentane-1,3-dione]] · [[07 Molecules/ethoxide (zinc-bound in the enzyme)|ethoxide ion]]
>
>
> ### Step 2: Michael addition to but-3-en-2-one
> ![[mech-ch23-robinson-annulation-s2-7f8036a102.svg]]
> > [!step] Electrons
> > The enolate carbon adds to the β carbon of the enone, giving a new enolate.
>
> *3D:* [[07 Molecules/β-diketone enolate|β-diketone enolate]] · [[07 Molecules/but-3-en-2-one (methyl vinyl ketone)|but-3-en-2-one]] · [[07 Molecules/TS - Michael C–C bond forming|TS: Michael C–C bond forming]]
>
>
> ### Step 3: Protonation gives the triketone (Michael product)
> ![[mech-ch23-robinson-annulation-s3-855c3edab1.svg]]
> > [!step] Electrons
> > Protonation on carbon gives 2-methyl-2-(3-oxobutyl)cyclopentane-1,3-dione, a 1,5-dicarbonyl compound.
>
> *3D:* [[07 Molecules/enolate of the adduct (a725)|enolate of the adduct]] · [[07 Molecules/ethanol (H₄ = pro-R hydrogen)|ethanol]]
>
>
> ### Step 4: Enolate of the side-chain methyl ketone
> ![[mech-ch23-robinson-annulation-s4-13c0981e78.svg]]
> > [!step] Electrons
> > Base removes an H from the terminal CH3 of the side-chain ketone.
>
> *3D:* [[07 Molecules/2-methyl-2-(3-oxobutyl)cyclopentane-1,3-dione|2-methyl-2-(3-oxobutyl)cyclopentane-1,3-dione]] · [[07 Molecules/ethoxide (zinc-bound in the enzyme)|ethoxide ion]]
>
>
> ### Step 5: Intramolecular aldol: six-membered ring closes
> ![[mech-ch23-robinson-annulation-s5-88e4f6cac0.svg]]
> > [!step] Electrons
> > The enolate CH2 attacks a ring carbonyl carbon; the new ring contains six atoms (C10, C8, two CH2, the quaternary C, C12).
>
> *3D:* [[07 Molecules/side-chain enolate|side-chain enolate]] · [[07 Molecules/TS - aldol ring closure|TS: aldol ring closure]]
>
>
> ### Step 6: Protonation of the alkoxide
> ![[mech-ch23-robinson-annulation-s6-6716958e55.svg]]
> > [!step] Electrons
> > The alkoxide is protonated, giving the bicyclic β-hydroxy ketone (aldol product).
>
> *3D:* [[07 Molecules/bicyclic alkoxide|bicyclic alkoxide]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 7: E1cB (i): deprotonation α to the new ketone
> ![[mech-ch23-robinson-annulation-s7-2e2264b88b.svg]]
> > [!step] Electrons
> > Hydroxide removes the α-H between the ketone and the C–OH carbon.
>
> *3D:* [[07 Molecules/bicyclic aldol|bicyclic aldol]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]]
>
>
> ### Step 8: E1cB (ii): loss of hydroxide gives the enone
> ![[mech-ch23-robinson-annulation-s8-47576c7e90.svg]]
> > [!step] Electrons
> > Hydroxide leaves and a C=C conjugated with the ketone forms: a cyclohexenone fused to the cyclopentanone.
>
> *3D:* [[07 Molecules/enolate (80c2)|enolate]] · [[07 Molecules/7a-methyl-2,3,7,7a-tetrahydro-1H-indene-1,5(6H)-dione (Robinson annula|7a-methyl-2,3,7,7a-tetrahydro-1H-indene-1,5(6H)-dione (Robinson annulation product)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]


## Mixed aldol condensation of benzaldehyde with propanone

<div class="mx-meta"><b>condensation, E1cB</b> · NaOH (aq), ethanol · dilute NaOH, aqueous ethanol, room temperature to warm · §23.5</div>
<div class="mx-eq">C₆H₅CHO + CH₃COCH₃ → C₆H₅CH=CHCOCH₃ ((E)-4-phenylbut-3-en-2-one) + H₂O</div>

Only propanone has α-H atoms, so only it can be the enolate donor; benzaldehyde (no α-H, unhindered and more electrophilic than a ketone) is the acceptor. Dehydration is especially easy because the product C=C is conjugated with both the C=O and the benzene ring.

> [!why] Key points
> A mixed aldol is clean when one partner has no α-H but is a good acceptor (benzaldehyde, methanal), or when one partner is much more acidic (ethyl acetoacetate).
> With excess benzaldehyde, both CH₃ groups react to give 1,5-diphenylpenta-1,4-dien-3-one (dibenzylideneacetone).
> The last step is drawn as one arrow-pushing scheme; strictly it is two steps (see ch23-aldol-dehydration-base).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch23-mixed-aldol-benzaldehyde-propanone"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Enolate of propanone
> ![[mech-ch23-mixed-aldol-benzaldehyde-propanone-s1-725d504c55.svg]]
> > [!step] Electrons
> > Hydroxide removes an α-H from propanone.
>
> *3D:* [[07 Molecules/propanone (acetone)|propanone]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]]
>
>
> ### Step 2: Enolate adds to benzaldehyde
> ![[mech-ch23-mixed-aldol-benzaldehyde-propanone-s2-b9a62b8dc8.svg]]
> > [!step] Electrons
> > The enolate carbon attacks the carbonyl carbon of benzaldehyde to give an alkoxide.
>
> *3D:* [[07 Molecules/propanone anion (enolate form)|propanone enolate]] · [[07 Molecules/benzaldehyde|benzaldehyde]] · [[07 Molecules/TS - C–C bond forming (4db0)|TS: C–C bond forming]]
>
>
> ### Step 3: Protonation
> ![[mech-ch23-mixed-aldol-benzaldehyde-propanone-s3-fd8f8247b3.svg]]
> > [!step] Electrons
> > Water protonates the alkoxide to give the β-hydroxy ketone.
>
> *3D:* [[07 Molecules/alkoxide (e8be)|alkoxide]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 4: E1cB dehydration (deprotonation and loss of HO⁻)
> ![[mech-ch23-mixed-aldol-benzaldehyde-propanone-s4-f554e4c9c6.svg]]
> > [!step] Electrons
> > Drawn as one step for brevity: removal of the α-H gives an enolate that expels HO⁻ (E1cB), forming the C=C conjugated with both the C=O and the ring. The (E) isomer forms.
>
> *3D:* [[07 Molecules/4-hydroxy-4-phenylbutan-2-one|4-hydroxy-4-phenylbutan-2-one]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]] · [[07 Molecules/(E)-4-phenylbut-3-en-2-one (benzalacetone)|(E)-4-phenylbut-3-en-2-one (benzalacetone)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]


## Base-catalysed retro-aldol cleavage of 4-hydroxy-4-methylpentan-2-one

<div class="mx-meta"><b>elimination (other), condensation</b> · NaOH (catalytic) · aqueous NaOH, warm · §23.1</div>
<div class="mx-eq">CH₃COCH₂C(OH)(CH₃)₂ ⇌ 2 CH₃COCH₃</div>

The reverse of the aldol reaction: the alkoxide formed from the β-OH group re-forms a C=O and pushes out the enolate of the other carbonyl compound as a leaving group; protonation of that enolate completes the cleavage. For ketones the equilibrium lies on the side of the cleavage products.

> [!why] Key points
> This is Problem 23-2. The same step type cleaves fructose 1,6-bisphosphate in glycolysis (aldolase, Chemistry Matters) and HMG-CoA in leucine metabolism (Problem 23-34).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch23-retro-aldol"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Deprotonation of the hydroxyl group
> ![[mech-ch23-retro-aldol-s1-59337e473f.svg]]
> > [!step] Electrons
> > Hydroxide removes the O–H proton, giving an alkoxide.
>
> *3D:* [[07 Molecules/4-hydroxy-4-methylpentan-2-one|4-hydroxy-4-methylpentan-2-one (diacetone alcohol)]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]]
>
>
> ### Step 2: C–C bond cleavage: enolate is expelled
> ![[mech-ch23-retro-aldol-s2-d622edc389.svg]]
> > [!step] Electrons
> > The O⁻ lone pair forms C=O; the C2–C3 (α–β) bond breaks and its electrons form the enolate C=C, pushing charge onto the other oxygen. One propanone and one propanone enolate result.
>
> *3D:* [[07 Molecules/alkoxide (3d88)|alkoxide]] · [[07 Molecules/TS - α–β C–C bond breaking|TS: α–β C–C bond breaking]]
>
>
> ### Step 3: Protonation of the enolate
> ![[mech-ch23-retro-aldol-s3-2b882a7995.svg]]
> > [!step] Electrons
> > Water protonates the enolate on carbon, giving the second propanone and regenerating hydroxide.
>
> *3D:* [[07 Molecules/propanone anion (enolate form)|propanone enolate]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/propanone (acetone)|propanone (2 equiv overall)]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide (regenerated)]]


## Type I aldolase: enamine-mediated aldol of dihydroxyacetone phosphate and glyceraldehyde 3-phosphate

<div class="mx-meta"><b>biological / enzymatic, condensation</b> · lysine –NH₂ of the enzyme (as an enamine), acid HA in the active site, H₂O · enzyme active site, pH ≈ 7 (animals and higher plants) · §23.13</div>
<div class="mx-eq">dihydroxyacetone phosphate + glyceraldehyde 3-phosphate → fructose 1,6-bisphosphate</div>

DHAP is first converted into an enamine with a lysine side chain. The enamine (a neutral enolate equivalent) adds to the aldehyde C=O of glyceraldehyde 3-phosphate, assisted by an acid HA that protonates the oxygen; the resulting iminium ion is hydrolysed to release fructose 1,6-bisphosphate. Truncated model: lysine shown as CH₃NH–; stereochemistry omitted.

> [!why] Key points
> A mixed aldol that works in cells because the enzyme holds the partners in place; in the lab it would give a mixture.
> Type II aldolases (fungi, bacteria) use an enolate and a Zn²⁺ Lewis acid instead (see ch23-type-ii-aldolase).
> The reverse reaction (retro-aldol) is step 4 of glycolysis.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch23-type-i-aldolase"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Enamine adds to the aldehyde (C–C bond formation)
> ![[mech-ch23-type-i-aldolase-s1-717c15368b.svg]]
> > [!step] Electrons
> > The nitrogen lone pair pushes into the C=C; the enamine carbon attacks the aldehyde carbon of glyceraldehyde 3-phosphate while the C=O oxygen takes a proton from an active-site acid (HA, modelled as ethanoic acid). An iminium ion forms.
>
> *3D:* [[07 Molecules/enamine of DHAP with lysine (truncated model - Lys = CH3NH–)|enamine of DHAP with lysine (truncated model: Lys = CH3NH–)]] · [[07 Molecules/glyceraldehyde 3-phosphate|glyceraldehyde 3-phosphate]] · [[07 Molecules/ethanoic (acetic) acid|active-site acid HA (model)]] · [[07 Molecules/TS - enamine C adding to aldehyde C|TS: enamine C adding to aldehyde C]]
>
>
> ### Step 2: Hydrolysis (i): water adds to the iminium ion
> ![[mech-ch23-type-i-aldolase-s2-c3c8bb4e37.svg]]
> > [!step] Electrons
> > Water attacks the C=N⁺ carbon; the π electrons move onto nitrogen, giving a protonated carbinolamine.
>
> *3D:* [[07 Molecules/iminium ion (truncated model)|iminium ion (truncated model)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 3: Hydrolysis (ii): collapse releases the ketone and the enzyme lysine
> ![[mech-ch23-type-i-aldolase-s3-23fa96bd18.svg]]
> > [!step] Electrons
> > After proton transfer from O to N, water removes the O–H proton; the oxygen lone pair re-forms C=O and the lysine amine leaves, ready for the next cycle.
>
> *3D:* [[07 Molecules/N-protonated carbinolamine (truncated)|N-protonated carbinolamine (truncated)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/fructose 1,6-bisphosphate (open chain, stereochemistry omitted)|fructose 1,6-bisphosphate (open chain, stereochemistry omitted)]] · [[07 Molecules/methylamine (truncated model of the lysine side chain)|lysine side chain (model CH3NH2)]]


## Type II aldolase: Zn²⁺-assisted enolate aldol (DHAP + glyceraldehyde 3-phosphate)

<div class="mx-meta"><b>biological / enzymatic, condensation</b> · active-site base B:, Zn²⁺ (Lewis acid), HA · enzyme active site (bacteria and fungi) · §23.13</div>
<div class="mx-eq">dihydroxyacetone phosphate + glyceraldehyde 3-phosphate → fructose 1,6-bisphosphate</div>

An active-site base removes an α-H from DHAP to give an enolate (enediolate); the aldehyde oxygen of glyceraldehyde 3-phosphate is coordinated to Zn²⁺, making its carbonyl carbon more electrophilic. The enolate adds, and the alkoxide is protonated by HA. Models: base = ethanoate; phosphate groups kept; Zn²⁺ shown separately.

> [!why] Key points
> Compare the Type I enzyme: enamine nucleophile instead of an enolate, and no metal ion.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch23-type-ii-aldolase"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Base forms the enolate of DHAP
> ![[mech-ch23-type-ii-aldolase-s1-cff074d26c.svg]]
> > [!step] Electrons
> > An active-site base removes the α-H; in the enzyme a second acid B–H⁺ partly protonates the carbonyl O (giving an enediol), shown here simply as the enolate.
>
> *3D:* [[07 Molecules/dihydroxyacetone phosphate|dihydroxyacetone phosphate (DHAP)]] · [[07 Molecules/ethanoate (acetate) ion|active-site base (model: ethanoate)]]
>
>
> ### Step 2: Enolate adds to the Zn²⁺-activated aldehyde
> ![[mech-ch23-type-ii-aldolase-s2-1b5284291d.svg]]
> > [!step] Electrons
> > The C=O oxygen of glyceraldehyde 3-phosphate is coordinated to Zn²⁺ (Lewis acid), so the carbonyl carbon is more δ+. The enolate carbon attacks it, forming the new C–C bond; the negative charge ends on the (Zn-bound) oxygen.
>
> *3D:* [[07 Molecules/DHAP enolate|DHAP enolate]] · [[07 Molecules/glyceraldehyde 3-phosphate|glyceraldehyde 3-phosphate]] · [[07 Molecules/zinc(II) ion (Lewis acid)|zinc(II) ion (Lewis acid)]] · [[07 Molecules/TS - C–C bond forming (eeab)|TS: C–C bond forming]]
>
>
> ### Step 3: Protonation of the alkoxide
> ![[mech-ch23-type-ii-aldolase-s3-c563e234f5.svg]]
> > [!step] Electrons
> > An active-site acid protonates the alkoxide, releasing fructose 1,6-bisphosphate.
>
> *3D:* [[07 Molecules/alkoxide (b910)|alkoxide]] · [[07 Molecules/ethanoic (acetic) acid|active-site acid HA (model)]] · [[07 Molecules/fructose 1,6-bisphosphate (open chain, stereochemistry omitted)|fructose 1,6-bisphosphate (stereochemistry omitted)]]


## Biological Claisen condensation: malonyl ACP + acetyl synthase → acetoacetyl ACP

<div class="mx-meta"><b>biological / enzymatic, condensation, nucleophilic acyl substitution (addition–elimination)</b> · malonyl ACP, acetyl–S–synthase, HA · fatty-acid synthase active site · §23.13</div>
<div class="mx-eq">malonyl–S–ACP + CH₃CO–S–synthase → CH₃COCH₂CO–S–ACP + CO₂ + HS–synthase</div>

Decarboxylation of malonyl ACP generates a thioester enolate (decarboxylation replaces deprotonation as the way to make the nucleophile). The enolate adds to the thioester carbonyl of acetyl synthase; the tetrahedral intermediate expels the synthase thiolate (protonated by HA), giving acetoacetyl ACP. Truncated model: S–ACP and S–synthase both drawn as S–CH₃.

> [!why] Key points
> Thioesters are good acceptors and good leaving groups (RS⁻ is a weaker base than RO⁻).
> Repeating the cycle (with butyryl synthase etc.) builds fatty acids two carbons at a time (Section 29.4).
> Loss of CO₂ makes the reaction effectively irreversible.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch23-biological-claisen-malonyl-acp"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Decarboxylation gives a thioester enolate
> ![[mech-ch23-biological-claisen-malonyl-acp-s1-708d50dfd3.svg]]
> > [!step] Electrons
> > The carboxylate lone pair forms C=O; the C–C bond to the CH2 breaks, releasing CO2, and its electrons form the enolate (the charge ends on the thioester oxygen).
>
> *3D:* [[07 Molecules/malonyl CoA (truncated model)|malonyl ACP (truncated: S-ACP as SCH3)]] · [[07 Molecules/TS - decarboxylation|TS: decarboxylation]]
>
>
> ### Step 2: Enolate adds to the acetyl thioester
> ![[mech-ch23-biological-claisen-malonyl-acp-s2-56e6856c29.svg]]
> > [!step] Electrons
> > The enolate α carbon attacks the carbonyl carbon of acetyl–S–synthase, giving a tetrahedral alkoxide intermediate.
>
> *3D:* [[07 Molecules/thioester enolate (truncated model) (75aa)|thioester enolate]] · [[07 Molecules/acetyl CoA (truncated model - S-methyl thioethanoate)|acetyl–S–synthase (truncated: SCH3)]]
>
>
> ### Step 3: Tetrahedral intermediate expels the synthase thiol
> ![[mech-ch23-biological-claisen-malonyl-acp-s3-3cdf7f9e18.svg]]
> > [!step] Electrons
> > C=O re-forms and the synthase sulfur leaves, picking up a proton from an active-site acid (HA).
>
> *3D:* [[07 Molecules/tetrahedral intermediate (1f86)|tetrahedral intermediate]] · [[07 Molecules/ethanoic (acetic) acid|active-site acid HA (model)]] · [[07 Molecules/acetoacetyl ACP (truncated model - S-methyl thioester)|acetoacetyl ACP (truncated: SCH3)]] · [[07 Molecules/synthase–SH (model CH3SH)|synthase–SH (model CH3SH)]] · [[07 Molecules/carbon dioxide|carbon dioxide]]


## Retro-aldol cleavage of fructose (glycolysis, Chemistry Matters)

<div class="mx-meta"><b>biological / enzymatic, elimination (other), tautomerism</b> · active-site base, active-site acid HA · enzyme (aldolase) in glycolysis · §23.13</div>
<div class="mx-eq">fructose (a β-hydroxy ketone) → enediol (→ dihydroxyacetone) + glyceraldehyde</div>

Fructose is a β-hydroxy ketone, so a retro-aldol reaction can split it: the C4–OH is deprotonated, C4 becomes an aldehyde C=O and the C3–C4 bond breaks, the electrons ending as an enol (enediol) as the ketone O takes a proton from HA. Tautomerisation of the enediol gives dihydroxyacetone. (In cells the substrate is fructose 1,6-bisphosphate; phosphates omitted as in the book's figure.)

> [!why] Key points
> In glycolysis the products are dihydroxyacetone phosphate and glyceraldehyde 3-phosphate; this is the exact reverse of the aldolase reaction used in gluconeogenesis.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch23-retro-aldol-fructose"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Retro-aldol C3–C4 cleavage
> ![[mech-ch23-retro-aldol-fructose-s1-991a623039.svg]]
> > [!step] Electrons
> > A base removes the C4 O–H proton; the oxygen forms C=O (glyceraldehyde) as the C3–C4 bond breaks. The released electrons form the C=C of an enediol while the ketone oxygen takes a proton from HA.
>
> *3D:* [[07 Molecules/fructose (open-chain, phosphates omitted)|fructose (open-chain; phosphates omitted)]] · [[07 Molecules/hydroxide ion – conjugate base|active-site base (model)]] · [[07 Molecules/ethanoic (acetic) acid|active-site acid HA (model)]] · [[07 Molecules/TS - C3–C4 bond breaking|TS: C3–C4 bond breaking]]
>
>
> ### Step 2: Tautomerisation of the enediol to dihydroxyacetone
> ![[mech-ch23-retro-aldol-fructose-s2-b25aa049fe.svg]]
> > [!step] Electrons
> > Keto–enol tautomerism: the enol C=C takes a proton on carbon from HA as the O–H proton is removed by base, giving the ketone dihydroxyacetone.
>
> *3D:* [[07 Molecules/enediol (80b4)|enediol]] · [[07 Molecules/dihydroxyacetone|dihydroxyacetone]] · [[07 Molecules/glyceraldehyde|glyceraldehyde]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
