---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 11
page: "simple"
tags: ["oc/ch11", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 11"]]})
```

> [!tabs]
> [[11 Source Notes|Source]] **Simple** [[11 Mechanisms|Mechanisms]] [[11 Flashcards|Flashcards]] [[11 Practice Questions|Questions]] [[11 Exam Paper|Paper]] [[11 Definitions|Defs]] [[11 Equations|Eqns]] [[10 Simple Notes|◀ 10]] [[12 Simple Notes|12 ▶]]

# 11 · Reactions of Alkyl Halides: Nucleophilic Substitutions and Eliminations (simple)

> [!lede]
> Notes for chapter 11: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 11, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 11, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 11})
```

> [!oneline] In one sentence
> When an alkyl halide meets a nucleophile or base it either swaps its halogen for the nucleophile (SN2 in one step, or SN1 via a carbocation) or loses HX to give an alkene (E2, E1 or E1cB), and the substrate, nucleophile/base, leaving group and solvent decide which path wins.

## Substitution and inversion: where it started (11.1)
Alkyl halides have a polar Cδ+–Xδ− bond, so the carbon is an electrophile. A nucleophile can attack it and push out X⁻. This is a [[11 Definitions#Nucleophilic substitution reactions|nucleophilic substitution]].

- Walden (1896) converted (–)-malic acid into (+)-malic acid using only substitutions. At least one step had to **invert** the chirality centre: the [[11 Definitions#Walden inversion|Walden inversion]].
- Later work used [[11 Definitions#Tosylate|tosylates]] (R–OTs), made from alcohols without breaking the C–O bond. Only the substitution step broke the bond to the stereocentre, and it inverted.
- Conclusion: substitution at a 1° or 2° carbon always goes with inversion.
- The sign of rotation (+/–) tells you nothing about R/S. You have to follow the bonds.

<!-- oc-more -->
In 1896 Paul Walden found that he could turn one enantiomer of malic acid into the other through a cycle of substitution reactions. This meant that at least one of the steps must flip the arrangement of groups around the chiral carbon, called a Walden inversion.

This discovery led chemists to study exactly how substitution reactions happen, and to the two mechanisms, SN2 and SN1, that are the main subject of this chapter.

> [!why] Why it matters
> Inversion is the "fingerprint" that later proved the SN2 mechanism, and it lets you predict the 3D shape of a product.

## The SN2 reaction (11.2)
[[11 Definitions#Kinetics|Kinetics]] gave the next clue. For CH₃Br + HO⁻ the [[11 Definitions#Rate equation|rate equation]] is rate = k[CH₃Br][HO⁻], so the reaction is a [[11 Definitions#Second-order reaction|second-order reaction]].

- [[11 Definitions#SN2 reaction|SN2]] = substitution, nucleophilic, [[11 Definitions#Bimolecular reaction|bimolecular]].
- **One step, no intermediate.** The nucleophile attacks from the back (180° from X) while X⁻ leaves.
- In the transition state the carbon has five partial bonds: Nu···C···X are in a line and the other three groups are flat (trigonal bipyramid).
- The three groups flip over like an umbrella in the wind, so (S) becomes (R) when priorities stay in the same order.
![[mol-9551b58c16.svg|229]]
*(S)-2-bromobutane → (R)-butan-2-ol with HO⁻*

<!-- oc-more -->
In an SN2 reaction (substitution, nucleophilic, bimolecular), the nucleophile attacks the carbon from the side opposite the leaving group, in a single step. As the new bond forms, the old bond breaks. In the transition state, the carbon is partly bonded to both, with the other three groups flattened into a plane.

Because the nucleophile comes in from the back, the three other groups flip over like an umbrella turning inside out. So an SN2 reaction at a chiral centre always gives inversion of configuration. The rate depends on both the haloalkane and the nucleophile, so rate = k[RX][Nu⁻].

> [!why] Why it matters
> Both the kinetics (two species in the slow step) and the stereochemistry (inversion) come straight from this one picture.

## What makes SN2 fast or slow (11.3)
Anything that raises the reactant's energy or lowers the transition state's energy speeds the reaction (smaller ΔG‡).

- **Substrate:** CH₃ > 1° > 2° ≫ 3° (no reaction). Bulky groups block the back face. Even neopentyl (β-branching) is very slow. Vinylic and aryl halides do not react.
- **Nucleophile:** anions beat neutral molecules, and nucleophilicity roughly follows basicity for the same atom (HO⁻ > CH₃CO₂⁻ > H₂O). It increases down a group (HS⁻ > HO⁻, I⁻ > Br⁻ > Cl⁻). See [[11 Definitions#Nucleophilicity|nucleophilicity]].
- **[[11 Definitions#Leaving group|Leaving group]]:** the weaker the base, the better: TsO⁻ > I⁻ > Br⁻ > Cl⁻ ≫ F⁻, HO⁻, RO⁻, H₂N⁻ (these do not leave). Alcohols need activating first (TsCl, PBr₃, SOCl₂, or H⁺). Epoxides are the exception among ethers because of ring strain.
- **Solvent:** [[11 Definitions#Protic solvents|protic solvents]] H-bond to the nucleophile and slow it down. [[11 Definitions#Polar aprotic solvents|Polar aprotic solvents]] (DMSO, DMF, CH₃CN) [[11 Definitions#Solvation|solvate]] only the cation, leaving a "naked", reactive anion (up to 2 × 10⁵ times faster).

<!-- oc-more -->
SN2 is very sensitive to crowding at the carbon being attacked. Methyl and primary haloalkanes react fastest, secondary ones slowly, and tertiary ones not at all, because the nucleophile cannot get to the back of the carbon.

Strong nucleophiles (often negatively charged ones such as OH⁻, CN⁻, I⁻) speed it up. Good leaving groups help too: the weaker the base, the better the leaving group, so I⁻ > Br⁻ > Cl⁻, while F⁻ and OH⁻ are poor. Polar aprotic solvents such as DMSO and propanone speed SN2 up, because they do not wrap the nucleophile in hydrogen bonds.

> [!why] Why it matters
> These four levers are how chemists choose conditions to make ethers, nitriles, amines, azides, alkynes and more from alkyl halides.

## The SN1 reaction (11.4)
(CH₃)₃CBr reacts with water about a million times faster than CH₃Br does. That is the opposite of the SN2 order, so a different mechanism must operate.

- [[11 Definitions#SN1 reaction|SN1]]: rate = k[RX], a [[11 Definitions#First-order reaction|first-order reaction]]. The nucleophile is not in the [[11 Definitions#Rate-limiting step|rate-limiting step]].
- Step 1 (slow, [[11 Definitions#Unimolecular reaction|unimolecular]]): C–X breaks and a planar sp² carbocation forms. Step 2 (fast): the nucleophile attacks. Step 3: loss of H⁺ if the nucleophile was neutral.
- A planar cation can be attacked from either face, so one enantiomer gives a **racemic** product.
- In practice there is often a 0–20% excess of inversion, because [[11 Definitions#Ion pairs|ion pairs]] let the departing X⁻ shield one face.
![[mol-327891a952.svg|220]]
*tert-butyl cation (planar, sp²)*

<!-- oc-more -->
In an SN1 reaction (substitution, nucleophilic, unimolecular), the leaving group goes first, forming a carbocation. Then the nucleophile attacks the carbocation. The first step is slow and rate-determining, so the rate depends only on the haloalkane: rate = k[RX].

The carbocation is flat, so the nucleophile can attack from either face. Starting from a single enantiomer, SN1 gives mostly a racemic mixture (often with slightly more inversion, because the leaving group partly blocks one face).

> [!why] Why it matters
> Kinetics and stereochemistry let you tell SN1 and SN2 apart experimentally, and they explain why tertiary halides behave so differently.

## What makes SN1 fast or slow (11.5)
The slow step makes a carbocation. By the Hammond postulate, anything that stabilises that cation lowers the transition state and speeds the reaction.

- **Substrate:** 3° > 2° ≫ 1° > CH₃. [[11 Definitions#Allylic|Allylic]] and [[11 Definitions#Benzylic|benzylic]] cations are resonance-stabilised: 1° allylic/benzylic ≈ 2° alkyl, and 2° allylic/benzylic ≈ 3° alkyl.
- **Leaving group:** same order as SN2. Under acid, –OH becomes –OH₂⁺ and neutral water leaves. This is why 3° alcohols + HX give 3° halides (SN1).
- **Nucleophile:** no effect on rate. Neutral H₂O and ROH work fine, but the nucleophile must be non-basic to avoid elimination.
- **Solvent:** polar protic solvents stabilise the ions and the transition state (water is 10⁵ times faster than ethanol).

<!-- oc-more -->
Because SN1 goes through a carbocation, anything that stabilises the carbocation speeds it up. Tertiary haloalkanes react fastest; allylic and benzylic ones are also fast because their carbocations are stabilised by resonance. Methyl and primary haloalkanes almost never react by SN1.

Good leaving groups help, just as in SN2. The nucleophile hardly matters, since it is not in the slow step. Polar protic solvents such as water and alcohols are best, because they stabilise both the carbocation and the leaving anion by solvation.

> [!why] Why it matters
> The same solvent that slows SN2 (water, alcohol) speeds SN1, for a different reason: SN2 solvent effects act on the reactant, SN1 effects on the transition state.

## Substitution in living things (11.6)
- Nature uses [[11 Definitions#Organodiphosphate|organodiphosphates]] instead of halides. The diphosphate ion (PPᵢ), held by Mg²⁺, is the leaving group.
- **SN1:** dimethylallyl diphosphate ionises to an allylic cation that is attacked by the C=C of isopentenyl diphosphate. Repeating this builds terpenes such as geraniol and limonene.
- **SN2:** almost all biological methylations use [[11 Definitions#S-Adenosylmethionine|S-adenosylmethionine]] (SAM). A nucleophile attacks the CH₃ on S⁺, for example norepinephrine → epinephrine (adrenaline).

<!-- oc-more -->
Cells carry out substitution reactions too, but they cannot use haloalkanes. Instead, they convert an OH group into a good leaving group by attaching it to phosphate (as in diphosphates) or use S-adenosylmethionine (SAM) as a methyl donor.

In SAM, a methyl group is attached to a positively charged sulfur. A nucleophile in another molecule attacks the methyl in an SN2 reaction, and the neutral sulfur compound leaves. This is how adrenaline is made from noradrenaline in your body.

> [!why] Why it matters
> The same rules (stable cations, good leaving groups, backside attack) explain fragrance, hormone and drug metabolism.

## Elimination and Zaitsev's rule (11.7)
A nucleophile is also a base. Instead of attacking carbon, it can remove a β-H, and HX is lost to make an alkene.

- [[11 Definitions#Zaitsev’s rule|Zaitsev's rule]]: the more substituted (more stable) alkene is the major product. 2-Bromobutane + NaOEt/EtOH gives but-2-ene (81%) and but-1-ene (19%).
- Three mechanisms differ in **timing**: [[11 Definitions#E1 reaction|E1]] (C–X breaks first), [[11 Definitions#E2 reaction|E2]] (both bonds break together), [[11 Definitions#E1cB reaction|E1cB]] (C–H breaks first).

<!-- oc-more -->
Instead of substituting, a haloalkane can lose HX to form an alkene. When there are two different possible alkenes, Zaitsev's rule says the more substituted alkene (the more stable one) is usually the major product. So 2-bromobutane with ethoxide gives mostly but-2-ene rather than but-1-ene.

Elimination and substitution always compete. Which one wins depends on the structure of the haloalkane, the base or nucleophile, and the conditions.

> [!why] Why it matters
> Elimination competes with every substitution, so you always need to ask "substitution or elimination?" for an alkyl halide.

## The E2 reaction (11.8)
- One step: B⁻ takes the β-H, the C–H electrons form the π bond, and X⁻ leaves. Rate = k[RX][base].
- **[[11 Definitions#Deuterium isotope effect|Deuterium isotope effect]]:** C–D bonds are ~5 kJ mol⁻¹ stronger. PhCD₂CH₂Br eliminates 7.11 times more slowly than PhCH₂CH₂Br, so C–H breaks in the slow step.
- **Geometry:** H–C–C–X must be [[11 Definitions#Periplanar|periplanar]], and [[11 Definitions#Anti periplanar|anti periplanar]] (staggered, 180°) is preferred over [[11 Definitions#Syn periplanar|syn periplanar]] (eclipsed).
- Anti elimination is **stereospecific**: meso-1,2-dibromo-1,2-diphenylethane gives only the E bromoalkene, and the (1S,2S) isomer gives only the Z.

<!-- oc-more -->
E2 (elimination, bimolecular) happens in one step. A strong base removes a hydrogen from the carbon next to the one carrying the leaving group, the C=C forms, and the leaving group departs, all at once.

For the orbitals to line up, the H and the leaving group must be on opposite sides of the C–C bond, in the same plane: an anti-periplanar arrangement. Because of this, E2 is stereospecific: a particular stereoisomer of the haloalkane gives a particular E or Z alkene.

> [!why] Why it matters
> Three independent pieces of evidence (kinetics, isotope effect, stereochemistry) all support one mechanism, which is how mechanisms are proved.

## E2 in cyclohexane rings (11.9)
- Anti periplanar in a chair means **[[11 Definitions#Trans-diaxial|trans-diaxial]]**: both H and X must be axial.
- Neomenthyl chloride (Cl axial in the stable chair) eliminates 200 times faster and gives Zaitsev 3-menthene.
- Menthyl chloride must ring-flip so that all its groups are axial, and the only anti H then gives non-Zaitsev 2-menthene.
- So the geometry rule can **override** Zaitsev's rule.

<!-- oc-more -->
In a cyclohexane chair, the anti-periplanar rule has a big effect. The H and the leaving group can only be anti-periplanar when both are axial (trans-diaxial). If the leaving group is equatorial, the ring must flip to put it axial before E2 can happen.

This explains surprising results. For example, menthyl chloride gives only the less substituted alkene, against Zaitsev's rule, because only that hydrogen is trans-diaxial to the chlorine in the reactive chair.

> [!why] Why it matters
> Conformation controls both the rate and the product, which is a key idea for ring compounds and natural products.

## E1 and E1cB (11.10)
- **E1:** same slow ionisation as SN1, then loss of H⁺. It is first order, shows no isotope effect, has no geometric requirement (Zaitsev product) and always competes with SN1. (CH₃)₃CCl in 80% aqueous ethanol gives 64% alcohol and 36% alkene.
- **E1cB:** the base removes an acidic H first, usually α to a C=O, giving an enolate (carbanion). The enolate then pushes out a poor leaving group (often HO⁻) from the β-carbon. This is typical of β-hydroxy carbonyl compounds.
![[mol-7a37dcbbc5.svg|265]]
*4-hydroxypentan-2-one: an E1cB substrate*

<!-- oc-more -->
E1 (elimination, unimolecular) is the elimination twin of SN1. The leaving group goes first to form a carbocation, and then a base removes a neighbouring H to form the C=C. It happens with tertiary substrates in weakly basic, protic conditions, and competes with SN1. Zaitsev's product usually wins.

E1cB goes the other way round: the H is removed first to form a carbanion, and then the leaving group goes. It needs an acidic H, usually next to a C=O, and a poor leaving group such as OH. It is common in aldol condensations.

> [!why] Why it matters
> E1cB explains how bad leaving groups such as –OH can still be eliminated when a carbonyl group is nearby. This happens constantly in biochemistry.

## Elimination in living things (11.11)
- Most biological eliminations are E1cB dehydrations of 3-hydroxy carbonyl compounds.
- In fatty-acid synthesis, a histidine removes the H next to a thioester C=O. The enolate then expels –OH, which is protonated as it leaves so that water departs, giving a crotonyl thioester.

<!-- oc-more -->
All three elimination mechanisms happen in cells, though E1cB is the most common. Typically, the H being removed is next to a carbonyl group, which makes it acidic, and the leaving group is OH or a phosphate.

A well-known example is in fatty acid synthesis, where water is eliminated from a 3-hydroxy thioester to make a C=C. Enzymes position a basic group perfectly to remove the right hydrogen.

> [!why] Why it matters
> Enzymes solve the "poor leaving group" problem with acid–base catalysis rather than by making halides.

## Putting it all together (11.12)
- **Methyl:** SN2 only.
- **1°:** SN2 with good nucleophiles; E2 with strong, bulky bases (e.g. KOC(CH₃)₃).
- **2°:** SN2 with weakly basic nucleophiles in polar aprotic solvents; E2 with strong bases. SN1/E1 only if allylic/benzylic in a protic solvent.
- **3°:** E2 with base; SN1 + E1 together in neutral protic solvents (water, ethanol); never SN2.
- E1cB whenever the leaving group is β to a carbonyl.

<!-- oc-more -->
To decide what happens, start with the haloalkane. Methyl and primary: SN2, unless a bulky strong base (such as tert-butoxide) forces E2. Secondary: SN2 with good weakly basic nucleophiles (I⁻, CN⁻, RS⁻) in polar aprotic solvents; E2 with strong bases such as ethoxide. Tertiary: E2 with strong bases; SN1 and E1 together with weak bases in protic solvents.

Heat favours elimination over substitution, because elimination makes more molecules and increases entropy. Practising this decision tree with many examples is the best way to become confident.

> [!why] Why it matters
> This short table answers most exam questions of the form "predict the product and name the mechanism".

## Green chemistry (Chemistry Matters)
- [[11 Definitions#Green chemistry|Green chemistry]] aims to cut waste and hazards: prevent waste, maximise [[11 Definitions#Atom economy|atom economy]], use safer solvents, catalysis, renewable feedstocks and so on.
- The modern ibuprofen route takes 3 steps, recycles HF and uses catalysts, producing about 99% less waste.

> [!why] Why it matters
> Choosing a substitution route with high atom economy and a safer solvent is now part of good synthesis design.

## Common mistakes

> [!mistake] Thinking + and – rotation mean R and S
> The sign of [α] is measured, while R/S is a naming rule. They are unrelated. Decide inversion or retention by following which bonds to the stereocentre break.

> [!mistake] Drawing the SN2 arrow to the leaving group
> The curly arrow starts from the nucleophile's lone pair and ends at the **carbon**, on the side opposite X. A second arrow goes from the C–X bond to X.

> [!mistake] Assuming inversion always changes R to S
> The geometry always inverts, but the label only changes if the new group has the same priority rank as the old one (see Problem 11-59).

> [!mistake] Using SN2 on a tertiary halide
> 3° carbons are too hindered for backside attack. With a base you get E2, and in water or alcohol you get SN1/E1.

> [!mistake] Choosing the wrong pair for a Williamson ether synthesis
> Put the alkoxide on the hindered fragment and the halide on the unhindered one (cyclohexoxide + CH₃I, not CH₃O⁻ + iodocyclohexane, which gives E2).

> [!mistake] Saying polar solvents always speed up substitution
> Protic solvents **slow** SN2 (they cage the anion) but **speed up** SN1 (they stabilise the cation). Polar aprotic solvents speed up SN2.

> [!mistake] Including the nucleophile in the SN1 rate equation
> Rate = k[RX] only. Changing [Nu] does not change the rate (to a first approximation).

> [!mistake] Applying Zaitsev to every cyclohexane E2
> First check that H and X can both be axial (trans-diaxial). If the Zaitsev H is equatorial, the less substituted alkene forms (menthyl chloride, trans-1-bromo-2-methylcyclohexane).

> [!mistake] Treating HO⁻ or F⁻ as a leaving group
> Alcohols and alkyl fluorides do not undergo SN2. Protonate the OH or convert it to OTs, Br or Cl first.

## Links to related chapters
- [[06 Simple Notes|06 · An Overview of Organic Reactions]]: curly arrows, nucleophiles/electrophiles, energy diagrams and ΔG‡.
- [[07 Simple Notes|07 · Alkenes: Structure and Reactivity]]: carbocation stability, the Hammond postulate and alkene stability (Zaitsev).
- [[10 Simple Notes|10 · Organohalides]]: how alkyl halides are made (ROH + SOCl₂/PBr₃/HX) and Grignard reagents.
- [[05 Simple Notes|05 · Stereochemistry at Tetrahedral Centers]]: R/S, optical rotation and racemates, needed for inversion and racemisation.
- [[04 Simple Notes|04 · Cycloalkanes and Their Stereochemistry]]: axial/equatorial and ring flips, the basis of the trans-diaxial rule.
- [[22 Simple Notes|22 · Carbonyl Alpha-Substitution Reactions]]: enolates and α-H acidity, which drive E1cB eliminations.


## Data you'll use
[[T4.6 Bond lengths and bond energies]] · [[T6.5 Equilibrium constants for acids and bases]] · [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T2.1 Atomic masses, sizes and abundances]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 11})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 11, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
