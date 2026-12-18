---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 7
page: "simple"
tags: ["oc/ch07", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 7"]]})
```

> [!tabs]
> [[07 Source Notes|Source]] **Simple** [[07 Mechanisms|Mechanisms]] [[07 Flashcards|Flashcards]] [[07 Practice Questions|Questions]] [[07 Exam Paper|Paper]] [[07 Definitions|Defs]] [[07 Equations|Eqns]] [[06 Simple Notes|◀ 6]] [[08 Simple Notes|8 ▶]]

# 7 · Alkenes: Structure and Reactivity (simple)

> [!lede]
> Notes for chapter 7: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 7, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 7, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 7})
```

> [!oneline] In one sentence
> Alkenes have a rigid, electron-rich C=C bond, which gives them cis/trans (E/Z) isomers and makes them react with electrophiles such as HBr: the reaction goes through the most stable carbocation possible, and that explains Markovnikov's rule and the rearranged products that are sometimes seen.

## Making and using alkenes (7.1)
An [[07 Definitions#Alkene|alkene]] is a hydrocarbon with a C=C double bond. Ethene (ethylene) and propene (propylene) are the most important organic chemicals made by industry. They are used to make poly(ethene), poly(propene), ethane-1,2-diol, ethanoic acid and much more.

- They are made by [[07 Definitions#Steam cracking|steam cracking]]: C2–C8 alkanes are heated with steam to about 900 °C.
- C–C and C–H bonds break **homolytically**, so radicals form. For example, butane splits into two ethyl radicals, and each loses an H atom to give ethene.
- Cracking is endothermic, but one big molecule turns into several small ones, so ΔS° is large and positive. At high T the −TΔS° term wins, so ΔG° = ΔH° − TΔS° becomes negative.

<!-- oc-more -->
Alkenes contain a C=C double bond and are among the most important starting materials in industry. Ethene and propene are made by steam cracking crude oil fractions, and are turned into polymers, alcohols, antifreeze and many other products.

In the lab, alkenes are usually made by elimination reactions, such as dehydrating an alcohol or removing HX from a haloalkane. Their reactions are mostly additions, because the π bond is weak and electron-rich.

> [!why] Why it matters
> Nearly all plastics and many bulk chemicals start from ethene and propene. Cracking is also a good example of a reaction driven by entropy.

## Degree of unsaturation (7.2)
An alkene has two fewer H atoms than the alkane with the same number of carbons, so it is [[07 Definitions#Unsaturated|unsaturated]]. Each ring or π bond removes 2 H from CₙH₂ₙ₊₂. Counting the missing H₂ pairs gives the [[07 Definitions#Degree of unsaturation|degree of unsaturation]] (DoU).

- First convert the formula to an equivalent hydrocarbon: **add** halogens to H, **ignore** O, **subtract** one H for each N.
- DoU = (2C + 2 − H)/2 for that equivalent formula.
- C₆H₁₀ → (14 − 10)/2 = 2: two C=C, one ring + one C=C, two rings, or one C≡C.
- A benzene ring counts as 4 (one ring + three C=C).

<!-- oc-more -->
The degree of unsaturation (double bond equivalents) tells you how many rings and π bonds a molecule has. Each ring or double bond removes two hydrogens compared with the saturated alkane, CₙH₂ₙ₊₂. A triple bond counts as two.

A formula for C, H, N, O and halogens: DBE = (2C + 2 + N − H − X)/2. Oxygen does not change it. For example, C₆H₆ gives (12 + 2 − 6)/2 = 4, which fits benzene's ring plus three C=C. This simple number is often the first clue when working out a structure.

> [!why] Why it matters
> It is the first step in any structure-determination problem (Chapters 12–13). One line of arithmetic tells you how many rings plus π bonds to look for.

## Naming alkenes (7.3)
- Choose the longest chain that **contains** the C=C and use the ending *-ene*.
- Number from the end nearer the double bond. If that is a tie, number from the end nearer the first branch.
- IUPAC (1993) puts the locant just before *-ene*: but-2-ene, hexa-1,3-diene. The book uses the older "2-butene" style.
- Cycloalkenes: the C=C is always C1=C2, so no locant is needed; then give the substituents the lowest numbers (3-methylcyclohexene).
- Substituent names: [[07 Definitions#Methylene group|methylene]] (=CH₂), [[07 Definitions#Vinyl group|vinyl]] (–CH=CH₂, ethenyl) and [[07 Definitions#Allyl group|allyl]] (–CH₂CH=CH₂, prop-2-enyl).

![[mol-4665919bcc.svg|301]]
*4-methylhex-2-ene (older style: 4-methyl-2-hexene)*

<!-- oc-more -->
To name an alkene, find the longest chain that contains the C=C, and change "-ane" to "-ene". Number the chain so that the double bond gets the lowest number, and give the number of its first carbon: CH₃CH=CHCH₃ is but-2-ene.

Then add substituents as for alkanes. If there is more than one double bond, use -diene, -triene. In rings, the double bond carbons are numbered 1 and 2 and the numbering continues through the double bond.

> [!why] Why it matters
> You can't talk about isomers or reactions until you can name the compounds without ambiguity. OCR uses the post-1993 names.

## Cis–trans isomerism (7.4)
The π bond is made by sideways overlap of two p orbitals. Rotating about the C=C would break that overlap, which costs about 350 kJ mol⁻¹, so it doesn't happen at room temperature.

- If **both** alkene carbons carry two different groups, two [[07 Definitions#Cis–trans isomers|cis–trans isomers]] exist: *cis* has the groups on the same side and *trans* on opposite sides.
- If either carbon carries two identical groups (e.g. =CH₂ or =C(CH₃)₂), there is no isomerism.
- cis- and trans-but-2-ene are different compounds that can each be isolated.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/0e4d74cd93.sdf", "svg": "07 Molecules/_svg/0e4d74cd93.svg", "name": "cis-but-2-ene", "role": "", "dashed": [], "note": "07 Molecules/cis-but-2-ene"}], "h": 230})
```


<!-- oc-more -->
The π bond in a C=C stops rotation, because twisting would break the side-by-side overlap of the p orbitals. So if each carbon of the double bond has two different groups, there are two possible arrangements. With the similar groups on the same side, it is cis; on opposite sides, trans.

Cis and trans isomers are different compounds with different physical properties. For example, cis-but-2-ene boils at 4 °C and trans-but-2-ene at 1 °C.

> [!why] Why it matters
> The shape of a drug, a pheromone or a fat often depends on its C=C geometry. Cis and trans isomers can have quite different properties.

## E and Z (7.5)
Cis/trans only works when there are two substituents. The [[07 Definitions#E,Z system|E,Z system]] works for every alkene:

1. On each alkene carbon, rank the two groups by the [[07 Definitions#Cahn–Ingold–Prelog sequence rules|CIP rules]]. Higher atomic number of the first atom wins. If there is a tie, move outwards to the first point of difference. Count a double bond as two single bonds to duplicated atoms.
2. If the two higher-priority groups are on the same side, the alkene is [[07 Definitions#Z geometry|Z]] ("ze zame zide"). If they are on opposite sides, it is [[07 Definitions#E geometry|E]].

- Example: in (E)-2-chlorobut-2-ene, Cl outranks CH₃ on one carbon, CH₃ outranks H on the other, and Cl and that CH₃ are on opposite sides.
- Z is not always cis: priorities, not the size of the groups, decide the label.

<!-- oc-more -->
Cis and trans only work when there are two similar groups to compare. The E/Z system works for any alkene. On each carbon of the double bond, rank the two groups by the Cahn–Ingold–Prelog rules (higher atomic number wins).

If the two higher-priority groups are on the same side, the alkene is Z (zusammen, together). If they are on opposite sides, it is E (entgegen, opposite). Note that Z is not always the same as cis: always rank the groups properly.

> [!why] Why it matters
> E/Z is the required OCR terminology. The same priority rules are used again for R/S at chirality centres (Chapter 5).

## Which alkenes are most stable? (7.6)
- trans is usually more stable than cis, because in the cis isomer the two large groups crowd each other (steric strain). For but-2-ene the difference is about 3–4 kJ mol⁻¹.
- Isomers that hydrogenate to the same alkane can be compared by their [[07 Definitions#Heat of hydrogenation|heat of hydrogenation]]. The less heat released, the more stable the alkene.
- Stability order: tetrasubstituted > trisubstituted > disubstituted > monosubstituted > ethene.
- There are two reasons. [[07 Definitions#Hyperconjugation|Hyperconjugation]]: neighbouring C–H σ bonds overlap with the π orbital. Bond strength: an sp³–sp² C–C bond is stronger than an sp³–sp³ one.

<!-- oc-more -->
Alkenes get more stable as more alkyl groups are attached to the double bond carbons. A tetrasubstituted alkene is more stable than a trisubstituted one, and so on down to ethene. Trans alkenes are more stable than cis because in the cis isomer the groups bump into each other.

We know this from heats of hydrogenation: the more stable the alkene, the less heat is released when it is hydrogenated to the same alkane. The extra stability comes from hyperconjugation (overlap of neighbouring C–H σ bonds with the π system) and stronger sp²–sp³ bonds.

> [!why] Why it matters
> This predicts which alkene is the main product of an elimination (Zaitsev, Chapter 11), and it explains heats of reaction.

## Electrophilic addition (7.7)
The π electrons are exposed and fairly loosely held, so the alkene acts as a **nucleophile**. With HBr there are two steps (an [[07 Definitions#Electrophilic addition reactions|electrophilic addition]]):

1. The π bond attacks the δ+ H of H–Br, and the H–Br electrons go onto Br. This gives a [[07 Definitions#Carbocation|carbocation]] and Br⁻. This step is slow and rate-determining.
2. Br⁻ donates a lone pair to C⁺. This step is fast.

- The same pattern works with HCl, HI (made from KI + H₃PO₄) and H₂O (which needs an acid catalyst, H₂SO₄, and gives an alcohol).
- The energy profile has two transition states with the carbocation intermediate in the valley between them. ΔG‡₁ > ΔG‡₂.

![[mech-ch07-hbr-addition-2-methylpropene-s1-52574dac62.svg]]
![[mech-ch07-hbr-addition-2-methylpropene-s2-e622fd7310.svg]]

<!-- oc-more -->
Because the π electrons stick out above and below the C=C, alkenes act as nucleophiles. An electrophile such as H⁺ (from HBr) is attacked by the π bond, forming a carbocation. A nucleophile, Br⁻, then attacks the carbocation to give the product.

The same pattern works with HCl, HBr, HI and water (with an acid catalyst), and with Br₂. Because the first step forms a carbocation, everything that affects carbocation stability affects the reaction.

> [!why] Why it matters
> This is the main way alkenes react. Chapters 8, 14 and 16 build on it.

## Markovnikov's rule (7.8)
When the alkene is unsymmetrical, only one of the two possible products forms, so the reaction is [[07 Definitions#Regiospecific|regiospecific]].

- [[07 Definitions#Markovnikov’s rule|Markovnikov's rule]]: H goes to the alkene carbon that already has more H atoms (fewer alkyl groups), and X goes to the carbon with more alkyl groups.
- The modern version is that the reaction goes through the **more substituted, more stable carbocation**.
- 2-methylpropene + HCl → 2-chloro-2-methylpropane only.
- If both alkene carbons are equally substituted (e.g. pent-2-ene), you get a mixture.
- To plan a synthesis, work backwards: the C–X carbon must have been one of the alkene carbons.

<!-- oc-more -->
When HX adds to an unsymmetrical alkene, two products are possible. Markovnikov's rule predicts the main one: the hydrogen goes to the carbon that already has more hydrogens, and X goes to the carbon with more alkyl groups. Propene + HBr gives mostly 2-bromopropane.

The modern reason is carbocation stability. Adding H⁺ to the end carbon gives a secondary carbocation, which is more stable than the primary one formed the other way. The more stable carbocation forms faster, so its product dominates.

> [!why] Why it matters
> Predicting the major product, and explaining it with carbocation stability, is a standard OCR question.

## Carbocation structure and stability (7.9)
- C⁺ is sp², planar, with 120° bond angles and an **empty p orbital** above and below the plane.
- Stability: 3° > 2° > 1° > CH₃⁺. Tertiary alkyl halides ionise most easily.
- There are two reasons. The [[07 Definitions#Inductive effect|inductive effect]]: alkyl groups push σ-electron density towards C⁺. **Hyperconjugation**: neighbouring C–H σ bonds that lie roughly parallel to the empty p orbital share some of their electron density with it.
- More alkyl groups means more C–H bonds that can do this, so the cation is more stable.

![[mol-327891a952.svg|220]]
*tert-butyl cation (3°): planar, vacant p orbital*

<!-- oc-more -->
A carbocation has a carbon with only three bonds and a positive charge. It is sp² and flat, with an empty p orbital. Stability increases from methyl < primary < secondary < tertiary.

Alkyl groups stabilise the positive charge in two ways. They push electron density towards the cation (the inductive effect), and neighbouring C–H bonds overlap with the empty p orbital and share their electrons (hyperconjugation). More alkyl groups mean more of both effects.

> [!why] Why it matters
> Carbocation stability explains Markovnikov's rule, SN1/E1 (Chapter 11) and rearrangements.

## The Hammond postulate (7.10)
Stability (ΔG°) and rate (ΔG‡) are different things. The [[07 Definitions#Hammond postulate|Hammond postulate]] links them: a [[07 Definitions#Transition state|transition state]] looks like the stable species nearest to it in energy.

- In an **endergonic** step the TS looks like the product. In an **exergonic** step it looks like the reactant.
- Protonating an alkene is endergonic, so its TS looks like the carbocation: one carbon is almost sp³ and the other carries most of the + charge.
- Anything that stabilises the cation (more alkyl groups) also stabilises that TS. So the more stable cation forms **faster**, and that is why the Markovnikov product wins.

<!-- oc-more -->
The Hammond postulate says that a transition state looks most like the species closest to it in energy. For an endothermic step such as carbocation formation, the transition state is close in energy to the carbocation, so it resembles the carbocation.

So anything that stabilises a carbocation also stabilises the transition state leading to it, lowering the activation energy. This is the link that explains why the more stable carbocation forms faster, which is the basis of Markovnikov's rule.

> [!why] Why it matters
> It is the general argument for why the more stable intermediate usually forms faster. You will use it again and again.

## Evidence: carbocation rearrangements (7.11)
A mechanism can never be fully proved, only shown to fit all the facts. Whitmore found that HX additions often give **rearranged** products. That only makes sense if a cation intermediate is present.

- 3-methylbut-1-ene + HCl gives 2-chloro-2-methylbutane. The 2° cation turns into a 3° cation by a [[07 Definitions#Hydride shift|hydride shift]]: an H moves with its electron pair (:H⁻) to the neighbouring C⁺.
- 3,3-dimethylbut-1-ene + HCl gives about half 2-chloro-2,3-dimethylbutane, formed by an [[07 Definitions#Alkyl shift|alkyl (methyl) shift]].
- A shift happens only between **adjacent** carbons, and it normally gives a **more stable** cation.
- Hydride shifts also happen in the biosynthesis of steroids, such as cholesterol.

<!-- oc-more -->
Sometimes HX addition gives an unexpected product with the carbon skeleton changed. For example, 3-methylbut-1-ene + HCl gives a lot of 2-chloro-2-methylbutane. The explanation is that the first secondary carbocation rearranges into a more stable tertiary one.

The rearrangement happens by a hydride shift (H moves with its electron pair to the neighbouring carbon) or an alkyl shift. These rearrangements are strong evidence that carbocations really are intermediates in these reactions.

> [!why] Why it matters
> Watch for rearrangements whenever a 2° cation sits next to a carbon that can become 3°, or next to a strained ring.

## Bioprospecting (Chemistry Matters)
Many drugs are [[07 Definitions#Natural product|natural products]], meaning secondary metabolites from plants and microbes. Examples are morphine, penicillin and erythromycin. Rapamycin, a drug that suppresses the immune system, came from a soil bacterium found on Rapa Nui (Easter Island). Less than 1% of organisms have been studied, so habitat loss could wipe out future medicines before anyone finds them.

> [!why] Why it matters
> More than half of new drug candidates come directly or indirectly from natural products, and many of them contain C=C bonds.

## Common mistakes

> [!mistake] Forgetting that O is ignored and N subtracted in DoU
> C₅H₉N is **not** treated like C₅H₉. Subtract one H for the N to get C₅H₈, so DoU = 2. Halogens are **added** to H. Oxygen changes nothing.

> [!mistake] Calling every Z isomer "cis"
> E/Z depends on CIP priorities, not on where the H atoms are. In (Z)-2-chlorobut-2-ene, the two CH₃ groups are on **opposite** sides (Cl outranks CH₃). Always rank the groups first.

> [!mistake] Ranking by the whole group's size
> CIP looks at atoms one sphere at a time: –CH₂Br beats –C≡N because Br > N at the first point of difference, and –OH beats –CH₂CH₂CH₂CH₃. Atomic number decides, not mass or size.

> [!mistake] Assigning E/Z when a carbon has two identical groups
> If either alkene carbon carries two identical groups (=CH₂, =C(CH₃)₂, or a symmetrical ring =C<), there are no E/Z isomers.

> [!mistake] Putting X on the less substituted carbon
> The H of HX goes to the carbon with **more** H atoms, so that the more substituted carbocation forms. Draw the cation and check that it is 3° or 2°, not 1°.

> [!mistake] Curly arrow from H to the alkene
> The arrow starts at the **π bond** (the electrons) and points to H. A second arrow goes from the H–Br bond to Br. In step 2 the arrow starts at a lone pair on Br⁻ and ends at C⁺.

> [!mistake] Ignoring possible rearrangements
> If the first cation is 2° and next to a CH(R)₂, a C(R)₃ or a small ring, consider a 1,2-shift to a 3° cation (or ring expansion). The product may be the rearranged one.

> [!mistake] Mixing up stability (ΔG°) and rate (ΔG‡)
> A more stable cation forms faster only because of the Hammond postulate: its TS resembles it. Say this link explicitly in explain-questions.

> [!mistake] Using heats of hydrogenation for alkenes that give different alkanes
> You can compare stabilities from ΔH°hydrog only if the alkenes give the **same** alkane, for example but-1-ene and the but-2-enes, which all give butane.

## Links to related chapters
- [[01 Simple Notes|01 · Structure and Bonding]]: sp² hybridisation and the π bond explain the rigid, planar C=C.
- [[05 Simple Notes|05 · Stereochemistry at Tetrahedral Centers]]: the same CIP sequence rules are used for R/S.
- [[06 Simple Notes|06 · An Overview of Organic Reactions]]: curly arrows, energy diagrams, ΔG° and ΔG‡, and the first look at HBr addition.
- [[08 Simple Notes|08 · Alkenes: Reactions and Synthesis]]: further additions (X₂, hydration, hydroboration, oxidation) and anti-Markovnikov routes.
- [[11 Simple Notes|11 · Reactions of Alkyl Halides: Nucleophilic Substitutions and Eliminations]]: carbocations again in SN1/E1, and Zaitsev's rule uses alkene stability.
- [[14 Simple Notes|14 · Conjugated Compounds and Ultraviolet Spectroscopy]]: HBr adds to dienes through allylic cations (1,2- and 1,4-addition).


## Data you'll use
[[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T4.6 Bond lengths and bond energies]] · [[T1.6 Physical constants]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 7})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 7, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
