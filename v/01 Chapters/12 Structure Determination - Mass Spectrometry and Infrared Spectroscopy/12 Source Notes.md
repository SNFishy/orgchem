---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 12
page: "source"
title: "12 Structure Determination: Mass Spectrometry and Infrared Spectroscopy"
pdf_pages: [401, 434]
tags: ["oc/ch12", "oc/source"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 12"]]})
```

> [!tabs]
> **Source** [[12 Simple Notes|Simple]] [[12 Mechanisms|Mechanisms]] [[12 Flashcards|Flashcards]] [[12 Practice Questions|Questions]] [[12 Exam Paper|Paper]] [[12 Definitions|Defs]] [[12 Equations|Eqns]] [[11 Source Notes|◀ 11]] [[13 Source Notes|13 ▶]]

# 12 · Structure Determination: Mass Spectrometry and Infrared Spectroscopy

> [!lede]
> The book's own text for chapter 12, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 12, strip: true})
```

> [!hero] Chapter 12 · Source Notes
> Faithful notes of *Organic Chemistry* (OpenStax, McMurry, 10th ed.), PDF pages 401–434. Figures are crops of the book pages. Text © Rice University, CC BY-NC-SA 4.0.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 12, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 12})
```

## Contents
[[#12.1 Mass Spectrometry of Small Molecules: Magnetic-Sector Instruments|12.1]] · [[#12.2 Interpreting Mass Spectra|12.2]] · [[#12.3 Mass Spectrometry of Some Common Functional Groups|12.3]] · [[#12.4 Mass Spectrometry in Biological Chemistry: Time-of-Flight (TOF)|12.4]] · [[#12.5 Spectroscopy and the Electromagnetic Spectrum|12.5]] · [[#12.6 Infrared Spectroscopy|12.6]] · [[#12.7 Interpreting Infrared Spectra|12.7]] · [[#12.8 Infrared Spectra of Some Common Functional Groups|12.8]] · [[#Chemistry Matters|Chemistry Matters]] · [[#Key Terms|Key Terms]] · [[#Summary|Summary]]

> [!data] Data used in this chapter
> [[T3.3 Infra-red spectroscopy]] · [[T3.1 The electromagnetic spectrum]] · [[T1.6 Physical constants]] · [[T2.1 Atomic masses, sizes and abundances]] · [[T4.6 Bond lengths and bond energies]]

## Introduction

> [!sec]- Read the introduction
> > [!figure] FIGURE 12.1
> > ![[ch12-001.webp|720]]
> > More than a thousand different chemical compounds have been isolated from coffee. Their structures were determined using various spectroscopic techniques. (credit: modification of work "Coffee" by Rafael Saldaña/Flickr, CC BY 2.0)
>
> #### CHAPTER CONTENTS
>
> ![[ch12-003.webp|460]]
>
> ![[ch12-002.webp|135]]
>
> laboratory or large proteins and nucleic acids found in living organisms, is central to progress in chemistry and biochemistry. We can only scratch the surface of structure determination in this book, but after reading this and the following two chapters, you should have a good idea of the range of structural techniques available and of how and when each is used.
>
> Every time a reaction is run, the products must be identified, and every time a new compound is found in nature, its structure must be determined. Determining the structure of an organic compound was a difficult and time-consuming process until the mid-20th century, but powerful techniques and specialized instruments are now routinely used to simplify the problem. In this and the next two chapters, we’ll look at four such techniques—mass spectrometry (MS), infrared (IR) spectroscopy, ultraviolet spectroscopy (UV), and nuclear magnetic resonance spectroscopy (NMR)—and we’ll see the kind of information that can be obtained from each. **Mass spectrometry**
>
> What is the size and formula?
>
> #### Infrared spectroscopy
>
> What functional groups are present?
>
> #### Ultraviolet spectroscopy
>
> Is a conjugated π electron system present?
>
> #### Nuclear magnetic resonance spectroscopy
>
> What is the carbon–hydrogen framework?


## 12.1 Mass Spectrometry of Small Molecules: Magnetic-Sector Instruments

> [!sec]- Read 12.1
> At its simplest, **mass spectrometry (MS)** is a technique for measuring the mass, and therefore the molecular weight (MW), of a molecule. In addition, it’s often possible to gain structural information about a molecule by measuring the masses of the fragments produced when molecules are broken apart.
>
> More than 20 different kinds of commercial mass spectrometers are available depending on the intended application, but all have three basic parts: an ionization source in which sample molecules are given an electrical charge, a mass analyzer in which ions are separated by their mass-to-charge ratio, and a detector in which the separated ions are observed and counted.
>
> ![[ch12-005.webp|554]]
>
> Among the most common mass spectrometers used for routine purposes in the laboratory is the electron-impact, magnetic-sector instrument shown schematically in **FIGURE 12.2**. A small amount of sample is vaporized into the ionization source, where it is bombarded by a stream of high-energy electrons. The energy of the electron beam can be varied but is commonly around 70 electron volts (eV), or 6700 kJ/mol. When a high-energy electron strikes an organic molecule, it dislodges a valence electron from the molecule, producing a **cation radical**—cation because the molecule has lost an electron and now has a positive charge; radical because the molecule now has an odd number of electrons.
>
> ![[ch12-004.webp|189]]
>
> Electron bombardment transfers so much energy that most of the cation radicals fragment after formation. They break apart into smaller pieces, some of which retain the positive charge and some of which are neutral. The fragments then flow through a curved pipe in a strong magnetic field, which deflects them into different paths according to their mass-to-charge ratio (m/z). Neutral fragments are not deflected by the magnetic field and are lost on the walls of the pipe, but positively charged fragments are sorted by the mass spectrometer onto a detector, which records them as peaks at the various m/z ratios. Since the number of charges z on each ion is usually 1, the value of m/z for each ion is simply its mass m. Masses up to approximately 2500 atomic mass units (amu) can be analyzed by this type of instrument.
>
> > [!figure] FIGURE 12.2
> > ![[ch12-007.webp|468]]
> > Representation of an electron-ionization, magnetic-sector mass spectrometer. Molecules are ionized by collision with high- energy electrons, causing some of the molecules to fragment. Passage of the charged fragments through a magnetic field then sorts them according to their mass.
>
> Another common type of mass spectrometer uses what is called a **quadrupole mass analyzer**, which has a set of four solid rods is arranged parallel to the direction of the ion beam, with an oscillating electrostatic field is generated in the space between the rods. For a given field, only one m/z value will make it through the quadrupole region. The others will crash into the rods or the walls of the instrument and never reach the detector **FIGURE 12.3**.
>
> > [!figure] FIGURE 12.3
> > ![[ch12-006.webp|361]]
> > Representation of a quadrupole mass analyzer. Only ions of a certain m/z will reach the detector; other ions will collide with the rods.
>
> The mass spectrum of a compound is typically presented as a bar graph, with masses (m/z values) on the x axis and intensity, or relative abundance of ions of a given m/z striking the detector, on the y axis. The tallest peak, assigned an intensity of 100%, is called the **base peak**, and the peak that corresponds to the unfragmented cation radical is called the **precursor peak**, or the molecular ion (M<sup>+</sup>, or simply M). **FIGURE 12.4** shows the mass spectrum of propane.
>
> > [!figure] FIGURE 12.4
> > ![[ch12-009.webp|529]]
> > Mass spectrum of propane (C3H8; MW = 44).
>
> Mass spectral fragmentation patterns are usually complex, and the molecular ion is often not the base peak. The mass spectrum of propane in **FIGURE 12.4**, for instance, shows a molecular ion at m/z = 44 that is only about 30% as high as the base peak at m/z = 29. In addition, many other fragment ions are present.


## 12.2 Interpreting Mass Spectra

> [!sec]- Read 12.2
> What kinds of information can we get from a mass spectrum? The most obvious information is the molecular weight of the sample, which in itself can be invaluable. If we were given samples of hexane (MW = 86), 1-hexene (MW = 84), and 1-hexyne (MW = 82), for example, mass spectrometry would easily distinguish them.
>
> Some instruments, called double-focusing mass spectrometers, have two magnetic sectors in their mass analyzers, giving these spectrometers have such high resolution that they provide mass measurements accurate to 5 ppm, or about 0.0005 amu, making it possible to distinguish between two formulas with the same nominal mass. For example, both C<sub>5</sub>H<sub>12</sub> and C<sub>4</sub>H<sub>8</sub>O have MW = 72, but they differ slightly beyond the decimal point: C<sub>5</sub>H<sub>12</sub> has an exact mass of 72.0939 amu, whereas C<sub>4</sub>H<sub>8</sub>O has an exact mass of 72.0575 amu. A high-resolution instrument can easily distinguish between them. Note, however, that exact mass measurements refer to molecules with specific isotopic compositions. Thus, the sum of the exact atomic masses of the specific isotopes in a molecule is measured—1.007 83 amu for <sup>1</sup>H, 12.000 00 amu for <sup>12</sup>C, 14.003 07 amu for <sup>14</sup>N, 15.994 91 amu for <sup>16</sup>O, and so on—rather than the sum of the average atomic masses of elements, as found on a periodic table. Unfortunately, not every compound shows a molecular ion in its electron-impact mass spectrum. Although M<sup>+</sup> is usually easy to identify if it’s abundant, some compounds, such as 2,2-dimethylpropane, fragment so easily that no molecular ion is observed (**FIGURE 12.5**). In such cases, alternative “soft” ionization methods that don’t use electron bombardment can prevent or minimize fragmentation (see Section 12.4).
>
> > [!figure] FIGURE 12.5
> > ![[ch12-008.webp|527]]
> > Mass spectrum of 2,2-dimethylpropane (C5H12; MW = 72). No molecular ion is observed when electron-impact ionization is used. What do you think is the formula and structure of the M+ peak at m/z = 57?
>
> Knowing the molecular weight makes it possible to narrow considerably the choices of molecular formula. For example, if the mass spectrum of an unknown compound shows a molecular ion at m/z = 110, the molecular formula is likely to be C<sub>8</sub>H<sub>14</sub>, C<sub>7</sub>H<sub>10</sub>O, C<sub>6</sub>H<sub>6</sub>O<sub>2</sub>, or C<sub>6</sub>H<sub>10</sub>N<sub>2</sub>. There are always a number of molecular formulas possible for all but the lowest molecular weights, and a computer can easily generate a list of the choices. A further point about mass spectrometry, noticeable in the spectra of both propane (**FIGURE 12.4**) and 2,2-dimethylpropane (**FIGURE 12.5**), is that the peak for the molecular ion is not at the highest m/z value. There is also a small peak at M + 1 due to the presence of different isotopes in the molecules. Although <sup>12</sup>C is the most abundant carbon isotope, a small amount (1.10% natural abundance) of <sup>13</sup>C is also present. Thus, a certain percentage of the molecules analyzed in the mass spectrometer are likely to contain a <sup>13</sup>C atom, giving rise to the observed M + 1 peak. In addition, a small amount of <sup>2</sup>H (deuterium; 0.015% natural abundance) is present, making a further contribution to the M + 1 peak.
>
> Mass spectrometry would be useful even if molecular weight and formula were the only information that could be obtained, but in fact it provides much more. For one thing, the mass spectrum of a compound serves as a kind of “molecular fingerprint.” Every organic compound fragments in a unique way depending on its structure, and the likelihood of two compounds having identical mass spectra is small. Thus, it’s sometimes possible to identify an unknown by computer-based matching of its mass spectrum to one of the more than 785,061 searchable spectra recorded in a database called the Registry of Mass Spectral Data.
>
> It’s also possible to derive structural information about a molecule by interpreting its fragmentation pattern. Fragmentation occurs when the high-energy cation radical flies apart by spontaneous cleavage of a chemical bond. One of the two fragments retains the positive charge and is a carbocation, while the other fragment is a neutral radical.
>
> Not surprisingly, the positive charge often remains with the fragment that is best able to stabilize it. In other words, a relatively stable carbocation is often formed during fragmentation. For example, 2,2-dimethylpropane tends to fragment in such a way that the positive charge remains with the tert-butyl group. 2,2-Dimethylpropane therefore has a base peak at m/z = 57, corresponding to C<sub>4</sub>H<sub>9</sub><sup>+</sup> (**FIGURE 12.5**).
>
> ![[ch12-011.webp|279]]
>
> Because mass-spectral fragmentation patterns are usually complex, it’s often difficult to assign structures to fragment ions. Most hydrocarbons fragment in many ways, as demonstrated by the mass spectrum of hexane in **FIGURE 12.6**. The hexane spectrum shows a moderately abundant molecular ion at m/z = 86 and fragment ions at m/z = 71, 57, 43, and 29. Since all the carbon–carbon bonds of hexane are electronically similar, all break to a similar extent, giving rise to the observed mixture of ions.
>
> > [!figure] FIGURE 12.6
> > ![[ch12-010.webp|526]]
> > Mass spectrum of hexane (C6H14; MW = 86). The base peak is at m/z = 57, and numerous other ions are present.
>
> **FIGURE 12.7** shows how the hexane fragments might arise. The loss of a methyl radical (CH<sub>3</sub>, M = 15) from the hexane cation radical (M<sup>+</sup> = 86) gives rise to a fragment of mass 86 – 15 = 71; the loss of an ethyl radical (C<sub>2</sub>H<sub>5</sub>, M = 29) accounts for a fragment of mass 86 – 29 = 57; the loss of a propyl radical (C<sub>3</sub>H<sub>7</sub>, M = 43) accounts for a fragment of mass 86 – 43 = 43; and the loss of a butyl radical accounts for a fragment of mass 29. With practice, it’s sometimes possible to analyze the fragmentation pattern of an unknown compound and work backward to a structure that is compatible with the data.
>
> > [!figure] FIGURE 12.7
> > ![[ch12-012.webp|463]]
> > Fragmentation of hexane in a mass spectrometer.
>
> We’ll see in the next section and in later chapters that specific functional groups, such as alcohols, ketones, aldehydes, and amines, show specific kinds of mass spectral fragmentations that can be interpreted to provide structural information.
>
> ![[ch12-014.webp|39]]
>
> > [!worked] Worked Example 12.1: Using Mass Spectra to Identify Compounds
> > Assume that you have two unlabeled samples, one of methylcyclohexane and the other of ethylcyclopentane. How could you use mass spectrometry to tell them apart? The mass spectra of both are shown in **FIGURE 12.8**.
> >
> > ![[ch12-013.webp|457]]
> > *FIGURE 12.8 Mass spectra of unlabeled samples A and B for Worked Example 12.1 .*
> >
> > **Strategy**
> >
> > Look at the possible structures and decide on how they differ. Then think about how any of these differences in structure might give rise to differences in mass spectra. Methyl cyclohexane, for instance, has a –CH<sub>3</sub> group, and ethylcyclopentane has a –CH<sub>2</sub>CH<sub>3</sub> group, which should affect the fragmentation patterns.
> >
> > **Solution**
> >
> > Both mass spectra show molecular ions at M<sup>+</sup> = 98, corresponding to C<sub>7</sub>H<sub>14</sub>, but they differ in their fragmentation patterns. Sample **A** has its base peak at m/z = 69, corresponding to the loss of a CH<sub>2</sub>CH<sub>3</sub> group (29 mass units), but **B** has a rather small peak at m/z = 69. Sample **B** shows a base peak at m/z = 83, corresponding to the loss of a CH<sub>3</sub> group (15 mass units), but sample **A** has only a small peak at m/z = 83. We can therefore be reasonably certain that **A** is ethylcyclopentane and **B** is methylcyclohexane.
> >
>
> > [!question]- Problem 12-1
> > The sex hormone testosterone contains only C, H, and O and has a mass of 288.2089 amu, as determined by high-resolution mass spectrometry. What is the likely molecular formula of testosterone?
> >
> > > [!book]- Book answer
> > > C<sub>19</sub>H<sub>28</sub>O<sub>2</sub>
>
> > [!question]- Problem 12-2
> > Two mass spectra are shown in Figure 12.9. One spectrum is that of 2-methyl-2-pentene; the other is of 2-hexene. Which is which? Explain.
> > **(a)**
> > ![[ch12-015.webp|520]]
> > **(b)** **FIGURE 12.9** Mass spectra for Problem 12-2.
> > ![[ch12-016.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)** 2-Methyl-2-pentene **(b)** 2-Hexene


## 12.3 Mass Spectrometry of Some Common Functional Groups

> [!sec]- Read 12.3
> As each functional group is discussed in future chapters, mass-spectral fragmentations characteristic of that group will be described. As a preview, though, we’ll point out some distinguishing features of several common functional groups.
>
> Alcohols undergo fragmentation in a mass spectrometer by two pathways: alpha cleavage and dehydration. In the α-cleavage pathway, a C–C bond nearest the hydroxyl group is broken, yielding a neutral radical plus a resonance-stabilized, oxygen-containing cation. This type of fragmentation is seen in the spectrum of 2-pentanol in **FIGURE 12.10**.
>
> > [!figure] FIGURE 12.10
> > ![[ch12-021.webp|477]]
> > Mass spectrum of 2-pentanol.
>
> ![[ch12-020.webp|392]]
>
> In the dehydration pathway, water is eliminated, yielding an alkene radical cation with a mass 18 amu less than M<sup>+</sup>. For simplicity, we have drawn the dehydration below as an E2-type process. Often the hydrogen that is lost is not beta to the hydroxyl. Only a small peak from dehydration is observed in the spectrum of 2-pentanol (**FIGURE**
>
> #### 12.10).
>
> ![[ch12-019.webp|319]]
>
> ![[ch12-017.webp|63]]
>
> The nitrogen rule of mass spectrometry says that a compound with an odd number of nitrogen atoms has an odd-numbered molecular weight. The logic behind the rule comes from the fact that nitrogen is trivalent, thus requiring an odd number of hydrogen atoms. The presence of nitrogen in a molecule is often detected simply by observing its mass spectrum. An odd-numbered molecular ion usually means that the unknown compound has one or three nitrogen atoms, and an even-numbered molecular ion usually means that a compound has either zero or two nitrogen atoms.
>
> Aliphatic amines undergo a characteristic α cleavage in a mass spectrometer, similar to that observed for alcohols. A C–C bond nearest the nitrogen atom is broken, yielding an alkyl radical and a resonance-stabilized, nitrogen-containing cation.
>
> ![[ch12-018.webp|403]]
>
> The mass spectrum of triethylamine has a base peak at m/z = 86, which arises from an alpha cleavage resulting in the loss of a methyl group (**FIGURE 12.11**).
>
> > [!figure] FIGURE 12.11
> > ![[ch12-024.webp|523]]
> > Mass spectrum of triethylamine.
>
> ![[ch12-022.webp|63]]
>
> The fact that some elements have two common isotopes gives their mass spectra a distinctive appearance. Chlorine, for example, exists as two isotopes, <sup>35</sup>Cl and <sup>37</sup>Cl, in roughly a 3 : 1 ratio. In a sample of chloroethane, three out of four molecules contain a <sup>35</sup>Cl atom and one out of four has a <sup>37</sup>Cl atom. In the mass spectrum of chloroethane (**FIGURE 12.12** we see the molecular ion (M) at m/z = 64 for ions that contain a <sup>35</sup>Cl and another peak at m/z = 66, called the M + 2 peak, for ions containing a <sup>37</sup>Cl. The ratio of the relative abundance of M : M + 2 is about 3 : 1, a reflection of the isotopic abundances of chlorine.
>
> > [!figure] FIGURE 12.12
> > ![[ch12-023.webp|322]]
> > Mass spectrum of chloroethane.
>
> In the case of bromine, the isotopic distribution is 50.7% <sup>79</sup>Br and 49.3% <sup>81</sup>Br. In the mass spectrum of 1-bromohexane (**FIGURE 12.13**) the molecular ion appears at m/z = 164 for <sup>79</sup>Br-containing ions and the M + 2 peak is at m/z = 166 for <sup>81</sup>Br-containing ions. The ions at m/z = 135 and 137 are informative as well. The two nearly equally large peaks tell us that the ions at those m/z values still contain the bromine atom. The peak at m/z = 85, on the other hand, does not contain bromine because there is not a large peak at m/z = 87.
>
> > [!figure] FIGURE 12.13
> > ![[ch12-029.webp|495]]
> > Mass spectrum of 1-bromohexane.
>
> ![[ch12-025.webp|159]]
>
> Ketones and aldehydes that have a hydrogen on a carbon three atoms away from the carbonyl group undergo a characteristic mass-spectral cleavage called the **McLafferty rearrangement**. The hydrogen atom is transferred to the carbonyl oxygen, a C–C bond between the alpha and beta carbons is broken, and a neutral alkene fragment is produced. The charge remains with the oxygen-containing fragment.
>
> ![[ch12-028.webp|379]]
>
> In addition, ketones and aldehydes frequently undergo α cleavage of the bond between the carbonyl carbon and the neighboring carbon to yield a neutral radical and a resonance-stabilized acyl cation. Because the carbon neighboring the carbonyl carbon is called the alpha carbon, the reaction is called an alpha cleavage.
>
> ![[ch12-027.webp|313]]
>
> (To be more general about neighboring positions in carbonyl compounds, Greek letters are used in alphabetical order: alpha, beta, gamma, delta, and so on.)
>
> ![[ch12-026.webp|98]]
>
> The mass spectrum of butyrophenone illustrates both alpha cleavage and the McLafferty rearrangement (**FIGURE 12.14**). Alpha cleavage of the propyl substituent results in the loss of C<sub>3</sub>H<sub>7</sub> = 43 mass units from the precursor ion at m/z = 148 to give the fragment ion at m/z = 105. A McLafferty rearrangement of butyrophenone results in the loss of ethylene, C<sub>2</sub>H<sub>4</sub> = 28 mass units, from the precursor leaving the ion at m/z = 120.
>
> > [!figure] FIGURE 12.14
> > ![[ch12-030.webp|456]]
> > Mass spectrum of butyrophenone.
>
> ![[ch12-033.webp|39]]
>
> > [!worked] Worked Example 12.2: Identifying Fragmentation Patterns in a Mass Spectrum
> > The mass spectrum of 2-methyl-3-pentanol is shown in **FIGURE 12.15**. What fragments can you identify?
> >
> > ![[ch12-031.webp|527]]
> > *FIGURE 12.15 Mass spectrum of 2-methyl-3-pentanol, for Worked Example 12.2 .*
> >
> > **Strategy**
> >
> > Calculate the mass of the molecular ion, and identify the functional groups in the molecule. Then write the fragmentation processes you might expect, and compare the masses of the resultant fragments with the peaks present in the spectrum.
> >
> > **Solution**
> >
> > 2-Methyl-3-pentanol, an open-chain alcohol, has M<sup>+</sup> = 102 and might be expected to fragment by α cleavage and by dehydration. These processes would lead to fragment ions of m/z = 84, 73, and 59. Of the three expected fragments, dehydration is not observed (no m/z = 84 peak), but both α cleavages take place (m/z = 73, 59).
> >
> > ![[ch12-032.webp|329]]
> >
>
> > [!question]- Problem 12-3
> > What are the masses of the charged fragments produced in the following cleavage pathways?
> > **(a)** Alpha cleavage of 2-pentanone (CH<sub>3</sub>COCH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub>)
> > **(b)** Dehydration of cyclohexanol (hydroxycyclohexane)
> > **(c)** McLafferty rearrangement of 4-methyl-2-pentanone [CH<sub>3</sub>COCH<sub>2</sub>CH(CH<sub>3</sub>)<sub>2</sub>]
> > **(d)** Alpha cleavage of triethylamine [(CH<sub>3</sub>CH<sub>2</sub>)<sub>3</sub>N]
> >
> > > [!book]- Book answer
> > > **(a)** 43, 71 **(b)** 82 **(c)** 58 **(d)** 86
>
> > [!question]- Problem 12-4
> > List the masses of the precursor ion and of several fragments you might expect to find in the mass spectrum of the following molecule:
> > ![[ch12-034.webp|520]]
> > ![[ch12-035.webp|520]]
> >
> > > [!book]- Book answer
> > > 102 (M<sup>+</sup>), 84 (dehydration), 87 (alpha cleavage), 59 (alpha cleavage)


## 12.4 Mass Spectrometry in Biological Chemistry: Time-of-Flight (TOF)

> [!sec]- Read 12.4
> #### Instruments
>
> MS analyses of sensitive biological samples rarely use magnetic sector ionization. Instead, they typically use either electrospray ionization (ESI) or matrix-assisted laser desorption ionization (MALDI), typically linked to a time-of-flight (TOF) mass analyzer. Both ESI and MALDI are soft ionization methods that produce charged molecules with little fragmentation, even with sensitive biological samples of very high molecular weight.
>
> In an ESI source, as a sample solution exits the tube, it is subjected to a high voltage that causes the droplets to become charged. The sample molecules gain one or more protons from charged solvent molecules in the droplet. The volatile solvent quickly evaporates, giving variably protonated sample molecules (M + H<sub>n</sub><sup>n+</sup>). In a MALDI source, the sample is adsorbed onto a suitable matrix compound, such as 2,5-dihydroxybenzoic acid, which is ionized by a short burst of laser light. The matrix compound then transfers the energy to the sample and protonates it, forming M + H<sub>n</sub><sup>n+</sup> ions.
>
> Following ion formation, the variably protonated sample molecules are electrically focused into a small packet with a narrow spatial distribution, and the packet is given a sudden kick of energy by an accelerator electrode. As each molecule in the packet is given the same energy, E = mv<sup>2</sup>/2, it begins moving with a velocity that depends on the square root of its mass, move slower. The analyzer itself—the drift tube—is simply an electrically grounded metal tube inside which the different charged molecules become separated as they move at different velocities and take different amounts of time to complete their flight.
>
> The **Time of Flight** technique is considerably more sensitive than the magnetic sector alternative, and protein samples of up to 100 kilodaltons (100,000 amu) can be separated with a mass accuracy of 3 ppm. **FIGURE** **12.16** shows a MALDI–TOF spectrum of chicken egg-white lysozyme, MW = 14,306.7578 daltons. Biochemists generally use the unit dalton, abbreviated Da, instead of amu, although the two are equivalent (1 dalton = 1 amu).
>
> > [!figure] FIGURE 12.16
> > ![[ch12-038.webp|534]]
> > MALDI–TOF mass spectrum of chicken egg-white lysozyme. The peak at 14,306.7578 daltons (amu) is due to the monoprotonated protein, M + H+, and the peak at 28,614.2188 daltons is due to an impurity formed by dimerization of the protein. Other peaks at lower m/z values are various protonated species, M + Hnn+.


## 12.5 Spectroscopy and the Electromagnetic Spectrum

> [!sec]- Read 12.5
> Infrared, ultraviolet, and nuclear magnetic resonance spectroscopies differ from mass spectrometry in that they are nondestructive and involve the interaction of molecules with electromagnetic energy rather than with an ionizing source. Before beginning a study of these techniques, however, let’s briefly review the nature of radiant energy and the electromagnetic spectrum.
>
> Visible light, X rays, microwaves, radio waves, and so forth are all different kinds of electromagnetic radiation. Collectively, they make up the **electromagnetic spectrum**, shown in **FIGURE 12.17**. The electromagnetic spectrum is arbitrarily divided into regions, with the familiar visible region accounting for only a small portion, from 3.8 × 10<sup>–7</sup> m to 7.8 × 10<sup>–7</sup> m in wavelength. The visible region is flanked by the infrared and ultraviolet regions.
>
> > [!figure] FIGURE 12.17
> > ![[ch12-037.webp|479]]
> > The electromagnetic spectrum covers a continuous range of wavelengths and frequencies, from radio waves at the low- frequency end to gamma ( γ ) rays at the high-frequency end. The familiar visible region accounts for only a small portion near the middle of the spectrum.
>
> Electromagnetic radiation is often said to have dual behavior. In some respects, it has the properties of a particle, called a **photon**, yet in other respects it behaves as an energy wave. Like all waves, electromagnetic radiation is characterized by a wavelength, a frequency, and an amplitude (**FIGURE 12.18**). The **wavelength,**
>
> ![[ch12-036.webp|643]]
>
> number of waves that pass by a fixed point per unit time, usually given in reciprocal seconds (s<sup>–1</sup>), or **hertz, Hz** (1 Hz = 1 s<sup>–1</sup>). The **amplitude** is the height of a wave, measured from midpoint to peak. The intensity of radiant energy, whether a feeble glow or a blinding glare, is proportional to the square of the wave’s amplitude.
>
> > [!figure] FIGURE 12.18
> > ![[ch12-042.webp|457]]
> > Electromagnetic waves are characterized by a wavelength, a frequency, and an amplitude. (a) Wavelength (λ) is the distance between two successive wave maxima. Amplitude is the height of the wave measured from the center. (b)–(c) What we perceive as different kinds of electromagnetic radiation are simply waves with different wavelengths and frequencies.
>
> Multiplying the wavelength of a wave in meters (m) by its frequency in reciprocal seconds (s<sup>–1</sup>) gives the speed of the wave in meters per second (m/s). The rate of travel of all electromagnetic radiation in a vacuum is a constant value, commonly called the “speed of light” and abbreviated c. Its numerical value is defined as exactly 2.997 924 58 × 10<sup>8</sup> m/s, usually rounded off to 3.00 × 10<sup>8</sup> m/s.
>
> ![[ch12-041.webp|202]]
>
> Just as matter comes only in discrete units called atoms, electromagnetic energy is transmitted only in discrete amounts called quanta. The amount of energy ε corresponding to 1 quantum of energy (1 **photon**) of a given frequency ν is expressed by the Planck equation
>
> ![[ch12-040.webp|81]]
>
> where h = Planck’s constant (6.62 × 10<sup>–34</sup> J ‧ s = 1.58 × 10<sup>–34</sup> cal ‧ s).
>
> The Planck equation says that the energy of a given photon varies directly with its frequency ν but inversely with its wavelength λ. High frequencies and short wavelengths correspond to high-energy radiation such as gamma rays; low frequencies and long wavelengths correspond to low-energy radiation such as radio waves. Multiplying ε by Avogadro’s number N<sub>A</sub> gives the same equation in more familiar units, where E represents the energy of Avogadro’s number (one “mole”) of photons of wavelength λ:
>
> ![[ch12-039.webp|355]]
>
> When an organic compound is exposed to a beam of electromagnetic radiation, it absorbs energy of some wavelengths but passes, or transmits, energy of other wavelengths. If we irradiate the sample with energy of many different wavelengths and determine which are absorbed and which are transmitted, we can measure the **absorption spectrum** of the compound.
>
> An example of an absorption spectrum—that of ethanol exposed to infrared radiation—is shown in **FIGURE** **12.19**. The horizontal axis records the wavelength, and the vertical axis records the intensity of the various energy absorptions in percent transmittance. The baseline corresponding to 0% absorption (or 100% transmittance) runs along the top of the chart, so a downward spike means that energy absorption has occurred at that wavelength.
>
> > [!figure] FIGURE 12.19
> > ![[ch12-043.webp|537]]
> > An infrared absorption spectrum for ethanol, CH3CH2OH. A transmittance of 100% means that all the energy is passing through the sample, whereas a lower transmittance means that some energy is being absorbed. Thus, each downward spike corresponds to an energy absorption.
>
> The energy a molecule gains when it absorbs radiation must be distributed over the molecule in some way. With infrared radiation, the absorbed energy causes bonds to stretch and bend more vigorously. With ultraviolet radiation, the energy causes an electron to jump from a lower-energy orbital to a higher-energy one. Different radiation frequencies affect molecules in different ways, but each provides structural information when the results are interpreted.
>
> There are many kinds of spectroscopies, which differ according to the region of the electromagnetic spectrum used. We’ll look at three: infrared spectroscopy, ultraviolet spectroscopy, and nuclear magnetic resonance spectroscopy. Let’s begin by seeing what happens when an organic sample absorbs infrared energy.
>
> ![[ch12-044.webp|39]]
>
> > [!worked] Worked Example 12.3: Correlating Energy and Frequency of Radiation
> > Which is higher in energy, FM radio waves with a frequency of 1.015 × 10<sup>8</sup> Hz (101.5 MHz) or visible green light with a frequency of 5 × 10<sup>14</sup> Hz?
> >
> > **Strategy**
> >
> > Remember the equations ε = hν and ε = hc/λ, which say that energy increases as frequency increases and as wavelength decreases.
> >
> > **Solution**
> >
> > Since visible light has a higher frequency than radio waves, it is higher in energy.
> >
>
> > [!question]- Problem 12-5
> > Which has higher energy, infrared radiation with λ = 1.0 × 10<sup>–6</sup> m or an X ray with λ = 3.0 × 10<sup>–9</sup> m? Radiation with ν = 4.0 × 10<sup>9</sup> Hz or with λ = 9.0 × 10<sup>–6</sup> m?
> >
> > > [!mine]- My solution (worked)
> > > **(a)** The **X ray** (λ = 3.0 × 10⁻⁹ m) has the higher energy. Energy is inversely proportional to wavelength (ε = hc/λ), and the X ray's wavelength is about 330 times shorter than the IR wavelength of 1.0 × 10⁻⁶ m. Per mole: X ray 4.0 × 10⁴ kJ mol⁻¹, IR 120 kJ mol⁻¹.
> > > **(b)** Convert the wavelength to a frequency: ν = c/λ = 3.00 × 10⁸ / 9.0 × 10⁻⁶ = 3.3 × 10¹³ Hz. This is much higher than 4.0 × 10⁹ Hz, so the radiation with **λ = 9.0 × 10⁻⁶ m** (infrared) has the higher energy: 13 kJ mol⁻¹, against 1.6 × 10⁻³ kJ mol⁻¹ for the 4.0 × 10⁹ Hz microwaves.
>
> > [!question]- Problem 12-6
> > It’s useful to develop a feeling for the amounts of energy that correspond to different parts of the electromagnetic spectrum. Calculate the energies in kJ/mol of each of the following kinds of radiation:
> > **(a)** A gamma ray with λ = 5.0 × 10<sup>–11</sup> m **(b)** An X ray with λ = 3.0 × 10<sup>–9</sup> m
> > **(c)** Ultraviolet light with ν = 6.0 × 10<sup>15</sup> Hz **(d)** Visible light with ν = 7.0 × 10<sup>14</sup> Hz
> > **(e)** Infrared radiation with λ = 2.0 × 10<sup>–5</sup> m **(f)** Microwave radiation with ν = 1.0 × 10<sup>11</sup> Hz
> >
> > > [!book]- Book answer
> > > **(a)** 2.4 × 10<sup>6</sup> kJ/mol] **(b)** 4.0 × 10<sup>4</sup> kJ/mol **(c)** 2.4 × 10<sup>3</sup> kJ/mol **(d)** 2.8 × 10<sup>2</sup> kJ/mol
> > > **(e)** 6.0 kJ/mol **(f)** 4.0 × 10<sup>−2</sup> kJ/mol


## 12.6 Infrared Spectroscopy

> [!sec]- Read 12.6
> In **infrared (IR) spectroscopy**, the IR region of the electromagnetic spectrum covers the range from just above the visible (7.8 × 10<sup>–7</sup> m) to approximately 10<sup>–4</sup> m, but only the midportion from 2.5 × 10<sup>–6</sup> m to 2.5 × 10<sup>–5</sup> m is used by organic chemists (**FIGURE 12.20**. Wavelengths within the IR region are usually given in micrometers (1 μm = 10<sup>–6</sup> m), and frequencies are given in wavenumbers rather than in hertz. The **wavenumber**
>
> is the reciprocal of wavelength in centimeters and is therefore expressed in units of cm<sup>–1</sup>.
>
> ![[ch12-046.webp|207]]
>
> Thus, the useful IR region is from 4000 to 400 cm<sup>–1</sup>, corresponding to energies of 48.0 kJ/mol to 4.80 kJ/mol (11.5–1.15 kcal/mol).
>
> > [!figure] FIGURE 12.20
> > ![[ch12-048.webp|534]]
> > The infrared and adjacent regions of the electromagnetic spectrum.
>
> Why does an organic molecule absorb some wavelengths of IR radiation but not others? All molecules have a certain amount of energy and are in constant motion. Their bonds stretch and contract, atoms wag back and forth, and other molecular vibrations occur. Some of the kinds of allowed vibrations are shown below:
>
> ![[ch12-047.webp|585]]
>
> The amount of energy a molecule contains is not continuously variable but is quantized. That is, a molecule can stretch or bend only at specific frequencies corresponding to specific energy levels. Take bond stretching, for example. Although we usually speak of bond lengths as if they were fixed, the numbers given are really averages. In fact, a typical C–H bond with an average bond length of 110 pm is actually vibrating at a specific frequency, alternately stretching and contracting as if there were a spring connecting the two atoms.
>
> When a molecule is irradiated with electromagnetic radiation, energy is absorbed if the frequency of the radiation matches the frequency of the vibration. The result of this energy absorption is an increased amplitude for the vibration; in other words, the “spring” connecting the two atoms stretches and compresses a bit further. Since each frequency absorbed by a molecule corresponds to a specific molecular motion, we can find what kinds of motions a molecule has by measuring its IR spectrum. By interpreting these motions, we can find out what kinds of bonds (functional groups) are present in the molecule.
>
> ![[ch12-045.webp|432]]


## 12.7 Interpreting Infrared Spectra

> [!sec]- Read 12.7
> The complete interpretation of an IR spectrum is difficult because most organic molecules have dozens of different bond stretching and bending motions, and thus have dozens of absorptions. On the one hand, this complexity is a problem because it generally limits the laboratory use of IR spectroscopy to pure samples of fairly small molecules—little can be learned from IR spectroscopy about large, complex biomolecules. On the other hand, this complexity is useful because an IR spectrum acts as a unique fingerprint of a compound. In fact, the complex region of the IR spectrum, from 1500 cm<sup>–1</sup> to around 400 cm<sup>–1</sup>, is called the fingerprint region. If two samples have identical IR spectra, they are almost certainly identical compounds.
>
> Fortunately, we don’t need to interpret an IR spectrum fully to get useful structural information. Most functional groups have characteristic IR absorption bands that don’t change much from one compound to another. The C=O absorption of a ketone is almost always in the range 1680 to 1750 cm<sup>–1</sup>; the O–H absorption of an alcohol is almost always in the range 3400 to 3650 cm<sup>–1</sup>; the C=C absorption of an alkene is almost always in the range 1640 to 1680 cm<sup>–1</sup>; and so forth. By learning where characteristic functional-group absorptions occur, it’s possible to get structural information from IR spectra. **TABLE 12.1** lists the characteristic IR bands of some common functional groups.
>
> > [!figure] TABLE 12.1
> > Characteristic IR Absorptions of Some Functional Groups
> > ![[ch12-049.webp|438]]
>
> > [!figure] TABLE 12.1
> > Characteristic IR Absorptions of Some Functional Groups
> > ![[ch12-055.webp|214]]
>
> ![[ch12-054.webp|110]]
>
> ![[ch12-050.webp|45]]
>
> ![[ch12-053.webp|93]]
>
> ![[ch12-052.webp|44]]
>
> ![[ch12-051.webp|37]]
>
> Look at the IR spectra of hexane, 1-hexene, and 1-hexyne in **FIGURE 12.21** to see an example of how IR spectroscopy can be used. Although all three IR spectra contain many peaks, there are characteristic absorptions of
>
> and
>
> functional groups that allow the three compounds to be distinguished. Thus,
>
> absorption at 1660 cm<sup>–1</sup> and a vinylic =C–H absorption at 3100 cm<sup>–1</sup>, 1-hexene shows a characteristic absorption at 2100 cm<sup>–1</sup> and a terminal alkyne
>
> absorption at 3300 cm<sup>–1</sup>. whereas 1-hexyne has a
>
> > [!figure] FIGURE 12.21
> > ![[ch12-056.webp|558]]
> > IR spectra of (a) hexane, (b) 1-hexene, and (c) 1-hexyne. Spectra like these are easily obtained from sub-milligram amounts of material in a few minutes using commercially available instruments.
>
> It helps in remembering the position of specific IR absorptions to divide the IR region from 4000 cm<sup>–1</sup> to 400 cm<sup>–1</sup> into four parts, as shown in **FIGURE 12.22**.
>
> > [!figure] FIGURE 12.22
> > ![[ch12-059.webp|537]]
> > The four regions of the infrared spectrum: single bonds to hydrogen, triple bonds, double bonds, and fingerprint.
>
> • The region from 4000 to 2500 cm<sup>–1</sup> corresponds to absorptions caused by N–H, C–H, and O–H single-bond stretching motions. N–H and O–H bonds absorb in the 3300 to 3600 cm<sup>–1</sup> range; C–H bond stretching occurs near 3000 cm<sup>–1</sup>.
>
> • The region from 2500 to 2000 cm<sup>–1</sup> is where triple-bond stretching occurs. Both
>
> and
>
> bonds absorb here.
>
> • The region from 2000 to 1500 cm<sup>–1</sup> is where double bonds (
>
> ,
>
> , and
>
> ) absorb. Carbonyl groups generally absorb in the range 1680 to 1750 cm<sup>–1</sup>, and alkene stretching normally occurs in the narrow range of 1640 to 1680 cm<sup>–1</sup>.
>
> • The region below 1500 cm<sup>–1</sup> is the fingerprint portion of the IR spectrum. A large number of absorptions due to a variety of C–C, C–O, C–N, and C–X single-bond vibrations occur here.
>
> Why do different functional groups absorb where they do? As noted previously, a good analogy is that of two weights (atoms) connected by a spring (a bond). Short, strong bonds vibrate at a higher energy and higher frequency than do long, weak bonds, just as a short, strong spring vibrates faster than a long, weak spring. Thus, triple bonds absorb at a higher frequency than double bonds, which in turn absorb at a higher frequency than single bonds. In addition, C–H, O–H, and N–H bonds vibrate at a higher frequency than bonds between heavier C, O, and N atoms.
>
> ![[ch12-057.webp|39]]
>
> > [!worked] Worked Example 12.4: Distinguishing Isomeric Compounds by IR Spectroscopy
> > ![[ch12-058.webp|110]]
> >
> > Acetone (CH<sub>3</sub>COCH<sub>3</sub>) and 2-propen-1-ol ( spectroscopy?
> >
> > **Strategy**
> >
> > Identify the functional groups in each molecule, and refer to **TABLE 12.1**.
> >
> > **Solution**
> >
> > Acetone has a strong C=O absorption at 1715 cm<sup>–1</sup>, while 2-propen-1-ol has an –OH absorption at 3500 cm<sup>–1</sup> and a C=C absorption at 1660 cm<sup>–1</sup>.
> >
>
> > [!question]- Problem 12-7
> > What functional groups might the following molecules contain?
> > **(a)** A compound with a strong absorption at 1710 cm<sup>–1</sup>
> > **(b)** A compound with a strong absorption at 1540 cm<sup>–1</sup>
> > **(c)** A compound with strong absorptions at 1720 cm<sup>–1</sup> and 2500 to 3100 cm<sup>–1</sup>
> >
> > > [!book]- Book answer
> > > **(a)** Ketone or aldehyde **(b)** Nitro compound **(c)** Carboxylic acid
>
> > [!question]- Problem 12-8
> > How might you use IR spectroscopy to distinguish between the following pairs of isomers?
> > **(a)** CH<sub>3</sub>CH<sub>2</sub>OH and CH<sub>3</sub>OCH<sub>3</sub> **(b)** Cyclohexane and 1-hexene
> > **(c)** CH<sub>3</sub>CH<sub>2</sub>CO<sub>2</sub>H and HOCH<sub>2</sub>CH<sub>2</sub>CHO
> >
> > > [!book]- Book answer
> > > **(a)** CH<sub>3</sub>CH<sub>2</sub>OH has an  −OH absorption. **(b)** 1-Hexene has a double-bond absorption.
> > > **(c)** CH<sub>3</sub>CH<sub>2</sub>CO<sub>2</sub>H has a very broad  −OH absorption.


## 12.8 Infrared Spectra of Some Common Functional Groups

> [!sec]- Read 12.8
> As each functional group is discussed in future chapters, the spectroscopic properties of that group will be described. For the present, we’ll point out some distinguishing features of the hydrocarbon functional groups already studied and briefly preview some other common functional groups. We should also point out, however, that in addition to interpreting absorptions that are present in an IR spectrum, it’s also possible to get structural information by noticing which absorptions are not present. If the spectrum of a compound has no absorptions at 3300 and 2150 cm<sup>–1</sup>, the compound is not a terminal alkyne; if the spectrum has no absorption near 3400 cm<sup>–1</sup>, the compound is not an alcohol; and so on.
>
> ![[ch12-061.webp|67]]
>
> The IR spectrum of an alkane is fairly uninformative because no functional groups are present and all absorptions are due to C–H and C–C bonds. Alkane C–H bonds show a strong absorption from 2850 to 2960 cm<sup>–1</sup>, and saturated C–C bonds show a number of bands in the 800 to 1300 cm<sup>–1</sup> range. Since most organic compounds contain saturated alkane-like portions, most organic compounds have these characteristic IR absorptions. The C–H and C–C bands are clearly visible in the three spectra shown previously in **FIGURE 12.21**.
>
> ![[ch12-063.webp|256]]
>
> ![[ch12-060.webp|66]]
>
> Alkenes show several characteristic stretching absorptions. Vinylic =C–H bonds absorb from 3020 to 3100 cm<sup>–1</sup>, and alkene
>
> bonds usually absorb near 1650 cm<sup>–1</sup>, although in some cases their peaks can be rather small and difficult to see clearly when the alkene is symmetric, or nearly so. Both absorptions are visible in the 1-hexene spectrum in **FIGURE 12.21**b. Alkenes have characteristic =C–H out-of-plane bending absorptions in the 700 to 1000 cm<sup>–1</sup> range, thereby allowing the substitution pattern on a double bond to be determined (**FIGURE 12.23**). For example, monosubstituted alkenes such as 1-hexene show strong characteristic bands at 910 and 990 cm<sup>–1</sup>, and
>
> ) have an intense band at 890 cm<sup>–1</sup>. 1,1-disubstituted alkenes (
>
> ![[ch12-062.webp|295]]
>
> > [!figure] FIGURE 12.23
> > ![[ch12-068.webp|411]]
> > C–H out-of-plane bending vibrations for substituted alkenes.
>
> ![[ch12-065.webp|66]]
>
> stretching absorption at 2100 to 2260 cm<sup>–1</sup>, an absorption that is much more intense for Alkynes show a terminal alkynes than for internal alkynes. Terminal alkynes such as 1-hexyne also have a characteristic stretching absorption at 3300 cm<sup>–1</sup> (**FIGURE 12.21**c). This band is diagnostic for terminal alkynes because it is fairly intense and quite sharp.
>
> ![[ch12-067.webp|259]]
>
> ![[ch12-064.webp|160]]
>
> Aromatic compounds, such as benzene, have a weak C–H stretching absorption at 3030 cm<sup>–1</sup>, just to the left of a typical saturated C–H band. In addition, they have a series of weak absorptions in the 1660 to 2000 cm<sup>–1</sup> range and a series of medium-intensity absorptions in the 1450 to 1600 cm<sup>–1</sup> region. These latter absorptions are due to complex molecular motions of the entire ring. The C–H out-of-plane bending region for benzene derivatives, between 650 to 1000 cm<sup>–1</sup>, gives valuable information about the ring’s substitution pattern, as it does for the substitution pattern of alkenes (**FIGURE 12.24**).
>
> ![[ch12-066.webp|365]]
>
> > [!figure] FIGURE 12.24
> > ![[ch12-074.webp|386]]
> > C–H out-of-plane bending vibrations for substituted benzenes.
>
> The IR spectrum of phenylacetylene, shown in Figure 12.29 at the end of this section, gives an example, clearly
>
> stretch at 3300 cm<sup>–1</sup>, C–H stretches from the benzene ring at 3000 showing the following absorbances: to 3100 cm<sup>–1</sup>, stretches of the benzene ring between 1450 and 1600 cm<sup>–1</sup>, and out-of-plane bending of the ring’s C–H groups, indicating monosubstitution at 750 cm<sup>–1</sup>.
>
> ![[ch12-070.webp|70]]
>
> The O–H functional group of alcohols is easy to spot. Alcohols have a characteristic band in the range 3400 to 3650 cm<sup>–1</sup> that is usually broad and intense. Hydrogen bonding between O–H groups is responsible for making the absorbance so broad. If an O–H stretch is present, it’s hard to miss this band or to confuse it with anything else.
>
> ![[ch12-073.webp|325]]
>
> Cyclohexanol (**FIGURE 12.25**) is a good example.
>
> > [!figure] FIGURE 12.25
> > ![[ch12-072.webp|537]]
> > IR spectrum of cyclohexanol.
>
> ![[ch12-069.webp|63]]
>
> The N–H functional group of amines is also easy to spot in the IR, with a characteristic absorption in the 3300 to 3500 cm<sup>–1</sup> range. Although alcohols absorb in the same range, an N–H absorption band is much sharper and less intense than an O–H band.
>
> ![[ch12-071.webp|367]]
>
> Primary amines (R–NH<sub>2</sub>) have two absorbances—one for the symmetric stretching mode and one for the asymmetric mode (**FIGURE 12.26**). Secondary amines (R<sub>2</sub>N–H) only have one N–H stretching absorbance in this region.
>
> > [!figure] FIGURE 12.26
> > ![[ch12-081.webp|537]]
> > IR spectrum of cyclohexylamine.
>
> ![[ch12-077.webp|159]]
>
> Carbonyl functional groups are the easiest to identify of all IR absorptions because of their sharp, intense peak in the range 1670 to 1780 cm<sup>–1</sup>. Most important, the exact position of absorption within this range can often be used to identify the exact kind of carbonyl functional group—aldehyde, ketone, ester, and so forth.
>
> ![[ch12-076.webp|85]]
>
> Saturated aldehydes absorb at 1730 cm<sup>–1</sup>; aldehydes next to either a double bond or an aromatic ring absorb at 1705 cm<sup>–1</sup>.
>
> ![[ch12-080.webp|382]]
>
> The C–H group attached to the carbonyl is responsible for the characteristic IR absorbance for aldehydes at 2750 and 2850 cm<sup>–1</sup> (**FIGURE 12.27**). Although these are not very intense, the absorbance at 2750 cm<sup>–1</sup> is helpful when trying to distinguish between an aldehyde and a ketone.
>
> > [!figure] FIGURE 12.27
> > ![[ch12-079.webp|537]]
> > The IR spectrum of benzaldehyde.
>
> ![[ch12-075.webp|66]]
>
> Saturated open-chain ketones and six-membered cyclic ketones absorb at 1715 cm<sup>–1</sup>. Ring strain stiffens the
>
> bond, making five-membered cyclic ketones absorb at 1750 cm<sup>–1</sup> and four-membered cyclic ketones absorb at 1780 cm<sup>–1</sup>, about 20 to 30 cm<sup>–1</sup> lower than the corresponding saturated ketone.
>
> ![[ch12-078.webp|436]]
>
> ![[ch12-082.webp|56]]
>
> absorbance at 1735 cm<sup>–1</sup> and two strong absorbances in the 1300 to 1000 cm<sup>–1</sup> Saturated esters have a range from the C–O portion of the functional group. Like other carbonyl functional groups, esters next to either an aromatic ring or a double bond absorb at 1715 cm<sup>–1</sup>, about 20 to 30 cm<sup>–1</sup> lower than a saturated ester.
>
> ![[ch12-087.webp|398]]
>
> ![[ch12-084.webp|39]]
>
> > [!worked] Worked Example 12.5: Predicting IR Absorptions of Compounds
> > Where might the following compounds have IR absorptions?
> >
> > ![[ch12-086.webp|130]]
> >
> > **Strategy**
> >
> > Identify the functional groups in each molecule, and then check **TABLE 12.1** to see where those groups absorb.
> >
> > **Solution**
> >
> > **(a)** Absorptions: 3400 to 3650 cm<sup>–1</sup> (O–H), 3020 to 3100 cm<sup>–1</sup> (=C–H), 1640 to 1680 cm<sup>–1</sup> (
> >
> > ). This molecule has an alcohol O–H group and an alkene double bond. **(b)** Absorptions: 3300 cm<sup>–1</sup> ( ), 2100 to 2260 cm<sup>–1</sup> ( ), 1735 cm<sup>–1</sup> ( ). This molecule has a terminal alkyne triple bond and a saturated ester carbonyl group.
> >
> > ![[ch12-083.webp|39]]
> >
>
> > [!worked] Worked Example 12.6: Identifying Functional Groups from an IR Spectrum
> > The IR spectrum of an unknown compound is shown in **FIGURE 12.28**. What functional groups does the compound contain?
> >
> > ![[ch12-085.webp|537]]
> > *FIGURE 12.28 IR spectrum for Worked Example 12.6 .*
> >
> > **Strategy**
> >
> > All IR spectra have many absorptions, but those useful for identifying specific functional groups are usually found in the region from 1500 cm<sup>–1</sup> to 3300 cm<sup>–1</sup>. Pay particular attention to the carbonyl region (1670 to 1780 cm<sup>–1</sup>), the aromatic region (1660 to 2000 cm<sup>–1</sup>), the triple-bond region (2000 to 2500 cm<sup>–1</sup>), and the C–H region (2500 to 3500 cm<sup>–1</sup>).
> >
> > **Solution**
> >
> > The spectrum shows an intense absorption at 1725 cm<sup>–1</sup> due to a carbonyl group (perhaps an aldehyde, –CHO), a series of weak absorptions from 1800 to 2000 cm<sup>–1</sup> characteristic of aromatic compounds, and a C–H absorption near 3030 cm<sup>–1</sup>, also characteristic of aromatic compounds. In fact, the compound is phenylacetaldehyde.
> >
> > ![[ch12-093.webp|221]]
> >
>
> > [!question]- Problem 12-9
> > The IR spectrum of phenylacetylene is shown in Figure 12.29. What absorption bands can you identify?
> > ![[ch12-092.webp|520]]
> > **FIGURE 12.29** The IR spectrum of phenylacetylene, Problem 12-9.
> >
> > > [!book]- Book answer
> > > 1450–1600 cm<sup>−1</sup>: aromatic ring; 2100 cm<sup>−1</sup>: C C; 3300 cm<sup>−1</sup>: C C−H
>
> > [!question]- Problem 12-10
> > Where might the following compounds have IR absorptions?
> > **(a)**
> > **(b)**
> > **(c)**
> > ![[ch12-091.webp|520]]
> > ![[ch12-090.webp|520]]
> > ![[ch12-089.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)** 1715, 1640, 1250 cm<sup>−1</sup> **(b)** 1730, 2100, 3300 cm<sup>−1</sup>
> > > **(c)** 1720, 2500–3100, 3400–3650 cm<sup>−1</sup>
>
> > [!question]- Problem 12-11
> > Where might the following compound have IR absorptions?
> > ![[ch12-088.webp|520]]
> > ![[ch12-095.webp|520]]
> >
> > > [!book]- Book answer
> > > 1690, 1650, 2230 cm<sup>−1</sup>


## Chemistry Matters

> [!sec]- Read Chemistry Matters
> #### X-Ray Crystallography
>
> The various spectroscopic techniques described in this and the next two chapters are enormously important in chemistry and have been fine-tuned to such a degree that the structure of almost any molecule can be found. Nevertheless, wouldn’t it be nice if you could simply look at a molecule and “see” its structure with your eyes?
>
> Determining the three-dimensional shape of an object around you is easy—you just look at it, let your eyes focus the light rays reflected from the object, and let your brain assemble the data into a recognizable image. If the object is small, you use a microscope and let the microscope lens focus the visible light. Unfortunately, there is a limit to what you can see, even with the best optical microscope. Called the diffraction limit, you can’t see anything smaller than the wavelength of light you are using for the observation. Visible light has wavelengths of several hundred nanometers, but atoms in molecules have dimensions on the order of 0.1 nm. Thus, to see a molecule—whether a small one in the laboratory or a large, complex enzyme with a molecular weight in the tens of thousands—you need wavelengths in the 0.1 nm range, which corresponds to X rays.
>
> Let’s say that we want to determine the structure and shape of an enzyme or other biological molecule. The technique used is called **X-ray crystallography**. First, the molecule is crystallized (which often turns out to be the most difficult and time-consuming part of the entire process) and a small crystal of 0.4 to 0.5 mm on its longest axis is glued to the end of a glass fiber. The fiber and attached crystal are then mounted in an instrument called an X-ray diffractometer, which consists of a radiation source, a sample positioning and orienting device that can rotate the crystal in any direction, a detector, and a controlling computer.
>
> Once mounted in the diffractometer, the crystal is irradiated with X rays, usually so-called CuK<sub>α</sub> radiation with a wavelength of 0.154 nm. When the X rays strike the enzyme crystal, they interact with electrons in the molecule and are scattered into a diffraction pattern which, when detected and visualized, appears as a series of intense spots against a null background.
>
> > [!figure] FIGURE 12.30
> > ![[ch12-094.webp|396]]
> > The structure of human muscle fructose-1,6-bisphosphate aldolase, as determined by X-ray crystallography. (credit: modification of work Protein Data Bank, 1ALD. PDB ID: 1ALD, Gamblin, S.J. Davies, G.J. Grimes, J.M. Jackson, R.M. Littlechild, J.A. Watson, H.C. (1991) J. Mol. Biol. 219: 573-576, CC BY 1.0.)
>
> Manipulation of the diffraction pattern to extract three-dimensional molecular data is a complex process, but the final result is an electron-density map of the molecule. Because electrons are largely localized around atoms, any two centers of electron density located within bonding distance of each other are assumed to represent bonded atoms, leading to a recognizable chemical structure. So important is this structural information for biochemistry that an online database of approximately 145,000 biological substances has been created. Operated by Rutgers University and funded by the U.S. National Science Foundation, the Protein Data Bank (PDB) is a worldwide repository for processing and distributing three-dimensional structural data for biological macromolecules. We’ll see how to access the PDB in the Chapter 26 Chemistry Matters.


## Key Terms

[[12 Definitions#absorption spectrum|absorption spectrum]], [[12 Definitions#amplitude|amplitude]], [[12 Definitions#base peak|base peak]], [[12 Definitions#cation radical|cation radical]], [[12 Definitions#electromagnetic spectrum|electromagnetic spectrum]], [[12 Definitions#frequency, ν|frequency, ν]], [[12 Definitions#hertz, Hz,|hertz, Hz,]], [[12 Definitions#infrared (IR) spectroscopy|infrared (IR) spectroscopy]], [[12 Definitions#MALDI|MALDI]], [[12 Definitions#mass spectrometry (MS)|mass spectrometry (MS)]], [[12 Definitions#McLafferty Rearrangement|McLafferty Rearrangement]], [[12 Definitions#photon|photon]], [[12 Definitions#precursor peak|precursor peak]], [[12 Definitions#quadrupole mass analyzer|quadrupole mass analyzer]], [[12 Definitions#Time of Flight (TOF)|Time of Flight (TOF)]], [[12 Definitions#wavelength, λ|wavelength, λ]], [[12 Definitions#wavenumber,|wavenumber,]]


## Summary

Finding the structure of a new molecule, whether a small one synthesized in the laboratory or a large protein found in living organisms, is central to the progression of chemistry and biochemistry. The structure of an organic molecule is usually determined using spectroscopic methods, including mass spectrometry and infrared spectroscopy. **Mass spectrometry (MS)** tells the molecular weight and formula of a molecule; **infrared** **(IR) spectroscopy** identifies the functional groups present in the molecule.

In small-molecule mass spectrometry, molecules are first ionized by collision with a high-energy electron beam. The ions then fragment into smaller pieces, which are magnetically sorted according to their mass-to-charge ratio (m/z). The ionized sample molecule is called the molecular ion, M<sup>+</sup>, and measurement of its mass gives the molecular weight of the sample. Structural clues about unknown samples can be obtained by interpreting the fragmentation pattern of the molecular ion. Mass-spectral fragmentations are usually complex, however, and interpretation is often difficult. In biological mass spectrometry, molecules are protonated using either electrospray ionization (ESI) or matrix-assisted laser desorption ionization (MALDI), and the protonated molecules are separated by time-of-flight (TOF) mass analysis.

Infrared spectroscopy involves the interaction of a molecule with **electromagnetic radiation**. When an organic molecule is irradiated with infrared energy, certain **frequencies** are absorbed by the molecule. The frequencies absorbed correspond to the amounts of energy needed to increase the amplitude of specific molecular vibrations such as bond stretching and bending. Since every functional group has a characteristic combination of bonds, every functional group has a characteristic set of infrared absorptions. For example, the terminal

bond absorbs IR radiation of 3300 cm<sup>–1</sup>, and the alkene alkyne

bond absorbs in the range 1640 to 1680 cm<sup>–1</sup>. By observing which frequencies of infrared radiation are absorbed by a molecule and which are not, it’s possible to determine the functional groups a molecule contains.


---
End-of-chapter problems are in [[12 Practice Questions]].


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 12})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 12, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
