---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 3
page: "mechanisms"
mechanisms: 2
tags: ["oc/ch03", "oc/mechanisms", "mech/electrophilic-addition", "mech/radical-substitution"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 3"]]})
```

> [!tabs]
> [[03 Source Notes|Source]] [[03 Simple Notes|Simple]] **Mechanisms** [[03 Flashcards|Flashcards]] [[03 Practice Questions|Questions]] [[03 Exam Paper|Paper]] [[03 Definitions|Defs]] [[03 Equations|Eqns]] [[02 Mechanisms|◀ 2]] [[04 Mechanisms|4 ▶]]

# 3 · Mechanisms

> [!lede]
> Every mechanism in chapter 3, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 3, strip: true})
```

> [!hero] 2 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (2)
> - [[#Radical substitution: chlorination of methane|Radical substitution: chlorination of methane]]
> - [[#Electrophilic addition of Br2 to ethene|Electrophilic addition of Br2 to ethene]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch03-methane-chlorination", "name": "Radical substitution: chlorination of methane", "mols": [{"sdf": "07 Molecules/sdf/5541731c38.sdf", "svg": "07 Molecules/_svg/5541731c38.svg", "name": "chlorine", "role": "reagent", "dashed": [], "note": "07 Molecules/chlorine"}, {"sdf": "07 Molecules/sdf/7cf0630f76.sdf", "svg": "07 Molecules/_svg/7cf0630f76.svg", "name": "chlorine radical", "role": "intermediate", "dashed": [], "note": "07 Molecules/chlorine radical"}, {"sdf": "07 Molecules/sdf/32096c2e0e.sdf", "svg": "07 Molecules/_svg/32096c2e0e.svg", "name": "methane", "role": "reactant", "dashed": [], "note": "07 Molecules/methane"}, {"sdf": "07 Molecules/sdf/336cb26253.sdf", "svg": "07 Molecules/_svg/336cb26253.svg", "name": "TS for H-atom abstraction (Cl···H···CH3)", "role": "transition state", "dashed": [[0, 1], [1, 2]], "note": "07 Molecules/TS for H-atom abstraction (Cl···H···CH3)"}, {"sdf": "07 Molecules/sdf/eaf79acb88.sdf", "svg": "07 Molecules/_svg/eaf79acb88.svg", "name": "methyl radical", "role": "intermediate", "dashed": [], "note": "07 Molecules/methyl radical"}, {"sdf": "07 Molecules/sdf/c5a976de7b.sdf", "svg": "07 Molecules/_svg/c5a976de7b.svg", "name": "ethane (by-product)", "role": "product", "dashed": [], "note": "07 Molecules/ethane"}]}, {"id": "ch03-bromine-addition-ethene", "name": "Electrophilic addition of Br2 to ethene", "mols": [{"sdf": "07 Molecules/sdf/67f56ffc88.sdf", "svg": "07 Molecules/_svg/67f56ffc88.svg", "name": "ethene", "role": "reactant", "dashed": [], "note": "07 Molecules/ethene"}, {"sdf": "07 Molecules/sdf/3b7add12ce.sdf", "svg": "07 Molecules/_svg/3b7add12ce.svg", "name": "bromine", "role": "reagent", "dashed": [], "note": "07 Molecules/bromine"}, {"sdf": "07 Molecules/sdf/6ec465c3a3.sdf", "svg": "07 Molecules/_svg/6ec465c3a3.svg", "name": "TS for bromonium-ion formation", "role": "transition state", "dashed": [[0, 2], [1, 2], [2, 3]], "note": "07 Molecules/TS for bromonium-ion formation"}, {"sdf": "07 Molecules/sdf/391787c085.sdf", "svg": "07 Molecules/_svg/391787c085.svg", "name": "bromonium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/bromonium ion"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/bromide ion"}, {"sdf": "07 Molecules/sdf/2ea7295055.sdf", "svg": "07 Molecules/_svg/2ea7295055.svg", "name": "1,2-dibromoethane", "role": "product", "dashed": [], "note": "07 Molecules/1,2-dibromoethane"}]}]})
```


## Radical substitution: chlorination of methane

<div class="mx-meta"><b>radical substitution</b> · Cl₂ · UV light (hν) or heat; gas phase · §3.5</div>
<div class="mx-eq">methane + chlorine → chloromethane + hydrogen chloride (further substitution gives CH₂Cl₂, CHCl₃ and CCl₄)</div>

Section 3.5 notes that alkanes react with Cl₂ only when irradiated with UV light, giving a mixture of chlorinated products by sequential substitution. The reaction is a radical chain: UV homolysis of Cl–Cl starts it, two propagation steps repeat many times, and radical–radical combination ends it (full treatment in Section 6.6).

> [!why] Key points
> Mentioned in Section 3.5; mechanism treated fully in Section 6.6 (and Chapter 10).
> Further substitution of CH₃Cl by the same propagation steps gives CH₂Cl₂, CHCl₃ and CCl₄, so a mixture results; excess methane favours CH₃Cl.
> The weak Cl–Cl bond (243 kJ/mol) is broken by UV; C–H (413 kJ/mol) is not.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch03-methane-chlorination"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: Initiation: homolytic fission of Cl–Cl
> ![[mech-ch03-methane-chlorination-s1-a2cc52787f.svg]]
> > [!step] Electrons
> > UV light supplies the energy to break the weak Cl–Cl bond (243 kJ/mol) homolytically; single-electron (fish-hook) movement sends one bonding electron to each Cl, giving two chlorine radicals.
>
> *3D:* [[07 Molecules/chlorine|chlorine]]
>
>
> ### Step 2: Propagation 1: Cl• abstracts a hydrogen atom
> ![[mech-ch03-methane-chlorination-s2-fb1b586568.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the unpaired electron on Cl pairs with one electron of the C–H bond to make H–Cl, and the other C–H electron stays on carbon, giving a methyl radical.
>
> *3D:* [[07 Molecules/chlorine radical|chlorine radical]] · [[07 Molecules/methane|methane]] · [[07 Molecules/TS for H-atom abstraction (Cl···H···CH3)|TS for H-atom abstraction (Cl···H···CH3)]]
>
>
> ### Step 3: Propagation 2: •CH3 abstracts a chlorine atom from Cl2
> ![[mech-ch03-methane-chlorination-s3-520e0c23a7.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the methyl radical pairs its electron with one from the Cl–Cl bond to form C–Cl; the other electron stays on the departing Cl, regenerating Cl• to repeat propagation step 1 (the chain).
>
> *3D:* [[07 Molecules/methyl radical|methyl radical]] · [[07 Molecules/chlorine|chlorine]]
>
>
> ### Step 4: Termination: two radicals combine (•CH3 + Cl•)
> ![[mech-ch03-methane-chlorination-s4-d80b1f8135.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: each radical supplies one electron to a new C–Cl bond. Removing radicals stops the chain; Cl• + Cl• → Cl2 is another termination step.
>
> *3D:* [[07 Molecules/methyl radical|methyl radical]] · [[07 Molecules/chlorine radical|chlorine radical]]
>
>
> ### Step 5: Termination: two methyl radicals combine
> ![[mech-ch03-methane-chlorination-s5-2cc6422dba.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: two methyl radicals pair their electrons to form a C–C bond. Traces of ethane in the product are evidence for a radical mechanism.
>
> *3D:* [[07 Molecules/methyl radical|methyl radical]] · [[07 Molecules/ethane|ethane (by-product)]]


## Electrophilic addition of Br2 to ethene

<div class="mx-meta"><b>electrophilic addition</b> · Br₂ · room temperature, dark, inert solvent (e.g. CH₂Cl₂) or bromine water · §3.1</div>
<div class="mx-eq">ethene + Br₂ → 1,2-dibromoethane</div>

Figure 3.2 uses the reaction of ethylene (ethene) and menthene with Br₂ to show that a functional group reacts the same way whatever molecule it is in. The electron-rich C=C π bond attacks Br₂ (an induced dipole), giving a cyclic bromonium ion that bromide opens from the back face (full treatment in Section 8.2).

> [!why] Key points
> Shown as an example of functional-group behaviour in Figure 3.2; mechanism in Section 8.2.
> OCR A-level accepts the simpler carbocation model: π bond → Brδ+, Br–Br bond → Brδ−, then Br⁻ → C⁺.
> The same reaction decolourises orange bromine water: the standard test for C=C.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch03-bromine-addition-ethene"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: π bond attacks the polarised Br2: bromonium ion forms
> ![[mech-ch03-bromine-addition-ethene-s1-c576e89766.svg]]
> > [!step] Electrons
> > As Br2 approaches the π electrons it becomes polarised (Brδ+–Brδ−). The π electrons attack the δ+ Br, a lone pair on that Br bonds to the other carbon, and the Br–Br bonding pair leaves as Br⁻, giving a three-membered bromonium ion.
>
> *3D:* [[07 Molecules/ethene|ethene]] · [[07 Molecules/bromine|bromine]] · [[07 Molecules/TS for bromonium-ion formation|TS for bromonium-ion formation]]
>
>
> ### Step 2: Bromide opens the bromonium ion
> ![[mech-ch03-bromine-addition-ethene-s2-bf1334172e.svg]]
> > [!step] Electrons
> > A lone pair on Br⁻ attacks one ring carbon from the side opposite the bridging Br (back-side attack); the C–Br⁺ bond breaks and its electrons return to Br, giving 1,2-dibromoethane (anti addition).
>
> *3D:* [[07 Molecules/bromonium ion|bromonium ion]] · [[07 Molecules/bromide ion|bromide ion]] · [[07 Molecules/1,2-dibromoethane|1,2-dibromoethane]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
