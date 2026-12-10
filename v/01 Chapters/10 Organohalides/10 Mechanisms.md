---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 10
page: "mechanisms"
mechanisms: 8
tags: ["oc/ch10", "oc/mechanisms", "mech/acid-base", "mech/electrophilic-addition", "mech/organometallic", "mech/radical-substitution", "mech/sn1"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 10"]]})
```

> [!tabs]
> [[10 Source Notes|Source]] [[10 Simple Notes|Simple]] **Mechanisms** [[10 Flashcards|Flashcards]] [[10 Practice Questions|Questions]] [[10 Exam Paper|Paper]] [[10 Definitions|Defs]] [[10 Equations|Eqns]] [[09 Mechanisms|◀ 9]] [[11 Mechanisms|11 ▶]]

# 10 · Mechanisms

> [!lede]
> Every mechanism in chapter 10, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 10, strip: true})
```

> [!hero] 8 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (8)
> - [[#Radical chlorination of methane|Radical chlorination of methane]]
> - [[#Allylic bromination of cyclohexene with NBS|Allylic bromination of cyclohexene with NBS]]
> - [[#Allylic bromination of oct-1-ene (two products)|Allylic bromination of oct-1-ene (two products)]]
> - [[#Protonation of a Grignard reagent by water|Protonation of a Grignard reagent by water]]
> - [[#Coupling of a Gilman reagent with an alkyl halide|Coupling of a Gilman reagent with an alkyl halide]]
> - [[#Suzuki–Miyaura coupling (catalytic cycle)|Suzuki–Miyaura coupling (catalytic cycle)]]
> - [[#Hydrolysis of 2-bromo-2-methylpropane via a carbocation (Problem 10-17)|Hydrolysis of 2-bromo-2-methylpropane via a carbocation (Problem 10-17)]]
> - [[#HBr addition to an enol ether: oxygen-stabilised carbocation (Problem 10-39)|HBr addition to an enol ether: oxygen-stabilised carbocation (Problem 10-39)]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch10-radical-chlorination-methane", "name": "Radical chlorination of methane", "mols": [{"sdf": "07 Molecules/sdf/5541731c38.sdf", "svg": "07 Molecules/_svg/5541731c38.svg", "name": "chlorine", "role": "reagent", "dashed": [], "note": "07 Molecules/chlorine"}, {"sdf": "07 Molecules/sdf/7cf0630f76.sdf", "svg": "07 Molecules/_svg/7cf0630f76.svg", "name": "chlorine radical (Cl·)", "role": "intermediate", "dashed": [], "note": "07 Molecules/chlorine radical"}, {"sdf": "07 Molecules/sdf/32096c2e0e.sdf", "svg": "07 Molecules/_svg/32096c2e0e.svg", "name": "methane", "role": "reactant", "dashed": [], "note": "07 Molecules/methane"}, {"sdf": "07 Molecules/sdf/eaf79acb88.sdf", "svg": "07 Molecules/_svg/eaf79acb88.svg", "name": "methyl radical", "role": "intermediate", "dashed": [], "note": "07 Molecules/methyl radical"}, {"sdf": "07 Molecules/sdf/d0375f5ac5.sdf", "svg": "07 Molecules/_svg/d0375f5ac5.svg", "name": "hydrogen chloride", "role": "product", "dashed": [], "note": "07 Molecules/hydrogen chloride (Brønsted–Lowry acid)"}, {"sdf": "07 Molecules/sdf/550f0641a4.sdf", "svg": "07 Molecules/_svg/550f0641a4.svg", "name": "TS of H-atom abstraction", "role": "transition state", "dashed": [[0, 1], [1, 2]], "note": "07 Molecules/TS of H-atom abstraction"}, {"sdf": "07 Molecules/sdf/255dea9faa.sdf", "svg": "07 Molecules/_svg/255dea9faa.svg", "name": "chloromethane", "role": "product", "dashed": [], "note": "07 Molecules/chloromethane"}, {"sdf": "07 Molecules/sdf/c5a976de7b.sdf", "svg": "07 Molecules/_svg/c5a976de7b.svg", "name": "ethane (termination by-product)", "role": "product", "dashed": [], "note": "07 Molecules/ethane"}]}, {"id": "ch10-nbs-allylic-bromination-cyclohexene", "name": "Allylic bromination of cyclohexene with NBS", "mols": [{"sdf": "07 Molecules/sdf/3b7add12ce.sdf", "svg": "07 Molecules/_svg/3b7add12ce.svg", "name": "bromine (trace, from NBS)", "role": "reagent", "dashed": [], "note": "07 Molecules/bromine"}, {"sdf": "07 Molecules/sdf/b42ac17b45.sdf", "svg": "07 Molecules/_svg/b42ac17b45.svg", "name": "bromine radical", "role": "intermediate", "dashed": [], "note": "07 Molecules/bromine radical"}, {"sdf": "07 Molecules/sdf/36a45fa1e3.sdf", "svg": "07 Molecules/_svg/36a45fa1e3.svg", "name": "cyclohexene", "role": "reactant", "dashed": [], "note": "07 Molecules/cyclohexene"}, {"sdf": "07 Molecules/sdf/08429d084d.sdf", "svg": "07 Molecules/_svg/08429d084d.svg", "name": "cyclohex-2-en-1-yl radical (allylic)", "role": "intermediate", "dashed": [], "note": "07 Molecules/cyclohex-2-en-1-yl radical (allylic)"}, {"sdf": "07 Molecules/sdf/6a950b5208.sdf", "svg": "07 Molecules/_svg/6a950b5208.svg", "name": "TS of allylic H abstraction", "role": "transition state", "dashed": [[0, 1], [1, 2]], "note": "07 Molecules/TS of allylic H abstraction (6a95)"}, {"sdf": "07 Molecules/sdf/a67736c3a1.sdf", "svg": "07 Molecules/_svg/a67736c3a1.svg", "name": "hydrogen bromide", "role": "intermediate", "dashed": [], "note": "07 Molecules/hydrogen bromide"}, {"sdf": "07 Molecules/sdf/6177591ec0.sdf", "svg": "07 Molecules/_svg/6177591ec0.svg", "name": "N-bromosuccinimide (NBS)", "role": "reagent", "dashed": [], "note": "07 Molecules/N-bromosuccinimide (NBS)"}, {"sdf": "07 Molecules/sdf/629d81414e.sdf", "svg": "07 Molecules/_svg/629d81414e.svg", "name": "succinimide", "role": "product", "dashed": [], "note": "07 Molecules/succinimide"}, {"sdf": "07 Molecules/sdf/c3a0eca798.sdf", "svg": "07 Molecules/_svg/c3a0eca798.svg", "name": "3-bromocyclohexene", "role": "product", "dashed": [], "note": "07 Molecules/3-bromocyclohexene"}]}, {"id": "ch10-nbs-allylic-bromination-oct-1-ene", "name": "Allylic bromination of oct-1-ene (two products)", "mols": [{"sdf": "07 Molecules/sdf/70220cb6ea.sdf", "svg": "07 Molecules/_svg/70220cb6ea.svg", "name": "oct-1-ene", "role": "reactant", "dashed": [], "note": "07 Molecules/oct-1-ene"}, {"sdf": "07 Molecules/sdf/b42ac17b45.sdf", "svg": "07 Molecules/_svg/b42ac17b45.svg", "name": "bromine radical", "role": "intermediate", "dashed": [], "note": "07 Molecules/bromine radical"}, {"sdf": "07 Molecules/sdf/a0b682e87c.sdf", "svg": "07 Molecules/_svg/a0b682e87c.svg", "name": "TS of allylic H abstraction", "role": "transition state", "dashed": [[0, 1], [1, 2]], "note": "07 Molecules/TS of allylic H abstraction (a0b6)"}, {"sdf": "07 Molecules/sdf/5702df8a87.sdf", "svg": "07 Molecules/_svg/5702df8a87.svg", "name": "oct-1-en-3-yl radical (form 1)", "role": "intermediate", "dashed": [], "note": "07 Molecules/oct-1-en-3-yl radical (form 1)"}, {"sdf": "07 Molecules/sdf/6da05fe66e.sdf", "svg": "07 Molecules/_svg/6da05fe66e.svg", "name": "oct-2-en-1-yl radical (form 2)", "role": "intermediate", "dashed": [], "note": "07 Molecules/oct-2-en-1-yl radical (form 2)"}, {"sdf": "07 Molecules/sdf/3b7add12ce.sdf", "svg": "07 Molecules/_svg/3b7add12ce.svg", "name": "bromine (from NBS + HBr)", "role": "intermediate", "dashed": [], "note": "07 Molecules/bromine"}, {"sdf": "07 Molecules/sdf/a61b944023.sdf", "svg": "07 Molecules/_svg/a61b944023.svg", "name": "(E)-1-bromooct-2-ene (major)", "role": "product", "dashed": [], "note": "07 Molecules/(E)-1-bromooct-2-ene (major)"}, {"sdf": "07 Molecules/sdf/757480ec2c.sdf", "svg": "07 Molecules/_svg/757480ec2c.svg", "name": "3-bromooct-1-ene (minor)", "role": "product", "dashed": [], "note": "07 Molecules/3-bromooct-1-ene (minor)"}]}, {"id": "ch10-grignard-protonation", "name": "Protonation of a Grignard reagent by water", "mols": [{"sdf": "07 Molecules/sdf/bdcf2ae499.sdf", "svg": "07 Molecules/_svg/bdcf2ae499.svg", "name": "ethylmagnesium bromide (Grignard reagent)", "role": "reactant", "dashed": [], "note": "07 Molecules/ethylmagnesium bromide (Grignard reagent)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/c5a976de7b.sdf", "svg": "07 Molecules/_svg/c5a976de7b.svg", "name": "ethane", "role": "product", "dashed": [], "note": "07 Molecules/ethane"}, {"sdf": "07 Molecules/sdf/d1457a8da0.sdf", "svg": "07 Molecules/_svg/d1457a8da0.svg", "name": "magnesium bromide hydroxide", "role": "product", "dashed": [], "note": "07 Molecules/magnesium bromide hydroxide"}]}, {"id": "ch10-gilman-coupling", "name": "Coupling of a Gilman reagent with an alkyl halide", "mols": [{"sdf": "07 Molecules/sdf/257720a972.sdf", "svg": "07 Molecules/_svg/257720a972.svg", "name": "dimethylcuprate anion (Gilman reagent, Li+ omitted)", "role": "reagent", "dashed": [], "note": "07 Molecules/dimethylcuprate anion (Gilman reagent, Li+ omitted)"}, {"sdf": "07 Molecules/sdf/5e882c2448.sdf", "svg": "07 Molecules/_svg/5e882c2448.svg", "name": "1-bromobutane", "role": "reactant", "dashed": [], "note": "07 Molecules/1-bromobutane"}, {"sdf": "07 Molecules/sdf/3804827ce5.sdf", "svg": "07 Molecules/_svg/3804827ce5.svg", "name": "triorganocopper(III) intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/triorganocopper(III) intermediate"}, {"sdf": "07 Molecules/sdf/d8bfc2ccb9.sdf", "svg": "07 Molecules/_svg/d8bfc2ccb9.svg", "name": "pentane", "role": "product", "dashed": [], "note": "07 Molecules/pentane"}, {"sdf": "07 Molecules/sdf/11472d790e.sdf", "svg": "07 Molecules/_svg/11472d790e.svg", "name": "methylcopper", "role": "product", "dashed": [], "note": "07 Molecules/methylcopper"}]}, {"id": "ch10-suzuki-miyaura", "name": "Suzuki–Miyaura coupling (catalytic cycle)", "mols": [{"sdf": "07 Molecules/sdf/45968b40f3.sdf", "svg": "07 Molecules/_svg/45968b40f3.svg", "name": "Pd(0)Ln catalyst (ligands omitted, truncated model)", "role": "catalyst", "dashed": [], "note": "07 Molecules/palladium surface atom"}, {"sdf": "07 Molecules/sdf/4432c4f7e9.sdf", "svg": "07 Molecules/_svg/4432c4f7e9.svg", "name": "iodobenzene", "role": "reactant", "dashed": [], "note": "07 Molecules/iodobenzene"}, {"sdf": "07 Molecules/sdf/a8aa6c8af0.sdf", "svg": "07 Molecules/_svg/a8aa6c8af0.svg", "name": "phenylpalladium(II) iodide (ligands omitted)", "role": "intermediate", "dashed": [], "note": "07 Molecules/phenylpalladium(II) iodide (ligands omitted)"}, {"sdf": "07 Molecules/sdf/8bf2ca181a.sdf", "svg": "07 Molecules/_svg/8bf2ca181a.svg", "name": "2,4,6-trimethylphenylboronic acid", "role": "reagent", "dashed": [], "note": "07 Molecules/2,4,6-trimethylphenylboronic acid"}, {"sdf": "07 Molecules/sdf/b169787071.sdf", "svg": "07 Molecules/_svg/b169787071.svg", "name": "diarylpalladium(II) (ligands omitted)", "role": "intermediate", "dashed": [], "note": "07 Molecules/diarylpalladium(II) (ligands omitted)"}, {"sdf": "07 Molecules/sdf/423b997780.sdf", "svg": "07 Molecules/_svg/423b997780.svg", "name": "2,4,6-trimethylbiphenyl", "role": "product", "dashed": [], "note": "07 Molecules/2,4,6-trimethylbiphenyl"}]}, {"id": "ch10-sn1-hydrolysis-2-bromo-2-methylpropane", "name": "Hydrolysis of 2-bromo-2-methylpropane via a carbocation (Problem 10-17)", "mols": [{"sdf": "07 Molecules/sdf/a515b82344.sdf", "svg": "07 Molecules/_svg/a515b82344.svg", "name": "2-bromo-2-methylpropane", "role": "reactant", "dashed": [], "note": "07 Molecules/2-bromo-2-methylpropane"}, {"sdf": "07 Molecules/sdf/c0f2e6b5d4.sdf", "svg": "07 Molecules/_svg/c0f2e6b5d4.svg", "name": "tert-butyl cation (3° carbocation)", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-methylpropan-2-yl (tert-butyl) cation"}, {"sdf": "07 Molecules/sdf/34f3737dac.sdf", "svg": "07 Molecules/_svg/34f3737dac.svg", "name": "TS of ionisation (C···Br stretching)", "role": "transition state", "dashed": [[1, 4]], "note": "07 Molecules/TS of ionisation (C···Br stretching)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/cec726d448.sdf", "svg": "07 Molecules/_svg/cec726d448.svg", "name": "protonated 2-methylpropan-2-ol", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated 2-methylpropan-2-ol (oxonium ion)"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/bromide ion"}, {"sdf": "07 Molecules/sdf/8ec5351bef.sdf", "svg": "07 Molecules/_svg/8ec5351bef.svg", "name": "2-methylpropan-2-ol", "role": "product", "dashed": [], "note": "07 Molecules/2-methylpropan-2-ol"}, {"sdf": "07 Molecules/sdf/a67736c3a1.sdf", "svg": "07 Molecules/_svg/a67736c3a1.svg", "name": "hydrogen bromide", "role": "product", "dashed": [], "note": "07 Molecules/hydrogen bromide"}]}, {"id": "ch10-hbr-addition-1-methoxycyclohexene", "name": "HBr addition to an enol ether: oxygen-stabilised carbocation (Problem 10-39)", "mols": [{"sdf": "07 Molecules/sdf/dcd4a996df.sdf", "svg": "07 Molecules/_svg/dcd4a996df.svg", "name": "1-methoxycyclohexene", "role": "reactant", "dashed": [], "note": "07 Molecules/1-methoxycyclohexene"}, {"sdf": "07 Molecules/sdf/a67736c3a1.sdf", "svg": "07 Molecules/_svg/a67736c3a1.svg", "name": "hydrogen bromide", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen bromide"}, {"sdf": "07 Molecules/sdf/fc237fb74a.sdf", "svg": "07 Molecules/_svg/fc237fb74a.svg", "name": "TS of protonation", "role": "transition state", "dashed": [[3, 4], [4, 5]], "note": "07 Molecules/TS of protonation (fc23)"}, {"sdf": "07 Molecules/sdf/8a2b3594d5.sdf", "svg": "07 Molecules/_svg/8a2b3594d5.svg", "name": "1-methoxycyclohexyl cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/1-methoxycyclohexyl cation"}, {"sdf": "07 Molecules/sdf/f96c9da95c.sdf", "svg": "07 Molecules/_svg/f96c9da95c.svg", "name": "oxocarbenium resonance form", "role": "intermediate", "dashed": [], "note": "07 Molecules/oxocarbenium resonance form"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/bromide ion"}, {"sdf": "07 Molecules/sdf/a876189c45.sdf", "svg": "07 Molecules/_svg/a876189c45.svg", "name": "1-bromo-1-methoxycyclohexane", "role": "product", "dashed": [], "note": "07 Molecules/1-bromo-1-methoxycyclohexane"}]}]})
```


## Radical chlorination of methane

<div class="mx-meta"><b>radical substitution</b> · Cl₂ · UV light (hν) or heat; gas phase · §10.2</div>
<div class="mx-eq">methane + chlorine → chloromethane + hydrogen chloride</div>

A radical chain reaction: light splits Cl₂ into Cl· atoms (initiation); two propagation steps repeat, each consuming one radical and making another; the chain stops when two radicals combine (termination).

> [!why] Key points
> Propagation 1: ΔH = +439 − 432 = +7 kJ mol⁻¹; propagation 2: ΔH = 243 − 351 = −108 kJ mol⁻¹; overall −101 kJ mol⁻¹.
> Further substitution gives CH₂Cl₂, CHCl₃ and CCl₄, so a mixture results.
> With larger alkanes the weakest C–H bond reacts fastest: 3° > 2° > 1° (radical stability R₃C· > R₂CH· > RCH₂·).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch10-radical-chlorination-methane"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Initiation: homolytic fission of Cl–Cl
> ![[mech-ch10-radical-chlorination-methane-s1-a2cc52787f.svg]]
> > [!step] Electrons
> > UV light supplies the energy (243 kJ mol⁻¹) to break the weak Cl–Cl bond homolytically: single-electron (fish-hook) movement sends one bonding electron to each Cl, giving two chlorine radicals.
>
> *3D:* [[07 Molecules/chlorine|chlorine]] · [[07 Molecules/chlorine radical|chlorine radical (Cl·)]]
>
>
> ### Step 2: Propagation 1: Cl· abstracts a hydrogen atom
> ![[mech-ch10-radical-chlorination-methane-s2-fb1b586568.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the unpaired electron on Cl pairs with one electron of the C–H bond to make H–Cl; the other C–H electron stays on carbon, leaving a methyl radical.
>
> *3D:* [[07 Molecules/methane|methane]] · [[07 Molecules/chlorine radical|chlorine radical]] · [[07 Molecules/methyl radical|methyl radical]] · [[07 Molecules/hydrogen chloride (Brønsted–Lowry acid)|hydrogen chloride]] · [[07 Molecules/TS of H-atom abstraction|TS of H-atom abstraction]]
>
>
> ### Step 3: Propagation 2: CH3· abstracts a chlorine atom
> ![[mech-ch10-radical-chlorination-methane-s3-520e0c23a7.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the methyl radical takes one Cl atom from Cl2, forming the C–Cl bond and regenerating Cl·, which goes back to propagation step 1 (the chain).
>
> *3D:* [[07 Molecules/methyl radical|methyl radical]] · [[07 Molecules/chlorine|chlorine]]
>
>
> ### Step 4: Termination: two radicals combine
> ![[mech-ch10-radical-chlorination-methane-s4-d80b1f8135.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: any two radicals pair their electrons to form a bond (Cl· + Cl· → Cl2, CH3· + CH3· → ethane, CH3· + Cl· → CH3Cl), removing radicals and ending the chain.
>
> *3D:* [[07 Molecules/methyl radical|methyl radical]] · [[07 Molecules/chlorine radical|chlorine radical]] · [[07 Molecules/chloromethane|chloromethane]] · [[07 Molecules/ethane|ethane (termination by-product)]]


## Allylic bromination of cyclohexene with NBS

<div class="mx-meta"><b>radical substitution</b> · N-bromosuccinimide (NBS) · hν (or radical initiator), CCl₄ · §10.3</div>
<div class="mx-eq">cyclohexene + NBS → 3-bromocyclohexene + succinimide</div>

A radical chain: Br· removes the weak allylic C–H (≈370 kJ mol⁻¹) to give a resonance-stabilised allylic radical; NBS keeps a tiny, steady concentration of Br₂, which brominates the radical and regenerates Br·. The low [Br₂] means electrophilic addition across C=C does not compete.

> [!why] Key points
> Why allylic? Allylic C–H ≈ 370 kJ mol⁻¹ vs 2° alkyl C–H 410 and vinylic C–H 465 kJ mol⁻¹.
> Radical stability: allylic > 3° > 2° > 1° > methyl > vinylic.
> Unsymmetrical alkenes give mixtures because Br can bond at either end of the allylic radical.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch10-nbs-allylic-bromination-cyclohexene"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: Initiation: Br–Br homolysis
> ![[mech-ch10-nbs-allylic-bromination-cyclohexene-s1-4297cfcde6.svg]]
> > [!step] Electrons
> > Light breaks the trace of Br2 present (formed from NBS) homolytically; single-electron (fish-hook) movement gives two Br· atoms.
>
> *3D:* [[07 Molecules/bromine|bromine (trace, from NBS)]] · [[07 Molecules/bromine radical|bromine radical]]
>
>
> ### Step 2: Propagation 1: Br· abstracts an allylic hydrogen
> ![[mech-ch10-nbs-allylic-bromination-cyclohexene-s2-e551fbf35e.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: Br· takes an H atom from C3 (the allylic CH2), the weakest C–H bond in the molecule, giving HBr and a cyclohex-2-en-1-yl (allylic) radical.
>
> *3D:* [[07 Molecules/cyclohexene|cyclohexene]] · [[07 Molecules/bromine radical|bromine radical]] · [[07 Molecules/cyclohex-2-en-1-yl radical (allylic)|cyclohex-2-en-1-yl radical (allylic)]] · [[07 Molecules/TS of allylic H abstraction (6a95)|TS of allylic H abstraction]]
>
>
> ### Step 3: The allylic radical is delocalised (resonance)
> ![[mech-ch10-nbs-allylic-bromination-cyclohexene-s3-7e168175db.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement relates the two resonance forms: the unpaired electron is shared between C1 and C3 over a three-p-orbital π system. In cyclohexene both ends are equivalent, so only one product results.
>
> *3D:* [[07 Molecules/cyclohex-2-en-1-yl radical (allylic)|allylic radical (resonance form 1)]]
>
>
> ### Step 4: HBr reacts with NBS to release Br2
> ![[mech-ch10-nbs-allylic-bromination-cyclohexene-s4-46f7ad22e1.svg]]
> > [!step] Electrons
> > A polar (ionic) step, drawn here in one simplified scheme: the bromine of HBr attacks the electrophilic Br of N–Br, the N–Br electrons go to N, and N takes the proton. This keeps [Br2] very low but constant.
>
> *3D:* [[07 Molecules/hydrogen bromide|hydrogen bromide]] · [[07 Molecules/N-bromosuccinimide (NBS)|N-bromosuccinimide (NBS)]] · [[07 Molecules/succinimide|succinimide]] · [[07 Molecules/bromine|bromine]]
>
>
> ### Step 5: Propagation 2: the allylic radical abstracts Br from Br2
> ![[mech-ch10-nbs-allylic-bromination-cyclohexene-s5-ddf7c00db1.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the radical forms a C–Br bond with one Br of Br2; the other Br leaves as Br·, which continues the chain.
>
> *3D:* [[07 Molecules/cyclohex-2-en-1-yl radical (allylic)|cyclohex-2-en-1-yl radical]] · [[07 Molecules/bromine|bromine]] · [[07 Molecules/3-bromocyclohexene|3-bromocyclohexene]]


## Allylic bromination of oct-1-ene (two products)

<div class="mx-meta"><b>radical substitution</b> · NBS · hν, CCl₄ · §10.4</div>
<div class="mx-eq">oct-1-ene + NBS → 3-bromooct-1-ene (17%) + 1-bromooct-2-ene (83%, E + Z)</div>

The allylic radical from oct-1-ene is unsymmetrical; its unpaired electron is spread over C1 and C3, so Br can bond at either end. Reaction at the less hindered primary end (C1) is favoured and also gives the more substituted (more stable) internal alkene.

> [!why] Key points
> Worked Example 10.1 uses the same idea: 4,4-dimethylcyclohexene has two different allylic positions, each radical has two ends, so up to four (here three distinct) products form.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch10-nbs-allylic-bromination-oct-1-ene"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Br· abstracts an allylic H from C3
> ![[mech-ch10-nbs-allylic-bromination-oct-1-ene-s1-1132117c4b.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the secondary allylic C–H at C3 is the weakest bond, so Br· removes this H to give HBr and an allylic radical.
>
> *3D:* [[07 Molecules/oct-1-ene|oct-1-ene]] · [[07 Molecules/bromine radical|bromine radical]] · [[07 Molecules/TS of allylic H abstraction (a0b6)|TS of allylic H abstraction]]
>
>
> ### Step 2: Resonance: the radical is shared by C1 and C3
> ![[mech-ch10-nbs-allylic-bromination-oct-1-ene-s2-5ac4388b6f.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the two resonance forms put the unpaired electron on C3 (secondary) or C1 (primary); the real radical is a hybrid.
>
> *3D:* [[07 Molecules/oct-1-en-3-yl radical (form 1)|oct-1-en-3-yl radical (form 1)]] · [[07 Molecules/oct-2-en-1-yl radical (form 2)|oct-2-en-1-yl radical (form 2)]]
>
>
> ### Step 3: Br2 reacts at the less hindered primary end
> ![[mech-ch10-nbs-allylic-bromination-oct-1-ene-s3-8640021899.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: bonding at C1 gives 1-bromooct-2-ene (83%, as an E/Z mixture); bonding at C3 instead gives 3-bromooct-1-ene (17%). Br· is regenerated.
>
> *3D:* [[07 Molecules/oct-2-en-1-yl radical (form 2)|allylic radical]] · [[07 Molecules/bromine|bromine (from NBS + HBr)]] · [[07 Molecules/(E)-1-bromooct-2-ene (major)|(E)-1-bromooct-2-ene (major)]] · [[07 Molecules/3-bromooct-1-ene (minor)|3-bromooct-1-ene (minor)]]


## Protonation of a Grignard reagent by water

<div class="mx-meta"><b>acid–base, organometallic</b> · H₂O (or D₂O) · any trace of water; with D₂O this puts D in place of the halogen · §10.6</div>
<div class="mx-eq">CH₃CH₂MgBr + H₂O → CH₃CH₃ + HOMgBr</div>

The C–Mg bond is polarised Cδ−–Mgδ+, so the carbon behaves like a carbanion, a very strong base (conjugate acid pKa ≈ 50). Water (pKa 15.7) protonates it at once, destroying the reagent; this is why Grignard reagents are made in dry ether and why RX → RMgX → RH (or RD with D₂O) is a reduction of the C–X carbon.

> [!why] Key points
> Equilibrium lies completely to the right: K ≈ 10^(pKa(ethane) − pKa(water)) ≈ 10^(50 − 15.7) ≈ 10³⁴.
> CH₃MgBr + HC≡CH → CH₄ + HC≡CMgBr (ethyne pKa 25) and CH₃MgBr + NH₃ → CH₄ + H₂NMgBr (pKa 35) also go (Problem 10-9).
> Any O–H, N–H, S–H or C≡C–H in the same molecule prevents Grignard formation (Problem 10-38).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch10-grignard-protonation"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: The carbanion-like carbon removes a proton from water
> ![[mech-ch10-grignard-protonation-s1-d5028c9bed.svg]]
> > [!step] Electrons
> > The C–Mg bonding pair (on the δ− carbon) forms a new C–H bond to a hydrogen of water; the O–H bonding pair moves onto O, and the resulting hydroxide bonds to the Mg.
>
> *3D:* [[07 Molecules/ethylmagnesium bromide (Grignard reagent)|ethylmagnesium bromide (Grignard reagent)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/ethane|ethane]] · [[07 Molecules/magnesium bromide hydroxide|magnesium bromide hydroxide]]


## Coupling of a Gilman reagent with an alkyl halide

<div class="mx-meta"><b>organometallic</b> · (CH₃)₂CuLi (lithium dimethylcuprate) · diethyl ether, 0 °C to room temperature · §10.7</div>
<div class="mx-eq">(CH₃)₂CuLi + CH₃CH₂CH₂CH₂Br → CH₃CH₂CH₂CH₂CH₃ (pentane) + CH₃Cu + LiBr (cf. CH₃(CH₂)₉I → undecane, 90%)</div>

The diorganocuprate anion reacts with R–X to give a triorganocopper(III) intermediate, which collapses by coupling two carbon groups (reductive elimination) to give R–R′ and R′Cu. It forms a new C–C bond and works for alkyl, vinylic and aryl chlorides, bromides and iodides, but not fluorides; it is not a simple SN2.

> [!why] Key points
> Gilman reagents are made in two steps: RX + 2 Li → RLi + LiX (pentane), then 2 RLi + CuI → R₂CuLi + LiI (ether).
> Stereochemistry of a vinylic halide is kept (trans-1-iodonon-1-ene → trans-tridec-5-ene).
> Only one of the two R groups is transferred, so the atom economy is low.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch10-gilman-coupling"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Formation of the triorganocopper intermediate (oxidative addition)
> ![[mech-ch10-gilman-coupling-s1-6fd46b2b39.svg]]
> > [!step] Electrons
> > An electron pair on the electron-rich copper(I) of the cuprate attacks the C–Br carbon of 1-bromobutane and bromide leaves, giving a triorganocopper(III) species R′2CuR.
>
> *3D:* [[07 Molecules/dimethylcuprate anion (Gilman reagent, Li+ omitted)|dimethylcuprate anion (Gilman reagent, Li+ omitted)]] · [[07 Molecules/1-bromobutane|1-bromobutane]] · [[07 Molecules/triorganocopper(III) intermediate|triorganocopper(III) intermediate]]
>
>
> ### Step 2: Coupling and loss of R′Cu (reductive elimination)
> ![[mech-ch10-gilman-coupling-s2-140b33cf68.svg]]
> > [!step] Electrons
> > The Cu–CH3 bonding pair forms the new C–C bond to the butyl carbon as the Cu–butyl bond electrons return to copper; this releases pentane and methylcopper (CH3Cu).
>
> *3D:* [[07 Molecules/triorganocopper(III) intermediate|triorganocopper(III) intermediate]] · [[07 Molecules/pentane|pentane]] · [[07 Molecules/methylcopper|methylcopper]]


## Suzuki–Miyaura coupling (catalytic cycle)

<div class="mx-meta"><b>organometallic</b> · ArB(OH)₂, Pd(PPh₃)₄ (catalyst), base (CaCO₃, K₂CO₃ or Na₂CO₃) · THF or aqueous solvent, warm · §10.7</div>
<div class="mx-eq">iodobenzene + 2,4,6-trimethylphenylboronic acid → 2,4,6-trimethylbiphenyl (92%)</div>

A Pd(0) catalyst inserts into the Ar–X bond (oxidative addition), swaps X for the second aryl group from the boronic acid (transmetallation, helped by base), then joins the two aryl groups and releases them (reductive elimination), regenerating Pd(0). Only a catalytic amount of Pd is needed.

> [!why] Key points
> Works for aryl and vinylic halides/boronic acids only (not alkyl).
> Pd(OAc)₂ is often used as a precatalyst; it is reduced to Pd(0) in the flask.
> Industrial use: first step of the valsartan synthesis (2-chlorobenzonitrile + 4-methylphenylboronic acid).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch10-suzuki-miyaura"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Oxidative addition of Ar–I to Pd(0)
> ![[mech-ch10-suzuki-miyaura-s1-957a9e7e7d.svg]]
> > [!step] Electrons
> > The electron-rich Pd(0) (ligands L omitted) donates electrons to the ipso carbon while the C–I bonding pair forms the Pd–I bond: Pd inserts into C–I and becomes Pd(II).
>
> *3D:* [[07 Molecules/palladium surface atom|Pd(0)Ln catalyst (ligands omitted, truncated model)]] · [[07 Molecules/iodobenzene|iodobenzene]] · [[07 Molecules/phenylpalladium(II) iodide (ligands omitted)|phenylpalladium(II) iodide (ligands omitted)]]
>
>
> ### Step 2: Transmetallation with the boronic acid
> ![[mech-ch10-suzuki-miyaura-s2-8cf17e49f9.svg]]
> > [!step] Electrons
> > The aryl group moves with its bonding pair from boron to palladium while iodide is transferred to boron (in practice the base first converts ArB(OH)2 into a more nucleophilic boronate, ArB(OH)3⁻). A diarylpalladium(II) complex results.
>
> *3D:* [[07 Molecules/phenylpalladium(II) iodide (ligands omitted)|phenylpalladium(II) iodide]] · [[07 Molecules/2,4,6-trimethylphenylboronic acid|2,4,6-trimethylphenylboronic acid]] · [[07 Molecules/diarylpalladium(II) (ligands omitted)|diarylpalladium(II) (ligands omitted)]]
>
>
> ### Step 3: Reductive elimination releases the biaryl
> ![[mech-ch10-suzuki-miyaura-s3-5e3289b14e.svg]]
> > [!step] Electrons
> > The two aryl groups on Pd join: one Pd–C bonding pair becomes the new C–C bond and the other returns to Pd, regenerating Pd(0) to start the next cycle.
>
> *3D:* [[07 Molecules/diarylpalladium(II) (ligands omitted)|diarylpalladium(II)]] · [[07 Molecules/2,4,6-trimethylbiphenyl|2,4,6-trimethylbiphenyl]] · [[07 Molecules/palladium surface atom|Pd(0) catalyst (regenerated)]]


## Hydrolysis of 2-bromo-2-methylpropane via a carbocation (Problem 10-17)

<div class="mx-meta"><b>SN1</b> · H₂O · water, 50 °C · §10.5</div>
<div class="mx-eq">(CH₃)₃CBr + H₂O → (CH₃)₃COH + HBr</div>

The tertiary C–Br bond ionises on its own (rate-determining) to a planar tertiary carbocation stabilised by three alkyl groups; water attacks the cation and loses a proton. This is the reverse of the HX + tertiary alcohol reaction of Section 10.5.

> [!why] Key points
> Studied fully in Chapter 11 (SN1).
> Allylic tertiary halides such as CH₂=CHC(CH₃)₂Br ionise even faster because the cation is resonance-stabilised (Problem 10-41).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch10-sn1-hydrolysis-2-bromo-2-methylpropane"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Ionisation to a tertiary carbocation (rate-determining)
> ![[mech-ch10-sn1-hydrolysis-2-bromo-2-methylpropane-s1-9e4add199d.svg]]
> > [!step] Electrons
> > The polar Cδ+–Brδ− bond breaks heterolytically; both bonding electrons go to Br, giving bromide and the 2-methylpropan-2-yl (tert-butyl) cation.
>
> *3D:* [[07 Molecules/2-bromo-2-methylpropane|2-bromo-2-methylpropane]] · [[07 Molecules/2-methylpropan-2-yl (tert-butyl) cation|tert-butyl cation (3° carbocation)]] · [[07 Molecules/TS of ionisation (C···Br stretching)|TS of ionisation (C···Br stretching)]]
>
>
> ### Step 2: Water attacks the carbocation
> ![[mech-ch10-sn1-hydrolysis-2-bromo-2-methylpropane-s2-b51a78d60d.svg]]
> > [!step] Electrons
> > A lone pair on water forms the new C–O bond to the empty p orbital of the planar cation, giving a protonated alcohol (oxonium ion).
>
> *3D:* [[07 Molecules/2-methylpropan-2-yl (tert-butyl) cation|tert-butyl cation]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 3: Deprotonation
> ![[mech-ch10-sn1-hydrolysis-2-bromo-2-methylpropane-s3-923ea9dd67.svg]]
> > [!step] Electrons
> > Bromide (or another water molecule) removes a proton from the oxonium ion; the O–H electrons return to oxygen, giving 2-methylpropan-2-ol and HBr.
>
> *3D:* [[07 Molecules/protonated 2-methylpropan-2-ol (oxonium ion)|protonated 2-methylpropan-2-ol]] · [[07 Molecules/bromide ion|bromide ion]] · [[07 Molecules/2-methylpropan-2-ol|2-methylpropan-2-ol]] · [[07 Molecules/hydrogen bromide|hydrogen bromide]]


## HBr addition to an enol ether: oxygen-stabilised carbocation (Problem 10-39)

<div class="mx-meta"><b>electrophilic addition</b> · HBr · room temperature · §10.4</div>
<div class="mx-eq">1-methoxycyclohexene + HBr → 1-bromo-1-methoxycyclohexane</div>

Protonation at C2 puts the positive charge on C1, next to the OCH₃ group, where an oxygen lone pair delocalises it (oxocarbenium ion, every atom with an octet). Bromide then bonds to C1, so Br and OR end up on the same carbon.

> [!why] Key points
> Same resonance principle as the allyl radical in Section 10.4: more resonance forms → more stable intermediate → faster pathway.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch10-hbr-addition-1-methoxycyclohexene"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Protonation at C2 gives an oxygen-stabilised cation
> ![[mech-ch10-hbr-addition-1-methoxycyclohexene-s1-e4f7e12a24.svg]]
> > [!step] Electrons
> > The π electrons of C=C attack the δ+ H of H–Br, forming the C2–H bond; the H–Br bonding pair goes to Br. The cation forms on C1, beside oxygen.
>
> *3D:* [[07 Molecules/1-methoxycyclohexene|1-methoxycyclohexene]] · [[07 Molecules/hydrogen bromide|hydrogen bromide]] · [[07 Molecules/TS of protonation (fc23)|TS of protonation]]
>
>
> ### Step 2: Resonance: the oxygen lone pair stabilises the cation
> ![[mech-ch10-hbr-addition-1-methoxycyclohexene-s2-d1f0fb83bd.svg]]
> > [!step] Electrons
> > A lone pair on O forms a π bond to C1, giving the oxocarbenium resonance form in which C, O and all other atoms have full octets. This extra resonance form makes this cation far more stable than the alternative secondary cation at C2.
>
> *3D:* [[07 Molecules/1-methoxycyclohexyl cation|1-methoxycyclohexyl cation]] · [[07 Molecules/oxocarbenium resonance form|oxocarbenium resonance form]]
>
>
> ### Step 3: Bromide bonds to C1
> ![[mech-ch10-hbr-addition-1-methoxycyclohexene-s3-69f42bb979.svg]]
> > [!step] Electrons
> > A lone pair on bromide forms the C1–Br bond, giving 1-bromo-1-methoxycyclohexane.
>
> *3D:* [[07 Molecules/1-methoxycyclohexyl cation|1-methoxycyclohexyl cation]] · [[07 Molecules/bromide ion|bromide ion]] · [[07 Molecules/1-bromo-1-methoxycyclohexane|1-bromo-1-methoxycyclohexane]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
