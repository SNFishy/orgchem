---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 3
page: "simple"
tags: ["oc/ch03", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 3"]]})
```

> [!tabs]
> [[03 Source Notes|Source]] **Simple** [[03 Mechanisms|Mechanisms]] [[03 Flashcards|Flashcards]] [[03 Practice Questions|Questions]] [[03 Exam Paper|Paper]] [[03 Definitions|Defs]] [[03 Equations|Eqns]] [[02 Simple Notes|◀ 2]] [[04 Simple Notes|4 ▶]]

# 3 · Organic Compounds: Alkanes and Their Stereochemistry (simple)

> [!lede]
> Notes for chapter 3: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 3, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 3, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 3})
```

> [!oneline] In one sentence
> Organic compounds sort into families by their functional groups; alkanes, the simplest family, show how to name compounds systematically and how molecules change shape by rotating about single bonds.

## Functional groups
A [[03 Definitions#Functional group|functional group]] is a small set of atoms that reacts in the same way whatever molecule it is in. Ethene and the much larger menthene both have a C=C, so both add Br₂ across it in the same way. Size hardly matters; the functional group decides the chemistry.

- **C–C multiple bonds:** [[03 Definitions#Alkene|alkenes]] (C=C), [[03 Definitions#Alkyne|alkynes]] (C≡C), [[03 Definitions#Arene|arenes]] (benzene rings).
- **C singly bonded to an electronegative atom:** [[03 Definitions#Alkyl halide|haloalkanes]] (C–X), [[03 Definitions#Alcohol|alcohols]] (C–OH), [[03 Definitions#Ether|ethers]] (C–O–C), [[03 Definitions#Amine|amines]] (C–N), [[03 Definitions#Thiol|thiols]] (C–SH), [[03 Definitions#Sulfide|sulfides]] (C–S–C). These bonds are polar, with Cδ+.
- **[[03 Definitions#Carbonyl group|Carbonyl]] (C=O) families:** [[03 Definitions#Aldehyde|aldehydes]], [[03 Definitions#Ketone|ketones]], [[03 Definitions#Carboxylic acid|carboxylic acids]], [[03 Definitions#Ester|esters]], [[03 Definitions#Amide|amides]], acyl chlorides. What is attached to the C=O carbon decides which family it is.
- [[03 Definitions#Nitrile|Nitriles]] contain C≡N.

![[mol-99f2494aa6.svg|265]]
*2-(methylamino)phenylmethanol: an alcohol, an amine and an arene in one molecule*

<!-- oc-more -->
A functional group is the part of a molecule where the reactions happen. The rest of the molecule, the carbon skeleton, is mostly unreactive. So all alcohols react in similar ways because they all contain –OH, whatever size the carbon chain is.

This is the single most useful idea in organic chemistry: learn the reactions of each functional group once, and you can apply them to thousands of molecules. Groups are often sorted into those with C–C multiple bonds (alkenes, alkynes, arenes), those with carbon singly bonded to an electronegative atom (haloalkanes, alcohols, ethers, amines) and those with a C=O (aldehydes, ketones, acids and their derivatives).

> [!why] Why it matters
> Learn about two dozen functional groups and you can predict the reactions of millions of compounds.

## Alkanes and their isomers
[[03 Definitions#Alkanes|Alkanes]] are [[03 Definitions#Saturated|saturated]] [[03 Definitions#Hydrocarbons|hydrocarbons]], CₙH₂ₙ₊₂: only C–C and C–H single bonds, every carbon sp³ and tetrahedral.

- Methane, ethane and propane can each be drawn only one way. From C₄ upwards the carbons can be joined in more than one way.
- [[03 Definitions#Isomer|Isomers]] have the same formula but different structures. [[03 Definitions#Constitutional isomer|Constitutional isomers]] (structural isomers) have their atoms joined differently: butane and 2-methylpropane are both C₄H₁₀.
- Constitutional isomers can differ in the carbon skeleton, in the functional group (ethanol and methoxymethane) or in where the group sits (propan-1-amine and propan-2-amine).
- The number of isomers grows fast: 3 for C₅, 5 for C₆, 9 for C₇, 75 for C₁₀ and over 366 000 for C₂₀.
- Learn the names of the first ten [[03 Definitions#Straight-chain alkanes|straight-chain alkanes]]: meth-, eth-, prop-, but-, pent-, hex-, hept-, oct-, non- and dec-ane.

<!-- oc-more -->
Alkanes contain only carbon and hydrogen joined by single bonds, with the general formula CₙH₂ₙ₊₂. Every carbon is sp³ and tetrahedral. From butane onwards, the same formula can be built in more than one way: butane and 2-methylpropane are both C₄H₁₀. These are structural (constitutional) isomers.

The number of possible isomers grows very quickly: 3 for C₅H₁₂, 75 for C₁₀H₂₂ and over 4000 for C₁₅H₃₂. Isomers have different names and different physical properties, so you must be able to draw them all systematically.

> [!why] Why it matters
> Molecular formulae are not enough to identify a compound. You always need the structure.

## Alkyl groups and degree of substitution
Take an H off an alkane and you get an [[03 Definitions#Alkyl group|alkyl group]]. Name it by changing *-ane* to *-yl* (methyl, ethyl, propyl...). Removing an H from an inner carbon gives branched groups:

- C₃: propyl and isopropyl (1-methylethyl).
- C₄: butyl, *sec*-butyl (1-methylpropyl), isobutyl (2-methylpropyl), *tert*-butyl (1,1-dimethylethyl).

A carbon is [[03 Definitions#Primary, secondary, tertiary, and quaternary|primary, secondary, tertiary or quaternary]] (1°, 2°, 3°, 4°) when it is bonded to 1, 2, 3 or 4 other carbons. Hydrogens take the class of the carbon they sit on. There is no quaternary hydrogen, because a 4° carbon has no H left. [[03 Definitions#R group|R]] stands for "the rest of the molecule".

![[mol-2f7ba68b87.svg|265]]
*2,2,4-trimethylpentane: five 1° carbons, one 2°, one 3° and one 4°*

<!-- oc-more -->
Removing one hydrogen from an alkane gives an alkyl group, such as methyl (–CH₃) or ethyl (–CH₂CH₃). Alkyl groups are the branches you name on a chain.

Carbon atoms are classed by how many other carbons they are bonded to: primary (1°) has one, secondary (2°) two, tertiary (3°) three and quaternary (4°) four. Hydrogens take the class of the carbon they sit on. This classification matters later because 1°, 2° and 3° positions react at very different rates.

> [!why] Why it matters
> The 1°/2°/3° classification controls reactivity later: how alcohols oxidise, how carbocations and radicals are stabilised, and which of S_N1 or S_N2 happens.

## Naming alkanes (IUPAC)
A name has four parts: **prefix** (substituents), **[[03 Definitions#Locant|locants]]** (positions), **parent** (longest chain) and **suffix** (-ane). To name a branched alkane:

1. **Parent.** Find the longest continuous chain. You may have to "turn corners". If two chains are equally long, choose the one with more branches.
2. **Number** from the end nearer the first branch. If both ends tie, use the second branch to decide.
3. **[[03 Definitions#Substituent|Substituents]].** Give each one a locant. Two on the same carbon both get that number.
4. **Write the name as one word.** List substituents alphabetically, ignoring di-, tri- and the italic *sec-* and *tert-* (but *iso* counts). Put commas between numbers and hyphens between numbers and words: 3-ethyl-2,2-dimethylhexane.
5. **Branched substituents** are numbered from where they attach, then put in brackets: 2-methyl-6-(2-methylpropyl)decane.

<!-- oc-more -->
IUPAC names have a simple logic. Find the longest continuous carbon chain; that gives the stem (meth, eth, prop, but, pent…). Number the chain from the end that gives the substituents the lowest numbers. Then name each branch, put them in alphabetical order, and use di-, tri- for repeats.

For example, CH₃CH(CH₃)CH₂CH₃ has a four-carbon chain with a methyl on carbon 2, so it is 2-methylbutane. Always check that you have really found the longest chain, because it is easy to miss one that bends round a corner in a drawing.

> [!why] Why it matters
> One unambiguous name per structure is how chemists communicate. Every later naming rule (alkenes, alcohols...) is built on these steps.

## Properties of alkanes
- Alkanes are **unreactive** ([[03 Definitions#Paraffins|paraffins]], "little affinity"). They have non-polar C–H and C–C bonds and no lone pairs or π bonds.
- They **burn**: CH₄ + 2O₂ → CO₂ + 2H₂O, ΔH = −890 kJ/mol. This is why they are fuels.
- With **Cl₂ and UV light** they undergo radical substitution. Methane gives a mixture of CH₃Cl, CH₂Cl₂, CHCl₃ and CCl₄. This is a radical chain reaction, covered fully in Chapter 6.
- **Boiling points rise with chain length**, because longer chains have more surface contact and stronger London (dispersion) forces.
- **Branching lowers boiling point.** A branched molecule is more spherical, so it has less surface contact. Pentane boils at 36 °C, 2-methylbutane at 28 °C and 2,2-dimethylpropane at 9.5 °C.

![[mech-ch03-methane-chlorination-s1-a2cc52787f.svg]]
![[mech-ch03-methane-chlorination-s2-fb1b586568.svg]]
![[mech-ch03-methane-chlorination-s3-520e0c23a7.svg]]
![[mech-ch03-methane-chlorination-s4-d80b1f8135.svg]]
![[mech-ch03-methane-chlorination-s5-2cc6422dba.svg]]

<!-- oc-more -->
Alkanes are non-polar, so the only forces between their molecules are London forces. Bigger molecules have more electrons and more surface contact, so boiling points rise steadily along the series. Branched isomers are more compact, touch less, and have lower boiling points than straight-chain isomers.

Alkanes are quite unreactive because C–C and C–H bonds are strong and non-polar, so there is nothing for nucleophiles or electrophiles to attack. Their main reactions are combustion and radical halogenation.

> [!why] Why it matters
> These trends explain fractional distillation of crude oil, and why branched alkanes make better petrol.

## Conformations of ethane
Groups at the ends of a C–C σ bond can rotate, because the bond is cylindrically symmetrical. The different shapes this gives are [[03 Definitions#Conformations|conformations]] ([[03 Definitions#Conformers|conformers]]). They interconvert millions of times a second, so they are not separate compounds.

- Draw them as a [[03 Definitions#Sawhorse representation|sawhorse]] or as a [[03 Definitions#Newman projection|Newman projection]]. A Newman projection looks straight down the bond: the front carbon is a point and the back carbon is a circle.
- [[03 Definitions#Staggered conformation|Staggered]] (bonds 60° apart) is the most stable. [[03 Definitions#Eclipsed conformation|Eclipsed]] (bonds lined up) is 12 kJ/mol higher in energy.
- That 12 kJ/mol is [[03 Definitions#Torsional strain|torsional strain]]: 3 × 4.0 kJ/mol for the three H/H eclipsing pairs. Plot energy against the [[03 Definitions#Dihedral angle|dihedral angle]] and you get three maxima and three minima.
- About 99 % of ethane molecules are near staggered at any instant.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/c5a976de7b.sdf", "svg": "07 Molecules/_svg/c5a976de7b.svg", "name": "ethane", "role": "", "dashed": [], "note": "07 Molecules/ethane"}], "h": 230})
```


<!-- oc-more -->
Atoms can rotate around a C–C single bond, and each arrangement is called a conformation. In ethane, looking down the C–C bond (a Newman projection), the hydrogens on the front carbon can sit between those on the back carbon (staggered) or directly in front of them (eclipsed).

The eclipsed form is about 12 kJ mol⁻¹ higher in energy because the C–H bonding electrons repel each other (torsional strain). At room temperature there is plenty of energy to rotate, so ethane spins freely, but it spends most of its time in the staggered form.

> [!why] Why it matters
> The 3D shape of a molecule, not just its connectivity, decides how it packs, how it reacts and how it fits an enzyme.

## Conformations of other alkanes
- **Propane** has a barrier of 14 kJ/mol: two H/H (4.0 each) plus one H/CH₃ (6.0).
- **Butane** (looking down C2–C3) has several conformations:
  - [[03 Definitions#Anti conformation|anti]] (CH₃ groups at 180°): 0 kJ/mol, the most stable.
  - [[03 Definitions#Gauche conformation|gauche]] (CH₃ groups at 60°): 3.8 kJ/mol, from [[03 Definitions#Steric strain|steric strain]].
  - eclipsed CH₃/H: 16 kJ/mol.
  - fully eclipsed CH₃/CH₃: 19 kJ/mol, the least stable.
- Energy costs from Table 3.5: H/H eclipsed 4.0, H/CH₃ eclipsed 6.0, CH₃/CH₃ eclipsed 11, CH₃/CH₃ gauche 3.8 kJ/mol.
- Longer alkanes are most stable fully staggered, with the C–C bonds anti, which gives the zig-zag chain.
- "More stable" means "more common at equilibrium", not "the only shape present".

![[mol-d45b15b2d2.svg|447]]
*decane: the all-anti zig-zag is the most stable conformation*

<!-- oc-more -->
In butane, the two methyl groups make things more interesting. When the methyls are opposite each other (anti), the energy is lowest. When they are 60° apart (gauche), they bump slightly, costing about 3.8 kJ mol⁻¹ of steric strain. When they are eclipsed, the energy is highest.

Bigger groups mean bigger strain. That is why long alkane chains prefer a zig-zag shape, with every bond anti: it keeps the bulky parts as far apart as possible.

> [!why] Why it matters
> Adding up strain energies predicts which conformation dominates. The same idea explains cyclohexane chairs in Chapter 4.

## Petrol (Chemistry Matters)
- Crude oil is separated by fractional distillation into straight-run gasoline (30–200 °C), kerosene (175–300 °C) and diesel (275–400 °C).
- Straight-chain alkanes cause **engine knock**. The **[[03 Definitions#Octane number|octane number]]** scale sets heptane at 0 and 2,2,4-trimethylpentane at 100.
- **[[03 Definitions#Catalytic cracking|Catalytic cracking]]** breaks C₁₁–C₁₄ alkanes into smaller, branched molecules.
- **[[03 Definitions#Reforming|Reforming]]** turns C₆–C₈ alkanes into arenes.
- Both processes raise the octane number.

> [!why] Why it matters
> These are real industrial uses of structure–property relationships (OCR Module 4.1 links).

## Common mistakes
> [!mistake] Choosing the chain as drawn
> Picking the horizontal chain as the parent → always hunt for the longest continuous chain, turning corners if needed.

> [!mistake] Numbering from the wrong end
> Giving the lowest number to the *last* substituent or to the sum of locants → number from the end nearer the *first* branch point (first point of difference).

> [!mistake] Alphabetising with multipliers
> Writing 2,2-dimethyl-4-ethylhexane → ignore di-/tri- (and *sec-*, *tert-*) when alphabetising: 4-ethyl-2,2-dimethylhexane.

> [!mistake] Counting a carbon as "primary" by its hydrogens
> Calling CH₃ in methane "primary" or judging by H count → classify by the number of *carbons* bonded to that carbon.

> [!mistake] Conformers counted as isomers
> Drawing the anti and gauche forms of butane as two "isomers" in an isomer-count question → conformers interconvert by rotation; they are the same compound.

> [!mistake] Same compound drawn twice
> Counting CH₃CH₂CH₂CH₃ drawn bent as a new isomer → check the connectivity: a bent chain is still unbranched.

> [!mistake] Gauche is not eclipsed
> Saying gauche butane is strained by eclipsing → gauche is *staggered*; its 3.8 kJ/mol is steric strain between the methyl groups.

> [!mistake] Branching and boiling point
> Saying branching increases bp because the molecule is "bigger" → same Mr, but less surface contact → weaker London forces → lower bp.

> [!mistake] Newman projection carbons
> Drawing front-carbon bonds to the circle edge → front bonds meet at the centre; back-carbon bonds start at the circle.

## Links to related chapters
- [[01 Simple Notes|01 · Structure and Bonding]]: sp³ hybridisation and σ-bond symmetry that allow rotation.
- [[02 Simple Notes|02 · Polar Covalent Bonds; Acids and Bases]]: bond polarity in functional groups and dispersion forces.
- [[04 Simple Notes|04 · Cycloalkanes and Their Stereochemistry]]: ring strain and chair conformations build on torsional and steric strain.
- [[05 Simple Notes|05 · Stereochemistry at Tetrahedral Centers]]: the next kind of isomerism (stereoisomers).
- [[06 Simple Notes|06 · An Overview of Organic Reactions]]: the radical chlorination of methane in detail.
- [[10 Simple Notes|10 · Organohalides]]: radical halogenation of alkanes and naming haloalkanes.


## Data you'll use
[[T4.6 Bond lengths and bond energies]] · [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T5.4 Organic compounds - traditional and systematic names]] · [[T5.5 Organic compounds - physical and thermochemical data]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 3})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 3, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
