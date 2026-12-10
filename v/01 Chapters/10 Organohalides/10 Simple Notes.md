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
> Short notes for chapter 10: the key ideas in plain words, then the common mistakes.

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

> [!why] Why it matters
> Alkyl halides are the "starter" functional group for substitution and elimination (Chapter 11), and a simple model for many biological reactions.

## Naming and the C–X bond (10.1)
- IUPAC treats the halogen as a prefix on the parent alkane: a [[10 Definitions#Haloalkane|haloalkane]].
- Rules: (1) longest chain (it must contain any C=C or C≡C); (2) number from the end nearer the first substituent, alkyl or halo alike; (3) if it is still a tie, start from the end nearer the substituent that comes first alphabetically. List substituents alphabetically.
- Going down the group, C–X gets **longer** (139 → 214 pm) and **weaker** (460 → 239 kJ mol⁻¹).
- The C–X bond is polar, Cδ+–Xδ−, so the carbon is an **electrophile**.

![[mol-2febb62ec6.svg|265]]
*2-bromo-4-methylpentane*

> [!why] Why it matters
> The weakening of C–X from F to I explains why iodides react fastest and fluorides hardly react at all.

## Radical halogenation of alkanes (10.2)
- Alkane + Cl₂ or Br₂ in UV light gives a haloalkane by [[10 Definitions#Radical substitution|radical substitution]].
- Three kinds of step: [[10 Definitions#Initiation|initiation]] (light splits Cl₂ into 2 Cl·), [[10 Definitions#Propagation|propagation]] (Cl· + CH₄ → HCl + ·CH₃, then ·CH₃ + Cl₂ → CH₃Cl + Cl·, repeating) and [[10 Definitions#Termination|termination]] (two radicals join).
- It is a poor synthetic method: you get CH₂Cl₂, CHCl₃, CCl₄ too, and different isomers.
- Not all hydrogens are equal: 3° H > 2° H > 1° H. For chlorination, per H the ratio is about 5 : 3.5 : 1; bromination is far more selective (1640 : 82 : 1).
- Reason: weaker C–H bonds (3° 400, 2° 410, 1° 421 kJ mol⁻¹) mean more stable radicals, which form faster.

> [!why] Why it matters
> Counting hydrogens × reactivity lets you predict product percentages — a classic exam calculation.

## Allylic bromination with NBS (10.3)
- [[10 Definitions#N-Bromosuccinimide (NBS)|NBS]] + light puts Br on the carbon next to a C=C — the [[10 Definitions#Allylic|allylic]] position. Cyclohexene gives 3-bromocyclohexene.
- Mechanism is a radical chain: Br· removes an allylic H → allylic radical + HBr; HBr + NBS → Br₂ (kept at very low concentration); allylic radical + Br₂ → product + Br·.
- The allylic C–H is weak (≈ 370 kJ mol⁻¹ vs 410 for 2° alkyl and 465 for vinylic), so it is the H that gets taken.
- Radical stability: allylic > 3° > 2° > 1° > methyl > vinylic.

![[mol-6f8ab5a798.svg|229]]
*3-bromocyclohexene*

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


> [!why] Why it matters
> Delocalisation is the single most useful idea for explaining stability of radicals, cations and anions throughout the course.

## Alkyl halides from alcohols (10.5)
- The most general route. 3° alcohols react fast with HCl or HBr even in cold ether: 1-methylcyclohexanol + HCl → 1-chloro-1-methylcyclohexane.
- 1° and 2° alcohols are slow with HX, so use [[10 Definitions#Thionyl chloride|thionyl chloride]] (SOCl₂, → RCl + SO₂ + HCl) or [[10 Definitions#Phosphorus tribromide|phosphorus tribromide]] (PBr₃, → RBr + H₃PO₃).
- These are mild, high-yielding and avoid acid-catalysed rearrangements. Alkyl fluorides: HF–pyridine or (CH₃CH₂)₂NSF₃ (DAST).

> [!why] Why it matters
> Alcohols are easy to make, so ROH → RX is the normal way into alkyl halide chemistry.

## Grignard reagents (10.6)
- RX + Mg in dry ether or THF → RMgX, a [[10 Definitions#Grignard reagent (RMgX)|Grignard reagent]] — an [[10 Definitions#Organometallic compound|organometallic compound]]. Works for alkyl, vinylic and aryl Cl, Br, I (not F).
- The C–Mg bond is polarised Cδ−–Mgδ+, so the carbon acts like a [[10 Definitions#Carbanion|carbanion]]: a strong nucleophile and a very strong base.
- Water destroys it: RMgX + H₂O → RH + HOMgX. Use D₂O instead to put a deuterium where the halogen was.

![[mol-4a8cf6d139.svg|229]]
*ethylmagnesium bromide*

> [!why] Why it matters
> Turning an electrophilic C–X carbon into a nucleophilic C–Mg carbon ("umpolung") is the key to building C–C bonds in Chapter 17 and beyond.

## Organometallic coupling reactions (10.7)
- RX + 2 Li → [[10 Definitions#Alkyllithium|RLi]]; 2 RLi + CuI → R₂CuLi, a [[10 Definitions#Gilman reagent (LiR2Cu)|Gilman reagent]].
- R₂CuLi + R′X → R–R′ + RCu + LiX: an [[10 Definitions#Organometallic coupling reaction|organometallic coupling reaction]] that makes a new C–C bond. Works with alkyl, vinylic and aryl halides (not fluorides) and keeps C=C geometry. Used to make the housefly pheromone muscalure.
- The [[10 Definitions#Suzuki–Miyaura reaction|Suzuki–Miyaura reaction]] couples ArX with Ar′B(OH)₂ using a Pd catalyst and base to make a [[10 Definitions#Biaryl|biaryl]]. Cycle: [[10 Definitions#Oxidative addition|oxidative addition]] → [[10 Definitions#Transmetallation|transmetallation]] → [[10 Definitions#Reductive elimination|reductive elimination]].
- Suzuki only works for aryl/vinyl partners but uses catalytic, less toxic Pd — widely used for drugs (valsartan).

![[mol-c6d9f75292.svg|338]]
*first Suzuki product in the valsartan synthesis*

> [!why] Why it matters
> Making C–C bonds is how chemists build big molecules from small ones; Suzuki coupling won the 2010 Nobel Prize.

## Oxidation and reduction in organic chemistry (10.8)
- [[10 Definitions#Organic oxidation|Organic oxidation]]: C gains bonds to O, N or X, or loses bonds to H. [[10 Definitions#Organic reduction|Organic reduction]]: the reverse.
- CH₄ + Cl₂ → CH₃Cl is an oxidation; RCl → RMgCl → RH is a reduction; alkene + HBr is neither (one C–H and one C–Br form).
- [[10 Definitions#Oxidation level|Oxidation level]] = (C–O + C–N + C–X bonds) − (C–H bonds) for compounds with the same number of carbons. Alkanes lowest, CO₂ highest.

> [!why] Why it matters
> A quick bond count tells you whether you need an oxidising agent, a reducing agent or neither for any step in a synthesis.

## Naturally occurring organohalides
- Kelp, volcanoes and forest fires release about 5 million tonnes of CH₃Cl a year — far more than industry.
- Organisms use organohalides for defence (feeding deterrents, natural pesticides); our immune cells even halogenate bacteria with a peroxidase enzyme.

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
