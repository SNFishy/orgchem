---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 11
page: "source"
title: "11 Reactions of Alkyl Halides: Nucleophilic Substitutions and Eliminations"
pdf_pages: [357, 400]
tags: ["oc/ch11", "oc/source"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 11"]]})
```

> [!tabs]
> **Source** [[11 Simple Notes|Simple]] [[11 Mechanisms|Mechanisms]] [[11 Flashcards|Flashcards]] [[11 Practice Questions|Questions]] [[11 Exam Paper|Paper]] [[11 Definitions|Defs]] [[11 Equations|Eqns]] [[10 Source Notes|◀ 10]] [[12 Source Notes|12 ▶]]

# 11 · Reactions of Alkyl Halides: Nucleophilic Substitutions and Eliminations

> [!lede]
> The book's own text for chapter 11, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 11, strip: true})
```

> [!hero] Chapter 11 · Source Notes
> Faithful notes of *Organic Chemistry* (OpenStax, McMurry, 10th ed.), PDF pages 357–400. Figures are crops of the book pages. Text © Rice University, CC BY-NC-SA 4.0.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 11, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 11})
```

## Contents
[[#11.1 The Discovery of Nucleophilic Substitution Reactions|11.1]] · [[#11.2 The SN2 Reaction|11.2]] · [[#11.3 Characteristics of the SN2 Reaction|11.3]] · [[#11.4 The SN1 Reaction|11.4]] · [[#11.5 Characteristics of the SN1 Reaction|11.5]] · [[#11.6 Biological Substitution Reactions|11.6]] · [[#11.7 Elimination Reactions: Zaitsev’s Rule|11.7]] · [[#11.8 The E2 Reaction and the Deuterium Isotope Effect|11.8]] · [[#11.9 The E2 Reaction and Cyclohexane Conformation|11.9]] · [[#11.10 The E1 and E1cB Reactions|11.10]] · [[#11.11 Biological Elimination Reactions|11.11]] · [[#11.12 A Summary of Reactivity: SN1, SN2, E1, E1cB, and E2|11.12]] · [[#Chemistry Matters|Chemistry Matters]] · [[#Key Terms|Key Terms]] · [[#Summary|Summary]]

> [!data] Data used in this chapter
> [[T4.6 Bond lengths and bond energies]] · [[T6.5 Equilibrium constants for acids and bases]] · [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T2.1 Atomic masses, sizes and abundances]]

## Introduction

> [!sec]- Read the introduction
> > [!figure] FIGURE 11.1
> > ![[ch11-003.webp|720]]
> > Competition occurs throughout nature. In chemistry, competition often occurs between alternative reaction pathways, such as in the substitution and elimination reactions of alkyl halides. (credit: modification of work “Bull moose fight” by Grand Teton, National Parks Service/Flickr, Public Domain)
>
> #### CHAPTER CONTENTS
>
> ![[ch11-001.webp|333]]
>
> ![[ch11-002.webp|135]]
>
> occurring and versatile reactions in organic chemistry, both in the laboratory and in biological pathways. We’ll look at them closely in this chapter to see how they occur, what their characteristics are, and how they can be used. We’ll begin with substitution reactions.
>
> We saw in the preceding chapter that the carbon–halogen bond in an alkyl halide is polar and that the carbon atom is electron-poor. Thus, alkyl halides are electrophiles, and much of their chemistry involves polar reactions with nucleophiles and bases. Alkyl halides do one of two things when they react with a nucleophile/ base such as hydroxide ion: they either undergo substitution of the X group by the nucleophile, or they undergo elimination of HX to yield an alkene.
>
> ![[ch11-006.webp|426]]


## 11.1 The Discovery of Nucleophilic Substitution Reactions

> [!sec]- Read 11.1
> Discovery of the nucleophilic substitution reaction of alkyl halides dates back to work carried out by the German chemist Paul Walden in 1896. Walden found that the pure enantiomeric (+)- and (–)-malic acids could be interconverted through a series of simple substitution reactions. When Walden treated (–)-malic acid with PCl<sub>5</sub>, he isolated (+)-chlorosuccinic acid. This, on treatment with wet Ag<sub>2</sub>O, gave (+)-malic acid. Similarly, reaction of (+)-malic acid with PCl<sub>5</sub> gave (–)-chlorosuccinic acid, which was converted into (–)-malic acid when treated with wet Ag<sub>2</sub>O. The full cycle of reactions is shown in **FIGURE 11.2**.
>
> > [!figure] FIGURE 11.2
> > ![[ch11-005.webp|274]]
> > Walden’s cycle of reactions interconverting (+)- and (–)-malic acids.
>
> At the time, the results were astonishing. The eminent chemist Emil Fischer called Walden’s discovery “the most remarkable observation made in the field of optical activity since the fundamental observations of Pasteur.” Because (–)-malic acid was converted into (+)-malic acid, some reactions in the cycle must have occurred with a change, or inversion, of configuration at the chirality center. But which ones, and how? (Remember from **Section 5.5** that the direction of light rotation and the configuration of a chirality center aren’t directly related. You can’t tell by looking at the sign of rotation whether a change in configuration has occurred during a reaction.)
>
> Today, we refer to the transformations taking place in Walden’s cycle as **nucleophilic substitution reactions** because each step involves the substitution of one nucleophile (chloride ion, Cl<sup>–</sup>, or hydroxide ion, HO<sup>–</sup>) by another. Nucleophilic substitution reactions are one of the most common and versatile reaction types in organic chemistry.
>
> ![[ch11-004.webp|247]]
>
> Following the work of Walden, further investigations were undertaken during the 1920s and 1930s to clarify the mechanism of nucleophilic substitution reactions and to find out how inversions of configuration occur. Among the first series studied was one that interconverted the two enantiomers of 1-phenyl-2-propanol (**FIGURE 11.3**). Although this particular series of reactions involves nucleophilic substitution of an alkyl para-toluenesulfonate (called a **tosylate**) rather than an alkyl halide, exactly the same type of reaction is involved as that studied by Walden. For all practical purposes, the entire tosylate group acts as if it were simply a halogen substituent. (In fact, when you see a tosylate substituent in a molecule, do a mental substitution and tell yourself that you’re dealing with an alkyl halide.)
>
> > [!figure] FIGURE 11.3
> > ![[ch11-008.webp|448]]
> > A Walden cycle interconverting (+) and (–) enantiomers of 1-phenyl-2-propanol. Chirality centers are marked by asterisks, and the bonds broken in each reaction are indicated by red wavy lines. The inversion of chirality occurs in step 2, where acetate ion substitutes for tosylate ion.
>
> In the three-step reaction sequence shown in **FIGURE 11.3**, (+)-1-phenyl-2-propanol is interconverted with its (–) enantiomer, so at least one of the three steps must involve an inversion of configuration at the chirality center. Step **1**, formation of a tosylate, occurs by breaking the O–H bond of the alcohol rather than the C–O bond to the chiral carbon, so the configuration around the carbon is unchanged. Similarly, step **3**, hydroxide-ion cleavage of the acetate, takes place without breaking the C–O bond at the chirality center. Thus, the inversion of stereochemical configuration must take place in step **2**, the nucleophilic substitution of tosylate ion by acetate ion.
>
> ![[ch11-007.webp|394]]
>
> From this and nearly a dozen other series of similar reactions, researchers concluded that the nucleophilic substitution reaction of a primary or secondary alkyl halide or tosylate always proceeds with inversion of configuration. (Tertiary alkyl halides and tosylates, as we’ll see shortly, give different stereochemical results and react by a different mechanism than the primary and secondary ones.)
>
> ![[ch11-014.webp|39]]
>
> > [!worked] Worked Example 11.1: Predicting the Stereochemistry of a Nucleophilic Substitution Reaction
> > What product would you expect from a nucleophilic substitution reaction of (R)-1-bromo-1-phenylethane with cyanide ion,
> >
> > , as nucleophile? Show the stereochemistry of both reactant and product, assuming that inversion of configuration occurs.
> >
> > ![[ch11-009.webp|184]]
> >
> > **Strategy**
> >
> > Draw the R enantiomer of the reactant, and then change the configuration of the chirality center while replacing the <sup>–</sup>Br with a <sup>–</sup>CN.
> >
> > **Solution**
> >
> > ![[ch11-010.webp|342]]
> >
>
> > [!question]- Problem 11-1
> > What product would you expect from a nucleophilic substitution reaction of (S)-2-bromohexane with acetate ion, CH<sub>3</sub>CO<sub>2</sub><sup>–</sup>? Assume that inversion of configuration occurs, and show the stereochemistry of both the reactant and product.
> > ![[ch11-011.webp|520]]
> > ![[ch11-012.webp|520]]
> > ![[ch11-013.webp|520]]
> >
> > > [!book]- Book answer
> > > (R)-1-Methylpentyl acetate, CH<sub>3</sub>CO<sub>2</sub>CH(CH<sub>3</sub>)CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub>


## 11.2 The SN2 Reaction

> [!sec]- Read 11.2
> In almost all chemical reactions, there is a direct relationship between the rate at which the reaction occurs and the concentrations of the reactants. When we measure this relationship, we measure the **kinetics** of the reaction. For example, let’s look at the kinetics of a simple nucleophilic substitution—the reaction of CH<sub>3</sub>Br with OH<sup>–</sup> to yield CH<sub>3</sub>OH plus Br<sup>–</sup>.
>
> With a given temperature, solvent, and concentration of reactants, the substitution occurs at a certain rate. If we double the concentration of OH<sup>–</sup>, the frequency of encounters between reaction partners doubles and we find that the reaction rate also doubles. Similarly, if we double the concentration of CH<sub>3</sub>Br, the reaction rate again doubles. We call such a reaction, in which the rate is linearly dependent on the concentrations of two species, a **second-order reaction**. Mathematically, we can express this second-order dependence of the nucleophilic substitution reaction by setting up a **rate equation**. As either [RX] or [<sup>–</sup>OH] changes, the rate of the reaction changes proportionately.
>
> where
>
> A mechanism that accounts for both the inversion of configuration and the second-order kinetics that are observed with nucleophilic substitution reactions was suggested in 1937 by the British chemists E. D. Hughes and Christopher Ingold, who formulated what they called the **S**<sub>N</sub>**2 reaction**—short for substitution, nucleophilic, bimolecular. (**Bimolecular** means that two molecules, nucleophile and alkyl halide, take part in the step whose kinetics are measured.)
>
> The essential feature of the S<sub>N</sub>2 mechanism is that it takes place in a single step, without intermediates, when the incoming nucleophile reacts with the alkyl halide or tosylate (the substrate) from a direction opposite the group that is displaced (the leaving group). As the nucleophile comes in on one side of the substrate and bonds to the carbon, the halide or tosylate departs from the other side, thereby inverting the stereochemical configuration. The process is shown in **FIGURE 11.4** for the reaction of (S)-2-bromobutane with HO<sup>–</sup> to give (R)-2-butanol.
>
> #### FIGURE 11.4 MECHANISM
>
> ![[ch11-015.webp|479]]
>
> As shown in **FIGURE 11.4**, the S<sub>N</sub>2 reaction occurs when an electron pair on the nucleophile Nu**:**<sup>–</sup> forces out the group X**:**<sup>–</sup>, which takes with it the electron pair from the former C–X bond. This occurs through a transition state in which the new Nu–C bond is partially formed at the same time that the old C–X bond is partially broken and in which the negative charge is shared by both the incoming nucleophile and the outgoing halide ion. The transition state for this inversion has the remaining three bonds to carbon in a planar arrangement (**FIGURE**
>
> #### 11.5).
>
> > [!figure] FIGURE 11.5
> > ![[ch11-017.webp|427]]
> > The transition state of an SN2 reaction has a planar arrangement of the carbon atom and the remaining three groups. Electrostatic potential maps show that negative charge is delocalized in the transition state.
>
> The mechanism proposed by Hughes and Ingold is fully consistent with experimental results, explaining both stereochemical and kinetic data. Thus, the requirement for a backside approach of the entering nucleophile (180° away from the departing X group) causes the stereochemistry of the substrate to invert, much like an umbrella turning inside-out in the wind. The Hughes–Ingold mechanism also explains why second-order kinetics are observed: the S<sub>N</sub>2 reaction occurs in a single step that involves both alkyl halide and nucleophile. Two molecules are involved in the step whose rate is measured.
>
> > [!question]- Problem 11-2
> > What product would you expect to obtain from S<sub>N</sub>2 reaction of OH<sup>–</sup> with (R)-2-bromobutane? Show the stereochemistry of both the reactant and product.
> >
> > > [!book]- Book answer
> > > (S)-2-Butanol
>
> > [!question]- Problem 11-3
> > Assign configuration to the following substance, and draw the structure of the product that would result from nucleophilic substitution reaction with HS<sup>–</sup> (reddish brown = Br):
> > ![[ch11-016.webp|520]]
> >
> > > [!book]- Book answer
> > > ![[answers-129.webp|520]]


## 11.3 Characteristics of the SN2 Reaction

> [!sec]- Read 11.3
> Now that we know how S<sub>N</sub>2 reactions occur, we need to see how they can be used and what variables affect them. Some S<sub>N</sub>2 reactions are fast, and some are slow; some take place in high yield and others in low yield. Understanding the factors involved can be of tremendous value. Let’s begin by recalling a few things about reaction rates in general. The rate of a chemical reaction is determined by the activation energy ∆G<sup>‡</sup>, the energy difference between reactant ground state and transition state. A change in reaction conditions can affect ∆G<sup>‡</sup> either by changing the reactant energy level or by changing the transition-state energy level. Lowering the reactant energy or raising the transition-state energy increases ∆G<sup>‡</sup> and decreases the reaction rate; raising the reactant energy or decreasing the transition-state energy decreases ∆G<sup>‡</sup> and increases the reaction rate (**FIGURE 11.6**). We’ll see examples of all these effects as we look at S<sub>N</sub>2 reaction variables.
>
> > [!figure] FIGURE 11.6
> > ![[ch11-020.webp|494]]
> > The effects of changes in reactant and transition-state energy levels on reaction rate. (a) A higher reactant energy level (red curve) corresponds to a faster reaction (smaller ∆G‡). (b) A higher transition-state energy level (red curve) corresponds to a slower reaction (larger ∆G‡).
>
> ![[ch11-018.webp|237]]
>
> The first S<sub>N</sub>2 reaction variable to look at is the structure of the substrate. Because the S<sub>N</sub>2 transition state involves partial bond formation between the incoming nucleophile and the alkyl halide carbon atom, it seems reasonable that a hindered, bulky substrate should prevent easy approach of the nucleophile, making bond formation difficult. In other words, the transition state for reaction of a sterically hindered substrate, whose carbon atom is “shielded” from the approach of the incoming nucleophile, is higher in energy and forms more slowly than the corresponding transition state for a less hindered substrate (**FIGURE 11.7**).
>
> > [!figure] FIGURE 11.7
> > ![[ch11-019.webp|499]]
> > Steric hindrance to the SN2 reaction. As the models indicate, the carbon atom in (a) bromomethane is readily accessible, resulting in a fast SN2 reaction. The carbon atoms in (b) bromoethane (primary), (c) 2-bromopropane (secondary), and (d) 2-bromo-2-methylpropane (tertiary) are successively more hindered, resulting in successively slower SN2 reactions.
>
> As **FIGURE 11.7** shows, the difficulty of nucleophile approach increases as the three substituents bonded to the halo-substituted carbon atom increase in size. Methyl halides are by far the most reactive substrates in S<sub>N</sub>2 reactions, followed by primary alkyl halides such as ethyl and propyl. Alkyl branching at the reacting center, as in isopropyl halides (2°), slows the reaction greatly, and further branching, as in tert-butyl halides (3°), effectively halts the reaction. Even branching one carbon away from the reacting center, as in 2,2-dimethylpropyl (neopentyl) halides, greatly hinders nucleophilic displacement. As a result, S<sub>N</sub>2 reactions occur only at relatively unhindered sites and are normally useful only with methyl halides, primary halides, and a few simple secondary halides. Relative reactivities for some different substrates are as follows:
>
> ![[ch11-024.webp|479]]
>
> Vinylic halides ( toward S<sub>N</sub>2 displacement. This lack of reactivity is due to steric factors: the incoming nucleophile would have to approach in the plane of the carbon–carbon double bond and burrow through part of the molecule to carry out a backside displacement.
>
> ![[ch11-021.webp|438]]
>
> ![[ch11-025.webp|121]]
>
> Another variable that has a major effect on the S<sub>N</sub>2 reaction is the nature of the nucleophile. Any species, either neutral or negatively charged, can act as a nucleophile as long as it has an unshared pair of electrons; that is, as long as it is a Lewis base. If the nucleophile is negatively charged, the product is neutral; if the nucleophile is neutral, the product is positively charged.
>
> ![[ch11-022.webp|349]]
>
> A wide array of substances can be prepared using nucleophilic substitution reactions. In fact, we’ve already seen examples in previous chapters. For instance, the reaction of an acetylide anion with an alkyl halide, discussed in **Section 9.8**, is an S<sub>N</sub>2 reaction in which the acetylide nucleophile displaces a halide leaving group.
>
> ![[ch11-023.webp|361]]
>
> **TABLE 11.1** lists some nucleophiles in the order of their reactivity, shows the products of their reactions with bromomethane, and gives the relative rates of their reactions. There are large differences in the rates at which various nucleophiles react.
>
> > [!figure] TABLE 11.1
> > Some SN2 Reactions with Bromomethane
> > ![[ch11-026.webp|175]]
>
> > [!figure] Figure
> > ![[ch11-027.webp|523]]
> > –CN
>
> What are the reasons for the reactivity differences observed in **TABLE 11.1**? Why do some reactants appear to be much more “nucleophilic” than others? The answers to these questions aren’t straightforward. Part of the problem is that the term nucleophilicity is imprecise. The term is usually taken to be a measure of the affinity of a nucleophile for a carbon atom in the S<sub>N</sub>2 reaction, but the reactivity of a given nucleophile can change from one reaction to the next. The exact nucleophilicity of a species in a given reaction depends on the substrate, the solvent, and even the reactant concentrations. Detailed explanations for the observed nucleophilicities aren’t always simple, but some trends can be detected from the data of **TABLE 11.1**.
>
> • **Nucleophilicity roughly parallels basicity** when comparing nucleophiles that have the same reacting atom. Thus, OH<sup>–</sup> is both more basic and more nucleophilic than acetate ion, CH<sub>3</sub>CO<sub>2</sub><sup>–</sup>, which in turn is more basic and more nucleophilic than H<sub>2</sub>O. Since “nucleophilicity” is usually taken as the affinity of a Lewis base for a carbon atom in the S<sub>N</sub>2 reaction and “basicity” is the affinity of a base for a proton, it’s easy to see why there might be a correlation between the two kinds of behavior.
>
> • **Nucleophilicity usually increases going down a column of the periodic table.** Thus, HS<sup>–</sup> is more nucleophilic than HO<sup>–</sup>, and the halide reactivity order is I<sup>–</sup> > Br<sup>–</sup> > Cl<sup>–</sup>. Going down the periodic table, elements have their valence electrons in successively larger shells where they are successively farther from the nucleus, less tightly held, and consequently more reactive. This matter is complex, though, and the nucleophilicity order can change depending on the solvent.
>
> • **Negatively charged nucleophiles are usually more reactive than neutral ones.** As a result, S<sub>N</sub>2 reactions are often carried out under basic conditions rather than neutral or acidic conditions.
>
> > [!question]- Problem 11-4
> > What product would you expect from S<sub>N</sub>2 reaction of 1-bromobutane with each of the following?
> > **(a)** NaI **(b)** KOH **(c)** H−C C−Li **(d)** NH<sub>3</sub>
> >
> > > [!book]- Book answer
> > > **(a)** 1-Iodobutane **(b)** 1-Butanol **(c)** 1-Hexyne **(d)** Butylammonium bromide
>
> > [!question]- Problem 11-5
> > Which substance in each of the following pairs is more reactive as a nucleophile? Explain.
> > **(a)** (CH<sub>3</sub>)<sub>2</sub>N<sup>–</sup> or (CH<sub>3</sub>)<sub>2</sub>NH **(b)** (CH<sub>3</sub>)<sub>3</sub>B or (CH<sub>3</sub>)<sub>3</sub>N **(c)** H<sub>2</sub>O or H<sub>2</sub>S
> > ![[ch11-028.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)** (CH<sub>3</sub>)<sub>2</sub>N<sup>−</sup> **(b)** (CH<sub>3</sub>)<sub>3</sub>N **(c)** H<sub>2</sub>S
>
> Still another variable that can affect the S<sub>N</sub>2 reaction is the nature of the group displaced by the incoming nucleophile, the **leaving group**. Because the leaving group is expelled with a negative charge in most S<sub>N</sub>2 reactions, the best leaving groups are those that best stabilize the negative charge in the transition state. The greater the extent of charge stabilization by the leaving group, the lower the energy of the transition state and the more rapid the reaction. But as we saw in **Section 2.8**, the groups that best stabilize a negative charge are also the weakest bases. Thus, weak bases such as Cl<sup>–</sup>, Br<sup>–</sup>, and tosylate ion make good leaving groups, while strong bases such as OH<sup>–</sup> and NH<sub>2</sub><sup>–</sup> make poor leaving groups.
>
> ![[ch11-032.webp|468]]
>
> It’s just as important to know which are poor leaving groups as to know which are good, and the preceding data clearly indicate that F<sup>–</sup>, HO<sup>–</sup>, RO<sup>–</sup>, and H<sub>2</sub>N<sup>–</sup> are not displaced by nucleophiles. In other words, alkyl fluorides, alcohols, ethers, and amines do not typically undergo S<sub>N</sub>2 reactions. To carry out an S<sub>N</sub>2 reaction with an alcohol, it’s necessary to convert the <sup>–</sup>OH into a better leaving group. This, in fact, is just what happens when a primary or secondary alcohol is converted into either an alkyl chloride by reaction with SOCl<sub>2</sub> or an alkyl bromide by reaction with PBr<sub>3</sub> (**Section 10.5**).
>
> ![[ch11-031.webp|391]]
>
> Alternatively, an alcohol can be made more reactive toward nucleophilic substitution by treating it with para-toluenesulfonyl chloride to form a tosylate. As noted previously, tosylates are **even** more reactive than halides in nucleophilic substitutions. Note that tosylate formation does not change the configuration of the oxygen-bearing carbon because the C–O bond is not broken.
>
> ![[ch11-030.webp|359]]
>
> The one general exception to the rule that ethers don’t typically undergo S<sub>N</sub>2 reactions pertains to epoxides, the three-membered cyclic ethers that we saw in **Section 8.7**. Because of the angle strain in their three-membered ring, epoxides are much more reactive than other ethers. They react with aqueous acid to give 1,2-diols, as we saw in **Section 8.7**, and they react readily with many other nucleophiles as well. Propene oxide, for instance, reacts with HCl to give 1-chloro-2-propanol by an S<sub>N</sub>2 backside attack on the less hindered primary carbon atom. We’ll look at the process in more detail in **Section 18.5**.
>
> ![[ch11-029.webp|372]]
>
> > [!question]- Problem 11-6
> > Rank the following compounds in order of their expected reactivity toward S<sub>N</sub>2 reaction: CH<sub>3</sub>Br, CH<sub>3</sub>OTos, (CH<sub>3</sub>)<sub>3</sub>CCl, (CH<sub>3</sub>)<sub>2</sub>CHCl
> > ![[ch11-035.webp|520]]
> > ![[ch11-037.webp|520]]
> > ![[ch11-036.webp|520]]
> >
> > > [!book]- Book answer
> > > CH<sub>3</sub>OTos > CH<sub>3</sub>Br > (CH<sub>3</sub>)<sub>2</sub>CHCl > (CH<sub>3</sub>)<sub>3</sub>CCl
>
> The rates of S<sub>N</sub>2 reactions are strongly affected by the solvent. Protic solvents—those that contain an –OH or –NH group—are generally the worst for S<sub>N</sub>2 reactions, while polar aprotic solvents, which are polar but don’t have an –OH or –NH group, are the best.
>
> Protic solvents, such as methanol and ethanol, slow down S<sub>N</sub>2 reactions by **solvation** of the reactant nucleophile. The solvent molecules hydrogen-bond to the nucleophile and form a cage around it, thereby lowering its energy and reactivity.
>
> In contrast with protic solvents—which decrease the rates of S<sub>N</sub>2 reactions by lowering the ground-state energy of the nucleophile—polar aprotic solvents increase the rates of S<sub>N</sub>2 reactions by raising the ground-state energy of the nucleophile. Acetonitrile (CH<sub>3</sub>CN), dimethylformamide [(CH<sub>3</sub>)<sub>2</sub>NCHO, abbreviated DMF], and dimethyl sulfoxide [(CH<sub>3</sub>)<sub>2</sub>SO, abbreviated DMSO] are particularly useful. A solvent known as hexamethylphosphoramide {[(CH<sub>3</sub>)<sub>2</sub>N]<sub>3</sub>PO, abbreviated HMPA} can also be useful but it should only be handled with great care and not be allowed to touch the eyes or skin. These solvents can dissolve many salts because of their high polarity, but they tend to solvate metal cations rather than nucleophilic anions. As a result, the bare, unsolvated anions have a greater nucleophilicity and S<sub>N</sub>2 reactions take place at correspondingly increased rates. For instance, a rate increase of 200,000 has been observed on changing from methanol to HMPA for the reaction of azide ion with 1-bromobutane.
>
> > [!question]- Problem 11-7
> > Organic solvents like benzene, ether, and chloroform are neither protic nor strongly polar. What effect would you expect these solvents to have on the reactivity of a nucleophile in S<sub>N</sub>2 reactions?
> > ![[ch11-034.webp|520]]
> > Steric hindrance raises the energy of the S<sub>N</sub>2 transition state, increasing ∆G<sup>‡</sup> and decreasing the reaction rate (**FIGURE 11.8**a). As a result, S<sub>N</sub>2 reactions are best for methyl and primary substrates. Secondary substrates react slowly, and tertiary substrates do not react by an S<sub>N</sub>2 mechanism. Basic, negatively charged nucleophiles are less stable and have a higher ground-state energy than neutral ones, decreasing ∆G<sup>‡</sup> and increasing the S<sub>N</sub>2 reaction rate (**FIGURE**
> > ![[ch11-033.webp|520]]
> >
> > > [!book]- Book answer
> > > Similar to protic solvents
>
> The effects on S<sub>N</sub>2 reactions of the four variables—substrate structure, nucleophile, leaving group, and solvent—are summarized in the following statements and in the energy diagrams of **FIGURE 11.8**:
>
> **Substrate**
>
> #### Nucleophile
>
> #### Leaving
>
> Good leaving groups (more stable anions) lower the energy of the transition state, decreasing ∆G<sup>‡</sup> and increasing the S<sub>N</sub>2 reaction rate (**FIGURE 11.8**c).
>
> #### group
>
> #### Solvent
>
> Protic solvents solvate the nucleophile, thereby lowering its ground-state energy, increasing ∆G<sup>‡</sup>, and decreasing the S<sub>N</sub>2 reaction rate. Polar aprotic solvents surround the accompanying cation but not the nucleophilic anion, thereby raising the ground-state energy of the nucleophile, decreasing ∆G<sup>‡</sup>, and increasing the reaction rate (**FIGURE**
>
> ![[ch11-038.webp|49]]
>
> > [!figure] FIGURE 11.8
> > ![[ch11-040.webp|557]]
> > Energy diagrams showing the effects of (a) substrate, (b) nucleophile, (c) leaving group, and (d) solvent on SN2 reaction rates. Substrate and leaving group effects are felt primarily in the transition state. Nucleophile and solvent effects are felt primarily in the reactant ground state.


## 11.4 The SN1 Reaction

> [!sec]- Read 11.4
> Most nucleophilic substitutions take place by the S<sub>N</sub>2 pathway just discussed. The reaction is favored when carried out with an unhindered substrate and a negatively charged nucleophile in a polar aprotic solvent, but is disfavored when carried out with a hindered substrate and a neutral nucleophile in a protic solvent. You might therefore expect the reaction of a tertiary substrate (hindered) with water (neutral, protic) to be among the slowest of substitution reactions. Remarkably, however, the opposite is true. The reaction of the tertiary halide 2-bromo-2-methylpropane (CH<sub>3</sub>)<sub>3</sub>CBr with H<sub>2</sub>O to give the alcohol 2-methyl-2-propanol is more than 1 million times faster than the corresponding reaction of CH<sub>3</sub>Br to give methanol.
>
> ![[ch11-039.webp|390]]
>
> What’s going on here? A nucleophilic substitution reaction is occurring—a hydroxyl group is replacing a halogen—yet the reactivity order seems backward. These reactions can’t be taking place by the S<sub>N</sub>2 mechanism we’ve been discussing, so we must therefore conclude that they are occurring by an alternative substitution mechanism. This alternative mechanism is called the **S**<sub>N</sub>**1 reaction**, for substitution, nucleophilic, **unimolecular**. In contrast to the S<sub>N</sub>2 reaction of CH<sub>3</sub>Br with OH<sup>–</sup>, the S<sub>N</sub>1 reaction of (CH<sub>3</sub>)<sub>3</sub>CBr with H<sub>2</sub>O has a rate that depends only on the alkyl halide concentration and is independent of the H<sub>2</sub>O concentration. In other words, the process is a **first-order reaction**; the concentration of the nucleophile does not appear in the rate equation.
>
> ![[ch11-041.webp|309]]
>
> To explain this result, we need to know more about kinetics measurements. Many organic reactions occur in several steps, one of which usually has a higher-energy transition state than the others and is therefore slower. We call this step with the highest transition-state energy the **rate-limiting step**, or **rate-determining step**. No reaction can proceed faster than its rate-limiting step, which acts as a kind of traffic jam, or bottleneck. In the S<sub>N</sub>1 reaction of (CH<sub>3</sub>)<sub>3</sub>CBr with H<sub>2</sub>O, the fact that the nucleophile concentration does not appear in the first-order rate equation means that it is not involved in the rate-limiting step and must therefore be involved in some other, non-rate-limiting step. The mechanism shown in **FIGURE 11.9** accounts for these observations.
>
> #### FIGURE 11.9 MECHANISM
>
> ![[ch11-042.webp|479]]
>
> Unlike what occurs in an S<sub>N</sub>2 reaction, where the leaving group is displaced while the incoming nucleophile approaches, an S<sub>N</sub>1 reaction takes place by loss of the leaving group before the nucleophile approaches. 2-Bromo-2-methylpropane spontaneously dissociates to the tert-butyl carbocation (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup>, plus Br<sup>–</sup> in a slow, rate-limiting step, and the intermediate carbocation is then immediately trapped by the nucleophile water in a faster second step. Thus, water is not a reactant in the step whose rate is measured. The energy diagram is shown in **FIGURE 11.10**.
>
> > [!figure] FIGURE 11.10
> > ![[ch11-044.webp|361]]
> > An energy diagram for an SN1 reaction. The rate-limiting step is the spontaneous dissociation of the alkyl halide to give a carbocation intermediate. Reaction of the carbocation with a nucleophile then occurs in a second, faster step.
>
> Because an S<sub>N</sub>1 reaction occurs through a carbocation intermediate, its stereochemical outcome is different from that of an S<sub>N</sub>2 reaction. Carbocations, as we’ve seen, are planar, sp<sup>2</sup>-hybridized, and achiral. Thus, if we carry out an S<sub>N</sub>1 reaction on one enantiomer of a chiral reactant and go through an achiral carbocation intermediate, the product loses its optical activity (**Section 8.12**). That is, the symmetrical intermediate carbocation can react with a nucleophile equally well from either side, leading to a racemic, 50 : 50 mixture of enantiomers (**FIGURE 11.11**).
>
> > [!figure] FIGURE 11.11
> > ![[ch11-043.webp|526]]
> > Stereochemistry of the SN1 reaction. Because the reaction goes through an achiral intermediate, an enantiomerically pure reactant gives an optically inactive racemic product.
>
> The conclusion that S<sub>N</sub>1 reactions on enantiomerically pure substrates should give racemic products is nearly, but not exactly, what is found. In fact, few S<sub>N</sub>1 displacements occur with complete racemization. Most give a minor (0–20%) excess of inversion. The reaction of (R)-6-chloro-2,6-dimethyloctane with H<sub>2</sub>O, for example, leads to an alcohol product that is approximately 80% racemized and 20% inverted (80% R,S + 20% S is equivalent to 40% R + 60% S).
>
> ![[ch11-047.webp|537]]
>
> This lack of complete racemization in S<sub>N</sub>1 reactions is due to the fact that **ion pairs** are involved. According to this explanation, first proposed by Saul Winstein at UCLA, dissociation of the substrate occurs to give a structure in which the two ions are still loosely associated and in which the carbocation is effectively shielded from reaction on one side by the departing anion. If a certain amount of substitution occurs before the two ions fully diffuse apart, then a net inversion of configuration will be observed (**FIGURE 11.12**).
>
> > [!figure] FIGURE 11.12
> > ![[ch11-046.webp|589]]
> > Ion pairs in an SN1 reaction. The leaving group shields one side of the carbocation intermediate from reaction with the nucleophile, thereby leading to some inversion of configuration rather than complete racemization.
>
> > [!question]- Problem 11-8
> > What product(s) would you expect from reaction of (S)-3-chloro-3-methyloctane with acetic acid? Show the stereochemistry of both reactant and product.
> >
> > > [!mine]- My solution (worked)
> > > (S)-3-Chloro-3-methyloctane is a 3° halide and acetic acid is a weakly basic, protic nucleophile/solvent, so the reaction is **SN1**. The C–Cl bond ionises to a planar 3° carbocation, which is attacked by CH₃CO₂H on either face, then loses H⁺.
> > > ![[mol-e10f4440e4.svg|374]]
> > > *(S)-3-chloro-3-methyloctane*
> > > Product: **3-methyloctan-3-yl acetate as a (near) racemic mixture** of R and S (usually with a small excess of the inverted R product because of ion pairing).
> > > ![[mol-77955010c2.svg|410]]
> > > *(R)-3-methyloctan-3-yl acetate* ![[mol-f97ba12e50.svg|410]]
> > > *(S)-3-methyloctan-3-yl acetate*
> > > Some E1 alkenes (mainly 3-methyloct-3-ene and 3-methyloct-2-ene) also form.
>
> > [!question]- Problem 11-9
> > Among the many examples of S<sub>N</sub>1 reactions that occur with incomplete racemization, the optically pure tosylate of 2,2-dimethyl-1-phenyl-1-propanol ([α]<sub>D</sub> = –30.3) gives the corresponding acetate ([α]<sub>D</sub> = +5.3) when heated in acetic acid. If complete inversion had occurred, the optically pure acetate would have had [α]<sub>D</sub> = +53.6. What percentage racemization and what percentage inversion occurred in this reaction?
> > ![[ch11-045.webp|520]]
> >
> > > [!book]- Book answer
> > > 90.1% racemization, 9.9% inversion
>
> > [!question]- Problem 11-10
> > Assign configuration to the following substrate, and show the stereochemistry and identity of the product you would obtain by S<sub>N</sub>1 reaction with water (reddish brown = Br):
> > ![[ch11-050.webp|520]]
> >
> > > [!book]- Book answer
> > > ![[answers-135.webp|520]]


## 11.5 Characteristics of the SN1 Reaction

> [!sec]- Read 11.5
> Just as the S<sub>N</sub>2 reaction is strongly influenced by the structure of the substrate, the leaving group, the nucleophile, and the solvent, the S<sub>N</sub>1 reaction is similarly influenced. Factors that lower ∆G<sup>‡</sup>, either by lowering the energy level of the transition state or by raising the energy level of the ground state, favor faster S<sub>N</sub>1 reactions. Conversely, factors that raise ∆G<sup>‡</sup>, either by raising the energy level of the transition state or by lowering the energy level of the reactant, slow down the S<sub>N</sub>1 reaction.
>
> ![[ch11-048.webp|108]]
>
> According to the Hammond postulate (**Section 7.10**), any factor that stabilizes a high-energy intermediate also stabilizes the transition state leading to that intermediate. Because the rate-limiting step in an S<sub>N</sub>1 reaction is the spontaneous, unimolecular dissociation of the substrate to yield a carbocation, the reaction is favored whenever a stabilized carbocation intermediate is formed. The more stable the carbocation intermediate, the faster the S<sub>N</sub>1 reaction.
>
> We saw in **Section 7.9** that the stability order of alkyl carbocations is 3° > 2° > 1° > methyl. To this list we should also add the resonance-stabilized allyl and benzyl cations. Just as allylic radicals are unusually stable because the unpaired electron can be delocalized over an extended π orbital system (**Section 10.4**), so allylic and benzylic carbocations are unusually stable. (The word **benzylic** means “next to an aromatic ring.”) As **FIGURE** **11.13** indicates, an allylic cation has two resonance forms. In one form, the double bond is on the “left”; in the other form it’s on the “right.” A benzylic cation has five resonance forms, all of which contribute to the overall resonance hybrid.
>
> > [!figure] FIGURE 11.13
> > ![[ch11-049.webp|631]]
> > Resonance forms of allylic and benzylic carbocations. The positive charge is delocalized over the π system in both. Electron-poor atoms are indicated by blue arrows.
>
> Because of resonance stabilization, a primary allylic or benzylic carbocation is about as stable as a secondary alkyl carbocation, and a secondary allylic or benzylic carbocation is about as stable as a tertiary alkyl carbocation. This stability order of carbocations is the same as the order of S<sub>N</sub>1 reactivity for alkyl halides and tosylates.
>
> ![[ch11-055.webp|488]]
>
> We should also note parenthetically that primary allylic and benzylic substrates are particularly reactive in S<sub>N</sub>2 reactions as well as in S<sub>N</sub>1 reactions. Allylic and benzylic C–X bonds are about 50 kJ/mol (12 kcal/mol) weaker than the corresponding saturated bonds and are therefore more easily broken.
>
> ![[ch11-054.webp|352]]
>
> > [!question]- Problem 11-11
> > Rank the following substances in order of their expected S<sub>N</sub>1 reactivity:
> > ![[ch11-053.webp|520]]
> >
> > > [!book]- Book answer
> > > H<sub>2</sub>C ═ CHCH(Br)CH<sub>3</sub> > CH<sub>3</sub>CH(Br)CH<sub>3</sub> > CH<sub>3</sub>CH<sub>2</sub>Br > H<sub>2</sub>C ═ CHBr
>
> > [!question]- Problem 11-12
> > 3-Bromo-1-butene and 1-bromo-2-butene undergo S<sub>N</sub>1 reaction at nearly the same rate, even though one is a secondary halide and the other is primary. Explain.
> > ![[ch11-051.webp|520]]
> > ![[ch11-052.webp|520]]
> >
> > > [!book]- Book answer
> > > The same allylic carbocation intermediate is formed.
>
> We said during the discussion of S<sub>N</sub>2 reactivity that the best leaving groups are those that are most stable; that is, those that are the conjugate bases of strong acids. An identical reactivity order is found for the S<sub>N</sub>1 reaction because the leaving group is directly involved in the rate-limiting step. Thus, the S<sub>N</sub>1 reactivity order is
>
> Note that in the S<sub>N</sub>1 reaction, which is often carried out under acidic conditions, neutral water is sometimes the leaving group. This occurs, for example, when an alkyl halide is prepared from a tertiary alcohol by reaction with HBr or HCl (**Section 10.5**). As shown in **FIGURE 11.14**, the alcohol is first protonated and then spontaneously loses H<sub>2</sub>O to generate a carbocation, which reacts with halide ion to give the alkyl halide. Knowing that an S<sub>N</sub>1 reaction is involved in the conversion of alcohols to alkyl halides explains why the reaction works well only for tertiary alcohols. Tertiary alcohols react fastest because they give the most stable carbocation intermediates.
>
> #### FIGURE 11.14 MECHANISM
>
> ![[ch11-057.webp|480]]
>
> ![[ch11-058.webp|121]]
>
> The nature of the nucleophile plays a major role in the S<sub>N</sub>2 reaction but does not affect an S<sub>N</sub>1 reaction. Because the S<sub>N</sub>1 reaction occurs through a rate-limiting step in which the added nucleophile has no part, the nucleophile can’t affect the reaction rate. The reaction of 2-methyl-2-propanol with HX, for instance, occurs at the same rate regardless of whether X is Cl, Br, or I. Furthermore, neutral nucleophiles are just as effective as negatively charged ones, so S<sub>N</sub>1 reactions frequently occur under neutral or acidic conditions.
>
> ![[ch11-056.webp|319]]
>
> ![[ch11-059.webp|91]]
>
> What about the solvent? Do solvents have the same effect in S<sub>N</sub>1 reactions that they have in S<sub>N</sub>2 reactions? The answer is both yes and no. Yes, solvents have a large effect on S<sub>N</sub>1 reactions, but no, the reasons for the effects on S<sub>N</sub>1 and S<sub>N</sub>2 reactions are not the same. Solvent effects in the S<sub>N</sub>2 reaction are due largely to stabilization or destabilization of the nucleophile reactant, while solvent effects in the S<sub>N</sub>1 reaction are due largely to stabilization or destabilization of the transition state.
>
> The Hammond postulate says that any factor stabilizing the intermediate carbocation should increase the rate of an S<sub>N</sub>1 reaction. Solvation of the carbocation—the interaction of the ion with solvent molecules—has such an effect. Solvent molecules orient around the carbocation so that the electron-rich ends of the solvent dipoles face the positive charge (**FIGURE 11.15**), thereby lowering the energy of the ion and favoring its formation.
>
> > [!figure] FIGURE 11.15
> > ![[ch11-060.webp|140]]
> > Solvation of a carbocation by water. The electron-rich oxygen atoms of solvent molecules orient around the positively charged carbocation and thereby stabilize it.
>
> The properties of a solvent that contribute to its ability to stabilize ions by solvation are related to the solvent’s polarity. S<sub>N</sub>1 reactions take place much more rapidly in strongly polar solvents, such as water and methanol, than in less polar solvents, such as ether and chloroform. In the reaction of 2-chloro-2-methylpropane, for example, a rate increase of 100,000 is observed upon going from ethanol (less polar) to water (more polar). The rate increases when going from a hydrocarbon solvent to water are so large they can’t be measured accurately.
>
> ![[ch11-061.webp|378]]
>
> It should be emphasized again that both the S<sub>N</sub>1 and the S<sub>N</sub>2 reaction show solvent effects, but that they do so for different reasons. S<sub>N</sub>2 reactions are disfavored in protic solvents because the ground-state energy of the nucleophile is lowered by solvation. S<sub>N</sub>1 reactions are favored in protic solvents because the transition-state energy leading to carbocation intermediate is lowered by solvation.
>
> ![[ch11-063.webp|311]]
>
> The effects on S<sub>N</sub>1 reactions of the four variables—substrate, leaving group, nucleophile, and solvent—are summarized in the following statements:
>
> **Substrate**
>
> The best substrates yield the most stable carbocations. As a result, S<sub>N</sub>1 reactions are best for tertiary, allylic, and benzylic halides.
>
> #### Leaving
>
> Good leaving groups increase the reaction rate by lowering the energy level of the
>
> #### group
>
> transition state for carbocation formation.
>
> #### Nucleophile
>
> The nucleophile must be nonbasic to prevent a competitive elimination of HX (**Section** **11.7**), but otherwise does not affect the reaction rate. Neutral nucleophiles work well.
>
> #### Solvent
>
> Polar solvents stabilize the carbocation intermediate by solvation, thereby increasing the reaction rate.
>
> ![[ch11-062.webp|39]]
>
> > [!worked] Worked Example 11.2: Predicting the Mechanism of a Nucleophilic Substitution Reaction
> > Predict whether each of the following substitution reactions is likely to be S<sub>N</sub>1 or S<sub>N</sub>2:
> >
> > ![[ch11-067.webp|380]]
> >
> > **Strategy**
> >
> > Look at the substrate, leaving group, nucleophile, and solvent. Then decide from the summaries at the ends of **Section 11.3** and **Section 11.5** whether an S<sub>N</sub>1 or an S<sub>N</sub>2 reaction is favored. S<sub>N</sub>1 reactions are favored by tertiary, allylic, or benzylic substrates, by good leaving groups, by nonbasic nucleophiles, and by protic solvents. S<sub>N</sub>2 reactions are favored by primary substrates, by good leaving groups, by good nucleophiles, and by polar aprotic solvents.
> >
> > **Solution**
> >
> > **(a)** This is likely to be an S<sub>N</sub>1 reaction because the substrate is secondary and benzylic, the nucleophile is weakly basic, and the solvent is protic.
> >
> > **(b)** This is likely to be an S<sub>N</sub>2 reaction because the substrate is primary, the nucleophile is a good one, and the solvent is polar aprotic.
> >
>
> > [!question]- Problem 11-13
> > Predict whether each of the following substitution reactions is likely to be S<sub>N</sub>1 or S<sub>N</sub>2:
> > **(a)**
> > ![[ch11-066.webp|520]]
> > **(b)**
> > ![[ch11-065.webp|520]]
> > ![[ch11-064.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)** S<sub>N</sub>1 **(b)** S<sub>N</sub>2


## 11.6 Biological Substitution Reactions

> [!sec]- Read 11.6
> Both S<sub>N</sub>1 and S<sub>N</sub>2 reactions are common in biological chemistry, particularly in the pathways for biosynthesis of the many thousands of plant-derived substances called terpenoids, which we saw briefly in the **Chapter 8**
>
> the substrate in a biological substitution reaction is usually an organodiphosphate rather than an alkyl halide. Thus, the leaving group is the diphosphate ion, abbreviated PP<sub>i</sub>, rather than a halide ion. In fact, it’s useful to think of the diphosphate group as the “biological equivalent” of a halide. The dissociation of an organodiphosphate in a biological reaction is typically assisted by complexation to a divalent metal cation such as Mg<sup>2+</sup> to help neutralize charge and make the diphosphate a better leaving group.
>
> ![[ch11-069.webp|330]]
>
> As an example, two S<sub>N</sub>1 reactions occur during the biosynthesis of geraniol, a fragrant alcohol found in roses and used in perfumery. Geraniol biosynthesis begins with dissociation of dimethylallyl diphosphate to give an allylic carbocation, which reacts with isopentenyl diphosphate (**FIGURE 11.16**). From the viewpoint of isopentenyl diphosphate, the reaction is an electrophilic alkene addition, but from the viewpoint of dimethylallyl diphosphate, the process is an S<sub>N</sub>1 reaction in which the carbocation intermediate reacts with a double bond as the nucleophile.
>
> > [!figure] FIGURE 11.16
> > ![[ch11-068.webp|506]]
> > Biosynthesis of geraniol from dimethylallyl diphosphate. Two SN1 reactions occur, both with diphosphate ion as the leaving group.
>
> Following this initial S<sub>N</sub>1 reaction, loss of the pro-R hydrogen gives geranyl diphosphate, itself an allylic diphosphate that dissociates a second time. Reaction of the geranyl carbocation with water in a second S<sub>N</sub>1 reaction, followed by loss of a proton, then yields geraniol.
>
> As another example, S<sub>N</sub>2 reactions are involved in almost all biological methylations, which transfer a –CH<sub>3</sub> group from an electrophilic donor to a nucleophile. The donor is S-adenosylmethionine (abbreviated SAM), which contains a positively charged sulfur (a sulfonium ion, **Section 5.12**), and the leaving group is the neutral S-adenosylhomocysteine molecule. In the biosynthesis of epinephrine (adrenaline) from norepinephrine, for instance, the nucleophilic nitrogen atom of norepinephrine attacks the electrophilic methyl carbon atom of S-adenosylmethionine in an S<sub>N</sub>2 reaction, displacing S-adenosylhomocysteine (**FIGURE 11.17**). In effect, S-adenosylmethionine is simply a biological equivalent of CH<sub>3</sub>Cl.
>
> > [!figure] FIGURE 11.17
> > ![[ch11-072.webp|530]]
> > The biosynthesis of epinephrine from norepinephrine occurs by an SN2 reaction with S-adenosylmethionine.
>
> > [!question]- Problem 11-14
> > Review the mechanism of geraniol biosynthesis shown in Figure 11.16, and propose a mechanism for the biosynthesis of limonene from linalyl diphosphate.
> > ![[ch11-071.webp|520]]
> > ![[ch11-070.webp|520]]
> >
> > > [!book]- Book answer
> > > ![[answers-134.webp|520]]


## 11.7 Elimination Reactions: Zaitsev’s Rule

> [!sec]- Read 11.7
> We said at the beginning of this chapter that two kinds of reactions can take place when a nucleophile/Lewis base reacts with an alkyl halide. The nucleophile can either substitute for the halide by reaction at carbon or can cause elimination of HX by reaction at a neighboring hydrogen:
>
> Elimination reactions are more complex than substitution reactions for several reasons. One is the problem of regiochemistry. What product results by loss of HX from an unsymmetrical halide? In fact, elimination reactions almost always give mixtures of alkene products, and the best we can usually do is to predict which will be the major product.
>
> According to **Zaitsev’s rule**, formulated in 1875 by the Russian chemist Alexander Zaitsev, base-induced elimination reactions generally (although not always) give the more stable alkene product—that is, the alkene with more alkyl substituents on the double-bond carbons. In the following two cases, for example, the more highly substituted alkene product predominates.
>
> #### ZAITSEV’S RULE
>
> In the elimination of HX from an alkyl halide, the more highly substituted alkene product predominates.
>
> ![[ch11-074.webp|422]]
>
> Another factor that complicates a study of elimination reactions is that they can take place by different mechanisms, just as substitutions can. We’ll consider three of the most common mechanisms—the E1, E2, and E1cB reactions—which differ in the timing of C–H and C–X bond-breaking.
>
> In the E1 reaction, the C–X bond breaks first to give a carbocation intermediate, which undergoes subsequent base abstraction of H<sup>+</sup> to yield the alkene. In the E2 reaction, base-induced C–H bond cleavage is simultaneous with C–X bond cleavage, giving the alkene in a single step. In the E1cB reaction (cB for “conjugate base”), base abstraction of the proton occurs first, giving a carbanion (R**:**<sup>–</sup>) intermediate. This anion, the conjugate base of the reactant “acid,” then undergoes loss of X<sup>–</sup> in a subsequent step to give the alkene. All three mechanisms occur frequently in the laboratory, but the E1cB mechanism predominates in biological pathways.
>
> ![[ch11-073.webp|357]]
>
> ![[ch11-082.webp|39]]
>
> > [!worked] Worked Example 11.3: Predicting the Product of an Elimination Reaction
> > What product would you expect from reaction of 1-chloro-1-methylcyclohexane with KOH in ethanol?
> >
> > ![[ch11-075.webp|166]]
> >
> > **Strategy**
> >
> > Treatment of an alkyl halide with a strong base such as KOH yields an alkene. To find the products in a specific case, locate the hydrogen atoms on each carbon next to the leaving group, and then generate the potential alkene products by removing HX in as many ways as possible. The major product will be the one that has the most highly substituted double bond—in this case, 1-methylcyclohexene.
> >
> > **Solution**
> >
> > ![[ch11-076.webp|402]]
> >
>
> > [!question]- Problem 11-15
> > Ignoring double-bond stereochemistry, what products would you expect from elimination reactions of the following alkyl halides? Which product will be the major product in each case?
> > **(a)**
> > **(b)**
> > **(c)**
> > ![[ch11-077.webp|520]]
> > ![[ch11-078.webp|520]]
> > ![[ch11-079.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)** Major: 2-methyl-2-pentene; minor: 4-methyl-2-pentene
> > > **(b)** Major: 2,3,5-trimethyl-2-hexene; minor: 2,3,5-trimethyl-3-hexene and 2-isopropyl-4-methyl-1-pentene
> > > **(c)** Major: ethylidenecyclohexane; minor: cyclohexylethylene
>
> > [!question]- Problem 11-16
> > What alkyl halides might the following alkenes have been made from?
> > **(a)**
> > **(b)**
> > ![[ch11-080.webp|520]]
> > ![[ch11-081.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)** 1-Bromo-3,6-dimethylheptane **(b)** 4-Bromo-1,2-dimethylcyclopentane


## 11.8 The E2 Reaction and the Deuterium Isotope Effect

> [!sec]- Read 11.8
> The **E2 reaction** (for elimination, bimolecular) occurs when an alkyl halide is treated with a strong base, such as hydroxide ion or alkoxide ion (RO<sup>–</sup>). It is the most commonly occurring pathway for elimination and can be formulated as shown in **FIGURE 11.18**.
>
> #### FIGURE 11.18 MECHANISM
>
> ![[ch11-083.webp|479]]
>
> Like the S<sub>N</sub>2 reaction, the E2 reaction takes place in one step without intermediates. As the base begins to abstract H<sup>+</sup> from a carbon next to the leaving group, the C–H bond begins to break, a
>
> bond begins to form, and the leaving group begins to depart, taking with it the electron pair from the C–X bond. Among the pieces of evidence supporting this mechanism is the fact that E2 reactions show second-order kinetics and follow the rate law: rate = k × [RX] × [Base]. That is, both the base and alkyl halide take part in the rate-limiting step.
>
> A second piece of evidence in support of the E2 mechanism is provided by a phenomenon known as the **deuterium isotope effect**. For reasons that we won’t go into, a carbon–hydrogen bond is weaker by about 5 kJ/mol (1.2 kcal/mol) than the corresponding carbon–deuterium bond. Thus, a C–H bond is more easily broken than an equivalent C–D bond, and the rate of C–H bond cleavage is faster. For instance, the base-induced elimination of HBr from 1-bromo-2-phenylethane proceeds 7.11 times faster than the corresponding elimination of DBr from 1-bromo-2, 2-dideuterio-2-phenylethane. This result tells us that the C–H (or C–D) bond is broken in the rate-limiting step, consistent with our picture of the E2 reaction as a one-step process. If it were otherwise, we wouldn’t observe a rate difference.
>
> ![[ch11-084.webp|267]]
>
> Yet a third piece of mechanistic evidence involves the stereochemistry of E2 eliminations. As shown by a large number of experiments, E2 reactions occur with **periplanar** geometry, meaning that all four reacting atoms—the hydrogen, the two carbons, and the leaving group—lie in the same plane. Two such geometries are possible: **syn periplanar** geometry, in which the H and the X are on the same side of the molecule, and **anti** **periplanar** geometry, in which the H and the X are on opposite sides of the molecule. Of the two, anti periplanar geometry is energetically preferred because it allows the substituents on the two carbons to adopt a staggered relationship, whereas syn geometry requires that the substituents be eclipsed.
>
> ![[ch11-087.webp|282]]
>
> What’s so special about periplanar geometry? Because the sp<sup>3</sup> σ orbitals in the reactant C–H and C–X bonds must overlap and become p π orbitals in the alkene product, there must also be some overlap in the transition state. This can occur most easily if all the orbitals are in the same plane to begin with—that is, if they’re periplanar (**FIGURE 11.19**).
>
> > [!figure] FIGURE 11.19
> > ![[ch11-086.webp|623]]
> > The transition state for the E2 reaction of an alkyl halide with base. Overlap of the developing p orbitals in the transition state requires periplanar geometry of the reactant.
>
> You can think of E2 elimination reactions with periplanar geometry as being similar to S<sub>N</sub>2 reactions with 180° geometry. In an S<sub>N</sub>2 reaction, an electron pair from the incoming nucleophile pushes out the leaving group on the opposite side of the molecule. In an E2 reaction, an electron pair from a neighboring C–H bond also pushes out the leaving group on the opposite side of the molecule.
>
> ![[ch11-085.webp|313]]
>
> Anti periplanar geometry for E2 eliminations has specific stereochemical consequences that provide strong evidence for the proposed mechanism. To take just one example, meso-1,2-dibromo-1,2-diphenylethane undergoes E2 elimination on treatment with base to give only the E alkene. None of the isomeric Z alkene is formed because the transition state leading to the Z alkene would have to have syn periplanar geometry and would thus be higher in energy.
>
> ![[ch11-088.webp|500]]
>
> ![[ch11-091.webp|39]]
>
> > [!worked] Worked Example 11.4: Predicting the Double-Bond Stereochemistry of the Product in an E2 Reaction
> > What
> >
> > stereochemistry
> >
> > do
> >
> > you
> >
> > expect
> >
> > for
> >
> > the
> >
> > alkene
> >
> > obtained
> >
> > by
> >
> > E2
> >
> > elimination
> >
> > of (1S,2S)-1,2-dibromo-1,2-diphenylethane?
> >
> > **Strategy**
> >
> > Draw (1S,2S)-1,2-dibromo-1,2-diphenylethane so that you can see its stereochemistry and so that the –H and –Br groups to be eliminated are anti periplanar. Then carry out the elimination while keeping all substituents in approximately the same positions, and see what alkene results.
> >
> > **Solution**
> >
> > Anti periplanar elimination of HBr gives (Z)-1-bromo-1,2-diphenylethylene.
> >
> > ![[ch11-089.webp|240]]
> >
>
> > [!question]- Problem 11-17
> > What stereochemistry do you expect for the alkene obtained by E2 elimination of (1R,2R)-1,2-dibromo-1,2-diphenylethane? Draw a Newman projection of the reacting conformation.
> >
> > > [!book]- Book answer
> > > (Z)-1-Bromo-1,2-diphenylethylene
>
> > [!question]- Problem 11-18
> > What stereochemistry do you expect for the trisubstituted alkene obtained by E2 elimination of the following alkyl halide on treatment with KOH? (reddish brown = Br.)
> > ![[ch11-090.webp|520]]
> >
> > > [!book]- Book answer
> > > (Z)-3-Methyl-2-pentene


## 11.9 The E2 Reaction and Cyclohexane Conformation

> [!sec]- Read 11.9
> Anti periplanar geometry for E2 reactions is particularly important in cyclohexane rings, where chair geometry forces a rigid relationship between the substituents on neighboring carbon atoms (**Section 4.8**). The anti periplanar requirement for E2 reactions overrides Zaitsev’s rule and can be met in cyclohexanes only if the hydrogen and the leaving group are trans diaxial (**FIGURE 11.20**). If either the leaving group or the hydrogen is equatorial, E2 elimination can’t occur.
>
> > [!figure] FIGURE 11.20
> > ![[ch11-093.webp|399]]
> > The geometric requirement for an E2 reaction in a substituted cyclohexane. The leaving group and the hydrogen must both be axial for anti periplanar elimination to occur.
>
> The elimination of HCl from the isomeric menthyl and neomenthyl chlorides shown in **FIGURE 11.21** gives a good illustration of this trans-diaxial requirement. Neomenthyl chloride undergoes elimination of HCl on reaction with ethoxide ion 200 times faster than menthyl chloride. Furthermore, neomenthyl chloride yields 3-menthene as the major alkene product, whereas menthyl chloride yields 2-menthene.
>
> > [!figure] FIGURE 11.21
> > ![[ch11-092.webp|641]]
> > Dehydrochlorination of menthyl and neomenthyl chlorides. (a) Neomenthyl chloride loses HCl directly from its more stable conformation, but (b) menthyl chloride must first ring-flip to a higher energy conformation before HCl loss can occur. The abbreviation “Et” represents an ethyl group.
>
> The difference in reactivity between the isomeric menthyl chlorides is due to the difference in their conformations. Neomenthyl chloride has the conformation shown in **FIGURE 11.21**a, with the methyl and isopropyl groups equatorial and the chlorine axial—a perfect geometry for E2 elimination. Loss of the hydrogen atom at C4 occurs easily to yield the more substituted alkene product, 3-menthene, as predicted by Zaitsev’s rule.
>
> Menthyl chloride, by contrast, has a conformation in which all three substituents are equatorial (**FIGURE** **11.21**b). To achieve the necessary geometry for elimination, menthyl chloride must first ring-flip to a higher-energy chair conformation, in which all three substituents are axial. E2 elimination then occurs with loss of the only trans-diaxial hydrogen available, leading to the non-Zaitsev product 2-menthene. The net effect of the simple change in chlorine stereochemistry is a 200-fold change in reaction rate and a complete change of product. The chemistry of the molecule is controlled by its conformation.
>
> > [!question]- Problem 11-19
> > Which isomer would you expect to undergo E2 elimination faster, trans-1-bromo-4-tert-butylcyclohexane or cis-1-bromo-4-tert-butylcyclohexane? Draw each molecule in its more stable chair conformation, and explain your answer.
> > ![[ch11-095.webp|520]]
> > **FIGURE 11.22 MECHANISM**
> > ![[ch11-096.webp|520]]
> > ![[ch11-094.webp|520]]
> >
> > > [!book]- Book answer
> > > Cis isomer reacts faster because the bromine is axial.


## 11.10 The E1 and E1cB Reactions

> [!sec]- Read 11.10
> Just as the E2 reaction is analogous to the S<sub>N</sub>2 reaction, the S<sub>N</sub>1 reaction has a close analog called the **E1** **reaction** (for elimination, unimolecular). The E1 reaction can be formulated as shown in **FIGURE 11.22**, with the elimination of HCl from 2-chloro-2-methylpropane.
>
> E1 eliminations begin with the same unimolecular dissociation to give a carbocation that we saw in the S<sub>N</sub>1 reaction, but the dissociation is followed by loss of H<sup>+</sup> from the adjacent carbon rather than by substitution. In fact, the E1 and S<sub>N</sub>1 reactions normally occur together whenever an alkyl halide is treated in a protic solvent with a nonbasic nucleophile. Thus, the best E1 substrates are also the best S<sub>N</sub>1 substrates, and mixtures of substitution and elimination products are usually obtained. For example, when 2-chloro-2-methylpropane is warmed to 65 °C in 80% aqueous ethanol, a 64 : 36 mixture of 2-methyl-2-propanol (S<sub>N</sub>1) and 2-methylpropene (E1) results.
>
> Much evidence has been obtained in support of the E1 mechanism. For example, E1 reactions show first-order kinetics, consistent with a rate-limiting, unimolecular dissociation process. Furthermore, E1 reactions show no deuterium isotope effect because rupture of the C–H (or C–D) bond occurs after the rate-limiting step rather than during it. Thus, we can’t measure a rate difference between a deuterated and nondeuterated substrate.
>
> A final piece of evidence involves the stereochemistry of elimination. Unlike the E2 reaction, where anti periplanar geometry is required, there is no geometric requirement on the E1 reaction because the halide and the hydrogen are lost in separate steps. We might therefore expect to obtain the more stable (Zaitsev’s rule) product from E1 reaction, which is just what we find. To return to a familiar example, menthyl chloride loses HCl under E1 conditions in a polar solvent to give a mixture of alkenes in which the Zaitsev product, 3-menthene, predominates (**FIGURE 11.23**).
>
> > [!figure] FIGURE 11.23
> > ![[ch11-097.webp|534]]
> > Elimination reactions of menthyl chloride. E2 conditions (1, strong base in 100% ethanol) lead to 2-menthene through an anti periplanar elimination, whereas E1 conditions (2, dilute base in 80% aqueous ethanol) lead to a mixture of 2-menthene and 3-menthene.
>
> ![[ch11-099.webp|140]]
>
> In contrast to the E1 reaction, which involves a carbocation intermediate, the **E1cB reaction** takes place through a carbanion intermediate. Base-induced abstraction of a proton in a slow, rate-limiting step gives an anion, which expels a leaving group on the adjacent carbon. The reaction is particularly common in substrates that have a poor leaving group, such as –OH, two carbons removed from a carbonyl group, as in
>
> . The poor leaving group disfavors the alternative E1 and E2 possibilities, and the carbonyl group makes the adjacent hydrogen unusually acidic by resonance stabilization of the anion intermediate. We’ll look at this acidifying effect of a carbonyl group in **Section 22.5**.
>
> ![[ch11-098.webp|502]]


## 11.11 Biological Elimination Reactions

> [!sec]- Read 11.11
> All three elimination reactions—E2, E1, and E1cB—occur in biological pathways, but the E1cB mechanism is particularly common. The substrate is usually an alcohol rather than an alkyl halide, and the H atom removed is usually adjacent to a carbonyl group, just as in laboratory reactions. Thus, 3-hydroxy carbonyl compounds are frequently converted to unsaturated carbonyl compounds by elimination reactions. A typical example occurs during the biosynthesis of fats and oils when a 3-hydroxybutyryl thioester is dehydrated to the corresponding unsaturated (crotonyl) thioester. The base in this reaction is a histidine amino acid in the enzyme, and the loss of the –OH group is assisted by simultaneous protonation.
>
> ![[ch11-100.webp|445]]


## 11.12 A Summary of Reactivity: SN1, SN2, E1, E1cB, and E2

> [!sec]- Read 11.12
> S<sub>N</sub>1, S<sub>N</sub>2, E1, E1cB, E2—how can you keep it all straight and predict what will happen in any given case? Will substitution or elimination occur? Will the reaction be bimolecular or unimolecular? There are no rigid answers to these questions, but it’s possible to recognize some trends and make some generalizations.
>
> • **Primary alkyl halides**  S<sub>N</sub>2 substitution occurs if a good nucleophile is used, E2 elimination occurs if a strong, sterically hindered base is used, and E1cB elimination occurs if the leaving group is two carbons away from a carbonyl group.
>
> • **Secondary alkyl halides**  S<sub>N</sub>2 substitution occurs if a weakly basic nucleophile is used in a polar aprotic solvent, E2 elimination predominates if a strong base is used, and E1cB elimination takes place if the leaving group is two carbons away from a carbonyl group. Secondary allylic and benzylic alkyl halides can also undergo S<sub>N</sub>1 and E1 reactions if a weakly basic nucleophile is used in a protic solvent.
>
> • **Tertiary alkyl halides**  E2 elimination occurs when a base is used, but S<sub>N</sub>1 substitution and E1 elimination occur together under neutral conditions, such as in pure ethanol or water. E1cB elimination takes place if the leaving group is two carbons away from a carbonyl group.
>
> ![[ch11-103.webp|39]]
>
> > [!worked] Worked Example 11.5: Predicting the Product and Mechanism of Reactions
> > Tell whether each of the following reactions is likely to be S<sub>N</sub>1, S<sub>N</sub>2, E1, E1cB, or E2, and predict the product of each:
> >
> > ![[ch11-101.webp|394]]
> >
> > **Strategy**
> >
> > Look carefully in each reaction at the structure of the substrate, the leaving group, the nucleophile, and the solvent. Then decide from the preceding summary which kind of reaction is likely to be favored.
> >
> > **Solution**
> >
> > **(a)** A secondary, nonallylic substrate can undergo an S<sub>N</sub>2 reaction with a good nucleophile in a polar aprotic solvent but will undergo an E2 reaction on treatment with a strong base in a protic solvent. In this case, E2 reaction is likely to predominate.
> >
> > ![[ch11-102.webp|282]]
> >
> > **(b)** A secondary benzylic substrate can undergo an S<sub>N</sub>2 reaction on treatment with a nonbasic nucleophile in a polar aprotic solvent and will undergo an E2 reaction on treatment with a base. Under protic conditions, such as aqueous formic acid (HCO<sub>2</sub>H), an S<sub>N</sub>1 reaction is likely, along with some E1 reaction.
> >
> > ![[ch11-108.webp|392]]
> >
>
> > [!question]- Problem 11-20
> > Tell whether each of the following reactions is likely to be S<sub>N</sub>1, S<sub>N</sub>2, E1, E1cB, or E2:
> > **(a)**
> > ![[ch11-107.webp|520]]
> > **(b)**
> > ![[ch11-106.webp|520]]
> > **(c)**
> > ![[ch11-105.webp|520]]
> > **(d)**
> > ![[ch11-104.webp|520]]
> > ![[ch11-109.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)** S<sub>N</sub>2 **(b)** E2 **(c)** S<sub>N</sub>1 **(d)** E1cB


## Chemistry Matters

> [!sec]- Read Chemistry Matters
> #### Green Chemistry
>
> Organic chemistry in the 20th century changed the world, giving us new medicines, food preservatives, insecticides, adhesives, textiles, dyes, building materials, composites, and all manner of polymers. But these advances did not come without a cost: Almost every chemical process produces waste that must be dealt with, including reaction solvents and toxic by-products that might evaporate into the air or be leached into groundwater if not disposed of properly. Even apparently harmless by-products must be safely buried or otherwise sequestered. As always, there’s no such thing as a free lunch. With the good also comes the bad.
>
> It may never be possible to make organic chemistry completely benign, but awareness of the environmental problems caused by many chemical processes has grown dramatically in recent years, giving rise to a movement called green chemistry. Green chemistry is the design and implementation of chemical products and processes that reduce waste and attempt to eliminate the generation of hazardous substances. There are 12 principles of green chemistry:
>
> **Prevent waste** – Waste should be prevented rather than treated or cleaned up after it has been created. **Maximize atom economy** – Synthetic methods should maximize the incorporation of all materials used in a process into the final product so that waste is minimized. **Use less hazardous processes** – Synthetic methods should use reactants and generate wastes with minimal toxicity to health and the environment. **Design safer chemicals** – Chemical products should be designed to have minimal toxicity. **Use safer solvents** – Minimal use should be made of solvents, separation agents, and other auxiliary substances in a reaction. **Design for energy efficiency** – Energy requirements for chemical processes should be minimized, with reactions carried out at room temperature if possible. **Use renewable feedstocks** – Raw materials should come from renewable sources when feasible. **Minimize derivatives** – Syntheses should be designed with minimal use of protecting groups to avoid extra steps and reduce waste. **Use catalysis** – Reactions should be catalytic rather than stoichiometric. **Design for degradation** – Products should be designed to be biodegradable at the end of their useful lifetimes. **Monitor pollution in real time** – Processes should be monitored in real time for the formation of hazardous substances. **Prevent accidents** – Chemical substances and processes should minimize the potential for fires, explosions, or other accidents.
>
> The foregoing 12 principles may not all be met in most real-world applications, but they provide a worthy goal and they can make chemists think more carefully about the environmental implications of their work. Real success stories have occurred, and more are in progress. Approximately 7 million pounds per year of ibuprofen (6 billion tablets!) are now made by a “green” process that produces approximately 99% less waste than the process it replaces. Only three steps are needed, the anhydrous HF solvent used in the first step is recovered and reused, and the second and third steps are catalytic.
>
> ![[ch11-110.webp|565]]


## Key Terms

[[11 Definitions#anti periplanar|anti periplanar]], [[11 Definitions#benzylic|benzylic]], [[11 Definitions#bimolecular|bimolecular]], [[11 Definitions#deuterium isotope effect|deuterium isotope effect]], [[11 Definitions#E1 reaction|E1 reaction]], [[11 Definitions#E1cB reaction|E1cB reaction]], [[11 Definitions#E2 reaction|E2 reaction]], [[11 Definitions#first-order reaction|first-order reaction]], [[11 Definitions#ion pair|ion pair]], [[11 Definitions#kinetics|kinetics]], [[11 Definitions#leaving group|leaving group]], [[11 Definitions#nucleophilic substitution reaction|nucleophilic substitution reaction]], [[11 Definitions#periplanar|periplanar]], [[11 Definitions#rate-determining step|rate-determining step]], [[11 Definitions#rate-limiting step|rate-limiting step]], [[11 Definitions#second-order reaction|second-order reaction]], [[11 Definitions#SN1 reaction|SN1 reaction]], [[11 Definitions#SN2 reaction|SN2 reaction]], [[11 Definitions#solvation|solvation]], [[11 Definitions#syn periplanar|syn periplanar]], [[11 Definitions#tosylate|tosylate]], [[11 Definitions#unimolecular|unimolecular]], [[11 Definitions#Zaitsev’s rule|Zaitsev’s rule]]


## Summary

The reaction of an alkyl halide or tosylate with a nucleophile/base results either in substitution or in elimination. The resultant nucleophilic substitution and base-induced elimination reactions are two of the most widely occurring and versatile reaction types in organic chemistry, both in the laboratory and in biological pathways.

Nucleophilic substitutions are of two types: **S**<sub>N</sub>**2 reactions** and **S**<sub>N</sub>**1 reactions**. In the S<sub>N</sub>2 reaction, the entering nucleophile approaches the halide from a direction 180° away from the leaving group, resulting in an umbrella-like inversion of configuration at the carbon atom. The reaction is kinetically **second-order** and is strongly inhibited by increasing steric bulk of the reactants. Thus, S<sub>N</sub>2 reactions are favored for primary and secondary substrates.

In the S<sub>N</sub>1 reaction, the substrate spontaneously dissociates to a carbocation in a slow **rate-limiting step**, followed by a rapid reaction with the nucleophile. As a result, S<sub>N</sub>1 reactions are kinetically **first-order** and take place with substantial racemization of configuration at the carbon atom. They are most favored for tertiary substrates. Both S<sub>N</sub>1 and S<sub>N</sub>2 reactions occur in biological pathways, although the leaving group is typically a diphosphate ion rather than a halide.

Eliminations of alkyl halides to yield alkenes occur by three mechanisms: **E2 reactions**, **E1 reactions**, and **E1cB** **reactions**, which differ in the timing of C–H and C–X bond-breaking. In the E2 reaction, C–H and C–X bond-breaking occur simultaneously when a base abstracts H<sup>+</sup> from one carbon while the leaving group departs from the neighboring carbon. The reaction takes place preferentially through an **anti periplanar** transition state in which the four reacting atoms—hydrogen, two carbons, and leaving group—are in the same plane. The reaction shows **second-order kinetics** and a **deuterium isotope effect**, and occurs when a secondary or tertiary substrate is treated with a strong base. These elimination reactions usually give a mixture of alkene products in which the more highly substituted alkene predominates (**Zaitsev’s rule**).

In the E1 reaction, C–X bond-breaking occurs first. The substrate dissociates to yield a carbocation in the slow rate-limiting step before losing H<sup>+</sup> from an adjacent carbon in a second step. The reaction shows **first-** **order kinetics** and no deuterium isotope effect and occurs when a tertiary substrate reacts in polar, nonbasic solution.

In the E1cB reaction, C–H bond-breaking occurs first. A base abstracts a proton to give a carbanion, followed by loss of the leaving group from the adjacent carbon in a second step. The reaction is favored when the leaving group is two carbons removed from a carbonyl, which stabilizes the intermediate anion by resonance. Biological elimination reactions typically occur by this E1cB mechanism.

In general, substrates react in the following way:

![[ch11-116.webp|407]]


## Summary of Reactions

> [!sec]- Show the summary of reactions
> 1. Nucleophilic substitutions a. S<sub>N</sub>1 reaction of 3°, allylic, and benzylic halides (**Section 11.4** and **Section 11.5**)
>
> ![[ch11-115.webp|334]]
>
> b. S<sub>N</sub>2 reaction of 1° and simple 2° halides (**Section 11.2** and **Section 11.3**)
>
> ![[ch11-114.webp|263]]
>
> 2. Eliminations a. E1 reaction (**Section 11.10**)
>
> ![[ch11-113.webp|356]]
>
> b. E1cB reaction (**Section 11.10**)
>
> ![[ch11-112.webp|410]]
>
> c. E2 reaction (**Section 11.8**)
>
> ![[ch11-111.webp|275]]


---
End-of-chapter problems are in [[11 Practice Questions]].


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 11})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 11, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
