---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 15
page: "source"
title: "15 Benzene and Aromaticity"
pdf_pages: [507, 536]
tags: ["oc/ch15", "oc/source"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 15"]]})
```

> [!tabs]
> **Source** [[15 Simple Notes|Simple]] [[15 Mechanisms|Mechanisms]] [[15 Flashcards|Flashcards]] [[15 Practice Questions|Questions]] [[15 Exam Paper|Paper]] [[15 Definitions|Defs]] [[15 Equations|Eqns]] [[14 Source Notes|◀ 14]] [[16 Source Notes|16 ▶]]

# 15 · Benzene and Aromaticity

> [!lede]
> The book's own text for chapter 15, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 15, strip: true})
```

> [!hero] Chapter 15 · Source Notes
> Faithful notes of *Organic Chemistry* (OpenStax, McMurry, 10th ed.), PDF pages 507–536. Figures are crops of the book pages. Text © Rice University, CC BY-NC-SA 4.0.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 15, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 15})
```

## Contents
[[#15.1 Naming Aromatic Compounds|15.1]] · [[#15.2 Structure and Stability of Benzene|15.2]] · [[#15.3 Aromaticity and the Hückel 4n + 2 Rule|15.3]] · [[#15.4 Aromatic Ions|15.4]] · [[#15.5 Aromatic Heterocycles: Pyridine and Pyrrole|15.5]] · [[#15.6 Polycyclic Aromatic Compounds|15.6]] · [[#15.7 Spectroscopy of Aromatic Compounds|15.7]] · [[#Chemistry Matters|Chemistry Matters]] · [[#Key Terms|Key Terms]] · [[#Summary|Summary]]

> [!data] Data used in this chapter
> [[T4.6 Bond lengths and bond energies]] · [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T6.5 Equilibrium constants for acids and bases]] · [[T5.4 Organic compounds - traditional and systematic names]]

## Introduction

> [!sec]- Read the introduction
> > [!figure] FIGURE 15.1
> > ![[ch15-001.webp|720]]
> > A fennel plant is an aromatic herb used in cooking. A phenyl group—pronounced exactly the same way—is the characteristic structural unit of “aromatic” organic compounds. (credit: modification of work “Fennel” by Ruth Hartnup/Flickr, CC BY 2.0)
>
> #### CHAPTER CONTENTS
>
> ![[ch15-003.webp|279]]
>
> ![[ch15-002.webp|135]]
>
> substances, is intimately tied to their exact structure. As a result, aromatic compounds provide an extraordinarily sensitive probe for studying the relationship between structure and reactivity. We’ll examine this relationship here and in the following chapter, and we’ll find that the lessons learned are applicable to all other organic compounds, including important substances such as the nucleic acids that control our genetic makeup.
>
> In the early days of organic chemistry, the word aromatic was used to describe such fragrant substances as benzaldehyde (from cherries, peaches, and almonds), toluene (from Tolu balsam), and benzene (from coal distillate). It was soon realized, however, that substances grouped as aromatic differed from most other organic compounds in their chemical behavior.
>
> ![[ch15-007.webp|297]]
>
> Today, the association of aromaticity with fragrance has long been lost, and we now use the word **aromatic** to refer to the class of compounds that contain six-membered rings with three alternating double bonds. Many naturally occurring compounds are aromatic in part, including steroids such as estrone and well-known pharmaceuticals such as the cholesterol-lowering drug atorvastatin, marketed as Lipitor. Benzene itself causes a depressed white blood cell count (leukopenia) on prolonged exposure and should not be used as a laboratory solvent.
>
> ![[ch15-006.webp|495]]


## 15.1 Naming Aromatic Compounds

> [!sec]- Read 15.1
> Simple aromatic hydrocarbons come from two main sources: coal and petroleum. Coal is an enormously complex mixture consisting primarily of large arrays of benzene-like rings joined together. Thermal breakdown of coal occurs when heated to 1000 °C in the absence of air, and a mixture of volatile products called coal tar boils off. Fractional distillation of coal tar yields benzene, toluene, xylene (dimethylbenzene), naphthalene, and a host of other aromatic compounds (**FIGURE 15.2**).
>
> > [!figure] FIGURE 15.2
> > ![[ch15-005.webp|544]]
> > Some aromatic hydrocarbons found in coal tar.
>
> Unlike coal, petroleum contains few aromatic compounds and consists largely of alkanes (see **Chapter 3**
>
> ![[ch15-004.webp|643]]
>
> passed over a catalyst at about 500 °C under high pressure.
>
> Aromatic substances, more than any other class of organic compounds, have acquired a large number of nonsystematic names. IUPAC rules discourage the use of most such names but do allow some of the more widely used ones to be retained (**TABLE 15.1**). Thus, methylbenzene is known commonly as toluene; hydroxybenzene as phenol; aminobenzene as aniline; and so on.
>
> > [!figure] TABLE 15.1
> > Common Names of Some
> > ![[ch15-008.webp|220]]
>
> Monosubstituted benzenes are named systematically in the same manner as other hydrocarbons, with -benzene as the parent name. Thus, C<sub>6</sub>H<sub>5</sub>Br is bromobenzene, C<sub>6</sub>H<sub>5</sub>NO<sub>2</sub> is nitrobenzene, and C<sub>6</sub>H<sub>5</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub> is propylbenzene.
>
> ![[ch15-009.webp|359]]
>
> Alkyl-substituted benzenes are sometimes referred to as **arenes** and are named in different ways depending on the size of the alkyl group. If the alkyl substituent is smaller than the ring (six or fewer carbons), the arene is referred to as an alkyl-substituted benzene. If the alkyl substituent is larger than the ring (seven or more carbons), the compound is referred to as a phenyl-substituted alkane. The name **phenyl**, pronounced **fen**-nil and sometimes abbreviated as Ph or Ф (Greek phi), is used for the –C<sub>6</sub>H<sub>5</sub> unit when the benzene ring is considered a substituent. The word is derived from the Greek pheno (“I bear light”), commemorating the discovery of benzene by Michael Faraday in 1825 from the oily residue left by the illuminating gas used in London street lamps. In addition, the name **benzyl** is used for the C<sub>6</sub>H<sub>5</sub>CH<sub>2</sub>– group.
>
> ![[ch15-016.webp|378]]
>
> Disubstituted benzenes are named using the prefixes **ortho (o)**, **meta (m)**, or **para (p)**. An ortho-disubstituted benzene has its two substituents in a 1,2 relationship on the ring, a meta-disubstituted benzene has its two substituents in a 1,3 relationship, and a para-disubstituted benzene has its substituents in a 1,4 relationship.
>
> ![[ch15-015.webp|423]]
>
> The ortho, meta, para system of nomenclature is also useful when discussing reactions. For example, we might describe the reaction of bromine with toluene by saying, “Reaction occurs at the para position,” meaning at the position para to the methyl group already present on the ring.
>
> ![[ch15-014.webp|379]]
>
> As with cycloalkanes (**Section 4.1**), benzenes with more than two substituents are named by choosing a point of attachment as carbon 1 and numbering the substituents on the ring so that the second substituent has as low a number as possible. If ambiguity still exists, number so that the third or fourth substituent has as low a number as possible, until a point of difference is found. The substituents are listed alphabetically when writing the name.
>
> ![[ch15-013.webp|464]]
>
> Note in the second and third examples shown that -phenol and -toluene are used as the parent names rather than -benzene. Any of the monosubstituted aromatic compounds shown in **TABLE 15.1** can serve as a parent name, with the principal substituent (–OH in phenol or –CH<sub>3</sub> in toluene) attached to C1 on the ring.
>
> > [!question]- Problem 15-1
> > Tell whether the following compounds are ortho-, meta-, or para-disubstituted:
> > **(a)**
> > **(b)**
> > **(c)**
> > ![[ch15-012.webp|520]]
> > ![[ch15-011.webp|520]]
> > ![[ch15-010.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)** Meta **(b)** Para **(c)** Ortho
>
> > [!question]- Problem 15-2
> > Give IUPAC names for the following compounds:
> > **(a)**
> > ![[ch15-017.webp|520]]
> > **(b)**
> > ![[ch15-018.webp|520]]
> > **(c)**
> > ![[ch15-019.webp|520]]
> > **(d)**
> > ![[ch15-020.webp|520]]
> > **(e)**
> > **(f)**
> > ![[ch15-021.webp|520]]
> > ![[ch15-022.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)** m-Bromochlorobenzene **(b)** (3-Methylbutyl)benzene **(c)** p-Bromoaniline
> > > **(d)** 2,5-Dichlorotoluene **(e)** 1-Ethyl-2,4-dinitrobenzene **(f)** 1,2,3,5-Tetramethylbenzene
>
> > [!question]- Problem 15-3
> > Draw structures corresponding to the following IUPAC names:
> > **(a)** p-Bromochlorobenzene **(b)** p-Bromotoluene **(c)** m-Chloroaniline
> > **(d)** 1-Chloro-3,5-dimethylbenzene
> > ![[ch15-023.webp|520]]
> > (–28.2 kcal/mol), and 1,3-cyclohexadiene, a
> > ![[ch15-024.webp|520]]
> > for “cyclohexatriene” (benzene) to be a bit
> >
> > > [!book]- Book answer
> > > **(a)**
> > > **(b)**
> > > **(c)**
> > > **(d)**
> > > ![[answers-146.webp|520]]
> > > ![[answers-145.webp|520]]
> > > ![[answers-144.webp|520]]
> > > ![[answers-143.webp|520]]


## 15.2 Structure and Stability of Benzene

> [!sec]- Read 15.2
> Benzene (C<sub>6</sub>H<sub>6</sub>) has six fewer hydrogens than the six-carbon cycloalkane cyclohexane (C<sub>6</sub>H<sub>12</sub>) and is clearly unsaturated, usually being represented as a six-membered ring with alternating double and single bonds. Yet it has been known since the mid-1800s that benzene is much less reactive than typical alkenes and fails to undergo typical alkene addition reactions. Cyclohexene, for instance, reacts rapidly with Br<sub>2</sub> and gives the addition product 1,2-dibromocyclohexane, but benzene reacts slowly with Br<sub>2</sub> and gives the substitution product C<sub>6</sub>H<sub>5</sub>Br rather than the addition product.
>
> We can get a quantitative idea of benzene’s stability by measuring heats of hydrogenation (**Section 7.6**). Cyclohexene, an isolated alkene, has conjugated diene, has 1,3-cyclohexadiene is a bit less than twice that for cyclohexene because conjugated dienes are more stable than isolated dienes.
>
> Carrying the process one step further, we might expect less than 3 × 118 = 354 kJ/mol, or three times the cyclohexene value. The actual value, however, is –206 kJ/ mol, some 148 kJ/mol (35.4 kcal/mol) less than expected. Because of this difference in actual and expected energy released during hydrogenation, benzene must have 148 kJ/mol less energy to begin with. In other words, benzene is more stable than expected by 148 kJ/mol (**FIGURE 15.3**).
>
> > [!figure] FIGURE 15.3
> > ![[ch15-027.webp|490]]
> > A comparison of the heats of hydrogenation for cyclohexene, 1,3-cyclohexadiene, and benzene. Benzene is 148 kJ/mol (35.4 kcal/mol) more stable than might be expected for “cyclohexatriene.”
>
> Further evidence for the unusual nature of benzene is that all its carbon–carbon bonds have the same length—139 pm, which is intermediate between typical single (154 pm) and double (134 pm) bonds. In addition, an electrostatic potential map shows that the electron density in all six C–C bonds is identical. Thus, benzene is a planar molecule with the shape of a regular hexagon. All C–C–C bond angles are 120°, all six carbon atoms are sp<sup>2</sup>-hybridized, and each carbon has a p orbital perpendicular to the plane of the six-membered ring.
>
> ![[ch15-026.webp|398]]
>
> Because all six carbon atoms and all six p orbitals in benzene are equivalent, it’s impossible to define three localized π bonds in which a given p orbital overlaps only one neighboring p orbital. Rather, each p orbital overlaps equally well with both neighboring p orbitals, leading to a picture of benzene in which all six π electrons are free to move about the entire ring (**FIGURE 15.4**b). In resonance terms (**Section 2.4** and **Section** **2.5**), benzene is a hybrid of two equivalent forms. Neither form is correct by itself; the true structure of benzene is somewhere in between the two resonance forms but is impossible to draw with our usual conventions. Because of this resonance, benzene is more stable and less reactive than a typical alkene.
>
> > [!figure] FIGURE 15.4
> > ![[ch15-025.webp|558]]
> > (a) An electrostatic potential map of benzene and (b) an orbital picture. Each of the six carbon atoms has a p orbital that can overlap equally well with neighboring p orbitals on both sides. As a result, all C–C bonds are equivalent and benzene must be represented as a hybrid of two resonance forms.
>
> Chemists sometimes represent the two benzene resonance forms by using a circle to indicate the equivalence of the carbon–carbon bonds, but this representation has to be used carefully because it doesn’t indicate the number of π electrons in the ring. (How many electrons does a circle represent?) In this book, benzene and other aromatic compounds will be represented by single line-bond structures. We’ll be able to keep count of π electrons this way but must be aware of the limitations of the drawings.
>
> ![[ch15-028.webp|441]]
>
> Having just seen a resonance description of benzene, let’s now look at the alternative molecular orbital description. We can construct π molecular orbitals for benzene just as we did for 1,3-butadiene in **Section 14.1**. If six p atomic orbitals combine in a cyclic manner, six benzene molecular orbitals result, as shown in **FIGURE** **15.5**. The three low-energy molecular orbitals, denoted ψ<sub>1</sub>, ψ<sub>2</sub>, and ψ<sub>3</sub>, are bonding combinations, and the three high-energy orbitals are antibonding.
>
> > [!figure] FIGURE 15.5
> > ![[ch15-029.webp|544]]
> > The six benzene π molecular orbitals. The bonding orbitals ψ2 and ψ3 have the same energy and are said to be degenerate, as are the antibonding orbitals ψ4* and ψ5*. The orbitals ψ3 and ψ4* have no π electron density on two carbons because of a node passing through these atoms.
>
> Note that the two bonding orbitals ψ<sub>2</sub> and ψ<sub>3</sub> have the same energy, as do the two antibonding orbitals and
>
> . Such orbitals with the same energy are said to be **degenerate**. Note also that the two orbitals ψ<sub>3</sub> and have nodes passing through ring carbon atoms, thereby leaving no π electron density on these carbons. The six p electrons of benzene occupy the three bonding molecular orbitals and are delocalized over the entire conjugated system, leading to the observed 150 kJ/mol stabilization of benzene.
>
> > [!question]- Problem 15-4
> > Pyridine is a flat, hexagonal molecule with bond angles of 120°. It undergoes substitution rather than addition and generally behaves like benzene. Draw a picture of the π orbitals of pyridine to explain its properties. Check your answer by looking ahead to **Section 15.5**.
> > ![[ch15-030.webp|520]]
> > expect for a conjugated cyclic triene.
> >
> > > [!book]- Book answer
> > > Pyridine has an aromatic sextet of electrons.
> > > ![[answers-142.webp|520]]


## 15.3 Aromaticity and the Hückel 4n + 2 Rule

> [!sec]- Read 15.3
> Let’s list what we’ve said thus far about benzene and, by extension, about other benzene-like aromatic molecules.
>
> • Benzene is cyclic and conjugated.
>
> • Benzene is unusually stable, having a heat of hydrogenation 150 kJ/mol less negative than we might
>
> • Benzene is planar and has the shape of a regular hexagon. All bond angles are 120°, all carbon atoms are sp<sup>2</sup>-hybridized, and all carbon–carbon bond lengths are 139 pm.
>
> • Benzene undergoes substitution reactions that retain the cyclic conjugation rather than electrophilic addition reactions that would destroy it.
>
> • Benzene can be described as a resonance hybrid whose structure is intermediate between two line-bond structures.
>
> This list might seem to be a good description of benzene and other aromatic molecules, but it isn’t enough. Something else, called the **Hückel 4n + 2 rule**, is needed to complete a description of aromaticity. According to a theory devised in 1931 by the German physicist Erich Hückel, a molecule is aromatic only if it has a planar, monocyclic system of conjugation and contains a total of 4n + 2 π electrons, where n is an integer (n = 0, 1, 2, 3,). In other words, only molecules with 2, 6, 10, 14, 18, π electrons can be aromatic. Molecules with 4n π electrons (4, 8, 12, 16,) can’t be aromatic, even though they may be cyclic, planar, and apparently conjugated. In fact, planar, conjugated molecules with 4n π electrons are said to be **antiaromatic** because delocalization of their π electrons would lead to their destabilization.
>
> Let’s look at several examples to see how the Hückel 4n + 2 rule works.
>
> • **Cyclobutadiene** has four π electrons and is antiaromatic. As indicated by the electrostatic potential map, the π electrons are localized in two double bonds rather than delocalized around the ring.
>
> ![[ch15-034.webp|280]]
>
> Cyclobutadiene is highly reactive and shows none of the properties associated with aromaticity. In fact, it was not even prepared until 1965, when Rowland Pettit at the University of Texas was able to make it at low temperature. Even at –78 °C, however, cyclobutadiene is so reactive that it dimerizes by a Diels–Alder reaction. One molecule behaves as a diene and the other as a dienophile.
>
> ![[ch15-033.webp|292]]
>
> • **Benzene** has six π electrons (4n + 2 = 6 when n = 1) and is aromatic.
>
> ![[ch15-032.webp|178]]
>
> • **Cyclooctatetraene** has eight π electrons, but when it was first prepared in 1911 by the German chemist Richard Willstätter, it was found not to be particularly stable. In fact, its π electrons are localized into four double bonds rather than delocalized around the ring, and the molecule is tub-shaped rather than planar. It has no cyclic conjugation because neighboring p orbitals don’t have the necessary parallel alignment for overlap, and it resembles an open-chain polyene in its reactivity.
>
> ![[ch15-031.webp|314]]
>
> X-ray studies show that the C–C single bonds in cyclooctatetraene are 147 pm long and the double bonds are 134 pm long. In addition, the <sup>1</sup>H NMR spectrum shows a single sharp resonance line at 5.78 δ, a value characteristic of an alkene rather than an aromatic molecule.
>
> What’s so special about 4n + 2 π electrons? Why do 2, 6, 10, 14 π electrons lead to aromatic stability, while other numbers of electrons do not? The answer comes from molecular orbital theory. When the energy levels of molecular orbitals for cyclic conjugated molecules are calculated, it turns out that there is always a single lowest-lying MO, above which the MOs come in degenerate pairs. Thus, when electrons fill the various molecular orbitals, it takes two electrons, or one pair, to fill the lowest-lying orbital and four electrons, or two pairs, to fill each of n succeeding energy levels—a total of 4n + 2. Any other number would leave an energy level partially filled.
>
> The six π molecular orbitals of benzene were shown previously in **FIGURE 15.5**, and their relative energies are shown again in **FIGURE 15.6**. The lowest-energy MO, ψ<sub>1</sub>, occurs singly and contains two electrons. The next two lowest-energy orbitals, ψ<sub>2</sub> and ψ<sub>3</sub>, are degenerate, and it therefore takes four electrons to fill both. The result is a stable six-π-electron aromatic molecule with filled bonding orbitals.
>
> > [!figure] FIGURE 15.6
> > ![[ch15-036.webp|348]]
> > Energy levels of the six benzene π molecular orbitals. There is a single, lowest-energy orbital, above which the orbitals come in degenerate pairs.
>
> > [!question]- Problem 15-5
> > To be aromatic, a molecule must have 4n + 2 π electrons and must have a planar, monocyclic system of conjugation. Cyclodecapentaene fulfills one of these criteria but not the other and has resisted all attempts at synthesis. Explain.
> > ![[ch15-035.webp|520]]
> >
> > > [!book]- Book answer
> > > Cyclodecapentaene is not flat because of steric interactions.


## 15.4 Aromatic Ions

> [!sec]- Read 15.4
> According to the Hückel criteria for aromaticity, a molecule must be cyclic, conjugated (nearly planar with a p orbital on each atom), and have 4n + 2 π electrons. Nothing in this definition says that the number of π electrons must be the same as the number of atoms in the ring or that the substance must be neutral. In fact, the numbers can differ and the substance can be an ion. Thus, both the cyclopentadienyl anion and the cycloheptatrienyl cation are aromatic even though both are ions and neither contains a six-membered ring.
>
> ![[ch15-038.webp|288]]
>
> To understand why the cyclopentadienyl anion and the cycloheptatrienyl cation are aromatic, imagine starting from the related neutral hydrocarbons, 1,3-cyclopentadiene and 1,3,5-cycloheptatriene, and removing one hydrogen from the saturated CH<sub>2</sub> carbon in each. If that carbon then rehybridizes from sp<sup>3</sup> to sp<sup>2</sup>, the resultant products would be fully conjugated, with a p orbital on every carbon. There are three ways in which the hydrogen might be removed.
>
> • The hydrogen can be removed with both electrons (H**:**<sup>–</sup>) from the C–H bond, leaving a carbocation as product.
>
> • The hydrogen can be removed with one electron (H**·**) from the C–H bond, leaving a carbon radical as product.
>
> • The hydrogen can be removed with no electrons (H<sup>+</sup>) from the C–H bond, leaving a carbanion as product.
>
> All the potential products formed by removing a hydrogen from 1,3-cyclopentadiene and from 1,3,5-cycloheptatriene can be drawn with numerous resonance structures, but Hückel’s rule predicts that only the six-π-electron cyclopentadienyl anion and cycloheptatrienyl cation can be aromatic. The other products are predicted by the 4n + 2 rule to be unstable and antiaromatic (**FIGURE 15.7**).
>
> > [!figure] FIGURE 15.7
> > ![[ch15-037.webp|526]]
> > The aromatic six- π -electron cyclopentadienyl anion and the six- π -electron cycloheptatrienyl cation. The anion can be formed by removing a hydrogen ion (H+) from the CH2 group of 1,3-cyclopentadiene. The cation can be generated by removing a hydride ion (H:–) from the CH2 group of 1,3,5-cycloheptatriene.
>
> In practice, both the four-π-electron cyclopentadienyl cation and the five-π-electron cyclopentadienyl radical are highly reactive and difficult to prepare. Neither shows any sign of the stability expected for an aromatic system. The six-π-electron cyclopentadienyl anion, by contrast, is easily prepared and remarkably stable (**FIGURE 15.8**a). In fact, the anion is so stable and easily formed that 1,3-cyclopentadiene is one of the most acidic hydrocarbons known, with pK<sub>a</sub> = 16, a value comparable to that of water!
>
> In the same way, the seven-π-electron cycloheptatrienyl radical and eight-π-electron anion are reactive and difficult to prepare, while the six-π-electron cycloheptatrienyl cation is extraordinarily stable (**FIGURE 15.8**b). In fact, the cycloheptatrienyl cation was first prepared more than a century ago by reaction of 1,3,5-cycloheptatriene with Br<sub>2</sub>, although its structure was not recognized at the time.
>
> > [!figure] FIGURE 15.8
> > ![[ch15-040.webp|596]]
> > (a) The aromatic cyclopentadienyl anion, showing cyclic conjugation and six π electrons in five p orbitals, and (b) the aromatic cycloheptatrienyl cation, showing cyclic conjugation and six π electrons in seven p orbitals. Electrostatic potential maps indicate that both ions are symmetrical, with the charge equally shared among all atoms in each ring.
>
> > [!question]- Problem 15-6
> > Draw the five resonance structures of the cyclopentadienyl anion. Are all carbon–carbon bonds equivalent? How many absorption lines would you expect to see in the <sup>1</sup>H NMR and <sup>13</sup>C NMR spectra of the anion?
> >
> > > [!book]- Book answer
> > > All C – C bonds are equivalent; one resonance line in both <sup>1</sup>H and <sup>13</sup>C NMR spectra.
>
> > [!question]- Problem 15-7
> > Cyclooctatetraene readily reacts with potassium metal to form the stable cyclooctatetraene dianion, C<sub>8</sub>H<sub>8</sub><sup>2–</sup>. Why do you suppose this reaction occurs so easily? What geometry do you expect for the cyclooctatetraene dianion?
> > ![[ch15-039.webp|520]]
> >
> > > [!mine]- My solution (worked)
> > > Adding two electrons (one from each K atom) to cyclooctatetraene's 8 π electrons gives **10 π electrons = 4n + 2 (n = 2)**, so the dianion is **aromatic** – that gain in stability is why the reduction happens so easily.
> > > To be aromatic it must have continuous p-orbital overlap, so the tub-shaped neutral molecule flattens: the dianion is a **planar, regular octagon** with all eight C–C bonds equal (≈ 140 pm) and the 2− charge shared over all eight carbons.
> > > ![[mol-4e448c15dc.svg|228]]
> > > *cyclooctatetraene dianion (one resonance form; really a planar 10-π octagon)*
>
> > [!question]- Problem 15-8
> > The relative energy levels of the five π molecular orbitals of the cyclopentadienyl system are similar to those in benzene. That is, there is a single lowest-energy MO, above which the orbitals come in degenerate pairs. Draw a diagram like that in Figure 15.6, and tell which of the five orbitals are occupied in the cation, radical, and anion.
> >
> > > [!book]- Book answer
> > > ![[answers-155.webp|520]]


## 15.5 Aromatic Heterocycles: Pyridine and Pyrrole

> [!sec]- Read 15.5
> Look back once again at the definition of aromaticity in **Section 15.3**: a cyclic, conjugated molecule containing 4n + 2 π electrons. Nothing in this definition says that the atoms in the ring must be carbon. In fact, heterocyclic compounds can also be aromatic. A **heterocycle** is a cyclic compound that contains atoms of more than one element in its ring, usually carbon along with nitrogen, oxygen, or sulfur. Pyridine and pyrimidine, for example, are six-membered heterocycles with carbon and nitrogen in their rings (**FIGURE 15.9**).
>
> > [!figure] FIGURE 15.9
> > ![[ch15-042.webp|476]]
> > Pyridine and pyrimidine are nitrogen-containing aromatic heterocycles with π electron arrangements like that of benzene. Both have a lone pair of electrons on nitrogen in an sp2 orbital in the plane of the ring.
>
> Pyridine is much like benzene in its π electron structure. Each of the five sp<sup>2</sup>-hybridized carbons has a p orbital perpendicular to the plane of the ring, and each p orbital contains one π electron. The nitrogen atom is also sp<sup>2</sup>-hybridized and has one electron in a p orbital, bringing the total to six π electrons. The nitrogen lone-pair electrons (red in an electrostatic potential map) are in a sp<sup>2</sup> orbital in the plane of the ring and are not part of the aromatic π system. Pyrimidine, also shown in **FIGURE 15.9**, is a benzene analog that has two nitrogen atoms in a six-membered, unsaturated ring. Both nitrogens are sp<sup>2</sup>-hybridized, and each contributes one electron to the aromatic π system.
>
> Pyrrole (spelled with two r’s and one l) and imidazole are five-membered heterocycles, yet both have six π electrons and are aromatic. In pyrrole, each of the four sp<sup>2</sup>-hybridized carbons contributes one π electron and the sp<sup>2</sup>-hybridized nitrogen atom contributes the two from its lone pair, which occupies a p orbital (**FIGURE** **15.10**). Imidazole, also shown in **FIGURE 15.10**, is an analog of pyrrole that has two nitrogen atoms in a five-membered, unsaturated ring. Both nitrogens are sp<sup>2</sup>-hybridized, but one is in a double bond and contributes only one electron to the aromatic π system whereas the other is not in a double bond and contributes two from its lone pair.
>
> > [!figure] FIGURE 15.10
> > ![[ch15-041.webp|449]]
> > Pyrrole and imidazole are five-membered, nitrogen-containing heterocycles but have six- π -electron arrangements like that of the cyclopentadienyl anion. Both have a lone pair of electrons on nitrogen in a p orbital perpendicular to the ring.
>
> Note that nitrogen atoms have different roles depending on the structure of the molecule. The nitrogen atoms in pyridine and pyrimidine are both in double bonds and contribute only one π electron to the aromatic sextet, just as a carbon atom in benzene does. The nitrogen atom in pyrrole, however, is not in a double bond and contributes two π electrons (its lone pair) to the aromatic sextet. In imidazole, both kinds of nitrogen are present in the same molecule—a double-bonded “pyridine-like” nitrogen that contributes one π electron and a “pyrrole-like” nitrogen that contributes two.
>
> Pyrimidine and imidazole rings are particularly important in biological chemistry. Pyrimidine, for instance, is the parent ring system in cytosine, thymine, and uracil, three of the five heterocyclic amine bases found in nucleic acids. An aromatic imidazole ring is present in histidine, one of the 20 amino acids found in proteins.
>
> ![[ch15-043.webp|422]]
>
> ![[ch15-047.webp|39]]
>
> > [!worked] Worked Example 15.1: Accounting for the Aromaticity of a Heterocycle
> > Thiophene, a sulfur-containing heterocycle, undergoes typical aromatic substitution reactions rather than addition reactions. Why is thiophene aromatic?
> >
> > ![[ch15-044.webp|122]]
> >
> > **Strategy**
> >
> > Recall the requirements for aromaticity—a planar, cyclic, conjugated molecule with 4n + 2 π electrons—and see how these requirements apply to thiophene.
> >
> > **Solution**
> >
> > Thiophene is the sulfur analog of pyrrole. The sulfur atom is sp<sup>2</sup>-hybridized and has a lone pair of electrons in a p orbital perpendicular to the plane of the ring. Sulfur also has a second lone pair of electrons in the ring plane.
> >
> > ![[ch15-045.webp|256]]
> >
>
> > [!question]- Problem 15-9
> > Draw an orbital picture of furan to show how the molecule is aromatic.
> > ![[ch15-046.webp|520]]
> >
> > > [!book]- Book answer
> > > ![[answers-154.webp|520]]
>
> > [!question]- Problem 15-10
> > Thiamin, or vitamin B<sub>1</sub>, contains a positively charged five-membered nitrogen–sulfur heterocycle called a thiazolium ring. Explain why the thiazolium ring is aromatic.
> > ![[ch15-052.webp|520]]
> >
> > > [!book]- Book answer
> > > The thiazolium ring has six π electrons.
> > > ![[answers-153.webp|520]]


## 15.6 Polycyclic Aromatic Compounds

> [!sec]- Read 15.6
> The Hückel rule is strictly applicable only to monocyclic compounds, but the general concept of aromaticity can be extended to include polycyclic aromatic compounds. Naphthalene, with two benzene-like rings fused together; anthracene, with three rings; benzo[a]pyrene, with five rings; and coronene, with six rings, are all well-known aromatic hydrocarbons. Benzo[a]pyrene is particularly interesting because it is one of the cancer-causing substances found in tobacco smoke.
>
> ![[ch15-051.webp|541]]
>
> All polycyclic aromatic hydrocarbons can be represented by a number of different resonance forms. Naphthalene, for instance, has three.
>
> ![[ch15-050.webp|348]]
>
> Naphthalene and other polycyclic aromatic hydrocarbons show many of the chemical properties associated with aromaticity. Thus, measurement of its heat of hydrogenation shows an aromatic stabilization energy of approximately 250 kJ/mol (60 kcal/mol). Furthermore, naphthalene reacts slowly with electrophiles such as Br<sub>2</sub> to give substitution products rather than double-bond addition products.
>
> ![[ch15-049.webp|287]]
>
> The aromaticity of naphthalene is explained by the orbital picture in **FIGURE 15.11**. Naphthalene has a cyclic, conjugated π electron system, with p orbital overlap both along the ten-carbon periphery of the molecule and across the central bond. Because ten π electrons is a Hückel number, there is π electron delocalization and consequent aromaticity in naphthalene.
>
> > [!figure] FIGURE 15.11
> > ![[ch15-048.webp|472]]
> > An orbital picture and electrostatic potential map of naphthalene, showing that the ten π electrons are fully delocalized throughout both rings.
>
> Just as there are heterocyclic analogs of benzene, there are also many heterocyclic analogs of naphthalene. Among the most common are quinoline, isoquinoline, indole, and purine. Quinoline, isoquinoline, and purine all contain pyridine-like nitrogens that are part of a double bond and contribute one electron to the aromatic π system. Indole and purine both contain pyrrole-like nitrogens that contribute two π electrons.
>
> ![[ch15-057.webp|442]]
>
> Among the many biological molecules that contain polycyclic aromatic rings, the amino acid tryptophan contains an indole ring and the antimalarial drug quinine contains a quinoline ring. Adenine and guanine, two of the five heterocyclic amine bases found in nucleic acids, have rings based on purine.
>
> ![[ch15-056.webp|407]]
>
> > [!question]- Problem 15-11
> > Azulene, a beautiful blue hydrocarbon, is an isomer of naphthalene. Is azulene aromatic? Draw a second resonance form of azulene in addition to that shown.
> > ![[ch15-055.webp|520]]
> >
> > > [!book]- Book answer
> > > Yes, it's aromatic.
> > > ![[answers-152.webp|520]]
>
> > [!question]- Problem 15-12
> > How many electrons does each of the four nitrogen atoms in purine contribute to the aromatic π system?
> > ![[ch15-054.webp|520]]
> > ![[ch15-053.webp|520]]
> >
> > > [!book]- Book answer
> > > The three nitrogens in double bonds each contribute one; the remaining nitrogen contributes two.


## 15.7 Spectroscopy of Aromatic Compounds

> [!sec]- Read 15.7
> As we saw in the brief introduction to infrared spectroscopy (**Section 12.8**), aromatic rings show a characteristic C–H stretching absorption at 3030 cm<sup>–1</sup> and a series of peaks in the 1450 to 1600 cm<sup>–1</sup> range of the infrared spectrum. The aromatic C–H band at 3030 cm<sup>–1</sup> generally has low intensity and occurs just to the left of a typical saturated C–H band. As many as four absorptions are sometimes observed in the 1450 to 1600 cm<sup>–1</sup> region because of the complex molecular motions of the ring itself. Two bands, one at 1500 cm<sup>–1</sup> and one at 1600 cm<sup>–1</sup>, are usually the most intense. In addition, aromatic compounds show weak absorptions in the 1660 to 2000 cm<sup>–1</sup> region and strong absorptions in the 690 to 900 cm<sup>–1</sup> range due to C–H out-of-plane bending. The exact position of both sets of absorptions is diagnostic of the substitution pattern of the aromatic ring (**FIGURE 12.24** in **Section 12.8**).
>
> 690–710 cm<sup>–1</sup>
>
> 780–830 cm<sup>–1</sup> **Monosubstituted:**
>
> #### 1,2,4-Trisubstituted:
>
> 730–770 cm<sup>–1</sup>
>
> 870–900 cm<sup>–1</sup>
>
> #### o-Disubstituted:
>
> 735–770 cm<sup>–1</sup>
>
> #### 1,2,3-Trisubstituted:
>
> 670–720 cm<sup>–1</sup> 690–710 cm<sup>–1</sup> 750–790 cm<sup>–1</sup>
>
> #### m-Disubstituted:
>
> 810–850 cm<sup>–1</sup>
>
> 660–700 cm<sup>–1</sup> **1,3,5-Trisubstituted:**
>
> #### p-Disubstituted:
>
> 810–840 cm<sup>–1</sup>
>
> 830–900 cm<sup>–1</sup>
>
> The IR spectrum of toluene in **FIGURE 15.12** shows these characteristic absorptions.
>
> > [!figure] FIGURE 15.12
> > ![[ch15-059.webp|537]]
> > The infrared spectrum of toluene.
>
> ![[ch15-058.webp|178]]
>
> Aromatic rings are detectable by ultraviolet spectroscopy because they contain a conjugated π electron system. In general, aromatic compounds show a series of bands, with a fairly intense absorption near 205 nm and a less intense absorption in the 255 to 275 nm range. The presence of these bands in the ultraviolet spectrum of a molecule is a sure indication of an aromatic ring. **FIGURE 15.13** shows the ultraviolet spectrum of benzene.
>
> > [!figure] FIGURE 15.13
> > ![[ch15-062.webp|264]]
> > Ultraviolet spectrum of benzene. There are primary bands at 184 and 202 nm and secondary (fine-structure) bands at 255 nm.
>
> ![[ch15-060.webp|306]]
>
> Aromatic hydrogens are strongly deshielded by the ring and absorb between 6.5 and 8.0 δ. The spins of nonequivalent aromatic protons on substituted rings often couple with each other, giving rise to spin–spin splitting patterns that can identify the substitution of the ring.
>
> Much of the difference in chemical shift between aromatic protons (6.5–8.0 δ) and vinylic protons (4.5–6.5 δ) is due to a property of aromatic rings called **ring-current**. When an aromatic ring is oriented perpendicular to a strong magnetic field, the electrons circulate around the ring, producing a small local magnetic field. This induced field opposes the applied field in the middle of the ring but reinforces the applied field outside the ring (**FIGURE 15.14**). Aromatic protons therefore experience an effective magnetic field greater than the applied field and come into resonance at a lower applied field.
>
> > [!figure] FIGURE 15.14
> > ![[ch15-061.webp|477]]
> > The origin of aromatic ring-current. Aromatic protons are deshielded by the induced magnetic field caused by delocalized π electrons circulating around the aromatic ring.
>
> Note that the aromatic ring-current produces different effects inside and outside the ring. If a ring were large enough to have both “inside” and “outside” protons, the protons on the outside would be deshielded and absorb at a field lower than normal but those on the inside would be shielded and absorb at a field higher than normal. This prediction has been strikingly confirmed by studies on [18]annulene, an 18-π-electron cyclic conjugated polyene that contains a Hückel number of electrons (4n + 2 = 18 when n = 4). The six inside protons of [18]annulene are strongly shielded by the aromatic ring-current and absorb at –3.0 δ (that is, 3.0 ppm upfield from TMS, off the normal chart), while the 12 outside protons are strongly deshielded and absorb in the typical aromatic region at 9.3 ppm downfield from TMS.
>
> ![[ch15-066.webp|391]]
>
> The presence of a ring-current is characteristic of all Hückel aromatic molecules and is a good test of aromaticity. For example, benzene, a six-π-electron aromatic molecule, absorbs at 7.37 δ because of its ring-current, but cyclooctatetraene, an eight-π-electron nonaromatic molecule, absorbs at 5.78 δ.
>
> Hydrogens on carbon next to aromatic rings—benzylic hydrogens—also show distinctive absorptions in the NMR spectrum. Benzylic protons normally absorb downfield from other alkane protons in the region from 2.3 to 3.0
>
> ![[ch15-063.webp|24]]
>
> ![[ch15-065.webp|324]]
>
> The <sup>1</sup>H NMR spectrum of p-bromotoluene, shown in **FIGURE 15.15**, displays many of the features just discussed. The aromatic protons appear as two doublets at 7.04 and 7.37 δ, and the benzylic methyl protons absorb as a sharp singlet at 2.26 δ. Integration of the spectrum shows the expected 2 : 2 : 3 ratio of peak areas.
>
> > [!figure] FIGURE 15.15
> > ![[ch15-064.webp|544]]
> > The 1H NMR spectrum of p-bromotoluene.
>
> The carbon atoms in an aromatic ring typically absorb in the range 110 to 140 δ in the <sup>13</sup>C NMR spectrum, as indicated by the examples in **FIGURE 15.16**. These resonances are easily distinguished from those of alkane carbons but occur in the same range as alkene carbons. Thus, the presence of <sup>13</sup>C absorptions at 110 to 140 δ does not by itself establish the presence of an aromatic ring. Supporting evidence from infrared, ultraviolet, or <sup>1</sup>H NMR spectra is needed.
>
> > [!figure] FIGURE 15.16
> > ![[ch15-067.webp|483]]
> > Some 13C NMR absorptions of aromatic compounds ( δ units).
>
> ![[ch15-070.webp|56]]


## Chemistry Matters

> [!sec]- Read Chemistry Matters
> #### Aspirin, NSAIDs, and COX-2 Inhibitors
>
> Whatever the cause—whether tennis elbow, a sprained ankle, or a wrenched knee—pain and inflammation seem to go together. They are, however, different in their origin, and powerful drugs are available for treating each separately. Codeine, for example, is a powerful analgesic, or pain reliever, used in the management of debilitating pain, while cortisone and related steroids are potent anti-inflammatory agents, used for treating arthritis and other crippling inflammations. For minor pains and inflammation, both problems are often treated together by using a common over-the-counter medication called an NSAID, or nonsteroidal anti-inflammatory drug.
>
> One of the most common NSAIDs is aspirin, or acetylsalicylic acid, whose use goes back to the late 1800s. It had been known from before the time of Hippocrates in 400 BC that fevers could be lowered by chewing the bark of willow trees. The active agent in willow bark was found in 1827 to be an aromatic compound called salicin, which could be converted by reaction with water into salicyl alcohol and then oxidized to give salicylic acid. Salicylic acid turned out to be even more effective than salicin for reducing fevers and to have analgesic and anti-inflammatory action as well. Unfortunately, it also turned out to be too corrosive to the walls of the stomach for everyday use. Conversion of the phenol –OH group into an acetate ester, however, yielded acetylsalicylic acid, which proved just as potent as salicylic acid but less corrosive to the stomach.
>
> > [!figure] FIGURE 15.17
> > ![[ch15-068.webp|348]]
> > Many athletes rely on NSAIDs to help with pain and soreness. (credit: “Dillon Gee delivers a pitch” by Arturo Pardavila III/ Wikimedia Commons, CC BY 2.0)
>
> ![[ch15-069.webp|384]]
>
> Although extraordinary in its effect, aspirin is also more dangerous than commonly believed. 15 g of aspirin would be fatal to a child of 9–10 years, and 10 g would be lethal for a 6-year-old, and aspirin can cause stomach bleeding and allergic reactions in long-term users. Even more serious is a condition called Reye’s syndrome, a potentially fatal reaction to aspirin sometimes seen in children recovering from the flu. As a result of these problems, numerous other NSAIDs have been developed in the last several decades, most notably ibuprofen and naproxen. Like aspirin, both ibuprofen and naproxen are relatively simple aromatic compounds containing a side-chain carboxylic acid group. Ibuprofen, sold under the brand names Advil, Nuprin, Motrin, and others, has roughly the same potency as aspirin but is less prone to causing an upset stomach. Naproxen, sold under the names Aleve and Naprosyn, also has about the same potency as aspirin but remains active in the body six times longer.
>
> ![[ch15-072.webp|372]]
>
> Aspirin and other NSAIDs function by blocking the cyclooxygenase (COX) enzymes that carry out the body’s synthesis of prostaglandins (**Section 8.11** and **Section 27.4**). There are two forms of the enzyme: COX-1, which carries out the normal physiological production of prostaglandins, and COX-2, which mediates the body’s response to arthritis and other inflammatory conditions. Unfortunately, both COX-1 and COX-2 enzymes are blocked by aspirin, ibuprofen, and other NSAIDs, thereby shutting down not only the response to inflammation but also various protective functions, including the control mechanism for production of acid in the stomach.
>
> Medicinal chemists have therefore devised a number of drugs that act as selective inhibitors of only the COX-2 enzyme. Inflammation is thereby controlled without blocking protective functions. Originally heralded as a breakthrough in arthritis treatment, the first generation of COX-2 inhibitors, including rofecoxib, (marketed as Vioxx), celecoxib, (marketed as Celebrex), and Valdecoxib (marketed as Bextra), turned out to cause potentially serious heart problems, particularly in elderly or compromised patients. As a result, all three Cox-2 inhibitors were removed from the U.S. and other markets. Further studies, however, concluded that in proper doses the Cox-2 inhibitors were little different from other NSAIDs, and Vioxx returned to the market in 2017 for topical treatment of osteoarthritis.
>
> ![[ch15-071.webp|152]]


## Key Terms

[[15 Definitions#antiaromatic|antiaromatic]], [[15 Definitions#arene|arene]], [[15 Definitions#aromatic|aromatic]], [[15 Definitions#benzyl group|benzyl group]], [[15 Definitions#degenerate orbitals|degenerate orbitals]], [[15 Definitions#heterocycle|heterocycle]], [[15 Definitions#Hückel 4n + 2 rule|Hückel 4n + 2 rule]], [[15 Definitions#meta (m)|meta (m)]], [[15 Definitions#ortho (o)|ortho (o)]], [[15 Definitions#para (p)|para (p)]], [[15 Definitions#phenyl group|phenyl group]], [[15 Definitions#ring-current|ring-current]]


## Summary

Aromatic rings are a common part of many biological structures and are particularly important in nucleic acid chemistry and in the chemistry of several amino acids. In this chapter, we’ve seen how and why aromatic compounds are different from such apparently related compounds as cycloalkenes.

The word **aromatic** is used for historical reasons to refer to the class of compounds related structurally to benzene. Aromatic compounds are systematically named according to IUPAC rules, but many common names are also used. Disubstituted benzenes are referred to as **ortho** (1,2 disubstituted), **meta** (1,3 disubstituted), or **para** (1,4 disubstituted) derivatives. The

unit itself is referred to as a **phenyl** group, and the unit is a **benzyl** group.

Benzene is described by valence-bond theory as a resonance hybrid of two equivalent structures and is described by molecular orbital theory as a planar, cyclic, conjugated molecule with six π electrons. According to the **Hückel rule**, a molecule must have **4n** + **2 π electrons**, where n = 0, 1, 2, 3, and so on, to be aromatic. Planar, cyclic, conjugated molecules with other numbers of π electrons are **antiaromatic**.

Other substances besides benzene-like compounds are also aromatic. The cyclopentadienyl anion and the cycloheptatrienyl cation, for instance, are aromatic ions. Pyridine and pyrimidine are six-membered, nitrogen-containing, aromatic **heterocycles**. Pyrrole and imidazole are five-membered, nitrogen-containing heterocycles. Naphthalene, quinoline, indole, and many others are polycyclic aromatic compounds.

Aromatic compounds have the following characteristics:

• Aromatic compounds are cyclic, planar, and conjugated.

• Aromatic compounds are unusually stable. Benzene, for instance, has a heat of hydrogenation 150 kJ/mol less than we might expect for a cyclic triene.

• Aromatic compounds react with electrophiles to give substitution products, in which cyclic conjugation is retained, rather than addition products, in which conjugation is destroyed.

• Aromatic compounds have 4n + 2 π electrons, which are delocalized over the ring.


---
End-of-chapter problems are in [[15 Practice Questions]].


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 15})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 15, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
