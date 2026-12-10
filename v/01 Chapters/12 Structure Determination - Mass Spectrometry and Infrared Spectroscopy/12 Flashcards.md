---
cssclasses: ["oc-page", "oc-cards", "oc-site", "oc-book"]
chapter: 12
page: "flashcards"
tags: ["oc/ch12", "oc/flashcards"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 12"]]})
```

> [!tabs]
> [[12 Source Notes|Source]] [[12 Simple Notes|Simple]] [[12 Mechanisms|Mechanisms]] **Flashcards** [[12 Practice Questions|Questions]] [[12 Exam Paper|Paper]] [[12 Definitions|Defs]] [[12 Equations|Eqns]] [[11 Flashcards|◀ 11]] [[13 Flashcards|13 ▶]]

# 12 · Flashcards

> [!lede]
> Flashcards for chapter 12. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Definitions
#flashcards/oc/ch12/definitions
What does mass spectrometry measure?::The mass-to-charge ratio (m/z) of ions, and so the molecular mass of a compound and the masses of its fragments.
What are the three basic parts of every mass spectrometer?::An ionisation source, a mass analyser (sorts ions by m/z) and a detector.
What is a cation radical?::A species with a positive charge and an odd (unpaired) electron, formed when a molecule loses one electron, e.g. M⁺•.
What is the molecular ion (precursor peak)?::The peak from the unfragmented cation radical M⁺•; its m/z equals the molecular mass.
What is the base peak?::The tallest peak in a mass spectrum, set to 100% relative abundance.
What is the M + 1 peak caused by?::Molecules containing one ¹³C atom (1.10% natural abundance), plus a tiny contribution from ²H.
State the nitrogen rule.::A compound with an odd number of N atoms has an odd molecular mass; zero or an even number of N atoms gives an even molecular mass.
What is alpha cleavage?::Breaking the C–C bond next to the carbon bearing O/N (alcohols, amines) or next to C=O (ketones, aldehydes), giving a neutral radical and a resonance-stabilised cation.
What is the McLafferty rearrangement?::A fragmentation of carbonyl compounds with a γ-H: the γ-H moves to O via a six-membered ring, the Cα–Cβ bond breaks, and a neutral alkene is lost; the charge stays on the enol fragment.
What is soft ionisation? Give two examples.::Ionisation by adding protons with little fragmentation, so large molecules stay intact: ESI (electrospray) and MALDI.
What is TOF mass spectrometry?::Time-of-flight: ions given equal kinetic energy drift down a tube; lighter ions move faster and arrive first.
What is 1 dalton?::1 atomic mass unit (amu); the unit used by biochemists.
Define wavelength and frequency.::Wavelength λ = distance between successive wave maxima (m); frequency ν = number of waves passing a point per second (Hz = s⁻¹).
What is a photon?::A single quantum of electromagnetic radiation, with energy ε = hν.
Define wavenumber.::The reciprocal of the wavelength in centimetres, 1/λ (cm⁻¹); it is proportional to frequency and energy.
What is the fingerprint region?::The IR region from about 1500 to 400 cm⁻¹, full of single-bond and bending absorptions; it is unique to each compound.
What does % transmittance mean on an IR spectrum?::The percentage of radiation passing through the sample; 100% = no absorption, so absorptions point downwards.
What is the amplitude of a wave?::Its height from the midpoint to a maximum; intensity ∝ amplitude².
What is X-ray crystallography?::Determining a 3D structure from the diffraction pattern of X rays scattered by the electrons in a single crystal (gives an electron-density map).

## Reagents → conditions → product
#flashcards/oc/ch12/reagents
2,2-Dimethylpropane in an EI mass spectrometer: main fragment and why?::Loses •CH₃ → tert-butyl cation (CH₃)₃C⁺, m/z 57 (base peak); M⁺ (72) is not seen because the 3° cation forms so easily.
Hexane in an EI mass spectrometer: main fragments?::M⁺ 86; 71 (−CH₃), 57 (−C₂H₅, base peak), 43 (−C₃H₇), 29 (−C₄H₉).
Pentan-2-ol, EI-MS, alpha cleavage: fragments?::Loss of •C₃H₇ → CH₃CH=OH⁺ m/z 45; loss of •CH₃ → C₃H₇CH=OH⁺ m/z 73.
Pentan-2-ol, EI-MS, dehydration: fragment?::Loss of H₂O (18) → pentene cation radical, m/z 70 (small).
Triethylamine, EI-MS: M⁺ and base peak?::M⁺ 101 (odd – one N); alpha cleavage loses •CH₃ → CH₂=N⁺Et₂, m/z 86 (base peak).
Butyrophenone (1-phenylbutan-1-one), EI-MS: key fragments?::M⁺ 148; α cleavage −C₃H₇ → C₆H₅CO⁺ 105; McLafferty −C₂H₄ → 120; C₆H₅⁺ 77.
Chloroethane, EI-MS: molecular ion peaks?::m/z 64 (³⁵Cl) and 66 (³⁷Cl) in about 3 : 1 ratio.
1-Bromohexane, EI-MS: molecular ion peaks?::m/z 164 (⁷⁹Br) and 166 (⁸¹Br) in about 1 : 1 ratio; 135/137 still contain Br; 85 (C₆H₁₃⁺) has lost Br.
A protein in a MALDI or ESI source: what ions form?::Protonated molecules [M + H]⁺ and [M + nH]ⁿ⁺, with little fragmentation.
Catalytic hydrogenation of cyclohexene followed by MS: what changes?::M⁺ 82 (cyclohexene) disappears and M⁺ 84 (cyclohexane) appears.
Dehydration of 1-methylcyclohexanol followed by IR: what changes?::Broad O–H at 3400 cm⁻¹ disappears; C=C at ~1670 cm⁻¹ and =C–H at ~3020 cm⁻¹ appear.

## Predict the product
#flashcards/oc/ch12/predict
Predict the m/z of the McLafferty fragment of pentan-2-one (M = 86).::Loses ethene (28) → [CH₂=C(OH)CH₃]⁺•, m/z 58.
Predict the McLafferty fragment of 4-methylpentan-2-one (M = 100).::Loses propene (42) → m/z 58.
Predict the alpha-cleavage fragments of pentan-2-one.::CH₃CO⁺ m/z 43 (loss of propyl) and CH₃CH₂CH₂CO⁺ m/z 71 (loss of methyl).
Predict the dehydration fragment of cyclohexanol (M = 100).::m/z 82 (M − 18, cyclohexene cation radical).
Predict the alpha-cleavage fragments of 2-methylpentan-3-ol (M = 102).::m/z 73 (loss of C₂H₅) and m/z 59 (loss of C₃H₇); no 84 seen.
Predict the molecular-ion peaks of CH₃Br.::m/z 94 (50.7%) and 96 (49.3%).
Predict the base peak of 2-methylpentane.::m/z 43: cleavage at the branch gives the secondary isopropyl cation (CH₃)₂CH⁺.
Predict the main IR bands of pent-1-yne.::Sharp ≡C–H 3300 cm⁻¹; C≡C 2100–2150 cm⁻¹; alkane C–H 2850–2960 cm⁻¹.
Predict the IR bands of ethyl ethanoate.::C=O 1735–1750 cm⁻¹ (strong); two C–O bands 1000–1300 cm⁻¹; no O–H.

## Name the mechanism
#flashcards/oc/ch12/name-mechanism
A ketone cation radical loses an alkene and gives an even-mass fragment. Name the process.::McLafferty rearrangement (needs a γ-hydrogen).
An alcohol M⁺• loses an alkyl radical to give R₂C=OH⁺. Name the process.::Alpha cleavage.
An alcohol M⁺• gives a peak at M − 18. Name the process.::Dehydration (loss of H₂O).
A ketone M⁺• gives R–C≡O⁺. Name the process and the ion.::Alpha cleavage; acylium ion.
An amine M⁺• loses an alkyl radical to give CH₂=NR₂⁺. Name the process and the ion.::Alpha cleavage; iminium ion.
A peptide gains protons from charged solvent droplets. Name the process.::Electrospray ionisation (ESI) – proton transfer (acid–base); soft ionisation.
What kind of arrows are used for one-electron movements in mass-spectral fragmentations?::Fish-hook (half-headed) arrows, one per electron.

## Draw / explain the step
#flashcards/oc/ch12/steps
Show the alpha cleavage of the pentan-2-ol cation radical (loss of propyl).
?
- the odd electron on O⁺• and one electron of the C2–C3 bond form a C=O π bond (fish-hook arrows)
- the other electron of the C2–C3 bond goes with the propyl radical
- product CH₃CH=OH⁺ (m/z 45) + •CH₂CH₂CH₃
![[mol-0682fd433c.svg|220]]
*m/z 45*

Describe the curly arrows in a McLafferty rearrangement.
?
- odd electron on O⁺• + one electron of the γ C–H bond → new O–H bond
- other C–H electron + one Cα–Cβ electron → new Cβ=Cγ π bond (alkene lost)
- the last Cα–Cβ electron stays on Cα → enol cation radical
- all through a six-membered cyclic arrangement

Show how 2,2-dimethylpropane gives m/z 57.
?
- ionisation removes an electron from a C–C σ bond
- the one-electron bond breaks: the electron goes with CH₃•
- the tert-butyl cation (3°, m/z 57) keeps the charge
![[mol-327891a952.svg|220]]
*tert-butyl cation*

Draw the resonance forms of the ion from alpha cleavage of an alcohol.
?
- R₂C⁺–OH ↔ R₂C=OH⁺
- the second form has every atom with an octet, so the ion is strongly stabilised

Draw the resonance forms of an acylium ion.
?
- R–C⁺=O ↔ R–C≡O⁺
- the oxygen lone pair delocalises the charge; every atom has an octet in the second form

Show how triethylamine gives its base peak.
?
- ionisation removes one electron from the N lone pair → R₃N⁺•
- the α C–C bond breaks (fish-hook arrows): CH₃• leaves
- iminium ion CH₂=N⁺(CH₂CH₃)₂, m/z 86

Describe how a molecule is ionised in an electron-impact source.
?
- a 70 eV electron hits the molecule
- it knocks out one valence electron (usually a lone-pair or π electron if present)
- M + e⁻ → M⁺• + 2e⁻

## Spectroscopy and data
#flashcards/oc/ch12/data
IR: O–H in alcohols?::3200–3650 cm⁻¹ (book 3400–3650), strong and broad (hydrogen bonding) (Data Book 3.3).
IR: O–H in carboxylic acids?::2500–3300 cm⁻¹, very broad, with C=O near 1710 cm⁻¹ (Data Book 3.3).
IR: N–H in amines?::3300–3500 cm⁻¹, sharper and weaker than O–H; RNH₂ two bands, R₂NH one (Data Book 3.3).
IR: C=O positions for aldehyde, ketone, ester?::Aldehyde 1730, ketone 1715, ester 1735 cm⁻¹; conjugation lowers each by 20–30 cm⁻¹.
IR: C=O of cyclopentanone and cyclobutanone?::1750 cm⁻¹ and 1780 cm⁻¹ (ring strain raises the frequency); cyclohexanone 1715 cm⁻¹.
IR: aldehyde C–H stretch?::Two weak bands at 2720 (2750) and 2820 (2850) cm⁻¹.
IR: alkene bands?::=C–H 3020–3100; C=C 1640–1680; out-of-plane bends 910 + 990 (RCH=CH₂), 890 (R₂C=CH₂) cm⁻¹.
IR: alkyne bands?::C≡C 2100–2260 (weak or absent if symmetric); terminal ≡C–H 3300 cm⁻¹ (sharp, strong).
IR: nitrile C≡N?::2210–2260 cm⁻¹ (medium, sharp) (Data Book 3.3).
IR: aromatic ring bands?::C–H 3030; ring 1450–1600; weak overtones 1660–2000; monosubstituted bends 690 + 750 cm⁻¹.
IR: nitro group?::Strong bands at about 1540 and 1350 cm⁻¹.
Isotope abundances for Cl and Br?::³⁵Cl 75.8%, ³⁷Cl 24.2% (≈ 3 : 1); ⁷⁹Br 50.7%, ⁸¹Br 49.3% (≈ 1 : 1).
Exact isotopic masses of ¹H, ¹²C, ¹⁴N, ¹⁶O?::1.007 83; 12.000 00; 14.003 07; 15.994 91 amu.
Energy range of the useful IR region?::4000–400 cm⁻¹ = 48.0–4.80 kJ mol⁻¹.
Common neutral losses in MS?::15 CH₃, 17 OH, 18 H₂O, 28 C₂H₄ or CO, 29 C₂H₅ or CHO, 43 C₃H₇ or CH₃CO, 45 OC₂H₅.

## Explain why (exam style)
#flashcards/oc/ch12/explain
Explain why the molecular ion of 2,2-dimethylpropane is not seen.
?
- M⁺• fragments very easily
- loss of •CH₃ gives the tertiary (CH₃)₃C⁺ cation
- this cation is stabilised by three electron-donating alkyl groups (inductive effect/hyperconjugation)

Explain the nitrogen rule.
?
- N is trivalent, so a molecule with an odd number of N atoms has an odd number of H atoms
- C (12) and O (16) have even masses; with an odd number of H (and N = 14, even) the total is odd
- even numbers of N give an even number of H and an even mass

Explain why the M : M + 2 ratio is 3 : 1 for chloroalkanes and 1 : 1 for bromoalkanes.
?
- each molecule contains one halogen atom
- ³⁵Cl : ³⁷Cl ≈ 75.8 : 24.2 ≈ 3 : 1
- ⁷⁹Br : ⁸¹Br ≈ 50.7 : 49.3 ≈ 1 : 1

Explain why triple bonds absorb at higher wavenumber than double bonds, which absorb higher than single bonds.
?
- bonds behave like springs: stronger, stiffer bonds vibrate faster
- bond strength C≡C > C=C > C–C
- higher vibration frequency → higher wavenumber absorbed

Explain why C–H, O–H and N–H bonds absorb above 2500 cm⁻¹.
?
- H is very light (small reduced mass)
- light atoms on a spring vibrate at high frequency
- so X–H stretches have high wavenumbers

Explain why the O–H absorption of an alcohol is broad.
?
- O–H groups form hydrogen bonds to each other
- the strength of the hydrogen bonding varies from molecule to molecule
- so the O–H bonds have a range of strengths and absorb over a range of frequencies

Explain why soft ionisation is used for proteins.
?
- electron impact gives so much energy that large molecules fragment completely
- ESI/MALDI add protons gently, so the intact protonated molecule [M + nH]ⁿ⁺ is seen
- the mass of the whole protein can be measured

Explain why a high-resolution mass spectrum can distinguish C₅H₁₂ from C₄H₈O.
?
- both have nominal mass 72
- exact masses differ because isotope masses are not whole numbers (¹H 1.00783, ¹⁶O 15.99491)
- C₅H₁₂ = 72.0939, C₄H₈O = 72.0575; the instrument measures to ±0.0005

Explain why enantiomers have identical IR spectra but diastereomers do not.
?
- enantiomers have identical bond strengths and vibrational energies (they are mirror images; IR radiation is not chiral)
- diastereomers are different compounds with different shapes and interactions
- so their vibrations, especially in the fingerprint region, differ

Explain why ring strain raises the C=O frequency of cyclic ketones.
?
- the small C–C–C ring angle forces more p character into the ring bonds
- so the C=O bond has more s character and is stiffer (stronger)
- cyclohexanone 1715, cyclopentanone 1750, cyclobutanone 1780 cm⁻¹

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
