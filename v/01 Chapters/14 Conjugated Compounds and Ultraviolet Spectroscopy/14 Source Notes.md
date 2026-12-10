---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 14
page: "source"
title: "14 Conjugated Compounds and Ultraviolet Spectroscopy"
pdf_pages: [473, 506]
tags: ["oc/ch14", "oc/source"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 14"]]})
```

> [!tabs]
> **Source** [[14 Simple Notes|Simple]] [[14 Mechanisms|Mechanisms]] [[14 Flashcards|Flashcards]] [[14 Practice Questions|Questions]] [[14 Exam Paper|Paper]] [[14 Definitions|Defs]] [[14 Equations|Eqns]] [[13 Source Notes|◀ 13]] [[15 Source Notes|15 ▶]]

# 14 · Conjugated Compounds and Ultraviolet Spectroscopy

> [!lede]
> The book's own text for chapter 14, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 14, strip: true})
```

> [!hero] Chapter 14 · Source Notes
> Faithful notes of *Organic Chemistry* (OpenStax, McMurry, 10th ed.), PDF pages 473–506. Figures are crops of the book pages. Text © Rice University, CC BY-NC-SA 4.0.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 14, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 14})
```

## Contents
[[#14.1 Stability of Conjugated Dienes: Molecular Orbital Theory|14.1]] · [[#14.2 Electrophilic Additions to Conjugated Dienes: Allylic Carbocations|14.2]] · [[#14.3 Kinetic versus Thermodynamic Control of Reactions|14.3]] · [[#14.4 The Diels–Alder Cycloaddition Reaction|14.4]] · [[#14.5 Characteristics of the Diels–Alder Reaction|14.5]] · [[#14.6 Diene Polymers: Natural and Synthetic Rubbers|14.6]] · [[#14.7 Ultraviolet Spectroscopy|14.7]] · [[#14.8 Interpreting Ultraviolet Spectra: The Effect of Conjugation|14.8]] · [[#14.9 Conjugation, Color, and the Chemistry of Vision|14.9]] · [[#Chemistry Matters|Chemistry Matters]] · [[#Key Terms|Key Terms]] · [[#Summary|Summary]]

> [!data] Data used in this chapter
> [[T3.1 The electromagnetic spectrum]] · [[T1.6 Physical constants]] · [[T4.6 Bond lengths and bond energies]] · [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T7.7 Properties of polymers]]

## Introduction

> [!sec]- Read the introduction
> > [!figure] FIGURE 14.1
> > ![[ch14-003.webp|720]]
> > Saffron, derived from stigmas of the saffron crocus, is the world’s most expensive spice. Its color is caused by the presence of alternating single and double bonds. (credit: modification of work “Welcome to My World! ~ Huron River Watershed” by j van cise photos/Flickr, CC BY 2.0)
>
> #### CHAPTER CONTENTS
>
> ![[ch14-001.webp|394]]
>
> ![[ch14-002.webp|135]]
>
> pigments responsible for the brilliant colors of fruits, flowers, and even animals have numerous alternating single and double bonds. β-Carotene, for instance, the orange pigment responsible for the color of carrots and an important source of vitamin A, is a conjugated polyene with 11 double bonds. Conjugated enones (alkene + ketone) are common structural features of many biologically important molecules such as progesterone, the hormone that prepares the uterus for implantation of a fertilized ovum. Cyclic conjugated molecules such as benzene are a major field of study in themselves. In this chapter, we’ll look at some of the distinctive properties of conjugated molecules and at the reasons for those properties.
>
> ![[ch14-008.webp|440]]
>
> Most of the unsaturated compounds we looked at in the chapters on **Alkenes: Structure and Reactivity** and
>
> ![[ch14-004.webp|642]]
>
> of unsaturation. If the different unsaturations are well separated in a molecule, they react independently, but if they’re close together, they may interact. In particular, compounds that have alternating single and double bonds—so-called **conjugated** compounds—have some distinctive characteristics. The conjugated diene 1,3-butadiene, for instance, has some properties quite different from those of the nonconjugated 1,4-pentadiene.
>
> ![[ch14-007.webp|328]]


## 14.1 Stability of Conjugated Dienes: Molecular Orbital Theory

> [!sec]- Read 14.1
> Conjugated dienes can be prepared by some of the methods previously discussed for preparing alkenes (**Section** **11.7**–**Section 11.11**). The base-induced elimination of HX from an allylic halide is one such reaction.
>
> ![[ch14-006.webp|368]]
>
> Simple
>
> conjugated
>
> dienes
>
> used
>
> in
>
> polymer
>
> synthesis
>
> include
>
> 1,3-butadiene,
>
> chloroprene (2-chloro-1,3-butadiene), and isoprene (2-methyl-1,3-butadiene). Isoprene has been prepared industrially by several methods, including the acid-catalyzed double dehydration of 3-methyl-1,3-butanediol.
>
> ![[ch14-005.webp|360]]
>
> One of the properties that distinguishes conjugated from nonconjugated dienes is that the central single bond is shorter than might be expected. The C2–C3 single bond in 1,3-butadiene, for instance, has a length of 147 pm, some 6 pm shorter than the C2–C3 bond in butane (153 pm).
>
> ![[ch14-014.webp|282]]
>
> Another distinctive property of conjugated dienes is their unusual stability, as evidenced by their heats of hydrogenation (**TABLE 14.1**). We saw in **Section 7.6** that monosubstituted alkenes, such as 1-butene, have
>
> near –126 kJ/mol (–30.1 kcal/mol), whereas disubstituted alkenes, such as 2-methylpropene, have
>
> ![[ch14-011.webp|67]]
>
> from these data that more highly substituted alkenes are more stable than less substituted ones. That is, more highly substituted alkenes release less heat on hydrogenation because they contain less energy to start with. A similar conclusion can be drawn for conjugated dienes.
>
> > [!figure] TABLE 14.1
> > Heats of Hydrogenation for Some Alkenes and Dienes
> > ![[ch14-013.webp|384]]
>
> Because a monosubstituted alkene has a
>
> of approximately –126 kJ/mol, we might expect that a
>
> ![[ch14-010.webp|248]]
>
> compound with two monosubstituted double bonds would have a or –252 kJ/mol. Nonconjugated dienes, such as 1,4-pentadiene ( expectation, but the conjugated diene 1,3-butadiene ( approximately 16 kJ/mol (3.8 kcal/mol) more stable than expected.
>
> ![[ch14-012.webp|346]]
>
> What accounts for the stability of conjugated dienes? According to valence bond theory (**Section 1.5** and **Section** **1.8**), their stability is due to orbital hybridization. Typical C–C single bonds, like those in alkanes, result from
>
> ![[ch14-009.webp|643]]
>
> (25% s), the electrons in sp<sup>2</sup> orbitals are closer to the nucleus and the bonds they form are somewhat shorter and stronger. Thus, the “extra” stability of a conjugated diene results in part from the greater amount of s character in the orbitals forming the C–C single bond.
>
> ![[ch14-015.webp|280]]
>
> According to molecular orbital theory (**Section 1.11**), the stability of conjugated dienes arises because of an interaction between the π orbitals of the two double bonds. To review briefly, when two p atomic orbitals combine to form a π bond, two π molecular orbitals (MOs) result. One is lower in energy than the starting p orbitals and is therefore bonding; the other is higher in energy, has a node between nuclei, and is antibonding. The two π electrons occupy the low-energy, bonding orbital, resulting in formation of a stable bond between atoms (**FIGURE 14.2**).
>
> > [!figure] FIGURE 14.2
> > ![[ch14-016.webp|473]]
> > Two p orbitals combine to form two π molecular orbitals. Both electrons occupy the low-energy, bonding orbital, leading to a net lowering of energy and formation of a stable bond. The asterisk on indicates an antibonding orbital.
>
> Now let’s combine four adjacent p atomic orbitals, as occurs in a conjugated diene. In so doing, we generate a set of four π molecular orbitals, two of which are bonding and two of which are antibonding (**FIGURE 14.3**). The four π electrons occupy the two bonding orbitals, leaving the antibonding orbitals vacant.
>
> > [!figure] FIGURE 14.3
> > ![[ch14-017.webp|473]]
> > Four π molecular orbitals in 1,3-butadiene. Note that the number of nodes between nuclei increases as the energy level of the orbital increases.
>
> The lowest-energy π molecular orbital (denoted ψ<sub>1</sub>, Greek psi) has no nodes between the nuclei and is therefore bonding. The π MO of next-lowest energy, ψ<sub>2</sub>, has one node between nuclei and is also bonding. Above ψ<sub>1</sub> and
>
> and
>
> . (The asterisks indicate antibonding orbitals.) Note that the number of nodes between nuclei increases as the energy level of the orbital increases. The
>
> orbital has two nodes between nuclei, and , the highest-energy MO, has three nodes between nuclei.
>
> Comparing the π molecular orbitals of 1,3-butadiene (two conjugated double bonds) with those of 1,4-pentadiene (two isolated double bonds) shows why the conjugated diene is more stable. In a conjugated diene, the lowest-energy π MO (ψ<sub>1</sub>) has a favorable bonding interaction between C2 and C3 that is absent in a nonconjugated diene. As a result, there is a certain amount of double-bond character to the C2–C3 single bond, making that bond both stronger and shorter than a typical single bond. Electrostatic potential maps show clearly the additional electron density in the central single bond (**FIGURE 14.4**).
>
> > [!figure] FIGURE 14.4
> > ![[ch14-018.webp|348]]
> > Electrostatic potential maps of 1,3-butadiene (conjugated) and 1,4-pentadiene (nonconjugated). Additional electron density is present in the central C−C bond of 1,3-butadiene, corresponding to partial double-bond character.
>
> In describing 1,3-butadiene, we say that the π electrons are spread out, or delocalized, over the entire π framework, rather than localized between two specific nuclei. Delocalization allows the bonding electrons to be closer to more nuclei, thus leading to lower energy and greater stability.
>
> > [!question]- Problem 14-1
> > Allene, H<sub>2</sub>C C CH<sub>2</sub>, has a heat of hydrogenation of –298 kJ/mol (–71.3 kcal/mol). Rank a conjugated diene, a nonconjugated diene, and an allene in order of stability.
> >
> > > [!book]- Book answer
> > > Expected ΔH°<sub>hydrog</sub> for allene is −252 kJ/mol. Allene is less stable than a nonconjugated diene, which is less stable than a conjugated diene.


## 14.2 Electrophilic Additions to Conjugated Dienes: Allylic Carbocations

> [!sec]- Read 14.2
> One of the most striking differences between conjugated dienes and typical alkenes is their behavior in electrophilic addition reactions. To review briefly, the addition of an electrophile to a carbon–carbon double bond is a general reaction of alkenes (**Section 7.7**). Markovnikov regiochemistry is observed because the more stable carbocation is formed as an intermediate. Thus, addition of HCl to 2-methylpropene yields 2-chloro-2-methylpropane rather than 1-chloro-2-methylpropane, and addition of 2 equivalents of HCl to the nonconjugated diene 1,4-pentadiene yields 2,4-dichloropentane.
>
> ![[ch14-021.webp|365]]
>
> Conjugated dienes also undergo electrophilic addition reactions readily, but mixtures of products are invariably obtained. Addition of HBr to 1,3-butadiene, for instance, yields a mixture of two products (not counting cis–trans isomers). 3-Bromo-1-butene is the typical Markovnikov product of **1,2-addition** to a double bond, but 1-bromo-2-butene seems unusual. The double bond in this product has moved to a position between carbons 2 and 3, and HBr has added to carbons 1 and 4, a result described as **1,4-addition**.
>
> ![[ch14-020.webp|422]]
>
> Many other electrophiles besides HBr add to conjugated dienes, and mixtures of products are usually formed. For example, Br<sub>2</sub> adds to 1,3-butadiene to give a mixture of 3,4-dibromo-1-butene and 1,4-dibromo-2-butene.
>
> ![[ch14-019.webp|410]]
>
> How can we account for the formation of 1,4-addition products? The answer is that allylic carbocations are involved as intermediates (recall that the word allylic means “next to a double bond”). When 1,3-butadiene reacts with an electrophile such as H<sup>+</sup>, two carbocation intermediates are possible—a primary nonallylic carbocation and a secondary allylic cation. Because an allylic cation is stabilized by resonance between two forms (**Section 11.5**), it is more stable and forms faster than a nonallylic carbocation.
>
> ![[ch14-022.webp|492]]
>
> When the allylic cation reacts with Br<sup>–</sup> to complete the electrophilic addition, the reaction can occur either at C1 or at C3 because both carbons share the positive charge (**FIGURE 14.5**). Thus, a mixture of 1,2- and 1,4-addition products results. You might recall that a similar product mixture was seen for NBS bromination of alkenes in **Section 10.3**, a reaction that proceeds through an allylic radical.
>
> > [!figure] FIGURE 14.5
> > ![[ch14-023.webp|467]]
> > An electrostatic potential map of the allylic carbocation produced by protonation of 1,3-butadiene shows that the positive charge is shared by carbons 1 and 3. Reaction of Br– with the more positive carbon (C3) predominantly yields the 1,2-addition product.
>
> ![[ch14-024.webp|39]]
>
> > [!worked] Worked Example 14.1: Predicting the Product of an Electrophilic Addition Reaction of a Conjugated Diene
> > Give
> >
> > the
> >
> > structures
> >
> > of the
> >
> > likely
> >
> > products
> >
> > from
> >
> > reaction
> >
> > of 1
> >
> > equivalent
> >
> > of HCl
> >
> > with 2-methyl-1,3-cyclohexadiene. Show both 1,2 and 1,4 adducts.
> >
> > **Strategy**
> >
> > Electrophilic addition of HCl to a conjugated diene involves the formation of allylic carbocation intermediate. Thus, the first step is to protonate the two ends of the diene and draw the resonance forms of the two allylic carbocations that result. Then, allow each resonance form to react with Cl<sup>–</sup>, generating a maximum of four possible products.
> >
> > In the present instance, protonation of the C1–C2 double bond gives a carbocation that can react further to give the 1,2 adduct 3-chloro-3-methylcyclohexene and the 1,4 adduct 3-chloro-1-methylcyclohexene. Protonation of the C3–C4 double bond gives a symmetrical carbocation, whose two resonance forms are equivalent. Thus, the 1,2 adduct and the 1,4 adduct have the same structure: 6-chloro-1-methylcyclohexene. Of the two possible modes of protonation, the first is more likely because it yields a more stable, tertiary allylic cation rather than a less-stable, secondary allylic cation.
> >
> > **Solution**
> >
> > ![[ch14-027.webp|562]]
> >
>
> > [!question]- Problem 14-2
> > Give the structures of both 1,2 and 1,4 adducts resulting from reaction of 1 equivalent of HCl with 1,3-pentadiene.
> >
> > > [!book]- Book answer
> > > 1-Chloro-2-pentene, 3-chloro-1-pentene, 4-chloro-2-pentene
>
> > [!question]- Problem 14-3
> > Look at the possible carbocation intermediates produced during addition of HCl to 1,3-pentadiene (Problem 14-2), and predict which 1,2 adduct predominates. Which 1,4 adduct predominates?
> >
> > > [!book]- Book answer
> > > 4-Chloro-2-pentene predominates in both.
>
> > [!question]- Problem 14-4
> > Give the structures of both 1,2 and 1,4 adducts resulting from reaction of 1 equivalent of HBr with the following compound:
> > ![[ch14-026.webp|520]]
> > ![[ch14-025.webp|520]]
> >
> > > [!book]- Book answer
> > > 1,2 Addition: 6-bromo-1,6-dimethylcyclohexene 1,4 Addition: 3-bromo-1,2-dimethylcyclohexene


## 14.3 Kinetic versus Thermodynamic Control of Reactions

> [!sec]- Read 14.3
> Electrophilic addition to a conjugated diene at or below room temperature normally leads to a mixture of products in which the 1,2 adduct predominates over the 1,4 adduct. When the same reaction is carried out at higher temperatures, however, the product ratio often changes and the 1,4 adduct predominates. For example, addition of HBr to 1,3-butadiene at 0 °C yields a 71 : 29 mixture of 1,2 and 1,4 adducts, but the same reaction carried out at 40 °C yields a 15 : 85 mixture. Furthermore, when the product mixture formed at 0 °C is heated to 40 °C in the presence of HBr, the ratio of adducts slowly changes from 71 : 29 to 15 : 85. Why?
>
> To understand the effect of temperature on product distribution, let’s briefly review what we said in **Section 6.7** about rates and equilibria. Imagine a reaction that can give either or both of two products, **B** and **C**.
>
> ![[ch14-031.webp|163]]
>
> Let’s assume that **B** forms faster than **C** (in other words, other words,
>
> ). An energy diagram for the two processes might look like that shown in **FIGURE**
>
> #### 14.6.
>
> > [!figure] FIGURE 14.6
> > ![[ch14-028.webp|492]]
> > An energy diagram for two competing reactions in which the less stable product B forms faster than the more stable product C .
>
> Let’s first carry out the reaction at a lower temperature so that both processes are irreversible and no equilibrium is reached. Because **B** forms faster than **C**, **B** is the major product. It doesn’t matter that **C** is more stable than **B**, because the two are not in equilibrium. The product of an irreversible reaction depends only on relative rates, not on stability. Such reactions are said to be under **kinetic control**.
>
> ![[ch14-029.webp|257]]
>
> Now let’s carry out the same reaction at some higher temperature so that both processes are readily reversible and an equilibrium is reached. Because **C** is more stable than **B**, **C** is the major product obtained. It doesn’t matter that **C** forms more slowly than **B**, because the two are in equilibrium. The product of a readily reversible reaction depends only on stability, not on relative rates. Such reactions are said to be under equilibrium control, or **thermodynamic control**.
>
> ![[ch14-030.webp|267]]
>
> We can now explain the effect of temperature on the electrophilic addition reactions of conjugated dienes. At low temperature (0 °C), HBr adds to 1,3-butadiene under kinetic control to give a 71 : 29 mixture of products, with the more rapidly formed 1,2 adduct predominating. Because these low-temperature conditions don’t allow the reaction to reach equilibrium, the product that forms faster predominates. At higher temperature (40 °C), however, the reaction occurs under thermodynamic control to give a 15 : 85 mixture of products, with the more stable 1,4 adduct predominating. The higher temperature allows the addition process to become reversible, so an equilibrium mixture of products results. **FIGURE 14.7** shows this situation in an energy diagram.
>
> > [!figure] FIGURE 14.7
> > ![[ch14-033.webp|460]]
> > Energy diagram for the electrophilic addition of HBr to 1,3-butadiene. The 1,2 adduct is the kinetic product because it forms faster, but the 1,4 adduct is the thermodynamic product because it is more stable.
>
> The electrophilic addition of HBr to 1,3-butadiene is a good example of how a change in experimental conditions can change the product of a reaction. The concept of thermodynamic control versus kinetic control is a useful one that we can sometimes take advantage of in the laboratory.
>
> > [!question]- Problem 14-5
> > The 1,2 adduct and the 1,4 adduct formed by reaction of HBr with 1,3-butadiene are in equilibrium at 40 °C. Propose a mechanism by which the interconversion of products takes place.
> >
> > > [!book]- Book answer
> > > Interconversion occurs by S<sub>N</sub>1 dissociation to a common intermediate cation.
>
> > [!question]- Problem 14-6
> > Why do you suppose 1,4 adducts of 1,3-butadiene are generally more stable than 1,2 adducts?
> > ![[ch14-032.webp|520]]
> >
> > > [!book]- Book answer
> > > The double bond is more highly substituted.


## 14.4 The Diels–Alder Cycloaddition Reaction

> [!sec]- Read 14.4
> Perhaps the most striking difference between conjugated and nonconjugated dienes is that conjugated dienes undergo an addition reaction with alkenes to yield substituted cyclohexene products. For example, 1,3-butadiene and 3-buten-2-one give 3-cyclohexenyl methyl ketone.
>
> This process, named the **Diels–Alder cycloaddition reaction** after its discoverers, is extremely useful in the laboratory because it forms two carbon–carbon bonds in a single step and is one of the few general methods available for making cyclic molecules. (As the name implies, a cycloaddition reaction is one in which two reactants add together to give a cyclic product.) The 1950 Nobel Prize in Chemistry was awarded to Otto Diels and Kurt Alder in recognition of the importance of their discovery.
>
> The mechanism of Diels–Alder cycloaddition is different from that of other reactions we’ve studied because it is neither polar nor radical. Rather, the Diels–Alder reaction is a pericyclic process. Pericyclic reactions, which we’ll discuss in more detail in Chapter 30, take place in a single step by a cyclic redistribution of bonding electrons. The two reactants simply join together through a cyclic transition state in which the two new C–C bonds form at the same time.
>
> We can picture a Diels–Alder addition as occurring by head-on (σ) overlap of the two alkene p orbitals with the two p orbitals on carbons 1 and 4 of the diene (**FIGURE 14.8**). This is, of course, a cyclic orientation of the reactants.
>
> > [!figure] FIGURE 14.8
> > ![[ch14-036.webp|653]]
> > Mechanism of the Diels–Alder cycloaddition reaction. The reaction occurs in a single step through a cyclic transition state in which the two new C−C bonds form simultaneously.
>
> In the Diels–Alder transition state, the two alkene carbons and carbons 1 and 4 of the diene rehybridize from sp<sup>2</sup> to sp<sup>3</sup> to form two new single bonds, while carbons 2 and 3 of the diene remain sp<sup>2</sup>-hybridized to form the new double bond in the cyclohexene product. We’ll study this mechanism in more detail in **Section 30.5** but will concentrate for the present on learning about the characteristics and uses of the Diels–Alder reaction.


## 14.5 Characteristics of the Diels–Alder Reaction

> [!sec]- Read 14.5
> ![[ch14-034.webp|113]]
>
> The Diels–Alder cycloaddition reaction occurs most rapidly if the alkene component, called the **dienophile** (“diene lover”), has an electron-withdrawing substituent group. Thus, ethylene itself reacts sluggishly, but propenal, ethyl propenoate, maleic anhydride, benzoquinone, propenenitrile, and similar compounds are highly reactive. Note also that alkynes, such as methyl propynoate, can act as Diels–Alder dienophiles.
>
> ![[ch14-035.webp|498]]
>
> In all cases, the double or triple bond of the dienophile is adjacent to the positively polarized carbon of an electron-withdrawing substituent. As a result, the double-bond carbons in these substances are substantially less electron-rich than the carbons in ethylene, as indicated by the electrostatic potential maps in **FIGURE 14.9**.
>
> > [!figure] FIGURE 14.9
> > ![[ch14-039.webp|476]]
> > Electrostatic potential maps of ethylene, propenal, and propenenitrile show that electron-withdrawing groups make the double-bond carbons less electron-rich .
>
> One of the most useful features of the Diels–Alder reaction is that it is **stereospecific**, meaning that a single product stereoisomer is formed. Furthermore, the stereochemistry of the dienophile is retained. If we carry out cycloaddition with methyl cis-2-butenoate, only the cis-substituted cyclohexene product is formed. With methyl trans-2-butenoate, only the trans-substituted cyclohexene product is formed.
>
> ![[ch14-038.webp|360]]
>
> Another stereochemical feature of the Diels–Alder reaction is that the diene and dienophile partners orient so that the endo product, rather than the alternative exo product, is formed. The words endo and exo are used to indicate relative stereochemistry when referring to bicyclic structures like substituted norbornanes (**Section** **4.9**). A substituent on one bridge is said to be **endo** if it is syn (cis) to the larger of the other two bridges and is said to be **exo** if it is anti (trans) to the larger of the other two.
>
> ![[ch14-037.webp|538]]
>
> Endo products result from Diels–Alder reactions because the amount of orbital overlap between diene and dienophile is greater when the reactants lie directly on top of one another, so that the electron-withdrawing substituent on the dienophile is underneath the diene double bonds. In the reaction of 1,3-cyclopentadiene with maleic anhydride, for instance, the following result is obtained:
>
> ![[ch14-040.webp|506]]
>
> ![[ch14-044.webp|39]]
>
> > [!worked] Worked Example 14.2: Predicting the Product of a Diels–Alder Reaction
> > Predict the product of the following Diels–Alder reaction:
> >
> > ![[ch14-041.webp|205]]
> >
> > **Strategy**
> >
> > Draw the diene so that the ends of its two double bonds are near the dienophile double bond. Then form two single bonds between the partners, convert the three double bonds into single bonds, and convert the former single bond of the diene into a double bond. Because the dienophile double bond is cis to begin with, the two attached hydrogens must remain cis in the product.
> >
> > **Solution**
> >
> > ![[ch14-042.webp|351]]
> >
>
> > [!question]- Problem 14-7
> > Predict the product of the following Diels–Alder reaction:
> > ![[ch14-043.webp|520]]
> > ![[ch14-045.webp|520]]
> >
> > > [!book]- Book answer
> > > ![[answers-150.webp|520]]
>
> Just as the dienophile component has certain constraints that affect its reactivity, so too does the conjugated diene component. The diene must adopt what is called an **s-cis conformation**, meaning “cis-like” about the single bond, to undergo a Diels–Alder reaction. Only in the s-cis conformation are carbons 1 and 4 of the diene close enough to react through a cyclic transition state.
>
> ![[ch14-049.webp|280]]
>
> In the alternative s-trans conformation, the ends of the diene partner are too far apart to overlap with the dienophile p orbitals.
>
> ![[ch14-048.webp|349]]
>
> Two examples of dienes that can’t adopt an s-cis conformation, and thus don’t undergo Diels–Alder reactions, are shown in **FIGURE 14.10**. In the bicyclic diene, the double bonds are rigidly fixed in an s-trans arrangement by geometric constraints of the rings. In (2Z,4Z)-2,4-hexadiene, steric strain between the two methyl groups prevents the molecule from adopting s-cis geometry.
>
> > [!figure] FIGURE 14.10
> > ![[ch14-047.webp|427]]
> > Two dienes that can’t achieve an s-cis conformation and thus can’t undergo Diels–Alder reactions.
>
> In contrast to these unreactive dienes that can’t achieve an s-cis conformation, other dienes are fixed only in the correct s-cis geometry and are therefore highly reactive in Diels–Alder cycloaddition. 1,3-Cyclopentadiene, for example, is so reactive that it reacts with itself. At room temperature, 1,3-cyclopentadiene dimerizes. One molecule acts as diene and a second molecule acts as dienophile in a self-Diels–Alder reaction.
>
> ![[ch14-046.webp|306]]
>
> Biological Diels–Alder reactions are also known but are uncommon. One example occurs in the biosynthesis of the cholesterol-lowering drug lovastatin (trade name Mevacor) isolated from the fungus Aspergillus terreus. The key step is the intramolecular Diels–Alder reaction of a triene, in which the diene and dienophile components are within the same molecule.
>
> ![[ch14-059.webp|571]]
>
> > [!question]- Problem 14-8
> > Which of the following alkenes would you expect to be good Diels–Alder dienophiles?
> > **(a)**
> > **(b)**
> > **(c)**
> > **(d)**
> > **(e)**
> > ![[ch14-058.webp|520]]
> > ![[ch14-057.webp|520]]
> > ![[ch14-056.webp|520]]
> > ![[ch14-055.webp|520]]
> > ![[ch14-054.webp|520]]
> >
> > > [!book]- Book answer
> > > Good dienophiles: **(a)**, **(d)**
>
> > [!question]- Problem 14-9
> > Which of the following dienes have an s-cis conformation, and which have an s-trans conformation? Of the s-trans dienes, which can readily rotate to s-cis?
> > **(a)**
> > **(b)**
> > **(c)**
> > ![[ch14-053.webp|520]]
> > ![[ch14-052.webp|520]]
> > ![[ch14-051.webp|520]]
> >
> > > [!book]- Book answer
> > > Compound **(a)** is s-cis. Compound **(c)** can rotate to s-cis.
>
> > [!question]- Problem 14-10
> > Predict the product of the following Diels–Alder reaction:
> > ![[ch14-050.webp|520]]
> >
> > > [!book]- Book answer
> > > ![[answers-149.webp|520]]


## 14.6 Diene Polymers: Natural and Synthetic Rubbers

> [!sec]- Read 14.6
> Conjugated dienes can be polymerized just as simple alkenes can (**Section 8.10**). Diene polymers are structurally more complex than simple alkene polymers, however, because double bonds occur every four carbon atoms along the chain, leading to the possibility of cis–trans isomers. The initiator (In) for the reaction can be either a radical, as occurs in ethylene polymerization, or an acid. Note that the polymerization is a 1,4 addition of the growing chain to a conjugated diene monomer.
>
> ![[ch14-062.webp|398]]
>
> Rubber is a naturally occurring diene polymer of isoprene (2-methyl-1,3-butadiene) and is produced by more than 400 different plants. The major source is the so-called rubber tree, Hevea brasiliensis, from which the crude material, called latex, is harvested as it drips from a slice made through the bark. The double bonds of rubber have Z stereochemistry, but gutta-percha, the E isomer of rubber, also occurs naturally. Harder and more brittle than rubber, gutta-percha has a variety of applications, including use in dental endodontics and as the covering on some golf balls.
>
> ![[ch14-061.webp|398]]
>
> A number of different synthetic rubbers are produced commercially by diene polymerization. Both cis- and trans-polyisoprene can be made, and the synthetic rubber thus produced is similar to the natural material. Chloroprene (2-chloro-1,3-butadiene) is polymerized to yield neoprene, an excellent, although expensive, synthetic rubber with good weather resistance. Neoprene is used in the production of industrial hoses and gloves, among other things.
>
> ![[ch14-060.webp|398]]
>
> Both natural and synthetic rubbers are too soft and tacky to be useful until they are hardened by heating with elemental sulfur, a process called vulcanization. Vulcanization cross-links the rubber chains by forming carbon–sulfur bonds between them, thereby hardening and stiffening the polymer. The exact degree of hardening can be varied, yielding material soft enough for automobile tires or hard enough for bowling balls (ebonite).
>
> The unusual ability of rubber to stretch and then contract to its original shape is due to the irregular structure of the polymer chains caused by the double bonds. These double bonds introduce bends and kinks into the polymer chains, thereby preventing neighboring chains from nestling together. When stretched, the randomly coiled chains straighten out and orient along the direction of the pull but are kept from sliding over one another by the cross-links. When the tension is released, the polymer reverts to its original random state.
>
> > [!question]- Problem 14-11
> > Draw a segment of the polymer that might be prepared from 2-phenyl-1,3-butadiene.
> >
> > > [!book]- Book answer
> > > ![[answers-148.webp|520]]
>
> > [!question]- Problem 14-12
> > Show the mechanism of the acid-catalyzed polymerization of 1,3-butadiene.
> >
> > > [!book]- Book answer
> > > ![[answers-147.webp|520]]


## 14.7 Ultraviolet Spectroscopy

> [!sec]- Read 14.7
> As we’ve seen, mass spectrometry, infrared spectroscopy, and nuclear magnetic resonance spectroscopy are techniques of structure determination applicable to all organic molecules. In addition to these three generally useful methods, there is a fourth—**ultraviolet (UV) spectroscopy**—that is applicable only to conjugated compounds. UV is less commonly used than the other three spectroscopic techniques because of the specialized information it gives, so we’ll only discuss it briefly.
>
> **Mass spectrometry**
>
> Molecular size and formula **IR spectroscopy** Functional groups present **NMR spectroscopy** Carbon–hydrogen framework
>
> #### UV spectroscopy
>
> **Conjugated π electron systems**
>
> The ultraviolet region of the electromagnetic spectrum extends from the short-wavelength end of the visible region (4 × 10<sup>–7</sup> m) to the long-wavelength end of the X-ray region (10<sup>–8</sup> m), but the narrow range from 2 × 10<sup>–7</sup> m to 4 × 10<sup>–7</sup> m is the part of greatest interest to organic chemists. Absorptions in this region are usually measured in nanometers (nm), where 1 nm = 10<sup>–9</sup> m. Thus, the ultraviolet range of interest is from 200 to 400 nm (**FIGURE 14.11**).
>
> > [!figure] FIGURE 14.11
> > ![[ch14-063.webp|535]]
> > The ultraviolet (UV) and neighboring regions of the electromagnetic spectrum.
>
> We saw in **Section 12.5** that when an organic molecule is irradiated with electromagnetic energy, the radiation either passes through the sample or is absorbed, depending on its energy. With IR irradiation, the energy absorbed corresponds to the amount needed to increase molecular vibrations. With UV radiation, the energy absorbed corresponds to the amount needed to promote an electron from a lower-energy orbital to a higher-energy one in a conjugated molecule. The conjugated diene 1,3-butadiene, for instance, has four π molecular orbitals, as shown previously in **FIGURE 14.3**. The two lower-energy, bonding MOs are occupied in the ground state, and the two higher-energy, antibonding MOs are unoccupied.
>
> On irradiation with ultraviolet light (hυ), 1,3-butadiene absorbs energy and a π electron is promoted from the **highest occupied molecular orbital (HOMO)** to the **lowest unoccupied molecular orbital (LUMO)**. Because the electron is promoted from a bonding π molecular orbital to an antibonding π* molecular orbital, we call this a π → π* excitation (read as “pi to pi star”). The energy gap between the HOMO and the LUMO of 1,3-butadiene is such that UV light of 217 nm wavelength is required to effect the π → π* electronic transition (**FIGURE 14.12**).
>
> > [!figure] FIGURE 14.12
> > ![[ch14-064.webp|430]]
> > Ultraviolet excitation of 1,3-butadiene results in the promotion of an electron from ψ2, the highest occupied molecular orbital (HOMO), to ψ3*, the lowest unoccupied molecular orbital (LUMO).
>
> An ultraviolet spectrum is recorded by irradiating a sample with UV light of continuously changing wavelength. When the wavelength corresponds to the energy level required to excite an electron to a higher level, energy is absorbed. This absorption is detected and displayed on a chart that plots wavelength versus absorbance (A), defined as
>
> ![[ch14-066.webp|72]]
>
> where I<sub>0</sub> is the intensity of the incident light and I is the intensity of the light transmitted through the sample.
>
> Note that UV spectra differ from IR spectra in how they are presented. For historical reasons, IR spectra are usually displayed so that the baseline corresponding to zero absorption runs across the top of the chart and a valley indicates an absorption, whereas UV spectra are displayed with the baseline at the bottom of the chart so that a peak indicates an absorption (**FIGURE 14.13**).
>
> > [!figure] FIGURE 14.13
> > ![[ch14-065.webp|506]]
> > The ultraviolet spectrum of 1,3-butadiene, λmax = 217 nm.
>
> The amount of UV light absorbed is expressed as the sample’s **molar absorptivity ( ϵ )**, defined by the equation
>
> ![[ch14-067.webp|60]]
>
> where
>
> ![[ch14-068.webp|172]]
>
> Molar absorptivity is a physical constant, characteristic of the particular substance being observed and thus characteristic of the particular π electron system in the molecule. Typical values for conjugated dienes are in the range ε = 10,000 to 25,000. The units for molar absorptivity, L/(mol **·** cm), are usually dropped.
>
> A particularly important use of this equation comes from rearranging it to the form c = A/(ε · l), which lets us measure the concentration of a sample in solution when A, ε, and l are known. As an example, β-carotene, the pigment responsible for the orange color of carrots, has ε = 138,000 L/(mol · cm). If a sample of β-carotene is placed in a cell with a pathlength of 1.0 cm and the UV absorbance reads 0.37, then the concentration of
>
> ![[ch14-070.webp|166]]
>
> ![[ch14-069.webp|214]]
>
> Unlike IR and NMR spectra, which show many absorptions for a given molecule, UV spectra are usually quite simple—often only a single peak. The peak is usually broad, and we identify its position by noting the wavelength at the top of the peak—λ<sub>max</sub>, read as “lambda max.”
>
> > [!question]- Problem 14-13
> > Calculate the energy range of electromagnetic radiation in the UV region of the spectrum from 200 to 400 nm (see **Section 12.5**). How does this value compare with the values calculated previously for IR and NMR spectroscopy?
> >
> > > [!book]- Book answer
> > > 300–600 kJ/mol; UV energy is greater than IR or NMR energy.
>
> > [!question]- Problem 14-14
> > If pure vitamin A has λ<sub>max</sub> = 325 (ε = 50,100), what is the vitamin A concentration in a sample whose absorbance at 325 nm is A = 0.735 in a cell with a pathlength of 1.00 cm? **TABLE 14.2 Ultraviolet Absorptions of Some Conjugated Molecules**
> > ![[ch14-071.webp|520]]
> >
> > > [!book]- Book answer
> > > 1.46 × 10<sup>−5</sup> M


## 14.8 Interpreting Ultraviolet Spectra: The Effect of Conjugation

> [!sec]- Read 14.8
> The wavelength necessary to effect the π → π* transition in a conjugated molecule depends on the energy gap between HOMO and LUMO, which in turn depends on the nature of the conjugated system. Thus, by measuring the UV spectrum of an unknown, we can derive structural information about the nature of any conjugated π electron system present in a molecule.
>
> One of the most important factors affecting the wavelength of UV absorption by a molecule is the extent of conjugation. Molecular orbital calculations show that the energy difference between HOMO and LUMO decreases as the extent of conjugation increases. Thus, 1,3-butadiene absorbs at λ<sub>max</sub> = 217 nm, 1,3,5-hexatriene absorbs at λ<sub>max</sub> = 258 nm, and 1,3,5,7-octatetraene absorbs at λ<sub>max</sub> = 290 nm. (Remember: longer wavelength means lower energy.)
>
> Other kinds of conjugated systems, such as conjugated enones and aromatic rings, also have characteristic UV absorptions that are useful in structure determination. The UV absorption maxima of some representative conjugated molecules are given in **TABLE 14.2**.
>
> > [!figure] TABLE 14.2
> > Ultraviolet Absorptions of Some Conjugated Molecules
> > ![[ch14-075.webp|45]]
>
> ![[ch14-082.webp|116]]
>
> ![[ch14-072.webp|78]]
>
> ![[ch14-074.webp|93]]
>
> ![[ch14-073.webp|58]]
>
> > [!question]- Problem 14-15
> > Which of the following compounds would you expect to show ultraviolet absorptions in the 200 to 400 nm range?
> > **(a)**
> > **(b)**
> > **(c)**
> > **(d)**
> > **(e)**
> > ![[ch14-081.webp|520]]
> > ![[ch14-080.webp|520]]
> > ![[ch14-079.webp|520]]
> > ![[ch14-078.webp|520]]
> > ![[ch14-077.webp|520]]
> > **(f)**
> > ![[ch14-076.webp|520]]
> >
> > > [!book]- Book answer
> > > All except **(a)** have UV absorptions.


## 14.9 Conjugation, Color, and the Chemistry of Vision

> [!sec]- Read 14.9
> Why are some organic compounds colored while others are not? β-Carotene, the pigment in carrots, is yellow-orange, for instance, while cholesterol is colorless. The answer involves both the chemical structures of colored molecules and the way we perceive light.
>
> The visible region of the electromagnetic spectrum is adjacent to the ultraviolet region, extending from approximately 400 to 800 nm. Colored compounds have such elaborate systems of conjugation that their “UV” absorptions extend into the visible region. β-Carotene, for instance, has 11 double bonds in conjugation, and its absorption occurs at λ<sub>max</sub> = 455 nm (**FIGURE 14.14**).
>
> > [!figure] FIGURE 14.14
> > ![[ch14-084.webp|465]]
> > Ultraviolet spectrum of β -carotene, a conjugated molecule with 11 double bonds. The absorption occurs in the visible region.
>
> “White” light from the sun or from a lamp consists of all wavelengths in the visible region. When white light strikes β-carotene, the wavelengths from 400 to 500 nm (blue) are absorbed while all other wavelengths are transmitted and can reach our eyes. We therefore see the white light with the blue removed, which we perceive as a yellow-orange color for β-carotene.
>
> Conjugation is crucial not only for the colors we see in organic molecules but also for the light-sensitive molecules on which our visual system is based. The key substance for vision is dietary β-carotene, which is converted to vitamin A by enzymes in the liver, oxidized to an aldehyde called 11-trans-retinal, and then isomerized by a change in geometry of the C11–C12 double bond to produce 11-cis-retinal.
>
> ![[ch14-083.webp|495]]
>
> There are two main types of light-sensitive receptor cells in the retina of the human eye: rod cells and cone cells. The 3 million or so rod cells are primarily responsible for seeing dim light and shades of gray, whereas the 100 million cone cells are responsible for seeing bright light and colors. In the rod cells of the eye, 11-cis-retinal is converted into rhodopsin, a light-sensitive substance formed from the protein opsin and 11-cis-retinal. When light strikes the rod cells, isomerization of the C11–C12 double bond occurs and trans-rhodopsin, called metarhodopsin II, is produced. In the absence of light, this cis–trans isomerization takes approximately 1100 years, but in the presence of light, it occurs within 2 × 10<sup>–13</sup> seconds! Isomerization of rhodopsin is accompanied by a change in molecular geometry, which in turn causes a nerve impulse to be sent through the optic nerve to the brain, where it is perceived as vision.
>
> ![[ch14-085.webp|576]]
>
> Metarhodopsin II is then recycled back into rhodopsin by a multistep sequence involving cleavage to all-trans-retinal and cis–trans isomerization back to 11-cis-retinal.
>
> ![[ch14-088.webp|56]]


## Chemistry Matters

> [!sec]- Read Chemistry Matters
> #### Photolithography
>
> Fifty years ago, someone interested in owning a computer would have paid approximately $150,000 for 16 megabytes of random-access memory that would have occupied a volume the size of a small desk. Today, anyone can buy 60 times as much computer memory for $10 and fit the small chip into their shirt pocket. The difference between then and now is due to improvements in photolithography, the process by which integrated-circuit chips are made.
>
> Photolithography begins by coating a layer of SiO<sub>2</sub> onto a silicon wafer and further coating with a thin (0.5–1.0
>
> ![[ch14-089.webp|643]]
>
> that will become a circuit, and the wafer is irradiated with UV light. The nonmasked sections of the polymer undergo a chemical change when irradiated, which makes them more soluble than the masked, unirradiated sections. On washing the irradiated chip with solvent, solubilized polymer is selectively removed from the irradiated areas, exposing the SiO<sub>2</sub> underneath. This SiO<sub>2</sub> is then chemically etched away by reaction with hydrofluoric acid, leaving behind a pattern of polymer-coated SiO<sub>2</sub>. Further washing removes the remaining polymer, leaving a positive image of the mask in the form of exposed ridges of SiO<sub>2</sub> (**FIGURE 14.16**). Additional cycles of coating, masking, and etching then produce the completed chips.
>
> > [!figure] FIGURE 14.15
> > ![[ch14-086.webp|348]]
> > Manufacturing the ultrathin circuitry on this computer chip depends on the organic chemical reactions of special polymers. (credit: “Integrated circuit on microchip” by Jon Sullivan/Wikimedia Commons, Public Domain)
>
> > [!figure] FIGURE 14.16
> > ![[ch14-087.webp|490]]
> > Outline of the photolithography process for producing integrated circuit chips.
>
> The
>
> polymer
>
> resist
>
> currently
>
> used
>
> in chip
>
> manufacturing
>
> is based
>
> on
>
> the
>
> two-component diazoquinone–novolac system. Novolac resin is a soft, relatively low-molecular-weight polymer made from methylphenol and formaldehyde, while the diazoquinone is a bicyclic (two-ring) molecule containing a diazo group =N=N) adjacent to a ketone carbonyl (C=O). The diazoquinone–novolac mix is relatively insoluble when fresh, but on exposure to ultraviolet light and water vapor, the diazoquinone component undergoes reaction to yield N<sub>2</sub> and a carboxylic acid, which can be washed away with dilute base. Novolac–diazoquinone technology is capable of producing features as small as 0.5 μm (5 × 10<sup>–7</sup> m), but further improvements in miniaturization are still being developed.
>
> ![[ch14-090.webp|351]]


## Key Terms

[[14 Definitions#1,2-addition|1,2-addition]], [[14 Definitions#1,4-addition|1,4-addition]], [[14 Definitions#conjugated|conjugated]], [[14 Definitions#Diels–Alder cycloaddition reaction|Diels–Alder cycloaddition reaction]], [[14 Definitions#dienophile|dienophile]], [[14 Definitions#endo|endo]], [[14 Definitions#exo|exo]], [[14 Definitions#highest occupied molecular orbital (HOMO)|highest occupied molecular orbital (HOMO)]], [[14 Definitions#kinetic control|kinetic control]], [[14 Definitions#lowest unoccupied molecular orbital (LUMO)|lowest unoccupied molecular orbital (LUMO)]], [[14 Definitions#molar absorptivity ( ε )|molar absorptivity ( ε )]], [[14 Definitions#s-cis conformation|s-cis conformation]], [[14 Definitions#stereospecific|stereospecific]], [[14 Definitions#thermodynamic control|thermodynamic control]], [[14 Definitions#ultraviolet (UV) spectroscopy|ultraviolet (UV) spectroscopy]]


## Summary

The unsaturated compounds we’ve looked at previously have had only one double bond, but many compounds have numerous sites of unsaturation, which gives them some distinctive properties. Many such compounds are common in nature, including pigments and hormones.

A **conjugated** diene or other compound is one that contains alternating double and single bonds. One characteristic of conjugated dienes is that they are more stable than their nonconjugated counterparts. This stability can be explained by a molecular orbital description in which four p atomic orbitals combine to form four π molecular orbitals. Only the two bonding orbitals are occupied; the two antibonding orbitals are unoccupied. A π bonding interaction in the lowest-energy MO introduces some partial double-bond character between carbons 2 and 3, thereby strengthening the C2–C3 bond and stabilizing the molecule.

Conjugated dienes undergo several reactions not observed for nonconjugated dienes. One is the 1,4-addition of electrophiles. When a conjugated diene is treated with an electrophile such as HCl, **1,2-** and **1,4-addition** products are formed. Both result from the same resonance-stabilized allylic carbocation intermediate and are produced in varying amounts depending on the reaction conditions. The 1,2 adduct is usually formed faster and is said to be the product of **kinetic control**. The 1,4 adduct is usually more stable and is said to be the product of **thermodynamic control**.

Another reaction unique to conjugated dienes is **Diels–Alder cycloaddition**. Conjugated dienes react with electron-poor alkenes (**dienophiles**) in a single step through a cyclic transition state to yield a cyclohexene product. The reaction is stereospecific, meaning that only a single product stereoisomer is formed, and can occur only if the diene is able to adopt an s-cis conformation. **Ultraviolet (UV) spectroscopy** is a method of structure determination applicable specifically to conjugated π-electron systems. When a conjugated molecule is irradiated with ultraviolet light, energy absorption occurs and a π electron is promoted from the **highest occupied molecular orbital (HOMO)** to the **lowest unoccupied** **molecular orbital (LUMO)**. For 1,3-butadiene, radiation of λ<sub>max</sub> = 217 nm is required. The greater the extent of conjugation, the less the energy needed and the longer the wavelength of radiation required.


## Summary of Reactions

> [!sec]- Show the summary of reactions
> 1. Electrophilic addition reactions (**Section 14.2** and **Section 14.3**)
>
> ![[ch14-094.webp|310]]
>
> 2. Diels–Alder cycloaddition reaction (**Section 14.4** and **Section 14.5**)
>
> ![[ch14-093.webp|307]]


---
End-of-chapter problems are in [[14 Practice Questions]].


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 14})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 14, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
