---
cssclasses: ["oc-wide", "oc-tool", "oc-site"]
tags: ["oc/study-tools"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Pericyclic Reactions"]]})
```

> [!subnav]
> [[Chapters|Overview]] [[All Definitions|Definitions]] [[All Equations|Equations]] [[Mechanism Index|Mechanisms]] [[Molecule Index|Molecules]] **Pericyclic**

# Pericyclic Reactions and Frontier Orbitals

> [!lede]
> Frontier-orbital explanations of every pericyclic reaction in chapters 14 and 30, with worked examples and graded practice

> [!about]- How this page works
> A university course expects you to predict the stereochemistry of a pericyclic reaction **and** justify it with orbital pictures. This page teaches the method step by step, with diagrams drawn from the same Hückel orbitals as the book's Figures 30.2 and 30.3. Every rule and example here comes from [[30 Source Notes#30.1 Molecular Orbitals of Conjugated Pi Systems|chapter 30]] and [[14 Source Notes#14.4 The Diels–Alder Cycloaddition Reaction|chapter 14 (Diels–Alder)]], so you can check anything against the book.

## How to use this page
1. Work through Parts 1–5 in order. Each part ends with a **check yourself** question.
2. Then do the practice set at the bottom. It is in five levels: 1 is recognising and counting, 5 is multi-step problems that link several ideas. Answers are folded: try first, then click to open.
3. Use the [[30 Source Notes#30.9 A Summary of Rules for Pericyclic Reactions|TECA]] rule as a final check, but always be ready to draw the orbitals: exam questions usually say "explain using frontier orbitals".

## Part 1 · π molecular orbitals of conjugated systems
*Book: [[14 Source Notes#14.1 Stability of Conjugated Dienes: Molecular Orbital Theory|14.1]], [[30 Source Notes#30.1 Molecular Orbitals of Conjugated Pi Systems|30.1]]*

Combining **n** p orbitals gives **n** π molecular orbitals. They follow four patterns you can use to draw any of them without calculation:

| Pattern | What it means |
|---|---|
| Number of MOs | n p orbitals → n MOs, ψ₁ (lowest) to ψₙ (highest) |
| Nodes | ψₖ has **k − 1** nodes between the nuclei; more nodes = higher energy |
| Bonding vs antibonding | the lower half (ψ₁ … ψₙ/₂) are bonding, the upper half (marked *) are antibonding |
| Terminal lobes | going up the ladder, the two **end** lobes alternate: same phase on the same face (ψ₁), opposite (ψ₂), same (ψ₃), … |

The last row is the one that matters for pericyclic reactions, because only the **terminal** lobes form or break bonds.

![[07 Molecules/_svg/fmo-ethylene.svg|520]]

![[07 Molecules/_svg/fmo-butadiene.svg|620]]

![[07 Molecules/_svg/fmo-hexatriene.svg|720]]

**Filling the orbitals.** Each carbon gives one π electron, so ethylene has 2, butadiene 4 and hexatriene 6. They fill from the bottom, two per orbital. The **HOMO** is the highest filled orbital and the **LUMO** the lowest empty one. Absorbing UV light (hν) promotes one electron from the HOMO to the LUMO, so in the **excited state** the old LUMO becomes the new HOMO, with a different terminal symmetry. That single change is why thermal and photochemical reactions give opposite stereochemistry.

| | Ground-state HOMO | Ground-state LUMO | Excited-state HOMO |
|---|---|---|---|
| Ethylene | ψ₁ | ψ₂* | ψ₂* |
| Buta-1,3-diene | ψ₂ | ψ₃* | ψ₃* |
| Hexa-1,3,5-triene | ψ₃ | ψ₄* | ψ₄* |

> [!question]- Check yourself: octa-1,3,5,7-tetraene has 8 π MOs. Which is its ground-state HOMO, and are its terminal lobes in phase on the same face?
> ψ₄. Using the alternation (ψ₁ same, ψ₂ opposite, ψ₃ same, ψ₄ opposite), ψ₄ has the end lobes of the same phase on **opposite** faces, like butadiene's ψ₂. That is why an 8-electron system behaves like a 4-electron one (both have an even number of electron pairs).

## Part 2 · Electrocyclic reactions
*Book: [[30 Source Notes#30.2 Electrocyclic Reactions|30.2]], [[30 Source Notes#30.3 Stereochemistry of Thermal Electrocyclic Reactions|30.3]], [[30 Source Notes#30.4 Photochemical Electrocyclic Reactions|30.4]]*

An **electrocyclic reaction** closes a conjugated polyene into a ring (one π bond becomes a new σ bond between the two ends), or runs the same process in reverse. Hexatrienes close to cyclohexadienes; cyclobutenes open to butadienes (the strained ring is less stable, so the equilibrium lies on the open side).

**The method (Fukui).** Look only at the HOMO, and only at its two terminal lobes:
1. Find the HOMO: ground state for heat (Δ), excited state for light (hν).
2. If lobes of the same phase are on the **same face**, the ends must turn in opposite directions to bring them together: **disrotatory**.
3. If lobes of the same phase are on **opposite faces**, both ends must turn the same way: **conrotatory**.

![[07 Molecules/_svg/fmo-rotation.svg|900]]

| Electron pairs (π bonds involved) | Thermal | Photochemical |
|---|---|---|
| Even (2: dienes, 4: tetraenes) | conrotatory | disrotatory |
| Odd (3: trienes) | disrotatory | conrotatory |

*(This is the book's Table 30.1.)*

**From rotation to cis/trans.** For a polyene with a substituent at each end, call a terminal group "outside" if it points away from the chain (an *E* double bond at the end) and "inside" if it points in (*Z*). Making a model shows:

| Ends | Disrotatory gives | Conrotatory gives |
|---|---|---|
| both outside, or both inside | cis | trans |
| one outside, one inside | trans | cis |

### Worked example 2.1: octatriene, heat or light
(2E,4Z,6E)-Octa-2,4,6-triene ![[07 Molecules/_svg/u-164dd8fe5bc1.svg|220]]

- 6 π electrons, 3 pairs (odd). **Heat:** HOMO ψ₃, ends in phase on the same face → **disrotatory**. Both methyls are "outside" (2E, 6E), so disrotatory gives **cis-5,6-dimethylcyclohexa-1,3-diene** ![[07 Molecules/_svg/u-a8d58ed4e57c.svg|150]]
- **Light:** one electron moves to ψ₄*, which becomes the HOMO. Its ends are out of phase on the same face → **conrotatory** → **trans-5,6-dimethylcyclohexa-1,3-diene** ![[07 Molecules/_svg/u-05b279c67356.svg|150]]

### Worked example 2.2: opening a cyclobutene
trans-3,4-Dimethylcyclobutene ![[07 Molecules/_svg/u-4fbf5c6c1601.svg|130]] on heating.

- Work backwards from the diene it gives: butadiene, 4 π electrons, 2 pairs (even) → thermal reaction is **conrotatory** (the opening follows the same path as the closing, in reverse).
- Conrotatory opening of the trans isomer turns both methyls outward → **(2E,4E)-hexa-2,4-diene** ![[07 Molecules/_svg/u-f8466f3528fa.svg|180]]
- The cis isomer can only give one outside and one inside methyl → (2E,4Z)-hexa-2,4-diene ![[07 Molecules/_svg/u-9aeb0856c747.svg|180]]
- Conrotatory opening of the trans isomer could also turn both methyls *inward* to give (2Z,4Z)-hexa-2,4-diene. That is also symmetry-allowed, but two inward methyls clash, so only the more stable (2E,4E) product forms (book Problem 30-3).

> [!question]- Check yourself: what does (2E,4Z,6Z)-octa-2,4,6-triene give on heating?
> 3 pairs, thermal → disrotatory. One methyl outside (2E), one inside (6Z) → **trans**-5,6-dimethylcyclohexa-1,3-diene. (Book Figure 30.6.)

## Part 3 · Cycloadditions
*Book: [[14 Source Notes#14.4 The Diels–Alder Cycloaddition Reaction|14.4]], [[14 Source Notes#14.5 Characteristics of the Diels–Alder Reaction|14.5]], [[30 Source Notes#30.5 Cycloaddition Reactions|30.5]], [[30 Source Notes#30.6 Stereochemistry of Cycloadditions|30.6]]*

In a **cycloaddition** two π systems join at both ends to form a ring. Label it by the number of π electrons each partner brings: the Diels–Alder reaction is [4 + 2], two alkenes would be [2 + 2].

**The method.** Electrons flow from the HOMO of one partner into the LUMO of the other. Put one partner over the other and check whether **both** pairs of terminal lobes can overlap in phase:
- If both ends bond with each partner reacting on one face: **suprafacial**. This is easy for small rings.
- If one partner would have to use opposite faces at its two ends (it would need to twist): **antarafacial**. This is geometrically very hard for small π systems.

![[07 Molecules/_svg/fmo-cyclo.svg|900]]

- **[4 + 2], heat:** the diene LUMO ψ₃* and alkene HOMO ψ₁ match at both ends → suprafacial and allowed. The Diels–Alder reaction goes easily on warming. (Using the diene HOMO ψ₂ with the alkene LUMO ψ₂* gives the same answer.)
- **[2 + 2], heat:** the ground-state HOMO ψ₁ and LUMO ψ₂* match at one end only. A suprafacial reaction is forbidden and the antarafacial one is too strained, so concerted thermal [2 + 2] reactions are not seen.
- **[2 + 2], hν:** in the excited alkene the HOMO is ψ₂*, which matches the other alkene's LUMO at both ends → suprafacial and allowed. Photochemical [2 + 2] is a good way to make cyclobutanes (especially from α,β-unsaturated ketones).

| Electron pairs | Thermal | Photochemical |
|---|---|---|
| Even ([2 + 2], [4 + 4]) | antarafacial | suprafacial |
| Odd ([4 + 2], [6 + 4]) | suprafacial | antarafacial |

*(This is the book's Table 30.2.)*

**Diels–Alder essentials from chapter 14** (all follow from a concerted, suprafacial reaction):
- The diene must be **s-cis** so that C1 and C4 can reach both dienophile carbons at once; cyclic dienes such as cyclopentadiene are locked s-cis and very reactive.
- The dienophile works best with electron-withdrawing groups (C=O, C≡N, CO₂R) conjugated to its C=C.
- **Stereospecific:** groups cis on the dienophile stay cis in the product; trans stay trans. The diene's two "outside" groups end up cis to each other.
- With cyclic dienes the **endo** product forms (the dienophile's substituents tuck under the diene).

### Worked example 3.1
Buta-1,3-diene + diethyl maleate (*cis*-diester) → only the **cis** product ![[07 Molecules/_svg/u-95a8571a34e5.svg|210]]. Diethyl fumarate (*trans*) gives only the **trans** product ![[07 Molecules/_svg/u-d0c5a69c144b.svg|210]]. Both new σ bonds form on the same face of the alkene at the same time, so there is no chance for rotation.

> [!question]- Check yourself: is the [6 + 4] reaction of cyclopentadiene (4 π) with tropone (cycloheptatrienone, 6 π) thermally suprafacial or antarafacial?
> 10 electrons = 5 pairs (odd), thermal → **suprafacial**, so it is allowed with both partners reacting on one face (book Problem 30-6).

## Part 4 · Sigmatropic rearrangements
*Book: [[30 Source Notes#30.7 Sigmatropic Rearrangements|30.7]], [[30 Source Notes#30.8 Some Examples of Sigmatropic Rearrangements|30.8]]*

In a **sigmatropic rearrangement** a σ bond moves across a π system: one σ bond breaks, the π bonds shift, and a new σ bond forms. The label **[i, j]** counts atoms from each end of the old σ bond to the atoms that form the new one (the atoms of the old bond are both numbered 1).

- **[1,5] H shift:** an H moves from C1 to C5 of a pentadienyl system. 6 electrons (one σ pair + two π pairs) = 3 pairs.
- **[3,3] shift:** the bond between atom 1 of one allyl unit and atom 1 of another breaks, and atoms 3 and 3 bond. The **Cope** (1,5-dienes) and **Claisen** (allyl vinyl or allyl aryl ethers) rearrangements are [3,3]. 3 pairs.

| Electron pairs | Thermal | Photochemical |
|---|---|---|
| Even | antarafacial | suprafacial |
| Odd | suprafacial | antarafacial |

*(This is the book's Table 30.3, identical to the cycloaddition rules.)* **Suprafacial** means the migrating group leaves and arrives on the same face of the π system; **antarafacial** means it crosses from one face to the other.

- **[1,5] H shifts** (3 pairs, thermal, suprafacial) happen easily, even at room temperature. 5-Methylcyclopenta-1,3-diene quickly becomes a mixture of the 1-, 2- and 5-methyl isomers.
- **[1,3] H shifts** (2 pairs) would need antarafacial migration: one H atom cannot reach from the top face to the bottom face across three atoms, so thermal [1,3] H shifts are unknown.
- **[1,7] H shifts** (4 pairs) are thermally antarafacial. That is possible because a seven-atom chain is long and flexible enough to twist (this is how previtamin D₃ becomes vitamin D₃, see [[30 Source Notes#Chemistry Matters|Chemistry Matters (ch. 30)]]).

### Worked example 4.1: Claisen rearrangement
Allyl phenyl ether ![[07 Molecules/_svg/u-99ea8cb210a8.svg|170]] on heating gives 2-allylphenol ![[07 Molecules/_svg/u-e7f77f7a9a99.svg|150]].

1. A six-membered cyclic transition state forms from O, the three allyl carbons and two ring carbons: the O–CH₂ bond breaks as a new C–C bond forms from the allyl group's far end to the ortho carbon. 3 pairs, thermal, suprafacial: allowed.
2. The first product is a non-aromatic 6-allylcyclohexa-2,4-dienone. It tautomerises (the ortho H moves to O) to the phenol, regaining aromaticity.
3. Evidence: with ¹⁴C on the allyl carbon bonded to O, the label ends up on the terminal =CH₂ of the product. The allyl group is "turned round", exactly as a [3,3] shift requires.

### Worked example 4.2: Cope rearrangement
3-Methylhexa-1,5-diene ![[07 Molecules/_svg/u-3d80e1c4b3fb.svg|170]] → hepta-1,5-diene ![[07 Molecules/_svg/u-b8b4452f3bf8.svg|170]]. The C3–C4 σ bond breaks, a new bond forms between C1 and C6, and both π bonds move one place. The equilibrium favours the product because its new double bond is more substituted (disubstituted rather than monosubstituted). In the **oxy-Cope** variant, an –OH on C3 is deprotonated (KH); after the [3,3] shift and acid work-up, the resulting enol tautomerises to a carbonyl compound, which pulls the reaction to completion.

> [!question]- Check yourself: what does the Claisen rearrangement of allyl vinyl ether (CH₂=CH–O–CH₂–CH=CH₂) give?
> A [3,3] shift through the six-membered transition state forms a C–C bond between the vinyl CH₂ and the terminal allyl CH₂, breaking the O–CH₂ bond. The C=O forms directly: **pent-4-enal**, CH₂=CH–CH₂–CH₂–CHO ![[07 Molecules/_svg/u-2ef0cf39716b.svg|150]]

## Part 5 · One rule for everything
*Book: [[30 Source Notes#30.9 A Summary of Rules for Pericyclic Reactions|30.9]]*

All three tables collapse into one (the book's Table 30.4). Count the **electron pairs** taking part (π bonds, plus the σ bond for sigmatropic shifts):

| Electron pairs | Thermal | Photochemical |
|---|---|---|
| **Even** | conrotatory / antarafacial | disrotatory / suprafacial |
| **Odd** | disrotatory / suprafacial | conrotatory / antarafacial |

The book's mnemonic is **TECA**: **T**hermal reactions with an **E**ven number of electron pairs are **C**onrotatory or **A**ntarafacial. Changing *either* thermal → photochemical *or* even → odd flips the answer; changing both flips it back.

### A five-step routine for any exam question
1. **Classify** the reaction: electrocyclic (one π system, ring opens or closes), cycloaddition (two π systems join), or sigmatropic (a σ bond moves).
2. **Count** the electrons that move, and halve to get pairs. For ring opening, count the electrons of the open-chain polyene (cyclobutene → butadiene: 4).
3. **Conditions:** Δ → ground-state HOMO; hν → excited-state HOMO.
4. **Look at the terminal lobes** (or use TECA) to get con/dis or supra/antara.
5. **Translate into stereochemistry** using the outside/inside table, or the cis-stays-cis rule for Diels–Alder, and check the more stable of any allowed products.

## Practice set
Every question can be answered from chapters 14 and 30. Type your answer and press **Mark my answer**: it is marked against the key points of the model answer. Tap any point to change the mark, or self-mark instead. The section link tells you where to look if you get stuck.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/peri")
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
