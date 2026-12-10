---
cssclasses: ["oc-wide", "oc-tool", "oc-print", "oc-site"]
tags: ["oc/study-tools"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [null, "Formula and Data Sheet"]]})
```

> [!subnav]
> [[Look Up|Overview]] [[Spec Checklist|Spec]] [[Molecule Index|Molecules]] **Data Sheet** [[Data Book Home|Data Book]] [[Reagents|Reagents]] [[Reaction Map|Reaction Map]] [[Named Reactions|Named]]

# Formula and Data Sheet

> [!lede]
> Every formula, constant and table you need on one page: IR, NMR, mass spec, UV, pKa ladder, bond enthalpies and reaction conditions

> [!about]- How this page works
> Print it with *Export to PDF* (it switches to a light, compact layout). Values marked *gen* are general knowledge, not from the book or Data Book. In the exam, use the data printed on the paper.

A dense sheet of the numbers and formulae used in organic calculations and spectroscopy, designed to print on 3–4 A4 pages. Every value is checked against its source.

> [!why]- Where the numbers come from
> **DB T*x.y*** = Nuffield Data Book table (see [[Data Book Home]]). **Bk** = OpenStax *Organic Chemistry* (McMurry): a table (e.g. Bk T12.1), figure (Bk F13.18) or chapter text (Bk ch17). **Eq ch*n*** = that chapter's Equations page. **gen** = standard value that is *not* in either source, so check it against your exam board's data sheet. In an exam, **always use the data printed on the paper**. OCR quotes its own IR table and bond enthalpies, and these can differ slightly from the values here.

## 1. Constants and conversions

| Quantity | Value to use |
|---|---|
| Avogadro constant $N_A$ | $6.02\times10^{23}\ \text{mol}^{-1}$ |
| Gas constant $R$ | $8.314\ \text{J K}^{-1}\text{mol}^{-1}$ |
| Planck constant $h$ | $6.63\times10^{-34}\ \text{J s}$ |
| Speed of light $c$ | $3.00\times10^{8}\ \text{m s}^{-1}$ |
| Boltzmann constant $k_B$ | $1.38\times10^{-23}\ \text{J K}^{-1}$ |
| Atomic mass unit, 1 u | $1.661\times10^{-27}$ kg |
| Molar gas volume at RTP (298 K, 101 kPa) | **24.0 dm³ mol⁻¹** |
| Ionic product of water $K_w$ (298 K) | $1.00\times10^{-14}\ \text{mol}^2\text{dm}^{-6}$, p$K_w$ = 14.0 |
| $N_A hc$ (photon energy per mole) | $0.1196\ \text{J m mol}^{-1}$, which is $0.01196\ \text{kJ mol}^{-1}$ per cm⁻¹ |
| $RT\ln 10$ at 298 K | 5.71 kJ mol⁻¹ (each factor of 10 in $K$) |

**Conversions:** 1 dm³ = 1000 cm³ = 10⁻³ m³ · 1 nm = 10⁻⁹ m · 1 Å = 10⁻¹⁰ m · 0 °C = 273.15 K · 1 atm = 101 325 Pa · 1 cal = 4.184 J · 1 eV = 1.602 × 10⁻¹⁹ J · 1 D (debye) = 3.336 × 10⁻³⁰ C m · kJ → J: × 1000 (convert Δ*S* to kJ before combining it with Δ*H*). (DB T1.5, T1.1, T1.6)

## 2. Calculation formulae

| Quantity | Formula | Symbols and units |
|---|---|---|
| Amount | $n=\dfrac{m}{M},\ \ n=cV,\ \ n=\dfrac{V_\text{gas}}{24.0}$ | $n$ mol; $m$ g; $M$ g mol⁻¹; $c$ mol dm⁻³; $V$ dm³ |
| Ideal gas | $pV=nRT$ | $p$ Pa; $V$ m³; $T$ K |
| % yield | $\dfrac{n_\text{actual}}{n_\text{theoretical}}\times100$ | $n$ mol (from the limiting reagent) |
| Atom economy | $\dfrac{M_r(\text{desired product})}{\sum M_r(\text{reactants})}\times100$ | $M_r$ from the balanced equation |
| Empirical → molecular formula | divide % by $A_r$ → simplest ratio; $k=\dfrac{M_r}{M_r(\text{EF})}$ | $k$ a whole number |
| $A_r$ from isotopes | $A_r=\dfrac{\sum m_i\times\%_i}{100}$ | $m_i$ isotope mass (u) |
| Degree of unsaturation | $\text{DoU}=\dfrac{2C+2+N-H-X}{2}$ | count atoms; ignore O and S; X = halogen |
| Δ*H* from bond enthalpies | $\Delta H=\sum E(\text{broken})-\sum E(\text{made})$ | $E$ kJ mol⁻¹ (gas phase, mean values) |
| Gibbs | $\Delta G=\Delta H-T\Delta S$; feasible if $\Delta G<0$; $T=\Delta H/\Delta S$ when $\Delta G=0$ | Δ*H*, Δ*G* kJ mol⁻¹; Δ*S* **kJ** K⁻¹ mol⁻¹ |
| Δ*G*° and *K* | $\Delta G^\circ=-RT\ln K$, $K=e^{-\Delta G^\circ/RT}$ | Δ*G*° **J** mol⁻¹; $R$ 8.314; $T$ K |
| *K*a, p*K*a, pH | $K_a=\dfrac{[\text{H}^+][\text{A}^-]}{[\text{HA}]}$, p$K_a=-\log K_a$, pH $=-\log[\text{H}^+]$ | concentrations mol dm⁻³ |
| Weak acid pH | $[\text{H}^+]\approx\sqrt{K_a[\text{HA}]}$ | assumes little dissociation |
| Henderson–Hasselbalch | pH $=$ p$K_a+\log\dfrac{[\text{A}^-]}{[\text{HA}]}$ | half-ionised when pH = p*K*a |
| Equilibrium constant | $K_c=\dfrac{[\text{C}]^c[\text{D}]^d}{[\text{A}]^a[\text{B}]^b}$ | at equilibrium; units cancel or are mol dm⁻³ to a power |
| Enantiomeric excess | $\%\,ee=\dfrac{\lvert n_R-n_S\rvert}{n_R+n_S}\times100=\dfrac{[\alpha]_\text{obs}}{[\alpha]_\text{pure}}\times100$ | = % major − % minor |
| Specific rotation | $[\alpha]_D=\dfrac{\alpha}{l\times c}$ | α degrees; $l$ **dm**; $c$ g cm⁻³ |
| Stereoisomers | max $=2^n$ | $n$ = number of stereocentres (fewer if a meso form exists) |
| *R*f (TLC) | $R_f=\dfrac{\text{distance moved by spot}}{\text{distance moved by solvent front}}$ | both measured from the baseline; 0–1, no unit |
| Beer–Lambert | $A=\log\dfrac{I_0}{I}=\varepsilon cl$ | ε dm³ mol⁻¹ cm⁻¹; $c$ mol dm⁻³; $l$ cm |
| Photon energy | $E=h\nu=\dfrac{hc}{\lambda}$; per mole $E=\dfrac{N_Ahc}{\lambda}=\dfrac{0.1196}{\lambda}$ | $E$ J (J mol⁻¹); λ m; ν Hz |
| Wave / wavenumber | $c=\lambda\nu$, $\tilde\nu=\dfrac{1}{\lambda(\text{cm})}$, $E=0.01196\,\tilde\nu$ kJ mol⁻¹ | $\tilde\nu$ cm⁻¹ |
| Chemical shift | $\delta=\dfrac{\text{shift from TMS (Hz)}}{\text{spectrometer frequency (MHz)}}$; $J(\text{Hz})=\Delta\delta\times\text{MHz}$ | δ ppm |
| Nominal mass and *m*/*z* | $m/z=\dfrac{\text{mass of ion}}{\text{charge}}$; fragment = $M^+$ − neutral lost | use whole-number masses (C 12, H 1, O 16, N 14) |
| Carbon count from M+1 | $n_\text{C}\approx\dfrac{I_{M+1}}{I_M}\times\dfrac{100}{1.1}$ | heights as %; ¹³C is 1.10 % |
| Exact mass | $\sum n_im_i$ with ¹H 1.00783, ¹²C 12.00000, ¹⁴N 14.00307, ¹⁶O 15.99491 | u |
| Rate equations | S<sub>N</sub>2: rate $=k[\text{RX}][\text{Nu}^-]$; S<sub>N</sub>1/E1: rate $=k[\text{RX}]$ | rate mol dm⁻³ s⁻¹; *k* dm³ mol⁻¹ s⁻¹ (2nd order) or s⁻¹ (1st order) |
| Arrhenius | $k=Ae^{-E_a/RT}$, $\ln k=\ln A-\dfrac{E_a}{RT}$ | $E_a$ J mol⁻¹ |

> [!list]- Worked examples
> - **Amount:** 480 cm³ H₂ = 0.480/24.0 = 0.020 mol, so 0.010 mol of alkene has 2 C=C
> - **Ideal gas:** 0.0100 mol, 298 K, 100 kPa → $V$ = 2.48 × 10⁻⁴ m³ (248 cm³)
> - **% yield:** 0.100 mol butan-1-ol → 10.96 g C₄H₉Br (0.0800 mol) = 80.0 %
> - **Atom economy:** aspirin from ethanoic anhydride: 180.2/(138.1 + 102.1) = 75.0 %
> - **Empirical → molecular formula:** 83.3 % C, 16.7 % H → 6.94 : 16.7 = 5 : 12; $M_r$ 72 → C₅H₁₂
> - **$A_r$ from isotopes:** C: (12.000 × 98.89 + 13.003 × 1.11)/100 = 12.01
> - **Degree of unsaturation:** C₆H₆ → 4 (ring + 3 C=C); C₁₀H₁₆O → 3
> - **Δ*H* from bond enthalpies:** C₂H₄ + H₂: (612 + 436) − (347 + 2 × 413) = −125 kJ mol⁻¹
> - **Gibbs:** ethene + HBr: −84 − 298(−0.132) = −44.7 kJ mol⁻¹
> - **Δ*G*° and *K*:** $K=7.1\times10^{7}$ at 298 K → −44.8 kJ mol⁻¹
> - ***K*a, p*K*a, pH:** CH₃COOH *K*a 1.7 × 10⁻⁵ → p*K*a 4.77 (DB T6.5: 4.8)
> - **Weak acid pH:** 0.050 M HCOOH (p*K*a 3.75): [H⁺] = 2.98 × 10⁻³, pH 2.53
> - **Henderson–Hasselbalch:** CH₃COOH at pH 7.3: [A⁻]/[HA] = 10^2.54 ≈ 350
> - **Equilibrium constant:** esterification $K_c=\dfrac{[\text{ester}][\text{H}_2\text{O}]}{[\text{acid}][\text{alcohol}]}$
> - **Enantiomeric excess:** 98.7 % *S* + 1.3 % *R* → 97.4 % ee
> - **Specific rotation:** α = +0.66°, 1 dm, 0.020 g cm⁻³ → +33
> - **Stereoisomers:** 2 centres → up to 4
> - ***R*f (TLC):** 3.0 cm / 7.5 cm = 0.40
> - **Beer–Lambert:** β-carotene: 0.37/(138 000 × 1.0) = 2.7 × 10⁻⁶ mol dm⁻³
> - **Photon energy:** λ 217 nm → 5.51 × 10⁵ J mol⁻¹ = 551 kJ mol⁻¹
> - **Wave / wavenumber:** C=O at 1715 cm⁻¹ → 20.5 kJ mol⁻¹; 2.5 μm → 4000 cm⁻¹
> - **Chemical shift:** 1454 Hz at 200 MHz → 7.27 (CHCl₃)
> - **Nominal mass and *m*/*z*:** hexane 86 − 29 = 57
> - **Carbon count from M+1:** benzene: M+1 = 6 × 1.1 ≈ 6.6 % of M
> - **Exact mass:** C₄H₈O 72.0575 vs C₅H₁₂ 72.0939
> - **Rate equations:** S<sub>N</sub>2: doubling [Nu⁻] doubles the rate
> - **Arrhenius:** $E_a$ ≈ 50 kJ mol⁻¹: +10 K near 298 K roughly doubles *k*

## 3. Infrared absorptions

T3.3 intensities: s strong, m medium, w weak, v variable, sh sharp, b broad. The fingerprint region is below 1500 cm⁻¹ (Bk ch12).

| Bond | Where found | DB T3.3 / cm⁻¹ (intensity) | Appearance |
|---|---|---|---|
| O–H | alcohol, phenol (H-bonded) | 3750–3200 (v, b) † | strong, **broad** |
| O–H | alcohol (not H-bonded, dilute) | 3650–3590 (v, sh) | sharp |
| O–H | carboxylic acid | 3300–2500 (w) † | strong, **very broad**, overlaps C–H |
| N–H | amine | 3500–3300 (m) | medium; 1° amine shows two peaks (gen) |
| N–H | amide | 3500–3140 (m) | medium |
| ≡C–H | alkyne | 3300 (s) | strong, sharp |
| =C–H | alkene | 3095–3010 (m) | medium |
| C–H | arene | 3030 (v) | weak |
| C–H | alkane | 2962–2853 (m–s) | medium–strong |
| C–H | aldehyde CHO | 2900–2820 and 2775–2700 (w) | two weak peaks |
| C≡N | nitrile | 2260–2215 (m) | medium, sharp |
| C≡C | alkyne | 2260–2100 (v, m) | medium–weak |
| C=O | acid anhydride | 1850–1800 **and** 1790–1740 (s) | two strong peaks |
| C=O | acyl chloride | 1795 (s); acyl bromide 1810 | strong |
| C=O | ester, saturated | 1750–1735 (s); aryl ester 1730–1717 | strong |
| C=O | aldehyde, saturated | 1740–1720 (s) | strong |
| C=O | ketone | aryl alkyl 1700–1680 (s) | strong |
| C=O | carboxylic acid | 1725–1700 (s); aryl 1700–1680 | strong, with the broad O–H |
| C=O | amide | 1700–1630 (s) | strong |
| C=C | alkene | 1669–1645 (v) | medium (weak if symmetrical) |
| C=C | arene ring | 1600, 1580, 1500, 1450 | medium, several peaks |
| N=O | nitro NO₂ | — | strong |
| C–O | alcohol, ether | — | strong |
| C–O | ester | ethanoates 1250–1230; methanoates 1200–1180; propanoates etc. 1200–1150; benzoates 1310–1250 and 1150–1100 (s) | strong |
| C–N | amine | — | medium |
| C–F / C–Cl / C–Br / C–I | haloalkane | 1400–1000 / 800–600 / 600–500 / ≈500 (s) | strong (fingerprint) |
| C–H bend | substituted arene | 880–700 (v) | strong |

† T3.3 issue notes: the intensities of the three O–H rows were assigned "by chemical sense", and the H-bonded upper limit of 3750 is above the free O–H band. Use the **book** range and appearance for O–H.

**C=O shifts (Eq ch19):** conjugation lowers ν̃ by 25–30 cm⁻¹. A 5-membered ring ketone raises it by about 35 cm⁻¹.

## 4. NMR

### ¹H chemical shifts (δ / ppm from TMS)
The ranges come from Bk T13.3, because the T3.4 shift chart was graphical and its ranges were not recovered. T3.4 does give single reference values, shown in the Check column.

| Proton | Environment | δ / ppm |
|---|---|---|
| Si(CH₃)₄ | TMS reference | 0 |
| R–CH₃ | alkyl, primary | 0.7–1.3 |
| R–CH₂–R | alkyl, secondary | 1.2–1.6 |
| R₃C–H | alkyl, tertiary | 1.4–1.8 |
| C=C–C–H | allylic | 1.6–2.2 |
| O=C–C–H | next to C=O (methyl ketone) | 2.0–2.4 |
| N–CH₃ | *N*-methyl | 2.2–2.6 |
| Ar–CH₃ | benzylic methyl | 2.4–2.7 |
| ≡C–H | alkynyl | 2.5–3.0 |
| H–C–Hal | haloalkane | 2.5–4.0 |
| epoxide ring H |  | 2.5–3.5 |
| R–O–**H** | alcohol | 2.5–5.0 |
| H–C–O | alcohol, ether, ester (O side) | 3.3–4.5 |
| Ar–O–**H** | phenol | 3–8 |
| H–C=C | vinylic | 4.5–6.5 |
| Ar–H | aromatic | 6.5–8.0 |
| R–CHO | aldehyde | 9.7–10.0 |
| R–COO**H** | carboxylic acid | 11.0–12.0 |

**Ring H of C₆H₅–Y (DB T3.4, ortho/meta/para):** –NH₂ 6.5/7.0/6.6 · –OH 6.8/7.1/6.9 · –CH₃ 7.1/7.2/7.1 · –Cl 7.2/7.3/7.3 · –CHO 7.8/7.5/7.6 · –COOH 8.1/7.4/7.5 · –NO₂ 8.2/7.4/7.6. Electron donors shield the ring H (lower δ) and electron acceptors deshield it (higher δ).

**O–H and N–H** protons exchange rapidly, so they usually do not split their neighbours. Shaking the sample with **D₂O** makes the O–H signal disappear (Bk ch17).

### ¹³C chemical shifts (δ / ppm)
Values are read off the bar chart in Bk F13.18 (±2 ppm) and cross-checked against the chapter text. Overall: sp³ C 0–90, sp² C 110–220 (Bk ch13).

| Carbon | δ / ppm |
|---|---|
| C=O aldehyde, ketone | 190–215 |
| C=O acid, ester, amide, acyl chloride, anhydride | 160–185 |
| C=C alkene | 107–149 |
| aromatic C | 110–140 |
| C≡N | 114–131 |
| C≡C | 77–97 |
| C–O (alcohol, ether, ester) | 49–86 |
| C–N | 44–76 |
| C–Hal | 11–76 |
| CH (alkyl) | 36–60 |
| CH₂ (alkyl) | 26–49 |
| CH₃ (alkyl) | 8–26 |

### Splitting, integration and coupling
- **n + 1 rule:** an H with *n* equivalent neighbouring H (on adjacent C) gives *n* + 1 lines. Equivalent H do not split each other, and H more than two carbons apart usually do not couple (Bk ch13).
- **Multiplets (Bk T13.4):** 0 → singlet 1 · 1 → doublet 1:1 · 2 → triplet 1:2:1 · 3 → quartet 1:3:3:1 · 4 → quintet 1:4:6:4:1 · 6 → septet 1:6:15:20:15:6:1 (Pascal's triangle).
- **Two different sets** (*n*, *m*) with different *J*: (*n* + 1)(*m* + 1) lines, e.g. a doublet of doublets (Eq ch13).
- **Coupling constant *J*:** usually 0–18 Hz. Open-chain H–C–C–H is 6–8 Hz (typically 7 Hz). Coupled partners share the same *J*, and *J* does not depend on the spectrometer field (Bk ch13). In the book's examples, *trans* vinylic H–C=C–H is 12–16 Hz. *cis* vinylic is about 6–12 Hz (gen).
- **Integration:** the ratio of peak areas gives the ratio of H atoms. Scale it to the H count from the molecular formula (Eq ch13).

## 5. Mass spectrometry

**Molecular ion M⁺** = the highest *m*/*z* peak (apart from the isotope peaks). The **base peak** is the tallest peak (100 %). **Nitrogen rule:** an odd *M*<sub>r</sub> means an odd number of N atoms (Bk ch12). **M+1** gives the number of carbons (§2).

| Halogens present | Pattern |
|---|---|
| 1 Cl (³⁵Cl 75.8 %, ³⁷Cl 24.2 %) | M : M+2 ≈ **3 : 1** |
| 1 Br (⁷⁹Br 50.7 %, ⁸¹Br 49.3 %) | M : M+2 ≈ **1 : 1** |
| 2 Cl | M : M+2 : M+4 ≈ 9 : 6 : 1 |
| 2 Br | 1 : 2 : 1 |
| 1 Cl + 1 Br | ≈ 3 : 4 : 1 |

| *m*/*z* | Ion | Typical origin |
|---|---|---|
| 15 | CH₃⁺ | methyl group |
| 29 | C₂H₅⁺ or CHO⁺ | ethyl; aldehyde. Base peak of propane |
| 31 | CH₂=OH⁺ | α-cleavage of a primary alcohol RCH₂OH |
| 43 | C₃H₇⁺ or CH₃CO⁺ | propyl; methyl ketone (acylium ion) |
| 45 | COOH⁺ | carboxylic acid |
| 57 | C₄H₉⁺ or C₂H₅CO⁺ | *tert*-butyl (base peak of 2,2-dimethylpropane); hexane |
| 71 | C₅H₁₁⁺ | alkanes (hexane M − 15) |
| 77 | C₆H₅⁺ | phenyl |
| 91 | C₇H₇⁺ | benzyl or tropylium ion, from C₆H₅CH₂– compounds |
| 105 | C₆H₅CO⁺ | benzoyl (phenyl ketones; butyrophenone α-cleavage) |

**Common neutral losses:** M − 15 (CH₃) · M − 17 (OH, gen) · M − 18 (H₂O, from alcohols) · M − 28 (C₂H₄ by McLafferty rearrangement; CO, gen) · M − 29 (C₂H₅ or CHO) · M − 31 (OCH₃, gen) · M − 43 (C₃H₇ or CH₃CO) · M − 45 (OC₂H₅ or COOH, gen). **α-cleavage** breaks the C–C bond next to O, N or C=O. In the **McLafferty rearrangement**, a ketone or aldehyde with a γ-H loses an alkene (Bk ch12).

## 6. UV–visible

Organic UV range: 200–400 nm (598–299 kJ mol⁻¹); visible: 400–800 nm. The absorption is a π → π* (HOMO → LUMO) transition. More conjugation gives a smaller gap and a longer λmax. A compound with about 8 or more conjugated C=C bonds is coloured, and it shows the complementary colour of the light it absorbs (Bk ch14).

| Compound | λmax / nm |
|---|---|
| buta-1,3-diene | 217 |
| 2-methylbuta-1,3-diene | 220 |
| but-3-en-2-one (conjugated enone) | 219 |
| 2,3-dimethylbuta-1,3-diene | 226 |
| 2,5-dimethylhexa-2,4-diene | 240 |
| benzene | 254 (Bk P14-65 quotes 204 for the stronger band) |
| cyclohexa-1,3-diene | 256 |
| hexa-1,3,5-triene | 258 |
| octa-1,3,5,7-tetraene | 290 |
| vitamin A (ε 50 100) | 325 |
| β-carotene (11 conjugated C=C, ε 138 000) | 455 (absorbs blue, looks orange) |

**Woodward–Fieser (simplified form, as given in the book):** $\lambda_\text{max}\approx217+5\times(\text{alkyl groups on the diene})+30\text{ to }40\times(\text{extra conjugated C=C})$ nm. Example: 2,3-dimethylbutadiene 217 + 10 = 227 (observed 226). The book gives no homoannular/heteroannular parent values or other full Woodward–Fieser increments, so they are not listed here (Eq ch14).

## 7. p*K*a ladder (298 K, water)

Smaller p*K*a = stronger acid. An acid is deprotonated by the conjugate base of any acid with a **higher** p*K*a. For bases, use the p*K*a of the conjugate acid: a higher value means a stronger base.

| p*K*a | Acid (the H lost is in bold) | Conjugate base |
|---|---|---|
| 60 | alkane C**H**₄ | CH₃⁻ |
| 44 | alkene H₂C=C**H**₂ | vinyl anion |
| 36 | N**H**₃; (i-Pr)₂N**H** | NH₂⁻; LDA anion |
| 30 | *N*,*N*-dialkylamide α-H | enolate |
| 25 | alkyne HC≡C**H**; ester α-H; nitrile α-H | acetylide; enolates |
| 19 (19.3) | ketone α-H, CH₃COC**H**₃ | enolate |
| 18 | (CH₃)₃CO**H** | *tert*-butoxide |
| 17 | aldehyde α-H | enolate |
| 16 | CH₃CH₂O**H**, CH₃O**H** | alkoxide |
| 15.74 | **H**₂O | HO⁻ |
| 13 | diester CH₂(CO₂R)₂ α-H | enolate |
| 11 | 3-keto ester α-H | enolate |
| 10.8 | C₄H₉N**H**₃⁺ (alkylammonium) | C₄H₉NH₂ |
| 10.3 | **H**CO₃⁻ | CO₃²⁻ |
| 9.9 | C₆H₅O**H** (*K*a 1.28 × 10⁻¹⁰) | phenoxide |
| 9.3 | N**H**₄⁺ (*K*a 5.6 × 10⁻¹⁰) | NH₃ |
| 9.3 | **H**CN (*K*a 4.9 × 10⁻¹⁰) | CN⁻ |
| 9 | 1,3-diketone α-H | enolate |
| 6.4 | H₂O + CO₂ ("carbonic acid") | HCO₃⁻ |
| 5.25 | pyridinium | pyridine |
| 4.9 | CH₃CH₂COO**H** | propanoate |
| 4.8 | CH₃COO**H** (*K*a 1.7 × 10⁻⁵) | ethanoate |
| 4.6 | C₆H₅N**H**₃⁺ | phenylamine |
| 4.2 | C₆H₅COO**H** | benzoate |
| 3.8 | HCOO**H** | methanoate |
| 2.9 | CH₂ClCOO**H** | chloroethanoate |
| 2.1 | H₃PO₄ | H₂PO₄⁻ |
| 1.3 | CHCl₂COO**H** | dichloroethanoate |
| 0.7 | CCl₃COO**H** | trichloroethanoate |
| −1.4 | HNO₃ | NO₃⁻ |
| −7.0 | HCl | Cl⁻ |
| "very large" *K*a | H₂SO₄ → HSO₄⁻ (HSO₄⁻ itself is p*K*a 2.0) | HSO₄⁻ |

Rough guide by class: RCOOH ≈ 5 · phenol ≈ 10 · ROH 16–18 · RNH₃⁺ ≈ 10.6 · ArNH₃⁺ ≈ 4.6 · amide N not basic (Bk ch10, ch17, ch24). **Test:** RCOOH (4–5) fizzes with NaHCO₃ because carbonic acid is 6.4. Phenol (9.9) does not fizz.

## 8. Average bond enthalpies (DB T4.6, 298 K, gas)

*E* in kJ mol⁻¹, length *L* in nm. "avg" is the mean value for organic compounds. Other entries are for the molecule named.

| Bond | *E* | *L* | | Bond | *E* | *L* |
|---|---|---|---|---|---|---|
| C–H (avg) | 413 | 0.108 | | H–H | 435.9 | 0.074 |
| C–H (CH₄) | 435 | 0.109 | | O–H (H₂O) | 464 | 0.096 |
| C–C (avg) | 347 | 0.154 | | N–H (NH₃) | 391 | 0.101 |
| C=C (avg) | 612 | 0.134 | | H–Cl | 432.0 | 0.127 |
| C≡C (avg) | 838 | 0.120 | | H–Br | 366.3 | 0.141 |
| C–O (avg) | 358 | 0.143 | | H–I | 298.3 | 0.161 |
| C=O (aldehydes) | 736 | 0.122 | | Cl–Cl | 243.4 | 0.199 |
| C=O (ketones) | 749 | 0.122 | | Br–Br | 192.9 | 0.228 |
| C=O (CO₂) | 805 | 0.116 | | I–I | 151.2 | 0.267 |
| C–N (avg) | 286 | 0.147 | | O=O | 498.3 | 0.121 |
| C=N (avg) | 615 | 0.130 | | N≡N | 945.4 | 0.110 |
| C≡N (avg) | 887 | 0.116 | | O–O (H₂O₂) | 144 | 0.148 |
| C–F (avg) | 467 | 0.138 | | C–Cl (avg) | 346 | 0.177 |
| C–Br (avg) | 290 | 0.194 | | C–I (avg) | 228 | 0.214 |

Weakest C–X bond is C–I, so iodoalkanes are hydrolysed fastest (see [[Trends]]). Mean bond enthalpies give only approximate Δ*H*, because the real value depends on the molecule.

## 9. Reaction conditions to recall (OCR A-level)

| # | Conversion | Reagent(s) | Conditions | Type |
|---|---|---|---|---|
| 1 | alkane → haloalkane | Cl₂ or Br₂ | UV light | radical substitution |
| 2 | alkene → alkane | H₂ | Ni catalyst, ≈150 °C | addition (hydrogenation) |
| 3 | alkene → alcohol | H₂O(g), steam | H₃PO₄ catalyst, ≈300 °C, 60–70 atm | electrophilic addition (hydration) |
| 4 | alkene → (di)haloalkane | Br₂, or HBr / HCl | room temperature (Br₂ decolourised = test for C=C) | electrophilic addition |
| 5 | haloalkane → alcohol | NaOH(aq) | heat under reflux | nucleophilic substitution (hydrolysis) |
| 6 | haloalkane hydrolysis rates | AgNO₃(aq) + ethanol | water bath ≈50 °C; AgCl white, AgBr cream, AgI yellow | nucleophilic substitution |
| 7 | haloalkane → nitrile (+1 C) | KCN or NaCN | ethanol, heat under reflux | nucleophilic substitution |
| 8 | haloalkane → amine | excess NH₃ | in ethanol, heat (sealed tube) | nucleophilic substitution |
| 9 | 1° alcohol → aldehyde | K₂Cr₂O₇ / dil. H₂SO₄ | heat, **distil** the product off as it forms; orange → green | oxidation |
| 10 | 1° alcohol → carboxylic acid; 2° → ketone | K₂Cr₂O₇ / dil. H₂SO₄ (excess for the acid) | heat under **reflux** (3° alcohols are not oxidised) | oxidation |
| 11 | alcohol → alkene | conc. H₂SO₄ or conc. H₃PO₄ | heat | elimination (dehydration) |
| 12 | alcohol → bromoalkane | NaBr + conc. H₂SO₄ (makes HBr in situ) | heat under reflux | substitution |
| 13 | aldehyde/ketone → alcohol | NaBH₄ | aqueous or methanol solution, room temperature, then acidify | nucleophilic addition (reduction) |
| 14 | aldehyde/ketone → hydroxynitrile (+1 C) | NaCN(aq) + H₂SO₄(aq) (HCN in situ) | room temperature | nucleophilic addition |
| 15 | carboxylic acid + alcohol → ester | conc. H₂SO₄ catalyst | heat under reflux (reversible) | esterification |
| 16 | ester → acid + alcohol, or carboxylate | dil. HCl/H₂SO₄, **or** NaOH(aq) | heat under reflux (acid: reversible; alkali: goes to completion) | hydrolysis |
| 17 | nitrile → carboxylic acid / amine | dil. HCl(aq) / H₂ + Ni (or LiAlH₄) | reflux / heat with catalyst | hydrolysis / reduction |
| 18 | benzene → nitrobenzene | conc. HNO₃ + conc. H₂SO₄ (makes NO₂⁺) | ≤ 50–55 °C (avoids dinitration) | electrophilic substitution |
| 19 | benzene → halo-, alkyl- or acylbenzene | Br₂ / Cl₂ or RCl or RCOCl + halogen carrier (FeBr₃, AlCl₃) | room temperature, anhydrous. Phenol + Br₂(aq) needs **no** carrier → 2,4,6-tribromophenol (white precipitate) | electrophilic substitution |
| 20 | nitrobenzene → phenylamine | Sn + conc. HCl, then NaOH(aq) | heat under reflux | reduction |

Also: acyl chloride + alcohol / phenol / NH₃ / amine reacts at **room temperature** (ester or amide, + HCl), while acid anhydrides need warming (Eq ch21). Tests: 2,4-DNP gives an orange precipitate with C=O. Tollens' reagent (warm) gives a silver mirror with aldehydes only. Conditions are cross-checked with [[Reagents]].

> [!pagefoot]
> [[Look Up|← Back to Look Up]] [[00 Home|⌂ Home]]
