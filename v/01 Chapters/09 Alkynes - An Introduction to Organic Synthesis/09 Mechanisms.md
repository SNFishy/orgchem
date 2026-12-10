---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 9
page: "mechanisms"
mechanisms: 8
tags: ["oc/ch09", "oc/mechanisms", "mech/acid-base", "mech/addition-other", "mech/e2", "mech/electrophilic-addition", "mech/oxidation", "mech/reduction", "mech/sn2", "mech/tautomerism"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 9"]]})
```

> [!tabs]
> [[09 Source Notes|Source]] [[09 Simple Notes|Simple]] **Mechanisms** [[09 Flashcards|Flashcards]] [[09 Practice Questions|Questions]] [[09 Exam Paper|Paper]] [[09 Definitions|Defs]] [[09 Equations|Eqns]] [[08 Mechanisms|◀ 8]] [[10 Mechanisms|10 ▶]]

# 9 · Mechanisms

> [!lede]
> Every mechanism in chapter 9, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 9, strip: true})
```

> [!hero] 8 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (8)
> - [[#Twofold E2 elimination of a vicinal dibromide to an alkyne|Twofold E2 elimination of a vicinal dibromide to an alkyne]]
> - [[#Electrophilic addition of HBr to propyne (vinylic carbocation)|Electrophilic addition of HBr to propyne (vinylic carbocation)]]
> - [[#Electrophilic addition of Br2 to but-2-yne (anti addition)|Electrophilic addition of Br2 to but-2-yne (anti addition)]]
> - [[#Mercury(II)-catalysed hydration of propyne to propanone|Mercury(II)-catalysed hydration of propyne to propanone]]
> - [[#Hydroboration–oxidation of but-1-yne to butanal|Hydroboration–oxidation of but-1-yne to butanal]]
> - [[#Dissolving-metal (Li/NH3) reduction of but-2-yne to (E)-but-2-ene|Dissolving-metal (Li/NH3) reduction of but-2-yne to (E)-but-2-ene]]
> - [[#Deprotonation of a terminal alkyne by amide ion|Deprotonation of a terminal alkyne by amide ion]]
> - [[#Alkylation of an acetylide anion with bromomethane (SN2)|Alkylation of an acetylide anion with bromomethane (SN2)]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch09-double-dehydrohalogenation", "name": "Twofold E2 elimination of a vicinal dibromide to an alkyne", "mols": [{"sdf": "07 Molecules/sdf/89dbf2a5d5.sdf", "svg": "07 Molecules/_svg/89dbf2a5d5.svg", "name": "1,2-dibromo-1,2-diphenylethane", "role": "reactant", "dashed": [], "note": "07 Molecules/1,2-dibromo-1,2-diphenylethane"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion (from KOH)", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/b837ac8d11.sdf", "svg": "07 Molecules/_svg/b837ac8d11.svg", "name": "E2 transition state (first elimination)", "role": "transition state", "dashed": [[10, 9], [8, 9], [6, 7]], "note": "07 Molecules/E2 transition state (first elimination)"}, {"sdf": "07 Molecules/sdf/279fe3d72a.sdf", "svg": "07 Molecules/_svg/279fe3d72a.svg", "name": "1-bromo-1,2-diphenylethene (vinylic bromide)", "role": "intermediate", "dashed": [], "note": "07 Molecules/1-bromo-1,2-diphenylethene (vinylic bromide)"}, {"sdf": "07 Molecules/sdf/014f8519af.sdf", "svg": "07 Molecules/_svg/014f8519af.svg", "name": "diphenylethyne (diphenylacetylene)", "role": "product", "dashed": [], "note": "07 Molecules/diphenylethyne (diphenylacetylene)"}]}, {"id": "ch09-hbr-addition-alkyne", "name": "Electrophilic addition of HBr to propyne (vinylic carbocation)", "mols": [{"sdf": "07 Molecules/sdf/8d98ec5178.sdf", "svg": "07 Molecules/_svg/8d98ec5178.svg", "name": "propyne", "role": "reactant", "dashed": [], "note": "07 Molecules/propyne"}, {"sdf": "07 Molecules/sdf/a67736c3a1.sdf", "svg": "07 Molecules/_svg/a67736c3a1.svg", "name": "hydrogen bromide", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen bromide"}, {"sdf": "07 Molecules/sdf/bdf4744f8c.sdf", "svg": "07 Molecules/_svg/bdf4744f8c.svg", "name": "TS of protonation", "role": "transition state", "dashed": [[2, 3], [3, 4]], "note": "07 Molecules/TS of protonation (bdf4)"}, {"sdf": "07 Molecules/sdf/26ab5d4b64.sdf", "svg": "07 Molecules/_svg/26ab5d4b64.svg", "name": "prop-1-en-2-yl cation (secondary vinylic carbocation)", "role": "intermediate", "dashed": [], "note": "07 Molecules/prop-1-en-2-yl cation (secondary vinylic carbocation)"}, {"sdf": "07 Molecules/sdf/6bfecfb07e.sdf", "svg": "07 Molecules/_svg/6bfecfb07e.svg", "name": "2-bromopropene", "role": "reactant", "dashed": [], "note": "07 Molecules/2-bromopropene"}, {"sdf": "07 Molecules/sdf/c15d65037e.sdf", "svg": "07 Molecules/_svg/c15d65037e.svg", "name": "2-bromopropan-2-yl cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-bromopropan-2-yl cation"}, {"sdf": "07 Molecules/sdf/f0697f1de9.sdf", "svg": "07 Molecules/_svg/f0697f1de9.svg", "name": "2,2-dibromopropane", "role": "product", "dashed": [], "note": "07 Molecules/2,2-dibromopropane"}]}, {"id": "ch09-br2-addition-alkyne", "name": "Electrophilic addition of Br2 to but-2-yne (anti addition)", "mols": [{"sdf": "07 Molecules/sdf/38fc1bbb31.sdf", "svg": "07 Molecules/_svg/38fc1bbb31.svg", "name": "but-2-yne", "role": "reactant", "dashed": [], "note": "07 Molecules/but-2-yne"}, {"sdf": "07 Molecules/sdf/3b7add12ce.sdf", "svg": "07 Molecules/_svg/3b7add12ce.svg", "name": "bromine", "role": "reagent", "dashed": [], "note": "07 Molecules/bromine"}, {"sdf": "07 Molecules/sdf/c42b303959.sdf", "svg": "07 Molecules/_svg/c42b303959.svg", "name": "bridged bromirenium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/bridged bromirenium ion"}, {"sdf": "07 Molecules/sdf/7c2082008f.sdf", "svg": "07 Molecules/_svg/7c2082008f.svg", "name": "(E)-2,3-dibromobut-2-ene", "role": "product", "dashed": [], "note": "07 Molecules/(E)-2,3-dibromobut-2-ene"}]}, {"id": "ch09-hg-hydration", "name": "Mercury(II)-catalysed hydration of propyne to propanone", "mols": [{"sdf": "07 Molecules/sdf/8d98ec5178.sdf", "svg": "07 Molecules/_svg/8d98ec5178.svg", "name": "propyne", "role": "reactant", "dashed": [], "note": "07 Molecules/propyne"}, {"sdf": "07 Molecules/sdf/a61b0c0c7e.sdf", "svg": "07 Molecules/_svg/a61b0c0c7e.svg", "name": "mercury(II) ion (from HgSO4)", "role": "catalyst", "dashed": [], "note": "07 Molecules/mercury(II) ion (from HgSO4)"}, {"sdf": "07 Molecules/sdf/405b8cf809.sdf", "svg": "07 Molecules/_svg/405b8cf809.svg", "name": "mercury-containing vinylic carbocation", "role": "intermediate", "dashed": [], "note": "07 Molecules/mercury-containing vinylic carbocation"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/c9285ca1d6.sdf", "svg": "07 Molecules/_svg/c9285ca1d6.svg", "name": "protonated organomercury enol", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated organomercury enol"}, {"sdf": "07 Molecules/sdf/961f94547c.sdf", "svg": "07 Molecules/_svg/961f94547c.svg", "name": "organomercury enol", "role": "intermediate", "dashed": [], "note": "07 Molecules/organomercury enol"}, {"sdf": "07 Molecules/sdf/94fad0aa80.sdf", "svg": "07 Molecules/_svg/94fad0aa80.svg", "name": "mercurated oxocarbenium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/mercurated oxocarbenium ion"}, {"sdf": "07 Molecules/sdf/67ad3f0b3b.sdf", "svg": "07 Molecules/_svg/67ad3f0b3b.svg", "name": "prop-1-en-2-ol (enol)", "role": "intermediate", "dashed": [], "note": "07 Molecules/prop-1-en-2-ol (enol)"}, {"sdf": "07 Molecules/sdf/03ce864a16.sdf", "svg": "07 Molecules/_svg/03ce864a16.svg", "name": "protonated propanone", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated propanone"}, {"sdf": "07 Molecules/sdf/a2fe2176ee.sdf", "svg": "07 Molecules/_svg/a2fe2176ee.svg", "name": "propanone (acetone)", "role": "product", "dashed": [], "note": "07 Molecules/propanone (acetone)"}]}, {"id": "ch09-hydroboration-alkyne", "name": "Hydroboration–oxidation of but-1-yne to butanal", "mols": [{"sdf": "07 Molecules/sdf/7733c4821a.sdf", "svg": "07 Molecules/_svg/7733c4821a.svg", "name": "but-1-yne", "role": "reactant", "dashed": [], "note": "07 Molecules/but-1-yne"}, {"sdf": "07 Molecules/sdf/56fe211632.sdf", "svg": "07 Molecules/_svg/56fe211632.svg", "name": "dialkylborane R2BH (truncated model of disiamylborane)", "role": "reagent", "dashed": [], "note": "07 Molecules/dialkylborane R2BH (truncated model of disiamylborane)"}, {"sdf": "07 Molecules/sdf/f8b172ca87.sdf", "svg": "07 Molecules/_svg/f8b172ca87.svg", "name": "four-centre hydroboration TS", "role": "transition state", "dashed": [[3, 4], [2, 7], [4, 7]], "note": "07 Molecules/four-centre hydroboration TS (f8b1)"}, {"sdf": "07 Molecules/sdf/fbb93165a9.sdf", "svg": "07 Molecules/_svg/fbb93165a9.svg", "name": "vinylic borane (truncated model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/vinylic borane (truncated model)"}, {"sdf": "07 Molecules/sdf/acc8e90270.sdf", "svg": "07 Molecules/_svg/acc8e90270.svg", "name": "hydroperoxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroperoxide ion"}, {"sdf": "07 Molecules/sdf/cdd627ee2e.sdf", "svg": "07 Molecules/_svg/cdd627ee2e.svg", "name": "borate–peroxide adduct (truncated model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/borate–peroxide adduct (truncated model)"}, {"sdf": "07 Molecules/sdf/e12d30a639.sdf", "svg": "07 Molecules/_svg/e12d30a639.svg", "name": "vinylic borate ester (truncated model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/vinylic borate ester (truncated model)"}, {"sdf": "07 Molecules/sdf/71a12edb10.sdf", "svg": "07 Molecules/_svg/71a12edb10.svg", "name": "enolate of butanal", "role": "intermediate", "dashed": [], "note": "07 Molecules/enolate of butanal"}, {"sdf": "07 Molecules/sdf/8952c0b61f.sdf", "svg": "07 Molecules/_svg/8952c0b61f.svg", "name": "butanal", "role": "product", "dashed": [], "note": "07 Molecules/butanal"}]}, {"id": "ch09-li-nh3-reduction", "name": "Dissolving-metal (Li/NH3) reduction of but-2-yne to (E)-but-2-ene", "mols": [{"sdf": "07 Molecules/sdf/38fc1bbb31.sdf", "svg": "07 Molecules/_svg/38fc1bbb31.svg", "name": "but-2-yne", "role": "reactant", "dashed": [], "note": "07 Molecules/but-2-yne"}, {"sdf": "07 Molecules/sdf/d4f6a243cd.sdf", "svg": "07 Molecules/_svg/d4f6a243cd.svg", "name": "lithium atom", "role": "reagent", "dashed": [], "note": "07 Molecules/lithium atom"}, {"sdf": "07 Molecules/sdf/60e09b83eb.sdf", "svg": "07 Molecules/_svg/60e09b83eb.svg", "name": "anion radical", "role": "intermediate", "dashed": [], "note": "07 Molecules/anion radical"}, {"sdf": "07 Molecules/sdf/b51a60734d.sdf", "svg": "07 Molecules/_svg/b51a60734d.svg", "name": "ammonia (solvent)", "role": "reagent", "dashed": [], "note": "07 Molecules/ammonia (base)"}, {"sdf": "07 Molecules/sdf/a3bc637ac9.sdf", "svg": "07 Molecules/_svg/a3bc637ac9.svg", "name": "but-2-en-2-yl radical (vinylic radical)", "role": "intermediate", "dashed": [], "note": "07 Molecules/but-2-en-2-yl radical (vinylic radical)"}, {"sdf": "07 Molecules/sdf/df2ab5de49.sdf", "svg": "07 Molecules/_svg/df2ab5de49.svg", "name": "trans vinylic anion", "role": "intermediate", "dashed": [], "note": "07 Molecules/trans vinylic anion"}, {"sdf": "07 Molecules/sdf/ce8f5b20a3.sdf", "svg": "07 Molecules/_svg/ce8f5b20a3.svg", "name": "(E)-but-2-ene (trans)", "role": "product", "dashed": [], "note": "07 Molecules/(E)-but-2-ene (trans)"}]}, {"id": "ch09-acetylide-formation", "name": "Deprotonation of a terminal alkyne by amide ion", "mols": [{"sdf": "07 Molecules/sdf/8d98ec5178.sdf", "svg": "07 Molecules/_svg/8d98ec5178.svg", "name": "propyne", "role": "reactant", "dashed": [], "note": "07 Molecules/propyne"}, {"sdf": "07 Molecules/sdf/e5afc2c09e.sdf", "svg": "07 Molecules/_svg/e5afc2c09e.svg", "name": "amide ion (from NaNH2)", "role": "reagent", "dashed": [], "note": "07 Molecules/amide ion"}, {"sdf": "07 Molecules/sdf/41d4ad5f36.sdf", "svg": "07 Molecules/_svg/41d4ad5f36.svg", "name": "propynide (an acetylide anion)", "role": "product", "dashed": [], "note": "07 Molecules/propynide (an acetylide anion)"}, {"sdf": "07 Molecules/sdf/b51a60734d.sdf", "svg": "07 Molecules/_svg/b51a60734d.svg", "name": "ammonia", "role": "product", "dashed": [], "note": "07 Molecules/ammonia (base)"}]}, {"id": "ch09-acetylide-alkylation", "name": "Alkylation of an acetylide anion with bromomethane (SN2)", "mols": [{"sdf": "07 Molecules/sdf/e1eb6d0b8b.sdf", "svg": "07 Molecules/_svg/e1eb6d0b8b.svg", "name": "ethynide (acetylide) anion", "role": "reactant", "dashed": [], "note": "07 Molecules/ethynide (acetylide) anion"}, {"sdf": "07 Molecules/sdf/a5afdd832c.sdf", "svg": "07 Molecules/_svg/a5afdd832c.svg", "name": "bromomethane", "role": "reagent", "dashed": [], "note": "07 Molecules/bromomethane"}, {"sdf": "07 Molecules/sdf/a2457c4020.sdf", "svg": "07 Molecules/_svg/a2457c4020.svg", "name": "SN2 transition state", "role": "transition state", "dashed": [[1, 2], [2, 3]], "note": "07 Molecules/SN2 transition state (a245)"}, {"sdf": "07 Molecules/sdf/8d98ec5178.sdf", "svg": "07 Molecules/_svg/8d98ec5178.svg", "name": "propyne", "role": "product", "dashed": [], "note": "07 Molecules/propyne"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "product", "dashed": [], "note": "07 Molecules/bromide ion"}]}]})
```


## Twofold E2 elimination of a vicinal dibromide to an alkyne

<div class="mx-meta"><b>E2</b> · KOH (2 equiv) in ethanol, or NaNH₂ in NH₃(l) · excess strong base, heat (KOH/ethanol) or NaNH₂ in liquid ammonia · §9.2</div>
<div class="mx-eq">1,2-dibromo-1,2-diphenylethane + 2 KOH → diphenylethyne (diphenylacetylene) + 2 H₂O + 2 KBr</div>

Two successive E2 eliminations of HBr. The first gives a vinylic bromide; a second, slower elimination from the vinylic bromide gives the triple bond. The book defers the full E2 discussion to Chapter 11.

> [!why] Key points
> Vinylic halides themselves give alkynes with strong base (e.g. (Z)-3-chloro-2-buten-1-ol + 2 NaNH₂ → but-2-yn-1-ol).
> With a terminal alkyne product and NaNH₂, a third equivalent of base is consumed deprotonating the alkyne; H₃O⁺ work-up returns the neutral alkyne.
> The dihalide is made by adding Br₂ or Cl₂ to an alkene, so alkene → alkyne in two operations.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch09-double-dehydrohalogenation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: First E2: loss of HBr gives a vinylic bromide
> ![[mech-ch09-double-dehydrohalogenation-s1-b2d45852a3.svg]]
> > [!step] Electrons
> > Hydroxide removes the H on C2 while the C2–H bonding pair forms the new C=C π bond and bromide leaves from C1, all in one concerted step (anti-periplanar H and Br).
>
> *3D:* [[07 Molecules/1,2-dibromo-1,2-diphenylethane|1,2-dibromo-1,2-diphenylethane]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion (from KOH)]] · [[07 Molecules/E2 transition state (first elimination)|E2 transition state (first elimination)]]
>
>
> ### Step 2: Second E2 from the vinylic bromide gives the alkyne
> ![[mech-ch09-double-dehydrohalogenation-s2-209a556a98.svg]]
> > [!step] Electrons
> > A second hydroxide removes the vinylic H; its bonding pair becomes the second π bond as Br⁻ leaves, giving the C≡C triple bond.
>
> *3D:* [[07 Molecules/1-bromo-1,2-diphenylethene (vinylic bromide)|1-bromo-1,2-diphenylethene (vinylic bromide)]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]] · [[07 Molecules/diphenylethyne (diphenylacetylene)|diphenylethyne (diphenylacetylene)]]


## Electrophilic addition of HBr to propyne (vinylic carbocation)

<div class="mx-meta"><b>electrophilic addition</b> · HBr (1 or 2 equiv) · ethanoic acid solvent, room temperature · §9.3</div>
<div class="mx-eq">propyne + HBr → 2-bromopropene; + second HBr → 2,2-dibromopropane</div>

Protonation of the triple bond gives the more stable (secondary) vinylic carbocation, so Br ends up on the more substituted carbon (Markovnikov). A second HBr adds the same way; the cation is now stabilised by the lone pair on the Br already present, giving a geminal dibromide.

> [!why] Key points
> A secondary vinylic cation forms about as easily as a primary alkyl cation; a primary vinylic cation essentially never forms, so H always goes to the terminal ≡CH.
> The vinylic cation has an sp-hybridised positive carbon with an empty p orbital perpendicular to the π bond.
> Many alkyne additions actually occur by more complex pathways; trans addition of H and X is usual but not universal.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch09-hbr-addition-alkyne"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Protonation of the triple bond (rate-determining)
> ![[mech-ch09-hbr-addition-alkyne-s1-e021462963.svg]]
> > [!step] Electrons
> > One π bond of the alkyne attacks the H of HBr; the H–Br bonding pair moves onto Br. H adds to the terminal carbon so the positive charge sits on the secondary (more substituted) sp-hybridised vinylic carbon.
>
> *3D:* [[07 Molecules/propyne|propyne]] · [[07 Molecules/hydrogen bromide|hydrogen bromide]] · [[07 Molecules/TS of protonation (bdf4)|TS of protonation]]
>
>
> ### Step 2: Bromide attacks the vinylic carbocation
> ![[mech-ch09-hbr-addition-alkyne-s2-845a1a1be4.svg]]
> > [!step] Electrons
> > A lone pair on Br⁻ forms the new C–Br bond to the positive carbon, giving the vinylic bromide 2-bromopropene.
>
> *3D:* [[07 Molecules/prop-1-en-2-yl cation (secondary vinylic carbocation)|prop-1-en-2-yl cation (secondary vinylic carbocation)]]
>
>
> ### Step 3: Second HBr protonates the vinylic bromide
> ![[mech-ch09-hbr-addition-alkyne-s3-6f562fb3f0.svg]]
> > [!step] Electrons
> > The C=C π bond attacks H; H goes to CH2 so that the carbocation forms on the carbon already carrying Br, where a Br lone pair can delocalise into the empty p orbital (bromonium-type resonance).
>
> *3D:* [[07 Molecules/2-bromopropene|2-bromopropene]] · [[07 Molecules/hydrogen bromide|hydrogen bromide]]
>
>
> ### Step 4: Bromide adds to give the geminal dibromide
> ![[mech-ch09-hbr-addition-alkyne-s4-47a64377d1.svg]]
> > [!step] Electrons
> > Bromide's lone pair bonds to the cationic carbon, giving 2,2-dibromopropane.
>
> *3D:* [[07 Molecules/2-bromopropan-2-yl cation|2-bromopropan-2-yl cation]] · [[07 Molecules/2,2-dibromopropane|2,2-dibromopropane]]


## Electrophilic addition of Br2 to but-2-yne (anti addition)

<div class="mx-meta"><b>electrophilic addition</b> · Br₂ (1 equiv; 2 equiv gives the tetrabromide) · CH₂Cl₂, room temperature, dark · §9.3</div>
<div class="mx-eq">but-2-yne + Br₂ → (E)-2,3-dibromobut-2-ene</div>

By analogy with alkenes, the π bond attacks Br₂ (induced dipole) to give a bridged bromonium-type ion; bromide then opens it from the opposite face, giving trans (E) addition. A second Br₂ gives 2,2,3,3-tetrabromobutane.

> [!why] Key points
> The book states only that Br₂ and Cl₂ add with trans stereochemistry and a second equivalent gives a tetrahalide (e.g. but-1-yne → (E)-1,2-dibromobut-1-ene → 1,1,2,2-tetrabromobutane).
> The bridged three-membered ring containing a C=C is strained; an open (vinylic) cation is a competing description, especially when a phenyl group can stabilise it.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch09-br2-addition-alkyne"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: π bond attacks Br2: bridged bromonium ion
> ![[mech-ch09-br2-addition-alkyne-s1-9d958d3aac.svg]]
> > [!step] Electrons
> > The electron-rich triple bond polarises Br2 (Brδ+–Brδ−). π electrons attack the nearer Br and the Br–Br bonding pair leaves as Br⁻; a lone pair on the attached Br bridges both carbons, giving a cyclic bromirenium ion.
>
> *3D:* [[07 Molecules/but-2-yne|but-2-yne]] · [[07 Molecules/bromine|bromine]]
>
>
> ### Step 2: Bromide opens the bridged ion from the back face
> ![[mech-ch09-br2-addition-alkyne-s2-4176badac2.svg]]
> > [!step] Electrons
> > Br⁻ attacks one carbon on the side opposite the bridging Br; the C–Br⁺ bond breaks, so the two Br atoms end up trans (anti addition).
>
> *3D:* [[07 Molecules/bridged bromirenium ion|bridged bromirenium ion]] · [[07 Molecules/(E)-2,3-dibromobut-2-ene|(E)-2,3-dibromobut-2-ene]]


## Mercury(II)-catalysed hydration of propyne to propanone

<div class="mx-meta"><b>electrophilic addition, tautomerism</b> · H₂O, H₂SO₄, HgSO₄ (catalyst) · aqueous sulfuric acid with mercury(II) sulfate, warm · §9.4</div>
<div class="mx-eq">propyne + H₂O → propanone (acetone), via prop-1-en-2-ol (enol)</div>

Hg²⁺ acts as the electrophile (Lewis acid). Markovnikov attack of water on the vinylic cation, loss of H⁺ and replacement of Hg by H give an enol, which tautomerises to the methyl ketone. Analogous to oxymercuration but no NaBH₄ is needed.

> [!why] Key points
> Terminal alkynes give methyl ketones only; unsymmetrical internal alkynes give mixtures of two ketones.
> The keto–enol equilibrium lies almost entirely on the keto side, so enols are rarely isolated.
> The acid alone replaces Hg by H; unlike alkene oxymercuration, no NaBH₄ step is needed.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch09-hg-hydration"})
```

> [!steps]- Curly arrows · 7 steps
> ### Step 1: Alkyne attacks Hg2+ (Markovnikov)
> ![[mech-ch09-hg-hydration-s1-b34fe8c9ca.svg]]
> > [!step] Electrons
> > A π-electron pair forms a C–Hg bond to the terminal carbon, leaving a secondary mercury-containing vinylic carbocation (sulfate counter-ion not shown).
>
> *3D:* [[07 Molecules/propyne|propyne]] · [[07 Molecules/mercury(II) ion (from HgSO4)|mercury(II) ion (from HgSO4)]]
>
>
> ### Step 2: Water attacks the vinylic cation
> ![[mech-ch09-hg-hydration-s2-ce592db50c.svg]]
> > [!step] Electrons
> > A lone pair on water's O forms a C–O bond to the positive (more substituted) carbon, giving a protonated mercury-containing enol.
>
> *3D:* [[07 Molecules/mercury-containing vinylic carbocation|mercury-containing vinylic carbocation]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 3: Water removes H+ from the oxonium ion
> ![[mech-ch09-hg-hydration-s3-1a44601fa6.svg]]
> > [!step] Electrons
> > A second water molecule takes the proton; the O–H bonding pair returns to O, giving the neutral organomercury enol and H3O⁺.
>
> *3D:* [[07 Molecules/protonated organomercury enol|protonated organomercury enol]]
>
>
> ### Step 4: Protonation at the C–Hg carbon
> ![[mech-ch09-hg-hydration-s4-66728b222e.svg]]
> > [!step] Electrons
> > The O lone pair pushes into the C=C, whose π electrons take H⁺ from H3O⁺ on the mercury-bearing carbon, giving a protonated carbonyl (oxocarbenium ion).
>
> *3D:* [[07 Molecules/organomercury enol|organomercury enol]]
>
>
> ### Step 5: Loss of Hg2+ gives the neutral enol
> ![[mech-ch09-hg-hydration-s5-4db3de3966.svg]]
> > [!step] Electrons
> > The C–Hg bonding pair forms a new C=C π bond and the C=O π electrons move back onto O; Hg²⁺ is released (catalyst regenerated), giving the enol prop-1-en-2-ol.
>
> *3D:* [[07 Molecules/mercurated oxocarbenium ion|mercurated oxocarbenium ion]]
>
>
> ### Step 6: Tautomerism (i): protonation of the enol on carbon
> ![[mech-ch09-hg-hydration-s6-0f513ca335.svg]]
> > [!step] Electrons
> > The enol C=C (pushed by the O lone pair) takes H⁺ from H3O⁺ at the CH2 carbon, giving the resonance-stabilised protonated ketone.
>
> *3D:* [[07 Molecules/prop-1-en-2-ol (enol)|prop-1-en-2-ol (enol)]]
>
>
> ### Step 7: Tautomerism (ii): loss of H+ from oxygen
> ![[mech-ch09-hg-hydration-s7-f51190894e.svg]]
> > [!step] Electrons
> > Water removes the O–H proton; the electrons return to O, giving propanone and regenerating H3O⁺. Overall a hydrogen has moved from O to C (keto–enol tautomerism).
>
> *3D:* [[07 Molecules/protonated propanone|protonated propanone]] · [[07 Molecules/propanone (acetone)|propanone (acetone)]]


## Hydroboration–oxidation of but-1-yne to butanal

<div class="mx-meta"><b>addition (other), oxidation, tautomerism</b> · disiamylborane (R₂BH) in THF, H₂O₂, NaOH(aq) · 1. R₂BH, THF; 2. H₂O₂, NaOH, H₂O · §9.4</div>
<div class="mx-eq">but-1-yne → butanal (non-Markovnikov hydration via an enol)</div>

Concerted syn addition of B–H puts boron on the less hindered terminal carbon. Oxidation replaces C–B by C–OH with retention, giving an enol that tautomerises to the aldehyde. A bulky dialkylborane stops a second hydroboration.

> [!why] Key points
> Internal alkynes (e.g. hex-3-yne) give ketones with BH₃ itself. Terminal alkynes need a bulky R₂BH (disiamylborane) because BH₃ adds twice.
> Complementary to HgSO₄ hydration: terminal alkyne → methyl ketone (Hg²⁺) or aldehyde (hydroboration).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch09-hydroboration-alkyne"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: Concerted syn addition of B–H
> ![[mech-ch09-hydroboration-alkyne-s1-3fe131201a.svg]]
> > [!step] Electrons
> > The π electrons attack the empty p orbital of boron at the terminal carbon while H transfers (as hydride) to the inner carbon through a four-centre transition state; B and H add to the same face (syn). Dimethylborane is a truncated model for bulky disiamylborane.
>
> *3D:* [[07 Molecules/but-1-yne|but-1-yne]] · [[07 Molecules/dialkylborane R2BH (truncated model of disiamylborane)|dialkylborane R2BH (truncated model of disiamylborane)]] · [[07 Molecules/four-centre hydroboration TS (f8b1)|four-centre hydroboration TS]]
>
>
> ### Step 2: Hydroperoxide ion adds to boron
> ![[mech-ch09-hydroboration-alkyne-s2-8b3bc04ee6.svg]]
> > [!step] Electrons
> > HOO⁻ (from H2O2 + NaOH) uses a lone pair to bond to the electron-deficient boron, giving a tetrahedral borate.
>
> *3D:* [[07 Molecules/vinylic borane (truncated model)|vinylic borane (truncated model)]] · [[07 Molecules/hydroperoxide ion|hydroperoxide ion]]
>
>
> ### Step 3: Vinyl group migrates from B to O
> ![[mech-ch09-hydroboration-alkyne-s3-f21de987d9.svg]]
> > [!step] Electrons
> > The C–B bonding pair shifts so the vinyl carbon bonds to O as hydroxide leaves (O–O bond breaks). The configuration is retained; hydrolysis of the O–B bond then frees the enol.
>
> *3D:* [[07 Molecules/borate–peroxide adduct (truncated model)|borate–peroxide adduct (truncated model)]]
>
>
> ### Step 4: Hydrolysis of the borate ester releases the enol
> ![[mech-ch09-hydroboration-alkyne-s4-a5f144c3ba.svg]]
> > [!step] Electrons
> > Hydroxide attacks boron and the B–O bond breaks, releasing the enolate of butanal (protonated by water to the enol but-1-en-1-ol).
>
> *3D:* [[07 Molecules/vinylic borate ester (truncated model)|vinylic borate ester (truncated model)]]
>
>
> ### Step 5: Tautomerism: enolate is protonated on carbon
> ![[mech-ch09-hydroboration-alkyne-s5-cd15eb4483.svg]]
> > [!step] Electrons
> > In the basic solution the enol/enolate takes a proton from water at carbon, so the C=O forms: the enol has tautomerised to the aldehyde.
>
> *3D:* [[07 Molecules/enolate of butanal|enolate of butanal]] · [[07 Molecules/butanal|butanal]]


## Dissolving-metal (Li/NH3) reduction of but-2-yne to (E)-but-2-ene

<div class="mx-meta"><b>reduction</b> · Li (or Na), NH₃(l) · lithium metal in liquid ammonia, −33 °C · §9.5</div>
<div class="mx-eq">but-2-yne + 2 Li + 2 NH₃ → (E)-but-2-ene + 2 LiNH₂</div>

Electron transfer, proton transfer, electron transfer, proton transfer. The trans geometry is fixed when the second electron adds: the vinylic radical equilibrates rapidly and the less hindered trans vinylic anion forms and is protonated before it can isomerise.

> [!why] Key points
> Complementary to Lindlar hydrogenation (syn addition → cis alkene).
> Alkali metals in NH₃(l) give deep-blue solutions of solvated electrons.
> The reduction stops at the alkene because isolated C=C bonds are not reduced by Li/NH3.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch09-li-nh3-reduction"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Electron transfer gives an anion radical
> ![[mech-ch09-li-nh3-reduction-s1-cfbd835679.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: a lithium atom (as the solvated electron) gives one electron to the triple bond, giving an anion radical (one carbon carries the unpaired electron, the other the negative charge).
>
> *3D:* [[07 Molecules/but-2-yne|but-2-yne]] · [[07 Molecules/lithium atom|lithium atom]]
>
>
> ### Step 2: Anion radical removes H+ from ammonia
> ![[mech-ch09-li-nh3-reduction-s2-92ce39b43a.svg]]
> > [!step] Electrons
> > The strongly basic carbanion lone pair takes a proton from NH3, giving a neutral vinylic radical and amide ion.
>
> *3D:* [[07 Molecules/anion radical|anion radical]] · [[07 Molecules/ammonia (base)|ammonia (solvent)]]
>
>
> ### Step 3: Second electron transfer: trans vinylic anion
> ![[mech-ch09-li-nh3-reduction-s3-fd9ad02a1e.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement from a second Li atom to the radical carbon gives a vinylic anion. The radical interconverts cis/trans rapidly, so the less hindered trans anion forms; anions isomerise only slowly.
>
> *3D:* [[07 Molecules/but-2-en-2-yl radical (vinylic radical)|but-2-en-2-yl radical (vinylic radical)]]
>
>
> ### Step 4: Vinylic anion is protonated by ammonia
> ![[mech-ch09-li-nh3-reduction-s4-e8e59e1636.svg]]
> > [!step] Electrons
> > The anion takes H⁺ from NH3 with retention of geometry, giving the trans alkene.
>
> *3D:* [[07 Molecules/trans vinylic anion|trans vinylic anion]] · [[07 Molecules/(E)-but-2-ene (trans)|(E)-but-2-ene (trans)]]


## Deprotonation of a terminal alkyne by amide ion

<div class="mx-meta"><b>acid–base</b> · NaNH₂ · liquid ammonia or THF · §9.7</div>
<div class="mx-eq">propyne + NaNH₂ → sodium propynide (acetylide) + NH₃</div>

Terminal alkynes (pKa ≈ 25) are much more acidic than NH₃ (pKa 35), so NH₂⁻ removes the ≡C–H proton essentially completely. The acetylide is stabilised because its lone pair is in an sp orbital (50% s character).

> [!why] Key points
> Equilibrium lies on the side of the weaker acid (NH₃, pKa 35) — about 10¹⁰ in favour of the acetylide.
> Hydroxide (pKa H₂O 15.7) and alkoxides (~16) are too weak to deprotonate an alkyne; ethene (44) and methane (~60) cannot be deprotonated by NH₂⁻.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch09-acetylide-formation"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Amide ion removes the terminal proton
> ![[mech-ch09-acetylide-formation-s1-5633650735.svg]]
> > [!step] Electrons
> > The N lone pair of amide forms a bond to the acidic H; the C–H bonding pair stays on carbon as an sp lone pair, giving the acetylide anion and ammonia.
>
> *3D:* [[07 Molecules/propyne|propyne]] · [[07 Molecules/amide ion|amide ion (from NaNH2)]] · [[07 Molecules/propynide (an acetylide anion)|propynide (an acetylide anion)]] · [[07 Molecules/ammonia (base)|ammonia]]


## Alkylation of an acetylide anion with bromomethane (SN2)

<div class="mx-meta"><b>SN2</b> · NaC≡CH (from HC≡CH + NaNH₂), CH₃Br · NH₃(l) or THF; primary alkyl bromide or iodide only · §9.8</div>
<div class="mx-eq">sodium ethynide + bromomethane → propyne + NaBr</div>

The acetylide lone pair attacks the δ+ carbon of a primary alkyl halide from the back; C–C bond formation and C–Br bond breaking are concerted. 2° and 3° halides give E2 elimination instead because acetylides are strong bases.

> [!why] Key points
> Builds C–C bonds: HC≡CH → RC≡CH → RC≡CR′ by repeating NaNH₂ then R–X.
> Bromocyclohexane + propynide gives cyclohexene (E2), not the substitution product.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch09-acetylide-alkylation"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted backside attack, bromide leaves
> ![[mech-ch09-acetylide-alkylation-s1-ede73a4d99.svg]]
> > [!step] Electrons
> > The nucleophilic sp lone pair forms a bond to the electrophilic CH3 carbon while the C–Br bonding pair leaves with Br; one transition state, no intermediate.
>
> *3D:* [[07 Molecules/ethynide (acetylide) anion|ethynide (acetylide) anion]] · [[07 Molecules/bromomethane|bromomethane]] · [[07 Molecules/SN2 transition state (a245)|SN2 transition state]] · [[07 Molecules/propyne|propyne]] · [[07 Molecules/bromide ion|bromide ion]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
