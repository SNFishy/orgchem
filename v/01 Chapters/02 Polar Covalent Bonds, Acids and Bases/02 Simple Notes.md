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
> Notes for chapter 2: every key idea explained in plain words, then the common mistakes.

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

<!-- oc-more -->
Electronegativity is how strongly an atom pulls the shared electrons in a bond towards itself. When two atoms with different electronegativities bond, the electrons sit closer to the more electronegative atom. That atom gets a small negative charge (δ−) and the other a small positive charge (δ+). This is a polar covalent bond.

In organic chemistry the important values are roughly F 4.0, O 3.5, N 3.0, Cl 3.0, C 2.5 and H 2.1. So C–O, C–N and C–Cl bonds are polar, with the carbon δ+, while C–H bonds are almost non-polar. The δ+ carbon is where nucleophiles attack.

> [!why] Why it matters
> Nearly every reaction in this book starts when an electron-rich atom (δ−) attacks an electron-poor atom (δ+). Polarity tells you where the reaction happens.

## Dipole moments (2.2)
A whole molecule is polar if its bond dipoles and lone-pair contributions do not cancel. The size of the effect is the [[02 Definitions#Dipole moment, μ|dipole moment]], μ = Q × r, measured in [[02 Definitions#Debyes (D)|debyes]] (1 D = 3.336 × 10⁻³⁰ C m).

- Water (1.85 D), methanol (1.70 D) and ammonia (1.47 D) have large dipoles. They contain O or N, and their lone pairs stick out on one side.
- Symmetrical molecules (CO₂, CH₄, CCl₄, benzene, ethane) have μ = 0 because the bond dipoles cancel.
- Treat dipoles as vectors. Draw the 3-D shape first, then add up the arrows.

<!-- oc-more -->
A dipole moment measures how polar a whole molecule is. It depends on both the individual bond dipoles and the shape of the molecule. If the bond dipoles point in directions that cancel out, the molecule has no overall dipole, even though its bonds are polar.

Carbon dioxide is linear, so its two C=O dipoles cancel and it is non-polar. Water is bent, so its O–H dipoles add together and it is very polar. Lone pairs also add to a dipole moment, which is why ammonia is polar.

> [!why] Why it matters
> Polarity controls solubility ("like dissolves like"), boiling points and how molecules line up before they react.

## Formal charges (2.3)
A [[02 Definitions#Formal charges|formal charge]] is electron bookkeeping. Each atom "owns" one electron from every bond it makes plus all of its own lone pairs.

- Formal charge = (valence electrons) − ½(bonding electrons) − (non-bonding electrons).
- Patterns worth memorising: C with 3 bonds and no lone pair = +1 (carbocation); C with 3 bonds and one lone pair = −1 (carbanion); N with 4 bonds = +1; O with 3 bonds = +1; O with 1 bond and 3 lone pairs = −1.
- Example: in dimethyl sulfoxide, (CH₃)₂S⁺–O⁻, S has 3 bonds and one lone pair (+1) and O has 1 bond and 3 lone pairs (−1).
- The sum of the formal charges equals the overall charge of the species.

<!-- oc-more -->
A formal charge tells you whether an atom has more or fewer electrons around it than it would as a neutral atom. Work it out as: valence electrons − (lone-pair electrons) − ½(bonding electrons). For example, nitrogen with four bonds and no lone pairs (as in NH₄⁺) has a formal charge of +1; oxygen with one bond and three lone pairs (as in OH⁻) has −1.

Formal charges are bookkeeping, not real charges, but they are essential for drawing correct Lewis structures and curly arrows. The sum of the formal charges always equals the overall charge of the species.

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


<!-- oc-more -->
Sometimes one Lewis structure cannot describe a molecule properly. In the ethanoate ion, both C–O bonds are the same length, halfway between single and double. We draw two resonance forms, each with the double bond to a different oxygen, and the real ion is a blend of both, called the resonance hybrid.

The ion does not flip between the two forms; it is always the hybrid. The negative charge is spread over both oxygens (delocalised), and spreading out charge makes a species more stable. Resonance explains why carboxylic acids are acidic and why benzene is so unreactive.

> [!why] Why it matters
> Resonance explains why carboxylic acids are acidic, why benzene is unusually stable and why charges spread out.

## Rules for drawing resonance forms (2.5–2.6)
- Resonance forms are imaginary. Only the hybrid is real.
- Only π electrons and lone pairs move. Atoms and their hybridisation stay put. Show the movement with [[02 Definitions#Curved arrow|curved arrows]].
- Forms need not be equivalent. The hybrid looks most like the most stable form (e.g. negative charge on O rather than on C).
- Normal valency rules still apply: no carbon with five bonds, and no second-row atom with more than 8 electrons.
- More resonance forms means more delocalisation and more stability.
- Shortcut: in any three-atom group X=Y–Z\* (where \* is a lone pair, an empty p orbital or a single electron), swap the multiple bond and the \*. The 2,4-pentanedione anion has three forms, the carbonate ion three and the pentadienyl [[02 Definitions#Radical|radical]] three.

<!-- oc-more -->
Resonance forms differ only in where the electrons are; the atoms never move. You move π electrons or lone pairs with curly arrows, never σ bonds. Every form must be a valid Lewis structure, so no carbon can have five bonds.

The most important forms are those with the most full octets, the fewest charges, and any negative charge on the most electronegative atom. Look for the common patterns: a lone pair next to a π bond, a positive charge next to a π bond, or a π bond between atoms of different electronegativity.

> [!why] Why it matters
> Drawing resonance forms quickly is the skill you will use most for explaining stability and acidity, especially with carbonyls (Ch 22) and aromatics (Ch 15–16).

## Brønsted–Lowry acids and bases (2.7)
- A [[02 Definitions#Brønsted–Lowry acid|Brønsted–Lowry acid]] donates H⁺ and a [[02 Definitions#Brønsted–Lowry base|Brønsted–Lowry base]] accepts H⁺.
- HCl + H₂O ⇌ H₃O⁺ + Cl⁻. Here Cl⁻ is the [[02 Definitions#Conjugate base|conjugate base]] of HCl and H₃O⁺ is the [[02 Definitions#Conjugate acid|conjugate acid]] of water.
- Water is [[02 Definitions#Amphoteric|amphoteric]]: it is a base towards HCl and an acid towards NH₃ (NH₃ + H₂O ⇌ NH₄⁺ + OH⁻).

<!-- oc-more -->
A Brønsted–Lowry acid is a proton (H⁺) donor and a base is a proton acceptor. When an acid gives away its proton, what is left is its conjugate base; when a base accepts a proton, it becomes its conjugate acid.

Every acid–base reaction has two conjugate pairs. For example, in HCl + H₂O → Cl⁻ + H₃O⁺, HCl and Cl⁻ are one pair, and H₂O and H₃O⁺ are the other. Water can act as either an acid or a base, depending on what it reacts with.

> [!why] Why it matters
> Proton transfers are the first or last step of a huge number of organic and biological mechanisms.

## Acid strength, Ka and pKa (2.8)
- [[02 Definitions#Acidity constant, Ka|Kₐ]] = [H₃O⁺][A⁻]/[HA]. A bigger Kₐ means a stronger acid.
- [[02 Definitions#pKa|pKa]] = −log Kₐ, so a **smaller pKa means a stronger acid**. One pKa unit is a factor of 10.
- Typical values: HCl −7, ethanoic acid 4.76, water 15.74, ethanol 16, ethyne 25, ammonia 36.
- Strong acids have weak conjugate bases and weak acids have strong conjugate bases.

<!-- oc-more -->
A strong acid gives up its proton almost completely in water; a weak acid only partly. The acid dissociation constant, Ka, measures this: the bigger Ka, the stronger the acid. Because Ka values span huge ranges, we use pKa = −log Ka. A lower pKa means a stronger acid.

A useful link: the stronger an acid, the weaker its conjugate base. Hydrochloric acid (pKa about −7) is very strong, so Cl⁻ is a very weak base. Ethanol (pKa about 16) is a very weak acid, so the ethoxide ion is a strong base.

> [!why] Why it matters
> pKa values are the number-line you will use to predict almost every proton transfer in organic chemistry.

## Predicting acid–base reactions (2.9)
- H⁺ always moves from the stronger acid to the stronger base. The equilibrium lies on the side of the **weaker acid** (higher pKa).
- OH⁻ removes the proton from ethanoic acid (4.76) because the water formed (15.74) is a weaker acid.
- OH⁻ does **not** deprotonate ethyne (25) to any significant extent, because water is the stronger acid.
- Kₐ from pKa: Kₐ = 10^(−pKa). For ethanoic acid, 10^−4.76 = 1.74 × 10⁻⁵.

<!-- oc-more -->
An acid–base reaction always goes in the direction that forms the weaker acid and the weaker base. So you can predict whether a reaction happens by comparing pKa values: the proton moves to the base whose conjugate acid has the higher pKa.

For example, hydroxide (conjugate acid water, pKa 15.7) can deprotonate ethanoic acid (pKa 4.8), because the product, water, is a weaker acid than ethanoic acid. But hydroxide cannot deprotonate ethyne (pKa 25) to any useful extent.

> [!why] Why it matters
> Before you choose a base for any reaction, compare the pKa of its conjugate acid with the pKa of the proton you want to remove.

## Organic acids and organic bases (2.10)
- Organic acids have a δ+ H on O (alcohols, [[02 Definitions#Carboxylic acid|carboxylic acids]]) or on a carbon next to C=O (propanone, pKa 19.3). The conjugate base is stabilised by negative charge on O and/or by resonance.
- Carboxylic acids exist as carboxylate ions at cell pH (about 7.3).
- Organic bases have a lone pair, usually on N ([[02 Definitions#Amine|amines]]). O compounds act as bases towards strong acids.
- Amino acids such as alanine exist mainly as [[02 Definitions#Zwitterion|zwitterions]], ⁺H₃N–CH(CH₃)–CO₂⁻.

![[mol-8b395b6e2a.svg|229]]
*alanine zwitterion*

<!-- oc-more -->
Organic acids usually have an O–H next to something that stabilises the negative charge left behind. Carboxylic acids (pKa about 5) are more acidic than alcohols (pKa about 16) because the carboxylate ion's charge is delocalised over two oxygens. Phenols sit in between (pKa about 10) because the charge can spread into the ring.

Organic bases usually contain a nitrogen with a lone pair. Amines accept a proton to form ammonium ions. The more available the lone pair, the stronger the base.

> [!why] Why it matters
> Biochemistry is full of proton transfers between –CO₂H, –NH₂ and carbonyl-adjacent C–H groups.

## Lewis acids and bases (2.11)
- A [[02 Definitions#Lewis acid|Lewis acid]] accepts an electron pair. It has an empty low-energy orbital (BF₃, AlCl₃, Mg²⁺, TiCl₄, FeCl₃, ZnCl₂) or is H⁺ itself.
- A [[02 Definitions#Lewis base|Lewis base]] donates an electron pair (H₂O, NH₃, ethers, alcohols, carbonyl O, amines).
- BF₃ + (CH₃)₂O → (CH₃)₂O⁺–B⁻F₃. The curved arrow runs **from the base's lone pair to the acid**.
- With more than one basic site, the more stable product forms. Ethanoic acid is protonated on C=O because that cation is resonance-stabilised.

<!-- oc-more -->
The Lewis definition is broader: a Lewis acid accepts an electron pair and a Lewis base donates one. All Brønsted acids are covered, but so are species with no proton at all, such as BF₃, AlCl₃ and FeBr₃, which have empty orbitals.

This idea is the key to organic mechanisms. A nucleophile is a Lewis base, an electrophile is a Lewis acid, and every curly arrow shows an electron pair moving from a Lewis base towards a Lewis acid.

> [!why] Why it matters
> Lewis acid catalysts (AlCl₃, FeBr₃) drive Friedel–Crafts and halogenation reactions later, and the Lewis picture is the root of the nucleophile/electrophile language of Ch 6.

## Noncovalent interactions (2.12)
[[02 Definitions#Noncovalent interactions|Noncovalent interactions]] ([[02 Definitions#Intermolecular force|intermolecular forces]], [[02 Definitions#van der Waals forces|van der Waals forces]]) come in three main types.

- [[02 Definitions#Dipole–dipole forces|Dipole–dipole forces]] act between polar molecules. The attractive head-to-tail arrangement dominates.
- [[02 Definitions#Dispersion forces|Dispersion (London) forces]] act between all molecules, through temporary dipoles. They are larger for bigger molecules with more surface contact.
- A [[02 Definitions#Hydrogen bond|hydrogen bond]] forms between O–H/N–H hydrogen and a lone pair on another O or N. It is the strongest of the three and is why water is a liquid and why DNA forms a double helix.
- [[02 Definitions#Hydrophilic|Hydrophilic]] (–OH-rich, e.g. sucrose, vitamin C) molecules dissolve in water. [[02 Definitions#Hydrophobic|Hydrophobic]] molecules (hydrocarbon-rich, e.g. oils, vitamin A) do not.

<!-- oc-more -->
Molecules attract each other through weaker forces. London (dispersion) forces exist between all molecules and grow with size and surface area. Dipole–dipole forces act between polar molecules. Hydrogen bonds are the strongest: a hydrogen on O, N or F is attracted to a lone pair on another O, N or F.

These forces decide boiling points, solubility and how biological molecules fold and recognise each other. "Like dissolves like": polar molecules dissolve in polar solvents and non-polar in non-polar.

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
