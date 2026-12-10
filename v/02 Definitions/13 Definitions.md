---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 13
page: "defs"
tags: ["oc/ch13", "oc/definitions"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 13"]]})
```

> [!tabs]
> [[13 Source Notes|Source]] [[13 Simple Notes|Simple]] [[13 Mechanisms|Mechanisms]] [[13 Flashcards|Flashcards]] [[13 Practice Questions|Questions]] [[13 Exam Paper|Paper]] **Defs** [[13 Equations|Eqns]] [[12 Definitions|◀ 12]] [[14 Definitions|14 ▶]]

# 13 · Definitions

> [!lede]
> Chapter 13: Structure Determination: Nuclear Magnetic Resonance Spectroscopy

> [!about]- How this page works
> All chapters together: [[All Definitions]].

## Definitions this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Definitions", chapter: true})
```

### Nuclear magnetic resonance spectroscopy
A spectroscopic technique that maps the carbon–hydrogen framework of a molecule. Magnetic nuclei (¹H, ¹³C) in a strong magnetic field absorb radiofrequency energy at frequencies that depend on their electronic environment. Usually shortened to NMR.

### Nuclear spin
The property of some nuclei that makes them behave as if they were spinning about an axis. Because the nucleus is charged, the spin makes it a tiny magnet. Nuclei with an odd number of protons or an odd number of neutrons (¹H, ²H, ¹³C, ¹⁴N, ¹⁹F, ³¹P) have spin. Nuclei with even numbers of both (¹²C, ¹⁶O, ³²S) do not.

### Applied magnetic field
The strong external field, $B_0$ (measured in tesla, T), that the spectrometer magnet places on the sample. In it, a magnetic nucleus lines up either parallel to the field (slightly lower energy) or antiparallel to it (slightly higher energy).

### Spin-flip
Absorption of radiofrequency energy that turns a nucleus from the lower-energy (parallel) spin state into the higher-energy (antiparallel) state.

### Resonance
In NMR, the condition in which the radiofrequency energy $h\nu$ exactly matches the energy gap $\Delta E$ between the two spin states, so the nucleus absorbs and spin-flips. This is where *nuclear magnetic resonance* gets its name.

### Radiofrequency energy
Electromagnetic radiation in the MHz range (about 60–1000 MHz for ¹H). It has a very low energy per mole: about $8\times10^{-5}$ kJ mol⁻¹ at 200 MHz, compared with 4.8–48 kJ mol⁻¹ for IR.

### Magnetogyric ratio
The ratio of an isotope's magnetic moment to its angular momentum, symbol $\gamma$. It fixes how far apart the spin states are in a given field ($\Delta E = \gamma h B_0/2\pi$), so ¹H, ¹⁹F and ¹³C resonate at different frequencies in the same magnet.

### Shielding
The effect that moves a nucleus's absorption to the right (upfield) side of the NMR chart. The electrons around a nucleus set up a small local magnetic field that opposes $B_0$. The nucleus therefore feels a smaller effective field, and a larger applied field is needed to bring it into resonance. More electron density around the nucleus means more shielding.

### Deshielding
The effect that moves a nucleus's absorption to the left (downfield) side of the chart. It happens when electron density is withdrawn from around the nucleus, for example by a nearby electronegative atom or by the magnetic field of π electrons.

### Equivalent nuclei
Nuclei that have exactly the same electronic environment, for example the three H atoms of one CH₃ group. Chemically equivalent nuclei always absorb at the same position and do not split each other's signals.

### Deuteriochloroform
CDCl₃, the usual NMR solvent. It has no ¹H atoms, so it gives no signal in a ¹H spectrum. A trace of CHCl₃ in it gives a small peak at 7.26 δ.

### NMR timescale
NMR records a spectrum over about 10⁻³ s, a much longer time than IR (about 10⁻¹³ s). Two forms that interconvert faster than about 10³ times per second give one averaged signal. One example is the axial and equatorial H atoms of cyclohexane at 25 °C.

### Downfield
The left-hand (low-field, high-δ) part of the NMR chart, where deshielded nuclei absorb.

### Upfield
The right-hand (high-field, low-δ) part of the NMR chart, where strongly shielded nuclei absorb. TMS is at the far right.

### TMS
Tetramethylsilane, (CH₃)₄Si, the reference compound for both ¹H and ¹³C NMR. Its 12 equivalent H atoms and 4 equivalent C atoms each give one sharp signal. Si is less electronegative than C, so these signals are upfield of almost all organic signals. TMS is inert and volatile (b.p. 27 °C), and its signal is defined as 0 δ.

### Chemical shift
The position on the NMR chart where a nucleus absorbs, measured from the TMS signal. It is expressed in delta units (δ, ppm): $\delta = \dfrac{\text{shift from TMS (Hz)}}{\text{spectrometer frequency (MHz)}}$.

### Delta (δ) scale
The arbitrary scale used to calibrate NMR charts. 1 δ = 1 part per million (ppm) of the spectrometer's operating frequency, so 1 δ = 200 Hz on a 200 MHz instrument and 500 Hz on a 500 MHz instrument. A chemical shift in δ does not depend on the instrument.

### Integrating
Measuring the area under each ¹H NMR signal. This area is proportional to the number of protons that cause the signal, so integrating gives the relative numbers of each kind of H. Older spectra show the areas as a stepped integration line, and modern instruments print the relative areas.

### Spin–spin splitting
The splitting of an NMR signal into a multiplet. It is caused by coupling with the spins of magnetic nuclei nearby, usually H atoms on the neighbouring carbon. The spacing between the lines is the coupling constant, $J$.

### Coupling
The interaction between the nuclear spins of nearby nuclei that causes spin–spin splitting. Each neighbouring proton's spin can be with or against $B_0$, so it slightly raises or lowers the field felt by the observed proton.

### Multiplet
A pattern of peaks produced when a single absorption is split by spin–spin coupling with neighbouring magnetic nuclei. Examples are the doublet, triplet, quartet and septet.

### Singlet
A one-line ¹H signal. The proton has no non-equivalent H atoms on the adjacent atoms (n = 0), or it is an O–H/N–H proton that exchanges rapidly.

### Doublet
A two-line signal (intensity ratio 1 : 1). It appears when the observed proton couples with one neighbouring proton (n = 1).

### Triplet
A symmetrical three-line signal (intensity ratio 1 : 2 : 1). It appears when a proton has two equivalent neighbouring protons (n = 2), e.g. the CH₃ of an ethyl group.

### Quartet
A four-line signal (intensity ratio 1 : 3 : 3 : 1). It appears when a proton has three equivalent neighbouring protons (n = 3), e.g. the CH₂ of an ethyl group.

### n + 1 rule
A proton with $n$ equivalent neighbouring protons (usually on adjacent carbons) shows a multiplet of $n + 1$ peaks in its ¹H NMR spectrum. The line intensities follow Pascal's triangle.

### Coupling constant, J
The distance between neighbouring lines in a multiplet, measured in hertz. Typical values are 0–18 Hz (6–8 Hz for H–C–C–H in an open chain). The two groups of coupled protons share the same J, and J does not change with the spectrometer's field strength.

### Homotopic
Describes hydrogens whose replacement by X gives identical structures. They are related by a rotation axis or free bond rotation, so they are chemically and electronically equivalent and absorb at the same place. Example: the six CH₃ hydrogens of butane.

### Enantiotopic
Describes hydrogens whose replacement by X gives a pair of enantiomers. An example is the two H atoms of a CH₂ group in an achiral molecule, such as C2 of butane. They are electronically equivalent and absorb at the same place (in an achiral solvent).

### Diastereotopic
Describes hydrogens whose replacement by X gives diastereomers. An example is the two H atoms of the CH₂ at C3 of (R)-butan-2-ol, which sit next to an existing chirality centre. They are not equivalent, so they can show different chemical shifts and can couple with each other.

### Unrelated protons
Protons whose replacement by X gives different constitutional isomers, for example the CH₃ and CH₂ hydrogens of butane. They are non-equivalent and normally absorb at different positions.

### Tree diagram
A diagram used to work out complex splitting patterns. Each coupling is applied in turn, largest J first, and every line is split again by the next coupling. For example, $J$ = 12 Hz followed by $J$ = 6 Hz gives a doublet of doublets.

### Doublet of doublets
A four-line signal (four lines of equal height) produced when a proton couples to two non-equivalent neighbours with different coupling constants ($J_1 \ne J_2$). An example is the C2–H of trans-cinnamaldehyde ((E)-3-phenylprop-2-enal).

### Long-range coupling
Coupling between protons more than three bonds apart (more than two carbons apart). It is normally too small to see, but it can appear (1–3 Hz) when π bonds lie between the protons.

### Signal averaging
Adding together hundreds or thousands of spectra by computer. The real signals add up steadily, but random noise partly cancels, so weak signals such as those from ¹³C (only 1.1% abundant) stand out. The signal-to-noise ratio improves as $\sqrt{n}$.

### FT-NMR
Fourier-transform NMR. A short, intense pulse of rf energy excites all the nuclei at once, and the composite signal they emit is converted into a normal spectrum by a Fourier transform. A whole spectrum takes a few seconds instead of minutes, so thousands can be averaged.

### Broadband decoupling
Irradiating all the ¹H resonance frequencies while a ¹³C spectrum is recorded. The protons spin-flip so fast that their effect averages to zero, so every chemically distinct carbon appears as one sharp, unsplit line.

### Proton-decoupled ¹³C spectrum
A ¹³C NMR spectrum recorded with broadband decoupling. It shows one line for each kind of carbon. The peak heights are not proportional to the number of carbons (quaternary C peaks are usually small), so these spectra are not integrated.

### DEPT-NMR
Distortionless enhancement by polarisation transfer: a ¹³C technique that shows how many H atoms are attached to each carbon. It tells apart CH₃, CH₂, CH and quaternary carbons.

### DEPT-90
A DEPT spectrum in which only CH (methine) carbons give signals.

### DEPT-135
A DEPT spectrum in which CH₃ and CH carbons give positive peaks and CH₂ carbons give negative (inverted) peaks. Quaternary carbons (no H) are absent.

### Quaternary carbon
A carbon with no attached hydrogen (C=O, an ipso aromatic carbon, R₄C). It appears in the broadband-decoupled ¹³C spectrum but not in any DEPT spectrum, and its peak is usually small.

### Magnetic resonance imaging
MRI: a medical imaging technique based on ¹H NMR of the water and fat in the body. Field gradients locate the nuclei in three dimensions, so soft tissues, tumours and joint damage can be seen without surgery.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
