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
> Short notes for chapter 11: the key ideas in plain words, then the common mistakes.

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

> [!why] Why it matters
> Both the kinetics (two species in the slow step) and the stereochemistry (inversion) come straight from this one picture.

## What makes SN2 fast or slow (11.3)
Anything that raises the reactant's energy or lowers the transition state's energy speeds the reaction (smaller ΔG‡).

- **Substrate:** CH₃ > 1° > 2° ≫ 3° (no reaction). Bulky groups block the back face. Even neopentyl (β-branching) is very slow. Vinylic and aryl halides do not react.
- **Nucleophile:** anions beat neutral molecules, and nucleophilicity roughly follows basicity for the same atom (HO⁻ > CH₃CO₂⁻ > H₂O). It increases down a group (HS⁻ > HO⁻, I⁻ > Br⁻ > Cl⁻). See [[11 Definitions#Nucleophilicity|nucleophilicity]].
- **[[11 Definitions#Leaving group|Leaving group]]:** the weaker the base, the better: TsO⁻ > I⁻ > Br⁻ > Cl⁻ ≫ F⁻, HO⁻, RO⁻, H₂N⁻ (these do not leave). Alcohols need activating first (TsCl, PBr₃, SOCl₂, or H⁺). Epoxides are the exception among ethers because of ring strain.
- **Solvent:** [[11 Definitions#Protic solvents|protic solvents]] H-bond to the nucleophile and slow it down. [[11 Definitions#Polar aprotic solvents|Polar aprotic solvents]] (DMSO, DMF, CH₃CN) [[11 Definitions#Solvation|solvate]] only the cation, leaving a "naked", reactive anion (up to 2 × 10⁵ times faster).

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

> [!why] Why it matters
> Kinetics and stereochemistry let you tell SN1 and SN2 apart experimentally, and they explain why tertiary halides behave so differently.

## What makes SN1 fast or slow (11.5)
The slow step makes a carbocation. By the Hammond postulate, anything that stabilises that cation lowers the transition state and speeds the reaction.

- **Substrate:** 3° > 2° ≫ 1° > CH₃. [[11 Definitions#Allylic|Allylic]] and [[11 Definitions#Benzylic|benzylic]] cations are resonance-stabilised: 1° allylic/benzylic ≈ 2° alkyl, and 2° allylic/benzylic ≈ 3° alkyl.
- **Leaving group:** same order as SN2. Under acid, –OH becomes –OH₂⁺ and neutral water leaves. This is why 3° alcohols + HX give 3° halides (SN1).
- **Nucleophile:** no effect on rate. Neutral H₂O and ROH work fine, but the nucleophile must be non-basic to avoid elimination.
- **Solvent:** polar protic solvents stabilise the ions and the transition state (water is 10⁵ times faster than ethanol).

> [!why] Why it matters
> The same solvent that slows SN2 (water, alcohol) speeds SN1, for a different reason: SN2 solvent effects act on the reactant, SN1 effects on the transition state.

## Substitution in living things (11.6)
- Nature uses [[11 Definitions#Organodiphosphate|organodiphosphates]] instead of halides. The diphosphate ion (PPᵢ), held by Mg²⁺, is the leaving group.
- **SN1:** dimethylallyl diphosphate ionises to an allylic cation that is attacked by the C=C of isopentenyl diphosphate. Repeating this builds terpenes such as geraniol and limonene.
- **SN2:** almost all biological methylations use [[11 Definitions#S-Adenosylmethionine|S-adenosylmethionine]] (SAM). A nucleophile attacks the CH₃ on S⁺, for example norepinephrine → epinephrine (adrenaline).

> [!why] Why it matters
> The same rules (stable cations, good leaving groups, backside attack) explain fragrance, hormone and drug metabolism.

## Elimination and Zaitsev's rule (11.7)
A nucleophile is also a base. Instead of attacking carbon, it can remove a β-H, and HX is lost to make an alkene.

- [[11 Definitions#Zaitsev’s rule|Zaitsev's rule]]: the more substituted (more stable) alkene is the major product. 2-Bromobutane + NaOEt/EtOH gives but-2-ene (81%) and but-1-ene (19%).
- Three mechanisms differ in **timing**: [[11 Definitions#E1 reaction|E1]] (C–X breaks first), [[11 Definitions#E2 reaction|E2]] (both bonds break together), [[11 Definitions#E1cB reaction|E1cB]] (C–H breaks first).

> [!why] Why it matters
> Elimination competes with every substitution, so you always need to ask "substitution or elimination?" for an alkyl halide.

## The E2 reaction (11.8)
- One step: B⁻ takes the β-H, the C–H electrons form the π bond, and X⁻ leaves. Rate = k[RX][base].
- **[[11 Definitions#Deuterium isotope effect|Deuterium isotope effect]]:** C–D bonds are ~5 kJ mol⁻¹ stronger. PhCD₂CH₂Br eliminates 7.11 times more slowly than PhCH₂CH₂Br, so C–H breaks in the slow step.
- **Geometry:** H–C–C–X must be [[11 Definitions#Periplanar|periplanar]], and [[11 Definitions#Anti periplanar|anti periplanar]] (staggered, 180°) is preferred over [[11 Definitions#Syn periplanar|syn periplanar]] (eclipsed).
- Anti elimination is **stereospecific**: meso-1,2-dibromo-1,2-diphenylethane gives only the E bromoalkene, and the (1S,2S) isomer gives only the Z.

> [!why] Why it matters
> Three independent pieces of evidence (kinetics, isotope effect, stereochemistry) all support one mechanism, which is how mechanisms are proved.

## E2 in cyclohexane rings (11.9)
- Anti periplanar in a chair means **[[11 Definitions#Trans-diaxial|trans-diaxial]]**: both H and X must be axial.
- Neomenthyl chloride (Cl axial in the stable chair) eliminates 200 times faster and gives Zaitsev 3-menthene.
- Menthyl chloride must ring-flip so that all its groups are axial, and the only anti H then gives non-Zaitsev 2-menthene.
- So the geometry rule can **override** Zaitsev's rule.

> [!why] Why it matters
> Conformation controls both the rate and the product, which is a key idea for ring compounds and natural products.

## E1 and E1cB (11.10)
- **E1:** same slow ionisation as SN1, then loss of H⁺. It is first order, shows no isotope effect, has no geometric requirement (Zaitsev product) and always competes with SN1. (CH₃)₃CCl in 80% aqueous ethanol gives 64% alcohol and 36% alkene.
- **E1cB:** the base removes an acidic H first, usually α to a C=O, giving an enolate (carbanion). The enolate then pushes out a poor leaving group (often HO⁻) from the β-carbon. This is typical of β-hydroxy carbonyl compounds.
![[mol-7a37dcbbc5.svg|265]]
*4-hydroxypentan-2-one: an E1cB substrate*

> [!why] Why it matters
> E1cB explains how bad leaving groups such as –OH can still be eliminated when a carbonyl group is nearby. This happens constantly in biochemistry.

## Elimination in living things (11.11)
- Most biological eliminations are E1cB dehydrations of 3-hydroxy carbonyl compounds.
- In fatty-acid synthesis, a histidine removes the H next to a thioester C=O. The enolate then expels –OH, which is protonated as it leaves so that water departs, giving a crotonyl thioester.

> [!why] Why it matters
> Enzymes solve the "poor leaving group" problem with acid–base catalysis rather than by making halides.

## Putting it all together (11.12)
- **Methyl:** SN2 only.
- **1°:** SN2 with good nucleophiles; E2 with strong, bulky bases (e.g. KOC(CH₃)₃).
- **2°:** SN2 with weakly basic nucleophiles in polar aprotic solvents; E2 with strong bases. SN1/E1 only if allylic/benzylic in a protic solvent.
- **3°:** E2 with base; SN1 + E1 together in neutral protic solvents (water, ethanol); never SN2.
- E1cB whenever the leaving group is β to a carbonyl.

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
