---
cssclasses: ["oc-wide", "oc-tool", "oc-site"]
tags: ["oc/study-tools"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [null, "Trends"]]})
```

> [!subnav]
> [[Look Up|Overview]] [[Spec Checklist|Spec]] [[Molecule Index|Molecules]] [[Formula and Data Sheet|Data Sheet]] [[Data Book Home|Data Book]] [[Reagents|Reagents]] [[Reaction Map|Reaction Map]] [[Named Reactions|Named]] **Trends**

# Explain-Why Trends

> [!lede]
> 15 trends that "explain why" questions keep coming back to, each with an order, real data, the exam wording and a marked question

> [!about]- How this page works
> Acidity, basicity, carbocation stability, SN1 vs SN2, boiling points, solubility, bond strength, reactivity of carbonyls and acyl compounds, and more.

Most "Explain why…" questions in organic chemistry come down to a small set of ideas. Is a charge or lone pair **delocalised** or localised? Do the substituents **donate or withdraw** electrons (inductive effect, resonance)? How **crowded** is the reacting carbon? How **strong** is the bond that has to break? Which **intermolecular forces** act? Each section below states the trend as an order, backs it with real numbers, gives the explanation in exam-ready wording, and ends with an exam question and a collapsed OCR-style mark scheme.

> [!why] How to use the data
> - **Data Book** values are from the Nuffield Data Book table named (T6.5 acid and base constants, T4.6 bond energies, T4.7 bond lengths, T5.5 physical and thermochemical data of organic compounds). **Book** values are from OpenStax *Organic Chemistry* (McMurry), with the chapter or table given.
> - **pKa**: smaller pKa = **stronger** acid. Each pKa unit is a factor of 10 in *K*a.
> - **Base strength** is given as the pKa of the **conjugate acid** (for example, the pKa of RNH₃⁺). A **larger** pKa of the conjugate acid = a **stronger** base.
> - A stability argument must always say **what** is stabilised (usually the **anion**, **cation** or **transition state**) and **how** (charge spread out by delocalisation, or by an inductive effect).

## Acidity: carboxylic acids, phenols, alcohols and water

**Order (most → least acidic):** `CH₃COOH > C₆H₅OH > H₂O > CH₃CH₂OH`

> [!data] pKa values (298 K)
> | Acid | pKa | Source |
> |---|---|---|
> | Ethanoic acid, CH₃COOH | 4.8 (*K*a 1.7 × 10⁻⁵) | Data Book T6.5 (book: 4.76) |
> | Benzoic acid, C₆H₅COOH | 4.2 | Data Book T6.5 (book: 4.19) |
> | Carbonic acid, H₂O + CO₂ | 6.4 | Data Book T6.5 |
> | Phenol, C₆H₅OH | 9.9 (*K*a 1.28 × 10⁻¹⁰) | Data Book T6.5 (book: 9.89) |
> | Water, H₂O | 15.74 | book, Table 2.3 / 17.1 |
> | Ethanol, CH₃CH₂OH | 16 | book, Table 2.3 / 17.1 |
> | 2-Methylpropan-2-ol, (CH₃)₃COH | 18 | book, Table 17.1 |
>
> T6.5 lists water as pKa 14.0. That is just *K*w (1.0 × 10⁻¹⁴), because it counts [H₂O] as constant. The book's 15.74 divides *K*w by [H₂O] = 55.4 mol dm⁻³, which is the fair way to compare water with other acids dissolved in water. Either way, water is far weaker than phenol and slightly stronger than ethanol.

**Explanation.** Acid strength depends on how **stable the conjugate base (anion)** is. The more the negative charge is spread out, the more stable the anion, so the position of equilibrium HA ⇌ H⁺ + A⁻ lies further to the right.
- **Carboxylate ion (RCOO⁻):** the negative charge is **delocalised over two oxygen atoms** (two equivalent resonance forms; both C–O bonds the same length). This is the most stable anion, so carboxylic acids are the strongest acids here.
- **Phenoxide ion (C₆H₅O⁻):** a lone pair on O overlaps with the ring's π system, so the negative charge is **delocalised into the benzene ring** (onto the 2-, 4- and 6-carbons). The charge is spread less effectively than in a carboxylate, because carbon is less electronegative than oxygen.
- **Hydroxide (HO⁻) and ethoxide (CH₃CH₂O⁻):** the charge is **localised on one oxygen**. In ethoxide the ethyl group **donates electron density** (positive inductive effect), which concentrates the charge even more. Ethoxide is also less well solvated, so ethanol is slightly weaker than water.

![[mol-585b0c4a93.svg|220]]
*ethanoate: charge delocalised over two O atoms*

![[mol-c41e7b8c96.svg|229]]
*phenoxide: charge delocalised into the ring*

![[mol-7fc0bb620d.svg|220]]
*ethoxide: charge localised on one O*

**Practical link.** Carboxylic acids (pKa ≈ 4–5) are stronger acids than carbonic acid (pKa 6.4), so they **fizz with NaHCO₃**. Phenol (pKa 9.9) is weaker than carbonic acid, so it **does not fizz**. It does react with NaOH, because water (pKa 15.74) is a weaker acid than phenol. This is the basis of the NaHCO₃ test for –COOH and of separating phenols from carboxylic acids ([[17 Simple Notes]], [[20 Simple Notes]], [[02 Simple Notes]]).

> [!mistake] Acidity mistakes
> - Explaining acidity by "how easily the O–H bond breaks" alone. The marks are for the **stability of the anion** (delocalisation of the negative charge).
> - Saying the phenoxide charge is delocalised "over the ring" without saying **how**: the oxygen **lone pair (p orbital) overlaps with the π system**.
> - Saying phenol reacts with sodium carbonate/hydrogencarbonate. It does not (it is weaker than carbonic acid).
> - Treating "strong" and "concentrated" as the same thing. A strong acid dissociates completely. Carboxylic acids are **weak** acids, but they are much stronger than phenol.

**Exam question.** Ethanoic acid reacts with aqueous sodium hydrogencarbonate, but phenol does not. Phenol reacts with aqueous sodium hydroxide, but ethanol reacts only to a very small extent. Explain the relative acid strengths of ethanoic acid, phenol and ethanol. [4]

> [!worked]- Model answer
> - Order: ethanoic acid > phenol > ethanol (ORA) ✓
> - Ethanoate ion: the negative charge is **delocalised over two (electronegative) oxygen atoms / the COO⁻ group** ✓
> - Phenoxide ion: an oxygen **lone pair (p orbital) overlaps with the π ring**, so the negative charge is **delocalised into the ring**, but less effectively than in ethanoate ✓
> - Ethoxide ion: the charge is **localised on O**, and the ethyl group **donates electrons** (+I), so it is the least stable anion and ethanol is the weakest acid ✓
>
> **Guidance:** The marks are for the stability of the **anions / conjugate bases**. ALLOW "more stable conjugate base, so the equilibrium lies further to the right". DO NOT ALLOW "phenol is more acidic because of the benzene ring" without delocalisation of the charge. IGNORE pKa values unless used incorrectly.

## Substituent effects on acid strength

**Order (chloroethanoic acids, strongest → weakest):** `CCl₃COOH > CHCl₂COOH > CH₂ClCOOH > CH₃COOH`
**Order (phenols):** `4-nitrophenol > 4-chlorophenol > phenol > 4-methylphenol`
**Order (4-substituted benzoic acids):** `4-NO₂ > 4-Cl > H > 4-CH₃ > 4-OCH₃`

> [!data] Substituent effects (pKa at 298 K)
> | Series | Compound | pKa | Source |
> |---|---|---|---|
> | Chloroethanoic acids | CH₃COOH | 4.8 | Data Book T6.5 |
> | | CH₂ClCOOH | 2.9 | Data Book T6.5 |
> | | CHCl₂COOH | 1.3 | Data Book T6.5 |
> | | CCl₃COOH | 0.7 | Data Book T6.5 |
> | | CF₃COOH | 0.23 | book, Table 20.3 |
> | Distance from COOH | butanoic acid | 4.8 | Data Book T6.5 |
> | | 2-chlorobutanoic acid | 2.86 | book, Section 20.4 |
> | | 3-chlorobutanoic acid | 4.05 | book, Section 20.4 |
> | | 4-chlorobutanoic acid | 4.52 | book, Section 20.4 |
> | Alkyl groups | HCOOH / CH₃COOH / CH₃CH₂COOH | 3.8 / 4.8 / 4.9 | Data Book T6.5 |
> | Phenols | 4-methylphenol | 10.17 | book, Table 17.1 |
> | | phenol | 9.89 | book, Table 17.1 (Data Book T6.5: 9.9) |
> | | 4-chlorophenol | 9.38 | book, Table 17.1 |
> | | 4-nitrophenol | 7.15 | book, Table 17.1 |
> | 4-Substituted benzoic acids, Y–C₆H₄–COOH | Y = NO₂ / CN / CHO | 3.41 / 3.55 / 3.75 | book, Table 20.4 |
> | | Y = Br / Cl | 3.96 / 4.0 | book, Table 20.4 |
> | | Y = H | 4.19 | book, Table 20.4 (Data Book T6.5: 4.2) |
> | | Y = CH₃ / OCH₃ / OH | 4.34 / 4.46 / 4.48 | book, Table 20.4 |

**Explanation.**
- **Electron-withdrawing groups** (Cl, F, NO₂, CN, C=O) pull electron density away from the –COO⁻ or –O⁻ group. This **spreads out (disperses) the negative charge** and **stabilises the anion**, so the acid is **stronger** (lower pKa).
- **More** withdrawing groups give a bigger effect: each extra Cl lowers the pKa of ethanoic acid (4.8 → 2.9 → 1.3 → 0.7). F is more electronegative than Cl, so CF₃COOH (0.23) is stronger than CCl₃COOH (0.7).
- The inductive effect works **through σ bonds** and **falls off quickly with distance**. A Cl on C2 of butanoic acid lowers the pKa by about 2 units, but a Cl on C4 has almost no effect (4.52 against 4.8).
- **Electron-donating groups** (alkyl, –OCH₃, –OH or –NH₂ on a ring) **push electron density towards** the negative charge, **destabilise the anion**, and make the acid **weaker**. So propanoic acid (4.9) is slightly weaker than ethanoic acid (4.8), which is weaker than methanoic acid (3.8).
- **4-Nitrophenol** is especially acidic because the nitro group withdraws electrons by **resonance** as well as inductively. The phenoxide charge can be **delocalised onto the oxygen atoms of the NO₂ group** when it is at the 2- or 4-position. A 3-nitro group can only withdraw inductively, so it has a smaller effect (no value for 3-nitrophenol is given in the Data Book or the book).

![[mol-313078728d.svg|229]]
*trichloroethanoic acid: three electron-withdrawing Cl atoms*

![[mol-1759707c79.svg|220]]
*4-nitrophenoxide: a resonance form with the charge on the nitro-group oxygens*

> [!mistake] Substituent mistakes
> - Saying Cl "makes the O–H bond weaker" as the whole explanation. Talk about the **anion**: Cl withdraws electron density, so the **negative charge is spread out / the carboxylate ion is stabilised**.
> - Saying electron-withdrawing groups make the acid "more stable". It is the **conjugate base** that is stabilised.
> - Forgetting **distance**: a substituent further from the COOH has a much smaller effect.
> - Thinking methyl groups make acids stronger. Alkyl groups **donate** electrons, so they make acids slightly **weaker**.

**Exam question.** The pKa values of ethanoic acid and chloroethanoic acid are 4.8 and 2.9 (Data Book T6.5).
(a) Explain why chloroethanoic acid is the stronger acid. [2]
(b) Predict, with a reason, whether 3-chlorobutanoic acid is a stronger or weaker acid than 2-chlorobutanoic acid. [1]

> [!worked]- Model answer
> (a)
> - Cl is **electronegative** and **withdraws electron density** (negative inductive effect) ✓
> - so the negative charge on the **carboxylate ion is spread out / delocalised more**, which stabilises the anion and moves the equilibrium to the right ✓
>
> (b)
> - **Weaker**: the Cl is **further from the COOH group**, so its electron-withdrawing effect on the carboxylate is smaller ✓ (book: 4.05 against 2.86)
>
> **Guidance (a):** ALLOW "conjugate base more stable". DO NOT ALLOW "chlorine is more acidic" or "chlorine is a strong acid".

## Basicity of amines (and amides, pyridine, pyrrole)

**Order (strongest → weakest base):** `CH₃CH₂NH₂ > NH₃ > pyridine > C₆H₅NH₂ > pyrrole ≈ CH₃CONH₂ (essentially non-basic)`

> [!data] pKa of the conjugate acid (ammonium ion) at 298 K: larger = stronger base
> | Base | Conjugate acid | pKa | Source |
> |---|---|---|---|
> | Diethylamine, (CH₃CH₂)₂NH | (CH₃CH₂)₂NH₂⁺ | 10.98 | book, Table 24.1 |
> | Butylamine, C₄H₉NH₂ | C₄H₉NH₃⁺ | 10.8 | Data Book T6.5 |
> | Ethylamine, CH₃CH₂NH₂ | CH₃CH₂NH₃⁺ | 10.75 | book, Table 24.1 |
> | Triethylamine, (CH₃CH₂)₃N | (CH₃CH₂)₃NH⁺ | 10.76 | book, Table 24.1 |
> | Methylamine, CH₃NH₂ | CH₃NH₃⁺ | 10.64 | book, Table 24.1 |
> | Ammonia, NH₃ | NH₄⁺ | 9.3 (book 9.26); p*K*b(NH₃) = 4.8 | Data Book T6.5 |
> | Pyridine | C₅H₅NH⁺ | 5.25 | book, Table 24.1 |
> | Phenylamine (aniline), C₆H₅NH₂ | C₆H₅NH₃⁺ | 4.6 (book 4.63) | Data Book T6.5 |
> | Pyrrole | protonated pyrrole | 0.4 | book, Table 24.1 |
> | Ethanamide, CH₃CONH₂ | – | "non-basic": not protonated by aqueous acid | book, Section 24.3 |

**Explanation.** Basicity depends on how **available the nitrogen lone pair** is to accept a proton (H⁺).
- **Aliphatic amines > ammonia:** alkyl groups are **electron-donating** (positive inductive effect). They **increase the electron density on N**, so the lone pair is more available. The alkylammonium ion is also stabilised by the alkyl groups.
- **Phenylamine < ammonia:** the N lone pair **overlaps with the π system** of the benzene ring and is **delocalised into the ring**, so it is less available to accept H⁺. Protonation would lose this delocalisation. Electron-withdrawing ring substituents lower the basicity further: 4-nitrophenylamine has pKa 1.00 against 4.63 for phenylamine (book, Table 24.2).
- **Amides are not basic:** the N lone pair is **delocalised onto the C=O oxygen** (amide resonance), so it is not available. Amides are **neutral**.
- **Pyridine (5.25):** the lone pair is **not** part of the aromatic sextet, so pyridine is a base. It is weaker than alkylamines because the lone pair is in an **sp² orbital (33% s character)**, which holds it closer to the nucleus than the sp³ orbital (25% s) of an alkylamine (book, Section 24.9).
- **Pyrrole (0.4):** the N lone pair **is part of the aromatic 6π system**. Protonating N would **destroy the aromaticity**, so pyrrole is essentially non-basic.
- **Stretch:** in water, 2° and 3° amines are not always stronger than 1° amines (triethylamine 10.76 ≈ ethylamine 10.75). Bulkier ammonium ions with fewer N–H bonds are **less well solvated** (hydrogen bonded) by water, which cancels out the extra inductive effect.

![[mol-6b0f791ea2.svg|220]]
*ethylamine*

![[mol-1b44cfc12a.svg|229]]
*phenylamine: lone pair delocalised into the ring*

![[mol-1de6d93dd2.svg|220]]
*ethanamide: lone pair delocalised onto C=O*

![[mol-7ab0211c07.svg|220]]
*pyridine: sp² lone pair outside the π system*

![[mol-84864b89f6.svg|220]]
*pyrrole: lone pair inside the aromatic sextet*

> [!mistake] Basicity mistakes
> - Saying phenylamine is weaker "because benzene is electron-withdrawing". The key is that the **lone pair is delocalised into the ring's π system**.
> - Writing about "the amine donating its electrons" without saying **lone pair on nitrogen** and **accepting a proton (H⁺)**.
> - Mixing up the scales: a **larger** pKa of the **conjugate acid** means a **stronger** base. Do not read it as a weaker one.
> - Calling amides basic because they contain NH₂. Amides are neutral.

**Exam question.** Explain the relative base strengths of ethylamine, ammonia and phenylamine. [4]

> [!worked]- Model answer
> - Order: ethylamine > ammonia > phenylamine ✓
> - Base strength depends on the **availability of the lone pair on N** to accept a **proton** ✓
> - Ethylamine: the ethyl group is **electron-donating** / has a positive inductive effect, so there is **more electron density on N** ✓
> - Phenylamine: the N **lone pair is delocalised into the benzene ring** / overlaps with the π system, so it is **less available** ✓
>
> **Guidance:** ALLOW "pushes electrons onto N" for electron-donating. DO NOT ALLOW "phenylamine is a weaker base because it is aromatic" without the lone pair idea. ALLOW ORA throughout.

## Reactivity of acyl derivatives

**Order (most → least reactive towards nucleophiles):** `CH₃COCl > (CH₃CO)₂O > CH₃COOCH₃ > CH₃CONH₂`

> [!data] Evidence
> | Derivative | Reaction with water | Leaving group; pKa of its conjugate acid (book, Table 2.3 / 17.1) | C=O stretch / cm⁻¹ (book, Table 21.3) |
> |---|---|---|---|
> | Ethanoyl chloride | **violent** at room temperature, steamy HCl fumes | Cl⁻; HCl −7.0 | 1810 |
> | Ethanoic anhydride | slow at room temperature, faster when warm | CH₃COO⁻; CH₃COOH 4.76 | 1820 and 1760 |
> | Methyl ethanoate | needs heating under reflux with acid or alkali | CH₃O⁻; CH₃OH 15.54 | 1735 (ethyl ethanoate) |
> | Ethanamide | needs prolonged heating with acid or alkali | NH₂⁻; NH₃ ≈ 36 (book, Problem 2-15) | 1690 |

**Explanation.** All four react by **nucleophilic addition–elimination**. The addition step is usually rate-limiting (book, Section 21.2).
- **How δ+ the carbonyl carbon is:** Cl is electronegative and **withdraws** electron density inductively. Its lone pairs (in 3p orbitals) overlap poorly with the C=O π system, so it donates very little back. The carbonyl carbon of an acyl chloride is therefore the most electron-poor. In esters, and even more in amides, a lone pair on O or N is **delocalised onto the C=O**, which **reduces the δ+** on carbon and stabilises the derivative. N is less electronegative than O, so it donates its lone pair more readily, and amides are the least reactive.
- **Leaving-group ability:** the best leaving groups are **weak bases** (the conjugate bases of strong acids). Cl⁻ (HCl, pKa −7) leaves easily. CH₃COO⁻ is a reasonable leaving group. CH₃O⁻ and especially NH₂⁻ are strong bases and poor leaving groups.
- **IR supports this:** the electron-withdrawing Cl raises the C=O stretching frequency (1810 cm⁻¹). Delocalisation of the N lone pair in amides lengthens and weakens the C=O, lowering it to 1690 cm⁻¹ (book, Section 21.10).
- **Consequence:** a more reactive derivative can be converted into a less reactive one, but not the other way round (book, Figure 21.3). This is why acyl chlorides and anhydrides are used to make esters (including aspirin) and amides ([[21 Simple Notes]]).

![[mol-92d6747171.svg|220]]
*ethanoyl chloride*

![[mol-daf7df049d.svg|265]]
*ethanoic anhydride*

![[mol-9633f9b679.svg|229]]
*methyl ethanoate*

![[mol-1de6d93dd2.svg|220]]
*ethanamide*

> [!mistake] Acyl-derivative mistakes
> - Saying acyl chlorides react fast because "the C–Cl bond is weak" and stopping there. Give the **δ+ carbonyl carbon** (electron withdrawal by Cl, no resonance donation) **and** the **good leaving group** (Cl⁻ is a weak base).
> - Calling the mechanism "nucleophilic substitution" or "nucleophilic addition" alone. OCR wants **nucleophilic addition–elimination**.
> - Thinking esters react with water at room temperature. They need heating under reflux with an acid or alkali catalyst.

**Exam question.** Ethanoyl chloride reacts vigorously with water at room temperature. Ethanamide must be boiled with aqueous acid for a long time to hydrolyse it. Explain this difference in reactivity. [3]

> [!worked]- Model answer
> - In ethanoyl chloride, the **electronegative Cl withdraws electron density**, so the carbonyl carbon is **more δ+ / more electrophilic** ✓
> - In ethanamide, the **N lone pair is delocalised onto the C=O** group, so the carbonyl carbon is **less δ+** and the amide is stabilised ✓
> - **Cl⁻ is a good leaving group** (a weak base, the conjugate base of the strong acid HCl), whereas NH₂⁻ (or NH₃) is a poor leaving group ✓
>
> **Guidance:** ALLOW "nucleophile (water) attracted more strongly to C" for mark 1. DO NOT ALLOW "C–Cl bond is weaker than C–N" as the only point.

## Carbocation and radical stability

**Order (carbocations):** `3° > 2° ≈ allylic ≈ benzylic > 1° > CH₃⁺`
**Order (radicals):** `allylic > 3° > 2° > 1° > CH₃· > vinylic`

> [!data] Evidence
> | Species | Measure | Value | Source |
> |---|---|---|---|
> | Carbocations, from R–Cl → R⁺ + Cl⁻ (gas phase) | heterolysis enthalpy: CH₃Cl ≈ 950, CH₃CH₂Cl ≈ 810, (CH₃)₂CHCl ≈ 730, (CH₃)₃CCl ≈ 660 kJ mol⁻¹ | lower = easier to form = more stable cation | book, Figure 7.11 (values read from the bar chart) |
> | Radicals, from R–H → R· + H· | C–H bond dissociation energy: CH₄ 439.3; 1° 421; 2° 410; 3° 400; allylic ≈ 370; vinylic 465 kJ mol⁻¹ | weaker C–H bond = more stable radical | book, Sections 6.8, 10.2, 10.3 |
> | Allylic and benzylic C–Cl | CH₃CH₂–Cl 338; CH₂=CHCH₂–Cl 289; C₆H₅CH₂–Cl 293 kJ mol⁻¹ | | book, Section 11.5 |

**Explanation.**
- **Inductive effect:** alkyl groups are **electron-donating**. Each alkyl group pushes electron density towards the positive (or electron-deficient) carbon, **spreading out the charge**. A tertiary carbocation has three alkyl groups, a methyl cation has none.
- **Hyperconjugation (first-year):** C–H σ bonds on neighbouring carbons overlap with the **empty p orbital** of the cation (or the half-filled p orbital of the radical), which delocalises the charge. More alkyl groups give more C–H bonds that can do this.
- **Resonance (allylic, benzylic):** the positive charge or unpaired electron is **delocalised over the π system**. A primary allylic or benzylic cation is about as stable as a secondary alkyl cation (book, Section 11.5).
- **Consequences:** Markovnikov's rule (the H adds to the carbon that already has more H, so the more stable carbocation forms; [[07 Simple Notes]]), SN1 reactivity ([[11 Simple Notes]]), and the selectivity of radical halogenation and NBS allylic bromination ([[10 Simple Notes]]).

![[mol-327891a952.svg|220]]
*2-methylpropan-2-yl (tert-butyl) cation, tertiary*

![[mol-e5851f72a4.svg|229]]
*benzyl cation: charge delocalised into the ring*

> [!mistake] Stability mistakes
> - Saying alkyl groups "donate a pair of electrons" to the carbocation. They **donate electron density** (inductive effect). They do not form a new bond.
> - Applying Markovnikov's rule without explaining it. The marks are for the **more stable (secondary or tertiary) carbocation intermediate**, formed via a lower-energy transition state.
> - Writing that tertiary carbocations are "less reactive so more stable". Stability is about the **energy of the ion**, not its reactions.

**Exam question.** Propene reacts with hydrogen bromide to give mainly 2-bromopropane. Explain why. [3]

> [!worked]- Model answer
> - The reaction goes via a **carbocation intermediate**. H⁺ adds to C1 to give a **secondary** carbocation, or to C2 to give a **primary** carbocation ✓
> - The **secondary carbocation is more stable** because it has **two electron-donating alkyl (methyl) groups** (inductive effect) spreading out the positive charge ✓
> - The more stable carbocation forms faster / is formed more often, and Br⁻ attacks it, giving **2-bromopropane** ✓
>
> **Guidance:** ALLOW a correct drawing of CH₃C⁺HCH₃ against CH₃CH₂CH₂⁺. ALLOW "hyperconjugation". DO NOT ALLOW "Markovnikov's rule" alone for any mark.

## SN1 against SN2: rates by substrate

**Order for SN2:** `CH₃X > 1° > 2° >> 3°` (no reaction for 3°)
**Order for SN1:** `3° >> 2° > 1° > CH₃X`

> [!data] Relative rates (book, Sections 11.3 and 11.4)
> | Substrate | SN2 (R–Br + Cl⁻) | SN1 (R–Br + H₂O) |
> |---|---|---|
> | Methyl, CH₃Br | 2 000 000 | < 1 |
> | Primary, CH₃CH₂Br | 40 000 | 1 |
> | Secondary, (CH₃)₂CHBr | 500 | 12 |
> | Neopentyl, (CH₃)₃CCH₂Br | 1 | – |
> | Tertiary, (CH₃)₃CBr | < 1 | 1 200 000 |

**Explanation.**
- **SN2** is **one step**. The nucleophile attacks the carbon **from the side opposite the leaving group** (back-side attack) as the C–X bond breaks. Rate = *k*[RX][Nu⁻]. Bulky alkyl groups around the carbon cause **steric hindrance**: they block the nucleophile's approach and raise the energy of the crowded five-groups transition state. So methyl and primary substrates react fastest and tertiary ones not at all. Even branching **one carbon away** (neopentyl) slows SN2 a lot.
- **SN1** is **two steps**. The rate-determining step is the **loss of X⁻ to form a carbocation**, so rate = *k*[RX]. The rate depends on **carbocation stability**: tertiary carbocations are stabilised by three electron-donating alkyl groups, so tertiary halides react fastest. The flat carbocation can be attacked from either face, so a chiral substrate gives a **racemic** product. SN2 gives **inversion** of configuration.
- **Other factors** (stretch): SN1 is favoured by polar protic solvents (they solvate the ions) and by weak, neutral nucleophiles. SN2 is favoured by strong, negatively charged nucleophiles and polar aprotic solvents ([[11 Simple Notes]]).

![[mol-42c2e24676.svg|220]]
*bromomethane: unhindered, fastest SN2*

![[mol-f95951c0e5.svg|220]]
*2-bromo-2-methylpropane: fastest SN1, no SN2*

> [!mistake] SN1/SN2 mistakes
> - Saying tertiary halides react by SN1 "because they are more stable". It is the **carbocation intermediate** that is more stable.
> - Mixing up the **rate equations**: SN1 is first order overall (only [RX]); SN2 is first order in each of RX and Nu⁻.
> - Saying SN2 gives a racemic mixture. SN2 gives **inversion**; SN1 gives (mostly) **racemisation**.
> - Forgetting that **primary** carbocations are so unstable that primary halides practically never react by SN1.

**Exam question.** 1-Bromobutane and 2-bromo-2-methylpropane are both hydrolysed by aqueous hydroxide ions. The rate of hydrolysis of 2-bromo-2-methylpropane does not depend on [OH⁻]. Explain these observations in terms of the mechanisms. [5]

> [!worked]- Model answer
> - 1-Bromobutane reacts by **SN2**: rate = *k*[RBr][OH⁻], one step ✓
> - OH⁻ attacks the δ+ carbon from the **opposite side to Br**; little steric hindrance because the carbon is **primary** ✓
> - 2-Bromo-2-methylpropane reacts by **SN1**: the **rate-determining step is C–Br heterolysis to form a carbocation**, so OH⁻ is not involved in it and rate = *k*[RBr] ✓
> - the **tertiary carbocation is stabilised** by three electron-donating methyl groups ✓
> - SN2 is not possible for the tertiary halide because the three methyl groups **sterically hinder** back-side attack ✓
>
> **Guidance:** ALLOW a correct mechanism diagram for marks 2 and 3. ALLOW "inductive effect" or "hyperconjugation" for mark 4.

## Leaving-group ability

**Order (best → worst leaving group):** `TsO⁻ > I⁻ > Br⁻ > Cl⁻ >> F⁻ >> HO⁻, RO⁻, H₂N⁻`

> [!data] Evidence
> | Leaving group | Relative SN2 rate (book, Section 11.3) | Conjugate acid pKa | C–X bond enthalpy / kJ mol⁻¹ (Data Book T4.6, average) |
> |---|---|---|---|
> | TsO⁻ (tosylate) | 60 000 | – | – |
> | I⁻ | 30 000 | (HI: very strong acid; no value in either source) | C–I 228 |
> | Br⁻ | 10 000 | (HBr: very strong acid; no value in either source) | C–Br 290 |
> | Cl⁻ | 200 | HCl −7.0 (book, Table 2.3) | C–Cl 346 |
> | F⁻ | 1 | HF 3.3 (Data Book T6.5) | C–F 467 |
> | HO⁻, RO⁻, H₂N⁻ | << 1 | H₂O 15.74 (book); CH₃CH₂OH 16 (book); NH₃ ≈ 36 (book) | C–O 358 |

**Explanation.**
- A good leaving group is **stable on its own after it leaves**, which means it is a **weak base**: the conjugate base of a strong acid. In the transition state the leaving group carries a partial negative charge, and a weak base stabilises that charge best (book, Section 11.3).
- Down the halogens, the ions get **larger**, so the charge is **spread over a bigger volume** (more stable, weaker bases), and the **C–X bond gets weaker** (C–F 467 → C–I 228 kJ mol⁻¹). Both effects make I⁻ the best halide leaving group.
- HO⁻, RO⁻ and H₂N⁻ are strong bases, so **alcohols, ethers and amines do not undergo substitution** directly. Alcohols must first be **protonated** (with HBr or H₂SO₄): the leaving group then becomes **H₂O**, a weak base and a good leaving group. Alternatively the OH can be converted with PBr₃, SOCl₂ or TsCl ([[11 Simple Notes]], [[17 Simple Notes]]).

![[mol-bc5e75749d.svg|220]]
*protonated ethanol: H₂O is now the leaving group*

> [!mistake] Leaving-group mistakes
> - Saying "OH⁻ is a good leaving group". It is a **poor** one. Water (from –OH₂⁺) is good.
> - Explaining leaving-group ability only by **polarity**. The C–F bond is the most polar, yet F⁻ is the worst halide leaving group, because the C–F bond is the **strongest** and F⁻ is the strongest base of the halides.
> - Confusing a leaving group with a nucleophile: I⁻ is both a good nucleophile **and** a good leaving group.

**Exam question.** Ethanol does not react with sodium bromide solution, but it does react with a mixture of sodium bromide and concentrated sulfuric acid to form bromoethane. Explain why. [3]

> [!worked]- Model answer
> - HO⁻ is a **strong base** and therefore a **poor leaving group**, so Br⁻ cannot displace it ✓
> - The acid **protonates the –OH group** (forming CH₃CH₂OH₂⁺) ✓
> - the leaving group is now **H₂O**, a weak base / stable neutral molecule, so Br⁻ can attack the δ+ carbon and displace it (SN2) ✓
>
> **Guidance:** ALLOW "H₂SO₄ + NaBr form HBr, which protonates the alcohol". DO NOT ALLOW "the C–O bond is too strong" as the only explanation.

## Nucleophilicity against basicity

**Key idea:** **basicity** is a **thermodynamic** property: how strongly a lone pair holds H⁺ at equilibrium (measured by pKa). **Nucleophilicity** is a **kinetic** property: how fast a lone pair attacks an electron-deficient carbon (measured by rate).

**Order (nucleophilicity towards CH₃Br in a protic solvent):** `HS⁻ ≈ CN⁻ > I⁻ > CH₃O⁻ > HO⁻ > Cl⁻ > NH₃ > CH₃COO⁻ > H₂O`

> [!data] Relative SN2 rates with bromomethane (book, Table 11.1) and basicity (pKa of the conjugate acid)
> | Nucleophile | Relative rate | Conjugate acid pKa |
> |---|---|---|
> | H₂O | 1 | – |
> | CH₃COO⁻ | 500 | 4.76 (book) / 4.8 (Data Book T6.5) |
> | NH₃ | 700 | NH₄⁺ 9.3 (Data Book T6.5) |
> | Cl⁻ | 1 000 | HCl −7.0 (book) |
> | HO⁻ | 10 000 | H₂O 15.74 (book) |
> | CH₃O⁻ | 25 000 | CH₃OH 15.54 (book) |
> | I⁻ | 100 000 | HI: very strong acid |
> | CN⁻ | 125 000 | HCN 9.3 (Data Book T6.5; book 9.31) |
> | HS⁻ | 125 000 | H₂S 7.1 (Data Book T6.5) |

**Explanation.**
- **Same attacking atom → nucleophilicity follows basicity.** HO⁻ > CH₃COO⁻ > H₂O both as bases and as nucleophiles. A **negative charge** makes a better nucleophile than the neutral form (HO⁻ is 10 000 times faster than H₂O).
- **Down a group, nucleophilicity increases** (in protic solvents like water and ethanol) even though basicity falls: I⁻ > Br⁻ > Cl⁻ and HS⁻ > HO⁻. Larger atoms hold their outer electrons **further from the nucleus**, so they are more **polarisable** and form a bond to carbon more easily. Small ions such as F⁻ and HO⁻ are also **strongly solvated** (hydrogen bonded) by protic solvents, which holds them back. In polar aprotic solvents this order can change (book, Section 11.3).
- **Not the same thing:** I⁻ is a very weak base (HI is a very strong acid) but a very good nucleophile. CN⁻ is a much weaker base than HO⁻ (HCN pKa 9.3 against H₂O 15.74) but reacts 12.5 times faster with CH₃Br.
- **Bulky strong bases** such as (CH₃)₃CO⁻ are poor nucleophiles because they cannot reach a crowded carbon, so they remove a proton instead, which favours **elimination** ([[11 Simple Notes]]).

> [!mistake] Nucleophile/base mistakes
> - Treating "good nucleophile" and "strong base" as the same thing. Compare **rates** for nucleophiles and **pKa** for bases.
> - Saying I⁻ is a strong base. It is one of the **weakest** bases, but it is an excellent nucleophile and leaving group.
> - Forgetting that hydroxide can act as **either**: as a nucleophile it gives substitution (alcohol); as a base it gives elimination (alkene). Warm aqueous conditions favour substitution; hot ethanolic conditions favour elimination.

**Exam question.** Cyanide ions are weaker bases than hydroxide ions, yet they react faster with bromomethane. Explain the difference between basicity and nucleophilicity, and suggest why CN⁻ is the better nucleophile here. [3]

> [!worked]- Model answer
> - **Basicity** is the ability to accept a **proton** (an equilibrium position, measured by pKa / *K*b) ✓
> - **Nucleophilicity** is the **rate** at which a lone pair attacks an electron-deficient (δ+) **carbon** ✓
> - Carbon (in CN⁻) is less electronegative and more **polarisable** than O, and CN⁻ is less strongly solvated by water than HO⁻, so it donates its lone pair to carbon more readily ✓
>
> **Guidance:** ALLOW "HO⁻ is more strongly hydrogen bonded to the solvent" for the solvation point. IGNORE references to charge (both are −1).

## Alkene stability: substitution, conjugation, trans against cis

**Order (substitution):** `R₂C=CR₂ > R₂C=CHR > R₂C=CH₂ ≈ RCH=CHR > RCH=CH₂ > CH₂=CH₂`
**Order (isomers):** `trans-but-2-ene > cis-but-2-ene > but-1-ene`; conjugated diene > isolated diene > cumulated (allene)

> [!data] Evidence (less exothermic hydrogenation, or a lower Δf*H* for an isomer, means more stable)
> | Alkene | Δ*H*(hydrogenation) / kJ mol⁻¹ (book, Tables 7.2 and 14.1) | Δf*H*° (gas) / kJ mol⁻¹ (Data Book T5.5) |
> |---|---|---|
> | Ethene, CH₂=CH₂ | −136 | +52.2 |
> | Propene, CH₃CH=CH₂ | −125 | +20.2 |
> | But-1-ene | −126 | −0.4 |
> | cis-But-2-ene | −119 | −7.8 |
> | trans-But-2-ene | −115 | −12.2 |
> | 2-Methylpropene | −118 (Table 7.2); −119 (Table 14.1) | – |
> | 2-Methylbut-2-ene | −112 | – |
> | 2,3-Dimethylbut-2-ene | −110 | – |
> | Penta-1,4-diene (isolated) | −253 | – |
> | Buta-1,3-diene (conjugated) | −236 | +109.9 |
> | Buta-1,2-diene (cumulated) | – | +162.3 |

**Explanation.**
- **More substituted alkenes are more stable.** Alkyl groups stabilise the C=C by **hyperconjugation** (overlap of neighbouring C–H σ bonds with the π orbital). Also, an sp³–sp² C–C bond is stronger than an sp³–sp³ bond (book, Section 7.6). This is why **elimination gives mainly the more substituted alkene** (Zaitsev's rule).
- **trans is more stable than cis:** in the cis isomer the two alkyl groups are on the **same side**, so they crowd each other (**steric strain**). In the trans isomer they are on opposite sides. Book: the difference is about 2.8 kJ mol⁻¹ (equilibrium) or 4 kJ mol⁻¹ (hydrogenation, −119 against −115). Data Book: Δf*H* cis −7.8, trans −12.2 kJ mol⁻¹.
- **Conjugated dienes are more stable than isolated dienes:** the p orbitals overlap across all four carbons, so the π electrons are **delocalised**. Buta-1,3-diene is about **16 kJ mol⁻¹** more stable than expected from two isolated C=C bonds (2 × −126 = −252 against −236; book, Section 14.1) ([[07 Simple Notes]], [[14 Simple Notes]]).

![[mol-477098c97a.svg|229]]
*trans-but-2-ene (E)*

![[mol-74888f67b3.svg|220]]
*cis-but-2-ene (Z): methyl groups crowd each other*

![[mol-6d1defbdf4.svg|229]]
*buta-1,3-diene: conjugated*

> [!mistake] Alkene-stability mistakes
> - Reading a **more negative** enthalpy of hydrogenation as "more stable". It is the reverse: more energy released means the alkene started **higher in energy** (less stable).
> - Saying cis is less stable because of "repulsion of the π bond". The reason is **steric strain** between the alkyl groups.
> - Comparing Δf*H* of compounds that are **not isomers**. Δf*H* only compares stabilities directly for isomers (same products on hydrogenation).

**Exam question.** Use the enthalpy changes of hydrogenation of cis-but-2-ene (−119 kJ mol⁻¹) and trans-but-2-ene (−115 kJ mol⁻¹) to deduce which isomer is more stable, and explain why. [3]

> [!worked]- Model answer
> - Both give the **same product (butane)**, so the difference in Δ*H* reflects the difference in the energy of the alkenes ✓
> - trans releases **less** energy, so trans-but-2-ene is **lower in energy / more stable** (by about 4 kJ mol⁻¹) ✓
> - in cis-but-2-ene the two **methyl groups are on the same side** of the C=C, so there is **steric strain / repulsion** between them ✓
>
> **Guidance:** ALLOW an energy-level diagram showing both alkenes above butane. DO NOT ALLOW "the trans isomer has stronger bonds" without the steric explanation.

## Aromatic stability: benzene against Kekulé "cyclohexatriene"

**Order (stability):** `benzene (delocalised) > hypothetical cyclohexa-1,3,5-triene (Kekulé)`

> [!data] Evidence
> | Measurement | Value | Source |
> |---|---|---|
> | Δ*H*(hydrogenation), cyclohexene → cyclohexane | −118 kJ mol⁻¹ | book, Section 15.2 |
> | Expected for "cyclohexatriene" (3 × −118) | −354 kJ mol⁻¹ | book |
> | Actual, benzene → cyclohexane | −206 kJ mol⁻¹, so benzene is **148 kJ mol⁻¹** more stable than expected | book, Section 15.2 |
> | The same from liquid Δf*H*°: cyclohexene −38.1, benzene +49.0, cyclohexane −156.3 kJ mol⁻¹ | hydrogenation: cyclohexene −118.2, benzene −205.3 kJ mol⁻¹; stabilisation ≈ 3(−118.2) − (−205.3) ≈ **149 kJ mol⁻¹** | Data Book T5.5 (the cyclohexene row is flagged as uncertain in the digitised table) |
> | C–C bond length in benzene | 0.1397 nm, all six the same | Data Book T4.7 |
> | C–C and C=C average bond lengths | 0.154 nm and 0.134 nm | Data Book T4.6 |
> | ¹H NMR | benzene δ 7.37; cyclooctatetraene (not aromatic) δ 5.78 | book, Section 15.7 |

**Explanation.**
- In benzene each carbon is sp² and has one **p orbital**. The six p orbitals **overlap sideways all round the ring**, forming a **delocalised π system** above and below the plane of the ring. The six π electrons are spread over all six carbons. This **delocalisation lowers the energy** (148 kJ mol⁻¹ of extra stability).
- The Kekulé model predicts alternating long C–C and short C=C bonds. In fact all six bonds are the **same length** (0.1397 nm), between single and double.
- **Reactivity consequence:** benzene does **not decolourise bromine water** and does not undergo addition easily. It reacts by **substitution**, which **keeps the delocalised ring**. Addition would destroy the aromatic stabilisation.
- **Hückel's rule** (first-year): a ring is aromatic if it is **cyclic, planar, fully conjugated** (a p orbital on every ring atom) and has **4n + 2 π electrons** (2, 6, 10…). Benzene (6), pyridine (6), pyrrole (6: the N lone pair counts), the cyclopentadienyl anion (6) and naphthalene (10, about 250 kJ mol⁻¹ stabilisation) are aromatic. Cyclooctatetraene (8 π electrons) is **not**: it is tub-shaped, with alternating 0.147 and 0.134 nm bonds (book, Sections 15.3–15.6) ([[15 Simple Notes]]).

![[mol-3c7581646c.svg|220]]
*benzene: 6 π electrons, aromatic*

![[mol-4adc64a4be.svg|228]]
*cyclooctatetraene: 8 π electrons, not aromatic*

![[mol-49e84cde10.svg|220]]
*cyclopentadienyl anion: 6 π electrons, aromatic*

> [!mistake] Aromaticity mistakes
> - Writing "benzene has three double bonds". Describe **delocalised π electrons** in a ring of overlapping p orbitals.
> - Saying benzene is **less reactive than alkenes because it has more electrons**. It has a **lower electron density** between any two carbons, because the π electrons are spread out, so it cannot polarise Br₂ enough to react.
> - Counting the N lone pair of **pyridine** in its π sextet. Pyridine's lone pair is in an sp² orbital in the plane of the ring. Pyrrole's lone pair **is** part of the sextet.
> - Quoting the hydrogenation value without the **comparison**: the evidence is that it is **less exothermic than expected**.

**Exam question.** Use the enthalpy data above to explain why the Kekulé model of benzene was replaced by the delocalised model. Give **one** other piece of evidence. [4]

> [!worked]- Model answer
> - Expected Δ*H*(hydrogenation) of a Kekulé structure = 3 × (−118) = **−354 kJ mol⁻¹**; the actual value is **−206 kJ mol⁻¹** ✓
> - benzene is therefore **148 kJ mol⁻¹ more stable** than the Kekulé structure ✓
> - because the **p orbitals overlap** to form a ring of **delocalised π electrons** ✓
> - evidence: all **C–C bonds are the same length** (0.139–0.140 nm, between C–C and C=C) **or** benzene does not decolourise bromine water / does not readily undergo addition reactions ✓
>
> **Guidance:** ALLOW 150 kJ mol⁻¹ for the stabilisation. ALLOW "electrophilic substitution, not addition" for the last mark. DO NOT ALLOW "benzene has no double bonds" alone.

## Activating, deactivating and directing effects in electrophilic substitution

**Order (reactivity towards electrophiles):** `phenol > methylbenzene > benzene > chlorobenzene > nitrobenzene`
**Directing:** –OH, –NH₂, –NHCOCH₃, –OCH₃, alkyl → **2- and 4-** (activating). Halogens → **2- and 4-** (but deactivating). –NO₂, –CHO, –COOH, –CN, –COCH₃ → **3-** (deactivating).

> [!data] Evidence (book, Section 16.4)
> | Substituent | Relative rate of nitration | Product: 2- / 3- / 4- (%) |
> |---|---|---|
> | –OH | 1000 | 50 / 0 / 50 |
> | –CH₃ | – (faster than benzene) | 63 / 3 / 34 |
> | –NHCOCH₃ | – | 19 / 2 / 79 |
> | –H | 1 | – |
> | –Cl | 0.033 | 35 / 1 / 64 |
> | –CHO | – | 19 / 72 / 9 |
> | –COOH | – | 22 / 76 / 2 |
> | –NO₂ | 6 × 10⁻⁸ | 7 / 91 / 2 |

**Explanation.**
- **Activating groups donate electron density** into the ring. **–OH and –NH₂**: a **lone pair on O or N is delocalised into the π system**. **Alkyl groups**: by the inductive effect. The ring becomes **more electron-rich**, so it attracts and **polarises** the electrophile more strongly, and the positively charged intermediate is stabilised. So phenol reacts with **bromine water at room temperature with no halogen carrier**, giving 2,4,6-tribromophenol, while benzene needs Br₂ with FeBr₃ ([[16 Simple Notes]], [[17 Simple Notes]]).
- **2,4-directing:** when the electrophile adds at the 2- or 4-position, one resonance form of the intermediate puts the positive charge **on the carbon bearing the substituent**. There, an –OH or –NH₂ lone pair can delocalise onto it (giving an extra resonance form), or an alkyl group can stabilise it inductively. Attack at the 3-position never puts the charge next to the substituent.
- **Deactivating, 3-directing groups (–NO₂, C=O)** **withdraw electron density** from the ring. Attack at 2 or 4 would put positive charge right next to the δ+ atom of the group (very unfavourable), so the 3-position is the "least bad" one.
- **Halogens** are a special case. They **withdraw** electrons inductively (deactivating, so chlorobenzene reacts 0.033 times as fast as benzene) but **donate a lone pair** by resonance, which steers substitution to the 2- and 4-positions.

![[mol-b925ed61c1.svg|229]]
*phenol: activated, 2,4-directing*

![[mol-efe53eaa5a.svg|220]]
*nitrobenzene: deactivated, 3-directing*

![[mol-704f5d1443.svg|265]]
*2,4,6-tribromophenol, from phenol and bromine water*

> [!mistake] Directing-effect mistakes
> - Saying the OH group "donates electrons" without saying **a lone pair on O is delocalised into the ring**.
> - Saying phenol's electrons "attack the bromine", or "phenol is more reactive because it is more stable". The marks are: higher **electron density** in the ring → bromine is **polarised** more → **no halogen carrier** needed.
> - Saying nitrobenzene is 3-directing because "3 is the most reactive position". All positions are **deactivated**; the 3-position is just **less deactivated**.
> - Using "ortho/para" when the question uses numbers. OCR accepts both, but be consistent: 2- and 4-, or 3-.

**Exam question.** Phenol reacts with bromine water at room temperature, but benzene only reacts with bromine in the presence of a halogen carrier. Explain why. [3]

> [!worked]- Model answer
> - In phenol, a **lone pair on the oxygen** is **delocalised / partially delocalised into the π system** of the ring ✓
> - so the **electron density in the ring is increased** ✓
> - so the ring can **polarise the bromine** molecule (induce a dipole) and attack it without a halogen carrier ✓
>
> **Guidance:** ALLOW "p orbital on O overlaps with the π ring". DO NOT ALLOW "OH is electron-withdrawing". IGNORE the identity of the product unless incorrect.

## Aldehydes against ketones: reactivity towards nucleophiles

**Order (most → least reactive):** `HCHO > CH₃CHO (aliphatic aldehydes) > C₆H₅CHO > CH₃COCH₃ (ketones)`

> [!data] Evidence
> | Compound | Hydrate (gem-diol) at equilibrium in water | Source |
> |---|---|---|
> | Methanal, HCHO | 99.9% | book, Section 19.5 |
> | Propanone, CH₃COCH₃ | about 0.1% | book, Section 19.5 |

**Explanation** (book, Section 19.4):
- **Steric:** an aldehyde has only **one** alkyl or aryl group on the carbonyl carbon (and a small H). A ketone has **two**. In a ketone the nucleophile's approach is **more hindered**, and the tetrahedral product is **more crowded**.
- **Electronic:** alkyl groups are **electron-donating**. A ketone's carbonyl carbon has two of them, so it is **less δ+** (less electrophilic) than an aldehyde's.
- **Aromatic aldehydes** are less reactive than aliphatic ones, because the benzene ring **donates electron density by resonance** into the C=O, which makes the carbon less δ+.
- So aldehydes and ketones both react with HCN/KCN and NaBH₄, but aldehydes react faster and more completely. Equilibria such as hydrate or cyanohydrin formation lie much further to the right for aldehydes ([[19 Simple Notes]]).

![[mol-9177494e3a.svg|220]]
*methanal: least hindered, most δ+*

![[mol-4d78ab2c41.svg|220]]
*propanone: two electron-donating, bulky methyl groups*

> [!mistake] Aldehyde/ketone mistakes
> - Mixing up this trend with **oxidation**. Aldehydes being oxidised by Tollens' reagent is about the **C–H on the carbonyl carbon**, not about nucleophilic attack.
> - Giving only the steric reason or only the electronic reason when the question has 2+ marks. Give **both**.
> - Saying the C=O of a ketone is "more polar so more reactive". It is **less δ+** at carbon, because the alkyl groups donate electron density.

**Exam question.** Explain why ethanal reacts faster than propanone with hydrogen cyanide (in the presence of KCN). [3]

> [!worked]- Model answer
> - Both react by **nucleophilic addition**: CN⁻ attacks the δ+ carbonyl carbon ✓
> - propanone has **two electron-donating methyl groups**, so its carbonyl carbon is **less δ+ / less electrophilic** ✓
> - propanone has two methyl groups (ethanal has one methyl and one H), so there is **more steric hindrance** to attack by CN⁻ ✓
>
> **Guidance:** ALLOW "positive inductive effect". ALLOW ORA throughout.

## Boiling points across functional groups

**Order (similar *M*r ≈ 58–60):** `CH₃COOH > CH₃CH₂CH₂OH > CH₃COCH₃ > CH₃CH₂CHO > HCOOCH₃ > CH₃CH₂CH₂CH₃`
**Chain length:** longer chain → higher boiling point. **Branching:** more branches → lower boiling point.

> [!data] Boiling points, *T*b (Data Book T5.5; °C = K − 273.15)
> | Compound | *M* / g mol⁻¹ | *T*b / K | *T*b / °C | Strongest intermolecular force |
> |---|---|---|---|---|
> | Butane, CH₃CH₂CH₂CH₃ | 58.1 | 272.6 | −0.5 | London forces |
> | Trimethylamine, (CH₃)₃N | 59.1 | 276.0 | 2.9 | permanent dipole (no N–H) |
> | Methyl methanoate, HCOOCH₃ | 60.1 | 304.6 | 31.5 | permanent dipole |
> | 1-Aminopropane, CH₃CH₂CH₂NH₂ | 59.1 | 320.9 | 47.8 | hydrogen bonding (N–H) |
> | Propanal, CH₃CH₂CHO | 58.1 | 321.9 | 48.8 | permanent dipole |
> | Propanone, CH₃COCH₃ | 58.1 | 329.3 | 56.2 | permanent dipole |
> | Propan-1-ol, CH₃CH₂CH₂OH | 60.1 | 370.5 | 97.4 | hydrogen bonding (O–H) |
> | Ethanoic acid, CH₃COOH | 60.1 | 391.0 | 117.9 | hydrogen bonding (dimers) |
> | Ethanamide, CH₃CONH₂ | 59.1 | 494.3 | 221.2 (solid at room temperature) | extensive hydrogen bonding |
>
> | Series | *T*b / K (Data Book T5.5) |
> |---|---|
> | Alkanes: CH₄ / C₂H₆ / C₃H₈ / C₄H₁₀ / C₅H₁₂ / C₆H₁₄ | 109.1 / 184.5 / 231.0 / 272.6 / 309.2 / 342.1 |
> | C₅H₁₂ isomers: pentane / 2-methylbutane / 2,2-dimethylpropane | 309.2 / 301.0 / 282.6 |
> | C₄H₁₀O alcohols: butan-1-ol / 2-methylpropan-2-ol | 390.3 / 355.4 |
> | Halomethanes: CH₃Cl / CH₃Br / CH₃I | 248.9 / 276.7 / 315.5 |

**Explanation.**
- **Boiling** means overcoming the **intermolecular forces** between molecules. Covalent bonds are **not** broken.
- **London (induced dipole–dipole) forces** are present between all molecules. They increase with the **number of electrons** (longer chain, heavier halogen: CH₃Cl < CH₃Br < CH₃I) and with the **surface area of contact**.
- **Branching** makes a molecule more compact and spherical. There is **less surface contact** between molecules, so London forces are weaker and the boiling point is lower (pentane 309.2 K > 2,2-dimethylpropane 282.6 K).
- **Permanent dipole–dipole forces** add to London forces in polar molecules such as aldehydes, ketones, esters and haloalkanes, which is why propanal boils well above butane.
- **Hydrogen bonds** form when H is bonded to **N, O or F** and is attracted to a **lone pair** on N, O or F of another molecule. They are the strongest intermolecular force. Alcohols, amines, carboxylic acids and amides boil much higher than compounds of similar *M*r without O–H or N–H. Carboxylic acids form **hydrogen-bonded dimers**, so ethanoic acid (391.0 K) boils higher than propan-1-ol (370.5 K). Trimethylamine has **no N–H**, so it cannot hydrogen bond to itself and boils 45 K lower than its isomer 1-aminopropane ([[02 Simple Notes]], [[03 Simple Notes]], [[17 Simple Notes]], [[20 Simple Notes]], [[24 Simple Notes]]).

![[mol-d750d0720c.svg|229]]
*propan-1-ol: O–H hydrogen bonding*

![[mol-12f8f0f1e9.svg|220]]
*trimethylamine: no N–H, so no hydrogen bonds between its molecules*

> [!mistake] Boiling-point mistakes
> - Saying boiling "breaks bonds" or "breaks C–H bonds". Only **intermolecular forces** are overcome.
> - Saying "hydrogen bonds between C–H and O". Hydrogen bonding needs **H attached to N, O or F**. Aldehydes, ketones and esters cannot hydrogen bond to each other (only to water).
> - Comparing compounds of very different *M*r and putting the difference down to hydrogen bonding. Compare compounds with **similar numbers of electrons**.
> - "Branched molecules have weaker bonds." Say **fewer points of contact / smaller surface area, so weaker London forces**.

**Exam question.** Propan-1-ol (*M* 60.1), propanal (*M* 58.1) and butane (*M* 58.1) have boiling points of 370.5 K, 321.9 K and 272.6 K (Data Book T5.5). Explain the order. [4]

> [!worked]- Model answer
> - The molecules have similar *M*r / numbers of electrons, so **similar London forces** ✓
> - butane is non-polar: **only London forces** (weakest), so it has the lowest boiling point ✓
> - propanal has a polar C=O, so there are **permanent dipole–dipole forces** as well ✓
> - propan-1-ol forms **hydrogen bonds** (O–H…O, between the δ+ H and a lone pair on O), the strongest intermolecular force, so the most energy is needed to separate its molecules ✓
>
> **Guidance:** ALLOW "induced dipole–dipole interactions" for London forces. DO NOT ALLOW "breaking covalent bonds" (that scores 0 for the related marking point). DO NOT ALLOW "propanal hydrogen bonds".

## Solubility in water

**Order:** `short-chain carboxylic acids, alcohols, amines (C₁–C₃ to C₄) > aldehydes, ketones (small) > esters > haloalkanes, alkenes, alkanes, arenes (insoluble)`. Within a homologous series, **solubility falls as the chain gets longer**.

> [!data] Evidence (qualitative: neither source gives numerical solubilities for these compounds)
> | Statement | Source |
> |---|---|
> | "Like alcohols, amines with fewer than five carbon atoms are generally water-soluble." | book, Section 24.2 |
> | "Carboxylic acids with more than six carbons are only slightly soluble in water, but the alkali metal salts of carboxylic acids are often highly water-soluble." | book, Section 20.2 |
> | Strongly polar substances dissolve in polar solvents such as water; non-polar substances do not (hydrophilic against hydrophobic). | book, Section 2.2 / 2.12 |
> | Phenols dissolve in dilute NaOH(aq), as phenoxide salts. | book, Section 17.2 |

**Explanation.**
- To dissolve, a compound must form **attractions to water** that are strong enough to replace the hydrogen bonds between water molecules.
- **–OH, –NH₂, –COOH** groups (and the O of C=O groups) form **hydrogen bonds with water**. With a short carbon chain, these groups dominate, so the compound is soluble. Small alcohols and acids such as ethanol and ethanoic acid mix with water in all proportions.
- The **hydrocarbon chain is non-polar (hydrophobic)**. It cannot hydrogen bond to water, and it disrupts the hydrogen bonding between water molecules. The longer the chain, the bigger this effect, so **solubility falls** as the chain gets longer.
- **Ionic salts** (RCOO⁻Na⁺, RNH₃⁺Cl⁻) are much more soluble than the neutral acid or amine, because the ions are strongly **hydrated** (ion–dipole attraction). This is why a carboxylic acid or phenol dissolves in NaOH(aq), and an amine dissolves in HCl(aq). It is the basis of acid–base extraction ([[20 Simple Notes]], [[24 Simple Notes]]).
- Haloalkanes, alkanes and arenes **cannot form hydrogen bonds with water**, so they are insoluble and form a **separate layer** (useful in a separating funnel; see the practical skills page).

![[mol-cd85eadb5f.svg|220]]
*ethanol: OH dominates, miscible*

![[mol-08ffc6ef14.svg|338]]
*hexan-1-ol: long hydrophobic chain, only slightly soluble*

> [!mistake] Solubility mistakes
> - Saying aldehydes, ketones and esters "cannot hydrogen bond". They cannot hydrogen bond **to each other**, but their O lone pairs **accept** hydrogen bonds from water, so small ones are soluble.
> - Saying a long chain makes the molecule "too heavy" to dissolve. The reason is the **non-polar chain** disrupting water's hydrogen bonding without being able to replace it.
> - Forgetting the **salt** form. "Insoluble" carboxylic acids dissolve in alkali.

**Exam question.** Ethanol mixes completely with water, but hexan-1-ol is only slightly soluble. Explain this difference. [3]

> [!worked]- Model answer
> - The **–OH group forms hydrogen bonds with water** molecules ✓
> - in ethanol the OH group dominates the **short** hydrocarbon chain, so the attractions to water replace water–water hydrogen bonds ✓
> - in hexan-1-ol the **long non-polar (hydrophobic) chain** cannot hydrogen bond to water and disrupts the hydrogen bonding between water molecules ✓
>
> **Guidance:** ALLOW "London forces between the chain and water are too weak to compensate". DO NOT ALLOW "hexan-1-ol is too big" alone.

## C–X bond enthalpy and the reactivity of haloalkanes

**Order (rate of hydrolysis / nucleophilic substitution):** `R–I > R–Br > R–Cl >> R–F`
**Order (C–X bond enthalpy):** `C–F > C–Cl > C–Br > C–I`

> [!data] C–X bonds
> | Bond | Average bond enthalpy / kJ mol⁻¹ (Data Book T4.6) | Bond length / nm (Data Book T4.6) | Halomethane bond strength / kJ mol⁻¹ (book, Table 10.1) | Electronegativity of X (C = 2.5) (book, Figure 2.3) |
> |---|---|---|---|---|
> | C–F | 467 | 0.138 | 460 | 4.0 |
> | C–Cl | 346 | 0.177 | 350 | 3.0 |
> | C–Br | 290 | 0.194 | 294 | 2.8 |
> | C–I | 228 | 0.214 | 239 | 2.5 |

**Explanation.**
- Down the group, the halogen atom gets **larger**, so the **C–X bond gets longer** (0.138 → 0.214 nm) and the overlap of the bonding orbitals is poorer, so the bond gets **weaker** (467 → 228 kJ mol⁻¹).
- In hydrolysis (for example, with water in the AgNO₃/ethanol test, or OH⁻(aq)), the **C–X bond must be broken**. The **weaker the bond, the lower the activation energy, the faster the reaction**. So iodoalkanes react fastest (the yellow AgI precipitate appears first) and chloroalkanes slowest (white AgCl precipitate).
- **Bond polarity predicts the opposite order.** C–F is the most polar (ΔEN 1.5), so its carbon is the most δ+, while C–I is almost non-polar (ΔEN 0). The experimental order shows that **bond enthalpy, not polarity, controls the rate**.
- **Consequences:** C–F bonds are so strong that fluoroalkanes are very unreactive. CFCs are stable enough to reach the stratosphere, where UV light breaks the **weaker C–Cl bond** to release Cl· radicals that destroy ozone ([[10 Simple Notes]], [[11 Simple Notes]]).

![[mol-71911ac799.svg|265]]
*1-chlorobutane: slowest*

![[mol-f1716de077.svg|265]]
*1-iodobutane: fastest*

> [!mistake] Haloalkane mistakes
> - Explaining the rate order with **polarity** or electronegativity. That predicts the wrong order. Use **bond enthalpy**.
> - Saying "iodine is a better nucleophile" when the halogen is the **leaving group**, not the nucleophile.
> - Mixing up the precipitate colours: AgCl **white**, AgBr **cream**, AgI **yellow**.
> - Writing "the bond enthalpy of iodine is lower". Say **C–I bond enthalpy**.

**Exam question.** Equal amounts of 1-chlorobutane, 1-bromobutane and 1-iodobutane are warmed with aqueous silver nitrate and ethanol. Use the Data Book bond enthalpies to explain the order in which the precipitates appear. [3]

> [!worked]- Model answer
> - Order: 1-iodobutane first (yellow), then 1-bromobutane (cream), then 1-chlorobutane (white) ✓
> - C–I bond enthalpy (228 kJ mol⁻¹) < C–Br (290) < C–Cl (346), so the **C–I bond is weakest** ✓
> - the weaker the C–X bond, the **more easily it breaks / the lower the activation energy**, so the faster the halide ions are released to form the silver halide precipitate ✓
>
> **Guidance:** DO NOT ALLOW explanations based on polarity or electronegativity for mark 3. ALLOW "rate of hydrolysis" for the formation of the halide ion.

> [!pagefoot]
> [[Look Up|← Back to Look Up]] [[00 Home|⌂ Home]]
