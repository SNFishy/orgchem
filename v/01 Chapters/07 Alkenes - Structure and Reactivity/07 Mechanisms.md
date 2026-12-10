---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 7
page: "mechanisms"
mechanisms: 9
tags: ["oc/ch07", "oc/mechanisms", "mech/biological-enzymatic", "mech/electrophilic-addition", "mech/elimination-other", "mech/rearrangement"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 7"]]})
```

> [!tabs]
> [[07 Source Notes|Source]] [[07 Simple Notes|Simple]] **Mechanisms** [[07 Flashcards|Flashcards]] [[07 Practice Questions|Questions]] [[07 Exam Paper|Paper]] [[07 Definitions|Defs]] [[07 Equations|Eqns]] [[06 Mechanisms|◀ 6]] [[08 Mechanisms|8 ▶]]

# 7 · Mechanisms

> [!lede]
> Every mechanism in chapter 7, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 7, strip: true})
```

> [!hero] 9 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (9)
> - [[#Steam cracking of butane to ethene (radical fragmentation)|Steam cracking of butane to ethene (radical fragmentation)]]
> - [[#Electrophilic addition of HBr to 2-methylpropene|Electrophilic addition of HBr to 2-methylpropene]]
> - [[#Addition of HCl to 1-ethylcyclopentene (Worked Example 7.2)|Addition of HCl to 1-ethylcyclopentene (Worked Example 7.2)]]
> - [[#Addition of HI (from KI/H3PO4) to pent-1-ene|Addition of HI (from KI/H3PO4) to pent-1-ene]]
> - [[#Acid-catalysed hydration of 1-methylcyclohexene|Acid-catalysed hydration of 1-methylcyclohexene]]
> - [[#HCl addition to 3-methylbut-1-ene with a 1,2-hydride shift|HCl addition to 3-methylbut-1-ene with a 1,2-hydride shift]]
> - [[#HCl addition to 3,3-dimethylbut-1-ene with a 1,2-methyl shift|HCl addition to 3,3-dimethylbut-1-ene with a 1,2-methyl shift]]
> - [[#Hydride shift in cholesterol biosynthesis (truncated model)|Hydride shift in cholesterol biosynthesis (truncated model)]]
> - [[#HBr addition to vinylcyclohexane with hydride shift (Problem 7-21)|HBr addition to vinylcyclohexane with hydride shift (Problem 7-21)]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch07-steam-cracking-butane", "name": "Steam cracking of butane to ethene (radical fragmentation)", "mols": [{"sdf": "07 Molecules/sdf/56900fb1d3.sdf", "svg": "07 Molecules/_svg/56900fb1d3.svg", "name": "butane", "role": "reactant", "dashed": [], "note": "07 Molecules/butane"}, {"sdf": "07 Molecules/sdf/95a095a864.sdf", "svg": "07 Molecules/_svg/95a095a864.svg", "name": "ethyl radical", "role": "intermediate", "dashed": [], "note": "07 Molecules/ethyl radical"}, {"sdf": "07 Molecules/sdf/67f56ffc88.sdf", "svg": "07 Molecules/_svg/67f56ffc88.svg", "name": "ethene", "role": "product", "dashed": [], "note": "07 Molecules/ethene"}, {"sdf": "07 Molecules/sdf/5323bd9b76.sdf", "svg": "07 Molecules/_svg/5323bd9b76.svg", "name": "hydrogen atom (combines to H2)", "role": "product", "dashed": [], "note": "07 Molecules/hydrogen atom (combines to H2)"}]}, {"id": "ch07-hbr-addition-2-methylpropene", "name": "Electrophilic addition of HBr to 2-methylpropene", "mols": [{"sdf": "07 Molecules/sdf/62b5354df5.sdf", "svg": "07 Molecules/_svg/62b5354df5.svg", "name": "2-methylpropene", "role": "reactant", "dashed": [], "note": "07 Molecules/2-methylpropene"}, {"sdf": "07 Molecules/sdf/a67736c3a1.sdf", "svg": "07 Molecules/_svg/a67736c3a1.svg", "name": "hydrogen bromide", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen bromide"}, {"sdf": "07 Molecules/sdf/55ff8bb00c.sdf", "svg": "07 Molecules/_svg/55ff8bb00c.svg", "name": "TS of protonation (cation-like, Hammond)", "role": "transition state", "dashed": [[3, 4], [4, 5]], "note": "07 Molecules/TS of step 1"}, {"sdf": "07 Molecules/sdf/c0f2e6b5d4.sdf", "svg": "07 Molecules/_svg/c0f2e6b5d4.svg", "name": "2-methylpropan-2-yl (tert-butyl) cation, 3°", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-methylpropan-2-yl (tert-butyl) cation"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/bromide ion"}, {"sdf": "07 Molecules/sdf/a515b82344.sdf", "svg": "07 Molecules/_svg/a515b82344.svg", "name": "2-bromo-2-methylpropane", "role": "product", "dashed": [], "note": "07 Molecules/2-bromo-2-methylpropane"}]}, {"id": "ch07-hcl-addition-1-ethylcyclopentene", "name": "Addition of HCl to 1-ethylcyclopentene (Worked Example 7.2)", "mols": [{"sdf": "07 Molecules/sdf/dd9c83318f.sdf", "svg": "07 Molecules/_svg/dd9c83318f.svg", "name": "1-ethylcyclopentene", "role": "reactant", "dashed": [], "note": "07 Molecules/1-ethylcyclopentene"}, {"sdf": "07 Molecules/sdf/d0375f5ac5.sdf", "svg": "07 Molecules/_svg/d0375f5ac5.svg", "name": "hydrogen chloride", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen chloride (Brønsted–Lowry acid)"}, {"sdf": "07 Molecules/sdf/e108432a96.sdf", "svg": "07 Molecules/_svg/e108432a96.svg", "name": "TS of protonation", "role": "transition state", "dashed": [[3, 4], [4, 5]], "note": "07 Molecules/TS of protonation (e108)"}, {"sdf": "07 Molecules/sdf/5fce8099f2.sdf", "svg": "07 Molecules/_svg/5fce8099f2.svg", "name": "1-ethylcyclopentyl cation (3°)", "role": "intermediate", "dashed": [], "note": "07 Molecules/1-ethylcyclopentyl cation (3°)"}, {"sdf": "07 Molecules/sdf/2276af7bb0.sdf", "svg": "07 Molecules/_svg/2276af7bb0.svg", "name": "1-chloro-1-ethylcyclopentane", "role": "product", "dashed": [], "note": "07 Molecules/1-chloro-1-ethylcyclopentane"}]}, {"id": "ch07-hi-addition-pent-1-ene", "name": "Addition of HI (from KI/H3PO4) to pent-1-ene", "mols": [{"sdf": "07 Molecules/sdf/181359daa2.sdf", "svg": "07 Molecules/_svg/181359daa2.svg", "name": "pent-1-ene", "role": "reactant", "dashed": [], "note": "07 Molecules/pent-1-ene"}, {"sdf": "07 Molecules/sdf/ca73ab6556.sdf", "svg": "07 Molecules/_svg/ca73ab6556.svg", "name": "hydrogen iodide", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen iodide"}, {"sdf": "07 Molecules/sdf/4101a6953d.sdf", "svg": "07 Molecules/_svg/4101a6953d.svg", "name": "TS of protonation", "role": "transition state", "dashed": [[4, 5], [5, 6]], "note": "07 Molecules/TS of protonation (4101)"}, {"sdf": "07 Molecules/sdf/befe4757cd.sdf", "svg": "07 Molecules/_svg/befe4757cd.svg", "name": "pentan-2-yl cation (2°)", "role": "intermediate", "dashed": [], "note": "07 Molecules/pentan-2-yl cation (2°)"}, {"sdf": "07 Molecules/sdf/905a149e8c.sdf", "svg": "07 Molecules/_svg/905a149e8c.svg", "name": "2-iodopentane", "role": "product", "dashed": [], "note": "07 Molecules/2-iodopentane"}]}, {"id": "ch07-acid-hydration-1-methylcyclohexene", "name": "Acid-catalysed hydration of 1-methylcyclohexene", "mols": [{"sdf": "07 Molecules/sdf/97e077be4d.sdf", "svg": "07 Molecules/_svg/97e077be4d.svg", "name": "1-methylcyclohexene", "role": "reactant", "dashed": [], "note": "07 Molecules/1-methylcyclohexene"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (from H2SO4 + H2O)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/01d6a12587.sdf", "svg": "07 Molecules/_svg/01d6a12587.svg", "name": "TS of protonation", "role": "transition state", "dashed": [[2, 3], [3, 4]], "note": "07 Molecules/TS of protonation (01d6)"}, {"sdf": "07 Molecules/sdf/6633fcc937.sdf", "svg": "07 Molecules/_svg/6633fcc937.svg", "name": "1-methylcyclohexyl cation (3°)", "role": "intermediate", "dashed": [], "note": "07 Molecules/1-methylcyclohexyl cation (3°)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/891edbb623.sdf", "svg": "07 Molecules/_svg/891edbb623.svg", "name": "protonated 1-methylcyclohexan-1-ol", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated 1-methylcyclohexan-1-ol"}, {"sdf": "07 Molecules/sdf/2da32db796.sdf", "svg": "07 Molecules/_svg/2da32db796.svg", "name": "1-methylcyclohexan-1-ol", "role": "product", "dashed": [], "note": "07 Molecules/1-methylcyclohexan-1-ol"}]}, {"id": "ch07-hcl-3-methylbut-1-ene-hydride-shift", "name": "HCl addition to 3-methylbut-1-ene with a 1,2-hydride shift", "mols": [{"sdf": "07 Molecules/sdf/5cf85e9b06.sdf", "svg": "07 Molecules/_svg/5cf85e9b06.svg", "name": "3-methylbut-1-ene", "role": "reactant", "dashed": [], "note": "07 Molecules/3-methylbut-1-ene"}, {"sdf": "07 Molecules/sdf/d0375f5ac5.sdf", "svg": "07 Molecules/_svg/d0375f5ac5.svg", "name": "hydrogen chloride", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen chloride (Brønsted–Lowry acid)"}, {"sdf": "07 Molecules/sdf/9442da16aa.sdf", "svg": "07 Molecules/_svg/9442da16aa.svg", "name": "TS of protonation", "role": "transition state", "dashed": [[4, 5], [5, 6]], "note": "07 Molecules/TS of protonation (9442)"}, {"sdf": "07 Molecules/sdf/fff99a0487.sdf", "svg": "07 Molecules/_svg/fff99a0487.svg", "name": "3-methylbutan-2-yl cation (2°)", "role": "intermediate", "dashed": [], "note": "07 Molecules/3-methylbutan-2-yl cation (2°)"}, {"sdf": "07 Molecules/sdf/e3da12e292.sdf", "svg": "07 Molecules/_svg/e3da12e292.svg", "name": "bridged TS of the hydride shift", "role": "transition state", "dashed": [[1, 3]], "note": "07 Molecules/bridged TS of the hydride shift"}, {"sdf": "07 Molecules/sdf/3d44e82e61.sdf", "svg": "07 Molecules/_svg/3d44e82e61.svg", "name": "2-methylbutan-2-yl cation (3°)", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-methylbutan-2-yl cation (3°)"}, {"sdf": "07 Molecules/sdf/0a5e4d2f68.sdf", "svg": "07 Molecules/_svg/0a5e4d2f68.svg", "name": "2-chloro-2-methylbutane (rearranged)", "role": "product", "dashed": [], "note": "07 Molecules/2-chloro-2-methylbutane (rearranged)"}, {"sdf": "07 Molecules/sdf/5a8c8465dd.sdf", "svg": "07 Molecules/_svg/5a8c8465dd.svg", "name": "2-chloro-3-methylbutane (unrearranged; Cl⁻ attacks the 2° cation)", "role": "product", "dashed": [], "note": "07 Molecules/2-chloro-3-methylbutane (unrearranged, Cl⁻ attacks the 2° cation)"}]}, {"id": "ch07-hcl-3-3-dimethylbut-1-ene-methyl-shift", "name": "HCl addition to 3,3-dimethylbut-1-ene with a 1,2-methyl shift", "mols": [{"sdf": "07 Molecules/sdf/f038f1d933.sdf", "svg": "07 Molecules/_svg/f038f1d933.svg", "name": "3,3-dimethylbut-1-ene", "role": "reactant", "dashed": [], "note": "07 Molecules/3,3-dimethylbut-1-ene"}, {"sdf": "07 Molecules/sdf/d0375f5ac5.sdf", "svg": "07 Molecules/_svg/d0375f5ac5.svg", "name": "hydrogen chloride", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen chloride (Brønsted–Lowry acid)"}, {"sdf": "07 Molecules/sdf/533ca70cda.sdf", "svg": "07 Molecules/_svg/533ca70cda.svg", "name": "TS of protonation", "role": "transition state", "dashed": [[5, 6], [6, 7]], "note": "07 Molecules/TS of protonation (533c)"}, {"sdf": "07 Molecules/sdf/1a3829d1db.sdf", "svg": "07 Molecules/_svg/1a3829d1db.svg", "name": "3,3-dimethylbutan-2-yl cation (2°)", "role": "intermediate", "dashed": [], "note": "07 Molecules/3,3-dimethylbutan-2-yl cation (2°)"}, {"sdf": "07 Molecules/sdf/fd51006bf7.sdf", "svg": "07 Molecules/_svg/fd51006bf7.svg", "name": "bridged TS of the methyl shift", "role": "transition state", "dashed": [[1, 3]], "note": "07 Molecules/bridged TS of the methyl shift"}, {"sdf": "07 Molecules/sdf/9332a32d02.sdf", "svg": "07 Molecules/_svg/9332a32d02.svg", "name": "2,3-dimethylbutan-2-yl cation (3°)", "role": "intermediate", "dashed": [], "note": "07 Molecules/2,3-dimethylbutan-2-yl cation (3°)"}, {"sdf": "07 Molecules/sdf/20f0c24c31.sdf", "svg": "07 Molecules/_svg/20f0c24c31.svg", "name": "2-chloro-2,3-dimethylbutane (rearranged)", "role": "product", "dashed": [], "note": "07 Molecules/2-chloro-2,3-dimethylbutane (rearranged)"}, {"sdf": "07 Molecules/sdf/17ac7b98be.sdf", "svg": "07 Molecules/_svg/17ac7b98be.svg", "name": "3-chloro-2,2-dimethylbutane (unrearranged)", "role": "product", "dashed": [], "note": "07 Molecules/3-chloro-2,2-dimethylbutane (unrearranged)"}]}, {"id": "ch07-cholesterol-biosynthesis-hydride-shift", "name": "Hydride shift in cholesterol biosynthesis (truncated model)", "mols": [{"sdf": "07 Molecules/sdf/df37492ed7.sdf", "svg": "07 Molecules/_svg/df37492ed7.svg", "name": "tertiary cation, truncated model of the ring-D steroid cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/tertiary cation, truncated model of the ring-D steroid cation"}, {"sdf": "07 Molecules/sdf/638f217f93.sdf", "svg": "07 Molecules/_svg/638f217f93.svg", "name": "bridged hydride-shift TS (truncated model)", "role": "transition state", "dashed": [[1, 6]], "note": "07 Molecules/bridged hydride-shift TS (truncated model)"}]}, {"id": "ch07-vinylcyclohexane-hbr-rearrangement", "name": "HBr addition to vinylcyclohexane with hydride shift (Problem 7-21)", "mols": [{"sdf": "07 Molecules/sdf/53df71a112.sdf", "svg": "07 Molecules/_svg/53df71a112.svg", "name": "vinylcyclohexane (ethenylcyclohexane)", "role": "reactant", "dashed": [], "note": "07 Molecules/vinylcyclohexane (ethenylcyclohexane)"}, {"sdf": "07 Molecules/sdf/a67736c3a1.sdf", "svg": "07 Molecules/_svg/a67736c3a1.svg", "name": "hydrogen bromide", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen bromide"}, {"sdf": "07 Molecules/sdf/fcd56de5d7.sdf", "svg": "07 Molecules/_svg/fcd56de5d7.svg", "name": "TS of protonation", "role": "transition state", "dashed": [[3, 4], [4, 5]], "note": "07 Molecules/TS of protonation (fcd5)"}, {"sdf": "07 Molecules/sdf/d1d81b1994.sdf", "svg": "07 Molecules/_svg/d1d81b1994.svg", "name": "1-cyclohexylethyl cation (2°)", "role": "intermediate", "dashed": [], "note": "07 Molecules/1-cyclohexylethyl cation (2°)"}, {"sdf": "07 Molecules/sdf/6d281c7745.sdf", "svg": "07 Molecules/_svg/6d281c7745.svg", "name": "1-ethylcyclohexyl cation (3°)", "role": "intermediate", "dashed": [], "note": "07 Molecules/1-ethylcyclohexyl cation (3°)"}, {"sdf": "07 Molecules/sdf/f503a07be3.sdf", "svg": "07 Molecules/_svg/f503a07be3.svg", "name": "1-bromo-1-ethylcyclohexane", "role": "product", "dashed": [], "note": "07 Molecules/1-bromo-1-ethylcyclohexane"}]}]})
```


## Steam cracking of butane to ethene (radical fragmentation)

<div class="mx-meta"><b>elimination (other)</b> · steam (diluent) · up to 900 °C, no catalyst · §7.1</div>
<div class="mx-eq">butane → 2 ethene + H₂ (via two ethyl radicals)</div>

At very high temperature the central C–C bond of butane breaks homolytically to give two ethyl radicals; each then loses a hydrogen atom to give ethene. The reaction is endothermic but driven by the large positive entropy change (TΔS° > ΔH°).

> [!why] Key points
> Book's simplified picture of a complex radical process.
> Entropy-driven: one molecule → several, and ΔG° = ΔH° − TΔS° becomes negative at ~900 °C.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch07-steam-cracking-butane"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Homolysis of the C2–C3 bond (initiation)
> ![[mech-ch07-steam-cracking-butane-s1-21eb7cf5ad.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the C2–C3 σ bond breaks evenly, one electron going to each carbon, giving two ethyl radicals.
>
> *3D:* [[07 Molecules/butane|butane]] · [[07 Molecules/ethyl radical|ethyl radical]]
>
>
> ### Step 2: Ethyl radical loses a hydrogen atom
> ![[mech-ch07-steam-cracking-butane-s2-51c1512c2a.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the unpaired electron on C2 pairs with one electron of the neighbouring C1–H bond to make the π bond; the other electron leaves with the hydrogen atom.
>
> *3D:* [[07 Molecules/ethyl radical|ethyl radical]] · [[07 Molecules/ethene|ethene]] · [[07 Molecules/hydrogen atom (combines to H2)|hydrogen atom (combines to H2)]]


## Electrophilic addition of HBr to 2-methylpropene

<div class="mx-meta"><b>electrophilic addition</b> · HBr · room temperature (e.g. in ether or ethanoic acid) · §7.7</div>
<div class="mx-eq">2-methylpropene + HBr → 2-bromo-2-methylpropane</div>

The nucleophilic π bond attacks H of HBr to give the tertiary carbocation (slow, rate-determining, endergonic step); bromide then bonds to the cation (fast). Markovnikov orientation because the 3° cation forms faster than the 1° one.

> [!why] Key points
> Two transition states and one intermediate; ΔG‡1 > ΔG‡2 so step 1 is rate-determining.
> The 1° cation (which would give 1-bromo-2-methylpropane) is not formed.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch07-hbr-addition-2-methylpropene"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Protonation of the alkene (rate-determining)
> ![[mech-ch07-hbr-addition-2-methylpropene-s1-52574dac62.svg]]
> > [!step] Electrons
> > The C=C π electrons attack the δ+ hydrogen of H–Br, making a new C–H bond to the CH2 carbon; the H–Br bonding pair moves onto Br, giving bromide and a tertiary carbocation with a vacant p orbital.
>
> *3D:* [[07 Molecules/2-methylpropene|2-methylpropene]] · [[07 Molecules/hydrogen bromide|hydrogen bromide]] · [[07 Molecules/TS of step 1|TS of protonation (cation-like, Hammond)]]
>
>
> ### Step 2: Bromide attacks the carbocation
> ![[mech-ch07-hbr-addition-2-methylpropene-s2-e622fd7310.svg]]
> > [!step] Electrons
> > A lone pair on Br⁻ forms the new C–Br bond to the planar, positively charged carbon (fast, exergonic).
>
> *3D:* [[07 Molecules/2-methylpropan-2-yl (tert-butyl) cation|2-methylpropan-2-yl (tert-butyl) cation, 3°]] · [[07 Molecules/bromide ion|bromide ion]] · [[07 Molecules/2-bromo-2-methylpropane|2-bromo-2-methylpropane]]


## Addition of HCl to 1-ethylcyclopentene (Worked Example 7.2)

<div class="mx-meta"><b>electrophilic addition</b> · HCl · room temperature, e.g. in ether · §7.8</div>
<div class="mx-eq">1-ethylcyclopentene + HCl → 1-chloro-1-ethylcyclopentane</div>

H adds to the ring carbon C2 (the alkene carbon with fewer alkyl groups) so that the tertiary cation forms at C1; chloride then bonds to C1 (Markovnikov).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch07-hcl-addition-1-ethylcyclopentene"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Protonation at C2 gives the 3° cation
> ![[mech-ch07-hcl-addition-1-ethylcyclopentene-s1-9b51f74a4e.svg]]
> > [!step] Electrons
> > The π electrons attack H of HCl and bond it to C2; the H–Cl electrons go to Cl, leaving a tertiary cation at C1.
>
> *3D:* [[07 Molecules/1-ethylcyclopentene|1-ethylcyclopentene]] · [[07 Molecules/hydrogen chloride (Brønsted–Lowry acid)|hydrogen chloride]] · [[07 Molecules/TS of protonation (e108)|TS of protonation]]
>
>
> ### Step 2: Chloride attacks the cation
> ![[mech-ch07-hcl-addition-1-ethylcyclopentene-s2-0786be0a4a.svg]]
> > [!step] Electrons
> > A lone pair on Cl⁻ forms the C–Cl bond to the cationic carbon.
>
> *3D:* [[07 Molecules/1-ethylcyclopentyl cation (3°)|1-ethylcyclopentyl cation (3°)]] · [[07 Molecules/1-chloro-1-ethylcyclopentane|1-chloro-1-ethylcyclopentane]]


## Addition of HI (from KI/H3PO4) to pent-1-ene

<div class="mx-meta"><b>electrophilic addition</b> · KI, H₃PO₄ · KI + H₃PO₄ generate HI in situ; warm · §7.7</div>
<div class="mx-eq">pent-1-ene + HI → 2-iodopentane</div>

Protonation of C1 gives the secondary pentan-2-yl cation rather than a primary one; iodide then attacks C2 (Markovnikov).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch07-hi-addition-pent-1-ene"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Protonation at C1
> ![[mech-ch07-hi-addition-pent-1-ene-s1-72196f2405.svg]]
> > [!step] Electrons
> > The π electrons bond the hydrogen of H–I to the terminal CH2; iodide leaves with the bonding pair, giving the 2° cation.
>
> *3D:* [[07 Molecules/pent-1-ene|pent-1-ene]] · [[07 Molecules/hydrogen iodide|hydrogen iodide]] · [[07 Molecules/TS of protonation (4101)|TS of protonation]]
>
>
> ### Step 2: Iodide attacks the secondary cation
> ![[mech-ch07-hi-addition-pent-1-ene-s2-9f391c9054.svg]]
> > [!step] Electrons
> > A lone pair of I⁻ forms the C–I bond at C2.
>
> *3D:* [[07 Molecules/pentan-2-yl cation (2°)|pentan-2-yl cation (2°)]] · [[07 Molecules/2-iodopentane|2-iodopentane]]


## Acid-catalysed hydration of 1-methylcyclohexene

<div class="mx-meta"><b>electrophilic addition</b> · H₂O, H₂SO₄ (catalyst) · dilute aqueous H₂SO₄, warm · §7.7</div>
<div class="mx-eq">1-methylcyclohexene + H₂O → 1-methylcyclohexan-1-ol</div>

H₃O⁺ protonates the alkene to give the tertiary cation; water (the nucleophile) attacks it and the oxonium ion loses H⁺ to water, regenerating the acid catalyst. Markovnikov product.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch07-acid-hydration-1-methylcyclohexene"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Protonation by H3O+ (rate-determining)
> ![[mech-ch07-acid-hydration-1-methylcyclohexene-s1-db9d85f098.svg]]
> > [!step] Electrons
> > The π electrons take a proton from the oxonium ion (bond to C2); the O–H electrons stay on oxygen, releasing water and leaving a 3° cation at C1.
>
> *3D:* [[07 Molecules/1-methylcyclohexene|1-methylcyclohexene]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (from H2SO4 + H2O)]] · [[07 Molecules/TS of protonation (01d6)|TS of protonation]]
>
>
> ### Step 2: Water attacks the carbocation
> ![[mech-ch07-acid-hydration-1-methylcyclohexene-s2-4d00c10039.svg]]
> > [!step] Electrons
> > A lone pair on the water oxygen forms a C–O bond to the cationic carbon, giving a protonated alcohol (alkyloxonium ion).
>
> *3D:* [[07 Molecules/1-methylcyclohexyl cation (3°)|1-methylcyclohexyl cation (3°)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 3: Deprotonation regenerates the acid
> ![[mech-ch07-acid-hydration-1-methylcyclohexene-s3-8c87b61103.svg]]
> > [!step] Electrons
> > A second water molecule removes a proton from the oxonium ion; the O–H bonding pair returns to oxygen, giving the neutral alcohol and H3O+.
>
> *3D:* [[07 Molecules/protonated 1-methylcyclohexan-1-ol|protonated 1-methylcyclohexan-1-ol]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/1-methylcyclohexan-1-ol|1-methylcyclohexan-1-ol]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (catalyst regenerated)]]


## HCl addition to 3-methylbut-1-ene with a 1,2-hydride shift

<div class="mx-meta"><b>electrophilic addition, rearrangement</b> · HCl · room temperature · §7.11</div>
<div class="mx-eq">3-methylbut-1-ene + HCl → 2-chloro-2-methylbutane (rearranged) + 2-chloro-3-methylbutane</div>

Protonation gives a secondary cation; a hydrogen on the neighbouring carbon moves with its bonding pair (hydride shift) to give the more stable tertiary cation, which is trapped by Cl⁻. Whitmore's evidence for carbocation intermediates.

> [!why] Key points
> Some of the 2° cation is trapped before it rearranges, so both products form.
> A single-step (concerted) addition could not explain the rearranged product.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch07-hcl-3-methylbut-1-ene-hydride-shift"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Protonation gives a 2° cation
> ![[mech-ch07-hcl-3-methylbut-1-ene-hydride-shift-s1-e753c28ec2.svg]]
> > [!step] Electrons
> > The π electrons bond H to the terminal CH2 (Markovnikov); chloride leaves with the H–Cl bonding pair, giving the 3-methylbutan-2-yl cation.
>
> *3D:* [[07 Molecules/3-methylbut-1-ene|3-methylbut-1-ene]] · [[07 Molecules/hydrogen chloride (Brønsted–Lowry acid)|hydrogen chloride]] · [[07 Molecules/TS of protonation (9442)|TS of protonation]]
>
>
> ### Step 2: 1,2-Hydride shift: 2° → 3° cation
> ![[mech-ch07-hcl-3-methylbut-1-ene-hydride-shift-s2-5cee6000f4.svg]]
> > [!step] Electrons
> > The C1–H bonding pair (H with its two electrons, :H⁻) migrates to the adjacent positive carbon C2; C1 is left positive, now a more stable tertiary cation.
>
> *3D:* [[07 Molecules/3-methylbutan-2-yl cation (2°)|3-methylbutan-2-yl cation (2°)]] · [[07 Molecules/bridged TS of the hydride shift|bridged TS of the hydride shift]]
>
>
> ### Step 3: Chloride traps the tertiary cation
> ![[mech-ch07-hcl-3-methylbut-1-ene-hydride-shift-s3-762e54bc45.svg]]
> > [!step] Electrons
> > A lone pair on Cl⁻ forms the C–Cl bond to the tertiary carbon, giving the rearranged product.
>
> *3D:* [[07 Molecules/2-methylbutan-2-yl cation (3°)|2-methylbutan-2-yl cation (3°)]] · [[07 Molecules/2-chloro-2-methylbutane (rearranged)|2-chloro-2-methylbutane (rearranged)]] · [[07 Molecules/2-chloro-3-methylbutane (unrearranged, Cl⁻ attacks the 2° cation)|2-chloro-3-methylbutane (unrearranged; Cl⁻ attacks the 2° cation)]]


## HCl addition to 3,3-dimethylbut-1-ene with a 1,2-methyl shift

<div class="mx-meta"><b>electrophilic addition, rearrangement</b> · HCl · room temperature · §7.11</div>
<div class="mx-eq">3,3-dimethylbut-1-ene + HCl → 2-chloro-2,3-dimethylbutane + 3-chloro-2,2-dimethylbutane (≈ 1 : 1)</div>

The secondary cation formed by protonation rearranges by migration of a methyl group with its bonding pair (alkyl shift) to give a tertiary cation.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch07-hcl-3-3-dimethylbut-1-ene-methyl-shift"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Protonation gives a 2° cation
> ![[mech-ch07-hcl-3-3-dimethylbut-1-ene-methyl-shift-s1-7f8c0afe73.svg]]
> > [!step] Electrons
> > π electrons attack H–Cl; H bonds to the CH2 end and a 2° cation forms next to the quaternary carbon.
>
> *3D:* [[07 Molecules/3,3-dimethylbut-1-ene|3,3-dimethylbut-1-ene]] · [[07 Molecules/hydrogen chloride (Brønsted–Lowry acid)|hydrogen chloride]] · [[07 Molecules/TS of protonation (533c)|TS of protonation]]
>
>
> ### Step 2: 1,2-Methyl shift: 2° → 3° cation
> ![[mech-ch07-hcl-3-3-dimethylbut-1-ene-methyl-shift-s2-7fdc21db79.svg]]
> > [!step] Electrons
> > A methyl group moves with its C–C bonding pair (:CH3⁻) from C1 to the adjacent cationic C2, leaving a tertiary cation at C1.
>
> *3D:* [[07 Molecules/3,3-dimethylbutan-2-yl cation (2°)|3,3-dimethylbutan-2-yl cation (2°)]] · [[07 Molecules/bridged TS of the methyl shift|bridged TS of the methyl shift]]
>
>
> ### Step 3: Chloride traps the 3° cation
> ![[mech-ch07-hcl-3-3-dimethylbut-1-ene-methyl-shift-s3-0ac8d8d01d.svg]]
> > [!step] Electrons
> > Cl⁻ donates a lone pair to the tertiary carbon.
>
> *3D:* [[07 Molecules/2,3-dimethylbutan-2-yl cation (3°)|2,3-dimethylbutan-2-yl cation (3°)]] · [[07 Molecules/2-chloro-2,3-dimethylbutane (rearranged)|2-chloro-2,3-dimethylbutane (rearranged)]] · [[07 Molecules/3-chloro-2,2-dimethylbutane (unrearranged)|3-chloro-2,2-dimethylbutane (unrearranged)]]


## Hydride shift in cholesterol biosynthesis (truncated model)

<div class="mx-meta"><b>rearrangement, biological / enzymatic</b> · enzyme-bound carbocation (oxidosqualene cyclase pathway) · enzyme active site, ~37 °C · §7.11</div>
<div class="mx-eq">tertiary carbocation → isomeric tertiary carbocation</div>

During steroid biosynthesis a ring-D tertiary cation is converted into an isomeric tertiary cation by a 1,2-hydride shift from the neighbouring ring-fusion carbon. Only the circled region of the large molecule changes, so a small cyclopentyl model is used.

> [!why] Key points
> Here both cations are tertiary, so the shift is driven by what the enzyme does next rather than by a big stability gain.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch07-cholesterol-biosynthesis-hydride-shift"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: 1,2-Hydride shift between neighbouring ring carbons
> ![[mech-ch07-cholesterol-biosynthesis-hydride-shift-s1-5158433819.svg]]
> > [!step] Electrons
> > The C2–H bonding pair carries the hydrogen (as :H⁻) to the adjacent cationic carbon C1; C2 becomes the new tertiary cationic centre.
>
> *3D:* [[07 Molecules/tertiary cation, truncated model of the ring-D steroid cation|tertiary cation, truncated model of the ring-D steroid cation]] · [[07 Molecules/bridged hydride-shift TS (truncated model)|bridged hydride-shift TS (truncated model)]]


## HBr addition to vinylcyclohexane with hydride shift (Problem 7-21)

<div class="mx-meta"><b>electrophilic addition, rearrangement</b> · HBr · room temperature · §7.11</div>
<div class="mx-eq">vinylcyclohexane + HBr → 1-bromo-1-ethylcyclohexane</div>

Markovnikov protonation gives a secondary cation next to the ring; a hydride shift from the ring CH gives the tertiary 1-ethylcyclohexyl cation, which is trapped by bromide.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch07-vinylcyclohexane-hbr-rearrangement"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Protonation gives a 2° cation
> ![[mech-ch07-vinylcyclohexane-hbr-rearrangement-s1-6c47c132a1.svg]]
> > [!step] Electrons
> > The π bond attacks H of HBr; H bonds to the terminal CH2 and a secondary cation forms on the carbon attached to the ring.
>
> *3D:* [[07 Molecules/vinylcyclohexane (ethenylcyclohexane)|vinylcyclohexane (ethenylcyclohexane)]] · [[07 Molecules/hydrogen bromide|hydrogen bromide]] · [[07 Molecules/TS of protonation (fcd5)|TS of protonation]]
>
>
> ### Step 2: Hydride shift from the ring carbon
> ![[mech-ch07-vinylcyclohexane-hbr-rearrangement-s2-f7cca393ab.svg]]
> > [!step] Electrons
> > The ring C–H bonding pair moves the hydrogen to the cationic carbon; the ring carbon becomes a tertiary cation.
>
> *3D:* [[07 Molecules/1-cyclohexylethyl cation (2°)|1-cyclohexylethyl cation (2°)]]
>
>
> ### Step 3: Bromide traps the 3° cation
> ![[mech-ch07-vinylcyclohexane-hbr-rearrangement-s3-df06fff631.svg]]
> > [!step] Electrons
> > A lone pair on Br⁻ forms the C–Br bond at the tertiary ring carbon.
>
> *3D:* [[07 Molecules/1-ethylcyclohexyl cation (3°)|1-ethylcyclohexyl cation (3°)]] · [[07 Molecules/1-bromo-1-ethylcyclohexane|1-bromo-1-ethylcyclohexane]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
