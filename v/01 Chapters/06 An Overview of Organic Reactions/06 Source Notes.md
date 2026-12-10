---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 6
page: "source"
title: "6 An Overview of Organic Reactions"
pdf_pages: [189, 224]
tags: ["oc/ch06", "oc/source"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 6"]]})
```

> [!tabs]
> **Source** [[06 Simple Notes|Simple]] [[06 Mechanisms|Mechanisms]] [[06 Flashcards|Flashcards]] [[06 Practice Questions|Questions]] [[06 Exam Paper|Paper]] [[06 Definitions|Defs]] [[06 Equations|Eqns]] [[05 Source Notes|◀ 5]] [[07 Source Notes|7 ▶]]

# 6 · An Overview of Organic Reactions

> [!lede]
> The book's own text for chapter 6, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 6, strip: true})
```

> [!hero] Chapter 6 · Source Notes
> Faithful notes of *Organic Chemistry* (OpenStax, McMurry, 10th ed.), PDF pages 189–224. Figures are crops of the book pages. Text © Rice University, CC BY-NC-SA 4.0.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 6, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 6})
```

## Contents
[[#6.1 Kinds of Organic Reactions|6.1]] · [[#6.2 How Organic Reactions Occur: Mechanisms|6.2]] · [[#6.3 Polar Reactions|6.3]] · [[#6.4 An Example of a Polar Reaction: Addition of HBr to Ethylene|6.4]] · [[#6.5 Using Curved Arrows in Polar Reaction Mechanisms|6.5]] · [[#6.6 Radical Reactions|6.6]] · [[#6.7 Describing a Reaction: Equilibria, Rates, and Energy Changes|6.7]] · [[#6.8 Describing a Reaction: Bond Dissociation Energies|6.8]] · [[#6.9 Describing a Reaction: Energy Diagrams and Transition States|6.9]] · [[#6.10 Describing a Reaction: Intermediates|6.10]] · [[#6.11 A Comparison Between Biological Reactions and Laboratory Reactions|6.11]] · [[#Chemistry Matters|Chemistry Matters]] · [[#Key Terms|Key Terms]] · [[#Summary|Summary]]

> [!data] Data used in this chapter
> [[T4.6 Bond lengths and bond energies]] · [[T4.4 Atomic radii and Pauling electronegativities]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T1.6 Physical constants]] · [[T2.1 Atomic masses, sizes and abundances]] · [[T6.2 Reaction kinetics]]

## Introduction

> [!sec]- Read the introduction
> > [!figure] FIGURE 6.1
> > ![[ch06-003.webp|720]]
> > Many chemical reactions are like pole vaulters going over the bar. They need a big, initial push of activation energy. (credit: modification of work “UChicago Pole Vault” by Eric Guo/Flickr, CC BY 2.0)
>
> #### CHAPTER CONTENTS
>
> ![[ch06-001.webp|421]]
>
> ![[ch06-002.webp|135]]
>
> follow the same “rules.” Reactions in living organisms often look more complex than laboratory reactions because of the size of the biomolecules and the involvement of biological catalysts called enzymes, but the principles governing all chemical reactions are the same.
>
> To understand both organic and biological chemistry, it’s necessary to know not just what occurs but also why and how chemical reactions take place. In this chapter, we’ll start with an overview of the fundamental kinds of organic reactions, we’ll see why reactions occur, and we’ll see how reactions can be described. Once this background is out of the way, we’ll then be ready to begin studying the details of organic chemistry in future chapters.
>
> When first approached, organic chemistry might seem overwhelming. It’s not so much that any one part is difficult to understand, it’s that there are so many parts: tens of millions of compounds, dozens of functional groups, and an apparently endless number of reactions. With study, though, it becomes evident that there are only a few fundamental ideas that underlie all organic reactions. Far from being a collection of isolated facts, organic chemistry is a beautifully logical subject that is unified by a few broad themes. When these themes are understood, learning organic chemistry becomes much easier and memorization is minimized. The aim of this book is to describe the themes and clarify the patterns that unify organic chemistry in future chapters.


## 6.1 Kinds of Organic Reactions

> [!sec]- Read 6.1
> Organic chemical reactions can be organized broadly in two ways—by what kinds of reactions occur and by how those reactions occur. Let’s look first at the kinds of reactions that take place. There are four general types of organic reactions: additions, eliminations, substitutions, and rearrangements.
>
> • **Addition reactions** occur when two reactants add together to form a single product with no atoms “left over.” An example that we’ll be studying soon is the reaction of an alkene, such as ethylene, with HBr to yield an alkyl bromide.
>
> ![[ch06-007.webp|427]]
>
> • **Elimination reactions** are, in a sense, the opposite of addition reactions. They occur when a single reactant splits into two products, often with the formation of a small molecule such as water or HBr. An example is the acid-catalyzed reaction of an alcohol to yield water and an alkene.
>
> ![[ch06-006.webp|453]]
>
> • **Substitution reactions** occur when two reactants exchange parts to give two new products. An example is the reaction of an ester such as methyl acetate with water to yield a carboxylic acid plus an alcohol. Similar reactions occur in many biological pathways, including the metabolism of dietary fats.
>
> ![[ch06-005.webp|554]]
>
> • **Rearrangement reactions** occur when a single reactant undergoes a reorganization of bonds and atoms to yield an isomeric product. An example is the conversion of dihydroxyacetone phosphate into its constitutional isomer glyceraldehyde 3-phosphate, a step in the glycolysis pathway by which carbohydrates are metabolized.
>
> ![[ch06-004.webp|477]]
>
> > [!question]- Problem 6-1
> > Classify each of the following reactions as an addition, elimination, substitution, or rearrangement:
> > **(a)** CH<sub>3</sub>Br + KOH CH<sub>3</sub>OH + KBr **(b)** CH<sub>3</sub>CH<sub>2</sub>Br H<sub>2</sub>C CH<sub>2</sub> + HBr
> > **(c)** H<sub>2</sub>C CH<sub>2</sub> + H<sub>2</sub> CH<sub>3</sub>CH<sub>3</sub>
> >
> > > [!book]- Book answer
> > > **(a)** Substitution **(b)** Elimination **(c)** Addition


## 6.2 How Organic Reactions Occur: Mechanisms

> [!sec]- Read 6.2
> Having looked at the kinds of reactions that take place, let’s now see how they occur. An overall description of how a reaction occurs is called a **reaction mechanism**. A mechanism describes in detail exactly what takes place at each stage of a chemical transformation—which bonds are broken and in what order, which bonds are formed and in what order, and what the relative rates are for each step. A complete mechanism must also account for all reactants used and all products formed.
>
> All chemical reactions involve bond-breaking and bond-making. When two molecules come together, react, and yield products, specific bonds in the reactant molecules are broken and specific bonds in the product molecules are formed. Fundamentally, there are two ways in which a covalent two-electron bond can break. A bond can break in an electronically unsymmetrical way so that both bonding electrons remain with one product fragment, leaving the other with a vacant orbital, or a bond can break in an electronically symmetrical way so that one electron remains with each product fragment. The unsymmetrical cleavage is said to be heterolytic, and the symmetrical cleavage is said to be homolytic.
>
> We’ll develop this point in more detail later, but note for now that the movement of two electrons in the unsymmetrical process is indicated using a full-headed curved arrow (
>
> ), whereas the movement of one electron in the symmetrical process is indicated using a half-headed, or “fishhook,” arrow (
>
> ).
>
> ![[ch06-009.webp|400]]
>
> Just as there are two ways in which a bond can break, there are two ways in which a covalent two-electron bond can form. A bond can form in an electronically unsymmetrical way if both bonding electrons are donated to the new bond by one reactant, or in a symmetrical way if one electron is donated by each reactant.
>
> ![[ch06-008.webp|418]]
>
> Processes that involve unsymmetrical bond-breaking and bond-making are called **polar reactions**. Polar reactions involve species that have an even number of electrons and thus have only electron pairs in their orbitals. Polar processes are by far the more common reaction type in both organic and biological chemistry, and a large part of this book is devoted to their description.
>
> Processes that involve symmetrical bond-breaking and bond-making are called **radical reactions**. A **radical**, often called a **free radical**, is a neutral chemical species that contains an odd number of electrons and thus has a single, unpaired electron in one of its orbitals.
>
> In addition to polar and radical reactions, there is a third, less commonly encountered process called a pericyclic reaction. Rather than explain pericyclic reactions now, though, we’ll look at them more carefully in Chapter 30.


## 6.3 Polar Reactions

> [!sec]- Read 6.3
> Polar reactions occur because of the electrical attraction between positively polarized and negatively polarized centers on functional groups in molecules. To see how these reactions take place, let’s first recall the discussion of polar covalent bonds in **Section 2.1** and then look more deeply into the effects of bond polarity on organic molecules.
>
> Most organic compounds are electrically neutral; they have no net charge, either positive or negative. We saw in **Section 2.1**, however, that certain bonds within a molecule, particularly the bonds in functional groups, are polar. Bond polarity is a consequence of an unsymmetrical electron distribution in a bond and is due to the difference in electronegativity of the bonded atoms. Elements such as oxygen, nitrogen, fluorine, and chlorine are more electronegative than carbon, so a carbon atom bonded to one of these atoms has a partial positive charge (δ+). Metals are less electronegative than carbon, so a carbon atom bonded to a metal has a partial negative charge (δ−). Electrostatic potential maps of chloromethane and methyllithium illustrate these charge distributions, showing that the carbon atom in chloromethane is electron-poor (blue) while the carbon in methyllithium is electron-rich (red).
>
> ![[ch06-019.webp|405]]
>
> The polarity patterns of some common functional groups are shown in **TABLE 6.1**. Note that carbon is always positively polarized except when bonded to a metal.
>
> > [!figure] TABLE 6.1
> > Polarity Patterns in Some Common Functional
> > ![[ch06-018.webp|287]]
>
> ![[ch06-017.webp|287]]
>
> ![[ch06-016.webp|287]]
>
> ![[ch06-015.webp|287]]
>
> ![[ch06-014.webp|287]]
>
> ![[ch06-013.webp|287]]
>
> ![[ch06-012.webp|287]]
>
> ![[ch06-011.webp|287]]
>
> > [!figure] TABLE 6.1
> > ![[ch06-010.webp|287]]
> > Polarity Patterns in Some Common Functional
>
> ![[ch06-026.webp|287]]
>
> ![[ch06-025.webp|287]]
>
> ![[ch06-024.webp|287]]
>
> ![[ch06-023.webp|287]]
>
> ![[ch06-022.webp|287]]
>
> ![[ch06-021.webp|287]]
>
> ![[ch06-020.webp|287]]
>
> This discussion of bond polarity is oversimplified in that we’ve considered only bonds that are inherently polar due to differences in electronegativity. Polar bonds can also result from the interaction of functional groups with acids or bases. Take an alcohol such as methanol, for example. In neutral methanol, the carbon atom is somewhat electron-poor because the electronegative oxygen attracts the electrons in the C−O bond. On protonation of the methanol oxygen by an acid, however, a full positive charge on oxygen attracts the electrons in the C−O bond much more strongly and makes the carbon much more electron-poor. We’ll see numerous examples throughout this book of reactions that are catalyzed by acids because of the resultant increase in bond polarity upon protonation.
>
> ![[ch06-029.webp|399]]
>
> Yet a further consideration is the polarizability (as opposed to polarity) of atoms in a molecule. As the electric field around a given atom changes because of changing interactions with solvent or other polar molecules nearby, the electron distribution around that atom also changes. The measure of this response to an external electrical influence is called the **polarizability** of the atom. Larger atoms with more loosely held electrons are more polarizable, and smaller atoms with fewer, tightly held electrons are less polarizable. Thus, sulfur is more polarizable than oxygen, and iodine is more polarizable than chlorine. The effect of this higher polarizability of sulfur and iodine is that carbon–sulfur and carbon–iodine bonds, although nonpolar according to electronegativity values (**FIGURE 2.3**), nevertheless usually react as if they were polar.
>
> ![[ch06-028.webp|128]]
>
> What does functional-group polarity mean with respect to chemical reactivity? Because unlike charges attract, the fundamental characteristic of all polar organic reactions is that electron-rich sites react with electron-poor sites. Bonds are made when an electron-rich atom donates a pair of electrons to an electron-poor atom, and bonds are broken when one atom leaves with both electrons from the former bond.
>
> As we saw in **Section 2.11**, the movement of an electron pair during a polar reaction is indicated using a curved, full-headed arrow to show where electrons move when reactant bonds are broken and product bonds are formed during the reaction.
>
> ![[ch06-027.webp|371]]
>
> In referring to the electron-rich and electron-poor species involved in polar reactions, chemists use the words nucleophile and electrophile. A **nucleophile** is a substance that is “nucleus-loving.” (Remember that a nucleus is positively charged.) A nucleophile has a negatively polarized, electron-rich atom and can form a bond by donating a pair of electrons to a positively polarized, electron-poor atom. Nucleophiles can be either neutral or negatively charged; ammonia, water, hydroxide ion, and chloride ion are examples. An **electrophile**, by contrast, is “electron-loving.” An electrophile has a positively polarized, electron-poor atom and can form a bond by accepting a pair of electrons from a nucleophile. Electrophiles can be either neutral or positively charged. Acids (H<sup>+</sup> donors), alkyl halides, and carbonyl compounds are examples (**FIGURE 6.2**).
>
> > [!figure] FIGURE 6.2
> > ![[ch06-030.webp|556]]
> > Some nucleophiles and electrophiles. Electrostatic potential maps identify the nucleophilic (negative) and electrophilic (positive) atoms.
>
> Note that neutral compounds can often react either as nucleophiles or as electrophiles, depending on the circumstances. After all, if a compound is neutral yet has an electron-rich nucleophilic site, it must also have a corresponding electron-poor electrophilic site. Water, for instance, acts as an electrophile when it donates H<sup>+</sup> but acts as a nucleophile when it donates a nonbonding pair of electrons. Similarly, a carbonyl compound acts as an electrophile when it reacts at its positively polarized carbon atom, yet acts as a nucleophile when it reacts at its negatively polarized oxygen atom.
>
> If the definitions of nucleophiles and electrophiles sound similar to those given in **Section 2.11** for Lewis acids and Lewis bases, that’s because there is indeed a correlation. Lewis bases are electron donors and behave as nucleophiles, whereas Lewis acids are electron acceptors and behave as electrophiles. Thus, much of organic chemistry is explainable in terms of acid–base reactions. The main difference is that the words acid and base are used broadly in all fields of chemistry, while the words nucleophile and electrophile are used primarily in organic chemistry when carbon bonding is involved.
>
> ![[ch06-031.webp|39]]
>
> > [!worked] Worked Example 6.1: Identifying Electrophiles and Nucleophiles
> > Which of the following species is likely to behave as a nucleophile and which as an electrophile? **(a)**  NO<sub>2</sub><sup>+</sup>  **(b)**  CN<sup>−</sup>  **(c)**  CH<sub>3</sub>NH<sub>2</sub>  **(d)**  (CH<sub>3</sub>)<sub>3</sub>S<sup>+</sup>
> >
> > **Strategy**
> >
> > A nucleophile has an electron-rich site, either because it is negatively charged or because it has a functional group containing an atom that has a lone pair of electrons. An electrophile has an electron-poor site, either because it is positively charged or because it has a functional group containing an atom that is positively polarized.
> >
> > **Solution**
> >
> > **(a)**  NO<sub>2</sub><sup>+</sup> (nitronium ion) is likely to be an electrophile because it is positively charged.
> >
> > **(b)**
> >
> > (cyanide ion) is likely to be a nucleophile because it is negatively charged. **(c)**  CH<sub>3</sub>NH<sub>2</sub> (methylamine) might be either a nucleophile or an electrophile, depending on the circumstances. The lone pair of electrons on the nitrogen atom makes methylamine a potential nucleophile, while positively polarized N−H hydrogens make methylamine a potential acid (electrophile). **(d)**  (CH<sub>3</sub>)<sub>3</sub>S<sup>+</sup> (trimethylsulfonium ion) is likely to be an electrophile because it is positively charged.
> >
>
> > [!question]- Problem 6-2
> > Which of the following species are likely to be nucleophiles and which electrophiles? Which might be both?
> > **(a)** CH<sub>3</sub>Cl **(b)** CH<sub>3</sub>S<sup>–</sup> **(c)**
> > **(d)**
> > ![[ch06-035.webp|520]]
> > ![[ch06-034.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)** Carbon is electrophilic. **(b)** Sulfur is nucleophilic.
> > > **(c)** Nitrogens are nucleophilic (for reasons that will be explained in Chapter 15).
> > > **(d)** Oxygen is nucleophilic; carbon is electrophilic.
>
> > [!question]- Problem 6-3
> > An electrostatic potential map of boron trifluoride is shown. Is BF<sub>3</sub> likely to be a nucleophile or an electrophile? Draw a Lewis structure for BF<sub>3</sub>, and explain your answer.
> > ![[ch06-033.webp|520]]
> > ![[ch06-032.webp|520]]
> > bond? We know that alkanes, such as ethane, are
> >
> > > [!book]- Book answer
> > > ![[answers-095.webp|520]]


## 6.4 An Example of a Polar Reaction: Addition of HBr to Ethylene

> [!sec]- Read 6.4
> Let’s look at a typical polar process—the addition reaction of an alkene, such as ethylene, with hydrogen bromide. When ethylene is treated with HBr at room temperature, bromoethane is produced. Overall, the reaction can be formulated as
>
> The reaction is an example of a polar reaction type known as an electrophilic addition reaction and can be understood using the general ideas discussed in the previous section. Let’s begin by looking at the two reactants.
>
> What do we know about ethylene? We know from **Section 1.8** that a carbon–carbon double bond results from the orbital overlap of two sp<sup>2</sup>-hybridized carbon atoms. The σ part of the double bond results from sp<sup>2</sup>–sp<sup>2</sup> overlap, and the π part results from p–p overlap.
>
> What kind of chemical reactivity might we expect from a relatively inert because all valence electrons are tied up in strong, nonpolar, C−C and C−H bonds. Furthermore, the bonding electrons in alkanes are relatively inaccessible to approaching reactants because they are sheltered in σ bonds between nuclei. The electronic situation in alkenes is quite different, however. For one thing, double bonds have a greater electron density than single bonds—four electrons in a double bond versus only two in a single bond. In addition, the electrons in the π bond are accessible to approaching reactants because they are located above and below the plane of the double bond rather than being sheltered between the nuclei (**FIGURE** **6.3**). As a result, the double bond is nucleophilic and the chemistry of alkenes is dominated by reactions with electrophiles.
>
> > [!figure] FIGURE 6.3
> > ![[ch06-036.webp|378]]
> > A comparison of carbon–carbon single and double bonds. A double bond is both more accessible to approaching reactants than a single bond and more electron-rich (more nucleophilic). An electrostatic potential map of ethylene indicates that the double bond is the region of highest negative charge.
>
> What about the second reactant, HBr? As a strong acid, HBr is a powerful proton (H<sup>+</sup>) donor and electrophile. Thus, the reaction between HBr and ethylene is a typical electrophile–nucleophile combination, characteristic of all polar reactions.
>
> We’ll see more details about alkene electrophilic addition reactions shortly, but for the present we can imagine the reaction as taking place by the pathway shown in **FIGURE 6.4**. The reaction begins when the alkene
>
> bond to HBr to form a new C−H bond plus Br<sup>−</sup>, as indicated nucleophile donates a pair of electrons from its by the path of the curved arrows in the first step of **FIGURE 6.4**. One curved arrow begins at the middle of the double bond (the source of the electron pair) and points to the hydrogen atom in HBr (the atom to which a bond will form). This arrow indicates that a new C−H bond forms using electrons from the former
>
> bond. Simultaneously, a second curved arrow begins in the middle of the H−Br bond and points to the Br, indicating that the H−Br bond breaks and the electrons remain with the Br atom, giving Br<sup>−</sup>.
>
> #### FIGURE 6.4 MECHANISM
>
> ![[ch06-038.webp|479]]
>
> When one of the alkene carbon atoms bonds to the incoming hydrogen, the other carbon atom, having lost its share of the double-bond electrons, now has only six valence electrons and is left with a positive charge. This positively charged species—a carbon-cation, or **carbocation**—is itself an electrophile that can accept an electron pair from nucleophilic Br<sup>−</sup> anion in a second step, forming a C−Br bond and yielding the observed addition product. Once again, a curved arrow in **FIGURE 6.4** shows the electron-pair movement from Br<sup>−</sup> to the positively charged carbon.
>
> The electrophilic addition of HBr to ethylene is only one example of a polar process; there are many others that we’ll study in depth in later chapters. But regardless of the details of individual reactions, all polar reactions take place between an electron-poor site and an electron-rich site and involve the donation of an electron pair from a nucleophile to an electrophile.
>
> > [!question]- Problem 6-4
> > What product would you expect from reaction of cyclohexene with HBr? With HCl?
> > ![[ch06-037.webp|520]]
> >
> > > [!book]- Book answer
> > > Bromocyclohexane; chlorocyclohexane
>
> > [!question]- Problem 6-5
> > Reaction of HBr with 2-methylpropene yields 2-bromo-2-methylpropane. What is the structure of the carbocation formed during the reaction? Show the mechanism of the reaction.
> > ![[ch06-044.webp|520]]
> >
> > > [!book]- Book answer
> > > ![[answers-094.webp|520]]
> > > The mechanism is shown in Figure 6.4


## 6.5 Using Curved Arrows in Polar Reaction Mechanisms

> [!sec]- Read 6.5
> It takes practice to use curved arrows properly in reaction mechanisms, but there are a few rules and a few common patterns you should look for that will help you become more proficient:
>
> #### RULE 1
>
> **Electrons move from a nucleophilic source (Nu: or Nu:**<sup>−</sup>**) to an electrophilic sink (E or E**<sup>+</sup>**)**. The nucleophilic source must have an electron pair available, usually either as a lone pair or in a multiple bond. For example:
>
> ![[ch06-043.webp|413]]
>
> The electrophilic sink must be able to accept an electron pair, usually because it has either a positively charged atom or a positively polarized atom in a functional group. For example:
>
> ![[ch06-042.webp|527]]
>
> #### RULE 2
>
> **The nucleophile can be either negatively charged or neutral.** If the nucleophile is negatively charged, the atom that donates an electron pair becomes neutral. For example:
>
> ![[ch06-041.webp|326]]
>
> If the nucleophile is neutral, the atom that donates the electron pair acquires a positive charge. For example:
>
> ![[ch06-040.webp|306]]
>
> #### RULE 3
>
> **The electrophile can be either positively charged or neutral.** If the electrophile is positively charged, the atom bearing that charge becomes neutral after accepting an electron pair. For example:
>
> ![[ch06-039.webp|317]]
>
> If the electrophile is neutral, the atom that ultimately accepts the electron pair acquires a negative charge. For this to happen, however, the negative charge must be stabilized by being on an electronegative atom such as oxygen, nitrogen, or a halogen. Carbon and hydrogen do not typically stabilize a negative charge. For example:
>
> ![[ch06-049.webp|344]]
>
> The result of Rules 2 and 3 together is that charge is conserved during the reaction. A negative charge in one of the reactants gives a negative charge in one of the products, and a positive charge in one of the reactants gives a positive charge in one of the products.
>
> #### RULE 4
>
> **The octet rule must be followed.** That is, no second-row atom can be left with ten electrons (or four for hydrogen). If an electron pair moves to an atom that already has an octet (or two electrons for hydrogen), another electron pair must simultaneously move from that atom to maintain the octet. When two electrons
>
> bond of ethylene to the hydrogen atom of H<sub>3</sub>O<sup>+</sup>, for instance, two electrons must leave move from the that hydrogen. This means that the H−O bond must break and the electrons must stay with the oxygen, giving neutral water.
>
> ![[ch06-048.webp|407]]
>
> **Worked Example 6.2** gives another example of drawing curved arrows.
>
> ![[ch06-045.webp|39]]
>
> > [!worked] Worked Example 6.2: Using Curved Arrows in Reaction Mechanisms
> > Add curved arrows to the following polar reaction to show the flow of electrons:
> >
> > ![[ch06-047.webp|372]]
> >
> > **Strategy**
> >
> > Look at the reaction, and identify the bonding changes that have occurred. In this case, a C−Br bond has broken and a C−C bond has formed. The formation of the C−C bond involves donation of an electron pair from the nucleophilic carbon atom of the reactant on the left to the electrophilic carbon atom of CH<sub>3</sub>Br, so we draw a curved arrow originating from the lone pair on the negatively charged C atom and pointing to the C atom of CH<sub>3</sub>Br. At the same time that the C−C bond forms, the C−Br bond must break so that the octet rule is not violated. We therefore draw a second curved arrow from the C−Br bond to Br. The bromine is now a stable Br<sup>−</sup> ion.
> >
> > **Solution**
> >
> > ![[ch06-046.webp|372]]
> >
>
> > [!question]- Problem 6-6
> > Add curved arrows to the following polar reactions to indicate the flow of electrons in each:
> > **(a)**
> > ![[ch06-055.webp|520]]
> > **(b)**
> > ![[ch06-054.webp|520]]
> > **(c)**
> > ![[ch06-053.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)**
> > > ![[answers-093.webp|520]]
> > > **(b)**
> > > ![[answers-092.webp|520]]
> > > **(c)**
> > > ![[answers-091.webp|520]]
>
> > [!question]- Problem 6-7
> > Predict the products of the following polar reaction, a step in the citric acid cycle for food metabolism, by interpreting the flow of electrons indicated by the curved arrows:
> > ![[ch06-052.webp|520]]
> > ![[ch06-051.webp|520]]
> > ![[ch06-050.webp|520]]
> >
> > > [!book]- Book answer
> > > ![[answers-105.webp|520]]


## 6.6 Radical Reactions

> [!sec]- Read 6.6
> Radical reactions are much less common than polar reactions but are nevertheless important in some industrial processes and biological pathways. We’ll look at them in more detail in **Sections 10.2** and **10.3** but will briefly see how they occur at this point.
>
> A radical is highly reactive because it contains an atom with an odd number of electrons (usually seven) in its valence shell, rather than a noble-gas octet. The radical can achieve a valence-shell octet in several ways however. For instance, it might abstract an atom and one bonding electron from another reactant, leaving behind a new radical. The net result is a radical substitution reaction.
>
> Alternatively, a reactant radical might add to a double bond, taking one electron from the double bond and yielding a new radical. The net result is a radical addition reaction.
>
> An example of an industrially useful radical reaction is the reaction of chlorine with methane to yield chloromethane, which is used to manufacture the solvents dichloromethane (CH<sub>2</sub>Cl<sub>2</sub>) and chloroform (CHCl<sub>3</sub>). The process begins with irradiation of Cl<sub>2</sub> with ultraviolet light to break the relatively weak Cl**−**Cl bond of Cl<sub>2</sub> and produce chlorine radicals (**·**Cl).
>
> ![[ch06-059.webp|140]]
>
> Chlorine radicals then react with methane by abstracting a hydrogen atom to give HCl and a methyl radical (**·**CH<sub>3</sub>) that reacts further with Cl<sub>2</sub> to give chloromethane plus a new chlorine radical that cycles back and repeats the first step. Thus, once the sequence has started, it becomes a self-sustaining cycle of repeating steps (**a**) and (**b**), making the overall process a chain reaction.
>
> ![[ch06-058.webp|279]]
>
> As a biological example of a radical reaction, look at the synthesis of prostaglandins, a large class of molecules found in virtually all body tissues and fluids. A number of pharmaceuticals are based on or derived from prostaglandins, including medicines that induce labor during childbirth, reduce intraocular pressure in glaucoma, control bronchial asthma, and help treat congenital heart defects.
>
> Prostaglandin biosynthesis is initiated by the abstraction of a hydrogen atom from arachidonic acid by an iron–oxygen radical, thereby generating a carbon radical in a substitution reaction. Don’t be intimidated by the size of the molecules; focus on the changes that occur in each step. (To help you do that, the unchanged part of the molecule is “ghosted,” with only the reactive part clearly visible.)
>
> ![[ch06-057.webp|461]]
>
> Following the initial abstraction of a hydrogen atom, the carbon radical then reacts with O<sub>2</sub> to give an oxygen radical, which reacts with a
>
> bond within the same molecule in an addition reaction. Several further transformations ultimately yield prostaglandin H<sub>2</sub>.
>
> ![[ch06-056.webp|523]]
>
> > [!question]- Problem 6-8
> > Radical chlorination of alkanes is not generally useful because mixtures of products often result when more than one kind of C−H bond is present in the substrate. Draw and name all monochloro substitution products C<sub>6</sub>H<sub>13</sub>Cl you might obtain by reaction of 2-methylpentane with Cl<sub>2</sub>.
> >
> > > [!book]- Book answer
> > > 1-Chloro-2-methylpentane, 2-chloro-2-methylpentane, 3-chloro-2-methylpentane, 2-chloro-4-methylpentane, 1-chloro- 4-methylpentane
>
> > [!question]- Problem 6-9
> > Using curved fishhook arrows, propose a mechanism for the formation of the cyclopentane ring of prostaglandin H<sub>2</sub>.
> > ![[ch06-063.webp|520]]
> > ![[ch06-061.webp|520]]
> > ![[ch06-060.webp|520]]
> > ![[ch06-062.webp|520]]
> >
> > > [!book]- Book answer
> > > ![[answers-104.webp|520]]


## 6.7 Describing a Reaction: Equilibria, Rates, and Energy Changes

> [!sec]- Read 6.7
> Every chemical reaction can go in either a forward or reverse direction. Reactants can go forward to products, and products can revert to reactants. As you may remember from your general chemistry course, the position of the resulting chemical equilibrium is expressed by an equation in which K<sub>eq</sub>, the equilibrium constant, is equal to the product concentrations multiplied together, divided by the reactant concentrations multiplied together, with each concentration raised to the power of its coefficient in the balanced equation. For the generalized reaction
>
> we have
>
> The value of the equilibrium constant tells which side of the reaction arrow is energetically favored. If K<sub>eq</sub> is much larger than 1, then the product concentration term [C]<sup>c</sup>[D]<sup>d</sup> is much larger than the reactant concentration term [A]<sup>a</sup>[B]<sup>b</sup>, and the reaction proceeds as written from left to right. If K<sub>eq</sub> is near 1, appreciable amounts of both reactant and product are present at equilibrium. And if K<sub>eq</sub> is much smaller than 1, the reaction does not take place as written but instead goes in the reverse direction, from right to left.
>
> In the reaction of ethylene with HBr, for example, we can write the following equilibrium expression and determine experimentally that the equilibrium constant at room temperature is approximately 7.1 × 10<sup>7</sup>:
>
> Because K<sub>eq</sub> is relatively large, the reaction proceeds as written and more than 99.999 99% of the ethylene is converted into bromoethane. For practical purposes, an equilibrium constant greater than about 10<sup>3</sup> means that the amount of reactant left over will be barely detectable (less than 0.1%).
>
> What determines the magnitude of the equilibrium constant? For a reaction to have a favorable equilibrium constant and proceed as written, the energy of the products must be lower than the energy of the reactants. In other words, energy must be released. This situation is analogous to that of a rock poised precariously in a high-energy position near the top of a hill. When it rolls downhill, the rock releases energy until it reaches a more stable, low-energy position at the bottom.
>
> The energy change that occurs during a chemical reaction is called the **Gibbs free-energy change ( Δ G)**, which is equal to the free energy of the products minus the free energy of the reactants: ΔG = G<sub>products</sub> − G<sub>reactants</sub>. For a favorable reaction, ΔG has a negative value, meaning that energy is lost by the chemical system and released to the surroundings, usually as heat. Such reactions are said to be **exergonic**. For an unfavorable reaction, ΔG has a positive value, meaning that energy is absorbed by the chemical system from the surroundings. Such reactions are said to be **endergonic**.
>
> You might also recall from general chemistry that the standard free-energy change for a reaction is denoted as ΔG°, where the superscript ° means that the reaction is carried out under standard conditions, with pure substances in their most stable form at 1 atm pressure and a specified temperature, usually 298 K. For biological reactions, the standard free-energy change is denoted as ΔG°′ and refers to a reaction carried out at pH = 7.0 with solute concentrations of 1.0 M.
>
> ![[ch06-071.webp|313]]
>
> Because the equilibrium constant, K<sub>eq</sub>, and the standard free-energy change, ΔG°, both measure whether a reaction is favorable, they are mathematically related by the equation
>
> ![[ch06-068.webp|102]]
>
> ![[ch06-069.webp|117]]
>
> where
>
> ![[ch06-067.webp|256]]
>
> For example, the reaction of ethylene with HBr has K<sub>eq</sub> = 7.1 × 10<sup>7</sup>, so ΔG° = −44.8 kJ/mol (−10.7 kcal/mol) at 298 K:
>
> ![[ch06-066.webp|334]]
>
> The free-energy change ΔG is made up of two terms, an enthalpy term, ΔH, and a temperature-dependent entropy term, TΔS. Of the two terms, the enthalpy term is often larger and more dominant.
>
> ![[ch06-065.webp|128]]
>
> For the reaction of ethylene with HBr at room temperature (298 K), the approximate values are
>
> ![[ch06-070.webp|391]]
>
> The **enthalpy change ( Δ H)**, also called the **heat of reaction**, is a measure of the change in total bonding energy during a reaction. If ΔH is negative, as in the reaction of HBr with ethylene, the products have less energy than the reactants. Thus, the products are more stable and have stronger bonds than the reactants, heat is released, and the reaction is said to be **exothermic**. If ΔH is positive, the products are less stable and have weaker bonds than the reactants, heat is absorbed, and the reaction is said to be **endothermic**. For example, if a reaction breaks reactant bonds with a total strength of 380 kJ/mol and forms product bonds with a total strength of 400 kJ/mol, then ΔH for the reaction is 380 kJ/mol - 400 kJ/mol = −20 kJ/mol and the reaction is exothermic.
>
> The **entropy change ( Δ S)** is a measure of the change in the amount of molecular randomness, or freedom of motion, that accompanies a reaction. For example, in an elimination reaction of the type
>
> ![[ch06-064.webp|83]]
>
> there is more freedom of movement and molecular randomness in the products than in the reactant because one molecule has split into two. Thus, there is a net increase in entropy during the reaction and ΔS has a positive value.
>
> On the other hand, for an addition reaction of the type
>
> ![[ch06-073.webp|83]]
>
> the opposite is true. Because such reactions restrict the freedom of movement of two molecules by joining them together, the product has less randomness than the reactants and ΔS has a negative value. The reaction of ethylene and HBr to yield bromoethane, which has ΔS° = −0.132 kJ/(K · mol), is an example. **TABLE 6.2** describes the thermodynamic terms more fully.
>
> > [!figure] TABLE 6.2
> > Explanation of Thermodynamic Quantities: ΔG° = ΔH° − TΔS°
> > ![[ch06-075.webp|623]]
>
> Knowing the value of K<sub>eq</sub> for a reaction is useful, but it’s important to realize its limitations. An equilibrium constant tells only the position of the equilibrium, or how much product is theoretically possible. It doesn’t tell the rate of reaction, or how fast the equilibrium is established. Some reactions are extremely slow even though they have favorable equilibrium constants. Gasoline is stable at room temperature, for instance, because the rate of its reaction with oxygen is slow at 298 K. Only at higher temperatures, such as contact with a lighted match, does gasoline react rapidly with oxygen and undergo complete conversion to the equilibrium products water and carbon dioxide. Rates (how fast a reaction occurs) and equilibria (how much a reaction occurs) are entirely different.
>
> ![[ch06-074.webp|371]]
>
> > [!question]- Problem 6-10
> > Which reaction is more energetically favored, one with ΔG° = −44 kJ/mol or one with ΔG° = +44 kJ/ mol?
> >
> > > [!book]- Book answer
> > > Negative ΔG° is favored.
>
> > [!question]- Problem 6-11
> > Which reaction is more exergonic, one with K<sub>eq</sub> = 1000 or one with K<sub>eq</sub> = 0.001?
> > ![[ch06-072.webp|520]]
> >
> > > [!book]- Book answer
> > > Larger K<sub>eq</sub> is more exergonic.


## 6.8 Describing a Reaction: Bond Dissociation Energies

> [!sec]- Read 6.8
> We’ve just seen that heat is released (negative ΔH) when a bond is formed because the products are more stable and have stronger bonds than the reactants. Conversely, heat is absorbed (positive ΔH) when a bond is broken because the products are less stable and have weaker bonds than the reactants. The amount of energy needed to break a given bond to produce two radical fragments when the molecule is in the gas phase at 25 °C is a quantity called the **bond strength**, or **bond dissociation energy (D)**.
>
> Each specific bond has its own characteristic strength, and extensive tables of such data are available. For example, a C−H bond in methane has a bond dissociation energy D = 439.3 kJ/mol (105.0 kcal/mol), meaning that 439.3 kJ/mol must be added to break a C−H bond of methane to give the two radical fragments ·CH<sub>3</sub> and ·H. Conversely, 439.3 kJ/mol of energy is released when a methyl radical and a hydrogen atom combine to form methane. **TABLE 6.3** lists some other bond strengths.
>
> > [!figure] TABLE 6.3
> > Some Bond Dissociation Energies, D
> > ![[ch06-076.webp|526]]
>
> > [!figure] TABLE 6.3
> > Some Bond Dissociation Energies, D
> > ![[ch06-080.webp|225]]
>
> ![[ch06-078.webp|137]]
>
> ![[ch06-077.webp|76]]
>
> Think again about the connection between bond strengths and chemical reactivity. In an exothermic reaction, more heat is released than is absorbed. But because making bonds in the products releases heat and breaking bonds in the reactants absorbs heat, the bonds in the products must be stronger than the bonds in the reactants. In other words, exothermic reactions are favored by products with strong bonds and by reactants with weak, easily broken bonds.
>
> Sometimes, particularly in biochemistry, reactive substances that undergo highly exothermic reactions, such as ATP (adenosine triphosphate), are referred to as “energy-rich” or “high-energy” compounds. Such a label doesn’t mean that ATP is special or different from other compounds, it only means that ATP has relatively weak bonds that require a relatively small amount of heat to break, thus leading to a larger release of heat when a strong new bond forms in a reaction. When a typical organic phosphate such as glycerol 3-phosphate reacts with water, for instance, only 9 kJ/mol of heat is released (ΔH°′ = −9 kJ/mol), but when ATP reacts with water, 30 kJ/mol of heat is released (ΔH°′ = −30 kJ/mol). The difference between the two reactions is due to the fact that the bond broken in ATP is substantially weaker than the bond broken in glycerol 3-phosphate. We’ll see the metabolic importance of this reaction in later chapters.
>
> ![[ch06-079.webp|564]]


## 6.9 Describing a Reaction: Energy Diagrams and Transition States

> [!sec]- Read 6.9
> For a reaction to take place, reactant molecules must collide and reorganization of atoms and bonds must occur. Let’s again look at the addition reaction of HBr and ethylene.
>
> ![[ch06-084.webp|319]]
>
> As the reaction proceeds, ethylene and HBr approach each other, the ethylene π bond and the H−Br bond break, a new C−H bond forms in step **1** and a new C−Br bond forms in step **2**.
>
> To depict graphically the energy changes that occur during a reaction, chemists use energy diagrams, such as that in **FIGURE 6.5**. The vertical axis of the diagram represents the total energy of all reactants, and the horizontal axis, called the **reaction coordinate**, represents the progress of the reaction from beginning to end. Let’s see how the addition of HBr to ethylene can be described in an energy diagram.
>
> > [!figure] FIGURE 6.5
> > ![[ch06-083.webp|361]]
> > An energy diagram for the first step in the reaction of ethylene with HBr. The energy difference between reactants and the transition state, ΔG‡, defines the reaction rate. The energy difference between reactants and carbocation product, ΔG°, defines the position of the equilibrium.
>
> At the beginning of the reaction, ethylene and HBr have the total amount of energy indicated by the reactant level on the left side of the diagram in **FIGURE 6.5**. As the two reactants collide and reaction commences, their electron clouds repel each other, causing the energy level to rise. If the collision has occurred with enough force and proper orientation, however, the reactants continue to approach each other despite the rising repulsion until the new C−H bond starts to form. At some point, a structure of maximum energy is reached, a structure called the **transition state**.
>
> The transition state represents the highest-energy structure involved in this step of the reaction. It is unstable and can’t be isolated, but we can imagine it to be an activated complex of the two reactants in which both the
>
> π bond and H−Br bond are partially broken and the new C−H bond is partially formed (**FIGURE 6.6**).
>
> > [!figure] FIGURE 6.6
> > ![[ch06-082.webp|187]]
> > A hypothetical transition-state structure for the first step of the reaction of ethylene with HBr. The
>
> > [!figure] Figure
> > ![[ch06-081.webp|31]]
> > π bond and H−Br bond are just beginning to break, and the C−H bond is just beginning to form.
>
> The energy difference between reactants and the transition state is called the **activation energy, Δ G**<sup>‡</sup>, and determines how rapidly the reaction occurs at a given temperature. (The double-dagger superscript, <sup>‡</sup>, always refers to the transition state.) A high activation energy results in a slow reaction because few collisions occur with enough energy for the reactants to reach the transition state. A low activation energy results in a rapid reaction because almost all collisions occur with enough energy for the reactants to reach the transition state.
>
> As an analogy, you might think of reactants that need enough energy to climb the activation barrier to the transition state as hikers who need enough energy to climb to the top of a mountain pass. If the pass is a high one, the hikers need a lot of energy and surmount the barrier with difficulty. If the pass is low, the hikers need less energy and reach the top easily.
>
> As a rough generalization, many organic reactions have activation energies in the range 40 to 150 kJ/mol (10–35 kcal/mol). The reaction of ethylene with HBr, for example, has an activation energy of approximately 140 kJ/mol (34 kcal/mol). Reactions with activation energies less than 80 kJ/mol take place at or below room temperature, while reactions with higher activation energies normally require a higher temperature to give the reactants enough energy to climb the activation barrier.
>
> Once the transition state is reached, the reaction can either continue on to give the carbocation product or revert back to reactants. When reversion to reactants occurs, the transition-state structure comes apart and an amount of free energy corresponding to −ΔG<sup>‡</sup> is released. When the reaction continues on to give the carbocation, the new C−H bond forms fully and an amount of energy is released corresponding to the difference between the transition state and carbocation product. The net energy change for the step, ∆G°, is represented in the diagram as the difference in level between reactant and product. Since the carbocation is higher in energy than the starting alkene, the step is endergonic, has a positive value of ∆G°, and absorbs energy.
>
> Not all energy diagrams are like that shown for the reaction of ethylene and HBr. Each reaction has its own energy profile. Some reactions are fast (small ΔG<sup>‡</sup>) and some are slow (large ΔG<sup>‡</sup>); some have a negative ΔG°, and some have a positive ΔG°. **FIGURE 6.7** illustrates some different possibilities.
>
> > [!figure] FIGURE 6.7
> > ![[ch06-086.webp|477]]
> > Some hypothetical energy diagrams: (a) a fast exergonic reaction (low ΔG‡, negative ΔG°); (b) a slow exergonic reaction (high
>
> ![[ch06-085.webp|633]]
>
> > [!question]- Problem 6-12
> > Which reaction is faster, one with ΔG<sup>‡</sup> = +45 kJ/mol or one with ΔG<sup>‡</sup> = +70 kJ/mol?
> >
> > > [!book]- Book answer
> > > Lower ΔG<sup>‡</sup> is faster.


## 6.10 Describing a Reaction: Intermediates

> [!sec]- Read 6.10
> How can we describe the carbocation formed in the first step of the reaction of ethylene with HBr? The carbocation is clearly different from the reactants, yet it isn’t a transition state and it isn’t a final product.
>
> ![[ch06-089.webp|321]]
>
> We call the carbocation, which exists only transiently during the course of the multistep reaction, a **reaction** **intermediate**. As soon as the intermediate is formed in the first step by reaction of ethylene with H<sup>+</sup>, it reacts further with Br<sup>−</sup> in a second step to give the final product, bromoethane. This second step has its own activation energy (ΔG<sup>‡</sup>), its own transition state, and its own energy change (ΔG°). We can picture the second transition state as an activated complex between the electrophilic carbocation intermediate and the nucleophilic bromide anion, in which Br<sup>−</sup> donates a pair of electrons to the positively charged carbon atom as the new C−Br bond just starts to form.
>
> A complete energy diagram for the overall reaction of ethylene with HBr is shown in **FIGURE 6.8**. In essence, we draw a diagram for each of the individual steps and then join them so that the carbocation product of step 1 is the reactant for step 2. As indicated in **FIGURE 6.8**, the reaction intermediate lies at an energy minimum between steps. Because the energy level of the intermediate is higher than the level of either the reactant that formed it or the product it yields, the intermediate can’t normally be isolated. It is, however, more stable than its two neighboring transition states.
>
> > [!figure] FIGURE 6.8
> > ![[ch06-088.webp|390]]
> > An energy diagram for the reaction of ethylene with HBr. Two separate steps are involved, each with its own activation energy (ΔG‡) and free-energy change (ΔG°). The overall ΔG‡ for the complete reaction is the energy difference between reactants and the highest transition state (which corresponds to ΔG1‡ in this case), and the overall ΔG° for the reaction is the energy difference between reactants and final products.
>
> Each step in a multistep process can always be considered separately. Each step has its own ΔG<sup>‡</sup> and its own
>
> ![[ch06-087.webp|642]]
>
> between initial reactants and the highest transition state, regardless of which step it occurs in. The overall ΔG° of the reaction is the energy difference between reactants and final products.
>
> The biological reactions that take place in living organisms have the same energy requirements as reactions that take place in the laboratory and can be described in similar ways. They are, however, constrained by the fact that they must have low enough activation energies to occur at moderate temperatures, and they must release energy in relatively small amounts to avoid overheating the organism. These constraints can be met through the use of large, structurally complex, enzyme catalysts that alter the mechanism of a reaction to a pathway that can proceed through a series of small steps rather than one or two large steps. Thus, an energy diagram for a biological reaction might look like that in **FIGURE 6.9**.
>
> > [!figure] FIGURE 6.9
> > ![[ch06-090.webp|379]]
> > Energy diagrams for a typical, enzyme-catalyzed biological reaction and an uncatalyzed laboratory reaction. The biological reaction involves many steps, each of which has a relatively small activation energy and small energy change. The end result is the same, however.
>
> ![[ch06-092.webp|39]]
>
> > [!worked] Worked Example 6.3: Drawing a Reaction Energy Diagram
> > Sketch an energy diagram for a one-step reaction that is fast and highly exergonic.
> >
> > **Strategy**
> >
> > A fast reaction has a small ΔG<sup>‡</sup>, and a highly exergonic reaction has a large negative ΔG°.
> >
> > **Solution**
> >
> > ![[ch06-091.webp|275]]
> >
> > ![[ch06-093.webp|39]]
> >
>
> > [!worked] Worked Example 6.4: Drawing a Reaction Energy Diagram
> > Sketch an energy diagram for a two-step exergonic reaction whose second step has a higher-energy transition state than its first step. Show ΔG<sup>‡</sup> and ΔG° for the overall reaction.
> >
> > **Strategy**
> >
> > A two-step reaction has two transition states and an intermediate between them. The ΔG<sup>‡</sup> for the overall reaction is the energy change between reactants and the highest-energy transition state—the second one in this case. An exergonic reaction has a negative overall ΔG°.
> >
> > **Solution**
> >
> > ![[ch06-095.webp|275]]
> >
>
> > [!question]- Problem 6-13
> > Sketch an energy diagram for a two-step reaction in which both steps are exergonic and in which the second step has a higher-energy transition state than the first. Label the parts of the diagram corresponding to reactant, product, intermediate, overall ΔG<sup>‡</sup>, and overall ΔG°.
> > ![[ch06-094.webp|520]]
> >
> > > [!book]- Book answer
> > > ![[answers-103.webp|520]]


## 6.11 A Comparison Between Biological Reactions and Laboratory Reactions

> [!sec]- Read 6.11
> Beginning in the next chapter, we’ll be seeing a lot of reactions, some that are important in laboratory chemistry yet don’t occur in nature and others that have counterparts in biological pathways. In comparing laboratory reactions with biological reactions, several differences are apparent. For one, laboratory reactions are usually carried out in an organic solvent such as diethyl ether or dichloromethane to dissolve the reactants and bring them into contact, whereas biological reactions occur in the aqueous medium within cells. For another, laboratory reactions often take place over a wide range of temperatures without catalysts, while biological reactions take place at the temperature of the organism and are catalyzed by enzymes.
>
> We’ll look at **enzymes** in more detail in **Section 26.10**, but you may already be aware that an enzyme is a large, globular, protein molecule that contains in its structure a protected pocket called its **active site**. The active site is lined by acidic or basic groups as needed for catalysis and has precisely the right shape to bind and hold a substrate molecule in the orientation necessary for reaction. **FIGURE 6.10** shows a molecular model of hexokinase, along with an X-ray crystal structure of the glucose substrate and adenosine diphosphate (ADP) bound in the active site. Hexokinase is an enzyme that catalyzes the initial step of glucose metabolism—the transfer of a phosphate group from ATP to glucose, giving glucose 6-phosphate and ADP. The structures of ATP and ADP were shown at the end of **Section 6.8**.
>
> Note how the hexokinase-catalyzed phosphorylation reaction of glucose is written. It’s common when writing biological equations to show only the structures of the primary reactant and product, while abbreviating the structures of various biological “reagents” and by-products such as ATP and ADP. A curved arrow intersecting the straight reaction arrow indicates that ATP is also a reactant and ADP also a product.
>
> > [!figure] FIGURE 6.10
> > ![[ch06-097.webp|484]]
> > Models of hexokinase in space-filling and wire-frame formats, showing the cleft that contains the active site where substrate binding and reaction catalysis occur. At the bottom is an X-ray crystal structure of the enzyme active site, showing the positions of both glucose and ADP as well as a lysine amino acid that acts as a base to deprotonate glucose.
>
> Yet a third difference between laboratory and biological reactions is that laboratory reactions are often done using relatively small, simple reagents such as Br<sub>2</sub>, HCl, NaBH<sub>4</sub>, CrO<sub>3</sub>, and so forth, while biological reactions usually involve relatively complex “reagents” called coenzymes. In the hexokinase-catalyzed phosphorylation of glucose just shown, ATP is the coenzyme. As another example, compare the H<sub>2</sub> molecule, a laboratory reagent that adds to a carbon–carbon double bond to yield an alkane, with the reduced nicotinamide adenine dinucleotide (NADH) molecule, a coenzyme that effects an analogous addition of hydrogen to a double bond in many biological pathways. Of all the atoms in the coenzyme, only the one hydrogen atom shown in red is transferred to the double-bond substrate.
>
> ![[ch06-096.webp|398]]
>
> Don’t be intimidated by the size of the ATP or NADH molecule; most of the structure is there to provide an overall shape for binding to the enzyme and to provide appropriate solubility behavior. When looking at biological molecules, focus on the small part of the molecule where the chemical change takes place.
>
> One final difference between laboratory and biological reactions is in their specificity. A catalyst might be used in the laboratory to catalyze the reaction of thousands of different substances, but an enzyme, because it can only bind a specific substrate molecule having a specific shape, will usually catalyze only a specific reaction. It’s this exquisite specificity that makes biological chemistry so remarkable and that makes life possible. **TABLE 6.4** summarizes some of the differences between laboratory and biological reactions.
>
> > [!figure] TABLE 6.4
> > A Comparison of Typical Laboratory and Biological Reactions A Comparison of Typical Laboratory and Biological Reactions
> > ![[ch06-098.webp|454]]
>
> ![[ch06-101.webp|56]]


## Chemistry Matters

> [!sec]- Read Chemistry Matters
> #### Where Do Drugs Come From?
>
> It has been estimated that major pharmaceutical companies in the United States spent some $200 billion on drug research and development in 2020, while government agencies and private foundations spent another $28 billion. What does this money buy? From 1983 to 2022, the money resulted in a total of 1237 new molecular entities (NMEs)—new biologically active chemical substances approved for sale as drugs by the U.S. Food and Drug Administration (FDA).
>
> Where do the new drugs come from? According to a study carried out several years ago at the U.S. National Cancer Institute, only about 33% of new drugs are entirely synthetic and completely unrelated to any naturally occurring substance. The remaining 67% take their lead, to a greater or lesser extent, from nature. Vaccines and genetically engineered proteins of biological origin account for 15% of NMEs, but most new drugs come from natural products, a catchall term generally taken to mean small molecules found in bacteria, plants, algae, and other living organisms. Unmodified natural products isolated directly from the producing organism account for 24% of NMEs, while natural products that have been chemically modified in the laboratory account for the remaining 28%.
>
> ![[ch06-099.webp|413]]
>
> Many years of work go into screening many thousands of substances to identify a single compound that might ultimately gain approval as an NME. But after that single compound has been identified, the work has just begun because it takes an average of 9 to 10 years for a drug to make it through the approval process. First, the safety of the drug in animals must be demonstrated and an economical method of manufacture must be devised. With these preliminaries out of the way, an Investigational New Drug (IND) application is submitted to the FDA for permission to begin testing in humans.
>
> > [!figure] FIGURE 6.11
> > ![[ch06-100.webp|330]]
> > Introduced in June, 2006, Gardasil is the first vaccine ever approved for the prevention of cancer. Where do new drugs like this come from? (credit: modification of work “COVIran Barekat vaccine production” by Sadegh Nikgostar/Wikimedia Commons, CC BY 4.0)
>
> Human testing takes, or should take, 5 to 7 years and is divided into three phases. Phase I clinical trials are carried out on a small group of healthy volunteers to establish safety and look for side effects. Several months to a year are needed, and only about 70% of drugs pass at this point. Phase II clinical trials next test the drug for 1 to 2 years in several hundred patients with the target disease or condition, looking both for safety and efficacy, and only about 33% of the original group pass. Finally, phase III trials are undertaken on a large sample of patients to document definitively the drug’s safety, dosage, and efficacy. If the drug is one of the 25% of the original group that make it to the end of phase III, all the data are then gathered into a New Drug Application (NDA) and sent to the FDA for review and approval, which can take another 2 years. Ten years have elapsed and at least $500 million has been spent, with only a 20% success rate for the drugs that began testing. Finally, though, the drug will begin to appear in medicine cabinets. The following timeline shows the process.
>
> ![[ch06-102.webp|527]]


## Key Terms

[[06 Definitions#activation energy ( Δ G‡)|activation energy ( Δ G‡)]], [[06 Definitions#active site|active site]], [[06 Definitions#addition reaction|addition reaction]], [[06 Definitions#bond dissociation energy (D)|bond dissociation energy (D)]], [[06 Definitions#carbocation|carbocation]], [[06 Definitions#electrophile|electrophile]], [[06 Definitions#elimination reaction|elimination reaction]], [[06 Definitions#endergonic|endergonic]], [[06 Definitions#endothermic|endothermic]], [[06 Definitions#enthalpy change ( Δ H)|enthalpy change ( Δ H)]], [[06 Definitions#entropy change ( Δ S)|entropy change ( Δ S)]], [[06 Definitions#enzyme|enzyme]], [[06 Definitions#exergonic|exergonic]], [[06 Definitions#exothermic|exothermic]], [[06 Definitions#Gibbs free-energy change ( Δ G)|Gibbs free-energy change ( Δ G)]], [[06 Definitions#heat of reaction|heat of reaction]], [[06 Definitions#nucleophile|nucleophile]], [[06 Definitions#polar reaction|polar reaction]], [[06 Definitions#polarizability|polarizability]], [[06 Definitions#radical|radical]], [[06 Definitions#radical reaction|radical reaction]], [[06 Definitions#reaction coordinate|reaction coordinate]], [[06 Definitions#reaction intermediate|reaction intermediate]], [[06 Definitions#reaction mechanism|reaction mechanism]], [[06 Definitions#rearrangement reaction|rearrangement reaction]], [[06 Definitions#substitution reaction|substitution reaction]], [[06 Definitions#transition state|transition state]]


## Summary

All chemical reactions, whether in the laboratory or in living organisms, follow the same chemical rules. To understand both organic and biological chemistry, it’s necessary to know not just what occurs but also why and how chemical reactions take place. In this chapter, we’ve taken a brief look at the fundamental kinds of organic reactions, we’ve seen why reactions occur, and we’ve seen how reactions can be described.

There are four common kinds of reactions: **addition reactions** take place when two reactants add together to give a single product; **elimination reactions** take place when one reactant splits apart to give two products; **substitution reactions** take place when two reactants exchange parts to give two new products; and **rearrangement reactions** take place when one reactant undergoes a reorganization of bonds and atoms to give an isomeric product.

A full description of how a reaction occurs is called its **mechanism**. There are two general kinds of mechanisms by which most reactions take place: **radical** mechanisms and **polar** mechanisms. Polar reactions, the more common type, occur because of an attractive interaction between a **nucleophilic** (electron-rich) site in one molecule and an **electrophilic** (electron-poor) site in another molecule. A bond is formed in a polar reaction when the nucleophile donates an electron pair to the electrophile. This transfer of electrons is indicated by a curved arrow showing the direction of electron travel from the nucleophile to the electrophile. Radical reactions involve species that have an odd number of electrons. A bond is formed when each reactant donates one electron.

![[ch06-105.webp|268]]

The energy changes that take place during reactions can be described by considering both rates (how fast the reactions occur) and equilibria (how much the reactions occur). The position of a chemical equilibrium is determined by the value of the **free-energy change ( Δ G)** for the reaction, where ΔG = ΔH − TΔS. The **enthalpy** term (ΔH) corresponds to the net change in strength of chemical bonds broken and formed during the reaction; the **entropy** term (ΔS) corresponds to the change in the amount of molecular randomness during the reaction. Reactions that have negative values of ΔG release energy, are said to be **exergonic**, and have favorable equilibria. Reactions that have positive values of ΔG absorb energy, are said to be **endergonic**, and have unfavorable equilibria.

A reaction can be described pictorially using an energy diagram that follows the reaction course from reactants through transition state to product. The **transition state** is an activated complex occurring at the highest-energy point of a reaction. The amount of energy needed by reactants to reach this high point is the **activation** **energy, Δ G**<sup>‡</sup>. The higher the activation energy, the slower the reaction.

Many reactions take place in more than one step and involve the formation of a **reaction intermediate**. An intermediate is a species that lies at an energy minimum between steps on the reaction curve and is formed briefly during the course of a reaction.


---
End-of-chapter problems are in [[06 Practice Questions]].


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 6})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 6, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
