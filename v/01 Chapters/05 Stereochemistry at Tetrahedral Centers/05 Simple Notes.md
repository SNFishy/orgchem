---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 5
page: "simple"
tags: ["oc/ch05", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 5"]]})
```

> [!tabs]
> [[05 Source Notes|Source]] **Simple** [[05 Mechanisms|Mechanisms]] [[05 Flashcards|Flashcards]] [[05 Practice Questions|Questions]] [[05 Exam Paper|Paper]] [[05 Definitions|Defs]] [[05 Equations|Eqns]] [[04 Simple Notes|◀ 4]] [[06 Simple Notes|6 ▶]]

# 5 · Stereochemistry at Tetrahedral Centers (simple)

> [!lede]
> Notes for chapter 5: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 5, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 5, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 5})
```

> [!oneline] In one sentence
> A tetrahedral carbon carrying four different groups makes a molecule "handed" (chiral), and this chapter teaches you to spot such molecules, name each form R or S, count and relate their stereoisomers, and see why living things care which hand they get.

## Enantiomers and the tetrahedral carbon
Hold your left hand up to a mirror and the reflection looks like a right hand. Some molecules are like that too.

- CH₃X and CH₂XY are identical to their mirror images.
- CHXYZ — a carbon with **four different groups** — is not. The molecule and its reflection are two different compounds called [[05 Definitions#Enantiomers|enantiomers]].
- Lactic acid (2-hydroxypropanoic acid) has H, OH, CH₃ and CO₂H on C2, so it exists as (+)- and (−)-lactic acid. However you turn them, two groups always fail to line up.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/c3382a00d8.sdf", "svg": "07 Molecules/_svg/c3382a00d8.svg", "name": "(R)-lactic acid ((R)-2-hydroxypropanoic acid)", "role": "", "dashed": [], "note": "07 Molecules/(R)-lactic acid ((R)-2-hydroxypropanoic acid)"}], "h": 230})
```


<!-- oc-more -->
Hold your two hands palm to palm: they are mirror images, but you cannot lay one exactly on top of the other. Molecules can be like this too. A carbon with four different groups attached can be arranged in two ways that are mirror images and cannot be superimposed. These two molecules are enantiomers.

Enantiomers have identical boiling points, melting points and solubilities. They differ only in how they interact with other chiral things, such as plane-polarised light, enzymes and receptors in your body.

> [!why] Why it matters
> Almost every biological molecule — amino acids, sugars, DNA — is handed, and the two hands can behave completely differently in the body.

## Chirality and planes of symmetry
A molecule that is not identical to its mirror image is [[05 Definitions#Chiral|chiral]]. The quick test:

- Look for a [[05 Definitions#Plane of symmetry|plane of symmetry]] (a mirror plane cutting the molecule into two mirror-image halves). If there is one in any conformation, the molecule is [[05 Definitions#Achiral|achiral]].
- The usual cause of chirality is a [[05 Definitions#Chirality center|chirality centre]]: an sp³ carbon with four different groups, marked *.
- The groups may differ far away: 5-bromodecane is chiral because butyl ≠ pentyl.
- CH₂, CH₃, C=O, C=C and C≡C carbons can never be chirality centres (two identical groups, or fewer than four groups).
- Methylcyclohexane is achiral (C2 and C6 paths are identical); 2-methylcyclohexanone is chiral (one path meets C=O first).

![[mol-ed1fe3625c.svg|229]]
*2-methylcyclohexanone: C2 is a chirality centre*

<!-- oc-more -->
A molecule that is not superimposable on its mirror image is chiral. The quickest test is to look for a plane of symmetry: if you can cut the molecule into two halves that are mirror images of each other, it is achiral.

The commonest cause of chirality is a carbon bonded to four different groups, called a chiral centre (or stereocentre). Check each carbon carefully: CH₂ and CH₃ carbons can never be chiral centres, and neither can a carbon in a C=C.

> [!why] Why it matters
> Spotting chirality centres is the first step in every stereochemistry question — and a regular A-level mark.

## Optical activity and Pasteur
Enantiomers have identical melting points, boiling points and solubilities. The one physical difference is what they do to plane-polarised light.

- A polarimeter passes [[05 Definitions#Plane-polarized light|plane-polarised light]] through the sample. An [[05 Definitions#Optically active|optically active]] sample rotates the plane by α degrees.
- Clockwise = [[05 Definitions#Dextrorotatory|dextrorotatory]] (+); anticlockwise = [[05 Definitions#Levorotatory|levorotatory]] (−).
- α depends on concentration, path length and wavelength, so we quote the specific rotation $[\alpha]_D = \alpha/(l\,c)$ with $l$ in dm and $c$ in g cm⁻³.
- Enantiomers rotate light by the same amount in opposite directions: (+)-lactic acid +3.82, (−)-lactic acid −3.82.
- In 1848 Pasteur hand-sorted mirror-image crystals of sodium ammonium tartrate: each pile was optically active, with equal and opposite rotations.

<!-- oc-more -->
Chiral molecules rotate the plane of polarised light. One enantiomer rotates it clockwise (+, dextrorotatory) and the other by exactly the same amount anticlockwise (−, levorotatory). The specific rotation, [α]D, is a physical constant measured under standard conditions with a polarimeter.

In 1848 Louis Pasteur noticed two kinds of crystal of a tartrate salt that were mirror images. He separated them with tweezers, dissolved them, and found they rotated light in opposite directions. This was the first evidence that molecules themselves can be left- or right-handed.

> [!why] Why it matters
> Polarimetry is how chemists tell a single enantiomer from a 50 : 50 mixture — vital for drugs.

## Naming configurations: R and S
The [[05 Definitions#Cahn–Ingold–Prelog rules|Cahn–Ingold–Prelog rules]] give each chirality centre a letter that describes its [[05 Definitions#Configuration|configuration]].

1. Rank the four atoms attached by atomic number (higher first; ²H > ¹H): Br > Cl > S > O > N > C > H.
2. If tied, go outward and compare the sets of next atoms at the first point of difference: –CH₂OH (O,H,H) beats –CH(CH₃)₂ (C,C,H).
3. Treat a multiple bond as duplicated single bonds: –CHO counts as C(O,O,H).

Then point the lowest-ranked group (4) away from you and trace 1 → 2 → 3:
- clockwise = [[05 Definitions#R configuration|R]] (rectus); anticlockwise = [[05 Definitions#S configuration|S]] (sinister).
- Shortcut: if group 4 is on a wedge (towards you), read the direction and reverse it.

R/S has **no link** to the sign of rotation: (S)-alanine is (+), (S)-glyceraldehyde is (−). [[05 Definitions#Absolute configuration|Absolute configuration]] was first proved by X-ray diffraction in 1951.

<!-- oc-more -->
The Cahn–Ingold–Prelog rules let you name each enantiomer. First, rank the four groups on the chiral centre by atomic number of the atom directly attached: higher atomic number gets higher priority. If two atoms tie, move outwards along each group until there is a difference. Double bonds count as two single bonds to the same atom.

Then turn the molecule so the lowest-priority group points away from you. Trace a path 1 → 2 → 3. Clockwise is R (rectus); anticlockwise is S (sinister). Note that R and S have nothing to do with the sign of rotation: an R compound may rotate light either way.

> [!why] Why it matters
> R/S names let you write down exactly which enantiomer you mean — essential for exam answers and drug labels.

## Diastereomers
With two chirality centres there can be up to 2² = 4 stereoisomers (in general up to $2^n$).

- Threonine (2-amino-3-hydroxybutanoic acid): 2R,3R / 2S,3S are one enantiomer pair; 2R,3S / 2S,3R are another.
- Stereoisomers that are **not** mirror images, e.g. 2R,3R and 2R,3S, are [[05 Definitions#Diastereomers|diastereomers]] — like hands from two different people.
- Enantiomers: opposite at **every** centre. Diastereomers: opposite at some, the same at others.
- Diastereomers have different physical properties (melting point, solubility, $[\alpha]_D$).
- [[05 Definitions#Epimers|Epimers]] are diastereomers that differ at just one centre (cholestanol and coprostanol at C5).

<!-- oc-more -->
With two chiral centres, a molecule can have up to four stereoisomers (2ⁿ for n centres). Some pairs are mirror images (enantiomers), for example RR and SS. Other pairs, such as RR and RS, are stereoisomers that are not mirror images. These are diastereomers.

Unlike enantiomers, diastereomers have different physical properties: different melting points, boiling points and solubilities. That makes them separable by ordinary methods such as crystallisation, which is very useful.

> [!why] Why it matters
> Diastereomers can be separated by ordinary methods (crystallisation, chromatography); enantiomers cannot.

## Meso compounds
Sometimes two chirality centres cancel each other out.

- Tartaric acid has two centres, but 2R,3S and 2S,3R are the **same** molecule: rotate one by 180° and it fits the other.
- That molecule has a plane of symmetry through the middle of the C2–C3 bond, so it is achiral — a [[05 Definitions#Meso compounds|meso compound]].
- So tartaric acid has only 3 stereoisomers: (+), (−) and meso. The meso form is a diastereomer of the other two and has different properties (m.p. 147 °C vs 168–170 °C).
- Test: chirality centres present + symmetry plane = meso (optically inactive). cis-1,2-Dimethylcyclobutane is meso.

![[mol-eb35ceba87.svg|301]]
*meso-tartaric acid (2R,3S)*

<!-- oc-more -->
Sometimes a molecule with two chiral centres has an internal plane of symmetry, so one half is the mirror image of the other. Such a molecule is achiral overall, even though it has chiral centres. This is a meso compound.

Tartaric acid is the classic example. It has (R,R) and (S,S) enantiomers, but the (R,S) form has a mirror plane and is meso and optically inactive. So tartaric acid has only three stereoisomers, not four.

> [!why] Why it matters
> "Has chirality centres" does not automatically mean "optically active" — a favourite exam trap.

## Racemates and resolution
- A 50 : 50 mixture of enantiomers is a [[05 Definitions#Racemate|racemate]] (written (±) or *d,l*). The rotations cancel, so α = 0.
- Racemates usually form when an achiral reagent makes a new chirality centre (e.g. via a planar intermediate).
- [[05 Definitions#Resolution|Resolution]] separates a racemate. React racemic acid with **one** enantiomer of a chiral amine, e.g. (R)-1-phenylethylamine:
  - (R)-acid + (R)-amine → R,R salt; (S)-acid + (R)-amine → S,R salt.
  - The two salts are diastereomers, so they have different solubilities and can be separated by crystallisation.
  - Strong acid then releases each pure enantiomer of the acid.
- With an achiral amine (methylamine) you would just get a racemic salt — no help.

<!-- oc-more -->
A 50 : 50 mixture of two enantiomers is called a racemic mixture (racemate). It has no optical activity, because the rotations of the two enantiomers cancel exactly. Many reactions that create a chiral centre from a flat starting material give a racemate, because attack from either face is equally likely.

Separating a racemate (resolution) is tricky because enantiomers have identical physical properties. The usual trick is to react it with a single enantiomer of another chiral compound, which turns the two enantiomers into two diastereomers. These have different properties and can be separated, then converted back.

> [!why] Why it matters
> Many single-enantiomer drugs are still made by resolving a racemate.

## A review of isomerism
- **Constitutional isomers**: different connectivity (skeletal, positional, functional group isomers).
- **Stereoisomers**: same connectivity, different 3-D arrangement.
  - Enantiomers: non-superimposable mirror images.
  - Diastereomers: everything else, including cis–trans isomers of rings and alkenes.
- To classify a pair: same formula? → same connectivity? → mirror images?

<!-- oc-more -->
All isomers share a molecular formula. Constitutional (structural) isomers have atoms joined in a different order, such as butane and 2-methylpropane, or ethanol and methoxymethane. Stereoisomers have atoms joined in the same order but arranged differently in space.

Stereoisomers divide into enantiomers (non-superimposable mirror images) and diastereomers (everything else, including cis–trans isomers). Working through this family tree step by step is the best way to classify any pair of molecules.

> [!why] Why it matters
> OCR questions often ask you to "name the type of isomerism" — this flowchart answers all of them.

## Chirality at nitrogen, phosphorus and sulfur
- An amine R₁R₂R₃N: is tetrahedral (lone pair = 4th group) and in principle chiral, but it turns inside out like an umbrella (nitrogen inversion) millions of times a second, so the enantiomers interconvert and cannot be isolated.
- [[05 Definitions#Phosphine|Phosphines]] (R₃P) invert slowly: (R)- and (S)-methylpropylphenylphosphine survive hours at 100 °C.
- [[05 Definitions#Sulfonium salt|Sulfonium salts]] (R₃S⁺) also invert slowly; S-adenosylmethionine, the body's methyl donor, is (S) at sulfur.

<!-- oc-more -->
Atoms other than carbon can be chiral centres too. An amine with three different groups and a lone pair is pyramidal and looks chiral, but it flips inside out rapidly (like an umbrella in the wind), so the two enantiomers interconvert and cannot be separated.

Phosphines and sulfonium ions flip much more slowly, so their enantiomers can be isolated. Quaternary ammonium salts with four different groups have no lone pair, cannot invert, and are genuinely chiral.

> [!why] Why it matters
> Chirality is about tetrahedral geometry and slow inversion, not carbon as such; chiral phosphines are used as catalysts to make single enantiomers.

## Prochirality
A [[05 Definitions#Prochiral|prochiral]] molecule becomes chiral in one step.

- **Planar sp² carbons**: rank the three groups. Seen from the [[05 Definitions#Re face|Re face]] they run 1 → 2 → 3 clockwise; from the [[05 Definitions#Si face|Si face]] anticlockwise. Adding H to the Re face of butan-2-one gives (S)-butan-2-ol; adding H to the Si face gives (R).
- **sp³ carbons**: a CH₂ like that in ethanol is a [[05 Definitions#Prochirality center|prochirality centre]]. Imagine swapping one H for D: if that gives R, that H is [[05 Definitions#pro-R|pro-R]]; the other is [[05 Definitions#pro-S|pro-S]].
- Enzymes tell them apart: alcohol dehydrogenase removes only the pro-R H of ethanol and adds it only to the Re face of NAD⁺; fumarase adds OH only to the Si face of fumarate, giving (S)-malate.

![[mol-b4a8b7d784.svg|229]]
*butan-2-one: a prochiral ketone*

<!-- oc-more -->
Some molecules are not chiral but become chiral in a single step. The flat C=O of a ketone, such as butanone, has two faces (called Re and Si). A nucleophile adding to one face gives one enantiomer of the alcohol; adding to the other face gives the other.

Similarly, the two hydrogens of a CH₂ group can be prochiral: replacing one or the other would give two different enantiomers. Enzymes distinguish these faces and hydrogens perfectly, which is why biological reactions make single enantiomers.

> [!why] Why it matters
> Labelling studies with pro-R/pro-S hydrogens and Re/Si faces reveal exactly how enzymes work.

## Chirality in nature and chiral drugs
- Enantiomers have the same physical properties but often different biological effects: (S)-fluoxetine prevents migraine; racemic fluoxetine does not.
- Receptors and enzymes are chiral, so only one enantiomer fits — like a right hand in a right glove. Three-point binding means the receptor also gives a [[05 Definitions#Chiral environment|chiral environment]] that tells apart the two "identical" groups of a prochiral molecule.
- Natural drugs (penicillin V, 2S,5R,6R) come as one enantiomer. Synthetic drugs are often sold as racemates: only (S)-ibuprofen is active, and the (R) form slows its action (12 → 38 minutes).
- [[05 Definitions#Enantioselective synthesis|Enantioselective synthesis]] makes just the wanted enantiomer.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/1da2b7e7d4.sdf", "svg": "07 Molecules/_svg/1da2b7e7d4.svg", "name": "(S)-ibuprofen", "role": "", "dashed": [], "note": "07 Molecules/(S)-ibuprofen"}], "h": 230})
```


<!-- oc-more -->
Nature is strongly handed: amino acids in proteins are almost all L, and natural sugars are D. Because receptors and enzymes are themselves chiral, the two enantiomers of a molecule can have completely different effects. (R)-limonene smells of oranges and (S)-limonene of lemons.

For drugs, this matters a lot. One enantiomer may be active while the other is inactive or harmful, so modern drugs are often made and sold as single enantiomers.

> [!why] Why it matters
> Making the right enantiomer saves waste and avoids side effects — a key idea in modern drug design.

## Common mistakes
> [!mistake] Ranking by the whole group's mass
> Students rank –CH(CH₃)₂ above –CH₂OH because it is "bigger". → Rank by atomic number at the **first point of difference**: (O,H,H) beats (C,C,H), so –CH₂OH wins.

> [!mistake] Forgetting to put group 4 at the back
> Reading 1 → 2 → 3 with H on a wedge gives the wrong letter. → If the lowest group points towards you, read the direction and **reverse** it (or swap two groups and reverse).

> [!mistake] Linking R/S with (+)/(−)
> "R means dextrorotatory" is wrong. → R/S comes from the CIP rules; the sign of rotation can only be measured. (S)-alanine is (+) but (S)-glyceraldehyde is (−).

> [!mistake] "Two chirality centres, so it must be optically active"
> → Check for a plane of symmetry. meso-Tartaric acid and cis-1,2-dimethylcyclohexane have chirality centres but are achiral and optically inactive.

> [!mistake] Thinking enantiomers have different melting points
> → Enantiomers have identical physical properties (except the sign of rotation and behaviour towards other chiral things). Diastereomers and racemates can differ.

> [!mistake] Counting CH₂ or C=C carbons as chirality centres
> → A chirality centre needs four **different** groups on an sp³ atom; CH₂, CH₃ and sp² carbons never qualify.

> [!mistake] Treating a duplicate atom as a real substituent
> For –CH=CH₂ students write (C,H,H). → The double bond is duplicated: the first carbon carries (C,C,H).

> [!mistake] Assuming a label change means inversion
> → In (S)-2-bromobutane → (R)-butane-2-thiol the label changes because SH takes Br's priority. Always redraw the product and re-rank.

> [!mistake] Calling a racemate a compound
> → A racemate is a 50 : 50 mixture of two compounds (enantiomers); meso is a single achiral compound. Both are optically inactive for different reasons.

## Links to related chapters
- [[04 Simple Notes|04 · Organic Compounds: Cycloalkanes and Their Stereochemistry]]: cis–trans isomers of rings and chair conformations, which reappear here as diastereomers and meso compounds.
- [[03 Simple Notes|03 · Organic Compounds: Alkanes and Their Stereochemistry]]: constitutional isomers and conformations (Newman projections) used to assign R/S.
- [[08 Simple Notes|08 · Alkenes: Reactions and Synthesis]]: stereochemistry of additions to alkenes — racemates, syn/anti addition and new chirality centres.
- [[11 Simple Notes|11 · Reactions of Alkyl Halides: Nucleophilic Substitutions and Eliminations]]: SN2 inversion and SN1 racemisation at chirality centres.
- [[19 Simple Notes|19 · Aldehydes and Ketones: Nucleophilic Addition Reactions]]: nucleophiles attacking Re/Si faces of C=O and enantioselective synthesis.
- [[25 Simple Notes|25 · Biomolecules: Carbohydrates]]: sugars with many chirality centres, Fischer projections, D/L and epimers.


## Data you'll use
[[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T2.1 Atomic masses, sizes and abundances]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 5})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 5, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
