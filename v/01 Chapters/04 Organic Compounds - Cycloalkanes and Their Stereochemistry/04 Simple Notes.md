---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 4
page: "simple"
tags: ["oc/ch04", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 4"]]})
```

> [!tabs]
> [[04 Source Notes|Source]] **Simple** [[04 Mechanisms|Mechanisms]] [[04 Flashcards|Flashcards]] [[04 Practice Questions|Questions]] [[04 Exam Paper|Paper]] [[04 Definitions|Defs]] [[04 Equations|Eqns]] [[03 Simple Notes|◀ 3]] [[05 Simple Notes|5 ▶]]

# 4 · Organic Compounds: Cycloalkanes and Their Stereochemistry (simple)

> [!lede]
> Notes for chapter 4: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 4, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 4, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 4})
```

> [!oneline] In one sentence
> Carbon rings cannot rotate freely, so substituted rings show cis–trans isomerism, small rings are strained, and cyclohexane folds into a strain-free chair whose axial and equatorial positions decide which shape (and which isomer) is most stable.

## Naming cycloalkanes (4.1)
A [[04 Definitions#Cycloalkane|cycloalkane]] is a saturated ring of CH₂ groups, formula CₙH₂ₙ. They are also called [[04 Definitions#Alicyclic|alicyclic]] compounds. In skeletal formulae the ring is simply a polygon.

Naming takes two steps:
- **Find the parent.** If the ring has at least as many carbons as the biggest substituent, the ring is the parent (e.g. methylcyclohexane). If the chain is bigger, name it as a [[04 Definitions#Cycloalkyl group|cycloalkyl]]-substituted alkane (e.g. 3-cyclobutylhexane).
- **Number the ring** so the substituents get the lowest set of locants. Start at a substituted carbon (C1) and go round the way that gives the next substituent the lowest number.
- If there is still a tie, give the lower number to the group that comes first alphabetically (ignore di-, tri-). Halogens are treated just like alkyl groups.

![[mol-c021b1b593.svg|300]]
*1-ethyl-3-methylcyclopentane (ethyl gets C1: e before m)*

<!-- oc-more -->
Cycloalkanes are alkanes whose carbons are joined in a ring, with the formula CₙH₂ₙ. Name them by adding "cyclo" to the alkane with the same number of ring carbons. If there is one substituent, no number is needed (methylcyclohexane). With two or more, number the ring to give the lowest possible set of numbers, starting at a substituted carbon and going round in the direction that reaches the next substituent soonest.

If the alkyl chain attached to the ring has more carbons than the ring itself, name the ring as the substituent instead (cyclopropylhexane).

> [!why] Why it matters
> Rings are everywhere — steroids, sugars, most drugs — so you need to name and draw them quickly.

## Cis–trans isomerism in rings (4.2)
Rotating a bond in a ring would tear the ring open, so the ring has a fixed "top" face and "bottom" face.
- Two substituents on the **same face** are *cis*; on **opposite faces** they are *trans*.
- *cis*- and *trans*-1,2-dimethylcyclopropane have the same connections but a different 3-D arrangement, so they are [[04 Definitions#Stereoisomers|stereoisomers]] — more precisely [[04 Definitions#Cis–trans isomers|cis–trans isomers]].
- They do **not** interconvert at room temperature: they are different compounds with different properties.
- In drawings, a wedge comes towards you, a dash goes away. Both wedges (or both dashes) = cis; one of each = trans.

![[mol-3426815ac9.svg|220]]
*cis-1,2-dimethylcyclopropane*

<!-- oc-more -->
Because a ring cannot rotate around its C–C bonds without breaking, the two faces of the ring are fixed. Two substituents can be on the same face (cis) or on opposite faces (trans). cis- and trans-1,2-dimethylcyclopropane are different compounds that cannot interconvert without breaking bonds.

These are stereoisomers: the same atoms joined in the same order, but arranged differently in space. Drawing the ring flat and using wedges and dashes for the substituents makes cis and trans easy to see.

> [!why] Why it matters
> Cis/trans geometry in rings controls the shape — and so the biological activity — of prostaglandins, sugars and steroids.

## Ring strain (4.3)
In 1885 Baeyer argued that rings would be strained if their angles had to differ from 109.5° (flat cyclopropane = 60°, flat cyclobutane = 90°).
- Strain is measured from the [[04 Definitions#Heat of combustion|heat of combustion]]: a strained ring stores extra energy and releases more heat per CH₂ than a strain-free chain.
- Results: cyclopropane (115 kJ mol⁻¹) and cyclobutane (110 kJ mol⁻¹) are very strained, cyclopentane a little (26 kJ mol⁻¹), cyclohexane is **strain-free**, medium rings (C7–C11) are moderately strained, and rings of 14 or more carbons are strain-free.
- Baeyer was partly wrong because he assumed rings are flat; most are puckered.

Three kinds of strain add up:
- [[04 Definitions#Angle strain|Angle strain]] — angles squeezed or stretched away from 109.5°.
- [[04 Definitions#Torsional strain|Torsional strain]] — eclipsed bonds on neighbouring carbons.
- [[04 Definitions#Steric strain|Steric strain]] — non-bonded atoms pushed too close together.

<!-- oc-more -->
In the 1880s Baeyer suggested that rings other than five-membered ones would be strained, because a flat ring forces bond angles away from 109.5°. Heats of combustion show that cyclopropane and cyclobutane are indeed strained, but cyclohexane is not strained at all.

Ring strain comes from three sources: angle strain (bond angles squeezed away from 109.5°), torsional strain (eclipsed bonds on neighbouring carbons) and steric strain (atoms bumping across the ring). Real rings pucker to reduce all three.

> [!why] Why it matters
> Strain energy is stored energy: strained rings (like epoxides and cyclopropanes) react more readily than strain-free ones.

## Shapes of small rings (4.4)
- **Cyclopropane** is flat (three points define a plane). Its 60° angle means the sp³ orbitals overlap at an angle — [[04 Definitions#Bent bonds|bent bonds]] — so C–C bonds are weak (255 v. 370 kJ mol⁻¹). All its C–H bonds are eclipsed too (six H↔H eclipsings).
- **Cyclobutane** has less angle strain but more eclipsing H atoms, so its total strain (110 kJ mol⁻¹) is nearly the same. It folds by about 25° to relieve eclipsing.
- **Cyclopentane** would have almost no angle strain if flat, but ten eclipsing interactions (≈40 kJ mol⁻¹). It forms a [[04 Definitions#Puckered conformation|puckered]] "envelope" (four C in a plane, one out), cutting the strain to 26 kJ mol⁻¹.

The rule: rings trade a little angle strain for a big drop in torsional strain.

<!-- oc-more -->
Cyclopropane has no choice: three carbons make a flat triangle with 60° angles, and all its C–H bonds are eclipsed. Its orbitals overlap at an angle (bent bonds), which makes the C–C bonds weak, so cyclopropane reacts more like an alkene than an alkane.

Cyclobutane folds slightly out of plane to reduce eclipsing, at the cost of a little more angle strain. Cyclopentane adopts an envelope shape, with one carbon lifted, which removes most of its strain.

> [!why] Why it matters
> Five-membered rings (in ribose, proline, prostaglandins) are flexible envelopes, not flat pentagons.

## The chair of cyclohexane (4.5)
Cyclohexane avoids all strain by adopting the [[04 Definitions#Chair conformation|chair conformation]]: C–C–C angles of 111.5° and every pair of neighbouring C–H bonds staggered.

To draw a chair:
1. Two parallel lines, sloping down and slightly offset.
2. Top carbon above and to the right; join it up.
3. Bottom carbon below and to the left; its bonds are parallel to those of the top carbon.

Another shape, the [[04 Definitions#Twist-boat conformation|twist-boat]] (related to [[04 Definitions#Boat cyclohexane|boat cyclohexane]]), has no angle strain but some torsional and steric strain; it is about 23 kJ mol⁻¹ higher in energy, so it is rarely populated.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/9970801bfb.sdf", "svg": "07 Molecules/_svg/9970801bfb.svg", "name": "cyclohexane (chair)", "role": "", "dashed": [], "note": "07 Molecules/cyclohexane (chair)"}], "h": 230})
```


<!-- oc-more -->
Cyclohexane avoids strain by puckering into a chair shape. In the chair, every bond angle is close to 109.5° and every C–H bond on neighbouring carbons is perfectly staggered, so there is no angle or torsional strain at all. That is why six-membered rings are so common in nature.

Learn to draw the chair: two parallel lines offset from each other, with the end carbons pointing up on one side and down on the other. Then add the hydrogens in the right directions.

> [!why] Why it matters
> The chair is the shape of glucose and of every ring in a steroid — it is the most important ring shape in organic chemistry.

## Axial and equatorial positions (4.6)
Each carbon of a chair has two different positions:
- [[04 Definitions#Axial bonds|Axial]] — straight up or down, parallel to the [[04 Definitions#Ring axis|ring axis]]. They alternate: up, down, up… around the ring.
- [[04 Definitions#Equatorial bonds|Equatorial]] — pointing outwards around the "equator", tilted slightly up or down (opposite to that carbon's axial bond).

A [[04 Definitions#Ring-flip|ring-flip]] (barrier ≈ 45 kJ mol⁻¹, very fast at room temperature) swaps every axial position for an equatorial one. So there is only one methylcyclohexane, not two separable isomers.

Key point: "axial/equatorial" describes the *conformation*; "cis/trans" describes the *compound*. A ring-flip changes the first but never the second — an "up" group stays up.

<!-- oc-more -->
Each carbon in a chair has two hydrogens. One points straight up or down, parallel to the ring's axis (axial). The other points outwards, roughly around the ring's equator (equatorial). The six axial positions alternate up, down, up, down round the ring.

The chair can flip into another chair. When it does, every axial position becomes equatorial and vice versa, but up stays up and down stays down. At room temperature the ring flips about a million times a second.

> [!why] Why it matters
> Whether a group is axial or equatorial changes how fast it reacts (Chapter 11) and how sugars behave (Chapter 25).

## Monosubstituted cyclohexanes (4.7)
The two chairs of a monosubstituted cyclohexane are not equal: the substituent prefers to be **equatorial**.
- An axial group clashes with the axial H atoms on C3 and C5 — [[04 Definitions#1,3-Diaxial interaction|1,3-diaxial interactions]].
- Each CH₃↔H clash is the same as a [[04 Definitions#Gauche butane interaction|gauche butane interaction]] (3.8 kJ mol⁻¹), so axial methylcyclohexane is 2 × 3.8 = 7.6 kJ mol⁻¹ less stable. At 25 °C that means about 95% equatorial.
- Bigger groups clash more: CH₃ < CH₂CH₃ < CH(CH₃)₂ ≪ C(CH₃)₃ (Table 4.1). A tert-butyl group is effectively always equatorial.
- The percentages come from ΔE = −RT ln K.

<!-- oc-more -->
When a ring carries a substituent, the two chair forms are no longer equal. A substituent in an axial position bumps into the two other axial hydrogens on the same side of the ring (1,3-diaxial interactions). In the equatorial position it points away from everything.

So substituents prefer to be equatorial. The bigger the group, the stronger the preference: about 95% of methylcyclohexane has the methyl equatorial, and a tert-butyl group is essentially always equatorial, locking the ring in one chair.

> [!why] Why it matters
> A bulky group such as tert-butyl "locks" a ring into one chair, which chemists use to study how axial and equatorial groups react.

## Disubstituted cyclohexanes (4.8)
With two substituents, work out both chairs and add up all the strain ([[04 Definitions#Conformational analysis|conformational analysis]]).
- *cis*-1,2-Dimethylcyclohexane: each chair has one axial and one equatorial methyl → equal energy (11.4 kJ mol⁻¹ each).
- *trans*-1,2-Dimethylcyclohexane: diequatorial (3.8 kJ mol⁻¹) v. diaxial (15.2 kJ mol⁻¹) → almost entirely diequatorial.
- General patterns: 1,2-cis, 1,3-trans and 1,4-cis are always axial/equatorial; 1,2-trans, 1,3-cis and 1,4-trans can be diequatorial (Table 4.2).
- When the groups differ, the **bigger** group takes the equatorial position.
- Glucose is so common partly because in β-glucose every ring substituent can be equatorial.

<!-- oc-more -->
With two substituents, you must check both chair forms. Draw the first chair with the substituents in the right cis or trans relationship, flip it, and decide which form has fewer or smaller axial groups. That form will dominate.

For example, in trans-1,4-dimethylcyclohexane one chair has both methyls equatorial and the other has both axial, so it sits almost entirely in the diequatorial chair. In cis-1,4-dimethylcyclohexane each chair has one axial and one equatorial methyl, so the two forms are equal in energy.

> [!why] Why it matters
> Predicting the preferred chair predicts the shape — and so the reactivity — of drugs and sugars.

## Polycyclic molecules (4.9)
[[04 Definitions#Polycyclic|Polycyclic]] molecules contain more than one ring.
- [[04 Definitions#Decalin|Decalin]] is two cyclohexanes sharing a bond; the shared carbons are [[04 Definitions#Bridgehead|bridgehead]] atoms. In *cis*-decalin the bridgehead H atoms are on the same face; in *trans*-decalin, opposite faces. They are cis–trans stereoisomers (not conformers).
- [[04 Definitions#Steroid|Steroids]] (testosterone, cortisone) are three six-membered rings and one five-membered ring fused together, usually trans.
- [[04 Definitions#Norbornane|Norbornane]], bicyclo[2.2.1]heptane, is a boat cyclohexane locked by a CH₂ bridge. It is a [[04 Definitions#Bicycloalkane|bicycloalkane]]: the numbers in brackets are the carbons in each bridge between the bridgeheads (2 + 2 + 1 + 2 bridgeheads = 7 carbons).

Chemistry Matters: [[04 Definitions#Molecular mechanics|molecular mechanics]] programs add up angle, stretching, torsional and steric strain and adjust the geometry until the energy is a minimum — this is how drug–receptor fits are modelled.

<!-- oc-more -->
Many important molecules have two or more rings fused together, sharing a bond. Decalin is two cyclohexane rings sharing two carbons. In trans-decalin the hydrogens on the shared carbons are on opposite faces; in cis-decalin they are on the same face. They are different compounds, and trans-decalin is rigid because it cannot ring-flip.

Steroids such as cholesterol are built from four fused rings with trans ring junctions, which gives them a flat, rigid shape that fits into cell membranes and hormone receptors.

> [!why] Why it matters
> Rigid fused rings give steroids and many drugs the fixed shape needed to fit a receptor.

## Common mistakes

> [!mistake] Thinking axial = trans
> Cis/trans is about faces (up/down), not axial/equatorial. Two groups both pointing "up" are cis whether they are axial or equatorial. Decide cis/trans from a flat drawing first, then place them on the chair.

> [!mistake] Treating conformers as isomers
> Axial and equatorial methylcyclohexane are the same compound in rapid equilibrium. *cis*- and *trans*-1,2-dimethylcyclohexane are different compounds — no ring-flip turns one into the other.

> [!mistake] Believing a ring-flip moves a group to the other face
> A ring-flip swaps axial ↔ equatorial but an "up" group stays up. Only breaking bonds can change cis to trans.

> [!mistake] Drawing cyclohexane as a flat hexagon in 3-D arguments
> A flat hexagon has 120° angles and full eclipsing. Real cyclohexane is a chair with ~111° angles and staggered bonds — always use the chair when discussing stability.

> [!mistake] Forgetting to double Table 4.1 values
> Table 4.1 gives the strain for ONE 1,3-diaxial interaction with H. An axial group meets two axial H atoms (on C3 and C5), so multiply by 2 (axial CH₃ = 2 × 3.8 = 7.6 kJ mol⁻¹).

> [!mistake] Numbering to give the alphabetical group C1 first
> Lowest locants come first; alphabetical order only breaks a tie. 1,1,3-trimethyl beats 1,3,3-trimethyl.

> [!mistake] Assuming cyclopentane is strain-free because 108° ≈ 109.5°
> Planar cyclopentane would have ten eclipsing interactions. It puckers into an envelope but still keeps 26 kJ mol⁻¹ of strain.

> [!mistake] Putting the smaller group equatorial
> When two groups compete (a/e isomers), the group with the larger 1,3-diaxial strain (e.g. tert-butyl ≫ Cl) goes equatorial.

## Links to related chapters
- [[03 Simple Notes|03 · Organic Compounds: Alkanes and Their Stereochemistry]]: conformations, eclipsing and gauche interactions in open chains are the basis of ring strain.
- [[05 Simple Notes|05 · Stereochemistry at Tetrahedral Centers]]: trans-1,2-dimethylcyclopentane is chiral — enantiomers come next.
- [[11 Simple Notes|11 · Reactions of Alkyl Halides: Nucleophilic Substitutions and Eliminations]]: E2 on cyclohexanes needs trans-diaxial H and leaving group.
- [[18 Simple Notes|18 · Ethers and Epoxides; Thiols and Sulfides]]: ring strain makes three-membered epoxides reactive.
- [[25 Simple Notes|25 · Biomolecules: Carbohydrates]]: glucose and other pyranose sugars adopt chair conformations.
- [[27 Simple Notes|27 · Biomolecules: Lipids]]: steroids are trans-fused polycyclic ring systems.


## Data you'll use
[[T4.6 Bond lengths and bond energies]] · [[T4.7 Bond lengths and angles]] · [[T5.5 Organic compounds - physical and thermochemical data]] · [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T1.6 Physical constants]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 4})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 4, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
