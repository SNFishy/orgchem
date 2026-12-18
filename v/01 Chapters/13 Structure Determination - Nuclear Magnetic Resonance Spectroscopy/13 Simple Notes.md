---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 13
page: "simple"
tags: ["oc/ch13", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 13"]]})
```

> [!tabs]
> [[13 Source Notes|Source]] **Simple** [[13 Mechanisms|Mechanisms]] [[13 Flashcards|Flashcards]] [[13 Practice Questions|Questions]] [[13 Exam Paper|Paper]] [[13 Definitions|Defs]] [[13 Equations|Eqns]] [[12 Simple Notes|◀ 12]] [[14 Simple Notes|14 ▶]]

# 13 · Structure Determination: Nuclear Magnetic Resonance Spectroscopy (simple)

> [!lede]
> Notes for chapter 13: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 13, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 13, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 13})
```

> [!oneline] In one sentence
> NMR spectroscopy maps a molecule's carbon–hydrogen framework: the number of signals tells you how many kinds of H (or C) there are, the chemical shift tells you their environment, integration counts the H atoms, spin–spin splitting tells you how many H are on the neighbouring carbons, and DEPT shows how many H are on each carbon.

## What NMR is (13.1)
[[13 Definitions#Nuclear magnetic resonance spectroscopy|NMR spectroscopy]] is usually the first technique an organic chemist reaches for. Mass spectrometry gives the formula and IR gives the functional groups. NMR shows how the C and H atoms are joined together.

- ¹H and ¹³C nuclei have [[13 Definitions#Nuclear spin|nuclear spin]], so each one acts as a tiny bar magnet. ¹²C and ¹⁶O have no spin and are invisible to NMR.
- In a strong [[13 Definitions#Applied magnetic field|applied field]] $B_0$, each spin lines up either *with* the field (slightly lower energy) or *against* it (slightly higher energy).
- [[13 Definitions#Radiofrequency energy|Radio waves]] of exactly the right frequency make the nucleus [[13 Definitions#Spin-flip|spin-flip]] to the higher state. This is [[13 Definitions#Resonance|resonance]].
- A stronger magnet gives a larger energy gap ΔE, so a higher frequency is needed. In a 4.7 T field, ¹H resonates at 200 MHz and ¹³C at 50 MHz.
- The energies are tiny (about 8 × 10⁻⁵ kJ mol⁻¹), far smaller than for IR.

<!-- oc-more -->
Some nuclei, including ¹H and ¹³C, behave like tiny magnets because they spin. In a strong magnetic field they line up either with the field (lower energy) or against it (higher energy). Radio waves of exactly the right frequency make them flip from one state to the other, and the machine detects this absorption.

NMR is the most powerful tool for working out organic structures, because it tells you about each carbon and hydrogen environment in the molecule: how many there are, what they are next to and how many neighbours they have.

> [!why] Why it matters
> These ideas explain why we can see ¹H and ¹³C but not ¹²C or ¹⁶O, and why bigger, more expensive magnets give better spectra.

## Why different nuclei absorb at different places (13.2)
Electrons circulating around a nucleus set up a small magnetic field that *opposes* $B_0$. The nucleus is [[13 Definitions#Shielding|shielded]] and feels a slightly smaller field than the one applied.

- Each chemically different H (or C) is shielded by a different amount, so each gives its own signal.
- [[13 Definitions#Equivalent nuclei|Equivalent nuclei]] are shielded identically and give one signal. Methyl ethanoate (methyl acetate) shows two ¹H signals (two different CH₃ groups) and three ¹³C signals.
- Samples are dissolved in [[13 Definitions#Deuteriochloroform|CDCl₃]], which has no ¹H.
- The [[13 Definitions#NMR timescale|NMR timescale]] is slow (about 10⁻³ s), so the spectrum is a "blurred photo". Cyclohexane's axial and equatorial H atoms swap by ring-flipping so fast that they give **one** peak at 25 °C. At −90 °C they give two.

<!-- oc-more -->
If every proton absorbed at the same frequency, NMR would be useless. In fact, the electrons around each nucleus create a small magnetic field of their own that opposes the applied field. This shields the nucleus, so it feels a slightly smaller field and absorbs at a slightly different frequency.

Protons in different chemical environments are shielded by different amounts, so they absorb at different positions. Electronegative atoms nearby pull electron density away, deshielding the proton and moving its signal to higher δ.

> [!why] Why it matters
> Counting the signals is the quickest way to test a proposed structure, and symmetry is the key to counting them.

## The chart, TMS and the δ scale (13.3)
- The field increases from left to right. Left is [[13 Definitions#Downfield|downfield]] (deshielded) and right is [[13 Definitions#Upfield|upfield]] (shielded).
- A little [[13 Definitions#TMS|TMS]], Si(CH₃)₄, is added as the zero. It gives one sharp peak upfield of nearly everything else.
- The [[13 Definitions#Chemical shift|chemical shift]] is measured on the [[13 Definitions#Delta (δ) scale|δ scale]]. δ = (Hz from TMS) ÷ (spectrometer MHz), in ppm.
- δ does not change with the instrument. A peak at 2.1 δ is 420 Hz from TMS at 200 MHz and 1050 Hz from TMS at 500 MHz, but it is still 2.1 δ.
- ¹H signals fall between 0 and 10 δ, and ¹³C signals between 0 and 220 δ. A higher-field magnet spreads the signals out in Hz, so they overlap less.

![[mol-dde2855568.svg|220]]
*tetramethylsilane (TMS), the 0 δ reference*

<!-- oc-more -->
NMR spectra are plotted with the magnetic field strength increasing from left to right. Positions are measured relative to a reference, tetramethylsilane (TMS), whose protons are very well shielded and give one sharp peak, defined as δ = 0.

The chemical shift, δ, is measured in parts per million (ppm) of the operating frequency. Using ppm means the same compound gives the same δ values on any machine. "Downfield" (left, high δ) means deshielded; "upfield" (right, low δ) means shielded.

> [!why] Why it matters
> Because δ is independent of the instrument, a value measured anywhere can be compared with the Data Book tables.

## ¹H chemical shifts (13.4)
Learn the five regions (Data Book T3.4 gives the details):
- **0–1.5 δ**: alkyl C–H (CH₃ < CH₂ < CH)
- **1.5–2.5 δ**: H on a carbon next to C=O, C=C or an aromatic ring (allylic, benzylic, α to C=O)
- **2.5–4.5 δ**: H on a carbon bonded to O, N or a halogen (deshielded by electronegativity)
- **4.5–6.5 δ**: vinylic H (C=C–H)
- **6.5–8 δ**: aromatic H; **9.5–10 δ**: aldehyde H; carboxylic acid O–H is at 10–12 δ
- O–H and N–H signals move around (0.5–5 δ) and are often broad.

<!-- oc-more -->
Most ¹H signals fall between δ 0 and 12. Alkyl C–H protons appear around 0.9–1.5. Protons next to a C=O or on a carbon attached to a benzene ring appear around 2–3. Protons on a carbon bonded to O or a halogen appear around 3.3–4.5. Alkene protons are around 4.5–6.5, aromatic protons around 6.5–8, aldehyde protons around 9.5–10 and carboxylic acid protons around 10–12.

You don't need to memorise exact values; a table of rough ranges and an understanding of shielding will let you assign most spectra.

> [!why] Why it matters
> One glance at where the peaks are tells you which kinds of hydrogen are present before you do anything else.

## Integration: counting protons (13.5)
The area under each ¹H peak is proportional to the number of H atoms causing it. [[13 Definitions#Integrating|Integrating]] gives the **ratio**, not the absolute numbers.

- Methyl 2,2-dimethylpropanoate, (CH₃)₃CCO₂CH₃, gives areas of 1 : 3, which is really 3 : 9.
- To turn a ratio into real numbers, scale it so that the total matches the H count in the molecular formula.

<!-- oc-more -->
The area under each ¹H NMR signal is proportional to the number of protons causing it. The spectrometer draws an integration line or gives numbers, which show the ratio of protons in each environment.

For example, ethanol shows three signals with areas in the ratio 3 : 2 : 1, for the CH₃, CH₂ and OH protons. Remember that integration gives a ratio, not an absolute number, so use the molecular formula to scale it.

> [!why] Why it matters
> Integration tells you whether a signal is a CH₃, a CH₂ or a lone CH. That is essential for building up the structure.

## Spin–spin splitting (13.6)
Each neighbouring H's spin can point with or against $B_0$, which very slightly nudges the field felt by the observed H. This [[13 Definitions#Coupling|coupling]] causes [[13 Definitions#Spin–spin splitting|spin–spin splitting]] into a [[13 Definitions#Multiplet|multiplet]].

- [[13 Definitions#n + 1 rule|n + 1 rule]]: n equivalent H atoms on the adjacent carbon(s) give n + 1 lines.
- 0 neighbours → [[13 Definitions#Singlet|singlet]]; 1 → [[13 Definitions#Doublet|doublet]] (1 : 1); 2 → [[13 Definitions#Triplet|triplet]] (1 : 2 : 1); 3 → [[13 Definitions#Quartet|quartet]] (1 : 3 : 3 : 1); 6 → septet.
- Bromoethane: CH₂Br is a quartet at 3.42 δ (next to CH₃) and CH₃ is a triplet at 1.68 δ (next to CH₂).
- The line spacing is the [[13 Definitions#Coupling constant, J|coupling constant J]] (in Hz). Partner signals share the same J, which is how you match up neighbours.
- Equivalent H atoms do not split each other. H atoms more than two carbons apart usually don't couple, and neither do O–H protons, which exchange rapidly.

<!-- oc-more -->
The tiny magnetic field of a proton affects protons on the next carbon, splitting their signal into several lines. A signal from protons with n equivalent neighbours is split into n + 1 lines (the n + 1 rule): a singlet, doublet, triplet, quartet and so on.

The line intensities follow Pascal's triangle (a triplet is 1 : 2 : 1, a quartet 1 : 3 : 3 : 1). Protons that split each other have the same spacing between their lines, called the coupling constant J. Matching J values tells you which groups are next to each other: a quartet and a triplet with the same J is the classic ethyl group.

> [!why] Why it matters
> Splitting is what joins the fragments together. "Triplet 3H + quartet 2H" almost always means an ethyl group.

## Which protons are equivalent? (13.7)
Imagine replacing each H in turn by X, then compare the two products:
- different constitutional isomers → [[13 Definitions#Unrelated protons|unrelated]] (different signals)
- identical products → [[13 Definitions#Homotopic|homotopic]] (same signal)
- enantiomers → [[13 Definitions#Enantiotopic|enantiotopic]] (same signal)
- diastereomers → [[13 Definitions#Diastereotopic|diastereotopic]] (usually different signals). This happens to a CH₂ next to a chirality centre.

![[mol-b26b0754bd.svg|220]]
*(R)-butan-2-ol: the two C3 hydrogens are diastereotopic*

<!-- oc-more -->
Protons are equivalent when they are in exactly the same environment, so they give one signal. A quick test: imagine replacing each proton in turn with a different group, X. If the products are identical, the protons are equivalent (homotopic). If they are enantiomers, the protons are enantiotopic and still give one signal.

If replacing them gives diastereomers, the protons are diastereotopic and can give different signals. This often happens with CH₂ groups near a chiral centre.

> [!why] Why it matters
> This explains "extra" signals in chiral molecules. Two CH₃ groups on the same carbon can even give two peaks.

## More complex splitting (13.8)
- Signals can overlap by accident. All five aromatic H atoms of toluene (methylbenzene) pile up near 7.2 δ.
- If an H has two *different* neighbours with different J values, the n + 1 rule fails. Use a [[13 Definitions#Tree diagram|tree diagram]] and split by one J, then by the other. In trans-cinnamaldehyde ((E)-3-phenylprop-2-enal), the C2–H is a [[13 Definitions#Doublet of doublets|doublet of doublets]] (J = 12 and 6 Hz).
- **Leaning (roofing):** in coupled multiplets with close shifts, the lines nearer the partner signal are taller. Look in the direction of the taller lines to find the partner.

<!-- oc-more -->
The n + 1 rule works when all the neighbouring protons are equivalent. When a proton has two different kinds of neighbours with different coupling constants, its signal is split by each in turn, giving patterns such as a doublet of doublets or a triplet of doublets.

Drawing a tree diagram, splitting the signal by the larger J first and then by the smaller one, helps you predict and interpret these multiplets. Protons on O–H and N–H usually do not couple, because they exchange rapidly.

> [!why] Why it matters
> Real spectra are rarely textbook-perfect, and tree diagrams let you take apart any multiplet.

## Using ¹H NMR to answer chemical questions (13.9)
Hydroboration–oxidation of methylenecyclohexane could give cyclohexylmethanol or 1-methylcyclohexanol. The product shows a 2H signal at 3.40 δ (–CH₂OH) and **no** 3H singlet near 1 δ, so it is cyclohexylmethanol. This proves the non-Markovnikov regiochemistry.

<!-- oc-more -->
¹H NMR can answer specific questions quickly. For example, does hydroboration of methylenecyclohexane put the OH on the ring carbon or the CH₂? The anti-Markovnikov product has a CH₂–O signal at about δ 3.4 (a doublet), which the other product would not have.

In practice, combine all four pieces of information: the number of signals, their chemical shifts, their integrations and their splitting. Together they usually reveal the structure.

> [!why] Why it matters
> NMR is how chemists *know* which regio- or stereoisomer a reaction gave.

## ¹³C NMR: FT and signal averaging (13.10)
Only 1.1% of carbon is ¹³C, so the signals are weak and noisy.
- [[13 Definitions#Signal averaging|Signal averaging]] adds many scans together: the signal grows faster than the noise.
- [[13 Definitions#FT-NMR|FT-NMR]] excites every nucleus at once with one pulse and decodes the result mathematically, so each scan takes seconds.
- C–C splitting is not seen because two neighbouring ¹³C atoms are very rare. C–H splitting is removed by [[13 Definitions#Broadband decoupling|broadband decoupling]], so each kind of carbon gives one line.

<!-- oc-more -->
Only about 1.1% of carbon atoms are ¹³C, and ¹³C signals are much weaker than ¹H ones, so a single scan is mostly noise. Modern machines use Fourier-transform (FT) NMR: a short pulse excites all the nuclei at once, and the signal is recorded and converted into a spectrum by computer.

Because each scan takes only a few seconds, hundreds of scans can be added together. The real signals add up while the random noise cancels out, making weak peaks stand out clearly.

> [!why] Why it matters
> This is why A-level ¹³C spectra are simple lists of single lines, one per carbon environment.

## Reading ¹³C spectra (13.11)
- Count the lines to find the number of carbon environments. Symmetry reduces the count: 4-bromoacetophenone (1-(4-bromophenyl)ethan-1-one) has 8 C but only 6 lines.
- sp³ C: 0–90 δ (C–O 50–90). sp² C (C=C and aromatic): 110–150 δ. C=O: 160–220 δ (ketones and aldehydes 190–220, acids and esters 160–185).
- Electronegative neighbours deshield, moving the signal downfield.
- [[13 Definitions#Proton-decoupled ¹³C spectrum|Decoupled ¹³C peaks]] are **not** proportional in area. Peaks from a [[13 Definitions#Quaternary carbon|quaternary C]] are small.

<!-- oc-more -->
¹³C spectra are usually broadband-decoupled, so each different carbon environment gives one sharp line, with no splitting. Counting the lines tells you how many kinds of carbon the molecule has.

Chemical shifts cover a wide range, 0–220 ppm, so peaks rarely overlap. sp³ carbons appear at 0–90, sp² carbons (alkenes and aromatic rings) at 110–160, and C=O carbons at 160–220 (ketones and aldehydes at the high end). Peak heights are not reliable for counting carbons.

> [!why] Why it matters
> ¹³C counting is often the quickest test of symmetry, for example to tell 1,2-, 1,3- and 1,4-disubstituted benzenes apart.

## DEPT (13.12)
[[13 Definitions#DEPT-NMR|DEPT-NMR]] tells you how many H atoms are on each carbon:
- broadband spectrum: all carbons
- [[13 Definitions#DEPT-90|DEPT-90]]: CH only
- [[13 Definitions#DEPT-135|DEPT-135]]: CH₃ and CH up, CH₂ down, quaternary C missing

So CH₃ = positive in DEPT-135 but absent from DEPT-90; quaternary = present in broadband only.

<!-- oc-more -->
DEPT is a special ¹³C experiment that tells you how many hydrogens are attached to each carbon. In a DEPT-135 spectrum, CH and CH₃ carbons give positive peaks, CH₂ carbons give negative (upside-down) peaks, and carbons with no hydrogens disappear. A DEPT-90 shows only CH carbons.

Comparing the normal ¹³C spectrum with the DEPT spectra lets you label every carbon as C, CH, CH₂ or CH₃, which is a huge help in solving structures.

> [!why] Why it matters
> Combined with the formula, DEPT often gives the structure on its own (Worked Example 13.4: C₄H₁₀O → 2-methylpropan-1-ol).

## Using ¹³C NMR (13.13) and MRI
- E2 elimination of 1-chloro-1-methylcyclohexane: 1-methylcyclohexene has 7 ¹³C lines (5 sp³ and 2 sp²), while symmetrical methylenecyclohexane would have only 5. The product shows 7 lines, so Zaitsev's rule is confirmed.
- [[13 Definitions#Magnetic resonance imaging|MRI]] is ¹H NMR of the water and fat in the body, with field gradients used to build a 3D image of soft tissue.

<!-- oc-more -->
¹³C NMR is excellent for questions about symmetry. For example, 1-methylcyclohexene has seven different carbons and gives seven signals, while methylenecyclohexane has five because of its symmetry. The number of peaks often settles which of several possible isomers you have.

The same physics of nuclear spin is used in hospitals for MRI scans. The machine detects the protons in water and fat in your body, building up detailed pictures of soft tissue without harmful radiation.

> [!why] Why it matters
> Counting carbons decides between regioisomers without needing a pure reference sample.

## Common mistakes

> [!mistake] Confusing "downfield" with "higher field"
> Downfield = **left** = high δ = **lower** applied field = deshielded. Upfield = right = shielded.

> [!mistake] Counting the H atoms on the carbon itself
> The n in n + 1 is the number of H atoms on the **neighbouring** carbons. A CH₃ next to a CH₂ is a triplet, not a quartet.

> [!mistake] Splitting by O–H protons
> In ordinary spectra O–H (and N–H) protons exchange quickly. They appear as broad singlets and do not split the C–H next to them.

> [!mistake] Reading integration as absolute numbers
> Integration gives a **ratio**. Scale it so that it adds up to the H count in the molecular formula (1.5 : 1 might really mean 3 : 2 or 6 : 4).

> [!mistake] Integrating ¹³C spectra
> Peak heights in decoupled ¹³C spectra are not proportional to the number of carbons. Quaternary carbons give small peaks. Count lines, don't measure areas.

> [!mistake] Forgetting symmetry
> Equivalent carbons give one line. Benzene gives 1 line, 1,4-dimethylbenzene 3 and 1,2-dimethylbenzene 4.

> [!mistake] Mixing up the DEPT-135 signs
> CH₃ and CH are **positive**; only CH₂ is **negative**. Quaternary carbons don't appear in any DEPT spectrum.

> [!mistake] Treating the two H atoms of a CH₂ as always equivalent
> Next to a chirality centre the two H atoms are diastereotopic and can give separate signals. The =CH₂ hydrogens of an alkene such as styrene are also non-equivalent (one is cis, one trans to the substituent).

> [!mistake] Thinking that δ depends on the spectrometer
> δ is the same on every instrument. Only the separation in **Hz** grows with field strength.

## Links to related chapters
- [[12 Simple Notes|12 · Mass Spectrometry and Infrared Spectroscopy]]: MS gives the formula and IR the functional groups. Combine them with NMR.
- [[07 Simple Notes|07 · Alkenes: Structure and Reactivity]]: degree of unsaturation is the first step in every NMR structure problem.
- [[05 Simple Notes|05 · Stereochemistry at Tetrahedral Centers]]: pro-R/pro-S, enantiomers and diastereomers underlie homotopic, enantiotopic and diastereotopic H.
- [[04 Simple Notes|04 · Cycloalkanes and Their Stereochemistry]]: ring-flipping averages axial and equatorial signals.
- [[08 Simple Notes|08 · Alkenes: Reactions and Synthesis]]: NMR proves the regiochemistry of hydroboration and HX addition.
- [[14 Simple Notes|14 · Conjugated Compounds and Ultraviolet Spectroscopy]]: the next spectroscopic technique, UV.


## Data you'll use
[[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T3.3 Infra-red spectroscopy]] · [[T1.6 Physical constants]] · [[T2.2 Properties of nuclides]] · [[T4.4 Atomic radii and Pauling electronegativities]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 13})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 13, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
