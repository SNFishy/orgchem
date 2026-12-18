---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 10
page: "simple"
tags: ["oc/ch10", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 10"]]})
```

> [!tabs]
> [[10 Source Notes|Source]] **Simple** [[10 Mechanisms|Mechanisms]] [[10 Flashcards|Flashcards]] [[10 Practice Questions|Questions]] [[10 Exam Paper|Paper]] [[10 Definitions|Defs]] [[10 Equations|Eqns]] [[09 Simple Notes|◀ 9]] [[11 Simple Notes|11 ▶]]

# 10 · Organohalides (simple)

> [!lede]
> Notes for chapter 10: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 10, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 10, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 10})
```

> [!oneline] In one sentence
> Organohalides are named as haloalkanes, made by radical halogenation, NBS allylic bromination or from alcohols, and turned into carbon nucleophiles (Grignard, organolithium, Gilman reagents) and palladium couplings that build new C–C bonds.

## What organohalides are
- An [[10 Definitions#Organohalide|organohalide]] has a halogen (F, Cl, Br, I) bonded to carbon. This chapter is mainly about the [[10 Definitions#Alkyl halide|alkyl halide]], where X sits on an sp³ carbon.
- They are everywhere: solvents (dichloromethane), anaesthetics (halothane), refrigerants, pesticides and the sweetener sucralose. Nature makes more than 5000 of them, especially in marine organisms.
- Halogen on a C=C carbon = [[10 Definitions#Vinylic halide|vinylic halide]]; on a benzene ring = [[10 Definitions#Aryl halide|aryl halide]]. These behave differently from alkyl halides.

<!-- oc-more -->
Organohalides are compounds where a halogen (F, Cl, Br or I) is bonded to carbon. When the carbon is sp³ (a normal saturated carbon) they are called alkyl halides or haloalkanes. These are the most useful ones, because the C–X bond can be swapped for many other groups.

Halogens attached directly to a C=C or a benzene ring behave quite differently: their C–X bonds are stronger and they do not take part in the usual substitution reactions.

> [!why] Why it matters
> Alkyl halides are the "starter" functional group for substitution and elimination (Chapter 11), and a simple model for many biological reactions.

## Naming and the C–X bond (10.1)
- IUPAC treats the halogen as a prefix on the parent alkane: a [[10 Definitions#Haloalkane|haloalkane]].
- Rules: (1) longest chain (it must contain any C=C or C≡C); (2) number from the end nearer the first substituent, alkyl or halo alike; (3) if it is still a tie, start from the end nearer the substituent that comes first alphabetically. List substituents alphabetically.
- Going down the group, C–X gets **longer** (139 → 214 pm) and **weaker** (460 → 239 kJ mol⁻¹).
- The C–X bond is polar, Cδ+–Xδ−, so the carbon is an **electrophile**.

![[mol-2febb62ec6.svg|265]]
*2-bromo-4-methylpentane*

<!-- oc-more -->
In IUPAC names, the halogen is just a prefix (fluoro, chloro, bromo, iodo) and is treated like an alkyl branch, so numbering follows the normal rules. 2-bromo-4-methylpentane is a typical name.

The C–X bond is polar, with the carbon δ+ and the halogen δ−, so the carbon is open to attack by nucleophiles. Going down the group, the C–X bond gets longer and weaker. C–I is the weakest, so iodoalkanes react fastest; C–F is so strong that fluoroalkanes hardly react at all.

> [!why] Why it matters
> The weakening of C–X from F to I explains why iodides react fastest and fluorides hardly react at all.

## Radical halogenation of alkanes (10.2)
- Alkane + Cl₂ or Br₂ in UV light gives a haloalkane by [[10 Definitions#Radical substitution|radical substitution]].
- Three kinds of step: [[10 Definitions#Initiation|initiation]] (light splits Cl₂ into 2 Cl·), [[10 Definitions#Propagation|propagation]] (Cl· + CH₄ → HCl + ·CH₃, then ·CH₃ + Cl₂ → CH₃Cl + Cl·, repeating) and [[10 Definitions#Termination|termination]] (two radicals join).
- It is a poor synthetic method: you get CH₂Cl₂, CHCl₃, CCl₄ too, and different isomers.
- Not all hydrogens are equal: 3° H > 2° H > 1° H. For chlorination, per H the ratio is about 5 : 3.5 : 1; bromination is far more selective (1640 : 82 : 1).
- Reason: weaker C–H bonds (3° 400, 2° 410, 1° 421 kJ mol⁻¹) mean more stable radicals, which form faster.

<!-- oc-more -->
Alkanes react with chlorine or bromine in UV light. The light splits X₂ into two radicals (initiation). A halogen radical removes an H from the alkane, making HX and an alkyl radical, which then reacts with X₂ to make the haloalkane and a new halogen radical (propagation). The chain stops when two radicals meet (termination).

The problem is control. Further substitution gives di-, tri- and tetra-halides, and in larger alkanes each kind of hydrogen can be replaced, giving mixtures. To predict the product ratio, multiply the number of each type of hydrogen by its relative reactivity (3° > 2° > 1°).

> [!why] Why it matters
> Counting hydrogens × reactivity lets you predict product percentages — a classic exam calculation.

## Allylic bromination with NBS (10.3)
- [[10 Definitions#N-Bromosuccinimide (NBS)|NBS]] + light puts Br on the carbon next to a C=C — the [[10 Definitions#Allylic|allylic]] position. Cyclohexene gives 3-bromocyclohexene.
- Mechanism is a radical chain: Br· removes an allylic H → allylic radical + HBr; HBr + NBS → Br₂ (kept at very low concentration); allylic radical + Br₂ → product + Br·.
- The allylic C–H is weak (≈ 370 kJ mol⁻¹ vs 410 for 2° alkyl and 465 for vinylic), so it is the H that gets taken.
- Radical stability: allylic > 3° > 2° > 1° > methyl > vinylic.

![[mol-6f8ab5a798.svg|229]]
*3-bromocyclohexene*

<!-- oc-more -->
N-bromosuccinimide (NBS) is a clever reagent that puts a bromine on the carbon next to a double bond (the allylic position) without adding across the double bond. It works by providing a very low, steady concentration of Br₂.

At that low concentration, addition to the C=C is too slow, and instead a bromine radical removes the weak allylic C–H. The allylic radical then reacts with Br₂. The allylic C–H is weak because the radical formed is stabilised by resonance with the C=C.

> [!why] Why it matters
> NBS lets you functionalise next to a double bond without adding Br₂ across it — handy for making dienes.

## Why the allyl radical is stable: resonance (10.4)
- In the [[10 Definitions#Allyl radical|allyl radical]] the radical carbon is sp² and its p orbital overlaps with the π bond, so the unpaired electron is [[10 Definitions#Delocalized|delocalized]] over both end carbons.
- Two resonance forms; the real structure is a [[10 Definitions#Resonance hybrid|resonance hybrid]]. More resonance forms = more stable.
- Consequence: Br can bond at **either end**, so unsymmetrical alkenes give mixtures. Oct-1-ene gives 3-bromooct-1-ene (17%) and 1-bromooct-2-ene (83%) — the less hindered end wins.
- Allylic bromides + base ([[10 Definitions#Dehydrohalogenation|dehydrohalogenation]]) give conjugated dienes, e.g. cyclohexa-1,3-diene.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/bd38d7cca2.sdf", "svg": "07 Molecules/_svg/bd38d7cca2.svg", "name": "allyl radical", "role": "", "dashed": [], "note": "07 Molecules/allyl radical"}], "h": 230})
```


<!-- oc-more -->
In the allyl radical, the unpaired electron is on a carbon right next to a C=C. The p orbital holding that electron lines up with the π bond, so the three p orbitals overlap and the electron is shared over both end carbons. We draw this with two resonance forms.

Spreading out (delocalising) the unpaired electron makes the radical more stable. The consequence is that the bromine can attach at either end of the allylic system, so unsymmetrical alkenes give two products.

> [!why] Why it matters
> Delocalisation is the single most useful idea for explaining stability of radicals, cations and anions throughout the course.

## Alkyl halides from alcohols (10.5)
- The most general route. 3° alcohols react fast with HCl or HBr even in cold ether: 1-methylcyclohexanol + HCl → 1-chloro-1-methylcyclohexane.
- 1° and 2° alcohols are slow with HX, so use [[10 Definitions#Thionyl chloride|thionyl chloride]] (SOCl₂, → RCl + SO₂ + HCl) or [[10 Definitions#Phosphorus tribromide|phosphorus tribromide]] (PBr₃, → RBr + H₃PO₃).
- These are mild, high-yielding and avoid acid-catalysed rearrangements. Alkyl fluorides: HF–pyridine or (CH₃CH₂)₂NSF₃ (DAST).

<!-- oc-more -->
The commonest way to make haloalkanes in the lab is from alcohols, which are cheap and easy to get. Tertiary alcohols react quickly with concentrated HCl or HBr at room temperature, through a carbocation.

Primary and secondary alcohols react only slowly with HX and may rearrange, so better reagents are used: thionyl chloride (SOCl₂) for chlorides and phosphorus tribromide (PBr₃) for bromides. These convert the OH into a good leaving group and then replace it, under mild conditions.

> [!why] Why it matters
> Alcohols are easy to make, so ROH → RX is the normal way into alkyl halide chemistry.

## Grignard reagents (10.6)
- RX + Mg in dry ether or THF → RMgX, a [[10 Definitions#Grignard reagent (RMgX)|Grignard reagent]] — an [[10 Definitions#Organometallic compound|organometallic compound]]. Works for alkyl, vinylic and aryl Cl, Br, I (not F).
- The C–Mg bond is polarised Cδ−–Mgδ+, so the carbon acts like a [[10 Definitions#Carbanion|carbanion]]: a strong nucleophile and a very strong base.
- Water destroys it: RMgX + H₂O → RH + HOMgX. Use D₂O instead to put a deuterium where the halogen was.

![[mol-4a8cf6d139.svg|229]]
*ethylmagnesium bromide*

<!-- oc-more -->
Reacting a haloalkane with magnesium metal in dry ether gives a Grignard reagent, RMgX. Magnesium is much less electronegative than carbon, so the C–Mg bond is polarised the other way round from C–X: the carbon is now δ−. The carbon has switched from an electrophile to a nucleophile.

Grignard reagents behave like carbanions. They attack carbonyl compounds to form new C–C bonds, which is one of the most useful reactions in synthesis. They are also very strong bases, so any water, alcohol or acid destroys them, which is why everything must be dry.

> [!why] Why it matters
> Turning an electrophilic C–X carbon into a nucleophilic C–Mg carbon ("umpolung") is the key to building C–C bonds in Chapter 17 and beyond.

## Organometallic coupling reactions (10.7)
- RX + 2 Li → [[10 Definitions#Alkyllithium|RLi]]; 2 RLi + CuI → R₂CuLi, a [[10 Definitions#Gilman reagent (LiR2Cu)|Gilman reagent]].
- R₂CuLi + R′X → R–R′ + RCu + LiX: an [[10 Definitions#Organometallic coupling reaction|organometallic coupling reaction]] that makes a new C–C bond. Works with alkyl, vinylic and aryl halides (not fluorides) and keeps C=C geometry. Used to make the housefly pheromone muscalure.
- The [[10 Definitions#Suzuki–Miyaura reaction|Suzuki–Miyaura reaction]] couples ArX with Ar′B(OH)₂ using a Pd catalyst and base to make a [[10 Definitions#Biaryl|biaryl]]. Cycle: [[10 Definitions#Oxidative addition|oxidative addition]] → [[10 Definitions#Transmetallation|transmetallation]] → [[10 Definitions#Reductive elimination|reductive elimination]].
- Suzuki only works for aryl/vinyl partners but uses catalytic, less toxic Pd — widely used for drugs (valsartan).

![[mol-c6d9f75292.svg|338]]
*first Suzuki product in the valsartan synthesis*

<!-- oc-more -->
Some reactions join two carbon pieces directly. Lithium dialkylcuprates (Gilman reagents, R₂CuLi) react with haloalkanes, haloalkenes and aryl halides to swap the halogen for an R group, making a new C–C bond.

Modern chemistry relies heavily on palladium-catalysed couplings. The Suzuki–Miyaura reaction joins an aryl halide to an arylboronic acid using a palladium catalyst and base, making biaryls. It works in mild conditions and is used to make many drugs.

> [!why] Why it matters
> Making C–C bonds is how chemists build big molecules from small ones; Suzuki coupling won the 2010 Nobel Prize.

## Oxidation and reduction in organic chemistry (10.8)
- [[10 Definitions#Organic oxidation|Organic oxidation]]: C gains bonds to O, N or X, or loses bonds to H. [[10 Definitions#Organic reduction|Organic reduction]]: the reverse.
- CH₄ + Cl₂ → CH₃Cl is an oxidation; RCl → RMgCl → RH is a reduction; alkene + HBr is neither (one C–H and one C–Br form).
- [[10 Definitions#Oxidation level|Oxidation level]] = (C–O + C–N + C–X bonds) − (C–H bonds) for compounds with the same number of carbons. Alkanes lowest, CO₂ highest.

<!-- oc-more -->
In organic chemistry, oxidation means a carbon gains bonds to electronegative atoms (O, N, halogens) or loses bonds to hydrogen. Reduction is the reverse: gaining C–H bonds or losing bonds to O, N or X.

So converting methane to chloromethane is an oxidation, and converting a ketone to an alcohol is a reduction. Adding HBr to an alkene is neither, because one C–H and one C–Br bond form together. Counting bonds this way tells you whether a step needs an oxidising agent, a reducing agent or neither.

> [!why] Why it matters
> A quick bond count tells you whether you need an oxidising agent, a reducing agent or neither for any step in a synthesis.

## Naturally occurring organohalides
- Kelp, volcanoes and forest fires release about 5 million tonnes of CH₃Cl a year — far more than industry.
- Organisms use organohalides for defence (feeding deterrents, natural pesticides); our immune cells even halogenate bacteria with a peroxidase enzyme.

<!-- oc-more -->
It is easy to think of organohalides as only man-made chemicals, but nature makes thousands of them. Seaweeds and other marine organisms produce many bromine and chlorine compounds, often as defences against predators. Volcanoes, forest fires and kelp release millions of tonnes of chloromethane every year.

Some natural organohalides are powerful drugs, such as the antibiotic vancomycin, which contains two chlorine atoms.

> [!why] Why it matters
> "Halogenated = man-made pollutant" is wrong; the chemistry in this chapter happens in nature too.

## Common mistakes

> [!mistake] Numbering halogens with priority
> Giving the halogen the lowest number automatically → In haloalkanes halo and alkyl groups are equal; number from the end nearer the **first** substituent of any kind, then use alphabetical order only to break a tie.

> [!mistake] Forgetting to count hydrogens
> Predicting product ratio from 1°/2°/3° reactivity alone → multiply by the number of equivalent H atoms of each type (e.g. butane has 6 × 1° H but only 4 × 2° H).

> [!mistake] Drawing NBS as adding Br₂ across C=C
> Writing a 1,2-dibromide as the NBS product → NBS substitutes an **allylic H**; the C=C stays (it may move along by one carbon).

> [!mistake] Only one product from an unsymmetrical allylic radical
> Showing just the bromide at the radical carbon you first drew → the radical is delocalised, so draw bromine at **both** ends and check which products are identical.

> [!mistake] Wrong curly arrows in radical steps
> Using double-headed arrows for homolysis → each electron moves on its own: use single-headed (fish-hook) arrows, and show the unpaired electron as a dot on the atom.

> [!mistake] Grignard reagent with an OH or NH in the molecule
> Planning RMgX from a bromo-alcohol or bromo-acid → the C–Mg carbon is a strong base and is instantly protonated by O–H, N–H, S–H or terminal alkyne C–H; protect or choose another route.

> [!mistake] Using fluorides in organometallic chemistry
> Trying RF + Mg or R₂CuLi + RF → C–F is too strong (460 kJ mol⁻¹); use Cl, Br or I.

> [!mistake] HX for primary alcohols
> Using HBr on a 1° alcohol at room temperature → it is slow and can rearrange; use PBr₃ or SOCl₂ for 1° and 2° alcohols, HX for 3°.

> [!mistake] Calling HBr addition an oxidation
> "A halogen was added, so it's oxidation" → count bonds: HBr adds one C–Br **and** one C–H, so the oxidation level is unchanged (neither).

## Links to related chapters
- [[06 Simple Notes|06 · An Overview of Organic Reactions]]: radical reactions, bond dissociation energies and the first look at radical chlorination.
- [[02 Simple Notes|02 · Polar Covalent Bonds; Acids and Bases]]: resonance rules and pKa used for allyl radicals and Grignard basicity.
- [[08 Simple Notes|08 · Alkenes: Reactions and Synthesis]]: HX and X₂ addition to alkenes, other ways to make alkyl halides; oxidation/reduction ideas.
- [[11 Simple Notes|11 · Reactions of Alkyl Halides: Nucleophilic Substitutions and Eliminations]]: what alkyl halides do next (SN1, SN2, E1, E2), including the SOCl₂/PBr₃ mechanisms.
- [[17 Simple Notes|17 · Alcohols and Phenols]]: Grignard reagents adding to carbonyl compounds to make alcohols.
- [[14 Simple Notes|14 · Conjugated Compounds and Ultraviolet Spectroscopy]]: more on allylic systems and delocalisation.


## Data you'll use
[[T4.6 Bond lengths and bond energies]] · [[T4.4 Atomic radii and Pauling electronegativities]] · [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T6.5 Equilibrium constants for acids and bases]] · [[T1.6 Physical constants]] · [[T2.1 Atomic masses, sizes and abundances]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 10})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 10, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
