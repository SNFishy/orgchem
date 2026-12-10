---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 15
page: "mechanisms"
mechanisms: 8
tags: ["oc/ch15", "oc/mechanisms", "mech/acid-base", "mech/e1", "mech/electrophilic-addition", "mech/electrophilic-aromatic-substitution", "mech/pericyclic", "mech/sn1", "mech/tautomerism"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 15"]]})
```

> [!tabs]
> [[15 Source Notes|Source]] [[15 Simple Notes|Simple]] **Mechanisms** [[15 Flashcards|Flashcards]] [[15 Practice Questions|Questions]] [[15 Exam Paper|Paper]] [[15 Definitions|Defs]] [[15 Equations|Eqns]] [[14 Mechanisms|◀ 14]] [[16 Mechanisms|16 ▶]]

# 15 · Mechanisms

> [!lede]
> Every mechanism in chapter 15, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 15, strip: true})
```

> [!hero] 8 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (8)
> - [[#Diels–Alder dimerisation of cyclobutadiene|Diels–Alder dimerisation of cyclobutadiene]]
> - [[#Deprotonation of cyclopenta-1,3-diene to the aromatic cyclopentadienyl anion|Deprotonation of cyclopenta-1,3-diene to the aromatic cyclopentadienyl anion]]
> - [[#Hydride abstraction from cyclohepta-1,3,5-triene: forming the tropylium (cycloheptatrienyl) cation|Hydride abstraction from cyclohepta-1,3,5-triene: forming the tropylium (cycloheptatrienyl) cation]]
> - [[#Ionisation of 3-chlorocyclopropene with AgBF₄: the aromatic cyclopropenyl cation|Ionisation of 3-chlorocyclopropene with AgBF₄: the aromatic cyclopropenyl cation]]
> - [[#Protonation of 4-pyrone to give an aromatic 4-hydroxypyrylium ion|Protonation of 4-pyrone to give an aromatic 4-hydroxypyrylium ion]]
> - [[#Keto–enol tautomerism of 6-allylcyclohexa-2,4-dienone to 2-allylphenol|Keto–enol tautomerism of 6-allylcyclohexa-2,4-dienone to 2-allylphenol]]
> - [[#Acid-catalysed isomerisation of 1-phenylbut-2-ene into conjugation with the ring|Acid-catalysed isomerisation of 1-phenylbut-2-ene into conjugation with the ring]]
> - [[#Bromination of benzene via an arenium (Wheland) ion – substitution, not addition|Bromination of benzene via an arenium (Wheland) ion – substitution, not addition]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch15-cyclobutadiene-dimerisation", "name": "Diels–Alder dimerisation of cyclobutadiene", "mols": [{"sdf": "07 Molecules/sdf/a43db1c239.sdf", "svg": "07 Molecules/_svg/a43db1c239.svg", "name": "cyclobutadiene (diene)", "role": "reactant", "dashed": [], "note": "07 Molecules/cyclobutadiene (diene)"}, {"sdf": "07 Molecules/sdf/bf97313a6c.sdf", "svg": "07 Molecules/_svg/bf97313a6c.svg", "name": "six-membered cyclic Diels–Alder transition state", "role": "transition state", "dashed": [[0, 5], [3, 4]], "note": "07 Molecules/six-membered cyclic Diels–Alder transition state"}, {"sdf": "07 Molecules/sdf/bf0638fa66.sdf", "svg": "07 Molecules/_svg/bf0638fa66.svg", "name": "tricyclo[4.2.0.0²,⁵]octa-3,7-diene (syn dimer)", "role": "product", "dashed": [], "note": "07 Molecules/tricyclo[4.2.0.0²,⁵]octa-3,7-diene (syn dimer)"}]}, {"id": "ch15-cyclopentadiene-deprotonation", "name": "Deprotonation of cyclopenta-1,3-diene to the aromatic cyclopentadienyl anion", "mols": [{"sdf": "07 Molecules/sdf/e1c9c84bff.sdf", "svg": "07 Molecules/_svg/e1c9c84bff.svg", "name": "cyclopenta-1,3-diene", "role": "reactant", "dashed": [], "note": "07 Molecules/cyclopenta-1,3-diene (fixed s-cis)"}, {"sdf": "07 Molecules/sdf/bf9231575a.sdf", "svg": "07 Molecules/_svg/bf9231575a.svg", "name": "hydride ion (from NaH)", "role": "reagent", "dashed": [], "note": "07 Molecules/hydride ion (from NaH)"}, {"sdf": "07 Molecules/sdf/683a7b6009.sdf", "svg": "07 Molecules/_svg/683a7b6009.svg", "name": "proton transfer TS", "role": "transition state", "dashed": [[0, 1], [1, 2]], "note": "07 Molecules/proton transfer TS"}, {"sdf": "07 Molecules/sdf/7acdf5fab9.sdf", "svg": "07 Molecules/_svg/7acdf5fab9.svg", "name": "cyclopentadienyl anion (aromatic, 6 π electrons)", "role": "product", "dashed": [], "note": "07 Molecules/cyclopentadienyl anion (aromatic, 6 π electrons)"}, {"sdf": "07 Molecules/sdf/40b2891efb.sdf", "svg": "07 Molecules/_svg/40b2891efb.svg", "name": "hydrogen", "role": "product", "dashed": [], "note": "07 Molecules/hydrogen"}]}, {"id": "ch15-tropylium-formation", "name": "Hydride abstraction from cyclohepta-1,3,5-triene: forming the tropylium (cycloheptatrienyl) cation", "mols": [{"sdf": "07 Molecules/sdf/f0ae750b25.sdf", "svg": "07 Molecules/_svg/f0ae750b25.svg", "name": "cyclohepta-1,3,5-triene", "role": "reactant", "dashed": [], "note": "07 Molecules/cyclohepta-1,3,5-triene"}, {"sdf": "07 Molecules/sdf/1a61b4c7cc.sdf", "svg": "07 Molecules/_svg/1a61b4c7cc.svg", "name": "triphenylmethyl (trityl) cation", "role": "reagent", "dashed": [], "note": "07 Molecules/triphenylmethyl (trityl) cation"}, {"sdf": "07 Molecules/sdf/f0ac00204c.sdf", "svg": "07 Molecules/_svg/f0ac00204c.svg", "name": "cycloheptatrienyl (tropylium) cation, aromatic", "role": "product", "dashed": [], "note": "07 Molecules/cycloheptatrienyl (tropylium) cation, aromatic"}, {"sdf": "07 Molecules/sdf/e3a6ec680f.sdf", "svg": "07 Molecules/_svg/e3a6ec680f.svg", "name": "triphenylmethane", "role": "product", "dashed": [], "note": "07 Molecules/triphenylmethane"}]}, {"id": "ch15-cyclopropenyl-cation", "name": "Ionisation of 3-chlorocyclopropene with AgBF₄: the aromatic cyclopropenyl cation", "mols": [{"sdf": "07 Molecules/sdf/8ed56a793e.sdf", "svg": "07 Molecules/_svg/8ed56a793e.svg", "name": "3-chlorocyclopropene", "role": "reactant", "dashed": [], "note": "07 Molecules/3-chlorocyclopropene"}, {"sdf": "07 Molecules/sdf/93cdc40517.sdf", "svg": "07 Molecules/_svg/93cdc40517.svg", "name": "silver(I) ion (from AgBF₄)", "role": "reagent", "dashed": [], "note": "07 Molecules/silver(I) ion (from AgBF₄)"}, {"sdf": "07 Molecules/sdf/3d30efff74.sdf", "svg": "07 Molecules/_svg/3d30efff74.svg", "name": "cyclopropenyl cation (aromatic, 2 π electrons)", "role": "product", "dashed": [], "note": "07 Molecules/cyclopropenyl cation (aromatic, 2 π electrons)"}, {"sdf": "07 Molecules/sdf/1c5561b95d.sdf", "svg": "07 Molecules/_svg/1c5561b95d.svg", "name": "silver chloride (precipitate)", "role": "product", "dashed": [], "note": "07 Molecules/silver chloride (precipitate)"}]}, {"id": "ch15-pyrone-protonation", "name": "Protonation of 4-pyrone to give an aromatic 4-hydroxypyrylium ion", "mols": [{"sdf": "07 Molecules/sdf/27643f0155.sdf", "svg": "07 Molecules/_svg/27643f0155.svg", "name": "4-pyrone (4H-pyran-4-one)", "role": "reactant", "dashed": [], "note": "07 Molecules/4-pyrone (4H-pyran-4-one)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid)", "role": "reagent", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/c782d3a1a5.sdf", "svg": "07 Molecules/_svg/c782d3a1a5.svg", "name": "4-hydroxypyrylium ion (aromatic)", "role": "product", "dashed": [], "note": "07 Molecules/4-hydroxypyrylium ion (aromatic)"}]}, {"id": "ch15-dienone-phenol-tautomerism", "name": "Keto–enol tautomerism of 6-allylcyclohexa-2,4-dienone to 2-allylphenol", "mols": [{"sdf": "07 Molecules/sdf/2d4c6c4c4a.sdf", "svg": "07 Molecules/_svg/2d4c6c4c4a.svg", "name": "6-allylcyclohexa-2,4-dienone (keto form)", "role": "reactant", "dashed": [], "note": "07 Molecules/6-allylcyclohexa-2,4-dienone (keto form)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/209e6a5252.sdf", "svg": "07 Molecules/_svg/209e6a5252.svg", "name": "protonated dienone", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated dienone"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/e7f77f7a9a.sdf", "svg": "07 Molecules/_svg/e7f77f7a9a.svg", "name": "2-allylphenol (enol form, aromatic)", "role": "product", "dashed": [], "note": "07 Molecules/2-allylphenol (enol form, aromatic)"}]}, {"id": "ch15-phenylbutene-isomerisation", "name": "Acid-catalysed isomerisation of 1-phenylbut-2-ene into conjugation with the ring", "mols": [{"sdf": "07 Molecules/sdf/31ed5d0a48.sdf", "svg": "07 Molecules/_svg/31ed5d0a48.svg", "name": "1-phenylbut-2-ene", "role": "reactant", "dashed": [], "note": "07 Molecules/1-phenylbut-2-ene"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/62ae43c20d.sdf", "svg": "07 Molecules/_svg/62ae43c20d.svg", "name": "TS of protonation", "role": "transition state", "dashed": [[9, 10], [10, 11]], "note": "07 Molecules/TS of protonation (62ae)"}, {"sdf": "07 Molecules/sdf/1871632126.sdf", "svg": "07 Molecules/_svg/1871632126.svg", "name": "1-phenylbutan-2-yl cation (2° carbocation)", "role": "intermediate", "dashed": [], "note": "07 Molecules/1-phenylbutan-2-yl cation (2° carbocation)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/0b16a4a974.sdf", "svg": "07 Molecules/_svg/0b16a4a974.svg", "name": "(E)-1-phenylbut-1-ene", "role": "product", "dashed": [], "note": "07 Molecules/(E)-1-phenylbut-1-ene"}]}, {"id": "ch15-benzene-bromination-preview", "name": "Bromination of benzene via an arenium (Wheland) ion – substitution, not addition", "mols": [{"sdf": "07 Molecules/sdf/3b7add12ce.sdf", "svg": "07 Molecules/_svg/3b7add12ce.svg", "name": "bromine", "role": "reagent", "dashed": [], "note": "07 Molecules/bromine"}, {"sdf": "07 Molecules/sdf/a2e827dbc1.sdf", "svg": "07 Molecules/_svg/a2e827dbc1.svg", "name": "bromine cation (electrophile)", "role": "intermediate", "dashed": [], "note": "07 Molecules/bromine cation (electrophile)"}, {"sdf": "07 Molecules/sdf/8448043181.sdf", "svg": "07 Molecules/_svg/8448043181.svg", "name": "benzene", "role": "reactant", "dashed": [], "note": "07 Molecules/benzene"}, {"sdf": "07 Molecules/sdf/7bc86cbc5f.sdf", "svg": "07 Molecules/_svg/7bc86cbc5f.svg", "name": "arenium (Wheland) ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/arenium (Wheland) ion"}, {"sdf": "07 Molecules/sdf/2c47c57896.sdf", "svg": "07 Molecules/_svg/2c47c57896.svg", "name": "TS for Br⁺ attack", "role": "transition state", "dashed": [[0, 2]], "note": "07 Molecules/TS for Br⁺ attack"}, {"sdf": "07 Molecules/sdf/4136cfee5f.sdf", "svg": "07 Molecules/_svg/4136cfee5f.svg", "name": "bromobenzene", "role": "product", "dashed": [], "note": "07 Molecules/bromobenzene"}, {"sdf": "07 Molecules/sdf/a67736c3a1.sdf", "svg": "07 Molecules/_svg/a67736c3a1.svg", "name": "hydrogen bromide", "role": "product", "dashed": [], "note": "07 Molecules/hydrogen bromide"}]}]})
```


## Diels–Alder dimerisation of cyclobutadiene

<div class="mx-meta"><b>pericyclic</b> · a second molecule of cyclobutadiene · occurs spontaneously even at −78 °C · §15.3</div>
<div class="mx-eq">2 cyclobutadiene → tricyclo[4.2.0.0²,⁵]octa-3,7-diene</div>

Antiaromatic cyclobutadiene (4 π electrons) is so reactive that one molecule acts as the diene and a second as the dienophile in a concerted [4+2] cycloaddition; three π bonds become one new π bond and two new σ bonds.

> [!why] Key points
> Cyclobutadiene is antiaromatic (4n π electrons, n = 1): delocalisation would raise its energy, so its π electrons stay localised in two short C=C bonds and it behaves as a very reactive diene.
> First made by Pettit (1965) at low temperature – it still dimerises at −78 °C.
> The Diels–Alder reaction itself is covered in Section 14.4–14.5 and Chapter 30.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch15-cyclobutadiene-dimerisation"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted [4+2] cycloaddition (one step, cyclic movement of six electrons)
> ![[mech-ch15-cyclobutadiene-dimerisation-s1-7ce9595798.svg]]
> > [!step] Electrons
> > The C5=C6 π bond of the dienophile molecule forms a σ bond to C1 of the diene molecule; the C1=C2 π electrons shift to form C2=C3, and the C3=C4 π electrons form the second new σ bond, C4–C6. All bonds change at once in a six-membered cyclic transition state.
>
> *3D:* [[07 Molecules/cyclobutadiene (diene)|cyclobutadiene (diene)]] · [[07 Molecules/six-membered cyclic Diels–Alder transition state|six-membered cyclic Diels–Alder transition state]] · [[07 Molecules/tricyclo[4.2.0.0²,⁵]octa-3,7-diene (syn dimer)|tricyclo[4.2.0.0²,⁵]octa-3,7-diene (syn dimer)]]


## Deprotonation of cyclopenta-1,3-diene to the aromatic cyclopentadienyl anion

<div class="mx-meta"><b>acid–base</b> · NaH (or another strong base, e.g. NaNH₂, KOH in DMSO) · aprotic solvent such as THF, room temperature · §15.4</div>
<div class="mx-eq">cyclopenta-1,3-diene + H⁻ → cyclopentadienyl anion + H₂</div>

Removing H⁺ from the CH₂ group leaves a carbanion that rehybridises to sp²; the ring then has five p orbitals holding six π electrons (4n + 2, n = 1), so the anion is aromatic. This is why cyclopentadiene (pKa ≈ 16) is about as acidic as water and far more acidic than other hydrocarbons (pKa ≈ 50).

> [!why] Key points
> Five equivalent resonance forms put the negative charge on each carbon in turn: all five C–C bonds are equal, and the anion shows one ¹H and one ¹³C NMR signal.
> Removing H⁺ (not H⁻ or H·) is the only option that gives 4n + 2 π electrons: the cation (4 π) is antiaromatic and the radical (5 π) is unstable.
> The same idea makes cyclonona-1,3,5,7-tetraene give an aromatic 10-π-electron anion (Problem 15-34).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch15-cyclopentadiene-deprotonation"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Base removes a proton from the sp³ CH₂ carbon
> ![[mech-ch15-cyclopentadiene-deprotonation-s1-08b9bb3c06.svg]]
> > [!step] Electrons
> > The hydride lone pair takes the acidic H from the CH₂ group; the C–H bonding pair stays on carbon. That carbon becomes sp² and its lone pair sits in a p orbital, joining the two π bonds in a cyclic, planar six-π-electron system.
>
> *3D:* [[07 Molecules/cyclopenta-1,3-diene (fixed s-cis)|cyclopenta-1,3-diene]] · [[07 Molecules/hydride ion (from NaH)|hydride ion (from NaH)]] · [[07 Molecules/proton transfer TS|proton transfer TS]] · [[07 Molecules/cyclopentadienyl anion (aromatic, 6 π electrons)|cyclopentadienyl anion (aromatic, 6 π electrons)]] · [[07 Molecules/hydrogen|hydrogen]]


## Hydride abstraction from cyclohepta-1,3,5-triene: forming the tropylium (cycloheptatrienyl) cation

<div class="mx-meta"><b>acid–base</b> · triphenylmethyl (trityl) cation, Ph₃C⁺ BF₄⁻ · CH₂Cl₂ or MeCN, room temperature (the book's historic route used Br₂ then heat) · §15.4</div>
<div class="mx-eq">cyclohepta-1,3,5-triene + Ph₃C⁺ → cycloheptatrienyl cation + Ph₃CH</div>

A carbocation strips a hydride ion (H with both electrons) from the CH₂ group. The ring carbon left behind is an empty-p-orbital carbocation, so the ring has seven p orbitals and six π electrons – an aromatic Hückel system – which is why the cation is so easily formed and so stable.

> [!why] Key points
> Seven equivalent resonance forms share the + charge over all seven carbons (one ¹H NMR signal, δ ≈ 9.2).
> Removing H⁺ would give an 8-π-electron antiaromatic anion and removing H· a 7-π radical – neither is stable.
> The cation was first made in 1891 from cycloheptatriene and Br₂ (as tropylium bromide), though its structure was only recognised much later.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch15-tropylium-formation"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Hydride transfer from the CH₂ carbon to the trityl cation
> ![[mech-ch15-tropylium-formation-s1-096528ab76.svg]]
> > [!step] Electrons
> > The C–H bonding pair of the CH₂ group moves, with the hydrogen, onto the electron-deficient carbon of Ph₃C⁺ (hydride transfer). The ring carbon is left with an empty p orbital, completing cyclic conjugation over seven carbons with six π electrons.
>
> *3D:* [[07 Molecules/cyclohepta-1,3,5-triene|cyclohepta-1,3,5-triene]] · [[07 Molecules/triphenylmethyl (trityl) cation|triphenylmethyl (trityl) cation]] · [[07 Molecules/cycloheptatrienyl (tropylium) cation, aromatic|cycloheptatrienyl (tropylium) cation, aromatic]] · [[07 Molecules/triphenylmethane|triphenylmethane]]


## Ionisation of 3-chlorocyclopropene with AgBF₄: the aromatic cyclopropenyl cation

<div class="mx-meta"><b>SN1, acid–base</b> · AgBF₄ · non-nucleophilic solvent (e.g. CH₂Cl₂/MeCN), room temperature · §15.4 (Problem 15-29)</div>
<div class="mx-eq">3-chlorocyclopropene + AgBF₄ → cyclopropenyl tetrafluoroborate + AgCl(s)</div>

Ag⁺ pulls chloride off the sp³ carbon (precipitating AgCl), leaving the cyclopropenyl cation: three p orbitals, two π electrons (4n + 2 with n = 0), so it is aromatic and stable in solution. Its three equivalent H give one ¹H signal at δ 11.04.

> [!why] Key points
> BF₄⁻ is a non-nucleophilic counter-ion, so the cation survives in solution.
> The very high δ (11.04) reflects both the positive charge and the aromatic ring-current.
> Compare: the cyclopropenyl anion (4 π electrons) is antiaromatic.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch15-cyclopropenyl-cation"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Silver-assisted loss of chloride
> ![[mech-ch15-cyclopropenyl-cation-s1-288a7786a5.svg]]
> > [!step] Electrons
> > A lone pair on Cl coordinates to Ag⁺ (a Lewis acid); the C–Cl bonding pair then leaves with chlorine, so AgCl precipitates and the ring carbon becomes a carbocation with an empty p orbital in conjugation with the C=C bond.
>
> *3D:* [[07 Molecules/3-chlorocyclopropene|3-chlorocyclopropene]] · [[07 Molecules/silver(I) ion (from AgBF₄)|silver(I) ion (from AgBF₄)]] · [[07 Molecules/cyclopropenyl cation (aromatic, 2 π electrons)|cyclopropenyl cation (aromatic, 2 π electrons)]] · [[07 Molecules/silver chloride (precipitate)|silver chloride (precipitate)]]


## Protonation of 4-pyrone to give an aromatic 4-hydroxypyrylium ion

<div class="mx-meta"><b>acid–base</b> · strong acid, e.g. HCl or H₂SO₄ (H₃O⁺) · room temperature · §15.5 (Problem 15-42)</div>
<div class="mx-eq">4H-pyran-4-one + H⁺ → 4-hydroxypyrylium ion</div>

The carbonyl oxygen (the most basic site) is protonated. In the resonance form with the + charge on the ring oxygen, the ring is a pyrylium ion: six ring atoms, each with a p orbital, holding six π electrons – aromatic like benzene and pyridine, so the cation is unusually stable.

> [!why] Key points
> The ring oxygen supplies one electron pair to the π system, just as the pyrrole N does; the protonated carbonyl carbon supplies an empty p orbital.
> Overall the ring has 6 π electrons in 6 p orbitals = 4n + 2 (n = 1).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch15-pyrone-protonation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Protonation of the carbonyl oxygen
> ![[mech-ch15-pyrone-protonation-s1-85086b9fa8.svg]]
> > [!step] Electrons
> > A lone pair on the carbonyl oxygen takes H⁺ from H₃O⁺; the O–H bonding pair of H₃O⁺ stays on the water molecule.
>
> *3D:* [[07 Molecules/4-pyrone (4H-pyran-4-one)|4-pyrone (4H-pyran-4-one)]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid)]]
>
>
> ### Step 2: Resonance: the positive charge moves onto the ring oxygen (pyrylium form)
> ![[mech-ch15-pyrone-protonation-s2-a5caba1c14.svg]]
> > [!step] Electrons
> > Not a reaction step but a resonance shift: the C=O⁺H π electrons move onto oxygen, the C6=C7 π bond moves to C2=C6, and a ring-oxygen lone pair forms C7=O5⁺. The ring now has three C=C/C=O⁺ π bonds – a 6-π-electron pyrylium ring.
>
> *3D:* [[07 Molecules/4-hydroxypyrylium ion (aromatic)|4-hydroxypyrylium ion (aromatic)]]


## Keto–enol tautomerism of 6-allylcyclohexa-2,4-dienone to 2-allylphenol

<div class="mx-meta"><b>tautomerism</b> · trace acid (H₃O⁺) · occurs spontaneously after a Claisen rearrangement (heat) · §15.3 (Problem 15-55)</div>
<div class="mx-eq">6-(prop-2-en-1-yl)cyclohexa-2,4-dien-1-one → 2-(prop-2-en-1-yl)phenol</div>

Normally the keto form of a carbonyl compound is favoured, but here the enol form is a phenol: moving the C6–H proton to oxygen creates an aromatic benzene ring, and the ~150 kJ mol⁻¹ aromatic stabilisation drives the equilibrium completely to the phenol.

> [!why] Key points
> Tautomers differ in the position of an H and a double bond; they are constitutional isomers, not resonance forms.
> Phenols are the one common case where the enol is overwhelmingly favoured – aromaticity outweighs the C=O vs C=C bond-strength difference.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch15-dienone-phenol-tautomerism"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Protonation of the carbonyl oxygen
> ![[mech-ch15-dienone-phenol-tautomerism-s1-6fb87f84fe.svg]]
> > [!step] Electrons
> > A lone pair on the carbonyl oxygen picks up H⁺ from H₃O⁺, making the ring carbons more electron-poor and the C6–H more acidic.
>
> *3D:* [[07 Molecules/6-allylcyclohexa-2,4-dienone (keto form)|6-allylcyclohexa-2,4-dienone (keto form)]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]]
>
>
> ### Step 2: Loss of H⁺ from C6 creates the aromatic ring
> ![[mech-ch15-dienone-phenol-tautomerism-s2-e2a8efa2ff.svg]]
> > [!step] Electrons
> > Water removes the proton on C6; the C–H bonding pair becomes the C6=C1 π bond and the C=O⁺ π electrons move onto oxygen. The ring now has three alternating C=C bonds – a benzene ring – and the catalyst H₃O⁺ is regenerated.
>
> *3D:* [[07 Molecules/protonated dienone|protonated dienone]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/2-allylphenol (enol form, aromatic)|2-allylphenol (enol form, aromatic)]]


## Acid-catalysed isomerisation of 1-phenylbut-2-ene into conjugation with the ring

<div class="mx-meta"><b>electrophilic addition, E1</b> · catalytic strong acid (H₃O⁺) · small amount of strong acid, room temperature or warm · §15.7 (Problem 15-46)</div>
<div class="mx-eq">1-phenylbut-2-ene → (E)-1-phenylbut-1-ene</div>

Protonation of the C=C gives a secondary carbocation; loss of a benzylic proton then forms a C=C conjugated with the benzene ring. The conjugated isomer is more stable and absorbs at longer wavelength (λmax 208 → 250 nm).

> [!why] Key points
> Both steps are reversible; the equilibrium lies on the side of the conjugated (more stable) alkene.
> The E isomer is favoured (less steric strain); the UV shift to 250 nm with higher ε is the evidence for conjugation with the ring.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch15-phenylbutene-isomerisation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Protonation of the C=C (rate-determining)
> ![[mech-ch15-phenylbutene-isomerisation-s1-482a731311.svg]]
> > [!step] Electrons
> > The C2=C3 π electrons attack H⁺ of H₃O⁺, adding H to C3 and leaving a secondary carbocation on C2, next to the benzylic CH₂.
>
> *3D:* [[07 Molecules/1-phenylbut-2-ene|1-phenylbut-2-ene]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]] · [[07 Molecules/TS of protonation (62ae)|TS of protonation]]
>
>
> ### Step 2: Loss of a benzylic proton gives the conjugated alkene
> ![[mech-ch15-phenylbutene-isomerisation-s2-5730b8179c.svg]]
> > [!step] Electrons
> > Water removes H from C1 (the benzylic carbon); the C1–H bonding pair forms the C1=C2 π bond, which is now conjugated with the aromatic ring. H₃O⁺ is regenerated.
>
> *3D:* [[07 Molecules/1-phenylbutan-2-yl cation (2° carbocation)|1-phenylbutan-2-yl cation (2° carbocation)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/(E)-1-phenylbut-1-ene|(E)-1-phenylbut-1-ene]]


## Bromination of benzene via an arenium (Wheland) ion – substitution, not addition

<div class="mx-meta"><b>electrophilic aromatic substitution</b> · Br₂, FeBr₃ (Lewis acid catalyst) · room temperature, dry, FeBr₃ or Fe filings · §15.2 (Problems 15-51, 15-52; full treatment in 16.1)</div>
<div class="mx-eq">benzene + Br₂ → bromobenzene + HBr</div>

The catalyst makes Br₂ into an electrophile (Br⁺ equivalent). Benzene's π electrons attack it to give a resonance-stabilised but non-aromatic carbocation; loss of H⁺ (rather than addition of Br⁻) restores the aromatic sextet, so benzene gives substitution, not addition.

> [!why] Key points
> Contrast with cyclohexene: Br⁻ adding to the cation would give a non-aromatic dibromide and lose ~150 kJ mol⁻¹ of aromatic stabilisation, so elimination of H⁺ wins.
> With toluene (Problem 15-52), ortho and para attack put the + charge on the CH₃-bearing carbon in one resonance form (a tertiary carbocation), so o- and p-bromotoluene dominate.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch15-benzene-bromination-preview"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Generation of the electrophile
> ![[mech-ch15-benzene-bromination-preview-s1-cec72f5464.svg]]
> > [!step] Electrons
> > A lone pair on one Br atom bonds to the Lewis acid FeBr₃; the Br–Br bond polarises and (in the limit) breaks heterolytically, giving Br⁺ and FeBr₄⁻. In reality a polarised Br₂–FeBr₃ complex acts as the electrophile.
>
> *3D:* [[07 Molecules/bromine|bromine]] · [[07 Molecules/bromine cation (electrophile)|bromine cation (electrophile)]]
>
>
> ### Step 2: Electrophilic attack: the π system attacks Br⁺ (rate-determining)
> ![[mech-ch15-benzene-bromination-preview-s2-0165c50bf7.svg]]
> > [!step] Electrons
> > Two π electrons from C1=C2 form the new C1–Br bond. C2 becomes a carbocation; the + charge is delocalised over C2, C4 and C6 (an allylic-type cation spread over five carbons). Aromaticity is lost, so this step is slow.
>
> *3D:* [[07 Molecules/benzene|benzene]] · [[07 Molecules/arenium (Wheland) ion|arenium (Wheland) ion]] · [[07 Molecules/TS for Br⁺ attack|TS for Br⁺ attack]]
>
>
> ### Step 3: Loss of H⁺ restores the aromatic ring
> ![[mech-ch15-benzene-bromination-preview-s3-0817047093.svg]]
> > [!step] Electrons
> > Bromide (released from FeBr₄⁻, which regenerates FeBr₃) removes the H on the sp³ carbon; the C–H bonding pair re-forms the C1=C2 π bond, restoring the aromatic sextet; HBr is released.
>
> *3D:* [[07 Molecules/arenium (Wheland) ion|arenium ion]] · [[07 Molecules/bromobenzene|bromobenzene]] · [[07 Molecules/hydrogen bromide|hydrogen bromide]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
