---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 30
page: "simple"
tags: ["oc/ch30", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 30"]]})
```

> [!tabs]
> [[30 Source Notes|Source]] **Simple** [[30 Mechanisms|Mechanisms]] [[30 Flashcards|Flashcards]] [[30 Practice Questions|Questions]] [[30 Exam Paper|Paper]] [[30 Definitions|Defs]] [[30 Equations|Eqns]] [[29 Simple Notes|◀ 29]] [[31 Simple Notes|31 ▶]]

# 30 · Orbitals and Organic Chemistry: Pericyclic Reactions (simple)

> [!lede]
> Notes for chapter 30: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 30, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 30, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 30})
```

> [!oneline] In one sentence
> Pericyclic reactions – electrocyclic ring-closures and openings, cycloadditions and sigmatropic shifts – happen in one concerted step through a cyclic transition state, and whether they work, and with what stereochemistry, is decided by the symmetry of the frontier orbitals, summed up by counting electron pairs and asking "heat or light?".

## A third kind of mechanism (introduction)
Most reactions you have met are **polar** (a nucleophile gives two electrons to an electrophile) or **radical** (each partner gives one electron). A [[30 Definitions#Pericyclic reaction|pericyclic reaction]] is different:

- it is [[30 Definitions#Concerted reaction|concerted]] – every bond change happens at once, with no intermediate;
- the electrons move round a **closed loop** of atoms (a cyclic transition state);
- it is hardly affected by solvent, acids, bases or catalysts – only by **heat** or **light**.

Before the 1960s these were called "no-mechanism reactions" because curly-arrow thinking could not say why some worked and others did not. The answer came from molecular orbitals.

There are three families: **electrocyclic reactions**, **cycloadditions** and **sigmatropic rearrangements**.

<!-- oc-more -->
Most reactions you have met are polar (electron pairs moving from nucleophile to electrophile) or radical (single electrons). Pericyclic reactions are a third kind: all the bonds break and form at the same time, in a single step, through a cyclic transition state, with no intermediates.

They include the Diels–Alder reaction, electrocyclic ring closures and sigmatropic rearrangements. They are highly stereospecific, and their outcome is controlled by the symmetry of the molecular orbitals involved.

> [!why] Why it matters
> The Diels–Alder, Claisen and Cope reactions are among the most useful ring- and C–C-bond-forming reactions in synthesis, and your skin uses a pericyclic reaction to make vitamin D.

## Molecular orbitals of conjugated π systems (30.1)
- In a conjugated polyene, *n* p orbitals combine into *n* π [[30 Definitions#Molecular orbital (MO)|molecular orbitals]], ψ₁, ψ₂, ….
- Each MO has one more [[30 Definitions#Node|node]] than the one below; fewer nodes = lower energy. The lower half are [[30 Definitions#Bonding molecular orbital|bonding]], the upper half [[30 Definitions#Antibonding molecular orbital|antibonding]] (marked *).
- Ethene: ψ₁ (bonding), ψ₂* (antibonding). Butadiene: ψ₁, ψ₂ | ψ₃*, ψ₄*. Hexatriene: ψ₁–ψ₃ | ψ₄*–ψ₆*.
- In the [[30 Definitions#Ground state|ground state]] electrons fill the bonding MOs. UV light promotes one electron up one level, giving the [[30 Definitions#Excited state|excited state]].
- The [[30 Definitions#Woodward–Hoffmann rules|Woodward–Hoffmann rules]] say a pericyclic reaction is [[30 Definitions#Symmetry-allowed, symmetry-disallowed|symmetry-allowed]] only if the orbital lobes that meet in the TS have the same sign; otherwise it is [[30 Definitions#Symmetry-allowed, symmetry-disallowed|symmetry-disallowed]].
- Fukui's shortcut: just look at the [[30 Definitions#Frontier orbitals|frontier orbitals]] – the [[30 Definitions#Highest occupied molecular orbital (HOMO)|HOMO]] and the [[30 Definitions#Lowest unoccupied molecular orbital (LUMO)|LUMO]].

<!-- oc-more -->
In a conjugated π system, the p orbitals combine to form a set of molecular orbitals, as many as there are p orbitals. Ethene has two (π and π*); butadiene has four; hexatriene has six. Each higher orbital has one more node (a change of sign).

The two most important orbitals are the highest occupied (HOMO) and the lowest unoccupied (LUMO). Pericyclic reactions can be understood by looking at the symmetry of the HOMO: whether its end lobes have the same sign or opposite signs.

> [!why] Why it matters
> The HOMO holds the most loosely held electrons – the ones that move in the reaction – so the sign pattern of its end lobes predicts the stereochemistry.

## Electrocyclic reactions (30.2)
An [[30 Definitions#Electrocyclic reaction|electrocyclic reaction]] joins the two ends of a conjugated polyene with a new σ bond (or the reverse, ring-opening):

- hexatriene ⇌ cyclohexa-1,3-diene (equilibrium favours the **ring**);
- buta-1,3-diene ⇌ cyclobutene (equilibrium favours the **open diene**, because cyclobutene is strained).

![[mol-1c5286f9df.svg|301]]
*(2E,4Z,6E)-octa-2,4,6-triene*

The striking thing is the stereochemistry. To make the new σ bond, the two end p orbitals must turn 90° so that lobes of the **same sign** meet:

- like lobes on the **same side** → ends rotate in opposite directions: [[30 Definitions#Disrotatory|disrotatory]];
- like lobes on **opposite sides** → ends rotate the same way: [[30 Definitions#Conrotatory|conrotatory]].

<!-- oc-more -->
In an electrocyclic reaction, a conjugated polyene closes into a ring, forming one new σ bond between its ends (or the reverse: a ring opens). For example, hexa-1,3,5-triene closes to cyclohexa-1,3-diene.

To form the new bond, the end p orbitals must rotate so that lobes of the same sign overlap. They can rotate in the same direction (conrotatory) or opposite directions (disrotatory). Which one happens decides the stereochemistry of the product.

> [!why] Why it matters
> Disrotatory vs conrotatory decides whether two substituents end up cis or trans on the new ring – a completely stereospecific outcome.

## Thermal electrocyclic reactions (30.3)
For a [[30 Definitions#Thermal reaction|thermal reaction]] use the ground-state HOMO.

- **Triene** (3 pairs): HOMO ψ₃ has like lobes on the same side → **disrotatory**. (2E,4Z,6E)-Octatriene → *cis*-5,6-dimethylcyclohexa-1,3-diene; (2E,4Z,6Z) → *trans*.
- **Diene** (2 pairs): HOMO ψ₂ has like lobes on opposite sides → **conrotatory**. Seen as ring-opening: *trans*-3,4-dimethylcyclobutene → (2E,4E)-hexa-2,4-diene; *cis* → (2E,4Z).
- General rule: even number of electron pairs → conrotatory; odd → disrotatory.

![[mech-ch30-octatriene-thermal-electrocyclisation-s1-a2ae23c2a5.svg]]

<!-- oc-more -->
When the reaction is driven by heat, the HOMO of the ground state controls it. For a system with 4n π electrons (such as butadiene), the HOMO's end lobes have opposite signs, so the ends must rotate in the same direction: conrotatory. For 4n + 2 π electrons (such as hexatriene), the ends must rotate in opposite directions: disrotatory.

So the geometry of the starting polyene predicts whether the substituents end up cis or trans in the ring.

> [!why] Why it matters
> If two conrotatory paths are both allowed, the one that puts bulky groups "outside" wins (Problem 30-3) – the rules say what is allowed, sterics say which allowed path is used.

## Photochemical electrocyclic reactions (30.4)
In a [[30 Definitions#Photochemical reactions|photochemical reaction]], light promotes an electron so the **old LUMO becomes the new HOMO**, and its end lobes have the *opposite* symmetry.

- (2E,4Z,6E)-Octatriene + hν → conrotatory → *trans*-dimethylcyclohexadiene.
- (2E,4E)-Hexadiene + hν → disrotatory → *cis*-3,4-dimethylcyclobutene.
- Thermal and photochemical reactions of the same polyene **always** give opposite stereochemistry.

| electron pairs | thermal | photochemical |
|---|---|---|
| even | conrotatory | disrotatory |
| odd | disrotatory | conrotatory |

<!-- oc-more -->
When light is used instead of heat, an electron is promoted from the HOMO to the LUMO, which becomes the new HOMO. Its end lobes have the opposite symmetry to the ground-state HOMO.

As a result, the rules reverse: 4n systems react disrotatory and 4n + 2 systems conrotatory under light. So heat and light give different stereoisomers from the same starting material.

> [!why] Why it matters
> Light lets you make the "forbidden" isomer or a strained ring that heating cannot give.

## Cycloadditions (30.5–30.6)
A [[30 Definitions#Cycloaddition reaction|cycloaddition reaction]] joins two π systems into a ring, forming two σ bonds. The HOMO of one partner must overlap with the LUMO of the other at **both** ends.

- [[30 Definitions#Suprafacial|Suprafacial]]: both new bonds form on the same face of a component. [[30 Definitions#Antarafacial|Antarafacial]]: on opposite faces – needs a twist, so it is rare for small π systems.
- **[4 + 2] [[30 Definitions#Diels–Alder reaction|Diels–Alder]]** (3 pairs): suprafacial, thermally allowed, easy, stereospecific – butadiene + diethyl maleate gives only the *cis*-diester; fumarate gives only *trans*.
- **[2 + 2]** (2 pairs): thermally it would need antarafacial geometry → not seen. With light it is suprafacial → the best way to make cyclobutanes (e.g. cyclohexenone + 2-methylpropene).

![[mol-37210fdfd9.svg|276]]
*photochemical [2 + 2] product*

<!-- oc-more -->
In a cycloaddition, two π systems join to form a ring, making two new σ bonds at once. The Diels–Alder reaction is a [4 + 2] cycloaddition between a diene (4 π electrons) and an alkene (2 π electrons). It works easily with heat because the HOMO of one partner and the LUMO of the other overlap in phase at both ends (suprafacial on both components).

A [2 + 2] cycloaddition of two alkenes does not happen with heat, because the orbitals do not match. Under light, however, [2 + 2] cycloadditions do work, making four-membered rings.

> [!why] Why it matters
> This is why heat makes six-membered rings by cycloaddition but you need light for four-membered rings.

## Sigmatropic rearrangements (30.7)
In a [[30 Definitions#Sigmatropic reaction|sigmatropic rearrangement]] a σ-bonded atom or group moves along a π system: one σ bond breaks, the π bonds shift, a new σ bond forms.

- The [[30 Definitions#Order of a sigmatropic rearrangement|order]] [x,y]: number each fragment from the breaking σ bond (that atom = 1); x and y are the atoms joined by the new bond.
- [1,5] H shift: H (position 1) moves to C5 of a pentadienyl unit. [3,3]: atom 3 of one allyl-type unit bonds to atom 3 of the other.
- Suprafacial = the group stays on the same face; antarafacial = it crosses to the other face.
- The rules are the **same as for cycloadditions**: count electron pairs, then thermal/light.

<!-- oc-more -->
In a sigmatropic rearrangement, a σ bond moves across a π system to a new position, and the π bonds shift to compensate. They are labelled [i,j] by how many atoms each end of the bond moves.

They can be suprafacial (the migrating group stays on the same face) or antarafacial (it moves to the opposite face). As with other pericyclic reactions, orbital symmetry decides which is allowed with heat or light.

> [!why] Why it matters
> Sigmatropic shifts explain "impossible" isotope scrambling and give powerful C–C bond-forming reactions.

## Examples: H shifts, Claisen and Cope (30.8)
- **[[30 Definitions#1,5-Hydrogen shift|1,5-H shifts]]** (3 pairs, suprafacial) are fast: 5-methylcyclopenta-1,3-diene scrambles to 1- and 2-methyl isomers at room temperature. Thermal [1,3] H shifts would have to be antarafacial – never seen.
- **[[30 Definitions#Claisen rearrangement|Claisen]]** [3,3]: allyl phenyl ether → 6-allylcyclohexa-2,4-dienone → tautomerises to *o*-allylphenol. The allyl group is **flipped** (¹⁴C label on O–CH₂ ends on the =CH₂). Allyl vinyl ethers give γ,δ-unsaturated carbonyls.
- **[[30 Definitions#Cope rearrangement|Cope]]** [3,3]: one hexa-1,5-diene → another.
- **[[30 Definitions#Oxy-Cope rearrangement|Oxy-Cope]]**: KH makes an alkoxide; Cope gives an enolate; acid gives a carbonyl – irreversible.
- **Biology**: chorismate mutase catalyses a Claisen rearrangement, chorismate → prephenate, on the way to phenylalanine and tyrosine.

![[mech-ch30-claisen-allyl-phenyl-ether-s1-7a3c316787.svg]]
![[mech-ch30-claisen-allyl-phenyl-ether-s2-4371b7522a.svg]]
![[mech-ch30-claisen-allyl-phenyl-ether-s3-1bb8638ac3.svg]]

<!-- oc-more -->
A [1,5] hydrogen shift moves an H from one end of a diene system to the other, suprafacially, on heating. The Cope rearrangement is a [3,3] shift in a 1,5-diene, and the Claisen rearrangement is a [3,3] shift in an allyl vinyl ether or allyl aryl ether, giving a C=O compound.

Both [3,3] shifts go through a chair-like six-membered transition state, which makes their stereochemistry predictable.

> [!why] Why it matters
> The Claisen, Cope and Diels–Alder reactions together account for thousands of syntheses of natural products and drugs.

## One rule for everything (30.9)
Count the electron pairs (bonds) that reorganise, then use [[30 Definitions#The Electrons Circle Around (TECA)|TECA]]: **T**hermal + **E**ven → **C**onrotatory or **A**ntarafacial.

- Change heat → light: flip the answer.
- Change even → odd: flip the answer.
- Change both: no change.

| electron pairs | thermal | photochemical |
|---|---|---|
| even | antarafacial / conrotatory | suprafacial / disrotatory |
| odd | suprafacial / disrotatory | antarafacial / conrotatory |

<!-- oc-more -->
All pericyclic reactions follow one simple rule. Count the electron pairs involved. With heat, a reaction with an odd number of pairs (4n + 2 electrons) is allowed if all components react suprafacially; with an even number (4n electrons), one component must react antarafacially. Light reverses this.

This one rule predicts the outcome of electrocyclic reactions, cycloadditions and sigmatropic rearrangements, without drawing every orbital.

> [!why] Why it matters
> One table predicts the stereochemistry of literally thousands of reactions – the exam just needs you to count pairs correctly.

## Vitamin D, the sunshine vitamin (Chemistry Matters)
- 7-Dehydrocholesterol in the skin absorbs UVB (295–300 nm). Ring B (a cyclohexa-1,3-diene) opens by a **photochemical electrocyclic ring-opening** (3 pairs, light → conrotatory) to give previtamin D.
- A **thermal [1,7] H shift** (4 pairs, heat → antarafacial – possible because the long chain can twist) then gives [[30 Definitions#Vitamin D|vitamin D₃]] (cholecalciferol).
- The liver and kidney add two OH groups to make the active hormone, which controls calcium uptake; lack of it causes rickets.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/22f79e7d43.sdf", "svg": "07 Molecules/_svg/22f79e7d43.svg", "name": "vitamin D3 (cholecalciferol, stereochemistry not shown)", "role": "", "dashed": [], "note": "07 Molecules/vitamin D3 (cholecalciferol, stereochemistry not shown)"}], "h": 230})
```


> [!why] Why it matters
> One of the very few pericyclic reactions in living things – and a reason short winter days can lead to vitamin D deficiency.

## Common mistakes

> [!mistake] Counting electrons instead of electron pairs
> TECA uses the number of electron **pairs** (bonds that move), not electrons. A Diels–Alder reaction has 6 π electrons = **3** pairs (odd).

> [!mistake] Forgetting the σ bond in sigmatropic and ring-opening reactions
> The σ bond that breaks counts as a pair. A [1,5] H shift = 2 π bonds + 1 σ bond = 3 pairs; cyclobutene ring-opening = 1 π + 1 σ = 2 pairs.

> [!mistake] Using the ground-state HOMO for a photochemical reaction
> Under light the HOMO is the old LUMO (one level up). Its end symmetry is opposite, so the stereochemistry flips.

> [!mistake] Thinking "symmetry-allowed" means "will happen"
> Allowed means the concerted path is possible. If the allowed path is geometrically impossible (e.g. conrotatory opening that would put a trans C=C in a small ring, or antarafacial [1,3] H shift) the reaction is very slow or goes another way.

> [!mistake] Mixing up which groups end up cis
> Draw the polyene in the reactive (U-shaped) conformation, mark substituents as "out" or "in", then rotate. Disrotatory: out + out → cis. Conrotatory: out + out → trans.

> [!mistake] Numbering a sigmatropic shift from the ends of the molecule
> Number each fragment **from the σ bond that breaks** (atoms on that bond = 1). The Claisen of allyl phenyl ether is [3,3], not [1,5].

> [!mistake] Stopping the aromatic Claisen at the dienone
> The [3,3] step gives a non-aromatic cyclohexadienone; it then tautomerises to the phenol. If both ortho positions carry substituents, a second [3,3] (Cope) shift moves the allyl group to the para position.

> [!mistake] Calling a photochemical [2 + 2] reaction "thermal"
> Two alkenes do not give a cyclobutane on heating – the suprafacial path is forbidden thermally. Always write hν over the arrow.

## Links to related chapters
- [[14 Simple Notes|14 · Conjugated Compounds and Ultraviolet Spectroscopy]]: MOs of butadiene, the Diels–Alder reaction and UV excitation (HOMO → LUMO).
- [[01 Simple Notes|01 · Structure and Bonding]]: molecular orbital theory, bonding and antibonding orbitals.
- [[18 Simple Notes|18 · Ethers and Epoxides; Thiols and Sulfides]]: the Claisen rearrangement of allyl aryl ethers was first met as an ether reaction.
- [[22 Simple Notes|22 · Carbonyl Alpha-Substitution Reactions]]: keto–enol tautomerism, which finishes the Claisen and oxy-Cope reactions.
- [[29 Simple Notes|29 · The Organic Chemistry of Metabolic Pathways]]: transamination that turns phenylpyruvate (from prephenate) into phenylalanine.
- [[27 Simple Notes|27 · Biomolecules: Lipids]]: steroids such as 7-dehydrocholesterol, the precursor of vitamin D.


## Data you'll use
[[T1.6 Physical constants]] · [[T3.1 The electromagnetic spectrum]] · [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T4.6 Bond lengths and bond energies]] · [[T2.1 Atomic masses, sizes and abundances]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 30})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 30, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
