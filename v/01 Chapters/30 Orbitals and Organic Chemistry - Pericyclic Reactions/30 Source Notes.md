---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 30
page: "source"
title: "30 Orbitals and Organic Chemistry: Pericyclic Reactions"
pdf_pages: [1119, 1144]
tags: ["oc/ch30", "oc/source"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 30"]]})
```

> [!tabs]
> **Source** [[30 Simple Notes|Simple]] [[30 Mechanisms|Mechanisms]] [[30 Flashcards|Flashcards]] [[30 Practice Questions|Questions]] [[30 Exam Paper|Paper]] [[30 Definitions|Defs]] [[30 Equations|Eqns]] [[29 Source Notes|◀ 29]] [[31 Source Notes|31 ▶]]

# 30 · Orbitals and Organic Chemistry: Pericyclic Reactions

> [!lede]
> The book's own text for chapter 30, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 30, strip: true})
```

> [!hero] Chapter 30 · Source Notes
> Faithful notes of *Organic Chemistry* (OpenStax, McMurry, 10th ed.), PDF pages 1119–1144. Figures are crops of the book pages. Text © Rice University, CC BY-NC-SA 4.0.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 30, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 30})
```

## Contents
[[#30.1 Molecular Orbitals of Conjugated Pi Systems|30.1]] · [[#30.2 Electrocyclic Reactions|30.2]] · [[#30.3 Stereochemistry of Thermal Electrocyclic Reactions|30.3]] · [[#30.4 Photochemical Electrocyclic Reactions|30.4]] · [[#30.5 Cycloaddition Reactions|30.5]] · [[#30.6 Stereochemistry of Cycloadditions|30.6]] · [[#30.7 Sigmatropic Rearrangements|30.7]] · [[#30.8 Some Examples of Sigmatropic Rearrangements|30.8]] · [[#30.9 A Summary of Rules for Pericyclic Reactions|30.9]] · [[#Chemistry Matters|Chemistry Matters]] · [[#Key Terms|Key Terms]] · [[#Summary|Summary]]

> [!data] Data used in this chapter
> [[T1.6 Physical constants]] · [[T3.1 The electromagnetic spectrum]] · [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T4.6 Bond lengths and bond energies]] · [[T2.1 Atomic masses, sizes and abundances]]

## Introduction

> [!sec]- Read the introduction
> > [!figure] FIGURE 30.1
> > ![[ch30-003.webp|720]]
> > It may look easy, but these sunbathers are working hard to carry out a pericyclic reaction. (credit: modification of work “Tanning” by Meraj Chhaya/Flickr, CC BY 2.0).
>
> #### CHAPTER CONTENTS
>
> ![[ch30-001.webp|319]]
>
> ![[ch30-002.webp|135]]
>
> century, but our understanding of pericyclic reactions has emerged more recently. Prior to the mid-1960s, in fact, they were even occasionally referred to as “no-mechanism reactions.” They occur largely in the laboratory rather than in biological processes, but a knowledge of them is necessary, both for completeness in studying organic chemistry and in understanding biological pathways where they do occur.
>
> Most organic reactions take place by polar mechanisms, in which a nucleophile donates two electrons to an electrophile in forming a new bond. Other reactions take place by radical mechanisms, in which each of two reactants donates one electron in forming a new bond. Both kinds of reactions occur frequently in the laboratory and in living organisms. Less common, however, is the third major class of organic reactions—pericyclic reactions. A **pericyclic reaction** is one that occurs by a concerted process through a cyclic transition state. A concerted reaction is one in which all bonding changes occur simultaneously; no intermediates are involved. Rather than try to expand this definition now, we’ll begin by briefly reviewing some of the ideas of molecular orbital theory introduced in the chapters on **Structure and Bonding** and **Conjugated Compounds and Ultraviolet Spectroscopy** and then looking individually at the three main classes of pericyclic reactions: electrocyclic reactions, cycloadditions, and sigmatropic rearrangements.


## 30.1 Molecular Orbitals of Conjugated Pi Systems

> [!sec]- Read 30.1
> A conjugated polyene, as we saw in **Section 14.1**, is one with alternating double and single bonds. According to molecular orbital (MO) theory, the p orbitals on the sp<sup>2</sup>-hybridized carbons of a conjugated polyene interact to form a set of π molecular orbitals whose energies depend on the number of nodes they have between nuclei. Molecular orbitals with fewer nodes are lower in energy than isolated p atomic orbitals and are bonding MOs; molecular orbitals with more nodes are higher in energy than isolated p orbitals and are antibonding MOs. Pi molecular orbitals of ethylene and 1,3-butadiene are shown in **FIGURE 30.2**.
>
> > [!figure] FIGURE 30.2
> > ![[ch30-004.webp|635]]
> > Pi molecular orbitals of (a) ethylene and (b) 1,3-butadiene.
>
> A similar sort of molecular orbital description can be derived for any conjugated π electron system. 1,3,5-Hexatriene, for example, has three double bonds and six π MOs, as shown in **FIGURE 30.3**. In the ground state, only the three bonding orbitals, ψ<sub>1</sub>, ψ<sub>2</sub>, and ψ<sub>3</sub>, are filled. On irradiation with ultraviolet light, however, an electron is promoted from the highest-energy filled orbital (ψ<sub>3</sub>) to the lowest-energy unfilled orbital (ψ<sub>4</sub>*) to give an excited state (**Section 14.7**), in which ψ<sub>3</sub> and ψ<sub>4</sub>* are each half-filled. (An asterisk denotes an antibonding orbital.)
>
> What do molecular orbitals and their nodes have to do with pericyclic reactions? The answer is, everything. According to a series of rules formulated in the mid-1960s by R. B. Woodward and Roald Hoffmann at Harvard University, a pericyclic reaction can take place only if the symmetries of the reactant MOs are the same as the symmetries of the product MOs. In other words, the lobes of reactant MOs must be of the correct algebraic sign for bonding to occur in the transition state leading to product.
>
> If the symmetries of reactant and product orbitals match up, or correlate, the reaction is said to be **symmetry-** **allowed**. If the symmetries of reactant and product orbitals don’t correlate, the reaction is **symmetry-** **disallowed**. Symmetry-allowed reactions often occur under relatively mild conditions, but symmetry-disallowed reactions can’t occur by concerted paths. They either take place by nonconcerted, higher-energy pathways, or they don’t take place at all.
>
> > [!figure] FIGURE 30.3
> > ![[ch30-005.webp|656]]
> > The six π molecular orbitals of 1,3,5-hexatriene. In the ground state, the three bonding MOs, ψ1, ψ2, and ψ3, are filled. In the excited state, ψ3 and ψ4* are both half-filled.
>
> The Woodward–Hoffmann rules for pericyclic reactions require an analysis of all reactant and product molecular orbitals, but Kenichi Fukui at Kyoto Imperial University in Japan introduced a simplified version. Hoffman and Fukui shared a Nobel Prize for their work, and Woodward would have joined them (for his second Nobel Prize) had he not passed away before the award was made. According to Fukui’s simplified version, we need to consider only two molecular orbitals, called the **frontier orbitals**. These frontier orbitals are the **highest occupied molecular orbital (HOMO)** and the **lowest unoccupied molecular orbital (LUMO)**. In ground-state 1,3,5-hexatriene, for example, ψ<sub>3</sub> is the HOMO and ψ<sub>4</sub>* is the LUMO (**FIGURE 30.3**). In excited-state 1,3,5-hexatriene, however, ψ<sub>4</sub>* is the HOMO and ψ<sub>5</sub>* is the LUMO.
>
> > [!question]- Problem 30-1
> > Look at Figure 30.2, and tell which molecular orbital is the HOMO and which is the LUMO for both ground and excited states of ethylene and 1,3-butadiene.
> >
> > > [!book]- Book answer
> > > Ethylene: ψ<sub>1</sub> is the HOMO and ψ<sub>2</sub>* is the LUMO in the ground state; ψ<sub>2</sub>* is the HOMO and there is no LUMO in the excited state. 1,3-Butadiene: ψ<sub>2</sub> is the HOMO and ψ<sub>3</sub>* is the LUMO in the ground state;
> > > ![[answers-294.webp|520]]


## 30.2 Electrocyclic Reactions

> [!sec]- Read 30.2
> The best way to understand how orbital symmetry affects pericyclic reactions is to look at some examples. Let’s look first at a group of polyene rearrangements called electrocyclic reactions. An **electrocyclic reaction** is a pericyclic process that involves the cyclization of a conjugated acyclic polyene. One π bond is broken, the other π bonds change position, a new σ bond is formed, and a cyclic compound results. For example, a conjugated triene can be converted into a cyclohexadiene, and a conjugated diene can be converted into a cyclobutene.
>
> ![[ch30-007.webp|236]]
>
> Pericyclic reactions are reversible, and the position of the equilibrium depends on the specific case. In general, the triene
>
> cyclohexadiene equilibrium favors the cyclic product, whereas the diene
>
> cyclobutene equilibrium favors the less strained open-chain product.
>
> The
>
> most
>
> striking
>
> feature
>
> of electrocyclic
>
> reactions
>
> is their
>
> stereochemistry.
>
> For
>
> example, (2E,4Z,6E)-2,4,6-octatriene yields only cis-5,6-dimethyl-1,3-cyclohexadiene when heated,
>
> and (2E,4Z,6Z)-2,4,6-octatriene yields only trans-5,6-dimethyl-1,3-cyclohexadiene. Remarkably, however, the stereochemical results change completely when the reactions are carried out under what are called photochemical, rather than thermal, conditions. Irradiation of (2E,4Z,6E)-2,4,6-octatriene with ultraviolet light (denoted hν) yields trans-5,6-dimethyl-1,3-cyclohexadiene (**FIGURE 30.4**).
>
> > [!figure] FIGURE 30.4
> > ![[ch30-006.webp|271]]
> > Electrocyclic interconversions of 2,4,6-octatriene isomers and 5,6-dimethyl-1,3-cyclohexadiene isomers.
>
> A similar result is obtained for the thermal electrocyclic ring-opening of 3,4-dimethylcyclobutene. The trans isomer yields only (2E,4E)-2,4-hexadiene when heated, and the cis isomer yields only (2E,4Z)-2,4-hexadiene. On UV irradiation, however, the results are opposite. Cyclization of the 2E,4E isomer under photochemical conditions yields cis product (**FIGURE 30.5**).
>
> > [!figure] FIGURE 30.5
> > ![[ch30-011.webp|275]]
> > Electrocyclic interconversions of 2,4-hexadiene isomers and 3,4-dimethylcyclobutene isomers.
>
> To account for these results, we need to look at the two outermost lobes of the polyene MOs—the lobes that interact when cyclization occurs. There are two possibilities: lobes of like sign can be either on the same side of the molecule or on opposite sides.
>
> ![[ch30-010.webp|383]]
>
> For a bond to form, the outermost π lobes must rotate so that favorable bonding interaction is achieved—a positive lobe with a positive lobe or a negative lobe with a negative lobe. If two lobes of like sign are on the same side of the molecule, the two orbitals must rotate in opposite directions—one clockwise and one counterclockwise. This kind of motion is referred to as **disrotatory**.
>
> ![[ch30-009.webp|394]]
>
> Conversely, if lobes of like sign are on opposite sides of the molecule, both orbitals must rotate in the same direction, either both clockwise or both counterclockwise. This kind of motion is called **conrotatory**.
>
> ![[ch30-008.webp|391]]


## 30.3 Stereochemistry of Thermal Electrocyclic Reactions

> [!sec]- Read 30.3
> How can we predict whether conrotatory or disrotatory motion will occur in a given case? According to frontier orbital theory, the stereochemistry of an electrocyclic reaction is determined by the symmetry of the polyene HOMO. The electrons in the HOMO are the highest-energy, most loosely held electrons and are therefore most easily moved during reaction. For thermal reactions, the ground-state electron configuration is used to identify the HOMO; for **photochemical reactions**, the excited-state electron configuration is used.
>
> Let’s look again at the thermal ring-closure of conjugated trienes. According to **FIGURE 30.3**, the HOMO of a conjugated triene in its ground state has lobes of like sign on the same side of the molecule, a symmetry that predicts disrotatory ring-closure. This disrotatory cyclization is precisely what is observed in the thermal cyclization of 2,4,6-octatriene. The 2E,4Z,6E isomer yields cis product; the 2E,4Z,6Z isomer yields trans product (**FIGURE 30.6**).
>
> > [!figure] FIGURE 30.6
> > ![[ch30-013.webp|473]]
> > Thermal cyclizations of 2,4,6-octatrienes occur by disrotatory ring-closures.
>
> In the same way, the ground-state HOMO of conjugated dienes (**FIGURE 30.2**) has a symmetry that predicts conrotatory ring-closure. In practice, however, the conjugated diene reaction can be observed only in the reverse direction (cyclobutene
>
> diene) because of the position of the equilibrium. We therefore find that the 3,4-dimethylcyclobutene ring opens in a conrotatory fashion. cis-3,4-Dimethylcyclobutene yields (2E,4Z)-2,4-hexadiene, and trans-3,4-dimethylcyclobutene yields (2E,4E)-2,4-hexadiene by conrotatory opening (**FIGURE 30.7**).
>
> > [!figure] FIGURE 30.7
> > ![[ch30-012.webp|461]]
> > Thermal ring-openings of cis- and trans-dimethylcyclobutene occur by conrotatory paths.
>
> Note that a conjugated diene and a conjugated triene react with opposite stereochemistry. The diene opens and closes by a conrotatory path, whereas the triene opens and closes by a disrotatory path. This is due to the different symmetries of the diene and triene HOMOs.
>
> ![[ch30-015.webp|376]]
>
> It turns out that there is an alternating relationship between the number of electron pairs (double bonds) undergoing bond reorganization and the stereochemistry of ring-opening or -closure. Polyenes with an even number of electron pairs undergo thermal electrocyclic reactions in a conrotatory sense, whereas polyenes with an odd number of electron pairs undergo the same reactions in a disrotatory sense.
>
> > [!question]- Problem 30-2
> > Draw the products you would expect from conrotatory and disrotatory cyclizations of (2Z,4Z,6Z)-2,4,6-octatriene. Which of the two paths would you expect the thermal reaction to follow?
> >
> > > [!book]- Book answer
> > > Disrotatory: cis-5,6-dimethyl-1,3-cyclohexadiene; conrotatory: trans-5,6-dimethyl-1,3-cyclohexadiene. Disrotatory closure occurs.
>
> > [!question]- Problem 30-3
> > trans-3,4-Dimethylcyclobutene can open by two conrotatory paths to give either (2E,4E)-2,4-hexadiene or (2Z,4Z)-2,4-hexadiene. Explain why both products are symmetry-allowed, and then account for the fact that only the 2E,4E isomer is obtained in practice.
> > ![[ch30-014.webp|520]]
> >
> > > [!book]- Book answer
> > > The more stable of two allowed products is formed.


## 30.4 Photochemical Electrocyclic Reactions

> [!sec]- Read 30.4
> We noted previously that photochemical electrocyclic reactions take a different stereochemical course than their thermal counterparts, and we can now explain this difference. Ultraviolet irradiation of a polyene causes an excitation of one electron from the ground-state HOMO to the ground-state LUMO, thus changing their symmetries. But because electronic excitation changes the symmetries of HOMO and LUMO, it also changes the reaction stereochemistry. (2E,4E)-2,4-Hexadiene, for instance, undergoes photochemical cyclization by a disrotatory path, whereas the thermal reaction is conrotatory. Similarly, (2E,4Z,6E)-2,4,6-octatriene undergoes photochemical cyclization by a conrotatory path, whereas the thermal reaction is disrotatory (**FIGURE 30.8**).
>
> *FIGURE 30.8 Photochemical cyclizations of conjugated dienes and trienes. The two processes occur with different stereochemistry because of their different orbital symmetries.*
>
> Thermal and photochemical electrocyclic reactions always take place with opposite stereochemistry because the symmetries of the frontier orbitals are always different. **TABLE 30.1** gives some simple rules that make it possible to predict the stereochemistry of electrocyclic reactions.
>
> > [!figure] TABLE 30.1
> > Stereochemical Rules for Electrocyclic Reactions
> > ![[ch30-016.webp|449]]
>
> > [!question]- Problem 30-4
> > What product would you expect to obtain from the photochemical cyclization of (2E,4Z,6E)-2,4,6-octatriene? Of (2E,4Z,6Z)-2,4,6-octatriene?
> > ![[ch30-018.webp|520]]
> > ![[ch30-017.webp|520]]
> >
> > > [!book]- Book answer
> > > trans-5,6-Dimethyl-1,3-cyclohexadiene; cis-5,6-dimethyl-1,3-cyclohexadiene


## 30.5 Cycloaddition Reactions

> [!sec]- Read 30.5
> A **cycloaddition reaction** is one in which two unsaturated molecules add to one another to yield a cyclic product. As with electrocyclic reactions, cycloadditions are governed by the orbital symmetry of the reactants. Symmetry-allowed processes often take place readily, but symmetry-disallowed processes take place with difficulty, if at all, and then only by nonconcerted pathways. Let’s look at two examples to see how they differ.
>
> As we saw in **Section 14.4**, the Diels–Alder cycloaddition reaction is a pericyclic process that takes place between a diene (four π electrons) and a dienophile (two π electrons) to yield a cyclohexene product. Many thousands of Diels–Alder reactions are known. They often take place easily at room temperature or slightly above, and they are stereospecific with respect to substituents. For example, room-temperature reaction between 1,3-butadiene and diethyl maleate (cis) exclusively yields the cis-disubstituted cyclohexene product. A similar reaction between 1,3-butadiene and diethyl fumarate (trans) exclusively yields the trans-disubstituted product.
>
> In contrast to the [4 + 2]-π-electron Diels–Alder reaction, the [2 + 2]-π-electron cycloaddition between two alkenes does not occur thermally. The [2 + 2] cycloaddition takes place only on irradiation, yielding cyclobutane products. For a successful cycloaddition, the terminal π lobes of the two reactants must have the correct symmetry for bonding to occur. This can happen in either of two ways, called suprafacial and antarafacial. **Suprafacial** cycloadditions take place when a bonding interaction occurs between lobes on the same face of one reactant and lobes on the same face of the other reactant. **Antarafacial** cycloadditions take place when a bonding interaction occurs between lobes on the same face of one reactant and lobes on opposite faces of the other reactant (**FIGURE 30.9**).
>
> > [!figure] FIGURE 30.9
> > ![[ch30-019.webp|479]]
> > (a) Suprafacial cycloaddition occurs when there is bonding between lobes on the same face of one reactant and lobes on the same face of the other reactant. (b) Antarafacial cycloaddition occurs when there is bonding between lobes on the same face of one reactant and lobes on opposite faces of the other, which requires a twist in one π system.
>
> Note that both suprafacial and antarafacial cycloadditions are symmetry-allowed. Geometric constraints often make antarafacial reactions difficult, however, because there must be a twisting of the π orbital system in one of the reactants. Thus, suprafacial cycloadditions are much more common for small π systems.


## 30.6 Stereochemistry of Cycloadditions

> [!sec]- Read 30.6
> How can we predict whether a given cycloaddition reaction will occur with suprafacial or with antarafacial geometry? According to frontier orbital theory, a cycloaddition reaction takes place when a bonding interaction occurs between the HOMO of one reactant and the LUMO of the other. An intuitive explanation of this rule is to imagine that one reactant donates electrons to the other. As with electrocyclic reactions, it’s the electrons in the HOMO of the first reactant that are least tightly held and most likely to be donated. Of course when the second reactant accepts those electrons, they must go into a vacant, unoccupied orbital—the LUMO.
>
> For a [4 + 2] cycloaddition (Diels–Alder reaction), let’s arbitrarily select the diene LUMO and the alkene HOMO. The symmetries of the two ground-state orbitals are such that bonding of the terminal lobes can occur with suprafacial geometry (**FIGURE 30.10**), so the Diels–Alder reaction takes place readily under thermal conditions. Note that, as with electrocyclic reactions, we need be concerned only with the terminal lobes. For purposes of prediction, interactions among the interior lobes need not be considered.
>
> > [!figure] FIGURE 30.10
> > ![[ch30-021.webp|494]]
> > Interaction of diene LUMO and alkene HOMO in a suprafacial [4 + 2] cycloaddition reaction (Diels–Alder reaction).
>
> In contrast with the thermal [4 + 2] Diels–Alder reaction, the [2 + 2] cycloaddition of two alkenes to yield a cyclobutane can only occur photochemically. The explanation for this follows from orbital-symmetry arguments. Looking at the ground-state HOMO of one alkene and the LUMO of the second alkene, it’s apparent that a thermal [2 + 2] cycloaddition must take place by an antarafacial pathway (**FIGURE 30.11**a). Geometric constraints make the antarafacial transition state difficult, however, and so concerted thermal [2 + 2] cycloadditions are not observed.
>
> In contrast with the thermal process, photochemical [2 + 2] cycloadditions are observed. Irradiation of an alkene with UV light excites an electron from ψ<sub>1</sub>, the ground-state HOMO, to ψ<sub>2</sub>*, which becomes the excited-state HOMO. Interaction between the excited-state HOMO of one alkene and the LUMO of the second alkene allows a photochemical [2 + 2] cycloaddition reaction to occur by a suprafacial pathway (**FIGURE 30.11**b).
>
> > [!figure] FIGURE 30.11
> > ![[ch30-020.webp|477]]
> > (a) Interaction of a ground-state HOMO and a ground-state LUMO in a potential [2 + 2] cycloaddition does not occur thermally because the antarafacial geometry is too strained. (b) Interaction of an excited-state HOMO and a ground-state LUMO in a photochemical [2 + 2] cycloaddition reaction is less strained, however, and occurs with suprafacial geometry.
>
> The photochemical [2 + 2] cycloaddition reaction occurs smoothly, particularly with α,β-unsaturated carbonyl compounds, and represents one of the best methods known for synthesizing cyclobutane rings. For example:
>
> ![[ch30-024.webp|317]]
>
> Thermal and photochemical cycloaddition reactions always take place with opposite stereochemistry. As with electrocyclic reactions, we can categorize cycloadditions according to the total number of electron pairs (double bonds) involved in the rearrangement. Thus, a thermal [4 + 2] Diels–Alder reaction between a diene and a dienophile involves an odd number (three) of electron pairs and takes place by a suprafacial pathway. A thermal [2 + 2] reaction between two alkenes involves an even number (two) of electron pairs and must take place by an antarafacial pathway. For photochemical cyclizations, these selectivities are reversed. These general rules are given in **TABLE 30.2**.
>
> > [!figure] TABLE 30.2
> > Stereochemical Rules for Cycloaddition Reactions
> > ![[ch30-022.webp|449]]
>
> > [!question]- Problem 30-5
> > What stereochemistry would you expect for the product of the Diels–Alder reaction between (2E,4E)-2,4-hexadiene and ethylene? What stereochemistry would you expect if (2E,4Z)-2,4-hexadiene were used instead?
> >
> > > [!book]- Book answer
> > > cis-3,6-Dimethylcyclohexene; trans-3,6-dimethylcyclohexene
>
> > [!question]- Problem 30-6
> > 1,3-Cyclopentadiene reacts with cycloheptatrienone to give the product shown. Tell what kind of reaction is involved, and explain the observed result. Is the reaction suprafacial or antarafacial?
> > ![[ch30-023.webp|520]]
> >
> > > [!book]- Book answer
> > > A [6 + 4] suprafacial cycloaddition


## 30.7 Sigmatropic Rearrangements

> [!sec]- Read 30.7
> A **sigmatropic rearrangement**, the third general kind of pericyclic reaction, is a process in which a σ-bonded substituent atom or group migrates across a π electron system from one position to another. A σ bond is broken in the reactant, the π bonds move, and a new σ bond is formed in the product. The σ-bonded group can be either at the end or in the middle of the π system, as the following [1,5] and [3,3] rearrangements illustrate:
>
> ![[ch30-026.webp|498]]
>
> The notations [1,5] and [3,3] describe the kind of rearrangement that is occurring. The numbers refer to the two groups connected by the σ bond in the reactant and designate the positions in those groups to which migration occurs. For example, in the [1,5] sigmatropic rearrangement of a 1,3-diene, the two groups connected by the
>
> ![[ch30-025.webp|643]]
>
> possibility) and to position 5 of the pentadienyl group. In the [3,3] rearrangement of an allylic vinylic ether, the two groups connected by the σ bond are an allylic group and the vinylic ether. Migration occurs to position 3 of the allylic group and also to position 3 of the vinylic ether.
>
> Like electrocyclic reactions and cycloadditions, sigmatropic rearrangements are controlled by orbital symmetries. There are two possible modes of reaction: migration of a group across the same face of the π system is suprafacial, and migration of a group from one face of the π system to the other face is antarafacial (**FIGURE**
>
> #### 30.12).
>
> > [!figure] FIGURE 30.12
> > ![[ch30-030.webp|359]]
> > Suprafacial and antarafacial sigmatropic rearrangements.
>
> Both suprafacial and antarafacial sigmatropic rearrangements are symmetry-allowed, but suprafacial rearrangements are often easier for geometric reasons. The rules for sigmatropic rearrangements are identical to those for cycloaddition reactions (**TABLE 30.3**).
>
> > [!figure] TABLE 30.3
> > Stereochemical Rules for Sigmatropic Rearrangements
> > ![[ch30-027.webp|449]]
>
> > [!question]- Problem 30-7
> > Classify the following sigmatropic reaction by order [x,y], and tell whether it will proceed with suprafacial or antarafacial stereochemistry:
> > ![[ch30-029.webp|520]]
> > ![[ch30-028.webp|520]]
> >
> > > [!book]- Book answer
> > > An antarafacial [1,7] sigmatropic rearrangement


## 30.8 Some Examples of Sigmatropic Rearrangements

> [!sec]- Read 30.8
> Because a [1,5] sigmatropic rearrangement involves three electron pairs (two π bonds and one σ bond), the orbital-symmetry rules in **TABLE 30.3** predict a suprafacial reaction. In fact, the [1,5] suprafacial shift of a hydrogen atom across two double bonds of a π system is a commonly observed sigmatropic rearrangements. For example, 5-methyl-1,3-cyclopentadiene rapidly rearranges at room temperature to yield a mixture of 1-methyl-, 2-methyl-, and 5-methyl-isomers.
>
> As another example, heating 5,5,5-trideuterio-(3Z)-1,3-pentadiene causes scrambling of deuterium between positions 1 and 5.
>
> ![[ch30-033.webp|240]]
>
> Both these [1,5] hydrogen shifts occur by a symmetry-allowed suprafacial pathway, as illustrated in **FIGURE** **30.13**. In contrast with these thermal [1,5] sigmatropic hydrogen shifts, however, thermal [1,3] hydrogen shifts are unknown. If they were to occur, they would have to proceed by a strained antarafacial reaction pathway.
>
> > [!figure] FIGURE 30.13
> > ![[ch30-032.webp|494]]
> > An orbital view of a suprafacial [1,5] hydrogen shift.
>
> Two other important sigmatropic reactions are the **Claisen rearrangement** of either an allyl aryl ether (
>
> ) or an allyl vinyl (
>
> ) ether, and the **Cope rearrangement** of a 1,5 hexadiene to an isomeric 1,5-diene. These two rearrangements, along with the Diels–Alder reaction, are among the most generally useful pericyclic reactions for organic synthesis. Thousands of examples of all three are known.
>
> ![[ch30-031.webp|382]]
>
> Like the Diels–Alder reaction discussed in **Section 14.4** and **Section 14.5**, the Claisen rearrangement takes place in a single step through a pericyclic mechanism in which a reorganization of bonding electrons occurs in a six-membered, cyclic transition state. The 6-allyl-2,4-cyclohexadienone intermediate then isomerizes to o-allylphenol (**FIGURE 30.14**).
>
> > [!figure] FIGURE 30.14
> > ![[ch30-036.webp|508]]
> > Mechanism of Claisen rearrangement. C─O bond-breaking and C─C bond-making occur simultaneously.
>
> Evidence for this mechanism comes from the observation that the rearrangement takes place with transposition of the allyl group. That is, allyl phenyl ether containing a <sup>14</sup>C label on the allyl ether carbon atom yields o-allylphenol in which the label is on the terminal vinylic carbon (green in **FIGURE 30.14**).
>
> > [!question]- Problem 30-8
> > Draw a curved-arrow mechanism for the Cope arrangement just shown.
> > ![[ch30-035.webp|520]]
> > ![[ch30-034.webp|520]]
> >
> > > [!book]- Book answer
> > > ![[answers-296.webp|520]]
>
> The Cope rearrangement that converts a 1,5-diene to an isomeric 1,5-diene is somewhat limited but a modification called the **Oxy Cope Rearrangement** is wider in scope. As shown in the following example, a 1-5 diene with an –OH next to the double bond can be converted into an oxy-anion by reaction with a strong base such as potassium hydride (KH). A Cope rearrangement then occurs, and reaction with aqueous acid gives an enol that tautomerizes to an aldehyde.
>
> Although biological examples of pericyclic reactions are relatively rare, a much-studied example occurs in bacteria during biosynthesis of the essential amino acid phenylalanine. Phenylalanine arises from the precursor chorismate through a Claisen rearrangement to prephenate, followed by decarboxylation to phenylpyruvate and reductive amination (**FIGURE 30.16**). You might note that the reductive amination of phenylpyruvate is the exact reverse of the transamination process shown in **FIGURE 29.17**, by which amino acids are deaminated. In addition, the reductive amination of ketones is a standard method for preparing amines in the laboratory, as we saw in **Section 24.6**.
>
> > [!figure] FIGURE 30.15
> > ![[ch30-039.webp|511]]
> > Suprafacial [3,3] (a) Cope and (b) Claisen rearrangements.
>
> > [!figure] FIGURE 30.16
> > ![[ch30-038.webp|569]]
> > Pathway for the bacterial biosynthesis of phenylalanine from chorismate, involving a Claisen rearrangement.
>
> > [!question]- Problem 30-9
> > Propose a mechanism to account for the fact that heating 1-deuterioindene scrambles the isotope label to all three positions on the five-membered ring.
> > ![[ch30-037.webp|520]]
> >
> > > [!book]- Book answer
> > > A series of [1,5] hydrogen shifts occur.
>
> > [!question]- Problem 30-10
> > What product would you expect from Claisen rearrangement of 2-butenyl phenyl ether?
> > ![[ch30-042.webp|520]]
> >
> > > [!book]- Book answer
> > > o-(1-Methylallyl)phenol
>
> > [!question]- Problem 30-11
> > When a 2,6-disubstituted allyl phenyl ether is heated in an attempted Claisen rearrangement, migration occurs to give the p-allyl product as the result of two sequential pericyclic reactions. Explain.
> > ![[ch30-041.webp|520]]
> > The Electrons Circle Around (**TECA**) **T**hermal reactions with an **E**ven number of electron pairs are **C**onrotatory or **A**ntarafacial. **TABLE 30.4 Stereochemical Rules for Pericyclic Reactions**
> > ![[ch30-040.webp|520]]
> >
> > > [!book]- Book answer
> > > Claisen rearrangement is followed by a Cope rearrangement.


## 30.9 A Summary of Rules for Pericyclic Reactions

> [!sec]- Read 30.9
> How can you keep straight all the rules about pericyclic reactions? The summary in **TABLE 30.1**, **TABLE** **30.2**, and **TABLE 30.3** can be distilled into a mnemonic phrase that provides an easy way to predict the stereochemical outcome of any pericyclic reaction:
>
> A change either from thermal to photochemical or from an even to an odd number of electron pairs changes the outcome from conrotatory/antarafacial to disrotatory/suprafacial. A change from both thermal and even to photochemical and odd causes no change because two negatives make a positive.
>
> These selection rules are summarized in **TABLE 30.4**; knowing them gives you the ability to predict the stereochemistry of literally thousands of pericyclic reactions.
>
> > [!question]- Problem 30-12
> > Predict the stereochemistry of the following pericyclic reactions:
> > **(a)** The thermal cyclization of a conjugated tetraene
> > **(b)** The photochemical cyclization of a conjugated tetraene
> > **(c)** A photochemical [4 + 4] cycloaddition
> > **(d)** A thermal [2 + 6] cycloaddition
> > **(e)** A photochemical [3,5] sigmatropic rearrangement
> > ![[ch30-045.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)** Conrotatory **(b)** Disrotatory **(c)** Suprafacial **(d)** Antarafacial **(e)** Suprafacial


## Chemistry Matters

> [!sec]- Read Chemistry Matters
> #### Vitamin D, the Sunshine Vitamin
>
> Vitamin D, discovered in 1918, is a general name for two related compounds, **cholecalciferol** (vitamin D<sub>3</sub>) and **ergocalciferol** (vitamin D<sub>2</sub>). Both are derived from steroids (**Section 27.6**) and differ only in the nature of the hydrocarbon side chain attached to the five-membered ring. Cholecalciferol comes primarily from dairy products and fish; ergocalciferol comes from some vegetables.
>
> > [!figure] FIGURE 30.17
> > ![[ch30-043.webp|299]]
> > Here are the sunbathers, again, with their chemical work complete. (credit: “Tanning” by Meraj Chhaya/Flickr, CC BY 2.0)
>
> The function of vitamin D in the body is to control the calcification of bones by increasing intestinal absorption of calcium. When sufficient vitamin D is present, approximately 30% of ingested calcium is absorbed, but in the absence of vitamin D, calcium absorption falls to about 10%. A deficiency of vitamin D thus leads to poor bone growth and to the diseases rickets in children and osteoporosis in adults.
>
> Actually, neither vitamin D<sub>2</sub> nor D<sub>3</sub> is present in foods. Rather, foods contain the precursor molecules 7-dehydrocholesterol and ergosterol. In the presence of sunlight, both precursors are converted in the outer, epidermal layer of skin to the active vitamins, hence the nickname for vitamin D, the “sunshine vitamin.”
>
> ![[ch30-044.webp|568]]
>
> Pericyclic reactions are unusual in living organisms, and the photochemical synthesis of vitamin D is one of only a few well-studied examples. The reaction takes place in two steps, an electrocyclic ring-opening of a cyclohexadiene to yield an open-chain hexatriene, followed by a sigmatropic [1,7] H shift to yield an isomeric hexatriene. Only the initial electrocyclic ring-opening requires irradiation by so-called UVB light of 295 to 300 nm wavelength. The subsequent sigmatropic [1,7] H shift occurs spontaneously by a thermal isomerization.
>
> Following synthesis under the skin, further metabolic processing of cholecalciferol and ergocalciferol in the liver and kidney introduces two additional  –OH groups to give the active forms of the vitamin, calcitriol and ergocalcitriol.


## Key Terms

[[30 Definitions#antarafacial|antarafacial]], [[30 Definitions#conrotatory|conrotatory]], [[30 Definitions#cycloaddition reaction|cycloaddition reaction]], [[30 Definitions#disrotatory|disrotatory]], [[30 Definitions#electrocyclic reaction|electrocyclic reaction]], [[30 Definitions#frontier orbitals|frontier orbitals]], [[30 Definitions#highest occupied molecular orbital (HOMO)|highest occupied molecular orbital (HOMO)]], [[30 Definitions#lowest unoccupied molecular orbital (LUMO)|lowest unoccupied molecular orbital (LUMO)]], [[30 Definitions#pericyclic reaction|pericyclic reaction]], [[30 Definitions#photochemical reaction|photochemical reaction]], [[30 Definitions#sigmatropic rearrangement|sigmatropic rearrangement]], [[30 Definitions#suprafacial|suprafacial]], [[30 Definitions#symmetry-allowed|symmetry-allowed]], [[30 Definitions#symmetry-disallowed|symmetry-disallowed]]


## Summary

A **pericyclic reaction** takes place in a single step through a cyclic transition state without intermediates. There are three major classes of pericyclic processes: electrocyclic reactions, cycloaddition reactions, and sigmatropic rearrangements. The stereochemistry of these reactions is controlled by the symmetry of the orbitals involved in bond reorganization.

**Electrocyclic reactions** involve the cyclization of conjugated acyclic polyenes. For example, 1,3,5-hexatriene cyclizes to 1,3-cyclohexadiene on heating. Electrocyclic reactions can occur by either **conrotatory** or **disrotatory** pathways, depending on the symmetry of the terminal lobes of the π system. Conrotatory cyclization requires that both lobes rotate in the same direction, whereas disrotatory cyclization requires that the lobes rotate in opposite directions. The reaction course in a specific case can be found by looking at the symmetry of the **highest occupied molecular orbital (HOMO)**.

**Cycloaddition reactions** are those in which two unsaturated molecules add together to yield a cyclic product. For example, Diels–Alder reaction between a diene (four π electrons) and a dienophile (two π electrons) yields a cyclohexene. Cycloadditions can take place either by **suprafacial** or **antarafacial** pathways. Suprafacial cycloaddition involves interaction between lobes on the same face of one component and on the same face of the second component. Antarafacial cycloaddition involves interaction between lobes on the same face of one component and on opposite faces of the other component. The reaction course in a specific case can be found by looking at the symmetry of the HOMO of one component and the **lowest unoccupied molecular orbital (LUMO)** of the other.

**Sigmatropic rearrangements** involve the migration of a σ-bonded group across a π electron system. For example, Claisen rearrangement of an allylic vinylic ether yields an unsaturated carbonyl compound, and Cope rearrangement of a 1,5-hexadiene yields an isomeric 1,5-hexadiene. Sigmatropic rearrangements can occur with either suprafacial or antarafacial stereochemistry; the selection rules for a given case are the same as those for cycloaddition reactions.

The stereochemistry of any pericyclic reaction can be predicted by counting the total number of electron pairs (bonds) involved in bond reorganization and then applying the mnemonic “**T**he **E**lectrons **C**ircle **A**round.” That is, **thermal** (ground-state) reactions involving an even number of electron pairs occur with either conrotatory or antarafacial stereochemistry. Exactly the opposite rules apply to **photochemical** (excited-state) reactions.


---
End-of-chapter problems are in [[30 Practice Questions]].


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 30})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 30, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
