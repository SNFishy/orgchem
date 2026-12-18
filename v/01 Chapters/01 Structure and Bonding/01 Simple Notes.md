---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 1
page: "simple"
tags: ["oc/ch01", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 1"]]})
```

> [!tabs]
> [[01 Source Notes|Source]] **Simple** [[01 Mechanisms|Mechanisms]] [[01 Flashcards|Flashcards]] [[01 Practice Questions|Questions]] [[01 Exam Paper|Paper]] [[01 Definitions|Defs]] [[01 Equations|Eqns]] [[02 Simple Notes|2 ▶]]

# 1 · Structure and Bonding (simple)

> [!lede]
> Notes for chapter 1: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 1, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 1, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 1})
```

> [!oneline] In one sentence
> Carbon has four valence electrons, so it forms four strong covalent bonds that point in definite directions (described by sp³, sp² and sp hybrid orbitals), and that is why carbon can build the huge variety of molecules we draw with condensed and skeletal structures.

## What organic chemistry is
- [[01 Definitions#Organic chemistry|Organic chemistry]] is simply the chemistry of carbon compounds. The old idea that "organic" substances came only from living things was dropped in the 1800s.
- Carbon is special because it sits in the middle of period 2 (group 4/14): it shares its four valence electrons to make four strong bonds, and it bonds happily to itself, making chains and rings.
- That is why almost all of the ~200 million known compounds contain carbon – from methane (1 C) to DNA (over 100 million C).
- Organic compounds include proteins, DNA, foods, medicines, dyes and polymers.

<!-- oc-more -->
Organic chemistry is simply the chemistry of carbon compounds. Carbon is special because each atom can form four strong covalent bonds, and carbon atoms can bond to each other in chains, branches and rings of almost any size. That is why there are millions of organic compounds, from methane with one carbon to DNA with billions.

Living things are built from organic molecules, but so are plastics, medicines, dyes and fuels. Once you understand how a few functional groups behave, you can predict the chemistry of molecules you have never seen before.

> [!why] Why it matters
> Every later chapter is about how these carbon frameworks are built, shaped and changed.

## Atoms: the nucleus (1.1)
- An atom is a tiny, dense, positive nucleus (protons + neutrons) surrounded by electrons about $10^{-10}$ m away. Atoms are ~200 pm across.
- [[01 Definitions#Atomic number, Z|Atomic number]] $Z$ = number of protons. [[01 Definitions#Mass number (A)|Mass number]] $A$ = protons + neutrons.
- [[01 Definitions#Isotopes|Isotopes]] have the same $Z$ but different $A$: carbon is 98.89% $^{12}$C and 1.11% $^{13}$C (plus a trace of $^{14}$C).
- The [[01 Definitions#Atomic mass|atomic mass]] (atomic weight) is the weighted average of the isotopes: 12.011 u for carbon.
- Units: 1 pm = $10^{-12}$ m; 1 Å = 100 pm.

<!-- oc-more -->
Almost all the mass of an atom is in its tiny nucleus of protons and neutrons, but almost all the chemistry happens in the electrons around it. The atomic number (protons) decides which element you have; the mass number counts protons plus neutrons. Isotopes have the same number of protons but different numbers of neutrons, so they react the same way but have slightly different masses.

> [!why] Why it matters
> Isotopes are the basis of mass spectrometry (M+1 peaks from $^{13}$C) and of $^{13}$C NMR in Chapters 12–13.

## Atoms: orbitals (1.2)
- Electrons are described by a [[01 Definitions#Wave function|wave function]] $\psi$; $\psi^2$ maps out an [[01 Definitions#Orbital|orbital]] – the region where the electron spends ~90–95% of its time.
- s orbitals are spheres; p orbitals are dumbbells with two lobes; d orbitals are mostly four-lobed "cloverleaves".
- Orbitals are grouped in [[01 Definitions#Electron shells|electron shells]]: shell 1 (1s) holds 2, shell 2 (2s + three 2p) holds 8, shell 3 (3s, 3p, 3d) holds 18.
- The three p orbitals (p$_x$, p$_y$, p$_z$) are at right angles. Each has a [[01 Definitions#Node|node]] through the nucleus, and its two lobes have opposite signs (+/−) of $\psi$ – this matters for bonding.

<!-- oc-more -->
An orbital is a region of space where an electron is likely to be found. You cannot say exactly where an electron is, only where it probably is. s orbitals are spheres; p orbitals are dumbbell shapes pointing along the x, y and z axes. Each orbital holds a maximum of two electrons with opposite spins.

Orbitals are grouped into shells. The further a shell is from the nucleus, the higher its energy and the more orbitals it contains. Carbon's bonding uses only the second shell: one 2s and three 2p orbitals.

> [!why] Why it matters
> The signs and shapes of orbitals decide which overlaps make bonds (σ vs π) and, later, which pericyclic reactions are allowed.

## Electron configurations (1.3)
The [[01 Definitions#Ground-state electron configuration|ground-state electron configuration]] follows three rules:
1. [[01 Definitions#Aufbau principle|Aufbau principle]]: fill lowest energy first – 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.
2. [[01 Definitions#Pauli exclusion principle|Pauli exclusion principle]]: max two electrons per orbital, opposite spins.
3. [[01 Definitions#Hund’s rule|Hund's rule]]: in equal-energy orbitals, put one electron in each (parallel spins) before pairing.

So carbon is 1s² 2s² 2p$_x$¹ 2p$_y$¹ (two unpaired electrons), nitrogen 1s² 2s² 2p³, oxygen 1s² 2s² 2p⁴.

<!-- oc-more -->
Electrons fill orbitals from the lowest energy upwards (the aufbau principle), pair up only when they must (Hund's rule), and never share all four quantum numbers (the Pauli principle). Carbon is 1s² 2s² 2p², with two unpaired p electrons.

That configuration seems to say carbon should form only two bonds, yet carbon always forms four. The answer comes later with hybridisation: the 2s and 2p orbitals mix to make four equivalent orbitals ready for bonding.

> [!why] Why it matters
> The number of valence electrons tells you how many bonds an atom makes and whether it has lone pairs.

## How bonding ideas developed; Lewis structures (1.4)
- Kekulé and Couper (1858): carbon is tetravalent and forms chains; Kekulé (1865): rings. van't Hoff and Le Bel (1874): carbon's four bonds point to the corners of a tetrahedron. Drawn with solid lines (in the page), wedges (towards you) and dashes (away).
- Atoms bond because the product is lower in energy: making bonds releases energy; breaking bonds absorbs it.
- Na and Cl reach a noble-gas configuration by transferring an electron ([[01 Definitions#Ionic bond|ionic bond]]). Carbon cannot gain or lose four electrons, so it shares them: a [[01 Definitions#Covalent bond|covalent bond]], giving a [[01 Definitions#Molecule|molecule]].
- [[01 Definitions#Lewis structures|Lewis (electron-dot) structures]] show valence electrons as dots; [[01 Definitions#Kekulé structure|Kekulé (line-bond) structures]] show bonds as lines.
- Usual bond counts: H 1, C 4, N 3, O 2, halogens 1. Unused pairs are [[01 Definitions#Lone-pair electrons|lone pairs]] (nonbonding electrons) – e.g. one on N in NH₃, two on O in H₂O.

<!-- oc-more -->
Atoms bond to reach a more stable electron arrangement, usually a full outer shell of eight (the octet). In a covalent bond, two atoms share a pair of electrons. Lewis structures show every valence electron as a dot or a line, so you can see bonds and lone pairs at a glance.

A quick way to check a Lewis structure is to count bonds: carbon normally makes four, nitrogen three (plus one lone pair), oxygen two (plus two lone pairs), and hydrogen and the halogens one each.

> [!why] Why it matters
> Lone pairs are where nucleophiles and bases react – they drive most mechanisms from Chapter 6 on.

## Valence bond theory and σ bonds (1.5)
- [[01 Definitions#Valence bond theory|Valence bond theory]]: a bond forms when a half-filled orbital on one atom overlaps a half-filled orbital on another, and the pair of electrons is attracted to both nuclei.
- In H₂ two 1s orbitals overlap head-on, giving a cylindrically symmetrical [[01 Definitions#Sigma (σ) bond|σ bond]].
- 436 kJ mol⁻¹ is released when two H atoms form H₂: the [[01 Definitions#Bond strength|bond strength]]. The same energy is needed to break it.
- Too close and the nuclei repel; too far and they cannot share electrons. The minimum-energy separation is the [[01 Definitions#Bond length|bond length]] (74 pm for H₂).
- 1 kcal = 4.184 kJ.

<!-- oc-more -->
Valence bond theory says a covalent bond forms when an orbital on one atom overlaps with an orbital on another atom, and the two electrons are shared in the overlap. The more the orbitals overlap, the stronger the bond.

A sigma (σ) bond is the head-on overlap, with electron density along the line between the nuclei. Every single bond is a σ bond. Because σ bonds are cylindrically symmetrical, atoms can rotate freely about them.

> [!why] Why it matters
> Bond strengths let you estimate reaction enthalpies and explain which bonds break first.

## sp³ carbon: methane and ethane (1.6–1.7)
- Carbon's 2s and 2p orbitals would predict two kinds of C–H bond, but all four C–H bonds in methane are identical.
- Pauling: one 2s + three 2p orbitals mix to give four equivalent [[01 Definitions#sp3 hybrid orbitals|sp³ hybrid orbitals]] pointing to the corners of a tetrahedron. Each has one big lobe, so it overlaps strongly.
- Methane: four sp³–1s σ bonds, H–C–H [[01 Definitions#Bond angle|bond angle]] 109.5°, C–H 109 pm, 439 kJ mol⁻¹.
- Ethane: an sp³–sp³ C–C σ bond (153 pm, 377 kJ mol⁻¹) plus six C–H bonds; angles close to 109.5°.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/c5a976de7b.sdf", "svg": "07 Molecules/_svg/c5a976de7b.svg", "name": "ethane", "role": "", "dashed": [], "note": "07 Molecules/ethane"}], "h": 230})
```


<!-- oc-more -->
In methane, carbon mixes its one 2s and three 2p orbitals to make four identical sp³ hybrid orbitals. They point to the corners of a tetrahedron, 109.5° apart, which keeps the four bonding pairs as far from each other as possible.

Each sp³ orbital overlaps with a hydrogen 1s orbital to give a C–H σ bond. In ethane, two sp³ carbons also overlap with each other to form a C–C σ bond. Every carbon with four single bonds is sp³ and tetrahedral.

> [!why] Why it matters
> Every saturated carbon (alkanes, alcohols, halogenoalkanes) is sp³ and tetrahedral – the basis of conformations and stereochemistry (Chapters 3–5).

## sp² carbon: ethene and the π bond (1.8)
- Mix 2s with only two 2p orbitals: three [[01 Definitions#sp2 hybrid orbitals|sp² hybrid orbitals]] in a plane at 120°, plus one unchanged p orbital at right angles.
- In ethene (ethylene) the carbons form an sp²–sp² σ bond, and the leftover p orbitals overlap sideways to make a [[01 Definitions#Pi (π) bond|π bond]], with electron density above and below the C–C axis. σ + π = a [[01 Definitions#Double bond|double bond]].
- Ethene is planar with angles ≈ 120° (H–C–H 117.4°, H–C–C 121.3°).
- C=C is shorter (134 pm) and stronger (728 kJ mol⁻¹) than C–C, but less than twice as strong, because sideways π overlap is weaker than head-on σ overlap.
- C=O in methanal (formaldehyde) is the same: sp² carbon, σ + π.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/67f56ffc88.sdf", "svg": "07 Molecules/_svg/67f56ffc88.svg", "name": "ethene", "role": "", "dashed": [], "note": "07 Molecules/ethene"}], "h": 230})
```


<!-- oc-more -->
When carbon forms a double bond, it mixes the 2s orbital with only two of the 2p orbitals. The three sp² orbitals lie flat in a plane at 120° to each other; the leftover p orbital sticks up and down at right angles to that plane.

In ethene, the sp² orbitals make σ bonds to two hydrogens and to the other carbon. The leftover p orbitals on the two carbons overlap side by side to give a pi (π) bond above and below the plane. A C=C double bond is one σ bond plus one π bond. The π bond stops rotation, which is why cis and trans isomers exist.

> [!why] Why it matters
> The exposed π electrons make alkenes and carbonyls reactive (Chapters 7–8, 19) and explain why there is no rotation about C=C.

## sp carbon: ethyne and the triple bond (1.9)
- Mix 2s with one 2p: two [[01 Definitions#sp hybrid orbitals|sp hybrid orbitals]] 180° apart, plus two p orbitals at right angles.
- In ethyne (acetylene): one sp–sp σ bond and two p–p π bonds = a [[01 Definitions#Triple bonds|triple bond]]. The two π bonds are at 90° to each other, making a cylinder of π density.
- Ethyne is linear (180°). C≡C is 120 pm and about 965 kJ mol⁻¹ – the shortest, strongest C–C bond.
- Trend: more s character (sp > sp² > sp³) → shorter, stronger C–H bonds (106 < 108.7 < 109 pm).

| Molecule | C hybrid | C–C bond (pm, kJ mol⁻¹) | C–H bond (pm, kJ mol⁻¹) |
|---|---|---|---|
| ethane | sp³ | 153, 377 | 109, 421 |
| ethene | sp² | 134, 728 | 108.7, 464 |
| ethyne | sp | 120, 965 | 106, 558 |

<!-- oc-more -->
In a triple bond, carbon mixes the 2s with just one 2p orbital, making two sp orbitals that point in opposite directions (180°). Two p orbitals are left over, at right angles to each other.

In ethyne, the sp orbitals form a C–C σ bond and two C–H σ bonds, and the two pairs of leftover p orbitals overlap to make two π bonds. So a triple bond is one σ and two π bonds. Triple bonds are shorter and stronger than double bonds, and molecules around them are linear.

> [!why] Why it matters
> Hybridisation predicts geometry at every atom, and the extra s character makes terminal alkyne C–H unusually acidic (Chapter 9).

## Nitrogen, oxygen, phosphorus and sulfur (1.10)
- N in methylamine (CH₃NH₂) is sp³: three bonds and one lone pair in the fourth sp³ orbital; H–N–H 107.1°, C–N–H 110.3°.
- O in methanol is sp³: two bonds, two lone pairs; C–O–H 108.5°.
- Lone pairs take up about as much space as bonds, which is why these angles stay close to 109.5°.
- P and S are period-3 analogues; they can exceed the octet. [[01 Definitions#Organophosphate|Organophosphates]] (P bonded to four O, one O on C) have O–P–O ≈ 110–112°, so P is roughly sp³.
- [[01 Definitions#Thiol|Thiols]] (C–S–H) and [[01 Definitions#Sulfide|sulfides]] (C–S–C) have roughly sp³ sulfur, but their angles differ noticeably from 109.5°.

![[mol-e9fe981346.svg|220]]
*methylamine*

<!-- oc-more -->
Nitrogen and oxygen hybridise too, but some of their hybrid orbitals hold lone pairs instead of bonds. In ammonia, nitrogen is sp³ with three bonds and a lone pair, so the shape is trigonal pyramidal (about 107°). In water, oxygen is sp³ with two bonds and two lone pairs, so the shape is bent (about 104.5°). Lone pairs repel more than bonding pairs, which squeezes the bond angles.

Phosphorus and sulfur are in period 3, so they can use d orbitals or simply form longer, weaker bonds. This lets them form more than four bonds in compounds such as phosphates.

> [!why] Why it matters
> The lone pair on sp³ nitrogen makes amines basic and nucleophilic (Chapter 24); phosphate groups are everywhere in biochemistry.

## Molecular orbital theory (1.11)
- [[01 Definitions#Molecular orbital (MO) theory|MO theory]] combines atomic orbitals mathematically into molecular orbitals that belong to the whole molecule. Two AOs give two MOs.
- Additive combination → lower-energy [[01 Definitions#Bonding MO|bonding MO]] (electron density between nuclei). Subtractive combination → higher-energy [[01 Definitions#Antibonding MO|antibonding MO]] with a node between nuclei.
- In H₂ both electrons go into the σ bonding MO. In ethene, two p orbitals give a π bonding MO (same-sign lobes, filled) and a π* antibonding MO (opposite-sign lobes, empty).

<!-- oc-more -->
Molecular orbital (MO) theory takes a different view: atomic orbitals combine to make new orbitals that belong to the whole molecule. Combining two orbitals always gives two MOs: a lower-energy bonding MO (electrons here hold the atoms together) and a higher-energy antibonding MO (electrons here push the atoms apart).

For a π bond, the two p orbitals make a π bonding orbital, which holds the two electrons, and an empty π* antibonding orbital. MO theory explains things valence bond theory cannot, such as delocalisation and the colours of conjugated molecules.

> [!why] Why it matters
> MO theory is needed for conjugation, UV spectra, aromaticity and pericyclic reactions (Chapters 14, 15 and 30).

## Drawing structures (1.12)
- [[01 Definitions#Condensed structures|Condensed structures]] leave out C–H and C–C single bonds: CH₃CH₂CH(CH₃)₂ for 2-methylbutane.
- [[01 Definitions#Skeletal structures|Skeletal structures]] follow three rules: (1) a carbon at every corner and line end; (2) H on carbon is not shown – supply enough to give each carbon four bonds; (3) every other atom (and the H on it) is shown.
- Counting H: line end = CH₃, two-way junction = CH₂, three-way = CH, four-way = C.

![[mol-a1843a3b13.svg|229]]
*carvone, C10H14O*

<!-- oc-more -->
Writing out every atom quickly gets messy, so chemists use shortcuts. In condensed structures, atoms bonded to a carbon are written next to it (CH₃CH₂OH). In skeletal structures, carbon atoms are not drawn at all: every corner and line end is a carbon, and each carbon is assumed to have enough hydrogens to make four bonds. Only heteroatoms (O, N, halogens) and hydrogens on them are drawn.

Skeletal formulas are fast and show the shape of the molecule clearly. Practise converting between them until you can count the carbons and hydrogens without thinking.

> [!why] Why it matters
> Skeletal formulas are the language of the rest of the course (and of OCR exam answers).

## Chemistry Matters: risk and LD50
- All food is "organic" chemically; in shops "organic" means grown without synthetic pesticides etc.
- Toxicity is often summarised as the [[01 Definitions#LD50|LD50]] (g per kg body mass lethal to 50% of test animals). Atrazine 1–4 g kg⁻¹, aspirin 1.1 g kg⁻¹, ethanol 10.6 g kg⁻¹. Lower = more toxic.
- LD50 says nothing about long-term effects such as cancer; decisions (atrazine is allowed in the USA but banned in the EU) weigh benefits against risks.

> [!why] Why it matters
> Chemists must judge hazards using data, not labels.

## Common mistakes

> [!mistake] "sp³" counts electrons
> The superscript counts the p orbitals mixed in (one s + three p), not electrons. sp³ means four hybrid orbitals.

> [!mistake] A double bond is two identical bonds
> A C=C bond is one σ bond plus one π bond. The π bond is weaker, so C=C (728 kJ mol⁻¹) is less than twice C–C (377 kJ mol⁻¹).

> [!mistake] Forgetting lone pairs in shapes
> N in NH₃ or CH₃NH₂ is sp³ (tetrahedral electron pairs) even though it has only three bonds – the lone pair counts. Shape is trigonal pyramidal, about 107°.

> [!mistake] Writing the 3d before 4s
> By the Aufbau order 4s fills before 3d: K is [Ar] 4s¹, As is [Ar] 3d¹⁰ 4s² 4p³.

> [!mistake] Pairing electrons too early
> Hund's rule: carbon is 2p$_x$¹ 2p$_y$¹, not 2p$_x$². Fill each equal-energy orbital singly first.

> [!mistake] Missing hydrogens in skeletal structures
> Every corner is a carbon; add H until each carbon has four bonds. Heteroatoms (O, N) must be drawn with their H (–OH, –NH₂).

> [!mistake] Impossible formulas
> A neutral C/H molecule cannot have more than $2n+2$ hydrogens (C₂H₇ is impossible), and an odd number of monovalent atoms with only C/O (e.g. C₃H₅Br₂) leaves an unpaired electron.

> [!mistake] Bond length vs bond strength
> More bonding electrons and more s character make a bond *shorter and stronger*; do not say a triple bond is longer because it "has more electrons".

> [!mistake] Antibonding = no bond
> An antibonding MO is a real orbital, higher in energy than the AOs; filling it cancels bonding (that is why He₂ does not exist).

## Links to related chapters
- [[02 Simple Notes|02 · Polar Covalent Bonds; Acids and Bases]]: electronegativity, formal charge and resonance build directly on Lewis structures and lone pairs.
- [[03 Simple Notes|03 · Organic Compounds: Alkanes and Their Stereochemistry]]: sp³ carbon chains, naming and conformations of ethane.
- [[07 Simple Notes|07 · Alkenes: Structure and Reactivity]]: the σ + π double bond, restricted rotation and cis/trans isomers.
- [[09 Simple Notes|09 · Alkynes: An Introduction to Organic Synthesis]]: sp carbon and the acidity of terminal alkynes.
- [[14 Simple Notes|14 · Conjugated Compounds and Ultraviolet Spectroscopy]]: molecular orbitals of π systems.
- [[15 Simple Notes|15 · Benzene and Aromaticity]]: sp² rings and delocalised π MOs.


## Data you'll use
[[T2.1 Atomic masses, sizes and abundances]] · [[T4.2 Electronic configurations]] · [[T4.5 Shapes of molecules and ions]] · [[T4.6 Bond lengths and bond energies]] · [[T4.7 Bond lengths and angles]] · [[T1.5 SI and non-SI units conversion table]] · [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 1})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 1, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
