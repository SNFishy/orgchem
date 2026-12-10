---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 13
page: "source"
title: "13 Structure Determination: Nuclear Magnetic Resonance Spectroscopy"
pdf_pages: [435, 472]
tags: ["oc/ch13", "oc/source"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 13"]]})
```

> [!tabs]
> **Source** [[13 Simple Notes|Simple]] [[13 Mechanisms|Mechanisms]] [[13 Flashcards|Flashcards]] [[13 Practice Questions|Questions]] [[13 Exam Paper|Paper]] [[13 Definitions|Defs]] [[13 Equations|Eqns]] [[12 Source Notes|◀ 12]] [[14 Source Notes|14 ▶]]

# 13 · Structure Determination: Nuclear Magnetic Resonance Spectroscopy

> [!lede]
> The book's own text for chapter 13, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 13, strip: true})
```

> [!hero] Chapter 13 · Source Notes
> Faithful notes of *Organic Chemistry* (OpenStax, McMurry, 10th ed.), PDF pages 435–472. Figures are crops of the book pages. Text © Rice University, CC BY-NC-SA 4.0.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 13, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 13})
```

## Contents
[[#13.1 Nuclear Magnetic Resonance Spectroscopy|13.1]] · [[#13.2 The Nature of NMR Absorptions|13.2]] · [[#13.3 Chemical Shifts|13.3]] · [[#13.4 Chemical Shifts in 1H NMR Spectroscopy|13.4]] · [[#13.5 Integration of 1H NMR Absorptions: Proton Counting|13.5]] · [[#13.6 Spin–Spin Splitting in 1H NMR Spectra|13.6]] · [[#13.7 1H NMR Spectroscopy and Proton Equivalence|13.7]] · [[#13.8 More Complex Spin–Spin Splitting Patterns|13.8]] · [[#13.9 Uses of 1H NMR Spectroscopy|13.9]] · [[#13.10 13C NMR Spectroscopy: Signal Averaging and FT–NMR|13.10]] · [[#13.11 Characteristics of 13C NMR Spectroscopy|13.11]] · [[#13.12 DEPT 13C NMR Spectroscopy|13.12]] · [[#13.13 Uses of 13C NMR Spectroscopy|13.13]] · [[#Chemistry Matters|Chemistry Matters]] · [[#Key Terms|Key Terms]] · [[#Summary|Summary]]

> [!data] Data used in this chapter
> [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T3.3 Infra-red spectroscopy]] · [[T1.6 Physical constants]] · [[T2.2 Properties of nuclides]] · [[T4.4 Atomic radii and Pauling electronegativities]]

## Introduction

> [!sec]- Read the introduction
> > [!figure] FIGURE 13.1
> > ![[ch13-003.webp|720]]
> > NMR spectroscopy is an invaluable aid in carrying out the design and synthesis of new drugs. (credit: modification of work by Unknown/Pxhere, CC0 1.0)
>
> #### CHAPTER CONTENTS
>
> ![[ch13-001.webp|341]]
>
> ![[ch13-002.webp|135]]
>
> scientific fields, particularly in chemical structure determination. Although we’ll just give an overview of the subject in this chapter, focusing on NMR applications with small molecules, more advanced NMR techniques are also used in biological chemistry to study protein structure and folding.
>
> **Nuclear magnetic resonance (NMR) spectroscopy** is the most valuable spectroscopic technique available to organic chemists. It’s the method of structure determination that organic chemists usually turn to first. We saw in the chapter on **Structure Determination: Mass Spectrometry and Infrared Spectroscopy** that mass spectrometry gives a molecule’s formula and infrared spectroscopy identifies a molecule’s functional groups. Nuclear magnetic resonance spectroscopy complements these other techniques by mapping a molecule’s carbon–hydrogen framework. Taken together, MS, IR, and NMR make it possible to determine the structures of even very complex molecules.
>
> **Mass spectrometry**
>
> Molecular size and formula **Infrared spectroscopy** Functional groups present
>
> #### NMR spectroscopy
>
> Map of carbon–hydrogen framework


## 13.1 Nuclear Magnetic Resonance Spectroscopy

> [!sec]- Read 13.1
> Many kinds of nuclei behave as if they were spinning about an axis, somewhat as the earth spins daily. Because they’re positively charged, these spinning nuclei act like tiny magnets and can interact with an external magnetic field, denoted **B**<sub>0</sub>. Not all nuclei act this way, but fortunately for organic chemists, both the proton (<sup>1</sup>H) and the <sup>13</sup>C nucleus do have spins. The more common <sup>12</sup>C isotope, however, does not have nuclear spin. (In speaking about NMR, the words proton and hydrogen are often used interchangeably, since a hydrogen nucleus is just a proton.) Let’s see what the consequences of nuclear spin are and how we can use the results.
>
> In the absence of an external magnetic field, the spins of magnetic nuclei are oriented randomly. When a sample containing these nuclei is placed between the poles of a strong magnet, however, the nuclei adopt specific orientations, much as a compass needle orients in the earth’s magnetic field. A spinning <sup>1</sup>H or <sup>13</sup>C nucleus can orient so that its own tiny magnetic field is aligned either with (parallel to) or against (antiparallel to) the external field. The two orientations don’t have the same energy, however, and aren’t equally likely. The parallel orientation is slightly lower in energy by an amount that depends on the strength of the external field, making this spin state very slightly favored over the antiparallel orientation (**FIGURE 13.2**).
>
> > [!figure] FIGURE 13.2
> > ![[ch13-004.webp|402]]
> > (a) Nuclear spins are oriented randomly in the absence of an external magnetic field but (b) have a specific orientation in the presence of an external field, B0. Some of the spins (red) are aligned parallel to the external field while others (blue) are antiparallel. The parallel spin state is slightly lower in energy and therefore favored.
>
> If the oriented nuclei are irradiated with electromagnetic radiation of the proper frequency, energy absorption occurs and the lower-energy spin state “flips” to the higher-energy state. When this spin-flip occurs, the magnetic nuclei are said to be in resonance with the applied radiation—hence the name nuclear magnetic resonance.
>
> The exact frequency necessary for resonance depends both on the strength of the external magnetic field, the identity of the nucleus, and the electronic environment of the nucleus. If a very strong magnetic field is applied, the energy difference between the two spin states is larger and higher-frequency (higher-energy) radiation is required for a spin-flip. If a weaker magnetic field is applied, less energy is required to effect the transition between nuclear spin states (**FIGURE 13.3**).
>
> > [!figure] FIGURE 13.3
> > ![[ch13-006.webp|541]]
> > The energy difference Δ E between nuclear spin states depends on the strength of the applied magnetic field. Absorption of energy with frequency ν converts a nucleus from a lower spin state to a higher spin state. (a) Spin states have equal energies in the absence of an applied magnetic field but (b) have unequal energies in the presence of a magnetic field. At ν = 200 MHz, ∆E = 8.0 × 10–5 kJ/mol (1.9 × 10–5 kcal/mol). (c) The energy difference between spin states is greater at larger applied fields. At ν = 500 MHz, ∆E = 2.0 × 10–4 kJ/mol.
>
> In practice, superconducting magnets that produce enormously powerful fields up to 23.5 tesla (T) are sometimes used, but field strengths in the range of 4.7 to 7.0 T are more common. At a magnetic field strength of 4.7 T, so-called radiofrequency (rf) energy in the 200 MHz range (1 MHz = 10<sup>6</sup> Hz) brings a <sup>1</sup>H nucleus into resonance, and rf energy of 50 MHz brings a <sup>13</sup>C nucleus into resonance. At the highest field strength currently available in commercial instruments (23.5 T), 1000 MHz energy is required for <sup>1</sup>H spectroscopy. These energies needed for NMR are much smaller than those required for IR spectroscopy; 200 MHz rf energy corresponds to only 8.0 × 10<sup>–5</sup> kJ/mol versus the 4.8 to 48 kJ/mol needed for IR spectroscopy. <sup>1</sup>H and <sup>13</sup>C nuclei are not unique in their ability to exhibit the NMR phenomenon. All nuclei with an odd number of protons (<sup>1</sup>H, <sup>2</sup>H, <sup>14</sup>N, <sup>19</sup>F, <sup>31</sup>P, for example) and all nuclei with an odd number of neutrons (<sup>13</sup>C, for example) show magnetic properties. Only nuclei with even numbers of both protons and neutrons (<sup>12</sup>C, <sup>16</sup>O, <sup>32</sup>S) do not give rise to magnetic phenomena (**TABLE 13.1**).
>
> > [!figure] TABLE 13.1
> > The NMR Behavior of Some Common
> > ![[ch13-005.webp|247]]
>
> *1H 12C 13C 16O 2H 32S 14N 19F 31P*
>
> > [!question]- Problem 13-1
> > The amount of energy required to spin-flip a nucleus depends both on the strength of the external magnetic field and on the nucleus. At a field strength of 4.7 T, rf energy of 200 MHz is required to bring a <sup>1</sup>H nucleus into resonance, but energy of only 187 MHz will bring a <sup>19</sup>F nucleus into resonance. Calculate the amount of energy required to spin-flip a <sup>19</sup>F nucleus. Is this amount greater or less than that required to spin-flip a <sup>1</sup>H nucleus?
> >
> > > [!book]- Book answer
> > > 7.5 × 10<sup>−5</sup> kJ/mol for <sup>19</sup>F; 8.0 × 10<sup>−5</sup> kJ/mol for <sup>1</sup>H
>
> > [!question]- Problem 13-2
> > Calculate the amount of energy required to spin-flip a proton in a spectrometer operating at 300 MHz. Does increasing the spectrometer frequency from 200 to 300 MHz increase or decrease the amount of energy necessary for resonance?
> >
> > > [!book]- Book answer
> > > 1.2 × 10<sup>−4</sup> kJ/mol


## 13.2 The Nature of NMR Absorptions

> [!sec]- Read 13.2
> From the description thus far, you might expect all <sup>1</sup>H nuclei in a molecule to absorb energy at the same frequency and all <sup>13</sup>C nuclei to absorb at the same frequency. If so, we would observe only a single NMR absorption signal in the <sup>1</sup>H or <sup>13</sup>C spectrum of a molecule, a situation that would be of little use. In fact, the absorption frequency is not the same for all <sup>1</sup>H or all <sup>13</sup>C nuclei.
>
> All nuclei in molecules are surrounded by electrons. When an external magnetic field is applied to a molecule, the electrons moving around nuclei set up tiny local magnetic fields of their own. These local magnetic fields act in opposition to the applied field so that the effective field actually felt by the nucleus is a bit weaker than the applied field.
>
> ![[ch13-008.webp|167]]
>
> In describing this effect of local fields, we say that nuclei experience **shielding** from the full effect of the applied field by the surrounding electrons. Because each chemically distinct nucleus in a molecule is in a slightly different electronic environment, each nucleus is shielded to a slightly different extent and the effective magnetic field felt by each is slightly different. These tiny differences in the effective magnetic fields experienced by different nuclei can be detected, and we thus see a distinct NMR signal for each chemically distinct <sup>13</sup>C or <sup>1</sup>H nucleus in a molecule. As a result, an NMR spectrum effectively maps the carbon–hydrogen framework of an organic molecule. With practice, it’s possible to read this map and derive structural information. **FIGURE 13.4** shows both the <sup>1</sup>H and the <sup>13</sup>C NMR spectra of methyl acetate, CH<sub>3</sub>CO<sub>2</sub>CH<sub>3</sub>. The horizontal axis shows the effective field strength felt by the nuclei, and the vertical axis indicates the intensity of absorption of rf energy. Each peak in the NMR spectrum corresponds to a chemically distinct <sup>1</sup>H or <sup>13</sup>C nucleus in the molecule. Note that NMR spectra are formatted with the zero absorption line at the bottom, whereas IR spectra are formatted with the zero absorption line at the top; **Section 12.5**. Note also that <sup>1</sup>H and <sup>13</sup>C spectra can’t be observed simultaneously on the same spectrometer because different amounts of energy are required to spin-flip the different kinds of nuclei. The two spectra must be recorded separately.
>
> > [!figure] FIGURE 13.4
> > ![[ch13-007.webp|550]]
> > (a) The 1H NMR spectrum and (b) the proton-decoupled 13C NMR spectrum of methyl acetate, CH3CO2CH3. The small peak labeled “TMS” at the far right of each spectrum is a calibration peak, as explained in the next section.
>
> The <sup>13</sup>C NMR spectrum of methyl acetate in **FIGURE 13.4**b shows three peaks, one for each of the three chemically distinct carbon atoms in the molecule. The <sup>1</sup>H NMR spectrum in **FIGURE 13.4**a shows only two peaks, however, even though methyl acetate has six hydrogens. One peak is due to the CH<sub>3</sub>C═O hydrogens, and the other to the −OCH<sub>3</sub> hydrogens. Because the three hydrogens in each methyl group have the same electronic environment, they are shielded to the same extent and are said to be equivalent. Chemically equivalent nuclei always show the same absorption. The two methyl groups themselves, however, are not equivalent, so the two sets of hydrogens absorb at different positions.
>
> The operation of a basic NMR spectrometer is illustrated in **FIGURE 13.5**. An organic sample is dissolved in a suitable solvent (usually deuteriochloroform, CDCl<sub>3</sub>, which has no hydrogens) and placed in a thin glass tube between the poles of a magnet. The strong magnetic field causes the <sup>1</sup>H and <sup>13</sup>C nuclei in the molecule to align in one of the two possible orientations, and the sample is irradiated with rf energy. If the frequency of the rf irradiation is held constant and the strength of the applied magnetic field is varied, each nucleus comes into resonance at a slightly different field strength. A sensitive detector monitors the absorption of rf energy, and its electronic signal is then amplified and displayed as a peak.
>
> > [!figure] FIGURE 13.5
> > ![[ch13-009.webp|481]]
> > Schematic operation of a basic NMR spectrometer. A thin glass tube containing the sample solution is placed between the poles of a strong magnet and irradiated with rf energy.
>
> NMR spectroscopy differs from IR spectroscopy (**Section 12.6**–**Section 12.8**) in that the timescales of the two techniques are quite different. The absorption of infrared energy by a molecule giving rise to a change in vibrational amplitude is an essentially instantaneous process (about 10<sup>–13</sup> s), but the NMR process is much slower (about 10<sup>–3</sup> s). This difference in timescales between IR and NMR spectroscopy is analogous to the difference between cameras operating at very fast and very slow shutter speeds. The fast camera (IR) takes an instantaneous picture and freezes the action. If two rapidly interconverting species are present, IR spectroscopy records the spectrum of both. The slow camera (NMR), however, takes a blurred, time-averaged picture. If two species interconverting faster than 10<sup>3</sup> times per second are present in a sample, NMR records only a single, averaged spectrum, rather than separate spectra of the two discrete species.
>
> Because of this blurring effect, NMR spectroscopy can be used to measure the rates and activation energies of very fast chemical processes. In cyclohexane, for example, a ring-flip (**Section 4.6**) occurs so rapidly at room temperature that axial and equatorial hydrogens can’t be distinguished by NMR; only a single, averaged <sup>1</sup>H NMR absorption is seen for cyclohexane at 25 °C. At –90 °C, however, the ring-flip is slowed down enough that two absorption peaks are visible, one for the six axial hydrogens and one for the six equatorial hydrogens. Knowing the temperature and the rate at which signal blurring begins to occur, it’s possible to calculate that the activation energy for the cyclohexane ring-flip is 45 kJ/mol (10.8 kcal/mol).
>
> ![[ch13-012.webp|342]]
>
> > [!question]- Problem 13-3
> > 2-Chloropropene shows signals for three kinds of protons in its <sup>1</sup>H NMR spectrum. Explain.
> > ![[ch13-011.webp|520]]
> > ![[ch13-010.webp|520]]
> >
> > > [!book]- Book answer
> > > The vinylic C − H protons are nonequivalent.
> > > ![[answers-136.webp|520]]


## 13.3 Chemical Shifts

> [!sec]- Read 13.3
> NMR spectra are displayed on charts that show the applied field strength increasing from left to right (**FIGURE** **13.6**). Thus, the left part of the chart is the low-field, or **downfield**, side, and the right part is the high-field, or **upfield**, side. Nuclei that absorb on the downfield side of the chart require a lower field strength for resonance, implying that they have less shielding. Nuclei that absorb on the upfield side require a higher field strength for resonance, implying that they have more shielding.
>
> *FIGURE 13.6 The NMR chart. The downfield, deshielded side is on the left, and the upfield, shielded side is on the right. The tetramethylsilane (TMS) absorption is used as reference point.*
>
> To define the position of an absorption, the NMR chart is calibrated and a reference point is used. In practice, a small amount of tetramethylsilane [TMS; (CH<sub>3</sub>)<sub>4</sub>Si] is added to the sample so that a reference absorption peak is produced when the spectrum is run. TMS is used as reference for both <sup>1</sup>H and <sup>13</sup>C measurements because in both cases it produces a single peak that occurs upfield of other absorptions normally found in organic compounds. The <sup>1</sup>H and <sup>13</sup>C spectra of methyl acetate in **FIGURE 13.4** have the TMS reference peak indicated.
>
> The position on the chart at which a nucleus absorbs is called its **chemical shift**. The chemical shift of TMS is set as the zero point, and other absorptions normally occur downfield, to the left on the chart. NMR charts are calibrated using an arbitrary scale called the **delta ( δ ) scale**, where 1 δ equals 1 part-per-million (1 ppm) of the spectrometer operating frequency. For example, if we were measuring the <sup>1</sup>H NMR spectrum of a sample using an instrument operating at 200 MHz, 1 δ would be 1 part per million of 200,000,000 Hz, or 200 Hz. If we were measuring the spectrum using a 500 MHz instrument, 1 δ = 500 Hz. The following equation can be used for any absorption:
>
> Although this method of calibrating NMR charts may seem complex, there’s a good reason for it. As we saw earlier, the rf frequency required to bring a given nucleus into resonance depends on the spectrometer’s magnetic field strength. But because there are many different kinds of spectrometers with many different magnetic field strengths available, chemical shifts given in frequency units (Hz) vary from one instrument to another. Thus, a resonance that occurs at 120 Hz downfield from TMS on one spectrometer might occur at 600 Hz downfield from TMS on another spectrometer with a more powerful magnet.
>
> By using a system of measurement in which NMR absorptions are expressed in relative terms (parts per million relative to spectrometer frequency) rather than absolute terms (Hz), it’s possible to compare spectra obtained on different instruments. The chemical shift of an NMR absorption in δ units is constant, regardless of the operating frequency of the spectrometer. A <sup>1</sup>H nucleus that absorbs at 2.0 δ on a 200 MHz instrument also absorbs at 2.0 δ on a 500 MHz instrument. The range in which most NMR absorptions occur is quite narrow. Almost all <sup>1</sup>H NMR absorptions occur from 0 to 10 δ downfield from the proton absorption of TMS, and almost all <sup>13</sup>C absorptions occur from 1 to 220 δ downfield from the carbon absorption of TMS. Thus, there is a likelihood that accidental overlap of nonequivalent signals will occur. The advantage of using an instrument with higher field strength (say, 500 MHz) rather than lower field strength (200 MHz) is that different NMR absorptions are more widely separated at the higher field strength. The chances that two signals will accidentally overlap are therefore lessened, and interpretation of spectra becomes easier. For example, two signals that are only 20 Hz apart at 200 MHz (0.1 ppm) are 50 Hz apart at 500 MHz (still 0.1 ppm).
>
> > [!question]- Problem 13-4
> > The following <sup>1</sup>H NMR peaks were recorded on a spectrometer operating at 200 MHz. Convert each into δ units.
> > **(a)** CHCl<sub>3</sub>; 1454 Hz **(b)** CH<sub>3</sub>Cl; 610 Hz **(c)** CH<sub>3</sub>OH; 693 Hz **(d)** CH<sub>2</sub>Cl<sub>2</sub>; 1060 Hz
> >
> > > [!book]- Book answer
> > > **(a)** 7.27 δ **(b)** 3.05 δ **(c)** 3.46 δ **(d)** 5.30 δ
>
> > [!question]- Problem 13-5
> > When the <sup>1</sup>H NMR spectrum of acetone, CH<sub>3</sub>COCH<sub>3</sub>, is recorded on an instrument operating at 200 MHz, a single sharp resonance at 2.1 δ is seen.
> > **(a)** How many hertz downfield from TMS does the acetone resonance correspond to?
> > **(b)** If the <sup>1</sup>H NMR spectrum of acetone is recorded at 500 MHz, what would the position of the absorption be in δ units?
> > **(c)** How many hertz downfield from TMS does this 500 MHz resonance correspond to? **TABLE 13.2 Regions of the** <sup>1</sup>**H NMR Spectrum**
> > ![[ch13-013.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)** 420 Hz **(b)** 2.1 δ **(c)** 1050 Hz


## 13.4 Chemical Shifts in 1H NMR Spectroscopy

> [!sec]- Read 13.4
> As mentioned previously, differences in chemical shifts are caused by the small local magnetic field of electrons surrounding different nuclei. Nuclei that are more strongly shielded by electrons require a higher applied field to bring them into resonance so they absorb on the right side of the NMR chart. Nuclei that are less strongly shielded need a lower applied field for resonance so they absorb on the left of the NMR chart. Most <sup>1</sup>H chemical shifts fall within the range 0 to 10 δ, which can be divided into the five regions shown in **TABLE 13.2**. By remembering the positions of these regions, it’s often possible to tell at a glance what kinds of protons a molecule contains.
>
> **TABLE 13.3** shows the correlation of <sup>1</sup>H chemical shift with electronic environment in more detail. In general, protons bonded to saturated, sp<sup>3</sup>-hybridized carbons absorb at higher fields, whereas protons bonded to sp<sup>2</sup>-hybridized carbons absorb at lower fields. Protons on carbons that are bonded to electronegative atoms, such as N, O, or halogen, also absorb at lower fields.
>
> > [!figure] TABLE 13.3
> > Correlation of 1H Chemical Shifts with Environment
> > ![[ch13-014.webp|341]]
>
> ![[ch13-023.webp|39]]
>
> > [!worked] Worked Example 13.1: Predicting Chemical Shifts in 1H NMR Spectra
> > Methyl 2,2-dimethylpropanoate (CH<sub>3</sub>)<sub>3</sub>CCO<sub>2</sub>CH<sub>3</sub> has two peaks in its <sup>1</sup>H NMR spectrum. What are their approximate chemical shifts?
> >
> > **Strategy**
> >
> > Identify the types of hydrogens in the molecule, and note whether each is alkyl, vinylic, or next to an electronegative atom. Then predict where each absorbs, using **TABLE 13.3** if necessary.
> >
> > **Solution**
> >
> > The –OCH<sub>3</sub> protons absorb around 3.5 to 4.0 δ because they are on carbon bonded to oxygen. The (CH<sub>3</sub>)<sub>3</sub>C– protons absorb near 1.0 δ because they are typical alkane-like protons.
> >
>
> > [!question]- Problem 13-6
> > Each of the following compounds has a single <sup>1</sup>H NMR peak. Approximately where would you expect each compound to absorb?
> > **(a)**
> > **(b)**
> > **(c)**
> > **(d)**
> > **(e)**
> > **(f)**
> > ![[ch13-015.webp|520]]
> > ![[ch13-016.webp|520]]
> > ![[ch13-017.webp|520]]
> > ![[ch13-018.webp|520]]
> > ![[ch13-019.webp|520]]
> > ![[ch13-020.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)** 1.43 δ **(b)** 2.17 δ **(c)** 7.37 δ **(d)** 5.30 δ **(e)** 9.70 δ **(f)** 2.12 δ
>
> > [!question]- Problem 13-7
> > Identify the different types of protons in the following molecule, and tell where you would expect each to absorb:
> > ![[ch13-021.webp|520]]
> > ![[ch13-022.webp|520]]
> >
> > > [!book]- Book answer
> > > There are seven kinds of protons labeled. The types and expected range of absorption of each follow. **a:** ether, 3.5–4.5 δ; **b:** aryl, 6.5–8.0 δ; **c:** aryl, 6.5–8.0; **d:** vinylic, 4.5–6.5 δ; **e:** vinylic, 4.5–6.5
> > > ![[answers-137.webp|520]]


## 13.5 Integration of 1H NMR Absorptions: Proton Counting

> [!sec]- Read 13.5
> Look at the <sup>1</sup>H NMR spectrum of methyl 2,2-dimethylpropanoate in **FIGURE 13.7**. There are two peaks, corresponding to the two kinds of protons, but the peaks aren’t the same size. The peak at 1.2 δ, due to the (CH<sub>3</sub>)<sub>3</sub>C– protons, is larger than the peak at 3.7 δ, due to the –OCH<sub>3</sub> protons.
>
> *FIGURE 13.7 The 1H NMR spectrum of methyl 2,2-dimethylpropanoate. Integrating the peaks in a stair-step manner shows that they have a 1 : 3 ratio, corresponding to the ratio of the numbers of protons (3 : 9) responsible for each peak. Modern instruments give a direct digital readout of relative peak areas.*
>
> The area under each peak is proportional to the number of protons causing that peak. By electronically measuring, or **integrating**, the area under each peak, it’s possible to measure the relative numbers of the different kinds of protons in a molecule.
>
> Modern NMR instruments provide a digital readout of relative peak areas, but an older, more visual method displays the integrated peak areas as a stair-step line, with the height of each step proportional to the area under the peak, and therefore proportional to the relative number of protons causing the peak. For example, the two steps for the peaks in methyl 2,2-dimethylpropanoate have a 1 : 3 (or 3 : 9) height ratio when integrated—exactly what we expect because the three −OCH<sub>3</sub> protons are equivalent and the nine (CH<sub>3</sub>)<sub>3</sub>C– protons are equivalent.
>
> > [!question]- Problem 13-8
> > How many peaks would you expect in the <sup>1</sup>H NMR spectrum of 1,4-dimethylbenzene (para-xylene, or p-xylene)? What ratio of peak areas would you expect on integration of the spectrum? Refer to Table 13.3 for approximate chemical shifts, and sketch what the spectrum would look like. (Remember from **Section 2.4** that aromatic rings have two resonance forms.)
> > ![[ch13-025.webp|520]]
> > ![[ch13-024.webp|520]]
> >
> > > [!book]- Book answer
> > > Two peaks; 3 : 2 ratio


## 13.6 Spin–Spin Splitting in 1H NMR Spectra

> [!sec]- Read 13.6
> In the <sup>1</sup>H NMR spectra we’ve seen thus far, each different kind of proton in a molecule has given rise to a single peak. It often happens, though, that the absorption of a proton splits into multiple peaks, called a **multiplet**. For example, in the <sup>1</sup>H NMR spectrum of bromoethane shown in **FIGURE 13.8**, the –CH<sub>2</sub>Br protons appear as four peaks (a quartet) centered at 3.42 δ and the –CH<sub>3</sub> protons appear as three peaks (a triplet) centered at 1.68 δ.
>
> *FIGURE 13.8 The 1H NMR spectrum of bromoethane, CH3CH2Br. The –CH2Br protons appear as a quartet at 3.42 δ, and the –CH3 protons appear as a triplet at 1.68 δ.*
>
> Called **spin–spin splitting**, multiple absorptions of a nucleus are caused by the interaction, or **coupling**, of the spins of nearby nuclei. In other words, the tiny magnetic field produced by one nucleus affects the magnetic field felt by a neighboring nucleus. Look at the –CH<sub>3</sub> protons in bromoethane, for example. The three equivalent –CH<sub>3</sub> protons are neighbored by two other magnetic nuclei—the two protons on the adjacent –CH<sub>2</sub>Br group. Each of the neighboring –CH<sub>2</sub>Br protons has its own nuclear spin, which can align either with or against the applied field, producing a tiny effect that is felt by the –CH<sub>3</sub> protons.
>
> There are three ways in which the spins of the two –CH<sub>2</sub>Br protons can align, as shown in **FIGURE 13.9**. If both proton spins align with the applied field, the total effective field felt by the neighboring –CH<sub>3</sub> protons is slightly larger than it would be otherwise. Consequently, the applied field necessary to cause resonance is slightly reduced. Alternatively, if one of the –CH<sub>2</sub>Br proton spins aligns with the field and one aligns against the field, there is no effect on the neighboring –CH<sub>3</sub> protons. (This arrangement can occur in two ways, depending on which of the two proton spins aligns which way.) Finally, if both –CH<sub>2</sub>Br proton spins align against the applied field, the effective field felt by the –CH<sub>3</sub> protons is slightly smaller than it would be otherwise, and the applied field needed for resonance is slightly increased.
>
> > [!figure] FIGURE 13.9
> > ![[ch13-028.webp|457]]
> > The origin of spin–spin splitting in bromoethane. The nuclear spins of neighboring protons, indicated by horizontal arrows, align either with or against the applied field, causing the splitting of absorptions into multiplets.
>
> Any given molecule has only one of the three possible alignments of –CH<sub>2</sub>Br spins, but in a large collection of molecules, all three spin states are represented in a 1 : 2 : 1 statistical ratio. We therefore find that the neighboring –CH<sub>3</sub> protons come into resonance at three slightly different values of the applied field, and we see a 1 : 2 : 1 triplet in the NMR spectrum. One resonance is a little above where it would be without coupling, one is at the same place it would be without coupling, and the third resonance is a little below where it would be without coupling.
>
> In the same way that the –CH<sub>3</sub> absorption of bromoethane is split into a triplet, the –CH<sub>2</sub>Br absorption is split into a quartet. The three spins of the neighboring –CH<sub>3</sub> protons can align in four possible combinations: all three with the applied field, two with and one against (three ways), one with and two against (three ways), or all three against. Thus, four peaks are produced for the –CH<sub>2</sub>Br protons in a 1 : 3 : 3 : 1 ratio.
>
> As a general rule, called the **n + 1 rule**, protons that have n equivalent neighboring protons show n + 1 peaks in their NMR spectrum. For example, the spectrum of 2-bromopropane in **FIGURE 13.10** shows a doublet at 1.71
>
> ![[ch13-026.webp|643]]
>
> by six equivalent neighboring protons on the two methyl groups (n = 6 leads to 6 + 1 = 7 peaks). The doublet is due to signal splitting of the six equivalent methyl protons by the single –CHBr– proton (n = 1 leads to 2 peaks). Integration confirms the expected 6 : 1 ratio.
>
> > [!figure] FIGURE 13.10
> > ![[ch13-027.webp|544]]
> > The 1H NMR spectrum of 2-bromopropane. The –CH3 proton signal at 1.71 δ is split into a doublet, and the –CHBr– proton signal at 4.28 δ is split into a septet. Note that the distance between peaks is the same in both multiplets. Note also that the two outer peaks of the septet are small enough to be nearly missed.
>
> The distance between peaks in a multiplet is called the **coupling constant** and is denoted J. Coupling constants are measured in hertz and generally fall in the range 0 to 18 Hz. The exact value of the coupling constant between two neighboring protons depends on the geometry of the molecule, but a typical value for an open-chain alkane is J = 6 to 8 Hz. The same coupling constant is shared by both groups of hydrogens whose spins are coupled and is independent of spectrometer field strength. In bromoethane, for instance, the –CH<sub>2</sub>Br protons are coupled to the  –CH<sub>3</sub> protons and appear as a quartet with J = 7 Hz. The –CH<sub>3</sub> protons appear as a triplet with the same J = 7 Hz coupling constant.
>
> Because coupling is a reciprocal interaction between two adjacent groups of protons, it’s sometimes possible to tell which multiplets in a complex NMR spectrum are related to each other. If two multiplets have the same coupling constant, they are probably related, and the protons causing those multiplets are therefore adjacent in the molecule.
>
> The most commonly observed coupling patterns and the relative intensities of lines in their multiplets are listed in **TABLE 13.4**. Note that it’s not possible for a given proton to have five equivalent neighboring protons. (Why not?) A six-line multiplet, or sextet, is therefore found only when a proton has five nonequivalent neighboring protons that coincidentally happen to be coupled with an identical coupling constant J.
>
> > [!figure] TABLE 13.4
> > Some Common Spin Multiplicities
> > ![[ch13-029.webp|445]]
>
> Spin–spin splitting in <sup>1</sup>H NMR can be summarized by three rules.
>
> #### RULE 1
>
> **Chemically equivalent protons don’t show spin–spin splitting.** Equivalent protons may be on the same carbon or on different carbons, but their signals don’t split.
>
> ![[ch13-031.webp|298]]
>
> #### RULE 2
>
> **The signal of a proton with n equivalent neighboring protons is split into a multiplet of n** + **1 peaks with** **coupling constant J.** Protons that are farther than two carbon atoms apart don’t usually couple, although they sometimes show weak coupling when they are separated by a π bond.
>
> ![[ch13-030.webp|302]]
>
> #### RULE 3
>
> **Two groups of protons coupled to each other have the same coupling constant, J.**
>
> The spectrum of para-methoxypropiophenone in **FIGURE 13.11** further illustrates these three rules. The downfield absorptions at 6.91 and 7.93 δ are due to the four aromatic-ring protons. There are two kinds of aromatic protons, each of which gives a signal that is split into a doublet by its neighbor. The –OCH<sub>3</sub> signal is unsplit and appears as a sharp singlet at 3.84 δ. The –CH<sub>2</sub>– protons next to the carbonyl group appear at 2.93 δ in the region expected for protons on carbon next to an unsaturated center, and their signal is split into a quartet by coupling with the protons of the neighboring methyl group. The methyl protons appear as a triplet at 1.20 δ in the usual upfield region.
>
> > [!figure] FIGURE 13.11
> > ![[ch13-032.webp|545]]
> > The 1H NMR spectrum of para-methoxypropiophenone.
>
> ![[ch13-040.webp|39]]
>
> > [!worked] Worked Example 13.2: Assigning a Chemical Structure from a 1H NMR Spectrum
> > Propose a structure for a compound, C<sub>5</sub>H<sub>12</sub>O, that fits the following <sup>1</sup>H NMR data: 0.92 δ (3 H, triplet, J = 7 Hz), 1.20 δ (6 H, singlet), 1.50 δ (2 H, quartet, J = 7 Hz), 1.64 δ (1 H, broad singlet).
> >
> > **Strategy**
> >
> > It’s best to begin solving structural problems by calculating a molecule’s degree of unsaturation (we’ll see this again in Worked Example 13.4). In the present instance, a formula of C<sub>5</sub>H<sub>12</sub>O corresponds to a saturated, open-chain molecule, either an alcohol or an ether.
> >
> > To interpret the NMR information, let’s look at each absorption individually. The three-proton absorption at 0.92 δ is due to a methyl group in an alkane-like environment, and the triplet-splitting pattern implies that the CH<sub>3</sub> is next to a CH<sub>2</sub>. Thus, our molecule contains an ethyl group, CH<sub>3</sub>CH<sub>2</sub>–. The six-proton singlet at 1.20 δ is due to two equivalent alkane-like methyl groups attached to a carbon with no hydrogens, (CH<sub>3</sub>)<sub>2</sub>C, and the two-proton quartet at 1.50 δ is due to the CH<sub>2</sub> of the ethyl group. All 5 carbons and 11 of the 12 hydrogens in the molecule are now accounted for. The remaining hydrogen, which appears as a broad one-proton singlet at 1.64
> >
> > ![[ch13-041.webp|643]]
> >
> > the structure: 2-methyl-2-butanol.
> >
> > **Solution**
> >
> > ![[ch13-033.webp|295]]
> >
>
> > [!question]- Problem 13-9
> > Predict the splitting patterns you would expect for each proton in the following molecules:
> > **(a)**
> > **(b)**
> > **(c)**
> > **(d)**
> > **(e)**
> > ![[ch13-034.webp|520]]
> > ![[ch13-035.webp|520]]
> > ![[ch13-036.webp|520]]
> > ![[ch13-037.webp|520]]
> > ![[ch13-038.webp|520]]
> > **(f)**
> > ![[ch13-039.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)**  −CHBr<sub>2</sub>, quartet;  −CH<sub>3</sub>, doublet **(b)** CH<sub>3</sub>O−, singlet;  −OCH<sub>2</sub> −, triplet;  −CH<sub>2</sub>Br, triplet
> > > **(c)** ClCH<sub>2</sub>− , triplet;  −CH<sub>2</sub>−, quintet
> > > **(d)** CH<sub>3</sub>− , triplet;  −CH<sub>2</sub>− , quartet;   −CH− , septet; (CH<sub>3</sub>)<sub>2</sub>, doublet
> > > **(e)** CH<sub>3</sub>−, triplet;  −CH<sub>2</sub>−, quartet;   −CH−, septet; (CH<sub>3</sub>)<sub>2</sub>, doublet
> > > **(f)** CH, triplet,  −CH<sub>2</sub>−, doublet, aromatic C−H, two multiplets
>
> > [!question]- Problem 13-10
> > Draw structures for compounds that meet the following descriptions:
> > **(a)** C<sub>2</sub>H<sub>6</sub>O; one singlet **(b)** C<sub>3</sub>H<sub>7</sub>Cl; one doublet and one septet **(c)** C<sub>4</sub>H<sub>8</sub>Cl<sub>2</sub>O; two triplets
> > **(d)** C<sub>4</sub>H<sub>8</sub>O<sub>2</sub>; one singlet, one triplet, and one quartet
> >
> > > [!book]- Book answer
> > > **(a)** CH<sub>3</sub>OCH<sub>3</sub> **(b)** CH<sub>3</sub>CH(Cl)CH<sub>3</sub> **(c)** ClCH<sub>2</sub>CH<sub>2</sub>OCH<sub>2</sub>CH<sub>2</sub>Cl
> > > **(d)** CH<sub>3</sub>CH<sub>2</sub>CO<sub>2</sub>CH<sub>3</sub> or CH<sub>3</sub>CO<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub>
>
> > [!question]- Problem 13-11
> > The integrated <sup>1</sup>H NMR spectrum of a compound of formula C<sub>4</sub>H<sub>10</sub>O is shown in Figure 13.12. Propose a structure.
> > ![[ch13-043.webp|520]]
> > **FIGURE 13.12** An integrated <sup>1</sup>H NMR spectrum for Problem 11. formed on substitution of H by X would be different constitutional isomers. In butane, for instance, the –CH<sub>3</sub> protons are different from the –CH<sub>2</sub>– protons. They therefore give different products on substitution by X than the –CH<sub>2</sub> protons and would likely show different NMR absorptions.
> > ![[ch13-042.webp|520]]
> > the same product would be formed regardless of which H is substituted by X. In butane, for instance, the six –CH<sub>3</sub> hydrogens on C1 and C4 are identical, would give the identical structure on substitution by X, and would show an identical NMR absorption. Such protons are said to be **homotopic**.
> >
> > > [!book]- Book answer
> > > CH<sub>3</sub>CH<sub>2</sub>OCH<sub>2</sub>CH<sub>3</sub>


## 13.7 1H NMR Spectroscopy and Proton Equivalence

> [!sec]- Read 13.7
> Because each electronically distinct hydrogen in a molecule has its own unique absorption, one use of <sup>1</sup>H NMR is to find out how many kinds of electronically nonequivalent hydrogens are present. In the <sup>1</sup>H NMR spectrum of methyl acetate shown previously in **FIGURE 13.4**a, for instance, there are two signals, corresponding to the two kinds of nonequivalent protons present, CH<sub>3</sub>C═O protons and –OCH<sub>3</sub> protons.
>
> For relatively small molecules, a quick look at the structure is often enough to decide how many kinds of protons are present and thus how many NMR absorptions might appear. If in doubt, though, the equivalence or nonequivalence of two protons can be determined by comparing the structures that would be formed if each hydrogen were replaced by an X group. There are four possibilities.
>
> • One possibility is that the protons are chemically unrelated and thus nonequivalent. If so, the products
>
> • A second possibility is that the protons are chemically identical and thus electronically equivalent. If so,
>
> ![[ch13-052.webp|333]]
>
> • The third possibility is a bit more subtle. Although they might at first seem homotopic, the two –CH<sub>2</sub>– hydrogens on C2 in butane (and the two –CH<sub>2</sub>– hydrogens on C3) are in fact not identical. Substitution by X of a hydrogen at C2 (or C3) would form a new chirality center, so different enantiomers (**Section 5.1**) would result, depending on whether the pro-R or pro-S hydrogen had been substituted (**Section 5.11**). Such hydrogens, whose substitution by X would lead to different enantiomers, are said to be **enantiotopic**. Enantiotopic hydrogens, even though not identical, are nevertheless electronically equivalent and thus have the same NMR absorption.
>
> ![[ch13-051.webp|456]]
>
> • The fourth possibility arises in chiral molecules, such as (R)-2-butanol. The two –CH<sub>2</sub>– hydrogens at C3 are neither homotopic nor enantiotopic. Because substitution of a hydrogen at C3 would form a second chirality center, different diastereomers (**Section 5.6**) would result, depending on whether the pro-R or pro-S hydrogen had been substituted. Such hydrogens, whose substitution by X leads to different diastereomers, are said to be **diastereotopic**. Diastereotopic hydrogens are neither chemically nor electronically equivalent. They are completely different and would likely show different NMR absorptions.
>
> ![[ch13-050.webp|446]]
>
> > [!question]- Problem 13-12
> > Identify the indicated sets of protons as unrelated, homotopic, enantiotopic, or diastereotopic:
> > **(a)**
> > ![[ch13-049.webp|520]]
> > **(b)**
> > ![[ch13-048.webp|520]]
> > **(c)**
> > ![[ch13-047.webp|520]]
> > **(d)**
> > ![[ch13-046.webp|520]]
> > **(e)**
> > **(f)**
> > ![[ch13-045.webp|520]]
> > ![[ch13-044.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)** Enantiotopic **(b)** Diastereotopic **(c)** Diastereotopic **(d)** Diastereotopic
> > > **(e)** Diastereotopic **(f)** Homotopic
>
> > [!question]- Problem 13-13
> > How many kinds of electronically nonequivalent protons are present in each of the following compounds, and thus how many NMR absorptions might you expect in each?
> > **(a)** CH<sub>3</sub>CH<sub>2</sub>Br **(b)** CH<sub>3</sub>OCH<sub>2</sub>CH(CH<sub>3</sub>)<sub>2</sub> **(c)** CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>NO<sub>2</sub> **(d)** Methylbenzene
> > **(e)** 2-Methyl-1-butene **(f)** cis-3-Hexene
> >
> > > [!mine]- My solution (worked)
> > > **(a)** CH₃CH₂Br: **2** kinds (CH₃, CH₂Br).
> > > **(b)** CH₃OCH₂CH(CH₃)₂: **4** kinds (OCH₃, OCH₂, CH, the two equivalent CH₃).
> > > **(c)** CH₃CH₂CH₂NO₂: **3** kinds (CH₃, CH₂, CH₂NO₂).
> > > **(d)** Methylbenzene: **4** kinds (CH₃, ortho, meta and para ring H). In practice the ring H atoms overlap near 7.2 δ.
> > > **(e)** 2-Methylbut-1-ene, CH₂=C(CH₃)CH₂CH₃: **5** kinds. The two =CH₂ hydrogens are non-equivalent (one is cis to CH₃, the other cis to C₂H₅), plus the C2–CH₃, CH₂ and CH₃.
> > > **(f)** cis-Hex-3-ene, CH₃CH₂CH=CHCH₂CH₃: **3** kinds (CH₃, CH₂, =CH), because of the molecule's symmetry.
>
> > [!question]- Problem 13-14
> > How many absorptions would you expect (S)-malate, an intermediate in carbohydrate metabolism, to have in its <sup>1</sup>H NMR spectrum? Explain.
> > ![[ch13-055.webp|520]]
> > ![[ch13-054.webp|520]]
> > ![[ch13-053.webp|520]]
> > at 7.42 δ and a broad absorption at 7.57 δ. a doublet with J = 6 Hz by the adjacent proton at C2.
> >
> > > [!book]- Book answer
> > > 4


## 13.8 More Complex Spin–Spin Splitting Patterns

> [!sec]- Read 13.8
> In the <sup>1</sup>H NMR spectra we’ve seen so far, the chemical shifts of different protons have been distinct and the spin–spin splitting patterns have been straightforward. It often happens, however, that different kinds of hydrogens in a molecule have accidentally overlapping signals. The spectrum of toluene (methylbenzene) in **FIGURE 13.13**, for example, shows that the five aromatic ring protons give a complex, overlapping pattern, even though they aren’t all equivalent.
>
> *FIGURE 13.13 The 1H NMR spectrum of toluene, showing the accidental overlap of the five nonequivalent aromatic ring protons.*
>
> Yet another complication in <sup>1</sup>H NMR spectroscopy arises when a signal is split by two or more nonequivalent kinds of protons, as is the case with trans-cinnamaldehyde, isolated from oil of cinnamon (**FIGURE 13.14**). Although the n + 1 rule predicts splitting caused by equivalent protons, splittings caused by nonequivalent protons are more complex.
>
> *FIGURE 13.14 The 1H NMR spectrum of trans-cinnamaldehyde. The signal of the proton at C2 (blue) is split into four peaks—a doublet of doublets—by the two nonequivalent neighboring protons.*
>
> To understand the <sup>1</sup>H NMR spectrum of trans-cinnamaldehyde, we have to isolate the different parts and look at the signal of each proton individually.
>
> • The five aromatic proton signals (black in **FIGURE 13.14**) overlap into a complex pattern with a large peak
>
> • The aldehyde proton signal at C1 (**red**) appears in the normal downfield position at 9.69 δ and is split into
>
> • The vinylic proton at C3 (**green**) is next to the aromatic ring and is therefore shifted downfield from the normal vinylic region. This C3 proton signal appears as a doublet centered at 7.49 δ. Because it has one neighbor proton at C2, its signal is split into a doublet, with J = 12 Hz.
>
> • The C2 vinylic proton signal (**blue**) appears at 6.73 δ and shows an interesting, four-line absorption pattern. It is coupled to the two nonequivalent protons at C1 and C3 with two different coupling constants: J<sub>1-2</sub> = 6 Hz and J<sub>2-3</sub> = 12 Hz.
>
> A good way to understand the effect of multiple coupling, such as that occurring for the C2 proton of trans-cinnamaldehyde, is to draw a tree diagram, like that in **FIGURE 13.15**. The diagram shows the individual effect of each coupling constant on the overall pattern. Coupling with the C3 proton splits the signal of the C2 proton in trans-cinnamaldehyde into a doublet with J =12 Hz. Further coupling with the aldehyde proton then splits each peak of the doublet into new doublets with J = 6 Hz, and we therefore observe a four-line spectrum for the C2 proton.
>
> > [!figure] FIGURE 13.15
> > ![[ch13-057.webp|333]]
> > A tree diagram for the C2 proton of trans-cinnamaldehyde shows how it is coupled to the C1 and C3 protons with different coupling constants.
>
> One further trait evident in the cinnamaldehyde spectrum is that the four peaks of the C2 proton signal are not all the same size. The two left-hand peaks are somewhat larger than the two right-hand peaks. Such a size difference occurs whenever coupled nuclei have similar chemical shifts—in this case, 7.49 δ for the C3 proton and 6.73 δ for the C2 proton. The peaks nearer the signal of the coupled partner are always larger, and the peaks farther from the signal of the coupled partner are always smaller. Thus, the left-hand peaks of the C2 proton multiplet at 6.73 δ are closer to the C3 proton absorption at 7.49 δ and are larger than the right-hand peaks. At the same time, the right-hand peak of the C3 proton doublet at 7.49 δ is larger than the left-hand peak because it is closer to the C2 proton multiplet at 6.73 δ. This skewing effect on multiplets can often be useful because it tells where to look in the spectrum to find the coupled partner: look in the direction of the larger peaks.
>
> > [!question]- Problem 13-15
> > 3-Bromo-1-phenyl-1-propene shows a complex NMR spectrum in which the vinylic proton at C2 is coupled with both the C1 vinylic proton (J = 16 Hz) and the C3 methylene protons (J = 8 Hz). Draw a tree diagram for the C2 proton signal, and account for the fact that a five-line multiplet is observed.
> > ![[ch13-056.webp|520]]
> >
> > > [!book]- Book answer
> > > J<sub>1–2</sub> = 16 Hz; J<sub>2–3</sub> = 8 Hz
> > > ![[answers-141.webp|520]]


## 13.9 Uses of 1H NMR Spectroscopy

> [!sec]- Read 13.9
> NMR is used to help identify the product of nearly every reaction run in the laboratory. For example, we said in **Section 8.5** that hydroboration–oxidation of alkenes occurs with non-Markovnikov regiochemistry to yield the less highly substituted alcohol. With the help of NMR, we can now prove this statement.
>
> Does hydroboration–oxidation of methylenecyclohexane yield cyclohexylmethanol or 1-methylcyclohexanol?
>
> ![[ch13-059.webp|417]]
>
> The <sup>1</sup>H NMR spectrum of the reaction product is shown in **FIGURE 13.16**a. The spectrum shows a two-proton peak at 3.40 δ, indicating that the product has a –CH<sub>2</sub>– group bonded to an electronegative oxygen atom (–CH<sub>2</sub>OH). Furthermore, the spectrum shows no large three-proton singlet absorption near 1 δ, where we would expect the signal of a quaternary –CH<sub>3</sub> group to appear. (**FIGURE 13.16**b) gives the spectrum of 1-methylcyclohexanol, the alternative product.) Thus, it’s clear that cyclohexylmethanol is the reaction product.
>
> > [!figure] FIGURE 13.16
> > ![[ch13-058.webp|545]]
> > (a) The 1H NMR spectrum of cyclohexylmethanol, the product from hydroboration–oxidation of methylenecyclohexane, and (b) the 1H NMR spectrum of 1-methylcyclohexanol, the possible alternative reaction product.
>
> > [!question]- Problem 13-16
> > How could you use <sup>1</sup>H NMR to determine the regiochemistry of electrophilic addition to alkenes? For example, does addition of HCl to 1-methylcyclohexene yield 1-chloro-1-methylcyclohexane or 1-chloro-2-methylcyclohexane?
> >
> > > [!book]- Book answer
> > > 1-Chloro-1-methylcyclohexane has a singlet methyl absorption.


## 13.10 13C NMR Spectroscopy: Signal Averaging and FT–NMR

> [!sec]- Read 13.10
> In some ways, it’s surprising that carbon NMR is even possible. After all, <sup>12</sup>C, the most abundant carbon isotope, has no nuclear spin and can’t be seen by NMR. Carbon-13 is the only naturally occurring carbon isotope with a nuclear spin, but its natural abundance is only 1.1%. Thus, only about 1 of every 100 carbon atoms in an organic sample can be observed by NMR. The problem of low abundance has been overcome, however, by the use of signal averaging and Fourier-transform NMR (**FT–NMR**). Signal averaging increases instrument sensitivity, and FT–NMR increases instrument speed. The low natural abundance of <sup>13</sup>C means that any individual NMR spectrum is extremely “noisy.” That is, the signals are so weak that they are cluttered with random background electronic noise, as shown in **FIGURE** **13.17**a. If, however, hundreds or thousands of individual runs are added together by a computer and then averaged, a greatly improved spectrum results (**FIGURE 13.17**b). Background noise, because of its random nature, increases very slowly as the runs are added, while the nonzero signals stand out clearly. Unfortunately, the value of signal averaging is limited when using the method of NMR spectrometer operation described in **Section 13.2**, because it takes about 5 to 10 minutes to obtain a single spectrum. Thus, a faster way to obtain spectra is needed if signal averaging is to be used.
>
> > [!figure] FIGURE 13.17
> > ![[ch13-060.webp|541]]
> > Carbon-13 NMR spectra of 1-pentanol, CH3CH2CH2CH2CH2OH. Spectrum (a) is a single run, showing the large amount of background noise. Spectrum (b) is an average of 200 runs.
>
> In the method of NMR spectrometer operation described in **Section 13.2**, the rf frequency is held constant while the strength of the magnetic field is varied so that all signals in the spectrum are recorded sequentially. In the FT–NMR technique used by modern spectrometers, however, all the signals are recorded simultaneously. A sample is placed in a magnetic field of constant strength and is irradiated with a short pulse of rf energy that covers the entire range of useful frequencies. All <sup>1</sup>H or <sup>13</sup>C nuclei in the sample resonate at once, giving a complex, composite signal that is mathematically manipulated using so-called Fourier transforms and then displayed in the usual way. Because all resonance signals are collected at once, it takes only a few seconds rather than a few minutes to record an entire spectrum.
>
> Combining the speed of FT–NMR with the sensitivity enhancement of signal averaging is what gives modern NMR spectrometers their power. Literally thousands of spectra can be taken and averaged in a few hours, resulting in sensitivity so high that a <sup>13</sup>C NMR spectrum can be obtained from less than 0.1 mg of sample and a <sup>1</sup>H spectrum can be recorded from only a few micrograms. One further question needs to be answered before moving forward with our discussion of <sup>13</sup>C NMR. Why is spin–spin splitting seen only for <sup>1</sup>H NMR? Why is there no splitting of carbon signals into multiplets in <sup>13</sup>C NMR? After all, you might expect that the spin of a given <sup>13</sup>C nucleus would couple with the spin of an adjacent magnetic nucleus, either <sup>13</sup>C or <sup>1</sup>H. No coupling of a <sup>13</sup>C nucleus with nearby carbons is seen because their low natural abundance makes it unlikely that two <sup>13</sup>C nuclei will be adjacent. No coupling of a <sup>13</sup>C nucleus with nearby hydrogens is seen because <sup>13</sup>C spectra are normally recorded using broadband decoupling. At the same time that the sample is irradiated with a pulse of rf energy to cover the carbon resonance frequencies, it is also irradiated by a second band of rf energy covering all the hydrogen resonance frequencies. This second irradiation makes the hydrogens spin-flip so rapidly that their local magnetic fields average to zero and no coupling with carbon spins occurs.


## 13.11 Characteristics of 13C NMR Spectroscopy

> [!sec]- Read 13.11
> At its simplest, <sup>13</sup>C NMR makes it possible to count the number of different carbon atoms in a molecule. Look at the <sup>13</sup>C NMR spectra of methyl acetate and 1-pentanol shown previously in **FIGURE 13.4**b and **FIGURE 13.17**b. In each case, a single sharp resonance line is observed for each different carbon atom. Most <sup>13</sup>C resonances are between 0 and 220 ppm downfield from the TMS reference line, with the exact chemical shift of each <sup>13</sup>C resonance dependent on that carbon’s electronic environment within the molecule. **FIGURE 13.18** shows the correlation of chemical shift with environment.
>
> > [!figure] FIGURE 13.18
> > ![[ch13-061.webp|591]]
> > Chemical shift correlations for 13C NMR.
>
> The factors that determine chemical shifts are complex, but it’s possible to make some generalizations from the data in **FIGURE 13.18**. One trend is that a carbon atom’s chemical shift is affected by the electronegativity of nearby atoms. Carbons bonded to oxygen, nitrogen, or halogen absorb downfield (to the left) of typical alkane carbons. Because electronegative atoms attract electrons, they pull electrons away from neighboring carbon atoms, causing those carbons to be deshielded and to come into resonance at a lower field. Another trend is that sp<sup>3</sup>-hybridized carbons generally absorb from 0 to 90 δ, while sp<sup>2</sup> carbons absorb from 110 to 220 δ. Carbonyl carbons (C=O) are particularly distinct in <sup>13</sup>C NMR and are always found at the low-field end of the spectrum, from 160 to 220 δ. **FIGURE 13.19** shows the <sup>13</sup>C NMR spectra of 2-butanone and para-bromoacetophenone and indicates the peak assignments. Note that the C=O carbons are at the left edge of the spectrum in each case.
>
> > [!figure] FIGURE 13.19
> > ![[ch13-062.webp|542]]
> > Carbon-13 NMR spectra of (a) 2-butanone and (b) para-bromoacetophenone.
>
> The <sup>13</sup>C NMR spectrum of para-bromoacetophenone is interesting in several ways. Note particularly that only six carbon absorptions are observed, even though the molecule contains eight carbons. para-bromoacetophenone has a symmetry plane that makes ring carbons 4 and 4′, and ring carbons 5 and 5′ equivalent. (Remember from **Section 2.4** that aromatic rings have two resonance forms.) Thus, the six ring carbons show only four absorptions in the range 128 to 137 δ.
>
> ![[ch13-063.webp|371]]
>
> A second interesting point about both spectra in **FIGURE 13.19** is that the peaks aren’t uniform in size. Some peaks are larger than others even though they are one-carbon resonances (except for the two 2-carbon peaks of para-bromoacetophenone). This difference in peak size is a general feature of broadband-decoupled <sup>13</sup>C NMR spectra, and explains why we can’t integrate <sup>13</sup>C NMR spectra in the same way we integrate the resonances in a <sup>1</sup>H NMR spectrum. The local environment of each carbon atom determines not only its chemical shift but also the time it takes for the nuclei to return to their equilibrium state after receiving a pulse of rf radiation and flipping their spins. Quaternary carbons, regardless of their hybridization state or substituents, typically give smaller resonances than primary, secondary, or tertiary carbons.
>
> ![[ch13-064.webp|39]]
>
> > [!worked] Worked Example 13.3: Predicting Chemical Shifts in 13C NMR Spectra
> > At what approximate positions would you expect ethyl acrylate, H<sub>2</sub>C═CHCO<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub>, to show <sup>13</sup>C NMR absorptions?
> >
> > **Strategy**
> >
> > Identify the distinct carbons in the molecule, and note whether each is alkyl, vinylic, aromatic, or in a carbonyl group. Then predict where each absorbs, using **FIGURE 13.18** as necessary.
> >
> > **Solution**
> >
> > Ethyl acrylate has five chemically distinct carbons: two different C=C, one C=O, one O–C, and one alkyl C. From
> >
> > ![[ch13-068.webp|421]]
> >
> > The actual absorptions are at 14.1, 60.5, 128.5, 130.3, and 166.0 δ.
> >
>
> > [!question]- Problem 13-17
> > Predict the number of carbon resonance lines you would expect in the <sup>13</sup>C NMR spectra of the following compounds:
> > **(a)** Methylcyclopentane **(b)** 1-Methylcyclohexene **(c)** 1,2-Dimethylbenzene
> > **(d)** 2-Methyl-2-butene **(e)**
> > **(f)**
> > ![[ch13-065.webp|520]]
> > ![[ch13-066.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)** 4 **(b)** 7 **(c)** 4 **(d)** 5 **(e)** 5 **(f)** 7
>
> > [!question]- Problem 13-18
> > Propose structures for compounds that fit the following descriptions:
> > **(a)** A hydrocarbon with seven lines in its <sup>13</sup>C NMR spectrum
> > **(b)** A six-carbon compound with only five lines in its <sup>13</sup>C NMR spectrum
> > **(c)** A four-carbon compound with three lines in its <sup>13</sup>C NMR spectrum
> >
> > > [!book]- Book answer
> > > **(a)** 1,3-Dimethylcyclopentene **(b)** 2-Methylpentane **(c)** 1-Chloro-2-methylpropane
>
> > [!question]- Problem 13-19
> > Classify the resonances in the <sup>13</sup>C NMR spectrum of methyl propanoate, CH<sub>3</sub>CH<sub>2</sub>CO<sub>2</sub>CH<sub>3</sub> (Figure 13.20).
> > ![[ch13-067.webp|520]]
> > **FIGURE 13.20** <sup>13</sup>C NMR spectrum of methyl propanoate, Problem 19.
> >
> > > [!book]- Book answer
> > > −CH<sub>3</sub>, 9.3 δ;  −CH<sub>2</sub>− , 27.6 δ; C=O, 174.6 δ;− OCH<sub>3</sub>, 51.4 δ


## 13.12 DEPT 13C NMR Spectroscopy

> [!sec]- Read 13.12
> Numerous techniques developed in recent years have made it possible to obtain enormous amounts of information from <sup>13</sup>C NMR spectra. Among these techniques is one called **DEPT–NMR**, for distortionless enhancement by polarization transfer, which makes it possible to distinguish between signals due to CH<sub>3</sub>, CH<sub>2</sub>, CH, and quaternary carbons. That is, the number of hydrogens attached to each carbon in a molecule can be determined.
>
> A DEPT experiment is usually done in three stages, as shown in **FIGURE 13.21** for 6-methyl-5-hepten-2-ol. The first stage is to run an ordinary spectrum (called a broadband-decoupled spectrum) to locate the chemical shifts of all carbons. Next, a second spectrum called a DEPT-90 is run, using special conditions under which only signals due to CH carbons appear. Signals due to CH<sub>3</sub>, CH<sub>2</sub>, and quaternary carbons are absent. Finally, a third spectrum called a DEPT-135 is run, using conditions under which CH<sub>3</sub> and CH resonances appear as positive signals, CH<sub>2</sub> resonances appear as negative signals—that is, as peaks below the baseline—and quaternary carbons are again absent.
>
> > [!figure] FIGURE 13.21
> > ![[ch13-069.webp|544]]
> > DEPT–NMR spectra for 6-methyl-5-hepten-2-ol. Part (a) is an ordinary broadband-decoupled spectrum, which shows signals for all eight carbons. Part (b) is a DEPT-90 spectrum, which shows only signals for the two CH carbons. Part (c) is a DEPT-135 spectrum, which shows positive signals for the two CH and three CH3 carbons and negative signals for the two CH2 carbons.
>
> Putting together the information from all three spectra makes it possible to tell the number of hydrogens attached to each carbon. The CH carbons are identified in the DEPT-90 spectrum, the CH<sub>2</sub> carbons are identified as negative peaks in the DEPT-135 spectrum, the CH<sub>3</sub> carbons are identified by subtracting the CH peaks from the positive peaks in the DEPT-135 spectrum, and quaternary carbons are identified by subtracting all peaks in the DEPT-135 spectrum from the peaks in the broadband-decoupled spectrum.
>
> ![[ch13-070.webp|365]]
>
> ![[ch13-072.webp|39]]
>
> > [!worked] Worked Example 13.4: Assigning a Chemical Structure from a 13C NMR Spectrum
> > Propose a structure for an alcohol, C<sub>4</sub>H<sub>10</sub>O, that has the following <sup>13</sup>C NMR spectral data: Broadband decoupled <sup>13</sup>C NMR: 19.0, 31.7, 69.5 δ;
> >
> > DEPT-90: 31.7 δ;
> >
> > DEPT-135: positive peak at 19.0 δ, negative peak at 69.5 δ.
> >
> > **Strategy**
> >
> > As noted in **Section 7.2**, it usually helps with compounds of known formula but unknown structure to calculate the compound’s degree of unsaturation. In the present instance, a formula of C<sub>4</sub>H<sub>10</sub>O corresponds to a saturated, open-chain molecule. To gain information from the <sup>13</sup>C data, let’s begin by noting that the unknown alcohol has four carbon atoms, yet has only three NMR absorptions, which implies that two of the carbons must be equivalent. Looking at chemical shifts, two of the absorptions are in the typical alkane region (19.0 and 31.7 δ), while one is in the region of a carbon bonded to an electronegative atom (69.5 δ)—oxygen in this instance. The DEPT-90 spectrum tells us that the alkyl carbon at 31.7 δ is tertiary (CH); the DEPT-135 spectrum tells us that the alkyl carbon at 19.0 δ is a methyl (CH<sub>3</sub>) and that the carbon bonded to oxygen (69.5 δ) is secondary (CH<sub>2</sub>). The two equivalent carbons are probably both methyls bonded to the same tertiary carbon, (CH<sub>3</sub>)<sub>2</sub>CH–. We can now put the pieces together to propose a structure: 2-methyl-1-propanol.
> >
> > **Solution**
> >
> > ![[ch13-071.webp|267]]
> >
>
> > [!question]- Problem 13-20
> > Assign a chemical shift to each carbon in 6-methyl-5-hepten-2-ol (Figure 13.21).
> >
> > > [!book]- Book answer
> > > ![[answers-140.webp|520]]
>
> > [!question]- Problem 13-21
> > Estimate the chemical shift of each carbon in the following molecule. Predict which carbons will appear in the DEPT-90 spectrum, which will give positive peaks in the DEPT-135 spectrum, and which will give negative peaks in the DEPT-135 spectrum.
> > ![[ch13-073.webp|520]]
> >
> > > [!book]- Book answer
> > > ![[answers-139.webp|520]]
>
> > [!question]- Problem 13-22
> > Propose a structure for an aromatic hydrocarbon, C<sub>11</sub>H<sub>16</sub>, that has the following <sup>13</sup>C NMR spectral data: Broadband decoupled: 29.5, 31.8, 50.2, 125.5, 127.5, 130.3, 139.8 δ DEPT-90: 125.5, 127.5, 130.3 δ DEPT-135: positive peaks at 29.5, 125.5, 127.5, 130.3 δ; negative peak at 50.2 δ
> > ![[ch13-074.webp|520]]
> > ![[ch13-075.webp|520]]
> > **The** <sup>13</sup>**C** **NMR** **spectrum** **of** **1-methylcyclohexene,** **the** **E2** **reaction** **product** **from** **treatment** **of**
> >
> > > [!book]- Book answer
> > > ![[answers-138.webp|520]]


## 13.13 Uses of 13C NMR Spectroscopy

> [!sec]- Read 13.13
> The information derived from <sup>13</sup>C NMR spectroscopy is extraordinarily useful for structure determination. Not only can we count the number of nonequivalent carbon atoms in a molecule, we can also get information about the electronic environment of each carbon and find how many protons are attached to each. As a result, we can address many structural questions that go unanswered by IR spectroscopy or mass spectrometry.
>
> Here’s an example: how do we know that the E2 reaction of an alkyl halide follows Zaitsev’s rule (**Section 11.7**)? Does treatment of 1-chloro-1-methylcyclohexane with a strong base give predominantly the trisubstituted alkene 1-methylcyclohexene or the disubstituted alkene methylenecyclohexane?
>
> 1-Methylcyclohexene will have five sp<sup>3</sup>-carbon resonances in the 20 to 50 δ range and two sp<sup>2</sup>-carbon resonances in the 100 to 150 δ range. Methylenecyclohexane, however, because of its symmetry, will have only three sp<sup>3</sup>-carbon resonance peaks and two sp<sup>2</sup>-carbon peaks. The spectrum of the actual reaction product, shown in **FIGURE 13.22**, clearly identifies 1-methylcyclohexene as the product of this E2 reaction.
>
> *1-chloro-1-methylcyclohexane with base.*
>
> > [!question]- Problem 13-23
> > We saw in **Section 9.3** that addition of HBr to a terminal alkyne leads to the Markovnikov addition product, with the Br bonding to the more highly substituted carbon. How could you use <sup>13</sup>C NMR to identify the product of the addition of 1 equivalent of HBr to 1-hexyne?
> > ![[ch13-077.webp|520]]
> >
> > > [!book]- Book answer
> > > A DEPT-90 spectrum would show two absorptions for the non-Markovnikov product (RCH CHBr) but no absorptions for the Markovnikov product (RBrC CH<sub>2</sub>).


## Chemistry Matters

> [!sec]- Read Chemistry Matters
> #### Magnetic Resonance Imaging (MRI)
>
> As practiced by organic chemists, NMR spectroscopy is a powerful method of structure determination. A small amount of sample, typically a few milligrams or less, is dissolved in a small amount of solvent, the solution is placed in a thin glass tube, and the tube is placed into the narrow (1–2 cm) gap between the poles of a strong magnet. Imagine, though, that a much larger NMR instrument were available. Instead of a few milligrams, the sample size could be tens of kilograms; instead of a narrow gap between magnet poles, the gap could be large enough for a whole person to climb into so that an NMR spectrum of body parts could be obtained. That large instrument is exactly what’s used for magnetic resonance imaging (MRI), a diagnostic technique of enormous value to the medical community.
>
> Like NMR spectroscopy, MRI takes advantage of the magnetic properties of certain nuclei, typically hydrogen, and of the signals emitted when those nuclei are stimulated by radiofrequency energy. Unlike what happens in NMR spectroscopy, though, MRI instruments use data manipulation techniques to look at the three-dimensional location of magnetic nuclei in the body rather than at the chemical nature of the nuclei. As noted, most MRI instruments currently look at hydrogen, present in abundance wherever there is water or fat in the body.
>
> The signals detected by MRI vary with the density of hydrogen atoms and with the nature of their surroundings, allowing identification of different types of tissue and even allowing the visualization of motion. For example, the volume of blood leaving the heart in a single stroke can be measured, and heart motion can be observed. Soft tissues that don’t show up well on X-ray images can be seen clearly, allowing diagnosis of brain tumors, strokes, and other conditions. This technique is also valuable in diagnosing damage to knees or other joints and is a noninvasive alternative to surgical explorations.
>
> Several types of atoms in addition to hydrogen can be detected by MRI, and the applications of images based on <sup>31</sup>P atoms are being explored. This approach holds great promise for studies of metabolism.
>
> > [!figure] FIGURE 13.23
> > ![[ch13-076.webp|324]]
> > If you’re a runner, you really don’t want this to happen to you. The MRI of this left knee shows bone formation in the tissue in a patient with osteochondroma. (credit: “Osteochondroma MRI” by Michael R Carmont, Sian Davies, Daniel Gey van Pittius and Robin Rees/ Wikimedia Commons, CC BY 2.0)


## Key Terms

[[13 Definitions#chemical shift|chemical shift]], [[13 Definitions#coupling|coupling]], [[13 Definitions#coupling constant (J)|coupling constant (J)]], [[13 Definitions#delta ( δ ) scale|delta ( δ ) scale]], [[13 Definitions#DEPT-NMR|DEPT-NMR]], [[13 Definitions#diastereotopic|diastereotopic]], [[13 Definitions#downfield|downfield]], [[13 Definitions#enantiotopic|enantiotopic]], [[13 Definitions#FT–NMR|FT–NMR]], [[13 Definitions#homotopic|homotopic]], [[13 Definitions#integration|integration]], [[13 Definitions#multiplet|multiplet]], [[13 Definitions#n + 1 rule|n + 1 rule]], [[13 Definitions#nuclear|nuclear]], [[13 Definitions#shielding|shielding]], [[13 Definitions#spin–spin splitting|spin–spin splitting]], [[13 Definitions#upfield|upfield]]


## Summary

**Nuclear magnetic resonance spectroscopy**, or **NMR**, is the most valuable of the numerous spectroscopic techniques used for structure determination. Although we focused in this chapter on NMR applications with small molecules, more advanced NMR techniques are also used in biological chemistry to study protein structure and folding. When magnetic nuclei, such as <sup>1</sup>H and <sup>13</sup>C, are placed in a strong magnetic field, their spins orient either with or against the field. On irradiation with radiofrequency (rf) waves, energy is absorbed and the nuclei “spin-flip” from the lower energy state to the higher energy state. This absorption of rf energy is detected, amplified, and displayed as an NMR spectrum. Each electronically distinct <sup>1</sup>H or <sup>13</sup>C nucleus in a molecule comes into resonance at a slightly different value of the applied field, thereby producing a unique absorption signal. The exact position of each peak is called the **chemical shift**. Chemical shifts are caused by electrons setting up tiny local magnetic fields that **shield** a nearby nucleus from the applied field.

The NMR chart is calibrated in **delta units ( δ )**, where 1 δ = 1 ppm of spectrometer frequency. Tetramethylsilane (TMS) is used as a reference point because it shows both <sup>1</sup>H and <sup>13</sup>C absorptions at unusually high values of applied magnetic field. The TMS absorption occurs on the right-hand (**upfield**) side of the chart and is arbitrarily assigned a value of 0 δ. <sup>13</sup>C spectra are run on Fourier-transform NMR (**FT–NMR**) spectrometers using broadband decoupling of proton spins so that each chemically distinct carbon shows a single unsplit resonance line. As with <sup>1</sup>H NMR, the chemical shift of each <sup>13</sup>C signal provides information about a carbon’s chemical environment in the sample. In addition, the number of protons attached to each carbon can be determined using the DEPT–NMR technique. In <sup>1</sup>H NMR spectra, the area under each absorption peak can be electronically **integrated** to determine the relative number of hydrogens responsible for each peak. In addition, neighboring nuclear spins can **couple**, causing the **spin–spin splitting** of NMR peaks into **multiplets**. The NMR signal of a hydrogen neighbored by n equivalent adjacent hydrogens splits into n + 1 peaks (the **n + 1 rule**) with **coupling constant J**.


---
End-of-chapter problems are in [[13 Practice Questions]].


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 13})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 13, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
