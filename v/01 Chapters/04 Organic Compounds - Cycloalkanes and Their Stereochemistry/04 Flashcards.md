---
cssclasses: ["oc-page", "oc-cards", "oc-site", "oc-book"]
chapter: 4
page: "flashcards"
tags: ["oc/ch04", "oc/flashcards"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 4"]]})
```

> [!tabs]
> [[04 Source Notes|Source]] [[04 Simple Notes|Simple]] [[04 Mechanisms|Mechanisms]] **Flashcards** [[04 Practice Questions|Questions]] [[04 Exam Paper|Paper]] [[04 Definitions|Defs]] [[04 Equations|Eqns]] [[03 Flashcards|◀ 3]] [[05 Flashcards|5 ▶]]

# 4 · Flashcards

> [!lede]
> Flashcards for chapter 4. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Definitions
#flashcards/oc/ch04/definitions
What is a cycloalkane, and what is its general formula?::A saturated hydrocarbon containing a ring of carbon atoms; CₙH₂ₙ (for one ring).
What does "alicyclic" mean?::Aliphatic + cyclic: a non-aromatic cyclic hydrocarbon such as a cycloalkane or cycloalkene.
Define stereoisomers.::Compounds with the same structural formula (same order of atom connections) but a different arrangement of atoms in space.
What are cis–trans isomers in a ring?::Stereoisomers in which two substituents are on the same face (cis) or opposite faces (trans) of the ring; they cannot interconvert without breaking bonds.
Define angle strain.::Extra energy caused by bond angles being forced away from their ideal value (109.5° for sp³ C).
Define torsional strain.::Extra energy caused by eclipsing of bonds on neighbouring atoms.
Define steric strain.::Extra energy caused by repulsion between non-bonded atoms or groups that are forced too close together.
What is the heat of combustion?::The heat released when one mole of a compound burns completely in oxygen (to CO₂ and H₂O).
What are bent bonds?::Bonds in small rings (cyclopropane) where orbitals overlap at an angle rather than head-on; they are weak and reactive.
What is the chair conformation?::The strain-free puckered shape of cyclohexane: C–C–C angles ≈ 111°, all neighbouring C–H bonds staggered.
What is the twist-boat conformation?::A cyclohexane conformation with no angle strain but some torsional and steric strain, ≈ 23 kJ mol⁻¹ above the chair.
What is an axial position?::A position on chair cyclohexane parallel to the ring axis (straight up or down).
What is an equatorial position?::A position on chair cyclohexane pointing outwards around the ring's rough equator.
What is a ring-flip?::The rapid interconversion of the two chair forms of cyclohexane, which swaps all axial and equatorial positions.
What is a 1,3-diaxial interaction?::Steric strain between an axial group and the axial atoms on the carbons two positions away (C3 and C5) on the same face.
What is conformational analysis?::Working out the energy of each conformation by adding up its steric interactions to find which is most stable.
What is a bridgehead atom?::An atom shared by two or more rings in a polycyclic molecule.
What is a bicycloalkane?::A cycloalkane containing two rings (two bonds must be broken to give an open chain), named bicyclo[x.y.z]alkane.
What is a polycyclic molecule?::A molecule containing more than one ring, e.g. decalin, steroids.
What is molecular mechanics?::A computer method that finds the minimum-energy geometry by repeatedly adjusting the structure to lower a total strain energy (angle, stretch, torsional, steric terms).

## Reagents → conditions → product
#flashcards/oc/ch04/reagents
Cyclohexane + excess O₂, ignite: products and balanced equation?::C₆H₁₂ + 9O₂ → 6CO₂ + 6H₂O (complete combustion; heat released used to measure strain)
Cycloalkane (CH₂)ₙ + O₂: general balanced combustion equation?::(CH₂)ₙ + 3n/2 O₂ → n CO₂ + n H₂O
Methylcyclohexane at 25 °C: what is the "product" of the ring-flip equilibrium and its ratio?::Mostly the equatorial chair: about 95% equatorial : 5% axial (ΔE = 7.6 kJ mol⁻¹)
tert-Butylcyclohexane at 25 °C: which conformer and why?::Essentially 100% equatorial tert-butyl (axial costs 22.8 kJ mol⁻¹); the ring is "locked"
trans-1,2-Dimethylcyclohexane at 25 °C: preferred conformer?::Diequatorial (favoured by 11.4 kJ mol⁻¹ over diaxial)
cis-1,2-Dimethylcyclohexane: which conformer is favoured after a ring-flip?::Neither – both chairs have one axial and one equatorial CH₃ (equal energy, 11.4 kJ mol⁻¹ each)
cis-1-tert-Butyl-4-chlorocyclohexane: preferred conformer and energy difference?::tert-butyl equatorial, Cl axial; favoured by 2 × 11.4 − 2 × 1.0 = 20.8 kJ mol⁻¹
Cooling cyclohexane-d₁₁ to about −100 °C: what changes?::Ring-flip becomes slow on the NMR timescale, so axial and equatorial conformers can be seen separately
All-cis 4-tert-butylcyclohexane-1,3-diol + propanone, acid catalyst: product?::A cyclic ketal (acetonide) – both OH are axial on the same face, so they can bridge to the C(CH₃)₂ group
cis-2-tert-Butylcyclohexanol or trans: which is oxidised faster by CrO₃ and why?::cis – its OH must be axial (tBu locked equatorial); axial OH reacts faster

## Predict the product
#flashcards/oc/ch04/predict
Predict the IUPAC name: a cyclopentane ring with CH₃ and CH₂CH₃ on carbons 1 and 3.::1-Ethyl-3-methylcyclopentane (alphabetical order decides C1 when locants tie)
Predict the name: a cyclobutane attached to C3 of a hexane chain.::3-Cyclobutylhexane (the chain is larger than the ring, so it is the parent)
Predict: in a chair, a group axial-up on C1 – is the axial position on C2 up or down?::Down (axial positions alternate up/down around the ring)
Predict whether 1,3-cis disubstituted cyclohexane is a,a/e,e or a,e.::a,a or e,e – so it can be diequatorial
Predict whether 1,4-cis disubstituted cyclohexane is a,a/e,e or a,e.::a,e (one axial, one equatorial in both chairs)
Predict the more stable isomer: cis- or trans-1,4-dimethylcyclohexane?::trans – it can be diequatorial; cis must have one axial CH₃
Predict the more stable chair of trans-1-chloro-3-methylcyclohexane.::CH₃ equatorial, Cl axial (strain 2.0 v. 7.6 kJ mol⁻¹)
Predict the number of ¹³C NMR environments in methylcyclohexane.::5 (CH₃, C1, C2/C6, C3/C5, C4)
Predict which is more stable: cis- or trans-decalin.::trans-Decalin (no 1,3-diaxial interactions; cis has ≈ 11.4 kJ mol⁻¹ extra strain)

## Name the mechanism
#flashcards/oc/ch04/name-mechanism
Name the type of isomerism: cis- and trans-1,2-dimethylcyclopropane.::Stereoisomerism – cis–trans (geometric) isomerism
Name the relationship: axial and equatorial bromocyclohexane.::Conformers (conformational isomers) – the same compound, interconverted by ring-flip
Name the relationship: methylcyclopentane and cyclohexane.::Structural (constitutional) isomers – same formula C₆H₁₂, different connections
Name the relationship: cis-1,3-dibromocyclohexane and trans-1,4-dibromocyclohexane.::Constitutional (structural) isomers – different positions of Br
Name the kind of strain: eclipsed C–H bonds in planar cyclopentane.::Torsional strain
Name the kind of strain: axial CH₃ clashing with axial H on C3 and C5.::Steric strain (1,3-diaxial interactions)
Name the kind of strain: the 60° C–C–C angle of cyclopropane.::Angle (Baeyer) strain
Name the process that interconverts the two chairs of cyclohexane.::Ring-flip (chair–chair interconversion), via half-chair and twist-boat forms

## Draw / explain the step
#flashcards/oc/ch04/steps

How do you draw a chair cyclohexane in three steps?
?
1. Two parallel lines sloping down, slightly offset (four carbons in a plane)
2. Top carbon above and right of the plane; join up
3. Bottom carbon below and left; its bonds are parallel to those of the top carbon

How do you add axial bonds to a chair?
?
- All axial bonds are vertical (parallel to the ring axis)
- Up on the carbons that point up, down on the carbons that point down
- They alternate up/down around the ring

How do you add equatorial bonds to a chair?
?
- Each equatorial bond is parallel to the ring bonds once removed from it
- It tilts slightly down on an "up" carbon and slightly up on a "down" carbon
- Together they form a zig-zag band around the equator

What happens to each substituent during a ring-flip?
?
- Axial becomes equatorial and equatorial becomes axial
- Each group stays on the same face (up stays up)
- So cis/trans relationships never change

How do you decide which chair of a disubstituted cyclohexane is more stable?
?
- Draw both chairs (draw the flat ring first to fix cis/trans)
- Add up 1,3-diaxial (Table 4.1 × 2 for each axial group) and gauche interactions
- The chair with less total strain is favoured; normally the larger group equatorial

Show why cis-1,2-disubstituted cyclohexane must be axial/equatorial.
?
- On C1 the axial bond points up; on C2 the axial bond points down
- The equatorial bond on C2 tilts up
- So "both up" = C1 axial + C2 equatorial (or after ring-flip, C1 equatorial + C2 axial)

How do you find the strain energy of a cycloalkane from its heat of combustion?
?
- Divide the heat of combustion by n (number of CH₂)
- Subtract the strain-free value per CH₂ (658.6 kJ mol⁻¹)
- Multiply by n

## Spectroscopy and data
#flashcards/oc/ch04/data
Strain energies of cyclopropane, cyclobutane, cyclopentane, cyclohexane?::115, 110, 26, 0 kJ mol⁻¹
Energy of one H↔H eclipsing interaction?::About 4.0 kJ mol⁻¹
Energy of one CH₃↔H 1,3-diaxial (or gauche butane) interaction?::3.8 kJ mol⁻¹ (so axial CH₃ costs 7.6 kJ mol⁻¹)
1,3-Diaxial strain values (per H) for F, Cl/Br, OH, CN (Table 4.1)?::F 0.5; Cl, Br 1.0; OH 2.1; CN 0.4 kJ mol⁻¹
1,3-Diaxial strain values (per H) for CH₃, C₂H₅, CH(CH₃)₂, C(CH₃)₃, C₆H₅?::3.8, 4.0, 4.6, 11.4, 6.3 kJ mol⁻¹
Barrier to cyclohexane ring-flip?::About 45 kJ mol⁻¹ – fast at room temperature
C–C bond energy in cyclopropane v. propane?::255 kJ mol⁻¹ v. 370 kJ mol⁻¹ (bent bonds are weak)
IR evidence that C₆H₁₂ is cyclohexane rather than hex-1-ene?::Only C–H stretch 2850–3000 cm⁻¹; no C=C at 1620–1680 cm⁻¹ and no =C–H above 3000 cm⁻¹ (Data Book 3.3)
Why does cyclohexane show a single ¹H NMR peak (δ 1.4) at room temperature?::Rapid ring-flip averages the axial and equatorial H environments (Data Book 3.4)
Number of ¹³C environments in cis-1,4-dimethylcyclohexane?::3 (CH₃, C1/C4, C2/C3/C5/C6)

## Explain why (exam style)
#flashcards/oc/ch04/explain

Explain why cycloalkanes show cis–trans isomerism but open-chain alkanes do not.
?
- In a ring, rotation about C–C would break the ring, so rotation is restricted
- The ring has two distinct faces, so two substituents can be on the same face (cis) or opposite faces (trans)
- In open chains, free rotation interconverts all arrangements

Explain why Baeyer's strain theory is only partly correct.
?
- He assumed rings were planar (angle strain only)
- Rings larger than cyclobutane pucker so angles are near 109.5°
- Cyclohexane is strain-free; strain in other rings comes mainly from torsional and steric strain

Explain why cyclopropane is so strained and reactive.
?
- 60° C–C–C angle (far from 109.5°) → large angle strain; bent bonds with poor overlap
- All six pairs of C–H bonds eclipsed → torsional strain
- Weak C–C bonds (255 kJ mol⁻¹) break easily

Explain why cyclopentane is not planar.
?
- Planar form would have ten H↔H eclipsing interactions (≈ 40 kJ mol⁻¹)
- Puckering one carbon out of the plane (envelope) staggers most C–H bonds
- A small increase in angle strain is outweighed by the decrease in torsional strain

Explain why chair cyclohexane is strain-free.
?
- C–C–C angles ≈ 111°, close to tetrahedral → no angle strain
- All neighbouring C–H bonds are staggered → no torsional strain
- No non-bonded atoms are too close → no steric strain

Explain why a substituent on cyclohexane prefers the equatorial position.
?
- An axial group is close to the axial H atoms on C3 and C5 (1,3-diaxial interactions) → steric strain
- An equatorial group points away from the ring and has no such interactions
- The bigger the group, the bigger the preference

Explain why there is only one methylcyclohexane even though CH₃ can be axial or equatorial.
?
- The two chairs interconvert by a ring-flip with a low barrier (≈ 45 kJ mol⁻¹)
- At room temperature this happens very rapidly
- So the conformers cannot be separated – they are one compound

Explain why trans-1,4-disubstituted cyclohexanes are more stable than the cis isomers.
?
- trans-1,4 can adopt a diequatorial chair (no 1,3-diaxial interactions)
- cis-1,4 must always have one group axial
- So the cis isomer always carries at least one axial group's strain

Explain why trans-decalin cannot ring-flip but cis-decalin can.
?
- In trans-decalin each ring is attached to the other by two equatorial bonds
- A ring-flip would make them both axial, pointing in opposite directions, which a four-carbon bridge cannot span
- In cis-decalin the fusion is axial/equatorial, and a flip just gives equatorial/axial

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
