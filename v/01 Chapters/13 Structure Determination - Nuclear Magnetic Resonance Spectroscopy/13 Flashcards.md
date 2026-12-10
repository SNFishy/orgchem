---
cssclasses: ["oc-page", "oc-cards", "oc-site", "oc-book"]
chapter: 13
page: "flashcards"
tags: ["oc/ch13", "oc/flashcards"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 13"]]})
```

> [!tabs]
> [[13 Source Notes|Source]] [[13 Simple Notes|Simple]] [[13 Mechanisms|Mechanisms]] **Flashcards** [[13 Practice Questions|Questions]] [[13 Exam Paper|Paper]] [[13 Definitions|Defs]] [[13 Equations|Eqns]] [[12 Flashcards|◀ 12]] [[14 Flashcards|14 ▶]]

# 13 · Flashcards

> [!lede]
> Flashcards for chapter 13. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Definitions
#flashcards/oc/ch13/definitions
What does NMR spectroscopy tell you that MS and IR don't?::It maps the carbon–hydrogen framework: how many kinds of C and H there are, their environments and which groups are next to each other.
Which nuclei have nuclear spin (are NMR-active)?::Nuclei with an odd number of protons or an odd number of neutrons (¹H, ²H, ¹³C, ¹⁴N, ¹⁹F, ³¹P). ¹²C, ¹⁶O and ³²S (even/even) have none.
What is a spin-flip?::Absorption of rf energy that turns a nucleus from the lower-energy spin state (aligned with B₀) to the higher-energy one (against B₀).
What is resonance in NMR?::The condition in which the rf photon energy hν exactly matches the energy gap ΔE between the nuclear spin states, so energy is absorbed.
Define shielding.::The opposition of the applied field by the local field of the electrons around a nucleus. The nucleus feels a smaller effective field and absorbs upfield (right, low δ).
Define deshielding.::Withdrawal of electron density from around a nucleus (e.g. by an electronegative atom), so it feels more of B₀ and absorbs downfield (left, high δ).
What is the chemical shift?::The position of an NMR absorption relative to TMS, in δ (ppm) = Hz from TMS ÷ spectrometer frequency in MHz.
Define the δ scale.::1 δ = 1 ppm of the spectrometer operating frequency, e.g. 1 δ = 400 Hz on a 400 MHz instrument.
What is TMS?::Tetramethylsilane, Si(CH₃)₄: the 0 δ reference for ¹H and ¹³C NMR.
What does "downfield" mean?::The left-hand side of the NMR chart: high δ, lower applied field, deshielded nuclei.
What does "upfield" mean?::The right-hand side of the NMR chart: low δ, higher applied field, shielded nuclei (TMS is at the far right).
What is integration in ¹H NMR?::Measuring the area under each signal. The areas are proportional to the relative numbers of H atoms causing each signal.
What is spin–spin splitting?::The splitting of a signal into a multiplet by coupling with the nuclear spins of neighbouring non-equivalent H atoms (usually on the adjacent carbon).
State the n + 1 rule.::A proton with n equivalent neighbouring protons gives a signal split into n + 1 lines.
What is the coupling constant J?::The separation in Hz between adjacent lines of a multiplet. It is the same for both coupled partners and does not depend on field strength.
Define homotopic hydrogens.::H atoms whose replacement by X gives identical products. They are equivalent and absorb together.
Define enantiotopic hydrogens.::H atoms whose replacement by X gives a pair of enantiomers. They are electronically equivalent, so they give one signal.
Define diastereotopic hydrogens.::H atoms whose replacement by X gives diastereomers (e.g. the CH₂ next to a chirality centre). They are non-equivalent and can absorb at different δ.
What is a tree diagram?::A diagram that builds a complex multiplet by applying each coupling constant in turn (largest J first) to every line.
What is FT-NMR?::Fourier-transform NMR: one rf pulse excites all nuclei at once, and the composite signal they emit is Fourier-transformed into a spectrum in seconds.
What is broadband decoupling?::Irradiating all the ¹H frequencies while the ¹³C spectrum is recorded, so C–H coupling averages out and each kind of carbon gives one unsplit line.
What is DEPT-NMR?::Distortionless enhancement by polarisation transfer: a ¹³C method that identifies CH₃, CH₂, CH and quaternary carbons.
What is a multiplet?::A group of lines produced by spin–spin splitting of a single absorption (doublet, triplet, quartet...).

## Reagents → conditions → product
#flashcards/oc/ch13/reagents
Solvent for ¹H NMR and why?::CDCl₃ (deuteriochloroform). It has no ¹H, so it gives no large solvent peak (a trace of CHCl₃ appears at 7.26 δ).
Reference compound added to an NMR sample?::TMS, Si(CH₃)₄. It is inert, volatile and gives one sharp signal at 0 δ for both ¹H and ¹³C.
Typical conditions for a modern ¹H spectrum?::A few mg of sample in about 0.5 cm³ CDCl₃ with TMS, in a thin glass tube in a 4.7–23.5 T superconducting magnet, with an rf pulse (200–1000 MHz for ¹H) and FT processing.
Conditions for a routine ¹³C spectrum?::FT-NMR with signal averaging of many scans and broadband ¹H decoupling (50 MHz for ¹³C at 4.7 T).
DEPT-90: which carbons appear?::Only CH carbons.
DEPT-135: which carbons appear and with what sign?::CH₃ and CH positive, CH₂ negative, quaternary carbons absent.
How do you find the CH₃ carbons from DEPT spectra?::Positive DEPT-135 peaks minus the DEPT-90 (CH) peaks.
How do you find the quaternary carbons from DEPT spectra?::Lines in the broadband-decoupled spectrum that are absent from DEPT-135.
Cyclohexane ¹H NMR at 25 °C vs −90 °C?::25 °C: one averaged peak (fast ring-flip). −90 °C: two peaks, axial and equatorial H (ring-flip slower than the NMR timescale).
Hydroboration–oxidation of methylenecyclohexane: product and NMR evidence?::Cyclohexylmethanol. It shows a 2H signal at 3.40 δ (CH₂OH) and no 3H methyl singlet near 1 δ.
1-Chloro-1-methylcyclohexane + strong base (E2): product and ¹³C evidence?::1-Methylcyclohexene (Zaitsev). It gives 7 ¹³C lines (5 sp³ + 2 sp²); methylenecyclohexane would give only 5.

## Predict the product
#flashcards/oc/ch13/predict
Number of ¹H signals and splitting for CH₃CH₂Br?::Two: CH₂Br quartet (3.42 δ, 2H), CH₃ triplet (1.68 δ, 3H).
¹H NMR of 2-bromopropane?::(CH₃)₂ doublet at 1.71 δ (6H); CHBr septet at 4.28 δ (1H).
¹H NMR of methyl 2,2-dimethylpropanoate (CH₃)₃CCO₂CH₃?::Two singlets: 1.2 δ (9H) and 3.7 δ (3H, OCH₃).
Number of ¹³C lines for 1,4-dimethylbenzene (p-xylene)?::3 (CH₃, ring C–CH₃, ring C–H). Its ¹H spectrum shows 2 singlets in a 6 : 4 (3 : 2) ratio.
Number of ¹³C lines for 4-bromoacetophenone (C₈H₇BrO)?::6. The symmetry plane makes two pairs of ring carbons equivalent.
Number of ¹³C lines for methylcyclopentane?::4 (CH₃, C1, C2/C5, C3/C4).
C₂H₆O with one ¹H singlet?::Methoxymethane (dimethyl ether), CH₃OCH₃.
C₃H₇Cl with one doublet and one septet?::2-Chloropropane, (CH₃)₂CHCl.
¹H splitting of isopropyl propanoate CH₃CH₂CO₂CH(CH₃)₂?::CH₃ triplet; CH₂ quartet; OCH septet; (CH₃)₂ doublet.
How many ¹H signals for methylbenzene (toluene)?::4 in principle (CH₃, ortho, meta, para), but the ring H atoms overlap near 7.2 δ.
C₄H₁₀O alcohol: ¹³C 19.0 (CH₃), 31.7 (CH), 69.5 (CH₂) δ?::2-Methylpropan-1-ol, (CH₃)₂CHCH₂OH ![[mol-0bb42252f8.svg|229]]

## Name the mechanism
#flashcards/oc/ch13/name-mechanism
Two CH₂ hydrogens of butane C2: replacement gives enantiomers. Name the relationship.::Enantiotopic.
CH₂ hydrogens of (R)-butan-2-ol at C3: name the relationship.::Diastereotopic (replacement gives diastereomers).
The CH₃ and CH₂ hydrogens of butane: name the relationship.::Unrelated (replacement gives constitutional isomers), so different signals.
The six CH₃ hydrogens of butane: name the relationship.::Homotopic (replacement gives the identical compound).
Name the effect: an H on C next to O absorbs at 3.5 δ instead of 1 δ.::Deshielding by the electronegative O (inductive withdrawal of electron density).
Name the four-line pattern from a proton coupled to two different single H atoms (J = 12, 6 Hz).::A doublet of doublets.
Name the effect: lines of a multiplet nearer the coupled partner are taller.::Leaning (roofing / skewing) of multiplets with close chemical shifts.
Name the technique that adds many scans so noise partly cancels.::Signal averaging (S/N ∝ √number of scans).
Name the averaging effect that gives one peak for axial and equatorial H atoms of cyclohexane at 25 °C.::Fast exchange on the NMR timescale (signal averaging by rapid ring-flip).

## Draw / explain the step
#flashcards/oc/ch13/steps

Outline the steps for solving a ¹H NMR structure problem.
?
- calculate the degree of unsaturation from the formula
- count the signals (number of H environments)
- use the integration to get the H count of each signal (scale to the formula)
- use δ to find each H's environment (Data Book T3.4)
- use the splitting (n + 1) to find the neighbours, and match J values
- assemble the fragments and check every atom and peak

Explain the origin of the 1 : 2 : 1 triplet of the CH₃ in bromoethane.
?
- the two neighbouring CH₂ protons can be ↑↑, ↑↓/↓↑ or ↓↓
- ↑↑ slightly increases the field felt, ↓↓ decreases it, and the mixed states leave it unchanged
- the mixed state occurs in two ways, so the three lines are in a 1 : 2 : 1 ratio

Explain the origin of the 1 : 3 : 3 : 1 quartet of the CH₂ in bromoethane.
?
- the three CH₃ spins can be all with B₀ (1 way), 2 with and 1 against (3 ways), 1 with and 2 against (3 ways), or all against (1 way)
- this gives four slightly different fields in a 1 : 3 : 3 : 1 ratio

Build the tree diagram for C2–H of trans-cinnamaldehyde.
?
- start from one line at 6.73 δ
- split into a doublet by C3–H (J = 12 Hz)
- split each line into a doublet by C1–H, the CHO (J = 6 Hz)
- result: four lines of equal height (doublet of doublets)

Explain why 3-bromo-1-phenylprop-1-ene C2–H shows five lines.
?
- the C1–H splits it into a doublet (J = 16 Hz)
- the two C3–H split each line into a triplet (J = 8 Hz)
- because 16 = 2 × 8, the two inner lines coincide, giving 5 lines (1 : 2 : 2 : 2 : 1)

Use DEPT data to assign every carbon: describe the procedure.
?
- broadband spectrum: all carbon environments
- DEPT-90 peaks: CH
- negative DEPT-135 peaks: CH₂
- positive DEPT-135 peaks not in DEPT-90: CH₃
- broadband peaks missing from DEPT-135: quaternary C

How do you decide whether two CH₂ hydrogens are enantiotopic or diastereotopic?
?
- replace each H in turn by X
- if the two products are enantiomers → enantiotopic (same δ)
- if they are diastereomers (the molecule already has a chirality centre) → diastereotopic (different δ possible)

## Spectroscopy and data
#flashcards/oc/ch13/data
¹H shift range: alkyl C–H (R–CH₃)?::0.7–1.6 δ (Data Book T3.4)
¹H shift range: H–C next to C=O (e.g. CH₃CO–)?::2.0–2.7 δ (Data Book T3.4)
¹H shift range: H–C–O (alcohol, ether, ester O–CH)?::3.3–4.3 δ (Data Book T3.4)
¹H shift range: vinylic C=C–H?::4.5–6.5 δ (Data Book T3.4)
¹H shift range: aromatic H?::6.5–8.0 δ (Data Book T3.4)
¹H shift of an aldehyde H?::9.5–10 δ (Data Book T3.4)
¹H shift of a carboxylic acid O–H?::10–12 δ, broad (Data Book T3.4)
¹³C shift range: C=O?::160–220 δ (ketones/aldehydes 190–220; acids/esters/amides 160–185) (Data Book T3.4)
¹³C shift range: C=C and aromatic C?::110–150 δ (Data Book T3.4)
¹³C shift range: C–O?::50–90 δ (Data Book T3.4)
Typical ³J(H–C–C–H) in an open chain?::6–8 Hz (about 7 Hz)
Typical vinylic coupling constants?::trans 11–18 Hz; cis 6–12 Hz; geminal =CH₂ 0–3 Hz
Energy of a spin-flip at 200 MHz?::8.0 × 10⁻⁵ kJ mol⁻¹ (IR needs 4.8–48 kJ mol⁻¹)
Natural abundance of ¹³C?::1.1% (¹²C, 98.9%, has no spin) (Data Book T2.2)
Ester C=O IR band (to combine with NMR)?::1735–1750 cm⁻¹ (Data Book T3.3)

## Explain why (exam style)
#flashcards/oc/ch13/explain

Explain why TMS is used as the reference in NMR.
?
- all 12 H (and all 4 C) are equivalent, so it gives one sharp signal
- Si is less electronegative than C, so the methyl groups are highly shielded and absorb upfield of almost all organic compounds
- it is inert, non-toxic and volatile, so it is easily removed

Explain why CDCl₃ rather than CHCl₃ is used as the solvent.
?
- D (²H) resonates at a very different frequency from ¹H
- so the solvent gives no large peak that would swamp the sample signals

Explain why chemical shifts are quoted in δ (ppm) rather than Hz.
?
- the resonance frequency (in Hz) is proportional to the field strength, so it differs between instruments
- dividing by the spectrometer frequency gives a value that is the same on every instrument

Explain why the OCH₃ protons of an ester absorb downfield of a C–CH₃.
?
- O is more electronegative than C
- it withdraws electron density from the C–H, deshielding the protons
- so they need a lower applied field → higher δ (about 3.7 vs 1 δ)

Explain why ¹³C NMR spectra show no C–C or C–H splitting.
?
- ¹³C is only 1.1% abundant, so two ¹³C atoms are rarely adjacent (≈ 1 in 10⁴)
- C–H coupling is removed by broadband ¹H decoupling (the H spins flip so fast that their effect averages to zero)

Explain why ¹³C NMR peaks cannot be integrated like ¹H peaks.
?
- the peak size depends on how fast each carbon relaxes after the pulse (and on NOE enhancement), not just on the number of carbons
- quaternary carbons relax slowly and give small peaks

Explain why accidental overlap of signals is commoner in ¹H than in ¹³C NMR.
?
- ¹H shifts span only about 10 ppm, but ¹³C shifts span about 220 ppm
- ¹H signals are also spread out into multiplets, while decoupled ¹³C signals are single sharp lines

Explain why a higher-field spectrometer gives clearer spectra.
?
- δ values stay the same, but the separation in Hz grows with field strength
- J (in Hz) stays the same, so multiplets take up less ppm and overlap less
- the population difference is larger, so the signals are stronger

Explain why an O–H proton usually appears as a broad singlet.
?
- the O–H proton exchanges rapidly between molecules (catalysed by traces of acid or water)
- so it does not stay long enough on one molecule to couple with neighbouring C–H protons

Explain why 3-methylbutan-2-ol shows five ¹³C signals, not four.
?
- C2 is a chirality centre
- the two CH₃ groups on C3 are diastereotopic (replacing either gives diastereomers)
- so they are in different environments and absorb at different δ (17.90 and 18.15)

Explain why NMR can't distinguish the axial and equatorial H atoms of cyclohexane at room temperature.
?
- the ring flips about 10⁵ times per second, swapping axial and equatorial
- this is much faster than the NMR timescale (about 10³ s⁻¹), so only one averaged signal is seen

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
