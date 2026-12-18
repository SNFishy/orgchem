---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 12
page: "simple"
tags: ["oc/ch12", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 12"]]})
```

> [!tabs]
> [[12 Source Notes|Source]] **Simple** [[12 Mechanisms|Mechanisms]] [[12 Flashcards|Flashcards]] [[12 Practice Questions|Questions]] [[12 Exam Paper|Paper]] [[12 Definitions|Defs]] [[12 Equations|Eqns]] [[11 Simple Notes|◀ 11]] [[13 Simple Notes|13 ▶]]

# 12 · Structure Determination: Mass Spectrometry and Infrared Spectroscopy (simple)

> [!lede]
> Notes for chapter 12: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 12, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 12, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 12})
```

> [!oneline] In one sentence
> Mass spectrometry weighs a molecule and the pieces it breaks into, giving its molecular mass, often its formula and clues to its structure, while infrared spectroscopy shows which bonds vibrate at which frequencies and so tells you which functional groups are present.

## How a mass spectrometer works (12.1)
[[12 Definitions#Mass spectrometry (MS)|Mass spectrometry]] (MS) measures the mass of molecules. Every instrument has three parts:

- an [[12 Definitions#Ionisation source|ionisation source]] that gives the molecules a charge;
- a [[12 Definitions#Mass analyser|mass analyser]] that sorts ions by [[12 Definitions#Mass-to-charge ratio (m/z)|m/z]];
- a detector that counts them.

In the common [[12 Definitions#Electron impact (EI)|electron-impact]] instrument, a 70 eV electron beam knocks one electron out of the molecule. This gives a [[12 Definitions#Cation radical|cation radical]] M⁺• (positive, with an odd electron). It has so much spare energy that it usually breaks into a cation and a neutral radical. Only the charged pieces are steered by the magnetic sector, or passed by a [[12 Definitions#Quadrupole mass analyzer|quadrupole]], to the detector.

The spectrum is a bar chart of relative abundance against m/z. The tallest peak is the [[12 Definitions#Base peak|base peak]] (100%). The peak of the unbroken ion is the [[12 Definitions#Molecular ion|molecular ion]] or [[12 Definitions#Precursor peak|precursor peak]]. For propane, M⁺ = 44 but the base peak is 29 (C₂H₅⁺).

<!-- oc-more -->
A mass spectrometer turns molecules into ions, separates them by mass, and counts them. In electron impact (EI), a beam of high-energy electrons knocks an electron out of each molecule, giving a radical cation, M⁺•, called the molecular ion. This ion has lots of excess energy and often breaks into smaller fragments.

The ions are accelerated and separated by their mass-to-charge ratio (m/z), either by a magnetic field or by how long they take to fly to a detector. Since almost all ions have a +1 charge, m/z equals the mass of the ion.

> [!why] Why it matters
> M⁺ gives the relative molecular mass straight away. This is the first fact you need when working out an unknown structure.

## Reading a mass spectrum (12.2)
- **Molecular mass.** Hexane (86), hex-1-ene (84) and hex-1-yne (82) are told apart at once.
- **Exact mass.** A [[12 Definitions#Double-focusing mass spectrometer|high-resolution]] instrument measures masses to 4 decimal places. Because ¹H = 1.00783 and ¹⁶O = 15.99491, C₅H₁₂ (72.0939) and C₄H₈O (72.0575) can be told apart. This uses the [[12 Definitions#Exact mass|exact mass]].
- **M + 1 peak.** About 1.1% of carbon atoms are ¹³C, so there is a small [[12 Definitions#M + 1 peak|M + 1 peak]] of about 1.1% × (number of C atoms).
- **Fragments.** The charge stays on the piece that can best stabilise it. 2,2-Dimethylpropane loses CH₃• to give the tert-butyl cation (m/z 57) so easily that no M⁺ is seen at all.
- Straight chains such as hexane break at every C–C bond. This gives clusters 14 (CH₂) apart: 71, 57, 43, 29.

![[mol-327891a952.svg|220]]
*tert-butyl cation, m/z 57*

<!-- oc-more -->
A mass spectrum is a bar chart of ion abundance against m/z. The tallest peak is the base peak, set to 100%. The molecular ion peak, usually the highest m/z peak (apart from small isotope peaks), gives the molecular mass.

Isotopes help too. A small M+1 peak comes from ¹³C; its size (about 1.1% per carbon) hints at the number of carbons. Chlorine gives M and M+2 peaks in a 3 : 1 ratio and bromine in a 1 : 1 ratio, which makes them easy to spot.

> [!why] Why it matters
> The masses *lost* (15 = CH₃, 29 = C₂H₅, 43 = C₃H₇ or CH₃CO, 18 = H₂O) tell you which groups are in the molecule. This is how methylcyclohexane (loses 15) is told from ethylcyclopentane (loses 29).

## Fragmentation of functional groups (12.3)
- **Alcohols** fragment in two ways. In [[12 Definitions#Alpha cleavage|alpha cleavage]], the C–C bond next to the C–OH breaks, giving a resonance-stabilised R₂C=OH⁺ ion. In [[12 Definitions#Dehydration (mass spectrometry)|dehydration]], H₂O is lost, giving M − 18.
- **Amines** follow the [[12 Definitions#Nitrogen rule|nitrogen rule]]: one N atom gives an odd M⁺. They also undergo alpha cleavage to iminium ions, e.g. triethylamine 101 → 86.
- **Halogens** show an [[12 Definitions#M + 2 peak|M + 2 peak]]. Cl gives M : M + 2 ≈ 3 : 1 and Br gives ≈ 1 : 1.
- **Ketones and aldehydes** undergo alpha cleavage to an [[12 Definitions#Acylium ion|acylium ion]] R–C≡O⁺. If there is a γ-H they also undergo the [[12 Definitions#McLafferty rearrangement|McLafferty rearrangement]]: the γ-H moves to O, an alkene is lost, and an even-mass enol ion is left.
- Butyrophenone (148) shows both: 105 (loss of C₃H₇) and 120 (loss of C₂H₄).

![[mech-ch12-mclafferty-butyrophenone-s1-18b3030c68.svg]]

<!-- oc-more -->
Molecules break in predictable ways, at weak bonds and to form stable cations. Alcohols often lose water (M − 18) or break next to the C–O bond. Amines break next to the C–N bond (α-cleavage). Ketones and aldehydes break next to the C=O to give stable acylium ions (R–C≡O⁺), and ones with a γ-hydrogen undergo the McLafferty rearrangement.

Recognising these patterns turns the fragment peaks into clues about the structure. Always work out the mass lost from M⁺ as well as the mass of each fragment.

> [!why] Why it matters
> These patterns turn a list of peaks into structure. For example, an even-mass fragment ion from a ketone points to a McLafferty rearrangement and a γ-hydrogen.

## Biological mass spectrometry: ESI, MALDI and TOF (12.4)
Proteins would break into pieces under electron impact, so [[12 Definitions#Soft ionisation|soft ionisation]] is used instead.

- [[12 Definitions#ESI|ESI]] sprays a solution through a high voltage. [[12 Definitions#MALDI|MALDI]] fires a laser at the sample mixed with a matrix.
- Both add protons, so the ions are [M + H]⁺ or [M + nH]ⁿ⁺ and there is little fragmentation.
- In a [[12 Definitions#TOF|time-of-flight]] analyser every ion gets the same kinetic energy, ½mv². Light ions fly faster and reach the detector first.
- Accuracy is about 3 ppm for masses up to about 100 000 [[12 Definitions#Dalton (Da)|Da]]. For example, lysozyme shows [M + H]⁺ at 14 306.76 Da.

<!-- oc-more -->
Big biological molecules such as proteins fall apart under electron impact, so gentler methods are used. Electrospray ionisation (ESI) sprays a solution through a charged needle, giving ions such as [M + H]⁺ or multiply charged ions. MALDI uses a laser to vaporise the sample from a solid matrix.

These are usually combined with a time-of-flight (TOF) analyser, which measures how long ions take to fly down a tube. Lighter ions arrive first. These techniques can weigh proteins with masses of over 100 000 accurately.

> [!why] Why it matters
> Soft ionisation lets chemists weigh intact proteins and DNA. This is how proteomics identifies proteins.

## Light and the electromagnetic spectrum (12.5)
- [[12 Definitions#Electromagnetic spectrum|Electromagnetic radiation]] runs from γ rays to radio waves. Every kind travels at c = 3.00 × 10⁸ m s⁻¹.
- Each wave has a [[12 Definitions#Wavelength, λ|wavelength]] λ, a [[12 Definitions#Frequency, ν|frequency]] ν (in [[12 Definitions#Hertz, Hz|hertz]]) and an [[12 Definitions#Amplitude|amplitude]]. They are linked by c = λν.
- Energy comes in [[12 Definitions#Photon|photons]] of ε = hν = hc/λ. For a mole of photons, E = N_A hc/λ.
- High frequency and short λ mean high energy, as in γ rays and X rays. Low frequency and long λ mean low energy, as in radio waves.
- A molecule absorbs only some wavelengths. A plot of what it absorbs is its [[12 Definitions#Absorption spectrum|absorption spectrum]]. IR spectra plot [[12 Definitions#Transmittance|% transmittance]], so peaks point *down*.

<!-- oc-more -->
Electromagnetic radiation ranges from high-energy gamma rays and X-rays, through ultraviolet, visible and infrared light, to low-energy microwaves and radio waves. The energy of radiation is related to its frequency and wavelength: E = hν = hc/λ. Higher frequency or shorter wavelength means more energy.

Molecules absorb only certain energies, matching the jumps between their energy levels. Different regions of the spectrum cause different effects: UV and visible light excite electrons, IR makes bonds vibrate, and radio waves flip nuclear spins (used in NMR).

> [!why] Why it matters
> The energy of the radiation decides what it does to a molecule. IR makes bonds vibrate, UV moves electrons between orbitals, and radio waves flip nuclear spins (NMR).

## What infrared radiation does (12.6)
- [[12 Definitions#Infrared (IR) spectroscopy|IR spectroscopy]] uses 2.5–25 μm radiation. This is quoted as the [[12 Definitions#Wavenumber|wavenumber]] 4000–400 cm⁻¹, which is about 48–4.8 kJ mol⁻¹.
- Bonds behave like springs. They stretch and bend only at certain quantised frequencies; these are the [[12 Definitions#Molecular vibration|molecular vibrations]].
- When the IR frequency matches a vibration, energy is absorbed and the vibration's amplitude increases.
- Each kind of bond has its own frequency, so the absorptions identify the bonds and functional groups present.

<!-- oc-more -->
Covalent bonds are not rigid; they behave like springs that stretch and bend. Each bond vibrates at a natural frequency that depends on the masses of the atoms and the strength of the bond. When IR radiation of exactly that frequency hits the molecule, the bond absorbs it and vibrates more strongly.

IR spectra are plotted using wavenumber (cm⁻¹), which is proportional to energy. Stronger bonds and lighter atoms vibrate at higher wavenumbers: O–H and C–H absorb around 3000 cm⁻¹, C=O around 1700, and C–O around 1100.

> [!why] Why it matters
> This is the "spring" model you use to explain *why* each band sits where it does.

## Interpreting IR spectra (12.7)
Split the spectrum into four regions:

| Region / cm⁻¹ | What absorbs |
|---|---|
| 4000–2500 | single bonds to H: O–H, N–H (3300–3600), C–H (≈3000) |
| 2500–2000 | triple bonds: C≡C, C≡N |
| 2000–1500 | double bonds: C=O (1680–1750), C=C (1640–1680) |
| below 1500 | [[12 Definitions#Fingerprint region|fingerprint region]] |

- Short, strong bonds and light atoms vibrate faster, so they absorb at higher wavenumber. The order is triple > double > single, and X–H > X–C.
- Two identical spectra (including the fingerprint region) almost certainly mean the same compound.

<!-- oc-more -->
An IR spectrum is split into two main parts. Above about 1500 cm⁻¹, the functional group region shows strong, recognisable peaks for groups such as O–H, N–H, C–H, C≡N and C=O. Below 1500 cm⁻¹ is the fingerprint region, a complex pattern that is unique to each molecule.

Use the functional group region to work out which groups are present, and the fingerprint region to confirm the identity by matching with a known spectrum. Don't try to assign every peak: focus on the big, telling ones.

> [!why] Why it matters
> You can spot functional groups without assigning every peak. Use the OCR Data Booklet IR table (Data Book T3.3).

## IR bands of common functional groups (12.8)
- **Alkanes:** C–H at 2850–2960 cm⁻¹.
- **Alkenes:** =C–H at 3020–3100 and C=C near 1650. [[12 Definitions#Out-of-plane bending|Out-of-plane bends]] show the substitution pattern: 910 + 990 for RCH=CH₂ and 890 for R₂C=CH₂.
- **Alkynes:** C≡C at 2100–2260. Terminal ≡C–H gives a sharp band at 3300.
- **Arenes:** C–H at 3030, ring bands at 1450–1600, and bends at 650–1000 (monosubstituted: 690 and 750).
- **Alcohols:** O–H at 3400–3650, broad because of hydrogen bonding.
- **Amines:** N–H at 3300–3500, sharper. RNH₂ gives two bands and R₂NH gives one.
- **Carbonyls:** a strong, sharp band. Aldehydes absorb at 1730 (plus C–H at 2720 and 2820). Ketones absorb at 1715; ring strain raises this to 1750 for a 5-ring and 1780 for a 4-ring. Esters absorb at 1735 (plus C–O at 1000–1300). Conjugation lowers every C=O band by 20–30 cm⁻¹.
- A band that is *missing* also tells you something. No band at 3400 means no OH.

![[mol-3210323df7.svg|222]]
*cyclopentanone: C=O at 1750 cm⁻¹ (ring strain)*

<!-- oc-more -->
A few peaks are worth learning well. The O–H of an alcohol gives a strong, broad peak at 3200–3550 cm⁻¹, while the O–H of a carboxylic acid is extremely broad, stretching from about 2500 to 3300. N–H gives sharper peaks around 3300–3500. C–H of alkanes is just below 3000; =C–H of alkenes and arenes just above 3000.

The C=O stretch around 1650–1750 cm⁻¹ is the strongest, most useful peak of all. Its exact position hints at the type: esters near 1740, ketones near 1715, carboxylic acids near 1710 and amides lower, near 1650.

> [!why] Why it matters
> The exact C=O position separates aldehydes, ketones, esters and conjugated carbonyls. It is often the single most useful number in an IR spectrum.

## Chemistry Matters: X-ray crystallography
Visible light cannot resolve atoms because of the [[12 Definitions#Diffraction limit|diffraction limit]]: atoms are about 0.1 nm apart, far smaller than visible wavelengths. X rays such as CuKα (0.154 nm) can. In [[12 Definitions#X-ray crystallography|X-ray crystallography]], a single crystal scatters X rays into a diffraction pattern. This is worked back into an electron-density map, and the atoms and bonds are read off that map. Protein structures solved this way are stored in the [[12 Definitions#Protein Data Bank (PDB)|Protein Data Bank]].

> [!why] Why it matters
> It is the only routine method that gives the full 3D structure, including stereochemistry, directly.

## Common mistakes
> [!mistake] Assuming the base peak is the molecular ion
> The base peak is just the tallest peak. M⁺ is the peak of the whole molecule (ignoring the small M + 1), and it can be tiny or missing, as for 2,2-dimethylpropane.

> [!mistake] Forgetting that neutral fragments are invisible
> Only cations are detected. The radical or molecule that is lost shows up only as a *difference* in mass (M − 15, M − 29, M − 18...).

> [!mistake] Calling the M + 1 peak an impurity
> It comes from ¹³C (1.1% per carbon atom). Its height relative to M⁺ estimates the number of C atoms.

> [!mistake] Using average atomic masses for exact-mass problems
> In high-resolution MS use isotope masses (¹H 1.00783, ¹²C 12.00000, ¹⁴N 14.00307, ¹⁶O 15.99491), not 1.008 or 16.00.

> [!mistake] Missing the halogen pattern
> Two peaks 2 units apart in a 3 : 1 ratio means Cl. In a 1 : 1 ratio they mean Br. These are the M and M + 2 peaks of one compound, not two compounds.

> [!mistake] Reading IR wavenumber as wavelength
> Wavenumber (cm⁻¹) is *proportional* to energy. A band at 3300 cm⁻¹ is higher in energy than one at 1700 cm⁻¹.

> [!mistake] Confusing broad O–H bands
> An alcohol O–H is broad at 3200–3650 cm⁻¹. A carboxylic acid O–H is *very* broad at 2500–3300 cm⁻¹ and always comes with C=O near 1710. An amine N–H is sharper and weaker.

> [!mistake] Expecting every bond to absorb
> Symmetric bonds such as the C≡C in but-2-yne have no change of dipole when they stretch, so they give no (or very weak) IR bands.

> [!mistake] Saying conjugation raises the C=O frequency
> Conjugation *lowers* the C=O band by 20–30 cm⁻¹. Ring strain (5- and 4-membered rings) *raises* it.

## Links to related chapters
- [[07 Simple Notes|07 · Alkenes: Structure and Reactivity]]: degree of unsaturation, used with the molecular formula from MS.
- [[13 Simple Notes|13 · Structure Determination: Nuclear Magnetic Resonance Spectroscopy]]: NMR gives the C–H framework and completes the structure.
- [[14 Simple Notes|14 · Conjugated Compounds and Ultraviolet Spectroscopy]]: UV spectroscopy uses the same E = hν ideas.
- [[17 Simple Notes|17 · Alcohols and Phenols]]: the spectroscopy of alcohols (alpha cleavage, dehydration, O–H band).
- [[19 Simple Notes|19 · Aldehydes and Ketones: Nucleophilic Addition Reactions]]: C=O IR positions and the McLafferty rearrangement in detail.
- [[24 Simple Notes|24 · Amines and Heterocycles]]: the nitrogen rule, iminium alpha cleavage and N–H bands.


## Data you'll use
[[T3.3 Infra-red spectroscopy]] · [[T3.1 The electromagnetic spectrum]] · [[T1.6 Physical constants]] · [[T2.1 Atomic masses, sizes and abundances]] · [[T4.6 Bond lengths and bond energies]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 12})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 12, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
