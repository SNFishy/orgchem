---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 14
page: "simple"
tags: ["oc/ch14", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 14"]]})
```

> [!tabs]
> [[14 Source Notes|Source]] **Simple** [[14 Mechanisms|Mechanisms]] [[14 Flashcards|Flashcards]] [[14 Practice Questions|Questions]] [[14 Exam Paper|Paper]] [[14 Definitions|Defs]] [[14 Equations|Eqns]] [[13 Simple Notes|◀ 13]] [[15 Simple Notes|15 ▶]]

# 14 · Conjugated Compounds and Ultraviolet Spectroscopy (simple)

> [!lede]
> Notes for chapter 14: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 14, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 14, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 14})
```

> [!oneline] In one sentence
> When double bonds alternate with single bonds their π electrons spread over the whole chain, which makes conjugated dienes extra-stable, lets them add reagents 1,2 or 1,4, lets them build six-membered rings in the Diels–Alder reaction, and makes them absorb UV (or even visible) light.

## Conjugated dienes are extra-stable (14.1)
A [[14 Definitions#Conjugated|conjugated]] diene has C=C–C=C: alternating double and single bonds. Compare buta-1,3-diene (conjugated) with penta-1,4-diene, an [[14 Definitions#Isolated (nonconjugated) diene|isolated diene]] (a CH₂ separates the C=C bonds).

- **Making them:** eliminations, e.g. 3-bromocyclohexene + KOC(CH₃)₃ → cyclohexa-1,3-diene (E2); isoprene from double dehydration of 3-methylbutane-1,3-diol.
- **Shorter central bond:** C2–C3 in butadiene is 147 pm (153 pm in butane) – it has some double-bond character.
- **Heats of hydrogenation:** two monosubstituted C=C "should" give −252 kJ mol⁻¹; butadiene gives only −236 kJ mol⁻¹ → about 16 kJ mol⁻¹ more stable. Penta-1,4-diene (−253) gets no bonus.
- **Why (MO theory):** 4 p orbitals combine into 4 [[14 Definitions#Molecular orbital (MO)|π molecular orbitals]]: ψ₁ and ψ₂ are [[14 Definitions#Bonding molecular orbital|bonding]], ψ₃* and ψ₄* [[14 Definitions#Antibonding molecular orbital|antibonding]]. More [[14 Definitions#Node|nodes]] = higher energy. ψ₁ has bonding between C2 and C3 too, so the four π electrons are [[14 Definitions#Delocalised|delocalised]] over all four carbons.
- Valence-bond view: the C2–C3 bond is sp²–sp² (more s character), so it is shorter and stronger.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/df1f2b7087.sdf", "svg": "07 Molecules/_svg/df1f2b7087.svg", "name": "buta-1,3-diene", "role": "", "dashed": [], "note": "07 Molecules/buta-1,3-diene"}], "h": 230})
```


<!-- oc-more -->
A conjugated diene has two C=C bonds separated by exactly one single bond, as in buta-1,3-diene. The p orbitals on all four carbons line up side by side, so the π electrons are spread across the whole system, not stuck in two separate double bonds.

This delocalisation makes conjugated dienes more stable than isolated dienes. We know this because they release less heat when hydrogenated. Conjugation also shortens the central single bond slightly, because it has a little double-bond character.

> [!why] Why it matters
> Delocalisation explains every special property in this chapter: 1,4-addition, the Diels–Alder reaction and UV absorption.

## Adding HX and X₂ to conjugated dienes (14.2)
Isolated dienes react like two separate alkenes (penta-1,4-diene + 2 HCl → 2,4-dichloropentane). Conjugated dienes give **mixtures**.

- H⁺ adds to an **end** carbon (C1), giving an [[14 Definitions#Allylic carbocation|allylic carbocation]] – secondary and resonance-stabilised. Adding to C2 would give a primary, non-[[14 Definitions#Allylic|allylic]] cation, which is not formed.
- The + charge is shared by C2 and C4. Br⁻ can attack either:
  - at C2 → [[14 Definitions#1,2-Addition|1,2-addition]]: 3-bromobut-1-ene
  - at C4 → [[14 Definitions#1,4-Addition|1,4-addition]]: 1-bromobut-2-ene (the C=C moves to the middle)
- Br₂ does the same: 3,4-dibromobut-1-ene + 1,4-dibromobut-2-ene.
- **Recipe for any diene:** protonate each end, pick the more stable allylic cation (more substituted), draw both resonance forms, put the nucleophile on each + carbon.

![[mol-b7b67aecb8.svg|483]]
*1,2 adduct and 1,4 adduct of HBr*

<!-- oc-more -->
When HBr adds to buta-1,3-diene, H⁺ adds to an end carbon to give an allylic carbocation. The positive charge is shared between carbon 2 and carbon 4 by resonance. So Br⁻ can attack either position.

Attack at carbon 2 gives the 1,2-addition product; attack at carbon 4 gives the 1,4-addition product, in which the remaining double bond has moved to the middle. Most conjugated dienes give a mixture of both.

> [!why] Why it matters
> Two products from one intermediate is a recurring idea – it also happens in NBS allylic bromination (Ch 10) and conjugate addition to enones (Ch 19).

## Kinetic versus thermodynamic control (14.3)
HBr + butadiene gives **71 : 29** (1,2 : 1,4) at 0 °C but **15 : 85** at 40 °C. Warming the 0 °C mixture with HBr slowly changes it to 15 : 85.

- **Low temperature → [[14 Definitions#Kinetic control|kinetic control]]:** reactions are irreversible, so the product that forms **fastest** wins. The 1,2 adduct has the lower activation energy (Br⁻ is still next to C2, which carries more + charge).
- **Higher temperature → [[14 Definitions#Thermodynamic control|thermodynamic control]]:** the C–Br bond can re-ionise to the allylic cation, so the products equilibrate and the **most stable** wins. The 1,4 adduct has a more substituted (disubstituted) C=C.
- Energy diagram: lower TS for the kinetic product; lower product energy for the thermodynamic product.

<!-- oc-more -->
Which product wins depends on the temperature. At low temperature, the reaction is irreversible, and the product that forms fastest dominates: this is kinetic control. For buta-1,3-diene + HBr, that is the 1,2-product, because Br⁻ is closest to carbon 2 just after protonation.

At higher temperature, the reaction becomes reversible, and the products can interconvert until the more stable one dominates: thermodynamic control. The 1,4-product has a more substituted double bond and is more stable, so it wins when warm.

> [!why] Why it matters
> Choosing temperature (and time) to pick the product you want is a real laboratory tool, not just a diene curiosity (e.g. enolate formation in Ch 22).

## The Diels–Alder reaction (14.4)
A conjugated diene + an alkene (the [[14 Definitions#Dienophile|dienophile]]) → a cyclohexene. Example: buta-1,3-diene + but-3-en-2-one → 1-(cyclohex-3-en-1-yl)ethanone.

- It is a [[14 Definitions#Cycloaddition reaction|cycloaddition]] and a [[14 Definitions#Pericyclic reaction|pericyclic reaction]]: one step, no intermediate, a cyclic transition state.
- Three curly arrows go round in a circle: two C=C of the diene and one of the dienophile become two new σ bonds and one new C=C (between old C2 and C3).
- Diene C1 and C4 and both dienophile carbons go sp² → sp³; C2 and C3 stay sp².
- Two C–C bonds and a ring in one step – the best general way to make six-membered rings. Nobel Prize 1950.

![[mol-a11d339d75.svg|265]]
*Diels–Alder adduct of butadiene + but-3-en-2-one*

<!-- oc-more -->
The Diels–Alder reaction joins a conjugated diene and an alkene (the dienophile) in a single step to make a six-membered ring. Two new σ bonds form at the same time as the π bonds shift, through a cyclic transition state.

It is one of the most useful ways to build rings, because it forms two C–C bonds and up to four chiral centres at once, with predictable stereochemistry. The groups that are cis on the dienophile end up cis on the ring.

> [!why] Why it matters
> It is used in syntheses of steroids, drugs and natural products; the full orbital explanation comes in Chapter 30.

## What makes a good Diels–Alder reaction (14.5)
**Dienophile:** fastest with an electron-withdrawing group on the C=C – CHO, COR, CO₂R, CN, anhydrides, quinones. Ethene is sluggish. Alkynes work too (give cyclohexa-1,4-dienes).

- [[14 Definitions#Stereospecific|Stereospecific]]: the dienophile keeps its geometry – cis in, cis out; trans in, trans out.
- [[14 Definitions#Endo|Endo]] rule: the electron-withdrawing group ends up syn to the larger bridge (under the new C=C) rather than [[14 Definitions#Exo|exo]], because orbital overlap is better when it sits under the diene.
- **Diene:** must be able to reach the [[14 Definitions#s-Cis conformation|s-cis conformation]]. Dienes locked [[14 Definitions#s-Trans conformation|s-trans]] (some bicyclic dienes) or crowded in s-cis ((2Z,4Z)-hexa-2,4-diene, 2,3-di-tert-butylbutadiene) do not react.
- Cyclopenta-1,3-diene is locked s-cis and so reactive it dimerises at room temperature.
- Nature uses it occasionally: an intramolecular Diels–Alder builds the decalin core of lovastatin.

![[mol-d6be9c5dda.svg|264]]
*endo adduct of cyclopentadiene + maleic anhydride*

<!-- oc-more -->
The dienophile reacts best when it has electron-withdrawing groups, such as C=O or C≡N, attached to the double bond. Propenal and maleic anhydride are excellent dienophiles.

The diene must be able to adopt the s-cis shape, with both double bonds on the same side of the central single bond, so that its ends can reach the dienophile. Dienes locked in the s-cis shape, such as cyclopentadiene, are very reactive. With cyclic dienes, the endo product, with the dienophile's substituents tucked under the ring, is usually formed.

> [!why] Why it matters
> Stereospecificity plus the endo rule mean you can predict up to four stereocentres in one step – a big reason the reaction is so useful.

## Diene polymers: rubber (14.6)
Conjugated dienes polymerise by **1,4-addition** (radical or acid initiator), so every repeat unit keeps one C=C.

- **Natural rubber** = poly(isoprene) with all-Z double bonds (latex from *Hevea brasiliensis*). **Gutta-percha** = the E isomer – harder (golf balls, dentistry).
- **Neoprene** = poly(chloroprene), weather-resistant synthetic rubber.
- [[14 Definitions#Vulcanization|Vulcanization]]: heating with sulfur makes C–S cross-links → harder, less sticky; tyres up to ebonite.
- Elasticity: kinked chains are randomly coiled; stretching straightens them, cross-links stop them sliding, so they spring back.

![[mol-173ac715a8.svg|338]]
*two isoprene units of natural rubber (Z)*

<!-- oc-more -->
Conjugated dienes can be polymerised by 1,4-addition, leaving a C=C in each repeat unit. Natural rubber is a polymer of isoprene (2-methylbuta-1,3-diene) in which all the double bonds are Z (cis). Gutta-percha is the E (trans) form and is much harder.

Raw rubber is soft and sticky. Heating it with sulfur (vulcanisation) makes sulfur bridges between chains, giving a tough, elastic material for tyres.

> [!why] Why it matters
> The C=C left in each unit is also rubber's weak spot – ozone attacks it and tyres crack (Problem 14-42).

## Ultraviolet spectroscopy (14.7)
[[14 Definitions#Ultraviolet (UV) spectroscopy|UV spectroscopy]] (200–400 nm) only gives information about conjugated π systems.

- Absorbing UV promotes an electron from the [[14 Definitions#Highest occupied molecular orbital (HOMO)|HOMO]] to the [[14 Definitions#Lowest unoccupied molecular orbital (LUMO)|LUMO]] – a [[14 Definitions#π → π* excitation|π → π* excitation]]. For butadiene, ψ₂ → ψ₃* needs 217 nm.
- Spectra plot [[14 Definitions#Absorbance (A)|absorbance]] A = log(I₀/I) upwards (peaks point up, unlike IR). Usually one broad peak, reported as [[14 Definitions#λmax|λmax]].
- [[14 Definitions#Molar absorptivity (ɛ)|Molar absorptivity]] ε = A/(c l); dienes have ε ≈ 10 000–25 000.
- Rearranged, c = A/(ε l) gives concentrations: β-carotene, ε = 138 000, A = 0.37 in 1.0 cm → 2.7 × 10⁻⁶ mol L⁻¹.

<!-- oc-more -->
UV spectroscopy measures the absorption of ultraviolet light (about 200–400 nm), which excites an electron from a filled orbital to an empty one. For conjugated molecules, the important jump is from the highest occupied π orbital (HOMO) to the lowest unoccupied π* orbital (LUMO).

The result is a broad absorption band; its peak wavelength is λmax. How strongly a compound absorbs is given by the molar absorptivity, ε, from the Beer–Lambert law, A = εcl.

> [!why] Why it matters
> UV–visible absorbance is the everyday way to measure concentrations (biochemistry, kinetics, colorimetry).

## Reading UV spectra: more conjugation, longer wavelength (14.8)
The HOMO–LUMO gap shrinks as conjugation grows, so λmax moves to longer wavelength (lower energy).

| Compound | λmax / nm |
|---|---|
| buta-1,3-diene | 217 |
| 2-methylbuta-1,3-diene | 220 |
| but-3-en-2-one | 219 |
| cyclohexa-1,3-diene | 256 |
| hexa-1,3,5-triene | 258 |
| octa-1,3,5,7-tetraene | 290 |

- Each extra conjugated C=C adds roughly 30–40 nm; each alkyl group about 5 nm.
- Isolated C=C, allenes and non-conjugated compounds absorb below 200 nm – "UV-transparent".

<!-- oc-more -->
The more conjugated a molecule is, the smaller the gap between the HOMO and LUMO, and so the longer the wavelength it absorbs. Ethene absorbs at 171 nm, buta-1,3-diene at 217 nm, and hexa-1,3,5-triene at 258 nm.

So UV spectroscopy tells you about the extent of conjugation in a molecule. It can easily distinguish a conjugated diene from an isolated one, which IR and NMR might find harder.

> [!why] Why it matters
> A λmax quickly tells you whether an unknown has a diene, triene, enone or aromatic ring – useful alongside IR and NMR.

## Colour and vision (14.9)
Visible light is 400–800 nm. With enough conjugation (about 8+ C=C) absorption moves into the visible and the compound is coloured.

- β-Carotene (11 conjugated C=C, λmax 455 nm) absorbs blue light; we see the rest – orange. The [[14 Definitions#Chromophore|chromophore]] decides the colour.
- β-Carotene → vitamin A → 11-trans-retinal → 11-cis-retinal.
- In rod cells 11-cis-retinal joins opsin (as a protonated imine) to make [[14 Definitions#Rhodopsin|rhodopsin]]. Light flips the C11=C12 bond to trans in 2 × 10⁻¹³ s (it would take ~1100 years in the dark); the shape change fires a nerve impulse.
- **Chemistry Matters – [[14 Definitions#Photolithography|photolithography]]:** UV light turns a diazonaphthoquinone in the photoresist into a carboxylic acid (+ N₂), so exposed resist dissolves in dilute base and the chip pattern can be etched.

<!-- oc-more -->
When conjugation is long enough, λmax moves into the visible region (400–700 nm), and the compound is coloured. We see the complementary colour of the light it absorbs. β-carotene, with 11 conjugated double bonds, absorbs blue light and looks orange.

Our eyes use this chemistry. Rhodopsin contains a conjugated molecule, 11-cis-retinal. When light hits it, one double bond flips from cis to trans, changing the molecule's shape and triggering a nerve signal to the brain.

> [!why] Why it matters
> Vision, plant pigments, dyes and microchip manufacture all depend on what light does to conjugated π systems.

## Common mistakes
> [!mistake] Protonating the middle carbon
> Adding H⁺ to C2 of butadiene gives a primary, non-allylic cation. → Always protonate an END carbon of the diene so the cation is allylic.

> [!mistake] Treating resonance forms as two cations
> The allylic cation is ONE species with + shared by two carbons. → Draw both forms with ↔ and square brackets, then let the nucleophile attack each + carbon.

> [!mistake] Losing the double bond in a 1,4 adduct
> Students add H and Br to C1 and C4 and forget the alkene. → In 1,4-addition the C=C moves to C2=C3.

> [!mistake] Mixing up kinetic and thermodynamic
> "Most stable product forms fastest" is false here. → Kinetic = fastest-formed (1,2, low T, irreversible); thermodynamic = most stable (1,4, higher T, reversible).

> [!mistake] Drawing the diene s-trans in a Diels–Alder
> The ends of an s-trans diene cannot reach the dienophile. → Rotate it to s-cis first, then draw three arrows in a circle.

> [!mistake] Putting the new double bond in the wrong place
> After a Diels–Alder the new C=C is between the OLD C2 and C3 of the diene, not where the dienophile was. → Number the diene 1–4 before you draw the product.

> [!mistake] Scrambling dienophile stereochemistry
> A cis dienophile cannot give trans substituents. → Keep the geometry (stereospecific) and put electron-withdrawing groups endo.

> [!mistake] Expecting every unsaturated compound to absorb at 200–400 nm
> Isolated C=C, allenes and C=C=O systems absorb below 200 nm. → Only conjugated π systems (dienes, enones, arenes) absorb in the usual UV range.

> [!mistake] Getting the λ–energy relationship backwards
> Longer wavelength = LOWER energy. → More conjugation → smaller HOMO–LUMO gap → longer λmax.

## Links to related chapters
- [[07 Simple Notes|07 · Alkenes: Structure and Reactivity]]: electrophilic addition, Markovnikov's rule and carbocation stability – the basis of 1,2/1,4-addition.
- [[06 Simple Notes|06 · An Overview of Organic Reactions]]: rates, equilibria and energy diagrams behind kinetic vs thermodynamic control.
- [[10 Simple Notes|10 · Organohalides]]: allylic radicals and NBS bromination give the same kind of product mixtures.
- [[12 Simple Notes|12 · Structure Determination: Mass Spectrometry and Infrared Spectroscopy]]: the electromagnetic spectrum and E = hν, extended here to UV.
- [[15 Simple Notes|15 · Benzene and Aromaticity]]: cyclic conjugation taken to its limit; MO pictures of benzene.
- [[30 Simple Notes|30 · Orbitals and Organic Chemistry: Pericyclic Reactions]]: the full HOMO/LUMO explanation of the Diels–Alder reaction.


## Data you'll use
[[T3.1 The electromagnetic spectrum]] · [[T1.6 Physical constants]] · [[T4.6 Bond lengths and bond energies]] · [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T7.7 Properties of polymers]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 14})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 14, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
