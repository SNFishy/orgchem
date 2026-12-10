---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 8
page: "simple"
tags: ["oc/ch08", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 8"]]})
```

> [!tabs]
> [[08 Source Notes|Source]] **Simple** [[08 Mechanisms|Mechanisms]] [[08 Flashcards|Flashcards]] [[08 Practice Questions|Questions]] [[08 Exam Paper|Paper]] [[08 Definitions|Defs]] [[08 Equations|Eqns]] [[07 Simple Notes|◀ 7]] [[09 Simple Notes|9 ▶]]

# 8 · Alkenes: Reactions and Synthesis (simple)

> [!lede]
> Short notes for chapter 8: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 8, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 8, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 8})
```

> [!oneline] In one sentence
> Alkenes are made by eliminations and react mainly by adding things across the C=C bond – X₂, HOX, H₂O, H₂, O, two OH groups, a CH₂ or another alkene – and for each addition you must know the reagent, which carbon gets what (regiochemistry) and from which face (syn or anti).

## Making alkenes (8.1)
Alkenes are usually made by an [[08 Definitions#Elimination reaction|elimination]], the reverse of addition.

- [[08 Definitions#Dehydrohalogenation|Dehydrohalogenation]]: alkyl halide + strong base (KOH in ethanol) → alkene + HX.
- [[08 Definitions#Dehydration|Dehydration]]: alcohol + strong acid (H₂SO₄ or H₃PO₄, warm) → alkene + H₂O.
- Mixtures are common: when there is more than one kind of neighbouring H, you get more than one alkene (and E/Z isomers).
- In cells, water is usually lost only when the OH is β to a C=O group (e.g. in fatty-acid synthesis).

Full mechanisms (E1, E2, E1cB) come in Chapter 11.

> [!why] Why it matters
> Every addition in this chapter has an elimination going the other way, so you can make the alkene you need and then add across it.

## Adding X₂: halogenation (8.2)
Br₂ and Cl₂ add across C=C to give 1,2-dihalides ([[08 Definitions#Halogenation|halogenation]]).

- The alkene π electrons attack Br₂; a three-membered [[08 Definitions#Bromonium ion|bromonium ion]] forms and Br⁻ is lost.
- Br⁻ then attacks from the opposite face to the bridging Br, so the two Br atoms add with [[08 Definitions#Anti stereochemistry|anti stereochemistry]].
- In rings this means only the trans product: cyclopentene → trans-1,2-dibromocyclopentane (racemic).
- An open carbocation could not explain this – it would give cis + trans.
- Marine organisms do the same thing with enzymes (haloperoxidases) that make "Br⁺".

![[mol-917237c77e.svg|220]]
*trans-1,2-dibromocyclopentane*

> [!why] Why it matters
> Bromine water decolourising is the classic test for C=C, and the bromonium ion is the model for several later mechanisms (halohydrins, oxymercuration, epoxide opening).

## Halohydrins: adding HO–X (8.3)
If water is present, it outcompetes Br⁻ for the bromonium ion, giving a [[08 Definitions#Halohydrin|halohydrin]] (Br and OH on neighbouring carbons).

- Reagent: Br₂/H₂O, or more safely NBS in aqueous DMSO.
- Water attacks the **more substituted** carbon (it carries more of the + charge), so OH goes there and Br to the less substituted carbon – Markovnikov orientation.
- Addition is anti (trans in rings).
- Aromatic rings do not react under these conditions.

![[mol-fa36151997.svg|229]]
*1-bromopropan-2-ol from propene*

> [!why] Why it matters
> It shows that the intermediate can be "intercepted" by any nucleophile present – the idea behind many cyclisations in natural-product chemistry.

## Hydration by oxymercuration (8.4)
[[08 Definitions#Hydration|Hydration]] means adding H–OH.

- **Acid-catalysed** (H₂SO₄/H₂O or steam + H₃PO₄): carbocation mechanism, Markovnikov, used industrially for ethanol; needs harsh conditions and carbocations can rearrange.
- **[[08 Definitions#Oxymercuration–demercuration|Oxymercuration–demercuration]]**: (1) Hg(OAc)₂, H₂O/THF; (2) NaBH₄.
  - Hg²⁺ forms a bridged [[08 Definitions#Mercurinium ion|mercurinium ion]] (like a bromonium ion), so no free carbocation and no rearrangement.
  - Water attacks the more substituted carbon → Markovnikov alcohol.
  - NaBH₄ replaces Hg by H.
- In cells, water adds only to C=C next to C=O (e.g. fumarate → malate).

> [!why] Why it matters
> Oxymercuration gives the Markovnikov alcohol cleanly – it is the partner of hydroboration, which gives the other alcohol.

## Hydration by hydroboration (8.5)
[[08 Definitions#Hydroboration|Hydroboration]]–oxidation: (1) BH₃ in THF; (2) H₂O₂, NaOH(aq).

- BH₃ has only 6 valence electrons, so it is a Lewis acid (stabilised as BH₃·THF). One BH₃ adds to three alkenes.
- The B–H adds in **one concerted step** through a four-centre transition state – no carbocation.
- Boron goes to the **less substituted, less hindered** carbon; H to the more substituted one.
- H and B add to the same face: [[08 Definitions#Syn stereochemistry|syn stereochemistry]].
- Oxidation swaps B for OH in the same position (retention).
- Net result: **non-Markovnikov, syn** addition of H–OH. 1-Methylcyclopentene → trans-2-methylcyclopentanol.

![[mol-b98dd0be5e.svg|220]]
*trans-2-methylcyclopentanol*

> [!why] Why it matters
> Choosing between oxymercuration and hydroboration lets you put the OH on whichever alkene carbon you want.

## Reduction: hydrogenation (8.6)
H₂ with a metal catalyst (Pd/C, or PtO₂ "Adams' catalyst") turns alkenes into alkanes – [[08 Definitions#Catalytic hydrogenation|catalytic hydrogenation]].

- It is a [[08 Definitions#Reduction|reduction]]: carbon gains bonds to H.
- It happens on the metal surface ([[08 Definitions#Heterogeneous reaction|heterogeneous]]); both H atoms come from the surface, so addition is **syn**, from the less hindered face.
- Selective: C=O, esters, nitriles and aromatic rings survive normal conditions.
- Partial hydrogenation of vegetable oils makes margarine but can isomerise cis C=C into unhealthy trans fats.
- In cells, NADPH adds a hydride to a C=C next to C=O, then an acid adds H⁺.

> [!why] Why it matters
> Counting the moles of H₂ absorbed tells you how many C=C bonds an unknown has.

## Oxidation: epoxides and diols (8.7)
In organic chemistry, [[08 Definitions#Oxidation|oxidation]] means carbon gains bonds to O (or N, X) or loses bonds to H.

- **Epoxidation**: a [[08 Definitions#Peroxyacid|peroxyacid]] (mCPBA) transfers one O in a single concerted step → [[08 Definitions#Epoxide|epoxide]] (oxirane). Syn, so cis alkene → cis epoxide.
- Halohydrin + base also gives an epoxide (internal SN2).
- **Anti diol**: epoxide + H₃O⁺ → trans-1,2-diol ([[08 Definitions#Glycol|glycol]]); water attacks from the back like Br⁻ on a bromonium ion.
- **Syn diol**: OsO₄ adds in one step to a [[08 Definitions#Cyclic osmate|cyclic osmate]]; NaHSO₃ (or catalytic OsO₄ + NMO) releases the cis diol.

![[mol-3fa687a149.svg|220]]
*cis-2,3-dimethyloxirane*

> [!why] Why it matters
> Two complementary [[08 Definitions#Hydroxylation|hydroxylation]] routes give the two diastereomeric diols – a key stereochemistry exam point.

## Oxidation: breaking the C=C (8.8)
Some oxidants split the C=C completely, turning each alkene carbon into a C=O.

- **[[08 Definitions#Ozonolysis|Ozonolysis]]**: O₃, then Zn/ethanoic acid. O₃ adds to give a [[08 Definitions#Molozonide|molozonide]], which rearranges to an [[08 Definitions#Ozonide|ozonide]]; Zn reduces it. R₂C= → ketone, RCH= → aldehyde, H₂C= → methanal.
- **Acidified KMnO₄**: harsher; RCH= → carboxylic acid, H₂C= → CO₂.
- **Diol + HIO₄**: cleaves a 1,2-diol through a cyclic periodate.
- Work backwards: join the two C=O carbons with a double bond to find the alkene.

> [!why] Why it matters
> Ozonolysis fragments reveal where the C=C was – the classic structure-determination tool before NMR.

## Carbenes and cyclopropanes (8.9)
A [[08 Definitions#Carbene, R2C|carbene]] R₂C: has a carbon with only six electrons; it adds to C=C to make a cyclopropane.

- CHCl₃ + KOH: OH⁻ removes H⁺, then ⁻:CCl₃ loses Cl⁻ → :CCl₂ (sp², lone pair + empty p orbital, like a carbocation).
- The addition is one step and [[08 Definitions#Stereospecific|stereospecific]]: cis alkene → cis cyclopropane.
- [[08 Definitions#Simmons–Smith reaction|Simmons–Smith reaction]]: CH₂I₂ + Zn(Cu) makes the [[08 Definitions#Carbenoid|carbenoid]] ICH₂ZnI, which adds a plain CH₂.

![[mol-81d837caf0.svg|229]]
*bicyclo[4.1.0]heptane from cyclohexene*

> [!why] Why it matters
> It is the main way to build three-membered carbon rings, and a first example of a cycloaddition (Chapter 30).

## Radical addition: chain-growth polymers (8.10)
A [[08 Definitions#Polymer|polymer]] is a giant molecule made from many [[08 Definitions#Monomer|monomer]] units. Alkenes give [[08 Definitions#Chain-growth polymer|chain-growth polymers]].

- **Initiation**: benzoyl peroxide's weak O–O bond breaks (heat); the radical loses CO₂ → Ph•, which adds to ethene.
- **Propagation**: the carbon radical adds to another ethene, again and again.
- **Termination**: two radicals combine (or disproportionate).
- [[08 Definitions#Vinyl monomer|Vinyl monomers]] H₂C=CHX add so that the more stable (more substituted) radical forms, giving X on every other carbon.
- Examples: poly(propene), PVC, polystyrene, PTFE, PMMA.

![[mol-927cb5b761.svg|338]]
*section of PVC*

> [!why] Why it matters
> Addition polymers are among the largest-volume chemicals made; drawing repeat units from monomers (and back) is a standard exam skill.

## Radicals in biology (8.11)
- In a flask, radical reactions are hard to control: each new radical keeps reacting.
- In an enzyme only one molecule is held in a fixed position, so radical steps can be precise.
- Prostaglandin synthesis: an Fe–O• radical takes an H from C13 of arachidonic acid; the radical adds O₂, the peroxyl radical adds to a C=C, a carbon radical cyclises onto another C=C, and a second O₂ adds – one enzyme does it all.

> [!why] Why it matters
> Aspirin and ibuprofen work by blocking this enzyme (cyclooxygenase).

## Stereochemistry of additions (8.12–8.13)
- If **achiral** reactants make a new chirality centre, the product is a [[08 Definitions#Racemic mixture|racemic mixture]]: the planar carbocation is attacked equally from both faces (but-1-ene + H₂O → (±)-butan-2-ol).
- If the reactant is **chiral** (e.g. (R)-4-methylhex-1-ene), its two faces are not equivalent: two **diastereomers** form in unequal amounts, and the mixture is optically active.
- Enzymes provide a chiral environment, so even a [[08 Definitions#Prochiral|prochiral]] substrate (cis-aconitate) gives one enantiomer.
- Optical activity cannot appear from nowhere.

> [!why] Why it matters
> Predicting "racemic or not" and "enantiomers or diastereomers" is a common stretch question.

## Terpenes (Chemistry Matters)
- Essential oils are mostly terpenoids; hydrocarbon ones are [[08 Definitions#Terpene|terpenes]] and all contain C=C.
- The [[08 Definitions#Isoprene rule|isoprene rule]]: they are built from 5-carbon isoprene units joined head-to-tail (monoterpene C₁₀, sesquiterpene C₁₅…).
- Nature actually uses isopentenyl and dimethylallyl diphosphate.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/eb8fe3504f.sdf", "svg": "07 Molecules/_svg/eb8fe3504f.svg", "name": "myrcene", "role": "", "dashed": [], "note": "07 Molecules/myrcene"}], "h": 230})
```


> [!why] Why it matters
> Many ozonolysis and hydrogenation puzzles (α-terpinene, limonene) are terpenes.

## Common mistakes

> [!mistake] Putting OH on the wrong carbon in hydroboration
> Writing the Markovnikov alcohol from BH₃/H₂O₂ → boron (and so OH) goes to the **less** substituted carbon; oxymercuration and acid hydration give the more substituted alcohol.

> [!mistake] Showing a free carbocation in Br₂ addition
> Drawing Br⁺ adding to give an open carbocation → draw the bridged bromonium ion; it is what makes the addition anti.

> [!mistake] Mixing up syn and anti diols
> Saying OsO₄ gives the trans diol → OsO₄ is syn (cis diol); epoxidation then H₃O⁺ is anti (trans diol).

> [!mistake] Forgetting stereochemistry in hydroboration of rings
> Drawing cis-2-methylcyclohexanol from 1-methylcyclohexene → H and B add syn, so the CH₃ and OH end up **trans**.

> [!mistake] Halohydrin regiochemistry back to front
> Putting Br on the more substituted carbon → water (the nucleophile) attacks the more substituted carbon; Br stays on the less substituted one.

> [!mistake] Over-cleaving or under-cleaving in ozonolysis
> Expecting carboxylic acids from O₃/Zn → reductive ozonolysis stops at aldehydes/ketones; only acidic KMnO₄ gives acids (and CO₂ from =CH₂).

> [!mistake] Hydrogenating the benzene ring
> Adding H₂ to an aromatic ring with Pd/C at room temperature → aromatic rings survive; only the C=C (alkene) is reduced.

> [!mistake] Claiming an optically active product from achiral reactants
> Writing (R)-butan-2-ol from but-1-ene + H₂O → achiral reactants give a racemate; only chiral reactants or enzymes can give optical activity.

> [!mistake] Drawing the polymer with the double bond still present
> Leaving C=C in the repeat unit or putting the substituent on every carbon → the C=C becomes C–C, and a vinyl monomer puts X on every second carbon.

## Links to related chapters
- [[07 Simple Notes|07 · Alkenes: Structure and Reactivity]]: HX addition, Markovnikov's rule and carbocation stability underpin this chapter.
- [[05 Simple Notes|05 · Stereochemistry at Tetrahedral Centers]]: enantiomers, diastereomers, meso compounds and racemates for syn/anti products.
- [[09 Simple Notes|09 · Alkynes: An Introduction to Organic Synthesis]]: the same additions applied to C≡C, plus multistep synthesis.
- [[11 Simple Notes|11 · Reactions of Alkyl Halides: Nucleophilic Substitutions and Eliminations]]: full E1/E2 mechanisms for making alkenes, and SN2 behind epoxide opening.
- [[18 Simple Notes|18 · Ethers and Epoxides; Thiols and Sulfides]]: more epoxide chemistry.
- [[31 Simple Notes|31 · Synthetic Polymers]]: chain-growth polymers in depth.


## Data you'll use
[[T4.6 Bond lengths and bond energies]] · [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T7.7 Properties of polymers]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 8})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 8, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
