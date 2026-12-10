---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 2
page: "simple"
tags: ["oc/ch02", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 2"]]})
```

> [!tabs]
> [[02 Source Notes|Source]] **Simple** [[02 Mechanisms|Mechanisms]] [[02 Flashcards|Flashcards]] [[02 Practice Questions|Questions]] [[02 Exam Paper|Paper]] [[02 Definitions|Defs]] [[02 Equations|Eqns]] [[01 Simple Notes|◀ 1]] [[03 Simple Notes|3 ▶]]

# 2 · Polar Covalent Bonds; Acids and Bases (simple)

> [!lede]
> Short notes for chapter 2: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 2, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 2, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 2})
```

> [!oneline] In one sentence
> Electrons in bonds are often shared unequally, and that uneven sharing explains bond and molecular polarity, formal charges, resonance, the strength of acids and bases, and the forces that hold molecules together.

## Polar bonds and electronegativity (2.1)
Bonds sit on a spectrum from fully covalent (equal sharing, as in the C–C bond of ethane) to ionic (complete transfer, as in NaCl). Most bonds in between are [[02 Definitions#Polar covalent bond|polar covalent bonds]].

- [[02 Definitions#Electronegativity (EN)|Electronegativity]] (EN) is how strongly an atom pulls on a shared pair. F = 4.0 is the highest; C = 2.5; H = 2.1.
- Rough guide: ΔEN < 0.5 is non-polar, 0.5 to 2 is polar covalent, > 2 is largely ionic.
- C–H bonds are almost non-polar. C–O, C–N and C–halogen bonds have δ+ on carbon. C–metal bonds (C–Li, C–Mg) have δ− on carbon.
- A crossed arrow (+→) points towards the δ− end.
- [[02 Definitions#Electrostatic potential map|Electrostatic potential maps]] colour electron-rich regions red and electron-poor regions blue.
- The pull of electrons through σ bonds towards (or away from) an atom is called the [[02 Definitions#Inductive effect|inductive effect]].

![[mol-98f15edd30.svg|220]]
*methanol: C(δ+)–O(δ−)*

> [!why] Why it matters
> Nearly every reaction in this book starts when an electron-rich atom (δ−) attacks an electron-poor atom (δ+). Polarity tells you where the reaction happens.

## Dipole moments (2.2)
A whole molecule is polar if its bond dipoles and lone-pair contributions do not cancel. The size of the effect is the [[02 Definitions#Dipole moment, μ|dipole moment]], μ = Q × r, measured in [[02 Definitions#Debyes (D)|debyes]] (1 D = 3.336 × 10⁻³⁰ C m).

- Water (1.85 D), methanol (1.70 D) and ammonia (1.47 D) have large dipoles. They contain O or N, and their lone pairs stick out on one side.
- Symmetrical molecules (CO₂, CH₄, CCl₄, benzene, ethane) have μ = 0 because the bond dipoles cancel.
- Treat dipoles as vectors. Draw the 3-D shape first, then add up the arrows.

> [!why] Why it matters
> Polarity controls solubility ("like dissolves like"), boiling points and how molecules line up before they react.

## Formal charges (2.3)
A [[02 Definitions#Formal charges|formal charge]] is electron bookkeeping. Each atom "owns" one electron from every bond it makes plus all of its own lone pairs.

- Formal charge = (valence electrons) − ½(bonding electrons) − (non-bonding electrons).
- Patterns worth memorising: C with 3 bonds and no lone pair = +1 (carbocation); C with 3 bonds and one lone pair = −1 (carbanion); N with 4 bonds = +1; O with 3 bonds = +1; O with 1 bond and 3 lone pairs = −1.
- Example: in dimethyl sulfoxide, (CH₃)₂S⁺–O⁻, S has 3 bonds and one lone pair (+1) and O has 1 bond and 3 lone pairs (−1).
- The sum of the formal charges equals the overall charge of the species.

> [!why] Why it matters
> Formal charges show you which atoms are likely to be attacked or to attack, and they keep your Lewis structures honest.

## Resonance (2.4)
Some species cannot be drawn correctly as a single Lewis structure. In the ethanoate (acetate) ion both C–O bonds are 127 pm long, between C–O (135 pm) and C=O (120 pm).

- The structures you draw are [[02 Definitions#Resonance forms|resonance forms]], linked by ↔.
- The real species is one [[02 Definitions#Resonance hybrid|resonance hybrid]]. It does **not** flip between the forms.
- In benzene all six C–C bonds are identical, so it too is a hybrid of two forms.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate (acetate) ion", "role": "", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}], "h": 230})
```


> [!why] Why it matters
> Resonance explains why carboxylic acids are acidic, why benzene is unusually stable and why charges spread out.

## Rules for drawing resonance forms (2.5–2.6)
- Resonance forms are imaginary. Only the hybrid is real.
- Only π electrons and lone pairs move. Atoms and their hybridisation stay put. Show the movement with [[02 Definitions#Curved arrow|curved arrows]].
- Forms need not be equivalent. The hybrid looks most like the most stable form (e.g. negative charge on O rather than on C).
- Normal valency rules still apply: no carbon with five bonds, and no second-row atom with more than 8 electrons.
- More resonance forms means more delocalisation and more stability.
- Shortcut: in any three-atom group X=Y–Z\* (where \* is a lone pair, an empty p orbital or a single electron), swap the multiple bond and the \*. The 2,4-pentanedione anion has three forms, the carbonate ion three and the pentadienyl [[02 Definitions#Radical|radical]] three.

> [!why] Why it matters
> Drawing resonance forms quickly is the skill you will use most for explaining stability and acidity, especially with carbonyls (Ch 22) and aromatics (Ch 15–16).

## Brønsted–Lowry acids and bases (2.7)
- A [[02 Definitions#Brønsted–Lowry acid|Brønsted–Lowry acid]] donates H⁺ and a [[02 Definitions#Brønsted–Lowry base|Brønsted–Lowry base]] accepts H⁺.
- HCl + H₂O ⇌ H₃O⁺ + Cl⁻. Here Cl⁻ is the [[02 Definitions#Conjugate base|conjugate base]] of HCl and H₃O⁺ is the [[02 Definitions#Conjugate acid|conjugate acid]] of water.
- Water is [[02 Definitions#Amphoteric|amphoteric]]: it is a base towards HCl and an acid towards NH₃ (NH₃ + H₂O ⇌ NH₄⁺ + OH⁻).

> [!why] Why it matters
> Proton transfers are the first or last step of a huge number of organic and biological mechanisms.

## Acid strength, Ka and pKa (2.8)
- [[02 Definitions#Acidity constant, Ka|Kₐ]] = [H₃O⁺][A⁻]/[HA]. A bigger Kₐ means a stronger acid.
- [[02 Definitions#pKa|pKa]] = −log Kₐ, so a **smaller pKa means a stronger acid**. One pKa unit is a factor of 10.
- Typical values: HCl −7, ethanoic acid 4.76, water 15.74, ethanol 16, ethyne 25, ammonia 36.
- Strong acids have weak conjugate bases and weak acids have strong conjugate bases.

> [!why] Why it matters
> pKa values are the number-line you will use to predict almost every proton transfer in organic chemistry.

## Predicting acid–base reactions (2.9)
- H⁺ always moves from the stronger acid to the stronger base. The equilibrium lies on the side of the **weaker acid** (higher pKa).
- OH⁻ removes the proton from ethanoic acid (4.76) because the water formed (15.74) is a weaker acid.
- OH⁻ does **not** deprotonate ethyne (25) to any significant extent, because water is the stronger acid.
- Kₐ from pKa: Kₐ = 10^(−pKa). For ethanoic acid, 10^−4.76 = 1.74 × 10⁻⁵.

> [!why] Why it matters
> Before you choose a base for any reaction, compare the pKa of its conjugate acid with the pKa of the proton you want to remove.

## Organic acids and organic bases (2.10)
- Organic acids have a δ+ H on O (alcohols, [[02 Definitions#Carboxylic acid|carboxylic acids]]) or on a carbon next to C=O (propanone, pKa 19.3). The conjugate base is stabilised by negative charge on O and/or by resonance.
- Carboxylic acids exist as carboxylate ions at cell pH (about 7.3).
- Organic bases have a lone pair, usually on N ([[02 Definitions#Amine|amines]]). O compounds act as bases towards strong acids.
- Amino acids such as alanine exist mainly as [[02 Definitions#Zwitterion|zwitterions]], ⁺H₃N–CH(CH₃)–CO₂⁻.

![[mol-8b395b6e2a.svg|229]]
*alanine zwitterion*

> [!why] Why it matters
> Biochemistry is full of proton transfers between –CO₂H, –NH₂ and carbonyl-adjacent C–H groups.

## Lewis acids and bases (2.11)
- A [[02 Definitions#Lewis acid|Lewis acid]] accepts an electron pair. It has an empty low-energy orbital (BF₃, AlCl₃, Mg²⁺, TiCl₄, FeCl₃, ZnCl₂) or is H⁺ itself.
- A [[02 Definitions#Lewis base|Lewis base]] donates an electron pair (H₂O, NH₃, ethers, alcohols, carbonyl O, amines).
- BF₃ + (CH₃)₂O → (CH₃)₂O⁺–B⁻F₃. The curved arrow runs **from the base's lone pair to the acid**.
- With more than one basic site, the more stable product forms. Ethanoic acid is protonated on C=O because that cation is resonance-stabilised.

> [!why] Why it matters
> Lewis acid catalysts (AlCl₃, FeBr₃) drive Friedel–Crafts and halogenation reactions later, and the Lewis picture is the root of the nucleophile/electrophile language of Ch 6.

## Noncovalent interactions (2.12)
[[02 Definitions#Noncovalent interactions|Noncovalent interactions]] ([[02 Definitions#Intermolecular force|intermolecular forces]], [[02 Definitions#van der Waals forces|van der Waals forces]]) come in three main types.

- [[02 Definitions#Dipole–dipole forces|Dipole–dipole forces]] act between polar molecules. The attractive head-to-tail arrangement dominates.
- [[02 Definitions#Dispersion forces|Dispersion (London) forces]] act between all molecules, through temporary dipoles. They are larger for bigger molecules with more surface contact.
- A [[02 Definitions#Hydrogen bond|hydrogen bond]] forms between O–H/N–H hydrogen and a lone pair on another O or N. It is the strongest of the three and is why water is a liquid and why DNA forms a double helix.
- [[02 Definitions#Hydrophilic|Hydrophilic]] (–OH-rich, e.g. sucrose, vitamin C) molecules dissolve in water. [[02 Definitions#Hydrophobic|Hydrophobic]] molecules (hydrocarbon-rich, e.g. oils, vitamin A) do not.

> [!why] Why it matters
> These forces decide boiling points, solubility, drug uptake and the 3-D shapes of proteins and nucleic acids.

## Chemistry Matters: alkaloids
- [[02 Definitions#Alkaloid|Alkaloids]] are basic amines from plants: morphine (poppy), ephedrine and cocaine.
- Cocaine's anaesthetic action inspired safer synthetic "caine" local anaesthetics: procaine (1898), lidocaine, mepivacaine, bupivacaine and prilocaine.
- Because they are bases, they are often sold as water-soluble ammonium salts (e.g. lidocaine hydrochloride).

> [!why] Why it matters
> Basicity explains how alkaloids are extracted from plants and how drugs are formulated as salts.

## Common mistakes

> [!mistake] Arrow from the wrong end
> Drawing a curved arrow from H⁺ (or from the Lewis acid) to the base. → Arrows start at the electrons: the lone pair or bond that donates, and point to the atom that accepts.

> [!mistake] "Resonance forms are in equilibrium"
> Writing ⇌ between resonance forms or saying the molecule flips between them. → Use ↔. There is one real hybrid structure, and no atoms move.

> [!mistake] Moving atoms in "resonance"
> Moving an H (e.g. keto vs enol, or protonation at N vs O) and calling the result a resonance form. → If any nucleus changes position, the structures are different compounds (isomers or tautomers), not resonance forms.

> [!mistake] Bigger pKa = stronger acid
> Mixing up the direction. → pKa = −log Kₐ, so a lower pKa means a stronger acid. Equilibrium favours the side with the higher-pKa (weaker) acid.

> [!mistake] Polar bonds always make a polar molecule
> Saying CO₂ or CCl₄ is polar because C=O and C–Cl are polar. → Add the bond dipoles as vectors in 3-D. Symmetrical shapes cancel to μ = 0.

> [!mistake] Formal charge = oxidation state
> Giving every bond pair to the more electronegative atom. → For formal charge, split each bond pair equally: FC = V − ½B − N.

> [!mistake] Breaking the octet in a resonance form
> Drawing carbon with five bonds, or N with four bonds plus a lone pair. → Every resonance form must obey normal valency. Second-row atoms can have at most 8 electrons.

> [!mistake] Forgetting lone pairs in the dipole
> Saying NH₃ is polar only because of its N–H bonds. → In NH₃, H₂O and CH₃NH₂, the lone pairs add a large contribution in the same direction.

> [!mistake] Dispersion forces only in non-polar molecules
> → Dispersion forces act between all molecules. For large molecules (e.g. C₃₁ alkanes) they are usually the dominant force.

## Links to related chapters
- [[01 Simple Notes|01 · Structure and Bonding]]: hybridisation, Lewis structures and bond lengths are the basis for polarity and resonance.
- [[06 Simple Notes|06 · An Overview of Organic Reactions]]: polar reactions, nucleophiles and electrophiles grow directly out of Lewis acid–base ideas.
- [[15 Simple Notes|15 · Benzene and Aromaticity]]: resonance and the special stability of benzene.
- [[20 Simple Notes|20 · Carboxylic Acids and Nitriles]]: carboxylic acid acidity, substituent (inductive) effects on pKa.
- [[22 Simple Notes|22 · Carbonyl Alpha-Substitution Reactions]]: acidity of C–H next to C=O and resonance-stabilised enolate ions.
- [[24 Simple Notes|24 · Amines and Heterocycles]]: basicity of amines, pyridine and imidazole.


## Data you'll use
[[T4.4 Atomic radii and Pauling electronegativities]] · [[T6.5 Equilibrium constants for acids and bases]] · [[T4.6 Bond lengths and bond energies]] · [[T1.6 Physical constants]] · [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T6.12 Dipole moments of inorganic molecules]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 2})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 2, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
